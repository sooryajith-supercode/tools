# Do AI Search Engines Use XML Sitemaps?

> Sitemaps help the search indexes that AI answers are built on discover and refresh your pages. What to put in them and what not to expect.

**Published:** December 15, 2026 | **Reading time:** 2 minutes | **Category:** Technical

Indirectly, yes. Many AI answers are grounded in search indexes - Google's for AI Overviews and AI Mode, Bing's for Copilot, and the indexes built by crawlers such as OAI-SearchBot and PerplexityBot. Sitemaps help those indexes discover new pages and notice changes.

## What a good sitemap does for AI search

- Lists only canonical, indexable URLs that return 200.
- Includes accurate `lastmod` dates, so crawlers can prioritise updated pages. Google says it uses `lastmod` when it's consistently accurate.
- Is referenced from robots.txt with a `Sitemap:` line, so any crawler that reads robots.txt can find it.

## What it won't do

A sitemap doesn't override robots.txt, doesn't get a blocked crawler through your firewall and doesn't make a page more likely to be cited. It improves discovery and freshness - nothing more.

> For faster updates on Bing and Copilot, pair your sitemap with [IndexNow](https://aicrawltest.com/blog/what-is-indexnow).

## Related

- [What Is IndexNow and Does It Help AI Search?](https://aicrawltest.com/blog/what-is-indexnow.md)
- [How to Appear in Microsoft Copilot Answers](https://aicrawltest.com/blog/microsoft-copilot-visibility.md)
- [Technical SEO Factors That Affect AI Search Accessibility](https://aicrawltest.com/blog/technical-seo-ai-search-accessibility.md)
