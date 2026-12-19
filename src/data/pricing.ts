export type Plan = {
  name: string;
  price: string;
  period: string;
  blurb: string;
  features: string[];
  highlighted?: boolean;
};

// PLACEHOLDER prices — edit here, no layout changes needed.
export const plans: Plan[] = [
  {
    name: "Starter",
    price: "₹—",
    period: "/month",
    blurb: "Placeholder plan for small businesses building a sound digital foundation.",
    features: ["Technical SEO essentials", "Local visibility setup", "Monthly progress report", "Email support"],
  },
  {
    name: "Growth",
    price: "₹—",
    period: "/month",
    blurb: "Placeholder plan for businesses ready to publish and promote consistently.",
    features: ["Everything in Starter", "Content planning", "AI-search visibility work", "Monthly strategy call"],
  },
  {
    name: "Pro",
    price: "₹—",
    period: "/month",
    blurb: "Placeholder plan for teams that need growth and development support together.",
    features: ["Everything in Growth", "Landing-page improvements", "Paid-media management option", "Priority support"],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    blurb: "Placeholder plan for larger or multi-location organisations with custom scope.",
    features: ["Everything in Pro", "Dedicated planning", "Custom integrations", "Agreed service levels"],
  },
];

export type ComparisonValue = boolean | string;
export type ComparisonRow = {
  feature: string;
  values: [ComparisonValue, ComparisonValue, ComparisonValue, ComparisonValue];
};

// Values follow the plan order above: Starter, Growth, Pro, Enterprise.
export const comparisonRows: ComparisonRow[] = [
  { feature: "Technical SEO audit", values: [true, true, true, true] },
  { feature: "Local SEO / business profile support", values: [true, true, true, true] },
  { feature: "AI search (GEO / AEO) optimisation", values: [false, true, true, true] },
  { feature: "Content planning", values: ["Basic", "Monthly", "Monthly", "Custom"] },
  { feature: "Website / landing-page improvements", values: [false, "Limited", true, "Custom"] },
  { feature: "Paid advertising management", values: [false, false, "Optional", "Custom"] },
  { feature: "Reporting", values: ["Monthly", "Monthly", "Monthly + call", "Custom"] },
  { feature: "Support", values: ["Email", "Email", "Priority", "Agreed SLA"] },
];
