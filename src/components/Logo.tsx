import Link from "next/link";
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="NasrGrow home">
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald text-lg font-black text-white">N</span>
      <span className={`text-xl font-extrabold tracking-tight ${light ? "text-white" : "text-forest"}`}>
        Nasr<span className="text-emerald">Grow</span>
        <span className={`block text-[10px] font-semibold uppercase tracking-[0.16em] ${light ? "text-white/60" : "text-charcoal/50"}`}>by NASR Technologies</span>
      </span>
    </Link>
  );
}
