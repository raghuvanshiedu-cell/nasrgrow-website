import { LeadForm } from "@/components/forms/LeadForm";
import { PageHero } from "@/components/pages/PageHero";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Contact NasrGrow",
  "Contact NasrGrow by NASR Technologies for SEO, AI search, web and app development, content and paid advertising. Call or WhatsApp +91 7706834108.",
  "/contact",
);

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell us what you want to grow"
        intro="Share your goal, website and the service you are considering. Prefer to talk first? Call or WhatsApp us directly."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-5">
            <Card>
              <h2 className="text-xl font-bold text-forest">Call or WhatsApp</h2>
              <p className="mt-2 leading-7 text-charcoal/70">Fastest route for an immediate response.</p>
              <p className="mt-4 flex flex-wrap gap-3">
                <a href={site.phoneHref} className="rounded-full bg-emerald px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-dark">
                  Call {site.phoneDisplay}
                </a>
                <a href={site.whatsappHref} target="_blank" rel="noreferrer" className="rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white">
                  WhatsApp
                </a>
              </p>
            </Card>
            <Card>
              <h2 className="text-xl font-bold text-forest">Email and address</h2>
              <ul className="mt-3 space-y-2 leading-7 text-charcoal/70">
                <li>Email: {site.email}</li>
                <li>Address: {site.address}</li>
                <li>Response time: placeholder — add expected response window</li>
              </ul>
            </Card>
            <Card>
              <h2 className="text-xl font-bold text-forest">What happens next?</h2>
              <ol className="mt-3 list-decimal space-y-2 pl-5 leading-7 text-charcoal/70">
                <li>We review your website, market and goal.</li>
                <li>You receive honest next-step recommendations.</li>
                <li>Scope and placeholder pricing are confirmed in writing before any work.</li>
              </ol>
            </Card>
          </div>
          <LeadForm variant="consultation" />
        </div>
      </Section>
    </>
  );
}
