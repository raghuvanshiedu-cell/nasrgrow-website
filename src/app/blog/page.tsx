import { BlogCard } from "@/components/pages/Cards";
import { PageHero } from "@/components/pages/PageHero";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { posts } from "@/data/blog";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Blog: SEO, AI Search & Development Guides",
  "NasrGrow blog placeholders for practical guides on SEO, AI search (GEO/AEO), websites and apps. Real articles replace these drafts before promotion.",
  "/blog",
);

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Practical guides, without the jargon"
        intro="Answer-first articles on SEO, AI visibility, websites and apps. Current posts are clearly labelled placeholder drafts while the first real guides are prepared."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Blog" }]}
      >
        <Button href="/free-audit" variant="cta" className="mt-8">Get a free audit instead</Button>
      </PageHero>

      <Section eyebrow="Latest articles" title="Placeholder drafts">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => <BlogCard key={post.slug} post={post} />)}
        </div>
        <p className="mt-6 text-sm text-charcoal/60">
          Placeholder posts show the article structure only. Dates, authors and full guidance will be added with the finished articles.
        </p>
      </Section>
    </>
  );
}
