import type { ContentSection } from "@/lib/blog"
import { p, h2, h3, ul, ol, callout, post, page } from "@/lib/blog-posts/helpers"

/*
 * Industry landing pages: /ai-visibility-test/<slug>
 * Each page targets "AI visibility test / AEO for <industry>" queries.
 */

export interface IndustryFaq {
  q: string
  /** Plain text (also used in FAQPage JSON-LD) */
  a: string
}

export interface Industry {
  slug: string
  /** Display name, e.g. "Manufacturing & Logistics" */
  name: string
  seoTitle: string
  description: string
  intro: string
  keywords: string[]
  sections: ContentSection[]
  faqs: IndustryFaq[]
  /** Blog slugs shown under "Further reading" */
  related: string[]
  toolPrompt: string
  cta: { title: string; text: string }
  updatedAt: string
}

const UPDATED = "2026-12-15"

const howTestWorks = (industry: string): ContentSection[] => [
  h2(`What the AI visibility test checks for ${industry} websites`),
  p(
    "The free test runs 20+ live checks against your site and returns a score out of 100, an A-F grade and a fix for each failing check. It covers:"
  ),
  ul(
    "<strong>AI crawler access</strong> - robots.txt rules for GPTBot, OAI-SearchBot, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended and others, plus whether your firewall blocks them.",
    "<strong>Discovery files</strong> - XML sitemap, llms.txt and Markdown versions of pages.",
    "<strong>Structure</strong> - heading hierarchy, internal linking and server-rendered content.",
    "<strong>Metadata and structured data</strong> - titles, descriptions, canonical and Open Graph tags, and JSON-LD.",
    "<strong>Performance and authority signals</strong> - server response time and trust signals."
  ),
  callout(
    "<strong>What it doesn't do:</strong> the test measures readiness - whether AI systems <em>can</em> retrieve and understand your site. It doesn't query assistants or track how often you're mentioned, and a high score doesn't guarantee inclusion in AI answers. See " +
      post("what-is-ai-search-visibility", "AI search visibility vs readiness") +
      "."
  ),
]

export const INDUSTRIES: Industry[] = [
  {
    slug: "manufacturing-logistics",
    name: "Manufacturing & Logistics",
    seoTitle: "AI Visibility Test (AEO) for Manufacturing & Logistics",
    description:
      "Free AI visibility test for manufacturers, distributors and logistics providers. Check whether ChatGPT, Gemini, Perplexity and Copilot can find and read your products, capabilities and service coverage.",
    intro:
      "Engineers, procurement teams and supply-chain leads now ask AI assistants to shortlist suppliers and logistics partners. Test whether your website gives those assistants what they need to include you.",
    keywords: [
      "AI visibility test for manufacturing",
      "AEO for manufacturers",
      "AI search for logistics companies",
      "GEO for industrial companies",
      "ChatGPT visibility manufacturing",
    ],
    sections: [
      h2("Why AI visibility matters for manufacturers and logistics providers"),
      p(
        "Industrial buying has always started with research - trade directories, distributor catalogues, search engines and peers. AI assistants compress that research into a single conversation: <em>“Which contract manufacturers in Poland can do 5-axis CNC machining in titanium with AS9100?”</em> or <em>“Which 3PLs offer temperature-controlled warehousing near Rotterdam?”</em> The assistant answers with a handful of named companies."
      ),
      p(
        "If your capabilities, certifications and coverage aren't readable by AI systems, you're unlikely to be on that list - however good your sales team is. See " +
          post("ai-search-b2b-buyer-research", "how AI search is changing B2B buyer research") +
          "."
      ),
      h2("Common AI visibility gaps on industrial websites"),
      ul(
        "<strong>Specs locked in PDFs and CAD downloads.</strong> Datasheets, tolerances and material specs often live only in PDFs or behind a download form. See " +
          post("can-ai-search-read-pdfs", "can AI search read PDFs?") +
          " and " +
          post("gated-content-ai-search", "gated content and AI search") +
          ".",
        "<strong>Vague capability pages.</strong> “Precision engineering solutions” tells an AI system nothing. Machines, materials, tolerances, batch sizes and industries served do.",
        "<strong>Certifications shown only as logos.</strong> ISO 9001, IATF 16949, AS9100, ISO 13485, GDP or AEO customs status should be stated in text, not only as badge images.",
        "<strong>Coverage hidden in maps and portals.</strong> Logistics lanes, depots, service areas and transit times are often in interactive maps or customer portals crawlers can't read.",
        "<strong>Legacy CMS and aggressive bot protection.</strong> Older platforms and security appliances frequently block or challenge AI crawlers. See " +
          post("cloudflare-blocking-ai-crawlers", "is your firewall blocking AI crawlers?") +
          ".",
        "<strong>Large catalogues with JavaScript-only product data.</strong> If part numbers and specs render client-side, most AI crawlers see an empty page. See " +
          post("do-ai-crawlers-render-javascript", "do AI crawlers render JavaScript?") +
          "."
      ),
      h2("Questions buyers ask AI assistants in this sector"),
      ul(
        "“Which suppliers can manufacture [part] in [material] at [volume]?”",
        "“Compare [your company] and [competitor] for [capability].”",
        "“Which freight forwarders handle dangerous goods from India to the EU?”",
        "“What certifications should a medical device contract manufacturer have?”",
        "“Who offers cross-docking and last-mile delivery in [region]?”"
      ),
      p(
        "Each of these needs a specific, crawlable answer on your site. Track a set of them over time - see " +
          post("measure-brand-visibility-ai-search", "how to measure brand visibility across AI platforms") +
          "."
      ),
      ...howTestWorks("manufacturing and logistics"),
      h2("A practical action plan"),
      ol(
        "Run the free test above and fix any crawler or firewall blocks first - they cap everything else.",
        "Create one HTML page per core capability or service, stating machines, materials, tolerances, capacities, lanes or regions in plain text.",
        "Publish certifications, industries served and quality standards as text, with certificate numbers where appropriate.",
        "Add an HTML summary for every key datasheet; keep the PDF as a download.",
        "Add " +
          post("organization-schema-ai-search", "Organization schema") +
          " and Product structured data that matches visible content.",
        "Keep facts consistent across distributor sites, trade directories and marketplaces."
      ),
    ],
    faqs: [
      {
        q: "Do AI assistants really recommend manufacturers and logistics providers?",
        a: "Yes. Assistants such as ChatGPT, Gemini, Perplexity and Copilot answer supplier and service-provider questions by naming companies and linking to sources. Whether a company is included depends partly on whether its website can be crawled and clearly states its capabilities.",
      },
      {
        q: "Should industrial companies block AI crawlers to protect technical data?",
        a: "Block what is genuinely confidential, but decide per crawler. Training crawlers such as GPTBot can be blocked while search agents such as OAI-SearchBot and PerplexityBot stay allowed, so public capability pages remain visible in AI search.",
      },
      {
        q: "Can AI search read our product datasheets?",
        a: "Text-based PDFs can usually be read, but HTML pages are far more reliable. Publish key specifications on an HTML page and link the PDF from it.",
      },
      {
        q: "Is the AI visibility test free?",
        a: "Yes. Enter your URL to get a readiness score, grade and recommendations. No sign-up is required.",
      },
    ],
    related: ["ai-search-b2b-buyer-research", "can-ai-search-read-pdfs", "gated-content-ai-search"],
    toolPrompt: "Test your manufacturing or logistics website’s AI visibility",
    cta: {
      title: "Run the free AI visibility test",
      text: "See whether AI search can find and read your capabilities, certifications and coverage - with a fix for each issue.",
    },
    updatedAt: UPDATED,
  },

  {
    slug: "health-sciences",
    name: "Health Sciences",
    seoTitle: "AI Visibility Test (AEO) for Health Sciences & Life Sciences",
    description:
      "Free AI visibility test for pharma, biotech, medical device and life sciences companies. Check whether AI search can access and accurately read your scientific, product and corporate content.",
    intro:
      "Patients, healthcare professionals, researchers and investors increasingly ask AI assistants about therapies, devices and the companies behind them. Test whether your website is a source those assistants can use - accurately.",
    keywords: [
      "AI visibility test for life sciences",
      "AEO for pharma",
      "AI search for biotech",
      "GEO for medical device companies",
      "ChatGPT visibility pharmaceutical",
    ],
    sections: [
      h2("Why AI visibility matters in health sciences"),
      p(
        "Health questions are among the most common things people ask AI assistants, and answers in this area carry real consequences. When an assistant describes a therapy, a device, a clinical programme or your company's pipeline, you want it drawing on accurate, current, approved information - ideally from your own site."
      ),
      p(
        "If AI systems can't reach your content, they answer from whatever else they find: news coverage, forums, outdated press releases or competitors' materials. See " +
          post("chatgpt-wrong-information-about-company", "what to do when AI gets facts about your company wrong") +
          "."
      ),
      h2("Common AI visibility gaps for life sciences websites"),
      ul(
        "<strong>HCP gates on everything.</strong> “Are you a healthcare professional?” interstitials are often required for some content, but when they cover corporate, pipeline and patient-facing pages too, crawlers see only the gate.",
        "<strong>Key information only in PDFs.</strong> Prescribing information, scientific posters, annual reports and pipeline charts are frequently PDF- or image-only. See " +
          post("can-ai-search-read-pdfs", "can AI search read PDFs?") +
          ".",
        "<strong>Pipeline charts as images.</strong> Programme names, indications and phases in an image are invisible to most AI crawlers.",
        "<strong>Country-specific sites with conflicting facts.</strong> Multiple regional sites saying slightly different things make it harder for AI systems to give a consistent answer.",
        "<strong>Blanket AI crawler blocking.</strong> Understandable caution about training data sometimes blocks AI search agents too. See " +
          post("how-to-block-gptbot", "how to block training crawlers without leaving AI search") +
          "."
      ),
      callout(
        "<strong>Regulatory note:</strong> promotional and medical content is subject to regulations that vary by country. Decisions about what to publish openly, and to whom, should involve your medical, legal and regulatory reviewers. This test checks technical readiness only - it doesn't assess regulatory compliance."
      ),
      h2("Questions people ask AI assistants in this sector"),
      ul(
        "“What clinical trials are recruiting for [condition] near me?”",
        "“What is [product] used for and what are its common side effects?”",
        "“Which companies are developing therapies for [indication]?”",
        "“What phase is [company]'s [programme] in?”",
        "“Which CDMOs offer [modality] manufacturing?”"
      ),
      ...howTestWorks("health sciences"),
      h2("A practical action plan"),
      ol(
        "Run the free test and fix crawler and firewall access for AI search agents.",
        "Separate content that must be gated (for example HCP-only material) from corporate, pipeline and general information that can be public.",
        "Publish pipeline, programme and product overviews as HTML text, with dates.",
        "Add " +
          post("organization-schema-ai-search", "Organization schema") +
          " and keep facts consistent across regional sites, registries and investor pages.",
        "Show clear ownership, review dates and medical review where relevant - trust signals matter for health content.",
        "Monitor how assistants describe your products and programmes - see " +
          post("measure-brand-visibility-ai-search", "how to measure AI visibility") +
          "."
      ),
    ],
    faqs: [
      {
        q: "Should pharma and biotech companies allow AI crawlers?",
        a: "Many choose to opt out of model training while allowing AI search agents, so that assistants can cite current, approved information from the company's own site. robots.txt lets you make these decisions per crawler. Involve regulatory and legal teams in the policy.",
      },
      {
        q: "Can AI crawlers get past HCP interstitials?",
        a: "Generally no. Content behind an interstitial or login is not visible to AI crawlers. Keep gating for content that requires it, and make sure corporate, pipeline and general information is publicly accessible.",
      },
      {
        q: "Does the test check regulatory compliance?",
        a: "No. It checks technical readiness for AI search - crawler access, structure, metadata and structured data. It does not review content against promotional or medical regulations.",
      },
      {
        q: "Is the AI visibility test free?",
        a: "Yes. Enter your URL to get a readiness score, grade and recommendations. No sign-up is required.",
      },
    ],
    related: ["chatgpt-wrong-information-about-company", "what-is-ai-search-visibility", "can-ai-search-read-pdfs"],
    toolPrompt: "Test your life sciences website’s AI visibility",
    cta: {
      title: "Run the free AI visibility test",
      text: "See whether AI search can reach and read your scientific, product and corporate content - with a fix for each issue.",
    },
    updatedAt: UPDATED,
  },

  {
    slug: "health-tech",
    name: "Health Tech",
    seoTitle: "AI Visibility Test (AEO) for Health Tech & Digital Health",
    description:
      "Free AI visibility test for health tech and digital health companies. Check whether ChatGPT, Perplexity and Google AI can read your product, integration and compliance pages.",
    intro:
      "Provider IT teams, payers and clinicians use AI assistants to compare digital health platforms, check integrations and vet compliance. Test whether your website answers their questions in a form AI search can use.",
    keywords: [
      "AI visibility test for health tech",
      "AEO for digital health",
      "AI search for healthcare software",
      "GEO for health tech",
      "ChatGPT visibility healthtech",
    ],
    sections: [
      h2("Why AI visibility matters for health tech companies"),
      p(
        "Health tech buying involves many stakeholders - clinical leaders, IT, security, procurement - and each does research. Increasingly that research starts with prompts like <em>“Which remote patient monitoring platforms integrate with Epic?”</em> or <em>“HIPAA-compliant telehealth platforms for behavioural health”</em>. Assistants answer with named vendors."
      ),
      p(
        "Health tech sites are often built as modern JavaScript applications with polished marketing but thin, client-rendered content. That's a poor match for most AI crawlers. See " +
          post("do-ai-crawlers-render-javascript", "do AI crawlers render JavaScript?") +
          "."
      ),
      h2("Common AI visibility gaps on health tech websites"),
      ul(
        "<strong>Integrations hidden in logos.</strong> EHR integrations (Epic, Oracle Health, athenahealth), standards (HL7 FHIR, DICOM) and partners shown only as logos can't be read. List them in text.",
        "<strong>Compliance claims behind a sales call.</strong> HIPAA, SOC 2, ISO 27001, HITRUST, GDPR or regional certifications should be stated on a crawlable trust or security page.",
        "<strong>Client-side rendered marketing sites.</strong> Single-page apps often serve an empty HTML shell to crawlers.",
        "<strong>Evidence in gated whitepapers.</strong> Clinical outcomes and ROI studies behind forms are invisible to AI search. Publish summaries. See " +
          post("gated-content-ai-search", "gated content and AI search") +
          ".",
        "<strong>Unclear category language.</strong> Invented category names make it hard for AI systems to match you to the terms buyers use. Say plainly what you are - for example “remote patient monitoring platform”."
      ),
      h2("Questions buyers ask AI assistants in this sector"),
      ul(
        "“Which [category] platforms integrate with [EHR]?”",
        "“Is [your product] HIPAA compliant?”",
        "“Compare [your product] vs [competitor] for a mid-size health system.”",
        "“What evidence is there that [category] reduces readmissions?”",
        "“Which digital health vendors support FHIR APIs?”"
      ),
      ...howTestWorks("health tech"),
      h2("A practical action plan"),
      ol(
        "Run the free test and fix crawler access, firewall blocks and rendering issues.",
        "Server-render your product, integrations, security and pricing pages.",
        "Publish an integrations page listing EHRs, standards and APIs in text.",
        "Publish a trust or security page stating certifications, frameworks and data-residency options.",
        "Summarise clinical and ROI evidence in HTML with sources and dates.",
        "Make sure the API docs that developers paste into AI tools are public and crawlable - consider " +
          post("how-to-create-llms-txt", "an llms.txt file") +
          " for your docs."
      ),
    ],
    faqs: [
      {
        q: "Why isn't our health tech product showing up in ChatGPT answers?",
        a: "The most common causes are AI search crawlers blocked in robots.txt or by the firewall, content that only renders with JavaScript, and key facts such as integrations and compliance missing from crawlable text. The free test checks the technical causes.",
      },
      {
        q: "Should we publish our compliance certifications publicly?",
        a: "Stating which certifications and frameworks you hold on a public trust page helps buyers and AI systems alike. Detailed audit reports can stay behind an NDA.",
      },
      {
        q: "Do AI crawlers read our API documentation?",
        a: "Public documentation can be crawled by AI search agents and fetched by developer tools when users point them at it. Make sure docs are server-rendered, publicly accessible and not blocked by bot protection.",
      },
      {
        q: "Is the AI visibility test free?",
        a: "Yes. Enter your URL to get a readiness score, grade and recommendations. No sign-up is required.",
      },
    ],
    related: ["do-ai-crawlers-render-javascript", "how-to-show-up-in-chatgpt-search", "gated-content-ai-search"],
    toolPrompt: "Test your health tech website’s AI visibility",
    cta: {
      title: "Run the free AI visibility test",
      text: "See whether AI search can read your product, integration and compliance pages - with a fix for each issue.",
    },
    updatedAt: UPDATED,
  },

  {
    slug: "saas",
    name: "SaaS",
    seoTitle: "AI Visibility Test (AEO) for SaaS Companies",
    description:
      "Free AI visibility test for SaaS and B2B software companies. Check whether ChatGPT, Claude, Perplexity and Google AI can read your product, pricing, docs and comparison pages.",
    intro:
      "Software buyers ask AI assistants for alternatives, comparisons and recommendations before they ever book a demo. Test whether your website is giving those assistants accurate material to work with.",
    keywords: [
      "AI visibility test for SaaS",
      "AEO for SaaS",
      "GEO for B2B software",
      "how to show up in ChatGPT for SaaS",
      "AI search optimization SaaS",
    ],
    sections: [
      h2("Why AI visibility matters for SaaS"),
      p(
        "“Best [category] tools for a 50-person team”, “[competitor] alternatives”, “Does [product] integrate with Salesforce?” - these are now everyday prompts. AI assistants answer them by naming products and summarising strengths, weaknesses and pricing. For many SaaS categories, being in that answer is the new first page of search."
      ),
      p(
        "SaaS companies also have a second audience: developers and users who paste your docs into AI coding tools and assistants. Public, crawlable documentation is part of AI visibility too."
      ),
      h2("Common AI visibility gaps on SaaS websites"),
      ul(
        "<strong>JavaScript-rendered marketing sites.</strong> React or Vue sites without server-side rendering can serve an empty shell to AI crawlers. See " +
          post("do-ai-crawlers-render-javascript", "do AI crawlers render JavaScript?") +
          ".",
        "<strong>“Contact us” pricing.</strong> If pricing isn't public, assistants estimate it from third-party sites. Even explaining how pricing works helps.",
        "<strong>Vague positioning.</strong> Pages that say “the platform for modern teams” don't tell an AI system what category you're in or who you serve.",
        "<strong>Missing comparison and alternatives content.</strong> Buyers ask comparative questions; if you don't publish honest comparisons, others will define them for you.",
        "<strong>Docs behind logins or on separate, blocked subdomains.</strong> Check that docs and help centres are crawlable and allow AI search agents.",
        "<strong>Integration lists as logo walls.</strong> List integrations in text, ideally with a page per major integration."
      ),
      h2("Questions buyers ask AI assistants about software"),
      ul(
        "“What are the best [category] tools for [use case]?”",
        "“[Competitor] alternatives for a mid-market company”",
        "“[Your product] vs [competitor] - which is better for [need]?”",
        "“How much does [your product] cost?”",
        "“Does [your product] have SOC 2 / SSO / an API?”"
      ),
      ...howTestWorks("SaaS"),
      h2("A practical action plan"),
      ol(
        "Run the free test and fix crawler access, firewall rules and rendering.",
        "State your category, audience and core use cases in plain language on the home and product pages.",
        "Publish pricing - or at least how pricing works - on a crawlable page.",
        "Create honest comparison and alternatives pages for the competitors buyers ask about.",
        "Make docs public and crawlable, and consider " +
          post("how-to-create-llms-txt", "llms.txt") +
          " and " +
          post("what-is-llms-full-txt", "llms-full.txt") +
          " for developer audiences.",
        "Encourage reviews on the platforms your buyers use, and track AI referrals in " +
          post("track-chatgpt-traffic-ga4", "GA4") +
          "."
      ),
    ],
    faqs: [
      {
        q: "How do SaaS companies show up in ChatGPT recommendations?",
        a: "There is no paid placement. The foundations are allowing AI search crawlers, server-rendering key pages, stating your category, audience, pricing and integrations clearly, and being corroborated by reviews and independent coverage.",
      },
      {
        q: "Does llms.txt help SaaS companies?",
        a: "It is most useful for developer documentation, where coding assistants and AI tools may read it. No major AI search platform has confirmed using it to choose sources, so treat it as a complement to crawlable, well-structured pages.",
      },
      {
        q: "Should we publish comparison pages against competitors?",
        a: "Accurate, fair comparison pages help buyers and give AI systems a source for comparative questions. Keep claims factual and up to date.",
      },
      {
        q: "Is the AI visibility test free?",
        a: "Yes. Enter your URL to get a readiness score, grade and recommendations. No sign-up is required.",
      },
    ],
    related: ["how-to-show-up-in-chatgpt-search", "do-ai-crawlers-render-javascript", "track-chatgpt-traffic-ga4"],
    toolPrompt: "Test your SaaS website’s AI visibility",
    cta: {
      title: "Run the free AI visibility test",
      text: "See whether AI search can read your product, pricing and docs - with a fix for each issue.",
    },
    updatedAt: UPDATED,
  },

  {
    slug: "financial-services-banking",
    name: "Financial Services & Banking",
    seoTitle: "AI Visibility Test (AEO) for Financial Services & Banking",
    description:
      "Free AI visibility test for banks, insurers, lenders, wealth managers and fintechs. Check whether AI search can access and accurately read your products, rates and eligibility information.",
    intro:
      "Customers and business clients ask AI assistants to compare accounts, loans, cards, insurance and financial platforms. Test whether your website lets those assistants describe your products accurately.",
    keywords: [
      "AI visibility test for banks",
      "AEO for financial services",
      "AI search for fintech",
      "GEO for insurance companies",
      "ChatGPT visibility banking",
    ],
    sections: [
      h2("Why AI visibility matters in financial services"),
      p(
        "“Which UK banks offer business accounts with no monthly fee?”, “Best travel credit cards with no foreign transaction fees”, “Compare term insurance plans for a 35-year-old” - financial comparisons are a natural fit for AI assistants, and they answer with named providers and product details."
      ),
      p(
        "In a regulated industry, accuracy matters as much as presence. If assistants can't read your current rates, fees and eligibility criteria, they may quote outdated figures from comparison sites or old press coverage. See " +
          post("chatgpt-wrong-information-about-company", "what to do when AI gets your facts wrong") +
          "."
      ),
      h2("Common AI visibility gaps on financial services websites"),
      ul(
        "<strong>Strict bot protection.</strong> Banks rightly run strong security, but WAF and bot-management rules often block or challenge AI search crawlers on public marketing pages too. See " +
          post("cloudflare-blocking-ai-crawlers", "is your firewall blocking AI crawlers?") +
          ".",
        "<strong>Rates and fees in widgets or PDFs.</strong> Rate tables loaded by JavaScript, calculators and PDF fee schedules are often unreadable to AI crawlers.",
        "<strong>Product facts spread across many pages.</strong> Eligibility, fees, features and terms split across tabs, accordions and footnotes are hard to extract accurately.",
        "<strong>Outdated pages still live.</strong> Old product pages and promotions that weren't removed can be quoted as current.",
        "<strong>Inconsistent facts across group brands and regions.</strong> Different entities, licences and regional sites should be clearly distinguished."
      ),
      callout(
        "<strong>Regulatory note:</strong> financial promotions and disclosures are regulated and vary by jurisdiction. Involve compliance in decisions about what product information is published and how. This test checks technical readiness only and does not assess regulatory compliance."
      ),
      h2("Questions customers ask AI assistants in this sector"),
      ul(
        "“Which banks offer [product] with [feature] in [country]?”",
        "“What is [bank]'s current savings rate?”",
        "“Compare [your card] vs [competitor card].”",
        "“Which fintechs offer multi-currency accounts for small businesses?”",
        "“Is [company] regulated by [regulator]?”"
      ),
      ...howTestWorks("financial services"),
      h2("A practical action plan"),
      ol(
        "Run the free test and work with security teams to allow verified AI search agents on public pages - see " +
          post("verify-ai-crawler-requests", "how to verify AI crawler requests") +
          ".",
        "Publish key rates, fees and eligibility criteria as server-rendered HTML text, with an “as of” date.",
        "Give each product one canonical page that summarises its essentials near the top.",
        "Remove or redirect outdated product and promotion pages.",
        "State regulatory status, licences and the legal entity clearly, and add " +
          post("organization-schema-ai-search", "Organization schema") +
          ".",
        "Monitor how assistants describe your products and correct sources when they're wrong."
      ),
    ],
    faqs: [
      {
        q: "Can banks allow AI crawlers without weakening security?",
        a: "Yes. Allowing verified AI search agents to read public marketing pages is separate from protecting logged-in banking. Rules can be scoped to public paths and verified crawler IP ranges, while authenticated areas stay protected.",
      },
      {
        q: "Why do AI assistants quote outdated rates for our products?",
        a: "Usually because current rates aren't readable by AI crawlers - for example they load via JavaScript or sit in PDFs - so assistants rely on older third-party sources. Publishing current, dated rates in HTML and removing stale pages helps.",
      },
      {
        q: "Does the test check regulatory compliance?",
        a: "No. It checks technical readiness for AI search - crawler access, structure, metadata and structured data. It does not review content against financial promotion rules.",
      },
      {
        q: "Is the AI visibility test free?",
        a: "Yes. Enter your URL to get a readiness score, grade and recommendations. No sign-up is required.",
      },
    ],
    related: ["cloudflare-blocking-ai-crawlers", "chatgpt-wrong-information-about-company", "verify-ai-crawler-requests"],
    toolPrompt: "Test your financial services website’s AI visibility",
    cta: {
      title: "Run the free AI visibility test",
      text: "See whether AI search can read your products, rates and eligibility information - with a fix for each issue.",
    },
    updatedAt: UPDATED,
  },
]

export function getIndustry(slug: string): Industry | undefined {
  return INDUSTRIES.find((i) => i.slug === slug)
}

/** FAQ rendered as visible H2/H3/P sections (same text as the FAQPage JSON-LD) */
export function faqSections(faqs: IndustryFaq[]): ContentSection[] {
  return [h2("Frequently asked questions"), ...faqs.flatMap((f) => [h3(f.q), p(f.a)])]
}

/** Cross-links to the other industry pages */
export function otherIndustriesSection(current: string): ContentSection[] {
  const others = INDUSTRIES.filter((i) => i.slug !== current)
  return [
    h2("AI visibility tests for other industries"),
    ul(...others.map((i) => page(`/ai-visibility-test/${i.slug}`, `AI visibility test for ${i.name}`))),
  ]
}
