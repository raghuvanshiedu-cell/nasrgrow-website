import { FaqList } from "@/components/pages/FaqList";
import { PageHero } from "@/components/pages/PageHero";
import { PricingPlans } from "@/components/pages/PricingPlans";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema";

export const metadata = pageMetadata(
  "Pricing",
  "Placeholder NasrGrow pricing plans with feature comparison. Final prices and scope are confirmed in writing before any engagement.",
  "/pricing",
);

const faqs = [
  { question: "Why are prices shown as placeholders?", answer: "NasrGrow is finalising its packages, so prices are labelled placeholders rather than invented figures. Final pricing depends on scope, market and deliverables, and is confirmed in writing before work begins." },
  { question: "Can we start with one service instead of a plan?", answer: "Yes. Many businesses start with a single priority — an audit, a website, local SEO or a campaign — then expand once results and working fit are proven." },
  { question: "Is ad spend included in plan prices?", answer: "No. Advertising spend is paid by you directly to the platform from your own account, so you keep control and full visibility. Management scope is agreed separately." },
  { question: "Are there long lock-in contracts?", answer: "Terms are agreed before engagement and stated plainly. We prefer to earn continuation through reporting and results rather than lock-in clauses." },
];

export default function PricingPage() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <PageHero
        eyebrow="Pricing"
        title="Clear packages, honest placeholder prices"
        intro="Four placeholder plans show how engagements can be structured, with the third highlighted. Final prices are being finalised — scope and cost are always confirmed in writing before you commit."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Pricing" }]}
      >
        <Button href="/free-audit" variant="cta" className="mt-8">Start with a free audit</Button>
      </PageHero>

      <Section eyebrow="Plans" title="Choose a starting point, then tailor it">
        <PricingPlans />
      </Section>

      <Section tone="mint" eyebrow="FAQs" title="Pricing questions, answered directly">
        <FaqList faqs={faqs} />
        <div className="mt-10 text-center">
          <Button href="/contact" variant="cta">Discuss your budget and goals</Button>
        </div>
      </Section>
    </>
  );
}
