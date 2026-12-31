# What Is Google-Extended? Does It Affect AI Overviews?

> Google-Extended is a robots.txt token that controls use of your content for Gemini training and grounding. It does not control Google Search or AI Overviews.

**Published:** December 15, 2026 | **Reading time:** 3 minutes | **Category:** AI Crawlers

**Google-Extended** is a standalone product token you can use in robots.txt to manage whether content Google crawls may be used to train future Gemini models and for grounding in Gemini apps and the Vertex AI API. It is not a separate crawler - crawling is still done by Google's existing user agents.

```text
User-agent: Google-Extended
Disallow: /
```

## What it doesn't affect

Google states that Google-Extended does not affect a site's inclusion or ranking in Google Search. AI Overviews and AI Mode are Search features, so they are governed by Googlebot access and Search's own controls - not by Google-Extended.

If you want to limit how your content appears in AI Overviews, the controls are Search ones: `nosnippet`, `data-nosnippet`, `max-snippet` or `noindex`. See [does nosnippet keep content out of AI Overviews?](https://aicrawltest.com/blog/nosnippet-ai-overviews).

> Apple uses the same pattern with [Applebot-Extended](https://aicrawltest.com/blog/what-is-applebot-extended). For a full map of agents, see the [AI crawler user-agent list](https://aicrawltest.com/blog/ai-crawler-user-agent-list).

## Sources

- [Google - Google-Extended](https://developers.google.com/crawling/docs/google-extended)
- [Google - Google's common crawlers](https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers)
- [Google Search Central - AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)

## Related

- [Does nosnippet Keep Content Out of Google AI Overviews?](https://aicrawltest.com/blog/nosnippet-ai-overviews.md)
- [How to Appear in Google AI Overviews](https://aicrawltest.com/blog/how-to-appear-in-google-ai-overviews.md)
- [What Is Applebot-Extended?](https://aicrawltest.com/blog/what-is-applebot-extended.md)
