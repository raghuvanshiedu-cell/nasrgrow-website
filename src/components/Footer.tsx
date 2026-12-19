import Link from "next/link";
import { Logo } from "./Logo";
import { site, navLinks } from "@/data/site";
import { services } from "@/data/services";
export function Footer() {
  return (
    <footer className="bg-forest text-white">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <Logo light />
          <p className="mt-4 text-sm text-white/70">Digital growth and development by NASR Technologies — SEO, AI search, web and app development, content and paid media.</p>
          <div className="mt-4 flex gap-2">
            {site.socials.map((s) => <a key={s.label} href={s.href} aria-label={s.label} className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold hover:bg-emerald">{s.label}</a>)}
          </div>
        </div>
        <div>
          <h3 className="mb-3 font-bold">Services</h3>
          <ul className="space-y-2 text-sm text-white/75">
            {services.map((s) => <li key={s.slug}><Link className="hover:text-amber" href={`/services/${s.slug}`}>{s.title}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-bold">Company</h3>
          <ul className="space-y-2 text-sm text-white/75">
            {navLinks.map((l) => <li key={l.href}><Link className="hover:text-amber" href={l.href}>{l.label}</Link></li>)}
            <li><Link className="hover:text-amber" href="/privacy-policy">Privacy Policy</Link></li>
            <li><Link className="hover:text-amber" href="/terms">Terms</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-bold">Contact</h3>
          <ul className="space-y-2 text-sm text-white/75">
            <li><a className="hover:text-amber" href={site.phoneHref}>{site.phoneDisplay}</a></li>
            <li>{site.email}</li>
            <li>{site.address}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/50">© {new Date().getFullYear()} NasrGrow · NASR Technologies. All rights reserved.</div>
    </footer>
  );
}
