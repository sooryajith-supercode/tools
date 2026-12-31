# What Is IndexNow and Does It Help AI Search?

> IndexNow lets you notify participating search engines, including Bing, the moment a URL changes. How it works and why it matters for Copilot.

**Published:** December 15, 2026 | **Reading time:** 2 minutes | **Category:** Technical

**IndexNow** is an open protocol that lets a website tell participating search engines that a URL has been added, updated or deleted, instead of waiting for them to recrawl. Bing, Yandex, Seznam and Naver support it. Google does not.

## How it works

1. Generate a key and host it as a text file on your site, for example `/abc123.txt`.
2. When a URL changes, send it to an IndexNow endpoint:

```text
https://api.indexnow.org/indexnow?url=https://www.example.com/page&key=abc123
```

Participating engines share submissions, so one ping reaches all of them. Many CMSs and CDNs can do this automatically.

## Why it matters for AI search

Microsoft Copilot grounds answers in Bing, so faster Bing indexing means your updates reach Copilot sooner. See [how to appear in Copilot](https://aicrawltest.com/blog/microsoft-copilot-visibility).

> IndexNow complements, not replaces, your [XML sitemap](https://aicrawltest.com/blog/xml-sitemaps-ai-search).

## Sources

- [IndexNow.org](https://www.indexnow.org/)

## Related

- [How to Appear in Microsoft Copilot Answers](https://aicrawltest.com/blog/microsoft-copilot-visibility.md)
- [Do AI Search Engines Use XML Sitemaps?](https://aicrawltest.com/blog/xml-sitemaps-ai-search.md)
- [Technical SEO Factors That Affect AI Search Accessibility](https://aicrawltest.com/blog/technical-seo-ai-search-accessibility.md)
