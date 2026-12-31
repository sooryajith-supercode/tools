# What Is Applebot-Extended?

> Applebot-Extended lets publishers opt out of Apple using their content to train its foundation models, without leaving Siri or Spotlight search.

**Published:** December 15, 2026 | **Reading time:** 2 minutes | **Category:** AI Crawlers

**Applebot** is Apple's web crawler; data it collects powers search features across Apple's ecosystem such as Spotlight, Siri and Safari. **Applebot-Extended** is a secondary user-agent token that does not crawl. It lets you control whether content Applebot has crawled may be used to train Apple's generative foundation models.

```text
User-agent: Applebot-Extended
Disallow: /
```

## The key distinction

- Disallowing `Applebot-Extended` opts out of model training. Your pages can still appear in Apple's search features.
- Disallowing `Applebot` removes you from crawling altogether, including Spotlight and Siri suggestions.

This mirrors [Google-Extended](https://aicrawltest.com/blog/what-is-google-extended): a usage control layered on top of an existing search crawler.

## Sources

- [Apple - About Applebot](https://support.apple.com/en-us/119829)

## Related

- [What Is Google-Extended? Does It Affect AI Overviews?](https://aicrawltest.com/blog/what-is-google-extended.md)
- [AI Crawler User-Agent List (2026)](https://aicrawltest.com/blog/ai-crawler-user-agent-list.md)
- [How to Allow AI Crawlers in robots.txt](https://aicrawltest.com/blog/allow-ai-crawlers-robots-txt.md)
