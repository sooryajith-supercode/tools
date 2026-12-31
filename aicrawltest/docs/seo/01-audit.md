# Phase 1 - SEO audit: aicrawltest.com

Branch: `seo-optimization` (from `origin/main` @ 1c7f29f). Audit date: 2026-12-14.

## 1. Framework and routing

- Next.js 16.2 App Router (Turbopack), React, Tailwind v4. All content pages are statically generated.
- `app/layout.tsx` holds the root metadata (homepage title, description, OG) and the site-wide JSON-LD `@graph`.
- `app/page.tsx` (homepage) is a **client component** (`"use client"`), so it cannot export `metadata`; the homepage uses the root layout's metadata.
- `app/blog/[slug]/page.tsx` uses `generateStaticParams` over `BLOG_POSTS` and awaits `params` (Promise).
- API routes under `/api/*` (the scanner) are disallowed in robots.txt.

## 2. Page templates

| Template | Used by | Pieces |
|---|---|---|
| Homepage | `/` | `SiteHeader`, hero + assessment form, `HomeSections` (research prompts, extract slider, "What we check", trend cards, `VisibilityFaq`, `SupercodeSection`), `SiteFooter` |
| Content page | `/about`, `/faq`, `/contact`, `/privacy`, `/whats-new`, `/changelog` | `PageShell` + `PageHero` (eyebrow, H1, intro) + `container [&>*]:max-w-3xl` body + optional `CtaCard` |
| Blog article | `/blog/[slug]` | `PageShell`, meta row, H1, description, `ContentSection[]` renderer (h2/h3/p/ul/ol/callout/code), tags, "More articles" grid, `CtaCard` |
| Blog index | `/blog` | `PageShell`, `PageHero`, card grid, `CtaCard` |

**The closest template for the new commercial pages** is the content-page shell (`PageShell` + `PageHero` + the article body renderer + the "More articles" grid + `CtaCard`). All of these already exist, so no new visual component is needed.

## 3. Blog and content architecture

- All posts are static TypeScript data in `lib/blog.ts` (`BLOG_POSTS: BlogPost[]`), rendered at build time. There is no CMS.
- 9 posts. Markdown twins exist in `public/blog/*.md` for 8 of them (`per-page-markdown-files` has none).
- `getRelatedPosts()` returns the first N other posts, regardless of topic, so related links are not contextual.

## 4. Existing indexable URL inventory

| URL | Type | In sitemap | Title (rendered) | Notes |
|---|---|---|---|---|
| `/` | Home | yes | AI Visibility Assessment & AEO Compatibility Test \| AI Crawl Test by Supercode (78 chars) | Title too long; H1 reads "Ai visibility…" |
| `/about` | Content | yes | About - Free AI Crawlability Checker & Crawl Test Tool \| AI Crawl Test | Brand shown as "AI Crawlability Test"; says "20+ checks" |
| `/faq` | Content | yes | FAQ - Crawlability Checker & Crawl Test Questions Answered \| AI Crawl Test | Heavy "crawlability checker" repetition; outdated bot advice |
| `/contact` | Content | yes | Contact \| AI Crawl Test | |
| `/privacy` | Legal | yes | Privacy Policy \| AI Crawl Test | |
| `/whats-new` | Content | **no** | What's New in AEO - Answer Engine Optimization Updates \| AI Crawl Test | Missing from sitemap |
| `/changelog` | Content | **no** | Changelog - AI Crawlability Test \| AI Crawl Test | Missing from sitemap; no `openGraph`, so it inherits the **homepage's** og:title/og:url |
| `/blog` | Index | yes | Blog - Crawlability Checker, Crawl Test & AI SEO Guides \| AI Crawl Test | |
| `/blog/what-is-llms-txt` | Post | yes | What is llms.txt and Why Every Website Needs One | Overclaims (see §11) |
| `/blog/optimize-for-ai-search` | Post | yes | How to Optimize Your Website for AI Search Engines | |
| `/blog/robots-txt-ai-crawlers` | Post | yes | robots.txt for AI Crawlers: A Complete 2025 Guide | Bot list pre-dates OAI-SearchBot / Claude-SearchBot |
| `/blog/json-ld-structured-data` | Post | yes | JSON-LD and Structured Data: Making Your Content AI-Readable | |
| `/blog/ai-crawlability-guide-2025` | Post | yes | The Complete Guide to AI Crawlability in 2025 | |
| `/blog/per-page-markdown-files` | Post | yes | Per-Page Markdown Files: The Easiest Win for AI Crawlability | |
| `/blog/link-headers-agent-discovery` | Post | yes | Link Response Headers for Agent Discovery - RFC 8288 Explained | |
| `/blog/mcp-server-card` | Post | yes | MCP Server Cards: How AI Agents Discover Your Site's Tools | |
| `/blog/api-oauth-agent-discovery` | Post | yes | API, OAuth, and OIDC Discovery for AI Agents: A Practical Guide | |
| `/results?url=…` | App (client) | no | Inherits homepage title, description **and canonical `/`** | Shareable report view; should be `noindex` |

Non-HTML resources: `/llms.txt`, `/index.md`, `/blog/*.md` (8), `/robots.txt`, `/sitemap.xml`, `/openapi.json`, `/.well-known/mcp.json`, `/api/feed`.

## 5. SEO metadata implementation

- Root `metadata` provides the title template `%s | AI Crawl Test`, the homepage description, the canonical `/`, OG, Twitter and robots settings.
- Every content page sets its own title, description and canonical.
- **Blog posts set `openGraph` without `images`.** Because a page-level `openGraph` replaces the inherited one, posts ship with no `og:image` (`lib/og.ts` documents this pitfall).
- `/changelog` and `/results` set no `openGraph`, so they inherit the homepage's `og:url`/`og:title`.
- Brand naming is inconsistent: "AI Crawl Test" (title template, header), "AI Crawlability Test" (siteName, Organization, publisher, About H1).
- `keywords` meta is used everywhere. Google ignores it. It is harmless, so I'm leaving it.

## 6. Existing schema markup

- Root `@graph`: `WebSite` (with SearchAction pointing at `/?url=` - the homepage does not read `?url=`, so this action is not a real site search), `WebApplication`, `Organization` (named "AI Crawlability Test", no link to Supercode), `Person` (Soorya).
- `WebApplication.alternateName` lists 14 keyword variants: schema keyword stuffing.
- `featureList` claims "25+ checks". **The live scanner returns 23 checks.**
- Homepage `FAQPage` (from `VisibilityFaq`), `/faq` `FAQPage`, `/about` `AboutPage`, blog `BlogPosting` (no image, no `dateModified`, publisher has no logo).
- No `BreadcrumbList` anywhere. The site has no visible breadcrumbs.
- FAQ rich results: since Aug 2023 Google shows them only for well-known government/health sites, so `FAQPage` here is valid markup but will not produce rich results.

## 7. Sitemap

`app/sitemap.ts`: home, blog, about, faq, contact, privacy and the posts. **It is missing `/whats-new` and `/changelog`.** `lastModified: new Date()` on static pages changes on every build, which weakens the signal.

## 8. robots.txt

`public/robots.txt` allows everything except `/api/`, with explicit groups for GPTBot, ChatGPT-User, ClaudeBot, anthropic-ai (deprecated token), PerplexityBot, Googlebot and Bingbot. It is missing OAI-SearchBot and Claude-SearchBot (the agents that matter for ChatGPT search and Claude search visibility). This is a content/config file, so I'll update it.

## 9. Internal linking

- Header: What's new, Knowledge (/blog), About Supercode (external). Footer: What's new, Blog, Changelog, About, Contact, FAQ, Privacy.
- Homepage body links only to `/blog` and three external research articles. There are **no contextual links** from the homepage to deeper content.
- Blog posts link back to `/` with brand anchors only. There are no post-to-post contextual links, and "More articles" is not topical.
- Inline links inside article bodies inherit the body text colour (Tailwind preflight), so they are invisible to readers.

## 10. Homepage content

- H1 "Ai visibility assessment for enterprise websites" - capitalisation error. The positioning is right.
- Form copy "Test a website for more than 25 AEO visibility best practices" - inaccurate count (23).
- "What we check" cards: accurate and concise.
- `VisibilityFaq`: good questions, but several answers overclaim: "can find, read and **cite**" your site; "fetches your site **the way an AI crawler would**" (the scanner uses its own user agent, `AI-Crawlability-Bot/1.0`, and infers firewall blocking from that); "enter your **name** and email" (the gate asks only for email); "a single blocked bot… can **remove you** from AI answers".
- The Supercode section gives clear attribution.

## 11. FAQ and knowledge pages - accuracy issues

- `/faq`: "Never block them unless you have a legal reason to" is one-sided; it recommends `anthropic-ai` (deprecated); it says "click 'Check site'" but the button reads "Get a free assessment"; it says structured data makes content "more likely to appear in AI-generated answers" (Google: no special schema is required).
- `/blog/what-is-llms-txt`: it says the spec was introduced by "fast.ai" (it was proposed by Jeremy Howard / Answer.AI, Sept 2024) and claims that llms.txt "helps AI-powered search surfaces cite your content". Google states that Search does not use llms.txt and that it "will neither harm nor help" visibility.

## 12. Overlap with the proposed new content

| Proposed | Existing overlap | Decision |
|---|---|---|
| Article 11 "llms.txt Explained…" | `/blog/what-is-llms-txt` (same intent) | **Do not create a duplicate.** Rewrite the existing post at its existing URL with the new title and balanced content. |
| Article 7 "Optimise for ChatGPT, Gemini, Perplexity" | `/blog/optimize-for-ai-search` (generic AEO content tactics) | Keep both. The new article is platform-by-platform (which crawler/index each platform relies on); the old one is about content formatting. Cross-link them. |
| Article 9 "Check whether ChatGPT can crawl" / Article 10 "GPTBot, ClaudeBot, PerplexityBot" / `/ai-crawler-checker` | `/blog/robots-txt-ai-crawlers` (robots.txt syntax) | Split the intents: robots post = configuration syntax; article 10 = who the bots are and what each controls; article 9 = a step-by-step diagnostic; landing page = the tool. |
| Article 12 "Technical SEO factors…" | `/blog/ai-crawlability-guide-2025` (AI files checklist) | Keep both. Article 12 covers rendering, status codes, indexing directives, canonicals and snippet controls; the old guide covers AI-specific files. |
| `/aeo-checker`, `/geo-checker` | Homepage FAQ item "How is AEO different from SEO and GEO?" | Commercial pages go deep; the homepage answer stays short and links out. Article 5 owns the "GEO vs AEO vs AI SEO" comparison intent. |

## 13. Product boundaries (verified in code)

The scanner (`app/api/check-site/route.ts`) runs **23 live checks** on the submitted domain:

- **Discovery:** llms.txt, robots.txt AI directives (whether GPTBot, ClaudeBot, PerplexityBot, anthropic-ai, ChatGPT-User, Googlebot-Extended are named or blocked), XML sitemap, Markdown representation, Link headers.
- **Content:** helpful content hub, knowledge hub/docs, fresh content signals, homepage JSON-LD.
- **Structure:** clean HTML structure, internal linking.
- **Metadata/SEO:** Open Graph, canonical, plus meta title, meta description and JSON-LD across sampled pages.
- **Performance:** server response time / compression.
- **Authority:** Organization/identity signals, expertise (about/author/Person), reputation/trust (HTTPS, privacy, contact).
- **Access:** login wall / crawler reachability with firewall detection (Cloudflare, Akamai, etc.), OAuth/OIDC discovery, public API/feed.

The score is a weighted share of passing checks (warnings count half), graded A ≥ 90, B ≥ 75, C ≥ 60, D ≥ 40, F below that.

**The product does not:** query ChatGPT/Gemini/Perplexity, track prompts, mentions, citations, share of voice, sentiment or competitors' AI visibility; fetch as GPTBot/ClaudeBot (it uses its own user agent); or render JavaScript. All copy must stay inside these limits.

## 14. Keyword-to-URL mapping

| Keyword group | Primary URL |
|---|---|
| AI visibility assessment, AI search readiness (brand-level) | `/` |
| AI visibility checker, free AI visibility checker, AI search visibility test | `/ai-visibility-checker` |
| AI search readiness, AI readiness audit, enterprise AI search optimization | `/ai-search-readiness` |
| AEO checker, AEO audit, AEO tools, answer engine readiness | `/aeo-checker` |
| AI website audit tool, AI SEO audit tool, AI website analysis | `/ai-website-audit` |
| GEO checker, GEO tools, GEO audit | `/geo-checker` |
| AI crawler checker, AI crawlability checker, GPTBot/ClaudeBot/PerplexityBot checker, AI crawler accessibility | `/ai-crawler-checker` |
| What is AI search visibility | `/blog/what-is-ai-search-visibility` |
| AI search B2B buyer research | `/blog/ai-search-b2b-buyer-research` |
| AI SEO vs traditional SEO, GEO vs SEO | `/blog/ai-search-vs-traditional-seo` |
| How to measure brand visibility in AI search, AI search visibility tools | `/blog/measure-brand-visibility-ai-search` |
| GEO vs AEO, what is GEO / AEO | `/blog/geo-vs-aeo-vs-ai-seo` |
| Generative engine optimization guide (enterprise) | `/blog/generative-engine-optimization-guide` |
| Optimise website for ChatGPT / Gemini / Perplexity | `/blog/optimize-for-chatgpt-gemini-perplexity` |
| How to get cited by ChatGPT | `/blog/get-cited-in-ai-answers` |
| How to check if ChatGPT can crawl a website | `/blog/check-if-chatgpt-can-crawl-your-website` |
| GPTBot, ClaudeBot, PerplexityBot | `/blog/gptbot-claudebot-perplexitybot` |
| llms.txt checker, what is llms.txt | `/blog/what-is-llms-txt` (rewritten in place) |
| Technical SEO for AI search, website optimisation for LLMs | `/blog/technical-seo-ai-search-accessibility` |
| AI crawler robots.txt | `/blog/robots-txt-ai-crawlers` (existing) |
| Schema markup for AI search, website structured data audit | `/blog/json-ld-structured-data` (existing) |

URL format: the site uses no trailing slashes (Next.js default), so the new pages follow that (`/ai-visibility-checker`, not `/ai-visibility-checker/`). Mixing formats would create duplicates. No existing URL changes, so no redirects are needed.

Volume caveat: none of these keywords have been validated for search volume. Validate them in Keyword Planner, Ahrefs or Semrush before investing in more content.
