import Link from "next/link";
import { PageHero } from "@/components/pages/PageHero";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { industries } from "@/data/industries";
import { getService } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Industries We Support",
  "NasrGrow supports healthcare, education, real estate, e-commerce, professional services, hospitality, manufacturing and local services with SEO, AI search and development.",
  "/industries",
);

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Growth plans shaped around how your customers buy"
        intro="Different industries are discovered, compared and chosen in different ways. These are sectors NasrGrow is set up to support — as a new company we label them honestly rather than claiming a client history we have not yet built."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Industries" }]}
      >
        <Button href="/contact" variant="cta" className="mt-8">Discuss your industry</Button>
      </PageHero>

      <Section eyebrow="Sectors" title="Where we can help first">
        <div className="grid gap-5 md:grid-cols-2">
          {industries.map((industry) => (
            <Card key={industry.slug} className="flex h-full flex-col">
              <h2 className="text-2xl font-extrabold text-forest">{industry.title}</h2>
              <p className="mt-2 leading-7 text-charcoal/70">{industry.summary}</p>
              <h3 className="mt-5 text-sm font-extrabold uppercase tracking-wide text-emerald">Common challenges</h3>
              <ul className="mt-2 space-y-1.5 text-sm leading-6 text-charcoal/70">
                {industry.challenges.map((item) => <li key={item}>• {item}</li>)}
              </ul>
              <h3 className="mt-4 text-sm font-extrabold uppercase tracking-wide text-emerald">Opportunities</h3>
              <ul className="mt-2 space-y-1.5 text-sm leading-6 text-charcoal/70">
                {industry.opportunities.map((item) => <li key={item}>• {item}</li>)}
              </ul>
              <div className="mt-auto flex flex-wrap gap-2 pt-6">
                {industry.services.map((slug) => {
                  const service = getService(slug);
                  return service ? (
                    <Link key={slug} href={`/services/${slug}`} className="rounded-full bg-mint px-3 py-1.5 text-xs font-bold text-emerald hover:bg-emerald hover:text-white">
                      {service.title}
                    </Link>
                  ) : null;
                })}
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="forest" eyebrow="Next step" title="Your industry not listed?">
        <p className="max-w-2xl leading-8 text-white/80">
          The underlying system — be found, be trusted, make contact easy, measure enquiries — applies widely.
          Tell us how your customers buy and we will say honestly whether we are the right fit.
        </p>
        <Button href="/free-audit" variant="cta" className="mt-7">Request a free audit</Button>
      </Section>
    </>
  );
}
