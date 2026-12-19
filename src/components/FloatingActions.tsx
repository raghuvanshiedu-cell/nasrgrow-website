import Link from "next/link";
import { site } from "@/data/site";
export function FloatingActions() {
  const base = "flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold shadow-lift transition hover:-translate-y-0.5";
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2">
      <Link href="/free-audit" className={`${base} bg-amber text-forest`}>Free Audit</Link>
      <a href={site.whatsappHref} target="_blank" rel="noreferrer" className={`${base} bg-[#25D366] text-white`}>WhatsApp</a>
      <a href={site.phoneHref} className={`${base} bg-forest text-white`}>Call</a>
    </div>
  );
}
