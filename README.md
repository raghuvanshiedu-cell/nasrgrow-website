# NasrGrow.com — Phase 4: Forms + SEO

Digital growth & development website for **NasrGrow** by NASR Technologies.
Stack: Next.js (App Router) · TypeScript · Tailwind CSS. Mobile-first, Vercel-ready.

Phase 3 adds every inner page on top of the Phase 1 design system and Phase 2
homepage (14 sections, approved order, 8 featured service cards):

- **Services hub** `/services` plus 12 service pages using one reusable
  template (problem, what we do, deliverables, process, answer-first FAQs,
  enquiry form preselected to that service, related services):
  `/services/seo`, `/services/local-seo`, `/services/ecommerce-seo`,
  `/services/link-building`, `/services/ai-search-geo`,
  `/services/web-development`, `/services/ecommerce-development`,
  `/services/web-app-development`, `/services/mobile-app-development`,
  `/services/content-marketing`, `/services/social-media-marketing`,
  `/services/paid-advertising`
- `/industries` — 8 sectors NasrGrow can support (not claimed as past clients)
- `/pricing` — 4 placeholder plans, third highlighted, feature comparison, FAQs
- `/portfolio` — labelled placeholder case-study slots, no invented proof
- `/about` — honest new-company story, principles and process
- `/blog` + `/blog/[slug]` — placeholder article drafts with structure
- `/contact`, `/free-audit` — validated forms posting to `/api/enquiry`
- `/privacy-policy`, `/terms` — labelled placeholder legal drafts

Every page has unique title, meta description, canonical URL and Open Graph
tags (blog posts use article type). Floating WhatsApp, Call and Free Audit
actions remain available; Free Audit now links to `/free-audit`.

Phase 4 wires forms and SEO:

- **`/api/enquiry`** — server-side validation mirroring the client, honeypot
  spam trap, basic per-IP rate limit (5 per 10 minutes), Cloudflare Turnstile
  verification when `TURNSTILE_SECRET_KEY` is set, and email delivery via the
  Resend API when `RESEND_API_KEY` + `ENQUIRY_TO_EMAIL` are set. If email is
  not configured the API returns an honest `503 not_configured` error and the
  form says the enquiry has **not** been sent, offering call/WhatsApp instead.
  No fake success, no fake audit score.
- **Turnstile widget** renders in the form only when
  `NEXT_PUBLIC_TURNSTILE_SITE_KEY` is set.
- **SEO:** `src/app/sitemap.ts` (all static, service and blog routes),
  `src/app/robots.ts` (allow all, disallow `/api/`, sitemap declared),
  Organization + WebSite JSON-LD sitewide, Service + FAQ + Breadcrumb JSON-LD
  on service pages, FAQ JSON-LD on Pricing/Free Audit, Article + Breadcrumb
  JSON-LD on blog posts, Open Graph + Twitter defaults, and canonical URLs
  based on `NEXT_PUBLIC_SITE_URL` (default `https://nasrgrow.com`).
  Schema omits placeholder email/address/socials and blog publish dates until
  real values exist.

Copy `.env.example` to `.env.local` locally, and set the same variables in
Vercel → Settings → Environment Variables for production.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # TypeScript check
npm run build      # production build
```

## Edit content without touching layout

- `src/data/site.ts` — phone, WhatsApp, email/address placeholders, nav, socials
- `src/data/services.ts` — all 12 services: summary, page copy, problems,
  what-we-do, deliverables, FAQs, related links, metadata, homepage `featured`
- `src/data/industries.ts` — sectors, challenges, opportunities, service links
- `src/data/home.ts` — key numbers, processes, advantage, testimonials,
  portfolio and why-choose-us content (placeholders labelled)
- `src/data/pricing.ts` — plans, placeholder prices and comparison rows
- `src/data/blog.ts` — placeholder posts with article structure

Colours are CSS variables in `src/app/globals.css`, mapped in `tailwind.config.ts`:
emerald `#047857`, forest `#052E2B`, amber CTA `#F59E0B`, mint `#F0FDF4`, charcoal `#1F2937`.

## Deploy on Vercel

1. Push this folder to a GitHub repo.
2. Vercel → New Project → import the repo (framework preset: Next.js, defaults fine).
3. Add environment variables from `.env.example` (at minimum `RESEND_API_KEY`
   and `ENQUIRY_TO_EMAIL` for form email; verify your sending domain in Resend
   and set `ENQUIRY_FROM_EMAIL`).
4. Deploy, then add the `nasrgrow.com` domain in Vercel → Settings → Domains and
   point DNS as Vercel instructs. Submit `/sitemap.xml` in Google Search Console.

## Keys/accounts needed in later phases

- **Form email (required for enquiries to arrive):** Resend account + API key,
  destination inbox (`ENQUIRY_TO_EMAIL`), and a verified sending domain for
  `ENQUIRY_FROM_EMAIL`. Until set, forms show an honest not-configured error.
- **Spam protection (recommended):** Cloudflare Turnstile site + secret keys.
- Final email address, business address and prices (currently placeholders).
- Reviewed privacy/terms text with jurisdiction and effective date.
- Vercel account + domain/DNS access for go-live.
- Optional: Google Analytics / Search Console.

## Content rules

NASR Technologies is a new company: no invented reviews, client logos, case studies,
statistics, awards or partner badges. Placeholders are clearly labelled.
Phone: +91 7706834108.

## Roadmap

1. ✅ Design system
2. ✅ Homepage (14 sections, approved order)
3. ✅ Inner pages (services, industries, pricing, portfolio, about, blog,
   contact, free audit, legal)
4. Forms + SEO (email delivery, spam protection, sitemap, robots, schema,
   Lighthouse 90+ target)
5. Browser testing desktop/mobile, screenshots, handover
