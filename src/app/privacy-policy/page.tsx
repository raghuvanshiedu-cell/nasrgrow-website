import { LegalPage } from "@/components/pages/LegalPage";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Privacy Policy",
  "Placeholder NasrGrow privacy policy covering enquiry data, cookies, analytics and your rights. Final reviewed text will replace this draft before launch.",
  "/privacy-policy",
);

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="How NasrGrow by NASR Technologies handles personal information submitted through this website."
      sections={[
        { heading: "Information we collect", paragraphs: ["Placeholder — describe enquiry details submitted through forms (name, phone, email, website and message), plus technical data such as device, browser and pages visited where analytics are enabled."] },
        { heading: "How we use information", paragraphs: ["Placeholder — responding to enquiries, providing requested audits or consultations, improving the website, and meeting legal obligations. Marketing messages are sent only with appropriate consent."] },
        { heading: "Cookies and analytics", paragraphs: ["Placeholder — list cookies and analytics tools actually in use at launch, their purpose, and how visitors can control them."] },
        { heading: "Sharing and processors", paragraphs: ["Placeholder — name categories of service providers used for email delivery, hosting, analytics and spam protection. Personal data is not sold."] },
        { heading: "Retention and security", paragraphs: ["Placeholder — state how long enquiry data is kept and the reasonable technical and organisational measures protecting it."] },
        { heading: "Your rights", paragraphs: ["Placeholder — explain rights to access, correct or delete personal data under applicable law, and how to exercise them."] },
        { heading: "Contact", paragraphs: [`Placeholder — privacy contact email and postal address to be added. Until then, call ${site.phoneDisplay}. Email: ${site.email}. Address: ${site.address}.`] },
      ]}
    />
  );
}
