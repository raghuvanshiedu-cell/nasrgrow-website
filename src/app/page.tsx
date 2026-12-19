import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { LeadForm } from "@/components/forms/LeadForm";
import { posts } from "@/data/blog";
import {
  advantagePoints,
  aiVisibilityPoints,
  developmentProcess,
  growthProcess,
  keyNumbers,
  portfolioItems,
  testimonials,
  whyChooseUs,
} from "@/data/home";
import { comparisonRows, plans, type ComparisonValue } from "@/data/pricing";
import { services } from "@/data/services";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "SEO, AI Search, Web & App Development",
  description:
    "NasrGrow by NASR Technologies helps businesses grow with SEO, AI search (GEO/AEO), web and app development, content marketing and paid advertising.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "NasrGrow — Digital Growth & Development",
    description:
      "SEO, AI visibility, websites, apps, content and paid media planned as one growth system.",
    url: "/",
    type: "website",
  },
};

function ComparisonCell({ value }: { value: ComparisonValue }) {
  if (value === true) return <span className="font-bold text-emerald" aria-label="Included">✓</span>;
  if (value === false) return <span className="text-charcoal/35" aria-label="Not included">—</span>;
  return <span>{value}</span>;
}

export default function HomePage() {
  return (
    <>
      {/* 1. Hero + Free SEO & AI Visibility Audit form */}
      <section className="relative overflow-hidden bg-forest text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-emerald/30 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-amber/20 blur-3xl"
        />
        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-24">
          <div className="animate-fade-up">
            <Badge tone="amber">NasrGrow by NASR Technologies</Badge>
            <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
              Grow on search, AI answers <span className="text-amber">and the web.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-white/80 sm:text-lg">
              SEO, AI visibility, websites, apps, content and paid media—planned as one practical
              growth system for businesses that want more enquiries, not more jargon.
            </p>
            <ul className="mt-7 grid gap-3 text-sm text-white/85 sm:grid-cols-2">
              {[
                "Technical, local & e-commerce SEO",
                "GEO and AIEO/AEO for AI answers",
                "Mobile-first websites and apps",
                "Content, social and paid advertising",
              ].map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="font-bold text-amber" aria-hidden="true">✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="#services" variant="outline" className="!border-white/40 !text-white hover:!bg-white/10">
                Explore services
              </Button>
              <a
                href={site.phoneHref}
                className="inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Call {site.phoneDisplay}
              </a>
            </div>
          </div>
          <div id="free-audit" className="scroll-mt-24">
            <LeadForm variant="audit" />
          </div>
        </div>
      </section>

      {/* 2. Key numbers bar — placeholders, clearly labelled */}
      <section aria-label="Key numbers" className="border-b border-emerald/10 bg-white">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-2 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {keyNumbers.map((item) => (
            <div key={item.label} className="border-emerald/10 px-3 py-7 text-center odd:border-r lg:border-r lg:last:border-r-0">
              <p className="text-3xl font-extrabold text-forest sm:text-4xl">{item.value}</p>
              <p className="mt-1 text-sm font-semibold text-charcoal">{item.label}</p>
              <p className="mt-1 text-xs text-charcoal/55">{item.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. AI SEO / GEO */}
      <Section
        id="ai-search"
        eyebrow="AI SEO · GEO · AEO"
        title="Customers now ask AI. Make sure your business is in the answer."
        intro="Traditional rankings still matter, but discovery increasingly happens inside AI summaries and chat answers. We structure your site and content so both search engines and AI systems can understand, cite and recommend you."
      >
        <div className="grid gap-5 md:grid-cols-3">
          {aiVisibilityPoints.map((point, index) => (
            <Card key={point.title}>
              <span className="grid h-11 w-11 place-items-center rounded-full bg-mint font-extrabold text-emerald">
                {index + 1}
              </span>
              <h3 className="mt-4 text-xl font-bold text-forest">{point.title}</h3>
              <p className="mt-2 leading-7 text-charcoal/70">{point.text}</p>
            </Card>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/services/ai-search-geo" variant="primary">Explore AI search services</Button>
          <Button href="#free-audit" variant="cta">Check my AI visibility</Button>
        </div>
      </Section>

      {/* 4. Six-step process */}
      <Section
        tone="mint"
        eyebrow="Our process"
        title="A clear path from audit to improvement"
        intro="Every engagement follows the same disciplined sequence, whether the priority is SEO, a new website, an app or paid growth."
      >
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {growthProcess.map((step, index) => (
            <li key={step.title}>
              <Card className="h-full">
                <p className="text-sm font-extrabold uppercase tracking-wider text-emerald">
                  Step {index + 1}
                </p>
                <h3 className="mt-2 text-xl font-bold text-forest">{step.title}</h3>
                <p className="mt-2 leading-7 text-charcoal/70">{step.text}</p>
              </Card>
            </li>
          ))}
        </ol>
      </Section>

      {/* 5. Eight service cards */}
      <Section
        id="services"
        eyebrow="Services"
        title="Everything you need to be found, chosen and contacted"
        intro="Start with one priority or combine services into a single growth plan. Explore all twelve services in detail."
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.filter((service) => service.featured).map((service) => (
            <Card key={service.slug} className="flex h-full flex-col">
              <Badge>{service.group}</Badge>
              <h3 className="mt-4 text-lg font-bold text-forest">{service.title}</h3>
              <p className="mt-2 text-sm leading-6 text-charcoal/70">{service.summary}</p>
              <ul className="mt-4 space-y-1.5 text-sm text-charcoal/70">
                {service.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="font-bold text-emerald" aria-hidden="true">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href={`/services/${service.slug}`}
                className="mt-5 inline-flex pt-1 text-sm font-bold text-emerald hover:text-emerald-dark"
              >
                Learn more <span aria-hidden="true">→</span>
              </Link>
            </Card>
          ))}
        </div>
      </Section>

      {/* 6. The NasrGrow Advantage */}
      <Section tone="forest" eyebrow="The NasrGrow Advantage" title="Growth thinking, development discipline">
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="leading-8 text-white/80">
              Many businesses are forced to choose between a marketing agency that cannot build and a
              development team that does not think about acquisition. NasrGrow brings both sides together,
              so the page that ranks is also the page that converts—and the product behind it can keep improving.
            </p>
            <Button href="#consultation" variant="cta" className="mt-7">
              Discuss your growth plan
            </Button>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {advantagePoints.map((point) => (
              <li key={point} className="rounded-card border border-white/10 bg-white/5 p-5 leading-7 text-white/85">
                <span className="mb-2 block font-extrabold text-amber" aria-hidden="true">✓</span>
                {point}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 7. Development process */}
      <Section
        eyebrow="Development process"
        title="Websites and apps built in visible stages"
        intro="You review the direction before code hardens around the wrong assumptions, and launch is treated as the start of improvement—not the end of the project."
      >
        <ol className="relative grid gap-5 md:grid-cols-5">
          {developmentProcess.map((step, index) => (
            <li key={step.title} className="relative">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-forest font-extrabold text-white">
                {index + 1}
              </span>
              <h3 className="mt-4 text-lg font-bold text-forest">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-charcoal/70">{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* 8. Testimonials — placeholders only */}
      <Section
        tone="mint"
        eyebrow="Testimonials"
        title="Real reviews will appear here"
        intro="NASR Technologies is a new company, so these are clearly marked placeholders—not invented client praise."
      >
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card key={`${testimonial.name}-${index}`} className="flex h-full flex-col">
              <Badge tone="amber">Placeholder</Badge>
              <blockquote className="mt-4 flex-1 leading-7 text-charcoal/75">
                “{testimonial.quote}”
              </blockquote>
              <p className="mt-5 font-bold text-forest">{testimonial.name}</p>
              <p className="text-sm text-charcoal/55">{testimonial.role}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* 9. Four pricing plans + feature comparison */}
      <Section
        id="pricing"
        eyebrow="Pricing"
        title="Plans that scale with your next stage"
        intro="Prices are placeholders until final packages are confirmed. The third plan is highlighted as the intended most-popular option."
      >
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={`flex h-full flex-col ${plan.highlighted ? "!border-amber ring-2 ring-amber/40" : ""}`}
            >
              <div className="min-h-7">{plan.highlighted && <Badge tone="amber">Most popular</Badge>}</div>
              <h3 className="mt-2 text-xl font-bold text-forest">{plan.name}</h3>
              <p className="mt-3 text-4xl font-extrabold tracking-tight text-charcoal">
                {plan.price}
                <span className="text-sm font-medium text-charcoal/50">{plan.period}</span>
              </p>
              <p className="mt-3 text-sm leading-6 text-charcoal/70">{plan.blurb}</p>
              <ul className="mt-5 flex-1 space-y-2 text-sm text-charcoal/75">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <span className="font-bold text-emerald" aria-hidden="true">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                href="#consultation"
                variant={plan.highlighted ? "cta" : "outline"}
                className="mt-6 w-full"
              >
                Discuss {plan.name}
              </Button>
            </Card>
          ))}
        </div>

        <div className="mt-10 overflow-x-auto rounded-card border border-emerald/10 bg-white shadow-card">
          <table className="min-w-[720px] w-full border-collapse text-left text-sm">
            <caption className="px-5 py-4 text-left text-base font-bold text-forest">
              Feature comparison <span className="font-normal text-charcoal/55">(placeholder packages)</span>
            </caption>
            <thead>
              <tr className="bg-mint text-forest">
                <th scope="col" className="px-5 py-3 font-bold">Feature</th>
                {plans.map((plan) => (
                  <th
                    key={plan.name}
                    scope="col"
                    className={`px-5 py-3 text-center font-bold ${plan.highlighted ? "bg-amber/20" : ""}`}
                  >
                    {plan.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row) => (
                <tr key={row.feature} className="border-t border-emerald/10">
                  <th scope="row" className="px-5 py-3 font-medium text-charcoal/80">{row.feature}</th>
                  {row.values.map((value, index) => (
                    <td
                      key={`${row.feature}-${plans[index].name}`}
                      className={`px-5 py-3 text-center text-charcoal/75 ${plans[index].highlighted ? "bg-amber/10" : ""}`}
                    >
                      <ComparisonCell value={value} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-charcoal/55">
          Final prices, inclusions and terms will replace these placeholders before launch.
        </p>
      </Section>

      {/* 10. Portfolio grid — placeholders only */}
      <Section
        tone="mint"
        eyebrow="Portfolio"
        title="Work samples coming soon"
        intro="These slots are placeholders. Real projects will be added with client permission and verified outcomes only."
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {portfolioItems.map((item, index) => (
            <Card key={`${item.category}-${index}`} className="overflow-hidden !p-0">
              <div className="flex h-40 items-end bg-gradient-to-br from-forest via-emerald to-amber/80 p-5">
                <Badge tone="amber">{item.category}</Badge>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-forest">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-charcoal/70">{item.text}</p>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* 11. Why choose us */}
      <Section
        eyebrow="Why choose us"
        title="A practical partner for the work between strategy and launch"
        intro="We focus on the foundations that compound: discoverability, trust, speed and a clear next step for every visitor."
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.map((item) => (
            <Card key={item.title} className="h-full">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-mint font-extrabold text-emerald" aria-hidden="true">
                ✓
              </span>
              <h3 className="mt-4 text-lg font-bold text-forest">{item.title}</h3>
              <p className="mt-2 leading-7 text-charcoal/70">{item.text}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* 12. Blog previews */}
      <Section
        tone="mint"
        eyebrow="Insights"
        title="Useful answers, not content for its own sake"
        intro="Placeholder article previews from the editable blog data file. Real, answer-first articles arrive with the inner pages."
      >
        <div className="grid gap-5 md:grid-cols-3">
          {posts.map((post) => (
            <Card key={post.slug} className="flex h-full flex-col">
              <Badge>{post.category}</Badge>
              <h3 className="mt-4 text-lg font-bold leading-snug text-forest">{post.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-charcoal/70">{post.excerpt}</p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-charcoal/50">{post.date}</p>
              <Link href={`/blog/${post.slug}`} className="mt-3 text-sm font-bold text-emerald hover:text-emerald-dark">
                Read article <span aria-hidden="true">→</span>
              </Link>
            </Card>
          ))}
        </div>
      </Section>

      {/* 13. Consultation form */}
      <section id="consultation" className="scroll-mt-24 bg-forest py-14 text-white sm:py-20">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber">Free consultation</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Tell us where growth is stuck.
            </h2>
            <p className="mt-4 max-w-xl leading-8 text-white/80">
              Whether the problem is visibility, a website that does not convert, or an app idea that
              needs a build plan, start with a straightforward conversation.
            </p>
            <div className="mt-7 space-y-3 text-sm text-white/85">
              <p>
                Call / WhatsApp:{" "}
                <a href={site.phoneHref} className="font-bold text-amber hover:text-white">
                  {site.phoneDisplay}
                </a>
              </p>
              <p>Email: {site.email}</p>
              <p>Address: {site.address}</p>
            </div>
          </div>
          <LeadForm variant="consultation" />
        </div>
      </section>

      {/* 14. Footer is rendered by the root layout. */}
    </>
  );
}
