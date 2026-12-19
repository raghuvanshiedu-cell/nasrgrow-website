// Editable service catalogue. Homepage shows `featured` services (8 cards);
// header, footer, services hub, service pages and enquiry form use all 12.
// Edit copy here — pages, metadata, FAQs and related links update automatically.

export type ServiceFaq = { question: string; answer: string };
export type ServiceStep = { title: string; text: string };
export type Service = {
  slug: string; title: string; group: string; summary: string; items: string[];
  featured?: boolean; metaTitle: string; metaDescription: string;
  heroTitle: string; heroIntro: string; problemTitle: string; problems: string[];
  whatWeDo: ServiceStep[]; deliverables: string[]; process: ServiceStep[];
  faqs: ServiceFaq[]; related: string[];
};
type RawService = Omit<Service, "process">;

export const serviceGroups = ["SEO & AI Search", "Web & App Development", "Content & Social"] as const;

const processByGroup: Record<string, ServiceStep[]> = {
  "SEO & AI Search": [
    { title: "Audit", text: "We review your website, visibility, competitors and conversion path." },
    { title: "Prioritise", text: "Work is ordered by likely impact on enquiries and sales, not checklist length." },
    { title: "Implement", text: "Changes are made in planned sprints you can review as they land." },
    { title: "Measure & improve", text: "Visibility, traffic quality and enquiries guide the next round of work." },
  ],
  "Web & App Development": [
    { title: "Discover", text: "Goals, users, content and integrations are agreed before design begins." },
    { title: "Design", text: "Mobile-first layouts and core journeys are reviewed before development." },
    { title: "Build & test", text: "Features are delivered in testable stages on real phones and browsers." },
    { title: "Launch & support", text: "Deployment, monitoring and iterative improvements continue after go-live." },
  ],
  "Content & Social": [
    { title: "Research", text: "Audience, competitors and customer questions are analysed first." },
    { title: "Plan", text: "Themes and a calendar prioritise topics closest to revenue." },
    { title: "Create & publish", text: "Content is produced, approved with you and published consistently." },
    { title: "Review & improve", text: "Engagement and enquiry data shape the next cycle." },
  ],
};

const rawServices: RawService[] = [
  {
    slug: "seo", title: "SEO Services", group: "SEO & AI Search", featured: true,
    summary: "Technical, on-page and authority-building SEO that helps the right customers find you.",
    items: ["Technical SEO", "On-page SEO", "Keyword strategy", "Reporting"],
    metaTitle: "SEO Services",
    metaDescription: "Technical, on-page and content-led SEO from NasrGrow, planned around enquiries and sales rather than rankings alone.",
    heroTitle: "SEO that earns enquiries, not just rankings",
    heroIntro: "We fix technical foundations, target the searches your buyers actually make, and improve the pages that turn visits into calls, messages and sales.",
    problemTitle: "Why good businesses stay invisible on Google",
    problems: ["Technical problems — slow pages, poor mobile layout, duplicate or thin pages — stop search engines crawling and trusting your site.", "Pages target the wrong searches, so traffic arrives without buying intent and leaves without contacting you.", "Competitors publish clearer, more useful content, so they win the click even when your offer is better."],
    whatWeDo: [
      { title: "Technical audit and fixes", text: "Crawlability, indexation, speed, mobile usability, internal linking and structured data, prioritised by impact." },
      { title: "Keyword and intent mapping", text: "Each important page is matched to a real search intent so content has a job to do." },
      { title: "On-page improvement", text: "Titles, headings, copy and calls to action improved page by page, starting closest to revenue." },
      { title: "Authority and measurement", text: "Relevant mentions earned over time; reporting tracks visibility and enquiries." },
    ],
    deliverables: ["Technical SEO audit with prioritised fixes", "Keyword-to-page map", "On-page optimisation for priority pages", "Internal-linking improvements", "Structured data where relevant", "Plain-English monthly report"],
    faqs: [
      { question: "How long does SEO take to show results?", answer: "SEO compounds over months rather than days. Technical fixes and better-targeted pages can help sooner, but sustainable visibility depends on your market, competition and how consistently improvements are published." },
      { question: "Do you guarantee first-page rankings?", answer: "No — be cautious of anyone who does. Rankings are controlled by search engines and competitors. We guarantee a clear process, transparent reporting and work prioritised around enquiries and sales." },
      { question: "Can SEO work alongside paid advertising?", answer: "Yes. Ads generate demand immediately while SEO builds durable visibility, and ad search-term data helps target organic pages accurately." },
    ],
    related: ["local-seo", "ai-search-geo", "content-marketing"],
  },
  {
    slug: "local-seo", title: "Local SEO", group: "SEO & AI Search",
    summary: "Be found by nearby customers searching for what you sell, where you sell it.",
    items: ["Business profile", "Local pages", "Reviews guidance", "Maps visibility"],
    metaTitle: "Local SEO Services",
    metaDescription: "Local SEO from NasrGrow: business-profile optimisation, local landing pages and review guidance that help nearby customers choose you.",
    heroTitle: "Win the searches happening near your business",
    heroIntro: "When customers search “near me” they are usually ready to call, visit or buy. We make your business easy to find, trust and contact in your area.",
    problemTitle: "Why nearby customers choose a competitor",
    problems: ["Your business profile is incomplete or inconsistent with your website, so maps and local results overlook you.", "Your website has no pages speaking to the towns or service areas you actually cover.", "Reviews are few or unanswered, so cautious customers pick the business that looks established."],
    whatWeDo: [
      { title: "Business-profile optimisation", text: "Categories, services, photos, hours and descriptions completed and kept consistent." },
      { title: "Local landing pages", text: "Useful pages for areas you serve — written for residents, not copied with place names swapped." },
      { title: "Review system", text: "Honest processes to request reviews and respond to every one professionally." },
      { title: "Citations and local links", text: "Consistent listings and local mentions reinforcing where you operate." },
    ],
    deliverables: ["Business-profile audit and optimisation", "Service-area keyword research", "Local landing pages", "Review request/response templates", "Citation consistency check", "Local visibility reporting"],
    faqs: [
      { question: "What is local SEO?", answer: "Local SEO improves how your business appears in location-based searches such as map results and “near me” queries, combining your business profile, local website pages, reviews and consistent listings." },
      { question: "Do I need a physical shop for local SEO?", answer: "No. Service-area businesses that travel to customers can appear in local results when the profile is set up correctly and areas are represented honestly." },
      { question: "How do reviews affect local rankings?", answer: "Genuine, recent reviews influence visibility and whether customers choose you. Bought or fake reviews risk penalties and should never be used." },
    ],
    related: ["seo", "social-media-marketing", "web-development"],
  },
  {
    slug: "ecommerce-seo", title: "E-commerce SEO", group: "SEO & AI Search",
    summary: "Category, product and technical SEO that turns search demand into store revenue.",
    items: ["Category SEO", "Product pages", "Faceted navigation", "Feed quality"],
    metaTitle: "E-commerce SEO Services",
    metaDescription: "E-commerce SEO from NasrGrow: category and product optimisation, technical fixes and structured data supporting profitable store growth.",
    heroTitle: "Turn product searches into profitable orders",
    heroIntro: "Stores live or die by discoverability. We structure categories, products and content so search engines index what matters and shoppers decide quickly.",
    problemTitle: "Why stores get traffic but not sales",
    problems: ["Filter and duplicate URLs dilute crawl budget while important categories stay thin or buried.", "Product pages copy supplier descriptions, giving search engines no reason to rank your store first.", "Slow templates, weak internal linking and missing structured data reduce visibility and conversion."],
    whatWeDo: [
      { title: "Store architecture", text: "Categories and internal links organised around how customers shop and search." },
      { title: "Product-page optimisation", text: "Unique descriptions, buying guidance and review signals that rank and convert." },
      { title: "Technical clean-up", text: "Faceted navigation, canonicals, pagination, sitemaps and speed kept under control." },
      { title: "Buying-support content", text: "Guides and comparisons capturing research searches and routing shoppers to categories." },
    ],
    deliverables: ["E-commerce technical audit", "Category keyword map", "Product-page optimisation plan", "Product/offer structured data", "Internal-linking improvements", "Revenue-focused reporting"],
    faqs: [
      { question: "Which e-commerce platforms do you work with?", answer: "Common platforms such as Shopify, WooCommerce and custom builds. Architecture, unique product content, controlled indexation and speed apply across platforms; implementation adapts to yours." },
      { question: "Why are my product pages not ranking?", answer: "Common causes are duplicate supplier copy, thin content, poor internal linking, slow templates and filter URLs competing with real pages. An audit identifies which apply to your store." },
      { question: "How do you measure success?", answer: "By organic revenue, conversion rate and visibility for priority categories — not traffic alone — so reporting connects search work to orders." },
    ],
    related: ["ecommerce-development", "seo", "paid-advertising"],
  },
  {
    slug: "link-building", title: "Link Building", group: "SEO & AI Search",
    summary: "Relevant, earned links and mentions that strengthen authority without risky shortcuts.",
    items: ["Digital PR", "Guest content", "Resource links", "Mention reclamation"],
    metaTitle: "Link Building Services",
    metaDescription: "White-hat link building from NasrGrow: relevant outreach, useful content and digital PR earning links search engines and customers trust.",
    heroTitle: "Earn links that actually support rankings",
    heroIntro: "Links signal authority only when relevant and earned. We build them through useful content and genuine outreach — never link farms or disguised paid placements.",
    problemTitle: "Why weak link profiles hold sites back",
    problems: ["Competitors are cited by industry sites and publications while your business is rarely mentioned.", "Past shortcut tactics left irrelevant links that add risk without authority.", "Good content exists on your site, but nobody knows about it, so it earns no links."],
    whatWeDo: [
      { title: "Link-profile review", text: "Existing links assessed for relevance and risk before outreach begins." },
      { title: "Linkable content", text: "Guides, data and resources planned specifically to be worth citing." },
      { title: "Relevant outreach", text: "Publications, partners and communities approached with something genuinely useful." },
      { title: "Mention reclamation", text: "Unlinked brand mentions found and politely converted where appropriate." },
    ],
    deliverables: ["Backlink profile review", "Competitor link-gap analysis", "Outreach target list", "Linkable-content plan", "Monthly earned-link report", "Risk guidance where needed"],
    faqs: [
      { question: "Are paid links a good idea?", answer: "Buying links to manipulate rankings breaches search-engine guidelines and can lead to penalties. We earn links through content, partnerships and publicity that make sense even without search engines." },
      { question: "How many links do I need?", answer: "Quality and relevance beat volume. A few links from trusted, relevant sites usually outperform many weak links; the right pace depends on your market." },
      { question: "What makes content linkable?", answer: "Original data, clear guides, free tools and expert commentary attract citations. We plan content with a specific audience and reason to link." },
    ],
    related: ["seo", "content-marketing", "ai-search-geo"],
  },
  {
    slug: "ai-search-geo", title: "AI Search: GEO & AEO", group: "SEO & AI Search", featured: true,
    summary: "Get cited and recommended in AI answers with GEO and AIEO/AEO.",
    items: ["GEO", "AIEO / AEO", "Answer-first content", "Entity & schema"],
    metaTitle: "AI Search Optimisation (GEO & AEO)",
    metaDescription: "GEO and AEO services from NasrGrow help your business be understood, cited and recommended in AI search answers.",
    heroTitle: "Be in the answer when customers ask AI",
    heroIntro: "Discovery is moving into AI summaries and chat answers. GEO and AEO make your business clear, citable and recommendable in those answers.",
    problemTitle: "Why AI tools recommend your competitors",
    problems: ["Your site does not clearly state what you do, who you serve and where, so AI cannot describe you confidently.", "Content buries the answer under marketing copy, making extraction and citation hard.", "Business information is inconsistent across the web, weakening entity signals."],
    whatWeDo: [
      { title: "Entity clarity", text: "Business details, services and locations made consistent across site, profiles and schema." },
      { title: "Answer-first content", text: "Key pages open with direct answers, then detail, evidence and FAQs." },
      { title: "Structured data", text: "Organization, Service, FAQ and Article schema for accurate machine understanding." },
      { title: "Citation building", text: "Useful content, mentions and genuine reviews strengthening AI source signals." },
    ],
    deliverables: ["AI-visibility audit", "Entity and schema implementation", "Answer-first page rewrites", "FAQ content plan", "Citation opportunities", "AI-answer monitoring report"],
    faqs: [
      { question: "What is GEO?", answer: "GEO (Generative Engine Optimisation) makes content easy for AI systems to understand, trust and cite in generated answers. It builds on good SEO: clear entities, structured data, answer-first content and credible mentions." },
      { question: "What is AEO or AIEO?", answer: "AEO (Answer Engine Optimisation), sometimes AIEO, focuses on being the source an answer engine selects for a direct question. Concise answers, FAQ structure and topical depth help." },
      { question: "Does AI search replace traditional SEO?", answer: "No. AI answers draw on indexed, credible web content that SEO improves. Businesses need rankings for classic results and citability for AI answers." },
      { question: "Can you guarantee AI tools will recommend us?", answer: "No one can guarantee inclusion in AI answers, which change frequently. We improve signals under your control and report honestly on how answers evolve." },
    ],
    related: ["seo", "content-marketing", "web-development"],
  },
  {
    slug: "web-development", title: "Web Development", group: "Web & App Development", featured: true,
    summary: "Fast, mobile-first websites built to convert visitors into enquiries.",
    items: ["Business websites", "Landing pages", "CMS", "Performance"],
    metaTitle: "Web Development Services",
    metaDescription: "Mobile-first website development from NasrGrow: fast, accessible, SEO-ready sites designed to turn visitors into enquiries.",
    heroTitle: "A website that loads fast and sells clearly",
    heroIntro: "Your website is where search, ads and referrals land. We build mobile-first sites with clear messaging, obvious next steps and technical quality search engines reward.",
    problemTitle: "Why websites underperform",
    problems: ["Slow, cluttered pages lose mobile visitors before your offer is understood.", "Weak structure and vague copy hide what you do from customers and search engines.", "Forms, calls to action and tracking are afterthoughts, so enquiries leak away unmeasured."],
    whatWeDo: [
      { title: "Strategy and structure", text: "Pages planned around customer questions, services and conversion paths." },
      { title: "Mobile-first design", text: "Layouts designed for phones first, then enhanced for larger screens." },
      { title: "Clean development", text: "Typed, maintainable code with performance, accessibility and SEO basics built in." },
      { title: "Launch and improve", text: "Analytics, forms and monitoring configured; improvements follow real data." },
    ],
    deliverables: ["Sitemap and wireframes", "Responsive website build", "CMS or editable data files", "Enquiry forms", "Analytics and Search Console setup", "Launch checklist and handover"],
    faqs: [
      { question: "How long does a business website take?", answer: "A focused brochure site typically takes a few weeks once content and decisions are ready; larger builds take longer. Scope and milestones are agreed before starting." },
      { question: "Will we be able to edit the site ourselves?", answer: "Yes — via a CMS or organised data files, with handover guidance for routine updates." },
      { question: "Do you redesign existing websites?", answer: "Yes. We audit what is working, including search visibility, before redesigning so rankings and enquiries are protected." },
      { question: "Is SEO included in a new website?", answer: "Technical foundations are included: clean URLs, metadata, structure, speed and schema. Ongoing SEO campaigns are a separate service." },
    ],
    related: ["seo", "ecommerce-development", "content-marketing"],
  },
  {
    slug: "ecommerce-development", title: "E-commerce Development", group: "Web & App Development", featured: true,
    summary: "Online stores with clean product journeys, secure checkout and room to grow.",
    items: ["Storefronts", "Payments", "Product SEO", "Analytics"],
    metaTitle: "E-commerce Development Services",
    metaDescription: "E-commerce development from NasrGrow: mobile-first storefronts, secure checkout, product SEO and analytics for profitable growth.",
    heroTitle: "An online store built to sell, not just to list",
    heroIntro: "From product view to checkout, every step should reduce doubt. We build stores that load quickly, explain products clearly and make buying effortless on a phone.",
    problemTitle: "Where online stores lose orders",
    problems: ["Slow product pages and confusing navigation send mobile shoppers back to search.", "Checkout friction — forced accounts, surprise costs, limited payments — abandons ready buyers.", "Poor product data makes the catalogue hard to find on search engines and marketplaces."],
    whatWeDo: [
      { title: "Storefront design", text: "Category, product and checkout journeys designed mobile-first around buying confidence." },
      { title: "Payments and operations", text: "Gateways, shipping, taxes and order notifications configured and tested." },
      { title: "Product discoverability", text: "Structured data, clean URLs, filters and internal linking for search and browsing." },
      { title: "Measurement", text: "Analytics showing which products, campaigns and pages produce revenue." },
    ],
    deliverables: ["Store design and build", "Payment/shipping configuration", "Product and category templates", "Checkout testing", "Conversion tracking", "Launch and training handover"],
    faqs: [
      { question: "Which platform should my store use?", answer: "It depends on catalogue, budget and integrations. Shopify suits many stores; WooCommerce and custom builds offer more control. We recommend on requirements, not commission." },
      { question: "Can you migrate my existing store?", answer: "Yes. Products, customers, orders and URLs are planned carefully, with redirects protecting search visibility." },
      { question: "What payment options can customers use?", answer: "Cards, UPI and local methods via established gateways, subject to your merchant account and region. We configure and test checkout end to end." },
      { question: "Will the store be ready for SEO?", answer: "Yes — clean structure, product schema, editable metadata and fast templates are built in." },
    ],
    related: ["ecommerce-seo", "paid-advertising", "web-development"],
  },
  {
    slug: "web-app-development", title: "Web App Development", group: "Web & App Development", featured: true,
    summary: "Dashboards, portals and custom web applications that remove manual work.",
    items: ["Dashboards", "Portals", "APIs", "Automation"],
    metaTitle: "Web App Development Services",
    metaDescription: "Custom web app development from NasrGrow: dashboards, portals and workflow tools with secure logins, APIs and maintainable code.",
    heroTitle: "Custom web apps that replace spreadsheet chaos",
    heroIntro: "When off-the-shelf software forces workarounds, a focused web application fits the process exactly — anywhere access, logins, roles and reporting built in.",
    problemTitle: "Signs you have outgrown manual systems",
    problems: ["Critical information lives in spreadsheets and chats, so no single version of truth exists.", "Staff repeat data entry between tools, creating errors and delays customers feel.", "Managers cannot see live status, so decisions wait for end-of-week reports."],
    whatWeDo: [
      { title: "Workflow design", text: "Users, roles, data and approvals mapped before screens are designed." },
      { title: "Application build", text: "Responsive interfaces, secure authentication and maintainable modern code." },
      { title: "Integrations", text: "APIs connecting payments, CRMs, accounting, messaging and other systems." },
      { title: "Support and iteration", text: "Monitoring, fixes and staged improvements after launch." },
    ],
    deliverables: ["Requirements and workflow map", "UI design for key screens", "Web application build", "Accounts and role permissions", "API integrations", "Deployment and documentation"],
    faqs: [
      { question: "How much does a custom web app cost?", answer: "Cost depends on workflows, integrations and roles. We scope a focused first version, price transparently and avoid unvalidated features." },
      { question: "Can the app connect to our existing tools?", answer: "Usually yes, where tools offer APIs or webhooks. Integration options are checked during discovery." },
      { question: "Who owns the code and data?", answer: "You do. Repositories, accounts and data are set up in your name wherever practical, with documentation at handover." },
      { question: "How is security handled?", answer: "Secure authentication, role permissions, encrypted connections and dependency updates are standard, with extra review proportionate to risk." },
    ],
    related: ["mobile-app-development", "web-development", "paid-advertising"],
  },
  {
    slug: "mobile-app-development", title: "Mobile App Development", group: "Web & App Development", featured: true,
    summary: "iOS and Android apps from one maintainable codebase, designed phone-first.",
    items: ["iOS", "Android", "Cross-platform", "App store release"],
    metaTitle: "Mobile App Development Services",
    metaDescription: "Mobile app development from NasrGrow: iOS and Android apps with login, core journeys and store-release support from one codebase.",
    heroTitle: "An app your customers can actually use",
    heroIntro: "We design around the core journey first — login, the main task, the reason to return — then build for iOS and Android with a maintainable codebase.",
    problemTitle: "Why apps get deleted",
    problems: ["First-run experience asks too much before showing value, so users abandon at sign-up.", "Core tasks take too many taps or fail on ordinary phones and networks.", "No plan exists for updates, analytics or store requirements after launch."],
    whatWeDo: [
      { title: "Product definition", text: "Audience, core journey and version-one scope agreed before design." },
      { title: "Phone-first design", text: "Navigation, forms and empty states designed for real thumbs and screens." },
      { title: "Cross-platform build", text: "One codebase for iOS and Android, native behaviour where it matters." },
      { title: "Release support", text: "Store listings, builds, testing tracks and review requirements handled with you." },
    ],
    deliverables: ["App scope and screen map", "UI design for core journeys", "iOS and Android builds", "Login and account flows", "Analytics/crash reporting setup", "Store submission support"],
    faqs: [
      { question: "Do I need separate iOS and Android apps?", answer: "Usually not. One cross-platform codebase serves both stores with consistent features. Fully native is reserved for specific performance or hardware needs." },
      { question: "What accounts do I need to publish?", answer: "Apple Developer and Google Play Console accounts in your name. We guide enrolment and handle builds/submission; store accounts and payments must be yours." },
      { question: "Can the app work without a backend?", answer: "Simple apps can store data on-device, but accounts, sync, payments or admin control need a backend. We scope this honestly." },
      { question: "How are updates handled after launch?", answer: "Planned release cycles cover fixes, store-policy changes and features, guided by analytics." },
    ],
    related: ["web-app-development", "web-development", "social-media-marketing"],
  },
  {
    slug: "content-marketing", title: "Content Marketing", group: "Content & Social", featured: true,
    summary: "Useful content mapped to search demand and real buyer questions.",
    items: ["Strategy", "Blogs", "Landing copy", "Lead magnets"],
    metaTitle: "Content Marketing Services",
    metaDescription: "Content marketing from NasrGrow: search-led articles, landing copy and lead magnets answering buyer questions and supporting SEO and AI visibility.",
    heroTitle: "Content that answers, ranks and converts",
    heroIntro: "Buyers research before they enquire. We plan and write content around their questions at each stage, so your expertise shows on search, in AI answers and in sales conversations.",
    problemTitle: "Why most business content fails",
    problems: ["Articles follow internal announcements instead of customer questions, so nobody searches for them.", "Irregular, unplanned publishing produces thin pages that neither rank nor persuade.", "Content has no next step, so even good traffic leaves without enquiring."],
    whatWeDo: [
      { title: "Content strategy", text: "Topics mapped to search demand, buyer stage and services you want to sell." },
      { title: "Expert-led writing", text: "Interviews and source material turned into clear, original articles." },
      { title: "Landing and service copy", text: "Pages explaining problem, offer and next step in plain business English." },
      { title: "Distribution support", text: "Content repurposed for social, email and sales instead of forgotten." },
    ],
    deliverables: ["Content strategy and calendar", "SEO article writing", "Service/landing-page copy", "FAQ and answer-first content", "Lead-magnet concepts", "Refresh plan"],
    faqs: [
      { question: "How often should we publish?", answer: "Consistency and quality beat volume. A few well-researched pieces monthly, refreshed over time, usually outperform frequent thin posts." },
      { question: "Do you write in our voice?", answer: "Yes. Tone, terminology and examples are agreed up front and drafts reviewed with you." },
      { question: "Can content help AI search visibility?", answer: "Yes. Answer-first structure, clear entities and genuine expertise make content easier for AI systems to cite." },
      { question: "Who owns the content?", answer: "You do. Articles, copy and lead magnets created for your business are yours to keep and reuse." },
    ],
    related: ["seo", "ai-search-geo", "social-media-marketing"],
  },
  {
    slug: "social-media-marketing", title: "Social Media Marketing", group: "Content & Social", featured: true,
    summary: "Consistent, on-brand social content that supports enquiries, not vanity metrics.",
    items: ["Content calendar", "Creative", "Community", "Reporting"],
    metaTitle: "Social Media Marketing Services",
    metaDescription: "Social media marketing from NasrGrow: planned content, creative and community management tied to enquiries and brand trust.",
    heroTitle: "Social media with a business purpose",
    heroIntro: "Random posting rarely produces enquiries. We plan content around services, proof and customer questions, then measure what moves people to contact you.",
    problemTitle: "Why social efforts stall",
    problems: ["Inactive or inconsistent profiles make the business look closed to checking customers.", "Content copies competitors instead of showing your work, people and expertise.", "No link between posts, landing pages and enquiries means effort cannot be justified."],
    whatWeDo: [
      { title: "Channel strategy", text: "Focus on platforms your customers actually use, each with a clear role." },
      { title: "Content calendar", text: "Education, proof, offers and behind-the-scenes credibility, planned monthly." },
      { title: "Creative production", text: "Graphics, short-video direction and captions in your brand style." },
      { title: "Community and reporting", text: "Comments handled promptly; reporting tied to enquiries." },
    ],
    deliverables: ["Social audit and strategy", "Monthly content calendar", "Post creative and captions", "Profile optimisation", "Community guidance", "Monthly performance report"],
    faqs: [
      { question: "Which platforms should we be on?", answer: "The ones your customers use to check and contact businesses like yours — often LinkedIn for B2B, Instagram/Facebook for local and consumer brands. Focus beats presence everywhere." },
      { question: "Do you create visuals and videos?", answer: "Yes, within agreed scope. Original photos and footage from your business usually outperform stock, so we help you capture them." },
      { question: "How is success measured?", answer: "Profile visits, saves, messages, calls and enquiries matter more than follower counts." },
      { question: "Can social work with our ads?", answer: "Yes. Organic content builds trust while paid campaigns amplify the best messages to targeted audiences." },
    ],
    related: ["paid-advertising", "content-marketing", "local-seo"],
  },
  {
    slug: "paid-advertising", title: "Paid Advertising", group: "Content & Social",
    summary: "Search and social ad campaigns managed around cost per enquiry, not clicks.",
    items: ["Google Ads", "Meta ads", "Retargeting", "Landing pages"],
    metaTitle: "Paid Advertising Services",
    metaDescription: "Paid advertising management from NasrGrow: Google and Meta campaigns, retargeting and landing pages optimised for cost per enquiry.",
    heroTitle: "Ads managed for enquiries, not impressions",
    heroIntro: "Paid media should be accountable. We build campaigns around clear offers, relevant landing pages and tracking that shows what each enquiry costs.",
    problemTitle: "Where ad budgets leak",
    problems: ["Broad audiences and generic ads pay for clicks that never convert.", "Landing pages do not match the ad promise, so visitors leave before enquiring.", "Missing or wrong tracking hides which ads produce customers."],
    whatWeDo: [
      { title: "Offer and audience planning", text: "Campaigns start from the service, margin and customer you want." },
      { title: "Campaign build", text: "Clean search, social and retargeting structures with waste controls." },
      { title: "Landing-page alignment", text: "Fast pages matching ad intent with an obvious next step." },
      { title: "Optimisation and reporting", text: "Budgets shift toward enquiry-producing activity, reported plainly." },
    ],
    deliverables: ["Ad account audit or setup", "Campaign structure", "Ad copy and creative direction", "Conversion tracking setup", "Landing-page recommendations", "Cost-per-enquiry reporting"],
    faqs: [
      { question: "What budget do we need to start?", answer: "Enough to gather meaningful conversion data in your market. We agree a test budget and success criteria before launch; you keep control of spend." },
      { question: "Google Ads or Meta ads — which is better?", answer: "Google captures existing search intent; Meta creates demand through targeting. Many businesses start with search, then add social for reach and retargeting." },
      { question: "Who owns the ad account and data?", answer: "You do. Accounts stay in your name, so history and audiences remain yours." },
      { question: "How quickly will ads produce enquiries?", answer: "Traffic can start immediately, but reliable cost-per-enquiry data needs a short learning period. Early signals are reported honestly." },
    ],
    related: ["social-media-marketing", "seo", "ecommerce-development"],
  },
];

export const services: Service[] = rawServices.map((service) => ({
  ...service,
  process: processByGroup[service.group],
  faqs: [
    ...service.faqs,
    {
      question: `How do we start with ${service.title.toLowerCase()}?`,
      answer: `Start with a free consultation or audit. We review your current position, agree priorities and scope, and only then recommend a plan — no obligation and no invented scores.`,
    },
  ],
}));

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
