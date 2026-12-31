# Do noai and noimageai Meta Tags Work?

> The noai and noimageai meta tags aren't a standard and aren't supported by the major AI companies. What actually works to control AI use of your content.

**Published:** December 15, 2026 | **Reading time:** 2 minutes | **Category:** AI Crawlers

You may have seen tags like these recommended as a way to opt out of AI:

```html
<meta name="robots" content="noai, noimageai">
```

**They have no standard meaning.** The values were popularised by some creative and art platforms, but OpenAI, Anthropic, Google and Perplexity do not document support for them. Adding them does no harm, but you shouldn't rely on them.

## What does work

- **robots.txt per agent** - the documented control for every major AI crawler. See [how to block GPTBot](https://aicrawltest.com/blog/how-to-block-gptbot).
- **Google-Extended and Applebot-Extended** - tokens for opting out of model training without leaving search. See [Google-Extended](https://aicrawltest.com/blog/what-is-google-extended).
- **Snippet controls** - `nosnippet`, `data-nosnippet` and `max-snippet` govern how Google shows content, including in AI features. See [nosnippet and AI Overviews](https://aicrawltest.com/blog/nosnippet-ai-overviews).
- **Firewall rules** - for crawlers that don't respect robots.txt.

## Sources

- [Google - Robots meta tag, data-nosnippet and X-Robots-Tag](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag)

## Related

- [Does nosnippet Keep Content Out of Google AI Overviews?](https://aicrawltest.com/blog/nosnippet-ai-overviews.md)
- [How to Block GPTBot (and When You Shouldn't)](https://aicrawltest.com/blog/how-to-block-gptbot.md)
- [What Is Google-Extended? Does It Affect AI Overviews?](https://aicrawltest.com/blog/what-is-google-extended.md)
