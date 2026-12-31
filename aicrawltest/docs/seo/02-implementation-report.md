# SEO content optimisation - implementation report

Branch: `seo-optimization`. Companion to [01-audit.md](01-audit.md) (audit, URL inventory, overlap analysis, keyword-to-URL mapping).

## 1. Homepage optimisation summary

The design is unchanged; only text, links and schema changed.

| Element | Before | After |
|---|---|---|
| `<title>` | AI Visibility Assessment & AEO Compatibility Test \| AI Crawl Test by Supercode (78) | AI Visibility Assessment for Enterprise Websites \| AI Crawl Test (64) |
| H1 | "Ai visibility assessment for enterprise websites" | "AI visibility assessment for enterprise websites" (capitalisation fix) |
| Form line | "more than 25 AEO visibility best practices" | "20+ AI search readiness checks" (the scanner runs 23) |
| Disclaimer | "This assessment is powered by AI, smart models can sometimes get things wrong" | Says it is a technical readiness check and that a high score does not guarantee mentions or citations (the scanner uses no AI model) |
| "What we check" H2 | What we check | What the AI visibility assessment checks; card copy made accurate, with inline links to /ai-crawler-checker and /ai-website-audit |
| Trend H2 | The trend is shifting big time | How AI search is changing buyer research |
| FAQ | 8 answers, several overclaiming ("find, read and cite", "the way an AI crawler would", "name and email") | 9 answers, accurate; new "Does AI Crawl Test track brand mentions?" boundary answer; contextual links to all 6 commercial pages and 4 articles |
| Schema | Global graph only | + `WebPage` node for `/` |

## 2. Commercial landing pages

Each page has its content statically in its own `app/<path>/page.tsx` and renders through `components/LandingPage.tsx`, which composes only existing pieces: `PageShell`, `PageHero`, the blog body renderer, the "More articles" grid (titled "Further reading") and `CtaCard`.

| URL | Primary keyword | Assessment CTAs |
|---|---|---|
| `/ai-visibility-checker` | AI visibility checker | inline `/#assess` + CtaCard |
| `/ai-search-readiness` | AI search readiness | inline + CtaCard |
| `/aeo-checker` | AEO checker | inline + CtaCard |
| `/ai-website-audit` | AI website audit tool | inline + CtaCard |
| `/geo-checker` | GEO checker | inline + CtaCard; explicit "can / cannot measure" section |
| `/ai-crawler-checker` | AI crawler checker | inline + CtaCard; links to official crawler docs |

URLs have no trailing slash, matching the site's existing convention (the brief listed `/ai-visibility-checker/`). Mixing formats would create duplicate URLs.

## 3. Educational articles

11 new posts and 1 rewrite. They live in `lib/blog-posts/cluster-{a,b,c}.ts` and render through the unchanged blog template.

| # | URL | Intent owned | Notes |
|---|---|---|---|
| 1 | `/blog/what-is-ai-search-visibility` | definition | separates visibility from readiness |
| 2 | `/blog/ai-search-b2b-buyer-research` | B2B funnel impact | links McKinsey/Bain without quoting unverified figures |
| 3 | `/blog/ai-search-vs-traditional-seo` | AI SEO vs SEO, GEO vs SEO | |
| 4 | `/blog/measure-brand-visibility-ai-search` | measurement method | states plainly that AI Crawl Test does not do this |
| 5 | `/blog/geo-vs-aeo-vs-ai-seo` | terminology comparison | cites Aggarwal et al. 2023 |
| 6 | `/blog/generative-engine-optimization-guide` | GEO programme | |
| 7 | `/blog/optimize-for-chatgpt-gemini-perplexity` | per-platform retrieval | distinct from the existing `/blog/optimize-for-ai-search` (content tactics); cross-linked |
| 8 | `/blog/get-cited-in-ai-answers` | citations | |
| 9 | `/blog/check-if-chatgpt-can-crawl-your-website` | diagnostic steps | |
| 10 | `/blog/gptbot-claudebot-perplexitybot` | who the bots are | |
| 11 | `/blog/what-is-llms-txt` | **rewritten in place** (same URL, `updatedAt` 2026-12-14) | the old post overclaimed and credited fast.ai; avoids a duplicate article |
| 12 | `/blog/technical-seo-ai-search-accessibility` | technical factors | |

Related corrections to existing posts: in `/blog/robots-txt-ai-crawlers` I updated the bot list and fixed the recommended config, which wrongly implied that named groups inherit the `*` group's `Disallow` rules. In `/blog/optimize-for-ai-search` and `/blog/ai-crawlability-guide-2025` I removed the deprecated `anthropic-ai` token and added the search agents.

New articles are attributed to **"Supercode"** (an `Organization` author). I did not attribute them to a named person. Assign a real named expert before publishing if you want stronger E-E-A-T signals.

## 4. Metadata inventory (rendered, from validation crawl)

| URL | Title (rendered) | Chars | Description chars | Canonical | Robots | Schema (page-level) |
|---|---|---|---|---|---|---|
| `/` | AI Visibility Assessment for Enterprise Websites | AI Crawl Test | 64 | 165 | `-` | index, follow | WebPage, FAQPage |
| `/ai-visibility-checker` | Free AI Visibility Checker for Websites | AI Crawl Test | 55 | 162 | `/ai-visibility-checker` | index, follow | WebPage |
| `/ai-search-readiness` | AI Search Readiness Assessment for Enterprises | AI Crawl Test | 62 | 161 | `/ai-search-readiness` | index, follow | WebPage |
| `/aeo-checker` | AEO Checker - Free Answer Engine Readiness Test | AI Crawl Test | 63 | 164 | `/aeo-checker` | index, follow | WebPage |
| `/ai-website-audit` | AI Website Audit Tool - Free AI SEO Audit | AI Crawl Test | 57 | 159 | `/ai-website-audit` | index, follow | WebPage |
| `/geo-checker` | GEO Checker - Free GEO Readiness Audit | AI Crawl Test | 54 | 148 | `/geo-checker` | index, follow | WebPage |
| `/ai-crawler-checker` | AI Crawler Checker for GPTBot, ClaudeBot & More | AI Crawl Test | 63 | 161 | `/ai-crawler-checker` | index, follow | WebPage |
| `/blog` | AI Search, GEO, AEO and AI Crawler Guides | AI Crawl Test | 57 | 156 | `/blog` | index, follow | - |
| `/whats-new` | What's New in AEO - Answer Engine Optimization Updates | AI Crawl Test | 70 | 173 | `/whats-new` | index, follow | - |
| `/faq` | FAQ: AI Crawlability, AI Crawlers and Readiness | AI Crawl Test | 63 | 155 | `/faq` | index, follow | FAQPage |
| `/about` | About AI Crawl Test by Supercode | AI Crawl Test | 48 | 162 | `/about` | index, follow | AboutPage |
| `/changelog` | Changelog - New Checks and Updates | AI Crawl Test | 50 | 100 | `/changelog` | index, follow | - |
| `/contact` | Contact | AI Crawl Test | 23 | 109 | `/contact` | index, follow | - |
| `/privacy` | Privacy Policy | AI Crawl Test | 30 | 106 | `/privacy` | index, follow | - |
| `/blog/what-is-ai-search-visibility` | What Is AI Search Visibility? An Enterprise Guide | AI Crawl Test | 65 | 214 | `/blog/what-is-ai-search-visibility` | index, follow | BlogPosting |
| `/blog/ai-search-b2b-buyer-research` | How AI Search Is Changing B2B Buyer Research | AI Crawl Test | 60 | 181 | `/blog/ai-search-b2b-buyer-research` | index, follow | BlogPosting |
| `/blog/ai-search-vs-traditional-seo` | AI Search vs Traditional SEO for Enterprise Teams | AI Crawl Test | 65 | 182 | `/blog/ai-search-vs-traditional-seo` | index, follow | BlogPosting |
| `/blog/measure-brand-visibility-ai-search` | How to Measure Brand Visibility in AI Search | AI Crawl Test | 60 | 187 | `/blog/measure-brand-visibility-ai-search` | index, follow | BlogPosting |
| `/blog/geo-vs-aeo-vs-ai-seo` | GEO vs AEO vs AI SEO: Understanding the Differences | AI Crawl Test | 67 | 187 | `/blog/geo-vs-aeo-vs-ai-seo` | index, follow | BlogPosting |
| `/blog/generative-engine-optimization-guide` | Generative Engine Optimization: Enterprise Guide | AI Crawl Test | 64 | 192 | `/blog/generative-engine-optimization-guide` | index, follow | BlogPosting |
| `/blog/optimize-for-chatgpt-gemini-perplexity` | Optimise Your Site for ChatGPT, Gemini & Perplexity | AI Crawl Test | 67 | 199 | `/blog/optimize-for-chatgpt-gemini-perplexity` | index, follow | BlogPosting |
| `/blog/get-cited-in-ai-answers` | How to Get Cited by ChatGPT and Other AI Answers | AI Crawl Test | 64 | 196 | `/blog/get-cited-in-ai-answers` | index, follow | BlogPosting |
| `/blog/check-if-chatgpt-can-crawl-your-website` | How to Check if ChatGPT Can Crawl Your Website | AI Crawl Test | 62 | 192 | `/blog/check-if-chatgpt-can-crawl-your-website` | index, follow | BlogPosting |
| `/blog/gptbot-claudebot-perplexitybot` | GPTBot, ClaudeBot and PerplexityBot Explained | AI Crawl Test | 61 | 166 | `/blog/gptbot-claudebot-perplexitybot` | index, follow | BlogPosting |
| `/blog/what-is-llms-txt` | llms.txt Explained: Does Your Website Need One? | AI Crawl Test | 63 | 177 | `/blog/what-is-llms-txt` | index, follow | BlogPosting |
| `/blog/technical-seo-ai-search-accessibility` | Technical SEO Factors for AI Search Accessibility | AI Crawl Test | 65 | 219 | `/blog/technical-seo-ai-search-accessibility` | index, follow | BlogPosting |
| `/blog/optimize-for-ai-search` | How to Optimize Your Website for AI Search Engines | AI Crawl Test | 66 | 189 | `/blog/optimize-for-ai-search` | index, follow | BlogPosting |
| `/blog/robots-txt-ai-crawlers` | robots.txt for AI Crawlers: A Complete Guide | AI Crawl Test | 60 | 196 | `/blog/robots-txt-ai-crawlers` | index, follow | BlogPosting |
| `/blog/json-ld-structured-data` | JSON-LD Structured Data for AI Search | AI Crawl Test | 53 | 160 | `/blog/json-ld-structured-data` | index, follow | BlogPosting |
| `/blog/ai-crawlability-guide-2025` | The Complete Guide to AI Crawlability in 2025 | AI Crawl Test | 61 | 200 | `/blog/ai-crawlability-guide-2025` | index, follow | BlogPosting |
| `/blog/per-page-markdown-files` | Per-Page Markdown Files for AI Crawlability | AI Crawl Test | 59 | 192 | `/blog/per-page-markdown-files` | index, follow | BlogPosting |
| `/blog/link-headers-agent-discovery` | Link Headers for AI Agent Discovery (RFC 8288) | AI Crawl Test | 62 | 149 | `/blog/link-headers-agent-discovery` | index, follow | BlogPosting |
| `/blog/mcp-server-card` | MCP Server Cards for AI Agent Discovery | AI Crawl Test | 55 | 167 | `/blog/mcp-server-card` | index, follow | BlogPosting |
| `/blog/api-oauth-agent-discovery` | API, OAuth and OIDC Discovery for AI Agents | AI Crawl Test | 59 | 186 | `/blog/api-oauth-agent-discovery` | index, follow | BlogPosting |
| `/results` | AI Visibility Report | AI Crawl Test | 36 | 54 | `/results` | noindex, follow | - |

Titles are all ≤ 70 characters including the " | AI Crawl Test" suffix. Blog descriptions above 160 characters double as the visible intro under the H1, so search results will truncate them; that is acceptable.

Other metadata fixes:
- Blog posts now include `og:image`, `twitter:image`, `article:modified_time`.
- `/changelog` has its own `openGraph`; it previously inherited the homepage's og:url.
- `/results` is `noindex, follow` (shared per-site report views).
- Brand standardised to "AI Crawl Test" (siteName, OG, contact, privacy, about).

## 5. Internal linking map

- **Homepage →** all 6 commercial pages (feature cards + FAQ), plus 4 articles (FAQ).
- **Commercial pages →** 2-4 articles each in body copy, 3 curated articles under "Further reading", and the assessment (`/#assess`).
- **Articles →** 1-3 commercial pages each, 1-3 sibling articles in body copy, and 3 curated related posts (`related` field; previously "first 3 posts").
- **FAQ, About →** /ai-crawler-checker, /ai-website-audit, /ai-search-readiness.
- Header and footer navigation are unchanged.
- Inline links in article/landing bodies now use the site's existing link colour (`#1A2CF0`) via `.content-links`; before, they were the same colour as body text.

Inbound internal link counts per URL are in column `in=` of the validation output (minimum 1 for every indexable URL).

## 6. Schema implementation

| Type | Where | Notes |
|---|---|---|
| `WebSite` | site-wide (`#website`) | brand name fixed; `alternateName` cut from 14 keyword variants to 2 real names; removed the `SearchAction` (the homepage does not handle `?url=`) |
| `WebApplication` (a `SoftwareApplication` subtype) | site-wide (`#app`) | accurate `featureList` ("20+" not "25+"), `isAccessibleForFree`, `provider` → Supercode |
| `Organization` | site-wide (`#organization`) | now Supercode (legal name, logo, locality) - the real publisher |
| `Person` | site-wide (`#author`) | Soorya; `worksFor` Supercode |
| `WebPage` | homepage + 6 landing pages | `isPartOf`, `about`, `publisher` by `@id` |
| `BlogPosting` | 20 posts | + `image`, `dateModified`, `publisher` by `@id`; Organization author for Supercode-authored posts |
| `FAQPage` | homepage, /faq | kept: the Q&A is visible. Google limits FAQ rich results to well-known government and health sites, so no rich result is expected |
| `AboutPage` | /about | + `isPartOf`, `about` |
| `BreadcrumbList` | **not implemented** | the site has no visible breadcrumbs, and the brief forbids markup for content that isn't visible; adding a breadcrumb UI would be a design change |

Every JSON-LD block on every crawled URL parses as valid JSON (validation crawl). **Run the [Rich Results Test](https://search.google.com/test/rich-results) and [Schema Markup Validator](https://validator.schema.org/) on the deployed preview.** They need a public URL, so I could not run them locally.

## 7. Validation report

Run against a production build (`next build && next start`):

- `next build`: 48 routes, all content pages static/SSG. `tsc --noEmit` clean.
- 34 sitemap URLs + `/results`: all HTTP 200.
- Duplicate titles: none. Duplicate descriptions: none.
- Canonicals: each matches its own URL; og:url matches the canonical.
- Accidental `noindex`: none (only `/results`, intentionally).
- Each page has exactly one H1; no `<img>` without `alt`.
- Broken internal links: none. Orphan pages: none.
- Sitemap: now includes the 6 landing pages, `/whats-new` and `/changelog`; lastModified uses real content dates.
- Scanner (`/api/check-site`) unchanged: still returns 23 checks. Form, gate and scoring code are untouched.
- `/llms.txt`, `/index.md`, `/robots.txt` and the new `/blog/*.md` twins are served (200).
- ESLint: 2 findings, both in untouched files (`components/LoadingPromo.tsx`, `components/ui/input.tsx`).

**Not verified automatically:** a pixel-level visual comparison. Existing pages changed only in text and link colour; new pages reuse existing components. Review visually before merging.

## 8. Items for the team to decide

1. **llms.txt check weight.** The scanner gives llms.txt a weight of 20, the highest of any check, yet Google states that Search doesn't use it. The new content calls it optional. The scoring code is out of scope for this project, so I didn't change it, but the weight and the content now point in different directions.
2. **"We have added 15 new checks"** in the announcement bar: verify this claim. I left the copy unchanged.
3. **Footer links to commercial pages** would strengthen internal linking, but would change navigation, so they're not included.
4. **Named authors** for the new articles (see §3).
5. **Keyword volume validation** in Keyword Planner, Ahrefs or Semrush before expanding further.
6. The scanner's user agent still points to `aicrawltest.vercel.app`, not the production domain.

## 9. Files

**Created**
- `app/{ai-visibility-checker,ai-search-readiness,aeo-checker,ai-website-audit,geo-checker,ai-crawler-checker}/page.tsx`
- `app/results/layout.tsx` (noindex)
- `components/LandingPage.tsx`, `components/ContentSections.tsx` (extracted, unchanged markup)
- `lib/blog-posts/cluster-a.ts`, `cluster-b.ts`, `cluster-c.ts`
- `public/blog/*.md` - 11 new Markdown twins
- `docs/seo/01-audit.md`, `docs/seo/02-implementation-report.md`

**Modified**
- `app/layout.tsx` - metadata, site-wide schema
- `app/page.tsx` - H1 fix, copy, feature links, WebPage schema
- `components/VisibilityFaq.tsx` - answers, links
- `components/HomeSections.tsx` - one H2
- `app/blog/[slug]/page.tsx` - shared renderer, og:image, schema, curated related posts
- `app/blog/page.tsx`, `app/faq/page.tsx`, `app/about/page.tsx`, `app/changelog/page.tsx`, `app/contact/page.tsx`, `app/privacy/page.tsx` - metadata/copy
- `app/sitemap.ts`, `app/globals.css` (`.content-links` colour)
- `lib/blog.ts` - type fields (`updatedAt`, `seoTitle`, `related`), merged clusters, corrected legacy posts, removed old llms.txt post object
- `public/llms.txt`, `public/index.md`, `public/robots.txt` (+ OAI-SearchBot, Claude-SearchBot, Claude-User)
- `public/blog/{what-is-llms-txt,robots-txt-ai-crawlers,optimize-for-ai-search,ai-crawlability-guide-2025}.md` - regenerated to match
