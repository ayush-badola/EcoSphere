"use client";

import { useEffect, useState, Suspense } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { Loader2, Leaf } from "lucide-react";

function LoaderContent() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Hide loader when path changes
    setLoading(false);
  }, [pathname, searchParams]);

  useEffect(() => {
    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const anchor = target.closest("a");

      if (anchor) {
        const href = anchor.getAttribute("href");
        const targetAttr = anchor.getAttribute("target");

        // Only show loader for internal links that don't open in a new tab
        if (
          href &&
          href.startsWith("/") &&
          !href.startsWith("/api") &&
          targetAttr !== "_blank" &&
          !event.metaKey &&
          !event.ctrlKey
        ) {
          // Check if it goes to a different path
          try {
            const url = new URL(href, window.location.href);
            if (
              url.pathname !== window.location.pathname ||
              url.search !== window.location.search
            ) {
              setLoading(true);
            }
          } catch (e) {
            // Fallback for invalid URLs
          }
        }
      }
    };

    document.addEventListener("click", handleAnchorClick);
    return () => {
      document.removeEventListener("click", handleAnchorClick);
    };
  }, []);

  if (!loading) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white/70 dark:bg-neutral-950/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative flex items-center justify-center w-20 h-20">
        <div className="absolute inset-0 rounded-full bg-emerald-500/10 dark:bg-emerald-400/5 animate-ping duration-1000" />
        <Loader2 className="w-16 h-16 text-emerald-600 dark:text-emerald-400 animate-spin absolute" style={{ animationDuration: "1.5s" }} />
        <div className="w-10 h-10 rounded-full bg-emerald-50 dark:bg-emerald-950/30 flex items-center justify-center border border-emerald-100 dark:border-emerald-800/30 shadow-sm">
          <Leaf className="w-5 h-5 text-emerald-600 dark:text-emerald-400 animate-pulse" />
        </div>
      </div>
      <div className="text-center space-y-2 mt-4">
        <h3 className="text-xs font-bold text-neutral-800 dark:text-neutral-200 tracking-wide uppercase">
          EcoSphere
        </h3>
        <p className="text-[10px] text-neutral-500 dark:text-neutral-400 animate-pulse font-medium">
          Loading page resources...
        </p>
      </div>
    </div>
  );
}

export default function PageLoader() {
  return (
    <Suspense fallback={null}>
      <LoaderContent />
    </Suspense>
  );
}
