import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import type { Post } from "@/data/blog";
import type { Service } from "@/data/services";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Card className="flex h-full flex-col">
      <Badge>{service.group}</Badge>
      <h3 className="mt-4 text-lg font-bold text-forest">{service.title}</h3>
      <p className="mt-2 text-sm leading-6 text-charcoal/70">{service.summary}</p>
      <ul className="mt-4 space-y-1.5 text-sm text-charcoal/70">
        {service.items.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="font-bold text-emerald" aria-hidden="true">✓</span>{item}
          </li>
        ))}
      </ul>
      <Link href={`/services/${service.slug}`} className="mt-auto inline-flex pt-5 text-sm font-bold text-emerald hover:text-emerald-dark">
        Learn more <span aria-hidden="true">→</span>
      </Link>
    </Card>
  );
}

export function BlogCard({ post }: { post: Post }) {
  return (
    <Card className="flex h-full flex-col">
      <div className="flex flex-wrap items-center gap-2">
        <Badge>{post.category}</Badge>
        <span className="text-xs font-semibold text-charcoal/50">{post.date}</span>
      </div>
      <h3 className="mt-4 text-lg font-bold text-forest">{post.title}</h3>
      <p className="mt-2 text-sm leading-6 text-charcoal/70">{post.excerpt}</p>
      <Link href={`/blog/${post.slug}`} className="mt-auto inline-flex pt-5 text-sm font-bold text-emerald hover:text-emerald-dark">
        Read article <span aria-hidden="true">→</span>
      </Link>
    </Card>
  );
}
