# 🌍 EcoSphere — ESG Compliance & Sustainability Platform

EcoSphere is a full-stack **Environmental, Social, and Governance (ESG)** platform built for organizations to track sustainability metrics, drive employee engagement, and produce audit-ready compliance reports — all from a single dashboard.

---

## ✨ Features

### 🌱 Environmental Module
- Carbon emission tracking and offset logging
- Emission factor catalog with scope-based calculations
- Environmental goal setting with automated progress tracking
- Department-level ESG scoring across periods

### 🤝 Social Responsibility Module
- CSR campaign management and employee volunteer hour logging
- Diversity & inclusion metrics dashboard
- Community participation tracking with approval workflows
- Evidence/proof upload system for CSR activities

### ⚖️ Governance Module
- ESG policy creation, versioning, and acknowledgement tracking
- Internal/external audit logging
- Compliance issue management with severity levels and due dates
- Overdue compliance detection

### 🏆 Gamification Engine
- Challenges with point-based rewards for sustainability actions
- Leaderboard with XP, levels, and streak tracking
- Badge system for milestones
- Rewards catalog with redemption tracking

### 📊 Reports & Exports
- Custom ESG report builder with module-level metric selection
- Export to **CSV**, **Excel (.xlsx)**, and **PDF** formats
- Inline PDF viewer for ESG audit statements
- Auto-computed ESG summary across E, S, and G indices

### ⚙️ Settings & Administration
- Department and ESG category configuration
- ESG weight customization for scoring
- Role-based access (Admin, Manager, Employee, Auditor)

---

## 🛠️ Tech Stack

| Layer          | Technology                                                  |
| -------------- | ----------------------------------------------------------- |
| **Framework**  | [Next.js 15](https://nextjs.org/) (App Router)             |
| **Language**   | TypeScript                                                  |
| **Styling**    | Tailwind CSS, Radix UI primitives                           |
| **Database**   | PostgreSQL via [Neon](https://neon.tech/) (serverless)      |
| **ORM**        | [Drizzle ORM](https://orm.drizzle.team/)                    |
| **Auth**       | [NextAuth.js v5](https://authjs.dev/) (Credentials)        |
| **Charts**     | [Recharts](https://recharts.org/)                           |
| **PDF Export** | [PDFKit](https://pdfkit.org/)                               |
| **File Upload**| [UploadThing](https://uploadthing.com/)                     |

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** ≥ 20
- **npm** ≥ 10
- A [Neon](https://neon.tech/) PostgreSQL database (or any Postgres instance)

### 1. Clone the repository

```bash
git clone https://github.com/ayush-badola/EcoSphere.git
cd EcoSphere
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file at the root with:

```env
DATABASE_URL="postgresql://user:password@host/dbname?sslmode=require"
AUTH_SECRET="your-random-auth-secret"
UPLOADTHING_TOKEN="your-uploadthing-token"
```

### 4. Push database schema

```bash
npm run db:push
```

### 5. Seed demo data

```bash
npm run db:seed
```

This creates sample departments, users, emission factors, CSR activities, policies, audits, and challenges.

**Default login credentials:**

| Role     | Email              | Password    |
| -------- | ------------------ | ----------- |
| Admin    | admin@eco.com      | password123 |
| Manager  | manager@eco.com    | password123 |
| Employee | employee@eco.com   | password123 |
| Auditor  | auditor@eco.com    | password123 |

### 6. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to access the platform.

---

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages & API routes
│   ├── (app)/              # Authenticated layout group
│   │   ├── environmental/  # Environmental dashboard
│   │   ├── social/         # Social responsibility module
│   │   ├── governance/     # Governance & compliance
│   │   ├── gamification/   # Gamification & rewards
│   │   ├── reports/        # ESG report builder
│   │   └── settings/       # Admin settings
│   ├── api/                # REST API routes
│   └── login/              # Authentication page
├── components/
│   ├── shell/              # Layout shell, sidebar, page loader
│   └── ui/                 # Radix-based UI primitives
├── features/               # Feature modules (actions, queries, components)
│   ├── environmental/
│   ├── social/
│   ├── governance/
│   ├── gamification/
│   ├── reports/
│   └── settings/
├── lib/                    # Shared utilities
└── server/
    ├── auth/               # NextAuth configuration
    └── db/                 # Drizzle ORM schema, client, seed
```

---

## 📜 Available Scripts

| Script            | Description                              |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Start the development server             |
| `npm run build`   | Create a production build                |
| `npm run start`   | Start the production server              |
| `npm run lint`    | Run ESLint                               |
| `npm run db:push` | Push Drizzle schema to the database      |
| `npm run db:seed` | Seed the database with demo data         |
| `npm run db:studio` | Open Drizzle Studio (visual DB browser) |

---

## 👥 Team

| Member         | Module          |
| -------------- | --------------- |
| Aryan          | Governance      |
| Shagun         | Environmental   |
| Kartik         | Social          |
| Ayush          | Gamification    |

---

## 📄 License

This project is for academic/educational purposes.
