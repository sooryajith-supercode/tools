# Does nosnippet Keep Content Out of Google AI Overviews?

> Yes - Google says snippet controls apply to AI Overviews and AI Mode. How nosnippet, data-nosnippet and max-snippet work, and the trade-off.

**Published:** December 15, 2026 | **Reading time:** 3 minutes | **Category:** AI Crawlers

Google's guidance on AI features says you can use the same preview controls that apply to Search snippets to limit what appears in AI Overviews and AI Mode: `nosnippet`, `data-nosnippet`, `max-snippet` and `noindex`.

## The options

- `<meta name="robots" content="nosnippet">` - no text snippet for the page, in Search or AI features.
- `<span data-nosnippet>…</span>` - exclude specific passages while leaving the rest usable.
- `max-snippet:[n]` - cap the number of characters used.
- `noindex` - remove the page from Search entirely.

## The trade-off

These controls limit how your content is shown in classic results too. `nosnippet` on a whole page usually makes its search listing much less useful. `data-nosnippet` on specific sections - for example premium content or legal text - is the more surgical option.

Note that [Google-Extended](https://aicrawltest.com/blog/what-is-google-extended) does not control AI Overviews; it covers Gemini training and grounding.

> Most businesses want the opposite - to appear more. For that, see [how to appear in Google AI Overviews](https://aicrawltest.com/blog/how-to-appear-in-google-ai-overviews).

## Sources

- [Google Search Central - AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)
- [Google - Robots meta tag, data-nosnippet and X-Robots-Tag](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag)

## Related

- [What Is Google-Extended? Does It Affect AI Overviews?](https://aicrawltest.com/blog/what-is-google-extended.md)
- [Do noai and noimageai Meta Tags Work?](https://aicrawltest.com/blog/noai-meta-tag.md)
- [How to Appear in Google AI Overviews](https://aicrawltest.com/blog/how-to-appear-in-google-ai-overviews.md)
