import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LeadForm } from "@/components/forms/LeadForm";
import { ServiceCard } from "@/components/pages/Cards";
import { FaqList } from "@/components/pages/FaqList";
import { PageHero } from "@/components/pages/PageHero";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { getService, services } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata(service.metaTitle, service.metaDescription, `/services/${service.slug}`);
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const related = service.related
    .map((relatedSlug) => getService(relatedSlug))
    .filter((item) => item !== undefined);

  return (
    <>
      <JsonLd data={[serviceSchema(service), faqSchema(service.faqs), breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: service.title, path: `/services/${service.slug}` }])]} />
      <PageHero
        eyebrow={service.group}
        title={service.heroTitle}
        intro={service.heroIntro}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
      >
        <ul className="mt-7 flex flex-wrap gap-2">
          {service.items.map((item) => (
            <li key={item} className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-sm font-semibold">
              {item}
            </li>
          ))}
        </ul>
      </PageHero>

      {/* Problem + enquiry form */}
      <Section eyebrow="The problem" title={service.problemTitle}>
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_0.9fr]">
          <ul className="space-y-4">
            {service.problems.map((problem) => (
              <li key={problem} className="flex gap-3 rounded-card border border-emerald/10 bg-mint p-5 leading-7 text-charcoal/80">
                <span aria-hidden="true" className="font-extrabold text-amber-dark">!</span>
                {problem}
              </li>
            ))}
          </ul>
          <div id="enquiry" className="scroll-mt-24">
            <LeadForm variant="consultation" defaultService={service.slug} />
          </div>
        </div>
      </Section>

      {/* What we do */}
      <Section tone="mint" eyebrow="What we do" title={`How our ${service.title.toLowerCase()} works`}>
        <div className="grid gap-5 sm:grid-cols-2">
          {service.whatWeDo.map((item, index) => (
            <Card key={item.title}>
              <span className="grid h-11 w-11 place-items-center rounded-full bg-mint font-extrabold text-emerald">{index + 1}</span>
              <h3 className="mt-4 text-xl font-bold text-forest">{item.title}</h3>
              <p className="mt-2 leading-7 text-charcoal/70">{item.text}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Deliverables */}
      <Section eyebrow="Deliverables" title="What you receive">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {service.deliverables.map((deliverable) => (
            <li key={deliverable} className="flex gap-3 rounded-card border border-emerald/10 bg-white p-5 font-medium text-charcoal/85 shadow-card">
              <span className="font-extrabold text-emerald" aria-hidden="true">✓</span>
              {deliverable}
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm text-charcoal/60">
          Exact scope is agreed in writing before work begins. Pricing is currently shown as placeholders on the pricing page.
        </p>
      </Section>

      {/* Process */}
      <Section tone="forest" eyebrow="Process" title="A clear path from first call to improvement">
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {service.process.map((step, index) => (
            <li key={step.title} className="rounded-card border border-white/10 bg-white/5 p-6">
              <p className="text-sm font-extrabold uppercase tracking-wider text-amber">Step {index + 1}</p>
              <h3 className="mt-2 text-xl font-bold">{step.title}</h3>
              <p className="mt-2 leading-7 text-white/80">{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* FAQs */}
      <Section eyebrow="FAQs" title={`${service.title} questions, answered directly`}>
        <FaqList faqs={service.faqs} />
      </Section>

      {/* Related services */}
      <Section tone="mint" eyebrow="Related services" title="Often combined with">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => (
            <ServiceCard key={item.slug} service={item} />
          ))}
        </div>
        <div className="mt-10 rounded-card bg-forest p-7 text-white sm:p-10">
          <h2 className="max-w-2xl text-3xl font-extrabold tracking-tight">Not sure where to start?</h2>
          <p className="mt-3 max-w-2xl leading-7 text-white/80">
            Request a free SEO & AI Visibility Audit. A person reviews your site — we never show an invented score.
          </p>
          <Button href="/free-audit" variant="cta" className="mt-6">Request my free audit</Button>
        </div>
      </Section>
    </>
  );
}
