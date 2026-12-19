import type { ReactNode } from "react";
export function Section({ id, eyebrow, title, intro, tone = "white", children }: { id?: string; eyebrow?: string; title?: string; intro?: string; tone?: "white" | "mint" | "forest"; children: ReactNode }) {
  const bg = tone === "mint" ? "bg-mint" : tone === "forest" ? "bg-forest text-white" : "bg-white";
  return (
    <section id={id} className={`${bg} py-14 sm:py-20`}>
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {eyebrow && <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-emerald">{eyebrow}</p>}
        {title && <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h2>}
        {intro && <p className={`mt-3 max-w-2xl ${tone === "forest" ? "text-white/80" : "text-charcoal/70"}`}>{intro}</p>}
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}
