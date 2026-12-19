import { PageHero } from "@/components/pages/PageHero";
import { Section } from "@/components/ui/Section";

export type LegalSection = { heading: string; paragraphs: string[] };

export function LegalPage({ title, intro, sections }: {
  title: string; intro: string; sections: LegalSection[];
}) {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title={title}
        intro={intro}
        breadcrumb={[{ label: "Home", href: "/" }, { label: title }]}
      />
      <Section>
        <article className="mx-auto max-w-3xl">
          <p className="rounded-card border border-amber/40 bg-amber/10 p-5 font-medium leading-7 text-charcoal/85">
            Placeholder legal text — replace with reviewed terms for NASR Technologies, including final
            email, address, jurisdiction and effective date, before launch. This draft is not legal advice.
          </p>
          <p className="mt-6 text-sm font-semibold text-charcoal/60">Effective date: placeholder</p>
          {sections.map((section) => (
            <div key={section.heading} className="mt-10">
              <h2 className="text-2xl font-extrabold tracking-tight text-forest">{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-3 leading-8 text-charcoal/75">{paragraph}</p>
              ))}
            </div>
          ))}
        </article>
      </Section>
    </>
  );
}
