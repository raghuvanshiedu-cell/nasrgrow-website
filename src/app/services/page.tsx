import { ServiceCard } from "@/components/pages/Cards";
import { PageHero } from "@/components/pages/PageHero";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { growthProcess } from "@/data/home";
import { serviceGroups, services } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Digital Growth & Development Services",
  "Explore NasrGrow services: SEO, local and e-commerce SEO, link building, AI search (GEO/AEO), web, e-commerce and app development, content, social and paid advertising.",
  "/services",
);

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Growth and development, planned as one system"
        intro="Start with the priority that will move enquiries first, or combine services into a single plan. Every service page explains the problem, what we do, deliverables, process and honest FAQs."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Services" }]}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/free-audit" variant="cta">Free SEO & AI Visibility Audit</Button>
          <Button href="/pricing" variant="outline" className="!border-white/40 !text-white hover:!bg-white/10">See placeholder pricing</Button>
        </div>
      </PageHero>

      {serviceGroups.map((group, index) => (
        <Section
          key={group}
          tone={index % 2 === 1 ? "mint" : "white"}
          eyebrow={group}
          title={group === "SEO & AI Search" ? "Be found on search and in AI answers" : group === "Web & App Development" ? "Build the product behind the growth" : "Content and campaigns that create demand"}
        >
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.filter((s) => s.group === group).map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </Section>
      ))}

      <Section eyebrow="Our process" title="The same disciplined sequence, whichever service you choose" tone="forest">
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {growthProcess.map((step, index) => (
            <li key={step.title} className="rounded-card border border-white/10 bg-white/5 p-6">
              <p className="text-sm font-extrabold uppercase tracking-wider text-amber">Step {index + 1}</p>
              <h3 className="mt-2 text-xl font-bold">{step.title}</h3>
              <p className="mt-2 leading-7 text-white/80">{step.text}</p>
            </li>
          ))}
        </ol>
        <Button href="/contact" variant="cta" className="mt-8">Discuss your priorities</Button>
      </Section>
    </>
  );
}
