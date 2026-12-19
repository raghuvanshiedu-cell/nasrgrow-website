import { site } from "@/data/site";
import type { Service } from "@/data/services";
import type { Post } from "@/data/blog";
import { absoluteUrl, siteUrl } from "@/lib/site-url";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: site.name,
    legalName: site.legalName,
    url: siteUrl,
    slogan: site.tagline,
    telephone: site.phoneDisplay.replace(/\s/g, ""),
    contactPoint: {
      "@type": "ContactPoint",
      telephone: site.phoneDisplay.replace(/\s/g, ""),
      contactType: "sales",
      availableLanguage: ["en", "hi"],
    },
    // Email, postal address and sameAs social profiles are placeholders in
    // src/data/site.ts — add them here only once real values exist.
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: site.name,
    url: siteUrl,
    publisher: { "@id": `${siteUrl}/#organization` },
    inLanguage: "en-IN",
  };
}

export function serviceSchema(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.metaDescription,
    url: absoluteUrl(`/services/${service.slug}`),
    serviceType: service.title,
    category: service.group,
    provider: { "@id": `${siteUrl}/#organization` },
    areaServed: "IN",
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function articleSchema(post: Post) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription,
    url: absoluteUrl(`/blog/${post.slug}`),
    articleSection: post.category,
    inLanguage: "en-IN",
    author: { "@id": `${siteUrl}/#organization` },
    publisher: { "@id": `${siteUrl}/#organization` },
    // datePublished intentionally omitted until placeholder drafts get real dates.
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
