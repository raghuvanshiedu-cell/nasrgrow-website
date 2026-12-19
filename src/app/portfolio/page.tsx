import { PageHero } from "@/components/pages/PageHero";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { portfolioItems } from "@/data/home";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Portfolio",
  "NasrGrow portfolio placeholders. Real projects, services used and verified outcomes will be published here as work is completed and permission is given.",
  "/portfolio",
);

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Work will be shown here — only when it is real"
        intro="NASR Technologies is a new company, so this page uses clearly labelled placeholders instead of borrowed logos, invented case studies or unverifiable results."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Portfolio" }]}
      >
        <Button href="/contact" variant="cta" className="mt-8">Become an early client</Button>
      </PageHero>

      <Section eyebrow="Placeholder projects" title="Case-study slots, ready for verified work">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {portfolioItems.map((item, index) => (
            <Card key={`${item.category}-${index}`} className="flex h-full flex-col">
              <div aria-hidden="true" className="grid h-36 place-items-center rounded-card bg-mint text-sm font-extrabold uppercase tracking-wider text-emerald">
                Image placeholder
              </div>
              <p className="mt-5 text-xs font-extrabold uppercase tracking-wider text-emerald">{item.category}</p>
              <h2 className="mt-2 text-xl font-bold text-forest">{item.title}</h2>
              <p className="mt-2 text-sm leading-6 text-charcoal/70">{item.text}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="mint" eyebrow="Our standard" title="What every future case study will include">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {["The client and sector, with permission", "The problem and starting point", "Services used and work delivered", "Verified outcomes with dates and source"].map((item) => (
            <li key={item} className="rounded-card border border-emerald/10 bg-white p-5 font-medium text-charcoal/85 shadow-card">
              <span className="mb-2 block font-extrabold text-emerald" aria-hidden="true">✓</span>{item}
            </li>
          ))}
        </ul>
        <Button href="/free-audit" variant="cta" className="mt-8">Request a free audit</Button>
      </Section>
    </>
  );
}
