"use client";
import Link from "next/link";
import { useState } from "react";
import { Logo } from "./Logo";
import { Button } from "./ui/Button";
import { navLinks } from "@/data/site";
import { services, serviceGroups } from "@/data/services";

export function Header() {
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const [mobileServices, setMobileServices] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-emerald/10 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[72px] w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          <div className="relative" onMouseEnter={() => setMega(true)} onMouseLeave={() => setMega(false)}>
            <button onClick={() => setMega(!mega)} aria-expanded={mega} className="rounded-full px-3 py-2 text-sm font-medium text-charcoal hover:bg-mint hover:text-emerald">
              Services ▾
            </button>
            {mega && (
              <div className="absolute left-1/2 top-full w-[720px] -translate-x-1/3 pt-3">
                <div className="grid grid-cols-3 gap-6 rounded-card border border-emerald/10 bg-white p-6 shadow-lift animate-fade-up">
                  {serviceGroups.map((g) => (
                    <div key={g}>
                      <p className="mb-3 text-xs font-bold uppercase tracking-wider text-emerald">{g}</p>
                      <ul className="space-y-2">
                        {services.filter((s) => s.group === g).map((s) => (
                          <li key={s.slug}><Link href={`/services/${s.slug}`} className="text-sm text-charcoal/80 hover:text-emerald">{s.title}</Link></li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="rounded-full px-3 py-2 text-sm font-medium text-charcoal hover:bg-mint hover:text-emerald">{l.label}</Link>
          ))}
        </nav>
        <div className="hidden lg:block"><Button href="/contact" variant="cta">Free Consultation</Button></div>
        <button className="grid h-11 w-11 place-items-center rounded-xl border border-emerald/20 text-2xl text-forest lg:hidden" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "×" : "☰"}
        </button>
      </div>
      {open && (
        <nav className="max-h-[calc(100vh-72px)] overflow-y-auto border-t border-emerald/10 bg-white px-4 py-4 lg:hidden" aria-label="Mobile">
          <button className="flex w-full items-center justify-between rounded-xl px-3 py-3 font-semibold text-forest hover:bg-mint" onClick={() => setMobileServices(!mobileServices)} aria-expanded={mobileServices}>
            Services <span>{mobileServices ? "−" : "+"}</span>
          </button>
          {mobileServices && (
            <div className="mb-2 ml-3 space-y-4 border-l-2 border-mint pl-4">
              {serviceGroups.map((g) => (
                <div key={g}>
                  <p className="mb-1 text-xs font-bold uppercase tracking-wider text-emerald">{g}</p>
                  {services.filter((s) => s.group === g).map((s) => (
                    <Link key={s.slug} href={`/services/${s.slug}`} onClick={() => setOpen(false)} className="block py-1.5 text-sm text-charcoal/80">{s.title}</Link>
                  ))}
                </div>
              ))}
            </div>
          )}
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 font-semibold text-forest hover:bg-mint">{l.label}</Link>
          ))}
          <Button href="/contact" variant="cta" className="mt-4 w-full">Free Consultation</Button>
        </nav>
      )}
    </header>
  );
}
