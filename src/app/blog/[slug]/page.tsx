import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogCard } from "@/components/pages/Cards";
import { PageHero } from "@/components/pages/PageHero";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { getPost, posts } from "@/data/blog";
import { getService } from "@/data/services";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/JsonLd";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const metadata = pageMetadata(post.title, post.metaDescription, `/blog/${post.slug}`);
  return { ...metadata, openGraph: { ...metadata.openGraph, type: "article" } };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const service = getService(post.relatedService);
  const more = posts.filter((item) => item.slug !== post.slug);

  return (
    <>
      <JsonLd data={[articleSchema(post), breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }, { name: post.title, path: `/blog/${post.slug}` }])]} />
      <PageHero
        eyebrow={post.category}
        title={post.title}
        intro={post.excerpt}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: post.title },
        ]}
      >
        <p className="mt-6 text-sm text-white/70">
          {post.author} · {post.date} · {post.readingTime}
        </p>
      </PageHero>

      <Section>
        <article className="mx-auto max-w-3xl">
          <p className="rounded-card border border-amber/40 bg-amber/10 p-5 font-medium leading-7 text-charcoal/85">
            Placeholder draft — replace with the finished, reviewed article before promoting this page.
          </p>
          <p className="mt-8 text-lg leading-8 text-charcoal/80">{post.intro}</p>
          {post.sections.map((section) => (
            <div key={section.heading} className="mt-10">
              <h2 className="text-2xl font-extrabold tracking-tight text-forest">{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-3 leading-8 text-charcoal/75">{paragraph}</p>
              ))}
            </div>
          ))}
          {service && (
            <div className="mt-12 rounded-card bg-forest p-7 text-white">
              <h2 className="text-2xl font-extrabold">Need help with {service.title.toLowerCase()}?</h2>
              <p className="mt-2 leading-7 text-white/80">{service.summary}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button href={`/services/${service.slug}`} variant="cta">Explore {service.title}</Button>
                <Button href="/free-audit" variant="outline" className="!border-white/40 !text-white hover:!bg-white/10">Free audit</Button>
              </div>
            </div>
          )}
          <p className="mt-8 text-sm">
            <Link href="/blog" className="font-bold text-emerald hover:text-emerald-dark">← Back to all articles</Link>
          </p>
        </article>
      </Section>

      <Section tone="mint" eyebrow="More reading" title="Other placeholder drafts">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {more.map((item) => <BlogCard key={item.slug} post={item} />)}
        </div>
      </Section>
    </>
  );
}
