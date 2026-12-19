import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { comparisonRows, plans, type ComparisonValue } from "@/data/pricing";

function Cell({ value }: { value: ComparisonValue }) {
  if (value === true) return <span className="font-bold text-emerald" aria-label="Included">✓</span>;
  if (value === false) return <span className="text-charcoal/35" aria-label="Not included">—</span>;
  return <span>{value}</span>;
}

/** Placeholder plans + comparison. Prices live in src/data/pricing.ts. */
export function PricingPlans() {
  return (
    <>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {plans.map((plan) => (
          <article
            key={plan.name}
            className={`relative flex h-full flex-col rounded-card border p-6 shadow-card ${
              plan.highlighted ? "border-amber bg-forest text-white shadow-lift" : "border-emerald/10 bg-white"
            }`}
          >
            {plan.highlighted && (
              <span className="absolute -top-3 left-6"><Badge tone="amber">Most popular placeholder</Badge></span>
            )}
            <h3 className={`text-xl font-extrabold ${plan.highlighted ? "text-white" : "text-forest"}`}>{plan.name}</h3>
            <p className="mt-4">
              <span className="text-4xl font-extrabold">{plan.price}</span>
              <span className={plan.highlighted ? "text-white/70" : "text-charcoal/60"}>{plan.period}</span>
            </p>
            <p className={`mt-1 text-xs font-semibold uppercase tracking-wide ${plan.highlighted ? "text-amber" : "text-emerald"}`}>
              Placeholder price
            </p>
            <p className={`mt-3 text-sm leading-6 ${plan.highlighted ? "text-white/80" : "text-charcoal/70"}`}>{plan.blurb}</p>
            <ul className="mt-5 space-y-2 text-sm">
              {plan.features.map((feature) => (
                <li key={feature} className="flex gap-2">
                  <span className="font-bold text-emerald" aria-hidden="true">✓</span>{feature}
                </li>
              ))}
            </ul>
            <Button href="/contact" variant={plan.highlighted ? "cta" : "primary"} className="mt-auto w-full translate-y-0 pt-2.5">
              <span className="py-1">Discuss {plan.name}</span>
            </Button>
          </article>
        ))}
      </div>

      <div className="mt-10 overflow-x-auto rounded-card border border-emerald/10 bg-white shadow-card">
        <table className="w-full min-w-[720px] text-left text-sm">
          <caption className="px-5 pt-5 text-left text-lg font-extrabold text-forest">
            Compare placeholder plans
          </caption>
          <thead>
            <tr className="border-b border-emerald/10">
              <th scope="col" className="px-5 py-4 font-bold text-forest">Feature</th>
              {plans.map((plan) => (
                <th key={plan.name} scope="col" className={`px-5 py-4 font-bold ${plan.highlighted ? "text-amber-dark" : "text-forest"}`}>
                  {plan.name}{plan.highlighted ? " ★" : ""}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {comparisonRows.map((row) => (
              <tr key={row.feature} className="border-b border-emerald/5 last:border-0">
                <th scope="row" className="px-5 py-3.5 font-medium text-charcoal/80">{row.feature}</th>
                {row.values.map((value, index) => (
                  <td key={index} className="px-5 py-3.5"><Cell value={value} /></td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-sm text-charcoal/60">
        Placeholder pricing only — final prices, inclusions and terms will be confirmed in writing before any engagement.
      </p>
    </>
  );
}
