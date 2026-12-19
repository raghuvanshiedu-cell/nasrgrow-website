import Link from "next/link";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/Badge";

export function PageHero({ eyebrow, title, intro, breadcrumb, children }: {
  eyebrow: string; title: string; intro: string;
  breadcrumb: { label: string; href?: string }[]; children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-forest text-white">
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-emerald/30 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-amber/20 blur-3xl" />
      <div className="relative mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-white/65">
          <ol className="flex flex-wrap items-center gap-2">
            {breadcrumb.map((crumb, index) => (
              <li key={crumb.label} className="flex items-center gap-2">
                {index > 0 && <span aria-hidden="true">/</span>}
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-amber">{crumb.label}</Link>
                ) : (
                  <span aria-current="page" className="font-semibold text-white">{crumb.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className="animate-fade-up">
          <Badge tone="amber">{eyebrow}</Badge>
          <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-white/80 sm:text-lg">{intro}</p>
          {children}
        </div>
      </div>
    </section>
  );
}
