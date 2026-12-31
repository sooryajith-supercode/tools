import { CLUSTER_A } from "@/lib/blog-posts/cluster-a"
import { CLUSTER_B } from "@/lib/blog-posts/cluster-b"
import { CLUSTER_C } from "@/lib/blog-posts/cluster-c"
import { CLUSTER_D } from "@/lib/blog-posts/cluster-d"
import { CLUSTER_E } from "@/lib/blog-posts/cluster-e"

export interface ContentSection {
  type: "h2" | "h3" | "p" | "ul" | "ol" | "callout" | "code"
  content?: string
  items?: string[]
  language?: string
}

export interface BlogPost {
  slug: string
  title: string
  description: string
  publishedAt: string
  /** Last substantive content update (ISO date) */
  updatedAt?: string
  /** Optional shorter <title> when the H1 is too long for search results */
  seoTitle?: string
  author: string
  category: string
  tags: string[]
  readingTimeMinutes: number
  sections: ContentSection[]
  /** Slugs of topically related posts, shown under the article */
  related?: string[]
}

const LEGACY_POSTS: BlogPost[] = [
  {
    slug: "optimize-for-ai-search",
    title: "How to Optimize Your Website for AI Search Engines",
    description:
      "AI-powered search engines like Perplexity, ChatGPT Browse, and Claude work very differently from Google. Here's how to optimize your site for the new paradigm of answer engine optimization.",
    publishedAt: "2025-04-08",
    author: "Soorya",
    category: "SEO",
    tags: [
      "AI SEO",
      "answer engine optimization",
      "AEO",
      "Perplexity",
      "ChatGPT",
      "AI search",
    ],
    readingTimeMinutes: 8,
    sections: [
      {
        type: "p",
        content:
          "Google's dominance over search is being challenged for the first time in decades. AI-powered search engines - Perplexity, ChatGPT with browsing, Claude, Microsoft Copilot - are changing how people find information. Instead of a list of blue links, users get direct answers with cited sources. This shift demands a new optimization strategy.",
      },
      {
        type: "h2",
        content: "What Is Answer Engine Optimization (AEO)?",
      },
      {
        type: "p",
        content:
          "Answer Engine Optimization (AEO) is the practice of structuring your website's content so that AI systems can easily extract, understand, and cite it. While traditional SEO focuses on keyword rankings and backlinks, AEO focuses on clarity, structure, and machine-readability.",
      },
      {
        type: "p",
        content:
          "An AI search engine doesn't care about your domain authority score. It cares whether your content clearly and authoritatively answers the question a user is asking - and whether it can parse that answer from your page without friction.",
      },
      {
        type: "h2",
        content: "Key Differences: AI Search vs. Traditional Search",
      },
      {
        type: "ul",
        items: [
          "<strong>Context window limits</strong> - AI crawlers read a limited amount of content at once; dense, well-structured pages perform better than sprawling ones",
          "<strong>Direct answers preferred</strong> - Content that answers questions directly is more likely to be cited",
          "<strong>Machine readability matters</strong> - Clean HTML, Markdown companions, and structured data (JSON-LD) are preferred over JavaScript-heavy pages",
          "<strong>Trust signals differ</strong> - AI systems weigh factual accuracy and clarity over traditional PageRank signals",
          "<strong>Citation mechanics</strong> - AI models need clean source attribution; llms.txt and canonical URLs help",
        ],
      },
      {
        type: "h2",
        content: "1. Publish Clear, Direct Content",
      },
      {
        type: "p",
        content:
          "AI search engines excel at extracting direct answers. Structure your content with clear question-and-answer patterns. Use descriptive headings (<code>H2</code>, <code>H3</code>) that match real queries. Open each section by stating the answer directly, then elaborate.",
      },
      {
        type: "p",
        content:
          "Avoid burying answers behind walls of introductory text. If someone asks \"How do I add llms.txt to my site?\", a page that answers that question in the first paragraph after the heading will be cited over one that answers it on the third scroll.",
      },
      {
        type: "h2",
        content: "2. Implement Structured Data (JSON-LD)",
      },
      {
        type: "p",
        content:
          "JSON-LD schema markup tells AI crawlers exactly what type of content they're reading. For a blog post, use <code>BlogPosting</code> schema. For a product, use <code>Product</code>. For an FAQ, use <code>FAQPage</code>. This structured metadata helps AI systems classify and contextualize your content accurately.",
      },
      {
        type: "code",
        language: "json",
        content: `{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "How to Optimize Your Website for AI Search",
  "datePublished": "2025-04-08",
  "author": {
    "@type": "Organization",
    "name": "AI Crawlability Test"
  },
  "description": "A guide to AEO for modern AI search engines."
}`,
      },
      {
        type: "h2",
        content: "3. Add llms.txt to Your Site Root",
      },
      {
        type: "p",
        content:
          "Place a well-structured <code>llms.txt</code> file at your domain root. This file acts as a curated guide for AI agents, pointing them to your most important content and explaining what each section covers. AI agents that support the spec will use this file to orient themselves before or instead of crawling individual pages.",
      },
      {
        type: "h2",
        content: "4. Ensure Your robots.txt Allows AI Crawlers",
      },
      {
        type: "p",
        content:
          "Some sites unknowingly block AI crawlers with overly restrictive robots.txt rules. Check that your rules - and your firewall - allow the AI search agents you want to appear in, such as <code>OAI-SearchBot</code>, <code>Claude-SearchBot</code> and <code>PerplexityBot</code>, and that any decision on training crawlers (<code>GPTBot</code>, <code>ClaudeBot</code>, <code>Google-Extended</code>) is deliberate. See <a href='/blog/gptbot-claudebot-perplexitybot'>GPTBot, ClaudeBot and PerplexityBot explained</a>.",
      },
      {
        type: "h2",
        content: "5. Create Per-Page Markdown Files",
      },
      {
        type: "p",
        content:
          "For your most important pages - product pages, documentation, key blog posts - create companion Markdown files (e.g., <code>/about.md</code>). These provide AI agents with clean, HTML-free content that's easy to parse within a limited context window.",
      },
      {
        type: "h2",
        content: "6. Optimize for Featured Answer Formats",
      },
      {
        type: "p",
        content:
          "AI systems love content that follows a clean, answerable structure:",
      },
      {
        type: "ul",
        items: [
          "Use <strong>numbered lists</strong> for step-by-step processes",
          "Use <strong>bullet lists</strong> for features, comparisons, and tips",
          "Use <strong>definition-style headings</strong> like \"What is X?\" or \"How does Y work?\"",
          "Include a <strong>summary or TL;DR</strong> near the top of long pages",
          "Keep paragraphs short (2-4 sentences) for scannable, extractable content",
        ],
      },
      {
        type: "h2",
        content: "7. Build Topic Authority",
      },
      {
        type: "p",
        content:
          "AI search engines look for depth and breadth on a topic. A site with ten well-written, interlinked articles on AI crawlability is far more likely to be cited than a site with one thin page. Publish consistently on your core topics, link related posts together, and make sure each post thoroughly covers its subject.",
      },
      {
        type: "h2",
        content: "Measuring AEO Success",
      },
      {
        type: "p",
        content:
          "Unlike traditional SEO, AEO doesn't yet have a universal metrics dashboard. But you can track:",
      },
      {
        type: "ul",
        items: [
          "Whether Perplexity, ChatGPT, or Claude cite your site when answering relevant questions",
          "Traffic from AI referrers in your analytics (look for <code>perplexity.ai</code>, <code>chat.openai.com</code>, etc.)",
          "Coverage in AI Overviews in Google Search",
          "Your AI crawlability score using the <a href='/'>AI Crawlability Test</a>",
        ],
      },
      {
        type: "p",
        content:
          "The shift to AI-powered search is not a future event - it's happening now. Sites that adapt early will earn a structural advantage that compounds over time, just as early SEO adopters dominated Google results for years afterward.",
      },
    ],
  },
  {
    slug: "robots-txt-ai-crawlers",
    title: "robots.txt for AI Crawlers: A Complete Guide",
    description:
      "How to configure robots.txt for AI crawlers: which user agents exist for training, search and user-triggered fetches, how group matching works, how to protect sensitive paths, and common mistakes.",
    publishedAt: "2025-04-15",
    updatedAt: "2026-12-14",
    related: ["gptbot-claudebot-perplexitybot", "check-if-chatgpt-can-crawl-your-website", "technical-seo-ai-search-accessibility"],
    author: "Soorya",
    category: "Guides",
    tags: [
      "robots.txt",
      "GPTBot",
      "ClaudeBot",
      "AI crawlers",
      "web crawlers",
      "crawl directives",
    ],
    readingTimeMinutes: 9,
    sections: [
      {
        type: "p",
        content:
          "robots.txt has been a cornerstone of web infrastructure since 1994. Originally designed to prevent crawlers from overwhelming servers, it's now the primary mechanism for controlling which AI systems can index your content. As AI crawlers proliferate, understanding how to configure robots.txt for the AI era is essential.",
      },
      {
        type: "h2",
        content: "How AI Crawlers Use robots.txt",
      },
      {
        type: "p",
        content:
          "Major AI companies - OpenAI, Anthropic, Perplexity and others - run separate crawlers for model training, for AI search and for fetches a user triggers in a conversation. Their automated crawlers state that they follow robots.txt, but user-triggered fetchers may not: OpenAI says robots.txt rules may not apply to ChatGPT-User, and Perplexity says Perplexity-User generally ignores them. Allowing a search crawler makes your content available to that platform’s AI search; it does not guarantee that your content will be used or cited. For what each agent does, see <a href='/blog/gptbot-claudebot-perplexitybot'>GPTBot, ClaudeBot and PerplexityBot explained</a>.",
      },
      {
        type: "h2",
        content: "Major AI Crawler User Agents",
      },
      {
        type: "p",
        content:
          "Here are the primary AI crawler user agents you should be aware of:",
      },
      {
        type: "ul",
        items: [
          "<code>GPTBot</code> - OpenAI's crawler for model training",
          "<code>OAI-SearchBot</code> - OpenAI's crawler for ChatGPT search results",
          "<code>ChatGPT-User</code> - fetches pages for user actions in ChatGPT; robots.txt may not apply",
          "<code>ClaudeBot</code> - Anthropic's crawler for model training",
          "<code>Claude-SearchBot</code> - Anthropic's crawler for Claude search quality",
          "<code>Claude-User</code> - fetches pages when Claude users ask questions",
          "<code>PerplexityBot</code> - Perplexity's search indexing crawler (not used for model training, per Perplexity)",
          "<code>Perplexity-User</code> - user-requested fetches; generally ignores robots.txt",
          "<code>Google-Extended</code> - a control token, not a crawler: governs use of content for Gemini training and grounding outside Search; does not affect Google Search or AI Overviews",
          "<code>Googlebot</code> - Google's main crawler; its index powers AI Overviews and AI Mode",
          "<code>Bingbot</code> - Microsoft's crawler; its index grounds Copilot's web answers",
          "<code>YouBot</code> - You.com's AI search crawler",
          "<code>cohere-ai</code> - Cohere's training crawler",
        ],
      },
      {
        type: "h2",
        content: "The Recommended Configuration",
      },
      {
        type: "p",
        content:
          "For websites that want to be available to AI search, a common approach is to allow AI search crawlers while blocking only sensitive paths. One rule matters here: a crawler follows only the most specific group that names it, so a <code>User-agent: GPTBot</code> group does <em>not</em> inherit the <code>Disallow</code> lines from <code>User-agent: *</code>. Repeat them in every named group:",
      },
      {
        type: "code",
        language: "text",
        content: `User-agent: *
Allow: /
Disallow: /api/
Disallow: /admin/
Disallow: /private/

# AI search crawlers
User-agent: OAI-SearchBot
User-agent: Claude-SearchBot
User-agent: PerplexityBot
Allow: /
Disallow: /api/
Disallow: /admin/
Disallow: /private/

# Training crawlers - allow or disallow as a business decision
User-agent: GPTBot
User-agent: ClaudeBot
Allow: /
Disallow: /api/
Disallow: /admin/
Disallow: /private/

Sitemap: https://yourdomain.com/sitemap.xml`,
      },
      {
        type: "h2",
        content: "When to Block AI Crawlers",
      },
      {
        type: "p",
        content:
          "There are legitimate reasons to block AI crawlers on certain paths or entirely:",
      },
      {
        type: "ul",
        items: [
          "<strong>Paywalled content</strong> - Block crawlers from accessing subscriber-only pages",
          "<strong>Sensitive user data</strong> - Prevent crawling of pages containing personal information",
          "<strong>Duplicate content</strong> - Block paginated, filtered, or parameter-heavy URLs that add noise without value",
          "<strong>Training data opt-out</strong> - Use <code>Google-Extended</code> block if you don't want content in Gemini training while still appearing in Googlebot results",
          "<strong>Unstable pages</strong> - Block pages under development or with placeholder content",
        ],
      },
      {
        type: "h2",
        content: "Selective Opt-Out Example",
      },
      {
        type: "p",
        content:
          "To opt out of AI training data while keeping search visibility, use selective blocking. For example, to allow general Googlebot but opt out of Gemini training:",
      },
      {
        type: "code",
        language: "text",
        content: `# Allow normal search indexing
User-agent: Googlebot
Allow: /

# Opt out of AI training data for Google
User-agent: Google-Extended
Disallow: /

# Allow AI browsing/answer features
User-agent: GPTBot
Allow: /

User-agent: PerplexityBot
Allow: /`,
      },
      {
        type: "h2",
        content: "Always Include a Sitemap Reference",
      },
      {
        type: "p",
        content:
          "The <code>Sitemap:</code> directive at the bottom of robots.txt is crucial. It tells all crawlers - including AI crawlers that may not know your URL structure - where to find a complete list of your pages. Without it, crawlers may miss large portions of your site.",
      },
      {
        type: "code",
        language: "text",
        content: "Sitemap: https://yourdomain.com/sitemap.xml",
      },
      {
        type: "h2",
        content: "Common Mistakes to Avoid",
      },
      {
        type: "ul",
        items: [
          "Using a catch-all <code>Disallow: /</code> under <code>User-agent: *</code> - this blocks all crawlers including AI",
          "Blocking <code>/assets/</code> or <code>/static/</code> - AI crawlers may need CSS/JS context to render pages",
          "Not including a <code>Sitemap:</code> directive - means crawlers rely on link discovery alone",
          "Forgetting to test your robots.txt with Google Search Console or a robots.txt validator",
          "Using regex patterns - robots.txt only supports simple wildcards (<code>*</code>) and end-of-line anchors (<code>$</code>)",
        ],
      },
      {
        type: "h2",
        content: "Testing Your robots.txt",
      },
      {
        type: "p",
        content:
          "After creating or updating your robots.txt, test it thoroughly. Use the <a href='/'>AI Crawlability Test</a> to verify the file is accessible and that key directives are present. Google Search Console also provides a robots.txt testing tool for Googlebot-specific validation.",
      },
      {
        type: "p",
        content:
          "Remember: robots.txt rules are a statement of intent, not an enforcement mechanism. Well-behaved crawlers respect them; malicious bots typically don't. For sensitive content, rely on authentication and access controls rather than robots.txt alone.",
      },
    ],
  },
  {
    slug: "json-ld-structured-data",
    seoTitle: "JSON-LD Structured Data for AI Search",
    title: "JSON-LD and Structured Data: Making Your Content AI-Readable",
    description:
      "A practical guide to implementing JSON-LD structured data markup on your website to improve visibility in AI search engines, rich results, and knowledge graphs.",
    publishedAt: "2025-04-22",
    author: "Soorya",
    category: "Technical SEO",
    tags: [
      "JSON-LD",
      "structured data",
      "schema.org",
      "rich snippets",
      "technical SEO",
      "AI readability",
    ],
    readingTimeMinutes: 10,
    sections: [
      {
        type: "p",
        content:
          "Structured data is the bridge between your web content and the machines that read it. While humans can infer context from layout, images, and prose, AI systems and search engines need explicit, machine-readable signals to classify and understand your content correctly. JSON-LD provides exactly that - without changing how your page looks to visitors.",
      },
      {
        type: "h2",
        content: "What Is JSON-LD?",
      },
      {
        type: "p",
        content:
          "JSON-LD (JavaScript Object Notation for Linked Data) is a lightweight format for embedding structured data in web pages. It uses the <code>schema.org</code> vocabulary - a collaborative project backed by Google, Microsoft, Yahoo, and Yandex - to describe entities, relationships, and properties in a way machines can reliably interpret.",
      },
      {
        type: "p",
        content:
          "Unlike microdata (which embeds attributes directly in HTML elements) or RDFa, JSON-LD sits in a separate <code>&lt;script&gt;</code> tag. This clean separation means you can add, update, or remove it without touching your visual HTML:",
      },
      {
        type: "code",
        language: "html",
        content: `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "JSON-LD and Structured Data Guide",
  "author": {
    "@type": "Organization",
    "name": "AI Crawlability Test"
  },
  "datePublished": "2025-04-22"
}
</script>`,
      },
      {
        type: "h2",
        content: "Why Structured Data Matters for AI",
      },
      {
        type: "p",
        content:
          "Traditional SEO has long valued structured data for rich results (star ratings, FAQ dropdowns, recipe cards in Google). For AI systems, structured data serves an even deeper purpose: it eliminates ambiguity.",
      },
      {
        type: "ul",
        items: [
          "AI models can classify your content type (<code>BlogPosting</code>, <code>Product</code>, <code>FAQPage</code>) without inferring it from prose",
          "Author, publication date, and organization information is machine-verified rather than guessed",
          "Product prices, availability, and specifications can be read directly",
          "FAQ schema enables direct question-answer extraction for AI responses",
          "Breadcrumb schema helps AI understand your site hierarchy",
        ],
      },
      {
        type: "h2",
        content: "Most Valuable Schema Types for AI Visibility",
      },
      {
        type: "h3",
        content: "WebSite Schema",
      },
      {
        type: "p",
        content:
          "Add <code>WebSite</code> schema to your homepage to identify your site, enable sitelinks search box, and establish your brand's canonical online identity:",
      },
      {
        type: "code",
        language: "json",
        content: `{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "My Brand",
  "url": "https://example.com",
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://example.com/search?q={search_term_string}",
    "query-input": "required name=search_term_string"
  }
}`,
      },
      {
        type: "h3",
        content: "Article / BlogPosting Schema",
      },
      {
        type: "p",
        content:
          "Every blog post and article should have <code>BlogPosting</code> or <code>Article</code> schema. This signals to AI crawlers that the content is editorial, attributes it to an author, and provides temporal context through publication date:",
      },
      {
        type: "code",
        language: "json",
        content: `{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "Your Post Title",
  "description": "Short description for AI context.",
  "datePublished": "2025-04-22",
  "dateModified": "2025-04-22",
  "author": {
    "@type": "Person",
    "name": "Author Name",
    "url": "https://example.com/author/name"
  },
  "publisher": {
    "@type": "Organization",
    "name": "My Brand",
    "logo": {
      "@type": "ImageObject",
      "url": "https://example.com/logo.png"
    }
  },
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://example.com/blog/post-slug"
  }
}`,
      },
      {
        type: "h3",
        content: "FAQPage Schema",
      },
      {
        type: "p",
        content:
          "FAQ schema is arguably the most powerful for AI visibility. It literally provides question-answer pairs that AI systems can extract and use directly in responses:",
      },
      {
        type: "code",
        language: "json",
        content: `{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is llms.txt?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "llms.txt is a plain-text Markdown file placed at your domain root that provides AI agents with a structured overview of your site's content."
      }
    },
    {
      "@type": "Question",
      "name": "Does my website need structured data?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Structured data helps AI systems and search engines accurately classify and cite your content."
      }
    }
  ]
}`,
      },
      {
        type: "h2",
        content: "Implementing JSON-LD in Next.js",
      },
      {
        type: "p",
        content:
          "In Next.js, add JSON-LD to your layout or page component as a <code>&lt;script&gt;</code> tag. Place it in the <code>&lt;head&gt;</code> via the layout file for site-wide schemas, or in individual page components for page-specific schemas:",
      },
      {
        type: "code",
        language: "typescript",
        content: `// app/layout.tsx or app/blog/[slug]/page.tsx
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: post.title,
  datePublished: post.publishedAt,
  author: { "@type": "Organization", name: "My Site" },
}

return (
  <>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
    {/* page content */}
  </>
)`,
      },
      {
        type: "h2",
        content: "Validating Your Structured Data",
      },
      {
        type: "p",
        content: "Before deploying, validate your JSON-LD markup using:",
      },
      {
        type: "ul",
        items: [
          "<strong>Google Rich Results Test</strong> - Tests whether your markup qualifies for rich results",
          "<strong>Schema Markup Validator</strong> (schema.org/SchemaMarkupValidator) - Validates schema.org compliance",
          "<strong>AI Crawlability Test</strong> - Check if your structured data is detected alongside your other AI-readiness signals",
        ],
      },
      {
        type: "h2",
        content: "Common JSON-LD Mistakes",
      },
      {
        type: "ul",
        items: [
          "Using the wrong schema type (e.g., <code>Article</code> instead of <code>BlogPosting</code> for blog content)",
          "Missing required properties (<code>headline</code>, <code>datePublished</code>, <code>author</code> for articles)",
          "Invalid JSON syntax - use a linter to validate before deploying",
          "Describing content that doesn't match the visible page (Google penalizes misleading schema)",
          "Placing JSON-LD inside the <code>&lt;body&gt;</code> rather than <code>&lt;head&gt;</code> - both work, but <code>&lt;head&gt;</code> is preferred",
        ],
      },
      {
        type: "p",
        content:
          "Structured data is one of the highest-leverage SEO investments you can make right now. It benefits both traditional search (rich results, knowledge panels) and AI search (accurate classification, better citation). Implement it once and it works silently in the background, making every piece of content you publish more visible to machines.",
      },
    ],
  },
  {
    slug: "ai-crawlability-guide-2025",
    title: "The Complete Guide to AI Crawlability in 2025",
    description:
      "Everything you need to make your website visible to AI search engines and agents. A comprehensive checklist covering llms.txt, robots.txt, sitemaps, structured data, Open Graph, and per-page markdown.",
    publishedAt: "2025-04-29",
    author: "Soorya",
    category: "Guides",
    tags: [
      "AI crawlability",
      "AI SEO",
      "website optimization",
      "AI agents",
      "complete guide",
      "2025",
    ],
    readingTimeMinutes: 12,
    sections: [
      {
        type: "p",
        content:
          "The rules of web visibility are being rewritten. In 2025, being found online no longer means ranking on page one of Google. It means being cited, summarized, and recommended by AI systems - ChatGPT, Claude, Perplexity, Gemini - that millions of people use daily as their primary interface to information. This guide covers everything you need to achieve that visibility.",
      },
      {
        type: "h2",
        content: "What Is AI Crawlability?",
      },
      {
        type: "p",
        content:
          "AI crawlability refers to how effectively AI agents and crawlers can discover, access, read, and understand your website's content. It encompasses both technical accessibility (can bots reach your content?) and semantic clarity (can they understand what it means?).",
      },
      {
        type: "p",
        content:
          "A highly crawlable site has all of the following: explicit permissions for AI crawlers, a complete sitemap, a curated llms.txt manifest, structured data markup, clean content in Markdown-accessible formats, and proper metadata. Let's work through each layer.",
      },
      {
        type: "h2",
        content: "Layer 1: Access - robots.txt",
      },
      {
        type: "p",
        content:
          "Before anything else, AI crawlers need permission to access your site. Your <code>robots.txt</code> file is the gatekeeper. Ensure it:",
      },
      {
        type: "ul",
        items: [
          "Exists at <code>yourdomain.com/robots.txt</code>",
          "Contains a <code>User-agent: *</code> directive (applies to all crawlers)",
          "Does not have a blanket <code>Disallow: /</code> that blocks everything",
          "Explicitly addresses key AI crawlers, including search agents (<code>OAI-SearchBot</code>, <code>Claude-SearchBot</code>, <code>PerplexityBot</code>) and training agents (<code>GPTBot</code>, <code>ClaudeBot</code>)",
          "Includes a <code>Sitemap:</code> directive pointing to your sitemap.xml",
          "Blocks only what's truly private: <code>/admin/</code>, <code>/api/</code>, authentication pages",
        ],
      },
      {
        type: "h2",
        content: "Layer 2: Discovery - sitemap.xml",
      },
      {
        type: "p",
        content:
          "AI crawlers can only index pages they can find. Your sitemap.xml is a complete, structured list of every URL on your site. Without it, crawlers rely on link discovery - meaning they'll find your homepage but may miss deep pages, old blog posts, or product pages without inbound links.",
      },
      {
        type: "ul",
        items: [
          "Generate a dynamic sitemap that automatically includes new pages",
          "Submit it to Google Search Console and Bing Webmaster Tools",
          "Reference it in robots.txt for direct crawler discovery",
          "Include <code>&lt;lastmod&gt;</code> dates so crawlers prioritize recently updated content",
          "For large sites, use a sitemap index file linking to multiple sub-sitemaps",
        ],
      },
      {
        type: "h2",
        content: "Layer 3: Comprehension - llms.txt",
      },
      {
        type: "p",
        content:
          "While sitemap.xml helps crawlers find pages, <code>llms.txt</code> helps AI agents <em>understand</em> your site. Place this Markdown file at your domain root with a title, a one-line description, and curated sections linking to your most important content with brief descriptions.",
      },
      {
        type: "p",
        content:
          "An AI agent reading your llms.txt can immediately understand what your site is about and navigate directly to the most relevant content, without crawling dozens of pages to piece together the same picture. This is especially valuable for sites with complex information architecture.",
      },
      {
        type: "h2",
        content: "Layer 4: Metadata - Open Graph and Twitter Cards",
      },
      {
        type: "p",
        content:
          "Open Graph and Twitter Card meta tags provide structured previews of your content. They're read by AI agents when generating link previews, summaries, and citations. Every page should have:",
      },
      {
        type: "ul",
        items: [
          "<code>og:title</code> - Clear, descriptive title for the page",
          "<code>og:description</code> - 1-2 sentence description of the content",
          "<code>og:type</code> - <code>website</code>, <code>article</code>, or <code>product</code>",
          "<code>og:url</code> - Canonical URL for the page",
          "<code>og:image</code> - A representative image (1200×630px recommended)",
          "<code>twitter:card</code> - Set to <code>summary_large_image</code> for article content",
        ],
      },
      {
        type: "h2",
        content: "Layer 5: Semantic Structure - JSON-LD",
      },
      {
        type: "p",
        content:
          "JSON-LD structured data lets you explicitly declare what type of content each page contains, who created it, and what it's about. This eliminates the guesswork AI systems otherwise have to do when classifying content.",
      },
      {
        type: "p",
        content:
          "Key schema types to implement: <code>WebSite</code> on the homepage, <code>BlogPosting</code> on each article, <code>FAQPage</code> on FAQ sections, <code>Product</code> on product pages, and <code>Organization</code> on the about page. In Next.js, inject these as <code>&lt;script type=\"application/ld+json\"&gt;</code> tags in the <code>&lt;head&gt;</code>.",
      },
      {
        type: "h2",
        content: "Layer 6: Content Accessibility - Per-Page Markdown",
      },
      {
        type: "p",
        content:
          "For your most important pages, provide companion Markdown files. A page at <code>/blog/my-post</code> gets a companion at <code>/blog/my-post.md</code>. AI agents that prefer Markdown - cleaner, lighter, no HTML overhead - can read these directly. Your llms.txt should link to the <code>.md</code> versions of your pages.",
      },
      {
        type: "h2",
        content: "Layer 7: Technical SEO Foundations",
      },
      {
        type: "p",
        content:
          "Don't neglect the fundamentals that also help AI crawlers:",
      },
      {
        type: "ul",
        items: [
          "<strong>Canonical URLs</strong> - Use <code>&lt;link rel=\"canonical\"&gt;</code> to prevent duplicate content confusion",
          "<strong>Fast page load</strong> - AI crawlers have timeout limits; slow pages may be skipped",
          "<strong>HTTPS</strong> - Crawlers give lower trust to HTTP-only sites",
          "<strong>Descriptive URLs</strong> - <code>/blog/what-is-llms-txt</code> over <code>/blog/post-3421</code>",
          "<strong>Internal linking</strong> - Helps crawlers discover all pages from any entry point",
          "<strong>Mobile-friendly</strong> - Affects Googlebot's crawl budget and indexing quality",
        ],
      },
      {
        type: "h2",
        content: "The AI Crawlability Checklist",
      },
      {
        type: "p",
        content: "Use this checklist to audit your site:",
      },
      {
        type: "ol",
        items: [
          "robots.txt exists and explicitly allows AI crawlers",
          "robots.txt includes a Sitemap: directive",
          "sitemap.xml is present, complete, and updated automatically",
          "llms.txt exists at the domain root with title, description, and content sections",
          "All pages have og:title, og:description, and og:url meta tags",
          "Homepage has WebSite JSON-LD schema",
          "Blog posts have BlogPosting JSON-LD schema",
          "FAQs have FAQPage JSON-LD schema",
          "Key pages have companion .md files",
          "llms.txt links to .md versions of important pages",
          "Canonical URLs are set on all pages",
          "Site loads quickly and is accessible over HTTPS",
        ],
      },
      {
        type: "h2",
        content: "Running Your Audit",
      },
      {
        type: "p",
        content:
          "You can check many of these items automatically. The <a href='/'>AI Crawlability Test</a> tool checks your llms.txt, robots.txt, sitemap.xml, and per-page Markdown files in real time - just enter your URL to see an instant report.",
      },
      {
        type: "callout",
        content:
          "AI search is not replacing traditional SEO - it's layering on top of it. Sites that optimize for both will dominate visibility in 2025 and beyond. The good news: most of the work is technical and one-time. Set it up correctly once, and your site earns compounding returns as AI search grows.",
      },
    ],
  },
  {
    slug: "per-page-markdown-files",
    seoTitle: "Per-Page Markdown Files for AI Crawlability",
    title: "Per-Page Markdown Files: The Easiest Win for AI Crawlability",
    description:
      "Learn how adding a .md companion file to each page gives AI agents clean, distraction-free content - and why this simple technique dramatically improves how AI systems read and cite your site.",
    publishedAt: "2025-05-06",
    author: "Soorya",
    category: "Guides",
    tags: [
      "markdown",
      "per-page markdown",
      "AI crawlability",
      "llms.txt",
      "content accessibility",
      "AI agents",
    ],
    readingTimeMinutes: 7,
    sections: [
      {
        type: "p",
        content:
          "Most website optimisation advice is complicated - structured data schemas, robots.txt directives, sitemap configurations. Per-page Markdown files are the exception. They're simple text files that live alongside your existing pages, and they give AI agents exactly what they need: your content, with nothing else in the way.",
      },
      {
        type: "h2",
        content: "What Is a Per-Page Markdown File?",
      },
      {
        type: "p",
        content:
          "A per-page Markdown file is a <code>.md</code> companion that mirrors the content of an HTML page. If your site has a page at <code>/blog/what-is-llms-txt</code>, you add a file at <code>/blog/what-is-llms-txt.md</code> containing the same article in plain Markdown - no navigation, no ads, no JavaScript, no boilerplate HTML.",
      },
      {
        type: "p",
        content:
          "The HTML page remains exactly as it is for human visitors. The <code>.md</code> file is there exclusively for machines: AI agents, LLMs, and crawlers that prefer clean, lightweight text over fully rendered web pages.",
      },
      {
        type: "h2",
        content: "Why AI Agents Prefer Markdown",
      },
      {
        type: "p",
        content:
          "When an AI agent visits an HTML page, it has to do a lot of work before it can read your content. It must parse the HTML tree, strip navigation and footer markup, skip over cookie banners and ad slots, ignore inline scripts, and extract the actual article text - all within a limited context window.",
      },
      {
        type: "p",
        content:
          "A Markdown file eliminates all of that. The agent opens the file and your content starts on line one. No noise, no parsing overhead, no risk of the agent filling its context window with boilerplate instead of your ideas.",
      },
      {
        type: "ul",
        items: [
          "Clean text - no HTML tags, scripts, or layout elements to filter out",
          "Smaller file size - loads faster within crawl budget limits",
          "Predictable structure - headings, lists, and code blocks are immediately parseable",
          "Better citations - AI systems produce more accurate quotes when the source is unambiguous",
          "Context window efficient - more of your actual content fits in a single read",
        ],
      },
      {
        type: "h2",
        content: "How to Declare a Markdown File in Your Page Head",
      },
      {
        type: "p",
        content:
          "Simply publishing a <code>.md</code> file isn't enough - you also need to tell AI agents it exists. The standard way is a <code>&lt;link&gt;</code> tag in your page's <code>&lt;head&gt;</code>:",
      },
      {
        type: "code",
        language: "html",
        content: `<link rel="alternate" type="text/markdown" href="/blog/what-is-llms-txt.md">`,
      },
      {
        type: "p",
        content:
          "This tag is the same pattern used by developers.cloudflare.com and recommended by llmstxt.org. AI agents that support the spec check for it when they visit a page, and follow the <code>href</code> to fetch the Markdown version directly. The <a href='/'>AI Crawlability Test</a> tool checks for exactly this tag on your pages.",
      },
      {
        type: "h2",
        content: "What to Include in a Per-Page Markdown File",
      },
      {
        type: "p",
        content:
          "A good per-page Markdown file contains only the content a reader - human or machine - came for:",
      },
      {
        type: "ol",
        items: [
          "<strong>A top-level heading</strong> (<code>#</code>) matching the page title",
          "<strong>A short description</strong> - one or two sentences summarising the page",
          "<strong>The full article body</strong> - all headings, paragraphs, lists, and code blocks",
          "<strong>No navigation links, headers, footers, or sidebars</strong>",
          "<strong>No cookie notices, subscription forms, or promotional banners</strong>",
        ],
      },
      {
        type: "p",
        content:
          "Optionally include frontmatter at the top for metadata that downstream tools may use:",
      },
      {
        type: "code",
        language: "markdown",
        content: `---
title: What is llms.txt and Why Every Website Needs One
description: Learn about the llms.txt specification for AI agents.
author: Soorya
publishedAt: 2025-04-01
---

# What is llms.txt and Why Every Website Needs One

In the age of AI-powered search, a new file is rapidly becoming...`,
      },
      {
        type: "h2",
        content: "Implementing in Next.js",
      },
      {
        type: "p",
        content:
          "In a Next.js project, the simplest approach is to place static <code>.md</code> files in your <code>public/</code> directory. They're served directly by the web server with no build step required:",
      },
      {
        type: "code",
        language: "text",
        content: `public/
  blog/
    what-is-llms-txt.md
    robots-txt-ai-crawlers.md
    per-page-markdown-files.md`,
      },
      {
        type: "p",
        content:
          "Then declare the link tag in your blog post layout. In Next.js App Router, add it to the <code>generateMetadata</code> function or directly in the page's <code>&lt;head&gt;</code> via the layout:",
      },
      {
        type: "code",
        language: "typescript",
        content: `// app/blog/[slug]/page.tsx
export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  return {
    alternates: {
      types: {
        "text/markdown": \`/blog/\${slug}.md\`,
      },
    },
  }
}`,
      },
      {
        type: "h2",
        content: "Connecting Markdown Files to llms.txt",
      },
      {
        type: "p",
        content:
          "Once you have per-page Markdown files, reference them in your <code>llms.txt</code> rather than the HTML URLs. This gives AI agents that read llms.txt first a direct path to the clean content, without having to visit the HTML page at all:",
      },
      {
        type: "code",
        language: "markdown",
        content: `# My Site

> A crawlability testing tool for AI agents.

## Blog

- [What is llms.txt?](/blog/what-is-llms-txt.md): Introduction to the llms.txt standard.
- [robots.txt for AI Crawlers](/blog/robots-txt-ai-crawlers.md): Complete 2025 guide.
- [Per-Page Markdown Files](/blog/per-page-markdown-files.md): How .md files improve AI readability.`,
      },
      {
        type: "h2",
        content: "Which Pages Should Have Markdown Files?",
      },
      {
        type: "p",
        content:
          "You don't need to create Markdown companions for every page on your site. Prioritise the ones AI agents are most likely to read and cite:",
      },
      {
        type: "ul",
        items: [
          "<strong>Blog posts and articles</strong> - Your primary knowledge content",
          "<strong>Documentation pages</strong> - Especially API references and how-to guides",
          "<strong>About and company pages</strong> - Helps AI systems accurately describe your organisation",
          "<strong>Product and feature pages</strong> - Ensures AI gives correct information about what you offer",
          "<strong>FAQ pages</strong> - Perfect for AI agents looking for direct answers",
        ],
      },
      {
        type: "p",
        content:
          "You can skip Markdown files for pages like login screens, checkout flows, account dashboards, and anything behind authentication - AI agents shouldn't be reading those anyway.",
      },
      {
        type: "h2",
        content: "Keeping Markdown Files in Sync",
      },
      {
        type: "p",
        content:
          "The main maintenance consideration with per-page Markdown files is keeping them in sync with the HTML content. When you update a blog post, remember to update the <code>.md</code> companion too.",
      },
      {
        type: "p",
        content:
          "For content-heavy sites, consider generating <code>.md</code> files automatically from your content source - whether that's a CMS, a database, or Markdown-first authoring (in which case the <code>.md</code> files are already your source of truth and no extra work is needed).",
      },
      {
        type: "callout",
        content:
          "Check right now whether your pages declare their Markdown companions: enter your URL in the <a href='/'>AI Crawlability Test</a> tool. It fetches your homepage and one additional page, looking for the <code>&lt;link type=\"text/markdown\"&gt;</code> tag in each page's head.",
      },
      {
        type: "h2",
        content: "The Compounding Effect",
      },
      {
        type: "p",
        content:
          "Per-page Markdown files work best as part of a complete AI crawlability stack. On their own, they make your content easier to read. Combined with a well-structured <code>llms.txt</code> that links to them, a <code>robots.txt</code> that allows AI crawlers, and JSON-LD that classifies your content, they form a system where AI agents can find your site, understand what it's about, navigate to the right page, and read clean content - all without friction.",
      },
      {
        type: "p",
        content:
          "That frictionless path from discovery to content is what gets you cited. And in an AI-first web, being cited is the new being ranked.",
      },
    ],
  },
  {
    slug: "link-headers-agent-discovery",
    seoTitle: "Link Headers for AI Agent Discovery (RFC 8288)",
    title: "Link Response Headers for Agent Discovery - RFC 8288 Explained",
    description:
      "How HTTP Link headers (RFC 8288) let AI agents discover your site's key resources without parsing HTML - and how to add them to your site in minutes.",
    publishedAt: "2026-05-14",
    author: "Soorya",
    category: "Technical",
    tags: ["RFC 8288", "Link headers", "HTTP headers", "agent discovery", "AI agents", "web standards"],
    readingTimeMinutes: 6,
    sections: [
      {
        type: "p",
        content:
          "HTML developers know the <code>&lt;link&gt;</code> tag. What many don't know is that the same relationship information can be declared directly in the HTTP response header - before any HTML is downloaded. These are <strong>HTTP Link headers</strong>, standardised in <a href='https://www.rfc-editor.org/rfc/rfc8288' target='_blank' rel='nofollow noopener noreferrer'>RFC 8288</a>. For AI agents, they are one of the fastest and most reliable ways to discover what a website offers.",
      },
      {
        type: "h2",
        content: "What Are HTTP Link Headers?",
      },
      {
        type: "p",
        content:
          "An HTTP <code>Link</code> header is returned as part of the server response alongside status codes and content-type. It looks like this:",
      },
      {
        type: "code",
        language: "http",
        content: `HTTP/1.1 200 OK
Content-Type: text/html
Link: </llms.txt>; rel="ai-manifest"
Link: </openapi.json>; rel="service-desc"
Link: </about.md>; rel="alternate"; type="text/markdown"`,
      },
      {
        type: "p",
        content:
          "An agent can issue a <code>HEAD</code> request - which returns headers but no body - and immediately know where your OpenAPI spec lives, that a Markdown version of the page exists, and where your AI manifest is. No HTML parsing, no JavaScript execution, no waiting for the full page to load.",
      },
      {
        type: "h2",
        content: "Key rel Values for AI Agent Discovery",
      },
      {
        type: "p",
        content:
          "The <code>rel</code> attribute on a Link header defines the relationship between the current resource and the linked one. Several rel values are directly useful for AI and agent discovery:",
      },
      {
        type: "ul",
        items: [
          "<code>rel=\"service-desc\"</code> - Points to an OpenAPI or service description document. Defined in RFC 8631. This is how an agent discovers your API contract.",
          "<code>rel=\"describedby\"</code> - Points to documentation, a schema, or any resource that describes the current page. Broad but widely supported.",
          "<code>rel=\"alternate\" type=\"text/markdown\"</code> - Declares a Markdown version of the current page, enabling AI agents to retrieve clean, distraction-free content.",
          "<code>rel=\"hub\"</code> - Points to a WebSub hub for real-time update subscriptions. Useful for agents that need to stay current with your content.",
          "<code>rel=\"ai-manifest\"</code> - An emerging informal convention pointing to your <code>llms.txt</code> or equivalent AI site manifest.",
          "<code>rel=\"canonical\"</code> - Helps AI agents resolve duplicate content to the authoritative URL - critical for consistent indexing.",
          "<code>rel=\"mcp\"</code> - Points to an MCP server card, enabling tool discovery for agents that support the Model Context Protocol.",
        ],
      },
      {
        type: "h2",
        content: "Why Agents Prefer Headers Over HTML",
      },
      {
        type: "p",
        content:
          "AI crawlers operate under tight constraints: limited context windows, API rate limits, and cost per token. When an agent can learn everything it needs from response headers alone, it saves a full page fetch. For sites with thousands of pages, this difference compounds quickly. It also bypasses the biggest trap in modern web: JavaScript-rendered content. A Next.js, React, or Vue app may return a nearly empty HTML shell before hydration - but the Link header is always there.",
      },
      {
        type: "callout",
        content:
          "<strong>Key insight:</strong> HTTP Link headers work even for JavaScript-rendered SPAs. An agent doesn't need to execute your JavaScript to read the <code>Link</code> header - it's part of the raw HTTP response.",
      },
      {
        type: "h2",
        content: "Implementing Link Headers on Your Site",
      },
      {
        type: "p",
        content:
          "Adding Link headers is a few lines of configuration. Here's how to do it across common platforms:",
      },
      {
        type: "h3",
        content: "Next.js (app router)",
      },
      {
        type: "code",
        language: "typescript",
        content: `// next.config.ts
const nextConfig = {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Link",
            value: [
              '</llms.txt>; rel="ai-manifest"',
              '</openapi.json>; rel="service-desc"',
            ].join(", "),
          },
        ],
      },
      {
        source: "/blog/:slug",
        headers: [
          {
            key: "Link",
            value: '</blog/:slug.md>; rel="alternate"; type="text/markdown"',
          },
        ],
      },
    ]
  },
}
export default nextConfig`,
      },
      {
        type: "h3",
        content: "nginx",
      },
      {
        type: "code",
        language: "nginx",
        content: `server {
  add_header Link '</llms.txt>; rel="ai-manifest"' always;
  add_header Link '</openapi.json>; rel="service-desc"' always;

  location ~ ^/blog/(.+)$ {
    add_header Link '</blog/$1.md>; rel="alternate"; type="text/markdown"' always;
  }
}`,
      },
      {
        type: "h2",
        content: "Link Headers vs. HTML Link Tags",
      },
      {
        type: "p",
        content:
          "Both approaches carry the same information, and both have value. The HTML <code>&lt;link&gt;</code> tag in <code>&lt;head&gt;</code> is discoverable by browsers and crawlers that do parse HTML. The HTTP header is discoverable by <em>anything</em> making HTTP requests - including agents that never touch the DOM. Use both where possible: the HTTP header for universal machine discoverability, and the HTML tag for browser-level tooling and SEO crawlers that look for it in markup.",
      },
      {
        type: "callout",
        content:
          "<strong>Best practice:</strong> Declare at minimum <code>rel=\"service-desc\"</code> pointing to your OpenAPI spec (if you have one) and <code>rel=\"ai-manifest\"</code> pointing to your <code>llms.txt</code> on every page. These two links give an agent an immediate map of your site's capabilities and content.",
      },
    ],
  },
  {
    slug: "mcp-server-card",
    seoTitle: "MCP Server Cards for AI Agent Discovery",
    title: "MCP Server Cards: How AI Agents Discover Your Site's Tools",
    description:
      "What the Model Context Protocol server card is, why /.well-known/mcp.json matters, and how to publish one so AI agents can discover and use your site's tools and data.",
    publishedAt: "2026-05-14",
    author: "Soorya",
    category: "Technical",
    tags: ["MCP", "Model Context Protocol", "MCP server card", "AI agents", "tool discovery", "agentic web"],
    readingTimeMinutes: 7,
    sections: [
      {
        type: "p",
        content:
          "The web has layers of discovery standards built up over two decades - robots.txt, sitemaps, Open Graph, JSON-LD. Now a new layer is forming for a new kind of visitor: AI agents that don't just read content but take actions. The <strong>MCP Server Card</strong> is how those agents discover what your site can do.",
      },
      {
        type: "h2",
        content: "What Is the Model Context Protocol?",
      },
      {
        type: "p",
        content:
          "The <strong>Model Context Protocol (MCP)</strong> is an open standard developed by Anthropic that defines how AI models connect to external tools, data sources, and services. Think of it as USB-C for AI: a single standard interface that lets any agent connect to any tool without custom integration code for each pair. An AI agent supporting MCP can call search tools, read databases, execute code, post to APIs - anything - as long as the tool exposes an MCP-compliant server.",
      },
      {
        type: "h2",
        content: "What Is an MCP Server Card?",
      },
      {
        type: "p",
        content:
          "Before an agent can use your MCP server, it needs to discover it and understand what it offers. The MCP Server Card is a JSON document published at <code>/.well-known/mcp.json</code> that answers these questions: <em>What is this server? What can it do? How does an agent authenticate? What endpoint should it connect to?</em>",
      },
      {
        type: "p",
        content:
          "Following <a href='https://www.rfc-editor.org/rfc/rfc8615' target='_blank' rel='nofollow noopener noreferrer'>RFC 8615</a>, the <code>.well-known</code> directory is the standard location for machine-readable metadata files. By placing the server card here, any agent that knows the domain can discover MCP capabilities with a single predictable request.",
      },
      {
        type: "h2",
        content: "Structure of an MCP Server Card",
      },
      {
        type: "p",
        content:
          "A minimal but complete server card looks like this:",
      },
      {
        type: "code",
        language: "json",
        content: `{
  "name": "Acme Docs MCP",
  "description": "Access Acme product documentation, search articles, and fetch page content.",
  "version": "1.0.0",
  "endpoint": "https://acme.com/mcp",
  "protocol": "mcp",
  "protocolVersion": "2024-11-05",
  "auth": {
    "type": "oauth2",
    "authorizationUrl": "https://acme.com/oauth/authorize",
    "tokenUrl": "https://acme.com/oauth/token",
    "scopes": ["docs:read"]
  },
  "tools": [
    {
      "name": "search_docs",
      "description": "Search the Acme documentation by keyword",
      "inputSchema": {
        "type": "object",
        "properties": {
          "query": { "type": "string", "description": "Search query" }
        },
        "required": ["query"]
      }
    },
    {
      "name": "get_page",
      "description": "Fetch the full content of a documentation page by URL",
      "inputSchema": {
        "type": "object",
        "properties": {
          "url": { "type": "string", "description": "Page URL" }
        },
        "required": ["url"]
      }
    }
  ]
}`,
      },
      {
        type: "h2",
        content: "Key Fields Explained",
      },
      {
        type: "ul",
        items: [
          "<strong>endpoint</strong> - The URL where the live MCP server accepts connections. Agents send JSON-RPC requests here.",
          "<strong>protocolVersion</strong> - The MCP spec version your server implements. Agents use this to determine compatibility.",
          "<strong>auth</strong> - How the agent should authenticate. Can be <code>none</code>, <code>apikey</code>, or <code>oauth2</code>. For OAuth2, links to your token endpoint.",
          "<strong>tools</strong> - An array of tool definitions with name, description, and JSON Schema input. This is what agents read to know what they can do.",
          "<strong>resources</strong> (optional) - Data sources the agent can read, separate from callable tools.",
        ],
      },
      {
        type: "h2",
        content: "How Agents Use the Server Card",
      },
      {
        type: "p",
        content:
          "The discovery flow is straightforward: an agent that knows about your domain fetches <code>/.well-known/mcp.json</code>, reads the tool definitions, authenticates if required, and connects to the endpoint. From that point it can call any declared tool. No custom plugin code, no manual API key configuration - the entire handshake is automated from the server card.",
      },
      {
        type: "p",
        content:
          "This matters for search and citation too. AI-powered search engines like Perplexity increasingly understand MCP, and a published server card signals that your site is designed for agentic interaction - not just passive reading.",
      },
      {
        type: "h2",
        content: "What Tools Should You Expose?",
      },
      {
        type: "ul",
        items: [
          "<strong>search</strong> - Let agents query your content by keyword or topic",
          "<strong>get_page / fetch_content</strong> - Return the full text of a specific page",
          "<strong>list_products / list_articles</strong> - Let agents enumerate your catalogue or content inventory",
          "<strong>get_pricing / get_availability</strong> - Structured data tools for e-commerce use cases",
          "<strong>create_ticket / submit_form</strong> - Action tools for service-desk or lead-gen workflows",
        ],
      },
      {
        type: "callout",
        content:
          "<strong>Start simple:</strong> Even a server card with a single <code>search</code> tool and no authentication makes your site meaningfully more useful to AI agents than a site with no card at all. You can expand the tool list over time as demand develops.",
      },
      {
        type: "h2",
        content: "Announcing Your MCP Server via Link Header",
      },
      {
        type: "p",
        content:
          "Publishing the file at <code>/.well-known/mcp.json</code> is the primary discovery method, but you can also advertise it via an HTTP Link header for agents that check headers before probing <code>.well-known</code>:",
      },
      {
        type: "code",
        language: "http",
        content: `Link: </.well-known/mcp.json>; rel="mcp-server-card"`,
      },
      {
        type: "p",
        content:
          "Adding this header to your site's responses means any agent that inspects the HTTP headers - even before navigating to any page - can discover that an MCP server exists.",
      },
    ],
  },
  {
    slug: "api-oauth-agent-discovery",
    seoTitle: "API, OAuth and OIDC Discovery for AI Agents",
    title: "API, OAuth, and OIDC Discovery for AI Agents: A Practical Guide",
    description:
      "How AI agents discover your API capabilities and authentication requirements - covering OpenAPI specs, ai-plugin.json, OAuth authorization server metadata (RFC 8414), and OIDC discovery.",
    publishedAt: "2026-05-14",
    author: "Soorya",
    category: "Technical",
    tags: ["OpenAPI", "OAuth", "OIDC", "ai-plugin.json", "API discovery", "RFC 8414", "AI agents", "authentication"],
    readingTimeMinutes: 8,
    sections: [
      {
        type: "p",
        content:
          "Modern AI agents do more than read web pages - they authenticate with services, call APIs, and take actions on behalf of users. For this to work reliably at scale, agents need to <em>discover</em> what your API can do and how to authenticate with it, without requiring a human to configure each connection manually. This guide covers the four standards that make that automatic discovery possible.",
      },
      {
        type: "h2",
        content: "OpenAPI: Your API's Machine-Readable Contract",
      },
      {
        type: "p",
        content:
          "The <strong>OpenAPI Specification</strong> (formerly Swagger) is a JSON or YAML document that fully describes a REST API - its endpoints, request parameters, response shapes, and authentication methods. When published at a predictable URL like <code>/openapi.json</code> and declared via a Link header (<code>rel=\"service-desc\"</code>), it becomes the primary way AI agents learn what your API can do.",
      },
      {
        type: "p",
        content:
          "A minimal OpenAPI document that an agent can act on looks like this:",
      },
      {
        type: "code",
        language: "json",
        content: `{
  "openapi": "3.1.0",
  "info": {
    "title": "Acme Search API",
    "version": "1.0.0",
    "description": "Search Acme's product catalogue and documentation."
  },
  "servers": [{ "url": "https://api.acme.com/v1" }],
  "paths": {
    "/search": {
      "get": {
        "operationId": "searchCatalogue",
        "summary": "Search the product catalogue",
        "parameters": [
          {
            "name": "q",
            "in": "query",
            "required": true,
            "schema": { "type": "string" },
            "description": "Search query"
          }
        ],
        "responses": {
          "200": {
            "description": "Search results",
            "content": {
              "application/json": {
                "schema": { "$ref": "#/components/schemas/SearchResults" }
              }
            }
          }
        }
      }
    }
  }
}`,
      },
      {
        type: "p",
        content:
          "The <code>operationId</code> field is particularly important for agents - it is used as the function name when the LLM decides which API call to make. Keep it descriptive and unique.",
      },
      {
        type: "h2",
        content: "ai-plugin.json - The ChatGPT Plugin Format",
      },
      {
        type: "p",
        content:
          "OpenAI's ChatGPT plugin specification introduced <code>/.well-known/ai-plugin.json</code> as a higher-level wrapper around an OpenAPI spec. While ChatGPT plugins as a product have evolved, the manifest format has been adopted broadly and is now used as a general AI agent discovery file:",
      },
      {
        type: "code",
        language: "json",
        content: `{
  "schema_version": "v1",
  "name_for_human": "Acme Search",
  "name_for_model": "acme_search",
  "description_for_human": "Search Acme products and documentation.",
  "description_for_model": "Use this to search Acme's product catalogue and knowledge base. Useful when the user asks about Acme products, pricing, or support topics.",
  "auth": { "type": "none" },
  "api": {
    "type": "openapi",
    "url": "https://acme.com/openapi.json"
  },
  "logo_url": "https://acme.com/logo.png",
  "contact_email": "api@acme.com",
  "legal_info_url": "https://acme.com/terms"
}`,
      },
      {
        type: "p",
        content:
          "The <code>description_for_model</code> field is critical - it tells the AI agent <em>when</em> to use your API and what kinds of queries it is suited for. A well-written description dramatically increases the chances of an agent choosing your tool over alternatives.",
      },
      {
        type: "h2",
        content: "OAuth Authorization Server Metadata - RFC 8414",
      },
      {
        type: "p",
        content:
          "When your API requires OAuth authentication, agents need to know where to get tokens. <a href='https://www.rfc-editor.org/rfc/rfc8414' target='_blank' rel='nofollow noopener noreferrer'>RFC 8414</a> defines a JSON metadata document that authorization servers publish at <code>/.well-known/oauth-authorization-server</code>. An agent fetches this and immediately has everything it needs to complete an OAuth flow:",
      },
      {
        type: "code",
        language: "json",
        content: `{
  "issuer": "https://auth.acme.com",
  "authorization_endpoint": "https://auth.acme.com/oauth/authorize",
  "token_endpoint": "https://auth.acme.com/oauth/token",
  "jwks_uri": "https://auth.acme.com/.well-known/jwks.json",
  "scopes_supported": ["read", "write", "admin"],
  "response_types_supported": ["code"],
  "grant_types_supported": ["authorization_code", "client_credentials"],
  "code_challenge_methods_supported": ["S256"]
}`,
      },
      {
        type: "p",
        content:
          "Without this metadata document, agents must be hard-coded with your token endpoint URL - a fragile approach that breaks when you change providers or URLs. With it, the entire auth configuration is self-describing and discoverable.",
      },
      {
        type: "h2",
        content: "OIDC Discovery - OpenID Connect Provider Metadata",
      },
      {
        type: "p",
        content:
          "OpenID Connect (OIDC) extends OAuth 2.0 with an identity layer. For services that use OIDC for user authentication, the provider publishes a discovery document at <code>/.well-known/openid-configuration</code>. This is a superset of the OAuth AS metadata and adds OIDC-specific fields:",
      },
      {
        type: "code",
        language: "json",
        content: `{
  "issuer": "https://auth.acme.com",
  "authorization_endpoint": "https://auth.acme.com/oauth/authorize",
  "token_endpoint": "https://auth.acme.com/oauth/token",
  "userinfo_endpoint": "https://auth.acme.com/userinfo",
  "jwks_uri": "https://auth.acme.com/.well-known/jwks.json",
  "id_token_signing_alg_values_supported": ["RS256"],
  "subject_types_supported": ["public"],
  "claims_supported": ["sub", "email", "name", "picture"]
}`,
      },
      {
        type: "p",
        content:
          "Any standards-compliant OIDC library or AI agent can auto-configure an authentication flow from this document. If you are using a hosted identity provider (Auth0, Okta, Supabase Auth, Clerk), this document is almost certainly already published - check your provider's documentation for the URL.",
      },
      {
        type: "h2",
        content: "OAuth Protected Resource Metadata - RFC 9728",
      },
      {
        type: "p",
        content:
          "The newest piece of the puzzle is <a href='https://www.rfc-editor.org/rfc/rfc9728' target='_blank' rel='nofollow noopener noreferrer'>RFC 9728</a>, which defines metadata published by the <em>resource server</em> (your API) rather than the authorization server. At <code>/.well-known/oauth-protected-resource</code>, your API declares which authorization server an agent should use to obtain a token:",
      },
      {
        type: "code",
        language: "json",
        content: `{
  "resource": "https://api.acme.com",
  "authorization_servers": ["https://auth.acme.com"],
  "scopes_supported": ["read", "write"],
  "bearer_methods_supported": ["header"]
}`,
      },
      {
        type: "p",
        content:
          "This solves a bootstrapping problem: an agent might know about your API endpoint but not know which authorization server issues tokens for it. The protected resource metadata provides that link, completing the chain from API discovery to authenticated access.",
      },
      {
        type: "h2",
        content: "The Full Agentic Discovery Chain",
      },
      {
        type: "p",
        content:
          "These standards fit together into a predictable flow that a well-configured agent can execute automatically, without human intervention:",
      },
      {
        type: "ol",
        items: [
          "Agent makes a <code>HEAD</code> request to your domain - reads the <code>Link</code> header",
          "Discovers <code>/openapi.json</code> via <code>rel=\"service-desc\"</code> - reads the API schema",
          "Sees auth requirement in the OpenAPI <code>securitySchemes</code>",
          "Fetches <code>/.well-known/oauth-protected-resource</code> to find the auth server",
          "Fetches <code>/.well-known/oauth-authorization-server</code> (or <code>openid-configuration</code>) to get token endpoints",
          "Completes the OAuth flow - obtains a scoped access token",
          "Calls your API with the token - takes action on behalf of the user",
        ],
      },
      {
        type: "callout",
        content:
          "<strong>Where to start:</strong> If you have a public read-only API, the highest-value first step is publishing <code>/openapi.json</code> and adding a <code>Link: &lt;/openapi.json&gt;; rel=\"service-desc\"</code> header to your responses. That alone makes your API discoverable to the majority of AI agents today - no auth complexity required.",
      },
    ],
  },
]

// Enterprise AI search content (Dec 2026). CLUSTER_C also holds the rewritten /blog/what-is-llms-txt.
export const BLOG_POSTS: BlogPost[] = [...CLUSTER_A, ...CLUSTER_B, ...CLUSTER_C, ...CLUSTER_D, ...CLUSTER_E, ...LEGACY_POSTS]

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug)
}

export function getRelatedPosts(slug: string, count = 3): BlogPost[] {
  const curated = (getBlogPost(slug)?.related ?? [])
    .map((s) => getBlogPost(s))
    .filter((p): p is BlogPost => Boolean(p))
  const rest = BLOG_POSTS.filter((post) => post.slug !== slug && !curated.includes(post))
  return [...curated, ...rest].slice(0, count)
}

export function getPostsBySlug(slugs: string[]): BlogPost[] {
  return slugs.map((s) => getBlogPost(s)).filter((p): p is BlogPost => Boolean(p))
}
