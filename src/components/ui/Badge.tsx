import type { ReactNode } from "react";
export function Badge({ children, tone = "mint" }: { children: ReactNode; tone?: "mint" | "amber" | "forest" }) {
  const c = tone === "amber" ? "bg-amber/15 text-amber-dark" : tone === "forest" ? "bg-forest text-white" : "bg-mint text-emerald";
  return <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${c}`}>{children}</span>;
}
