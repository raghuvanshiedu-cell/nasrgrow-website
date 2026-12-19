import { PageHero } from "@/components/pages/PageHero";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { advantagePoints, growthProcess, whyChooseUs } from "@/data/home";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "About NasrGrow",
  "About NasrGrow by NASR Technologies: a new digital growth and development company combining SEO, AI search, websites, apps, content and paid media.",
  "/about",
);

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="A new company, built on honest growth work"
        intro="NasrGrow is the digital growth and development service of NASR Technologies. We combine search, AI visibility, websites, apps, content and paid media so the page that ranks is also the page that converts."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "About" }]}
      >
        <Button href="/contact" variant="cta" className="mt-8">Talk to NasrGrow</Button>
      </PageHero>

      <Section eyebrow="Why we exist" title="Growth thinking, development discipline">
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div className="space-y-5 leading-8 text-charcoal/75">
            <p>
              Many businesses must choose between a marketing agency that cannot build and a development
              team that does not think about acquisition. NasrGrow brings both sides together in one
              accountable plan.
            </p>
            <p>
              Because NASR Technologies is new, we do not borrow credibility. Reviews, statistics, client
              logos and case studies appear on this site only when they are real, verified and published
              with permission. Until then, placeholders are labelled as placeholders.
            </p>
            <p>
              Founder story, team profiles and company registration details are placeholders to be added
              here before launch. For now, the fastest way to judge us is a free audit and a direct
              conversation on <a href={site.phoneHref} className="font-bold text-emerald hover:text-emerald-dark">{site.phoneDisplay}</a>.
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {advantagePoints.map((point) => (
              <li key={point} className="rounded-card border border-emerald/10 bg-mint p-5 leading-7 text-charcoal/85">
                <span className="mb-2 block font-extrabold text-emerald" aria-hidden="true">✓</span>{point}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="mint" eyebrow="Principles" title="How we work">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.map((item) => (
            <Card key={item.title}>
              <h2 className="text-xl font-bold text-forest">{item.title}</h2>
              <p className="mt-2 leading-7 text-charcoal/70">{item.text}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="forest" eyebrow="Process" title="From audit to improvement">
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {growthProcess.map((step, index) => (
            <li key={step.title} className="rounded-card border border-white/10 bg-white/5 p-6">
              <p className="text-sm font-extrabold uppercase tracking-wider text-amber">Step {index + 1}</p>
              <h2 className="mt-2 text-xl font-bold">{step.title}</h2>
              <p className="mt-2 leading-7 text-white/80">{step.text}</p>
            </li>
          ))}
        </ol>
        <Button href="/free-audit" variant="cta" className="mt-8">Request a free audit</Button>
      </Section>
    </>
  );
}
