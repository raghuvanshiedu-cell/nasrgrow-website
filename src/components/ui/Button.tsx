import Link from "next/link";
import type { ReactNode } from "react";
type Variant = "primary" | "cta" | "outline" | "ghost";
const styles: Record<Variant, string> = {
  primary: "bg-emerald text-white hover:bg-emerald-dark",
  cta: "bg-amber text-forest font-semibold hover:bg-amber-dark hover:text-white",
  outline: "border border-emerald text-emerald hover:bg-mint",
  ghost: "text-emerald hover:bg-mint",
};
export function Button({ href, children, variant = "primary", className = "" }: { href: string; children: ReactNode; variant?: Variant; className?: string }) {
  return <Link href={href} className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-emerald/50 ${styles[variant]} ${className}`}>{children}</Link>;
}
