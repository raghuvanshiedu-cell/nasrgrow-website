// Editable blog content. PLACEHOLDER drafts — replace with real, reviewed
// articles (and real dates/authors) before promoting them.
export type PostSection = { heading: string; paragraphs: string[] };
export type Post = {
  slug: string; title: string; excerpt: string; category: string; date: string;
  author: string; readingTime: string; metaDescription: string;
  intro: string; sections: PostSection[]; relatedService: string;
};
export const posts: Post[] = [
  {
    slug: "placeholder-geo-guide",
    title: "Placeholder: What is GEO?",
    excerpt: "Placeholder excerpt — replace with a real article summary.",
    category: "AI Search", date: "Coming soon", author: "Author placeholder", readingTime: "— min read",
    metaDescription: "Placeholder article outline explaining GEO (Generative Engine Optimisation) — replace with the finished NasrGrow guide before promotion.",
    intro: "Placeholder draft: this outline shows the planned structure of the finished article. Replace every section with reviewed, original guidance before sharing it.",
    sections: [
      { heading: "Placeholder: GEO in one paragraph", paragraphs: ["Placeholder — define Generative Engine Optimisation in plain English and how it differs from traditional SEO."] },
      { heading: "Placeholder: Why AI answers change discovery", paragraphs: ["Placeholder — explain how customers increasingly ask AI tools for recommendations, and what that means for business visibility."] },
      { heading: "Placeholder: First steps for a small business", paragraphs: ["Placeholder — list practical first steps: entity clarity, answer-first pages, structured data and genuine reviews."] },
    ],
    relatedService: "ai-search-geo",
  },
  {
    slug: "placeholder-local-seo",
    title: "Placeholder: Local SEO basics",
    excerpt: "Placeholder excerpt — replace with a real article summary.",
    category: "SEO", date: "Coming soon", author: "Author placeholder", readingTime: "— min read",
    metaDescription: "Placeholder article outline covering local SEO basics for nearby customers — replace with the finished NasrGrow guide before promotion.",
    intro: "Placeholder draft: this outline shows the planned structure of the finished article. Replace every section with reviewed, original guidance before sharing it.",
    sections: [
      { heading: "Placeholder: How local results work", paragraphs: ["Placeholder — explain maps, business profiles and “near me” searches in plain English."] },
      { heading: "Placeholder: Profile and review essentials", paragraphs: ["Placeholder — cover categories, photos, hours, review requests and responses."] },
      { heading: "Placeholder: Local pages that help customers", paragraphs: ["Placeholder — explain service-area pages written for residents, not duplicated templates."] },
    ],
    relatedService: "local-seo",
  },
  {
    slug: "placeholder-website-speed",
    title: "Placeholder: Why website speed matters",
    excerpt: "Placeholder excerpt — replace with a real article summary.",
    category: "Development", date: "Coming soon", author: "Author placeholder", readingTime: "— min read",
    metaDescription: "Placeholder article outline on website speed, mobile visitors and enquiries — replace with the finished NasrGrow guide before promotion.",
    intro: "Placeholder draft: this outline shows the planned structure of the finished article. Replace every section with reviewed, original guidance before sharing it.",
    sections: [
      { heading: "Placeholder: Speed and first impressions", paragraphs: ["Placeholder — explain how slow mobile pages lose visitors before the offer is understood."] },
      { heading: "Placeholder: What usually slows a site down", paragraphs: ["Placeholder — cover images, scripts, hosting and page-builder bloat."] },
      { heading: "Placeholder: Measuring before optimising", paragraphs: ["Placeholder — describe testing on real phones and prioritising fixes by impact."] },
    ],
    relatedService: "web-development",
  },
];
export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}
