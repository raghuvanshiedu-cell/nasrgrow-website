import type { ReactNode } from "react";
export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-card border border-emerald/10 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-lift ${className}`}>{children}</div>;
}
