import { LeadForm } from "@/components/forms/LeadForm";
import { FaqList } from "@/components/pages/FaqList";
import { PageHero } from "@/components/pages/PageHero";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema";

export const metadata = pageMetadata(
  "Free SEO & AI Visibility Audit",
  "Request a free manual SEO and AI visibility audit from NasrGrow. A person reviews your site — no invented audit score, no obligation.",
  "/free-audit",
);

const checks = [
  { title: "Technical SEO", text: "Crawlability, indexation, speed, mobile usability and site structure." },
  { title: "Search visibility", text: "Which searches you appear for, where competitors win, and the gaps worth closing first." },
  { title: "AI visibility", text: "How clearly AI tools can understand, cite and recommend your business." },
  { title: "Conversion path", text: "Whether visitors can understand your offer and contact you without friction." },
];
const faqs = [
  { question: "Is the audit really free?", answer: "Yes. The initial manual review and recommendations are free with no obligation. If you later choose paid work, scope and price are confirmed in writing first." },
  { question: "Will I get an audit score?", answer: "No invented score is shown. A person reviews your site and explains the findings and priorities in plain language, which is more useful than a single automated number." },
  { question: "What do you need from me?", answer: "Your website address, contact details and what you want to grow. Analytics or Search Console access can deepen the review but is not required to start." },
  { question: "How is the audit delivered?", answer: "Delivery format and response time are placeholders to confirm at launch. The form emails your request once email delivery is configured; call or WhatsApp for the fastest response." },
];

export default function FreeAuditPage() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <PageHero
        eyebrow="Free audit"
        title="Free SEO & AI Visibility Audit"
        intro="A person reviews your website, search presence and AI visibility, then explains what to fix first. No fake score, no obligation."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Free Audit" }]}
      />

      <Section>
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_0.95fr]">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-forest">What we check</h2>
            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              {checks.map((check, index) => (
                <Card key={check.title}>
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-mint font-extrabold text-emerald">{index + 1}</span>
                  <h3 className="mt-4 text-lg font-bold text-forest">{check.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-charcoal/70">{check.text}</p>
                </Card>
              ))}
            </div>
            <p className="mt-6 leading-7 text-charcoal/70">
              You receive prioritised recommendations: quick fixes, bigger opportunities and what can wait.
              If another supplier or a DIY fix is the better route, we will say so.
            </p>
          </div>
          <LeadForm variant="audit" />
        </div>
      </Section>

      <Section tone="mint" eyebrow="FAQs" title="Audit questions, answered directly">
        <FaqList faqs={faqs} />
      </Section>
    </>
  );
}
