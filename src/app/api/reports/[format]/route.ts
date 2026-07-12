import { NextRequest } from "next/server";
import ExcelJS from "exceljs";
import Papa from "papaparse";
import PDFDocument from "pdfkit";
import { getCarbonTransactions } from "@/features/environmental/queries";
import { getEmployeeParticipations } from "@/features/social/queries";
import { getComplianceIssues } from "@/features/governance/queries";


export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ format: string }> }
) {
  const { format } = await params;

  const emissions = await getCarbonTransactions();
  const social = await getEmployeeParticipations();
  const governance = await getComplianceIssues();

  if (format === "csv") {
    const flatData = [
      ...emissions.map((e) => ({
        Module: "Environmental",
        Indicator: "Carbon Emissions",
        Details: e.title || "Activity",
        Metric: `${Number(e.amount || 0).toFixed(2)} kg CO2e`,
        Date: new Date(e.date).toLocaleDateString("en-US"),
      })),
      ...social.map((s: any) => ({
        Module: "Social",
        Indicator: "Volunteer Hours",
        Details: (s as any).csrActivityTitle || "CSR Campaign",
        Metric: `${s.hoursLogged} hours (${s.status})`,
        Date: new Date(s.createdAt).toLocaleDateString("en-US"),
      })),
      ...governance.map((g) => ({
        Module: "Governance",
        Indicator: "Compliance Issue",
        Details: g.title,
        Metric: `${g.severity} severity (${g.status})`,
        Date: new Date(g.dueDate).toLocaleDateString("en-US"),
      })),
    ];

    const csvString = Papa.unparse(flatData);

    return new Response(csvString, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": "attachment; filename=ecosphere_esg_statement.csv",
      },
    });
  }

  if (format === "xlsx") {
    const workbook = new ExcelJS.Workbook();
    workbook.creator = "EcoSphere ESG Platform";
    workbook.created = new Date();

    const envSheet = workbook.addWorksheet("Environmental");
    envSheet.columns = [
      { header: "Transaction ID", key: "id", width: 15 },
      { header: "Emission Description", key: "desc", width: 30 },
      { header: "Emissions Calculated (kg CO2e)", key: "emissions", width: 25 },
      { header: "Date", key: "date", width: 15 },
    ];
    emissions.forEach((e) => {
      envSheet.addRow({
        id: e.id,
        desc: e.title || "Activity",
        emissions: Number(e.amount || 0),
        date: new Date(e.date).toLocaleDateString("en-US"),
      });
    });

    const socSheet = workbook.addWorksheet("Social");
    socSheet.columns = [
      { header: "Log ID", key: "id", width: 15 },
      { header: "CSR Activity Name", key: "title", width: 35 },
      { header: "Hours Spent", key: "hours", width: 15 },
      { header: "Status", key: "status", width: 15 },
      { header: "Date Logged", key: "date", width: 15 },
    ];
    social.forEach((s: any) => {
      socSheet.addRow({
        id: s.id,
        title: (s as any).csrActivityTitle || "CSR Activity",
        hours: s.hoursLogged,
        status: s.status,
        date: new Date(s.createdAt).toLocaleDateString("en-US"),
      });
    });

    const govSheet = workbook.addWorksheet("Governance");
    govSheet.columns = [
      { header: "Issue ID", key: "id", width: 15 },
      { header: "Issue Title", key: "title", width: 35 },
      { header: "Severity", key: "severity", width: 15 },
      { header: "Status", key: "status", width: 15 },
      { header: "Remediation Target", key: "date", width: 15 },
    ];
    governance.forEach((g) => {
      govSheet.addRow({
        id: g.id,
        title: g.title,
        severity: g.severity,
        status: g.status,
        date: new Date(g.dueDate).toLocaleDateString("en-US"),
      });
    });

    const buffer = await workbook.xlsx.writeBuffer();

    return new Response(buffer as any, {
      headers: {
        "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "Content-Disposition": "attachment; filename=ecosphere_esg_statement.xlsx",
      },
    });
  }

  if (format === "pdf") {
    try {
      const totalEmissions = emissions.reduce((acc: number, e: any) => acc + Number(e.amount || 0), 0);
      const totalHours = social
        .filter((p: any) => p.status === "approved")
        .reduce((acc: number, p: any) => acc + Number(p.hoursLogged || 0), 0);
      const totalIssues = governance.length;
      const resolvedIssues = governance.filter((i: any) => i.status === "resolved").length;
      const resolvedRate = totalIssues > 0 ? `${Math.round((resolvedIssues / totalIssues) * 100)}%` : "100%";

      // Build PDF with pdfkit (pure Node.js, no React dependency)
      const doc = new PDFDocument({ size: "A4", margin: 40 });
      const chunks: Buffer[] = [];

      doc.on("data", (chunk: Buffer) => chunks.push(chunk));

      const pdfReady = new Promise<Buffer>((resolve, reject) => {
        doc.on("end", () => resolve(Buffer.concat(chunks)));
        doc.on("error", reject);
      });

      // ── Header ──
      doc.fontSize(20).fillColor("#047857").text("EcoSphere ESG Platform Audit Statement");
      doc.fontSize(10).fillColor("#6b7280").text(`Generated on: ${new Date().toLocaleDateString("en-US")}`);
      doc.moveDown(0.5);
      doc.moveTo(40, doc.y).lineTo(555, doc.y).strokeColor("#059669").lineWidth(2).stroke();
      doc.moveDown(1);

      // ── Helper: section title ──
      const sectionTitle = (title: string) => {
        doc.fontSize(12).fillColor("#111827").text(title, { underline: false });
        doc.moveTo(40, doc.y + 2).lineTo(555, doc.y + 2).strokeColor("#e5e7eb").lineWidth(1).stroke();
        doc.moveDown(0.5);
      };

      // ── Helper: key-value row ──
      const row = (label: string, value: string) => {
        const y = doc.y;
        doc.fontSize(10).fillColor("#4b5563").text(label, 40, y, { width: 350 });
        doc.fontSize(10).fillColor("#111827").text(value, 400, y, { width: 155, align: "right" });
        doc.moveDown(0.3);
      };

      // ── Environmental Section ──
      sectionTitle("Environmental (E-Index)");
      row("Total Carbon Emissions Calculated:", `${totalEmissions.toFixed(2)} kg CO2e`);
      row("Active Logging Transactions:", `${emissions.length} entries`);
      doc.moveDown(0.8);

      // ── Social Section ──
      sectionTitle("Social Responsibility (S-Index)");
      row("Total Community Volunteering:", `${totalHours} hours`);
      row("CSR Campaign Submissions:", `${social.length} logs`);
      doc.moveDown(0.8);

      // ── Governance Section ──
      sectionTitle("Corporate Governance (G-Index)");
      row("Total Compliance Discrepancies:", `${totalIssues} items`);
      row("Resolved Risks Rate:", resolvedRate);

      doc.end();

      const pdfBuffer = await pdfReady;

      return new Response(pdfBuffer, {
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": "inline; filename=ecosphere_esg_statement.pdf",
          "Cache-Control": "no-store",
        },
      });
    } catch (error: any) {
      console.error("PDF generation failed:", error);
      return new Response(
        JSON.stringify({
          error: "PDF generation failed",
          message: error?.message || "Unknown error during PDF rendering",
        }),
        {
          status: 500,
          headers: { "Content-Type": "application/json" },
        }
      );
    }
  }

  return new Response("Invalid download format.", { status: 400 });
}
