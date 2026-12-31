# llms.txt Explained: What It Does and Whether Your Website Needs It

> What the llms.txt proposal is, how the file is structured, who reads it today, what Google says about it - and a practical way to decide whether your website should publish one.

**Published:** April 1, 2025 | **Updated:** December 14, 2026 | **Reading time:** 7 minutes | **Category:** Technical

llms.txt is often described as “robots.txt for AI”. It isn’t. It doesn’t control access, it isn’t an adopted standard, and its benefit depends heavily on what kind of site you run. This article explains what the file is, who uses it and how to decide whether it is worth your team’s time.

## What llms.txt is

llms.txt is a proposal, published in September 2024 by Jeremy Howard of Answer.AI and documented at [llmstxt.org](https://llmstxt.org/), for a Markdown file at `/llms.txt` that gives language models a concise, curated overview of a website and links to its most useful content. The motivation is practical: models have limited context windows, and full web pages are full of navigation, scripts and layout that make them inefficient to read.

## The format

The proposal defines a small, fixed structure: an H1 with the site or project name (the only required element), a blockquote summary, optional free-text details, and H2 sections containing lists of links with short descriptions. A section titled `Optional` marks links that can be skipped when context is limited.

```markdown
# Acme Analytics

> Acme Analytics is a product analytics platform for B2B SaaS companies.

## Docs

- [Quickstart](https://acme.example/docs/quickstart.md): Install the SDK and send your first event.
- [API reference](https://acme.example/docs/api.md): REST endpoints, authentication and rate limits.

## Optional

- [Changelog](https://acme.example/changelog.md): Release history.
```

The proposal also suggests offering Markdown versions of pages at the same URL with `.md` appended - see [per-page Markdown files](https://aicrawltest.com/blog/per-page-markdown-files).

## What llms.txt is not

- **Not an access control.** It does not allow or block crawlers. That remains the job of robots.txt and your firewall.
- **Not a formal standard.** It is a community proposal, not an IETF or W3C specification.
- **Not a ranking or citation signal that any major search platform has confirmed.**

## Who reads it today

Adoption is strongest in developer documentation. Several documentation platforms generate llms.txt automatically, and developers use the files to feed documentation into coding assistants and agents. Some AI tools fetch llms.txt when asked to work with a site.

For search, the picture is different. Google’s guidance on AI features states that you don’t need to create new machine-readable files, AI text files or Markdown to appear in Google Search, that Google Search doesn’t use them, and that creating them will neither harm nor help visibility. OpenAI, Anthropic and Perplexity document their crawlers and robots.txt handling, but none of their crawler documentation says llms.txt is used to select sources.

## Does your website need one?

### Likely worth it

- Developer documentation, APIs and SDKs - where people actively load your docs into AI tools.
- Sites with substantial reference content that agents may be asked to work with.
- Teams that can generate it automatically from an existing content source, so maintenance cost is near zero.

### Low priority

- Marketing and corporate sites where the goal is AI search visibility - access, rendering, structure and authority matter far more.
- Sites that would have to maintain it by hand and risk it drifting out of date.

> **Prioritise accordingly.** If AI search crawlers are blocked by your firewall, or your content only appears after JavaScript runs, fix that first - an llms.txt file cannot compensate. The [AI crawler checker](https://aicrawltest.com/ai-crawler-checker) tests those foundations.

## If you publish one: good practice

- Follow the format exactly: H1 name, blockquote summary, H2 sections of described links.
- Link to your most important, stable pages - not every URL. That is what the sitemap is for.
- Use absolute URLs, and point to Markdown versions where you have them.
- Generate it from your CMS or build so it stays current.
- Keep the facts consistent with your website and structured data.

## How AI Crawl Test checks llms.txt

The [assessment](https://aicrawltest.com/#assess) looks for llms.txt at `/llms.txt` and `/.well-known/llms.txt` and reports whether one is present. Treat it as an optional, low-cost addition: a failing llms.txt check matters less than any access, rendering or metadata issue in the same report. For the wider picture, see [technical SEO factors that affect AI search accessibility](https://aicrawltest.com/blog/technical-seo-ai-search-accessibility).

## Sources

- [llmstxt.org - The /llms.txt file proposal](https://llmstxt.org/)
- [Google Search Central - AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)
- [OpenAI - Overview of OpenAI crawlers](https://developers.openai.com/api/docs/bots)

---

*Canonical: https://aicrawltest.com/blog/what-is-llms-txt*
