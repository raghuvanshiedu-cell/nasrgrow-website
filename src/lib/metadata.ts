import type { Metadata } from "next";
import { siteUrl } from "@/lib/site-url";

/** Unique title/description/canonical/Open Graph/Twitter for a page. */
export function pageMetadata(title: string, description: string, path: string): Metadata {
  const ogTitle = title.includes("NasrGrow") ? title : `${title} | NasrGrow`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: ogTitle,
      description,
      url: path,
      type: "website",
      siteName: "NasrGrow",
      locale: "en_IN",
    },
    twitter: { card: "summary_large_image", title: ogTitle, description },
  };
}

export { siteUrl };
