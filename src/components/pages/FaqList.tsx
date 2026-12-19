import type { ServiceFaq } from "@/data/services";

/** Answer-first FAQs using native details/summary for accessibility. */
export function FaqList({ faqs }: { faqs: ServiceFaq[] }) {
  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {faqs.map((faq) => (
        <details key={faq.question} className="group rounded-card border border-emerald/10 bg-white p-5 shadow-card">
          <summary className="cursor-pointer list-none font-bold text-forest marker:hidden [&::-webkit-details-marker]:hidden">
            <span className="flex items-center justify-between gap-4">
              {faq.question}
              <span aria-hidden="true" className="text-xl text-emerald transition group-open:rotate-45">+</span>
            </span>
          </summary>
          <p className="mt-3 leading-7 text-charcoal/75">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
