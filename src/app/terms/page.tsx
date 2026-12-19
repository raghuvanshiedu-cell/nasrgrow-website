import { LegalPage } from "@/components/pages/LegalPage";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Terms of Service",
  "Placeholder NasrGrow terms covering services, placeholder pricing, responsibilities and liability. Final reviewed text will replace this draft before launch.",
  "/terms",
);

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      intro="The placeholder terms governing use of this website and NasrGrow services by NASR Technologies."
      sections={[
        { heading: "Services", paragraphs: ["Placeholder — describe SEO, AI search, development, content and advertising services, and confirm that exact scope is agreed in writing for each engagement."] },
        { heading: "Pricing and payment", paragraphs: ["Placeholder — prices shown on this site are placeholders. Final fees, taxes, payment schedule and third-party costs such as ad spend are confirmed before work begins."] },
        { heading: "Client responsibilities", paragraphs: ["Placeholder — timely content, access, approvals and accurate business information, plus ownership or permission for materials supplied."] },
        { heading: "No guaranteed outcomes", paragraphs: ["Placeholder — search rankings, AI-answer inclusion and advertising results depend on third parties and markets, so specific outcomes are not guaranteed. Process, deliverables and reporting commitments are stated in each agreement."] },
        { heading: "Intellectual property", paragraphs: ["Placeholder — ownership and licence terms for delivered websites, apps, content and campaign assets, and any third-party licences involved."] },
        { heading: "Liability", paragraphs: ["Placeholder — limitations of liability and exclusions, drafted for the applicable jurisdiction and reviewed before launch."] },
        { heading: "Contact", paragraphs: [`Placeholder — legal contact email and postal address to be added. Until then, call ${site.phoneDisplay}. Email: ${site.email}. Address: ${site.address}.`] },
      ]}
    />
  );
}
