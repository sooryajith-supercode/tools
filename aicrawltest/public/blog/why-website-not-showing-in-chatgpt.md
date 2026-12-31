# Why Isn't My Website Showing Up in ChatGPT?

> A troubleshooting checklist for sites missing from ChatGPT answers: blocked crawlers, firewalls, JavaScript rendering, indexing and authority.

**Published:** December 15, 2026 | **Reading time:** 3 minutes | **Category:** AI Search Visibility

Work through these in order - the early ones are the most common and the quickest to fix.

## 1. OAI-SearchBot is blocked in robots.txt

Look for a `User-agent: OAI-SearchBot` group with `Disallow`, or a `User-agent: *` / `Disallow: /` with no OAI-SearchBot group. See [does User-agent: * apply to AI crawlers?](https://aicrawltest.com/blog/user-agent-wildcard-ai-crawlers).

## 2. Your firewall blocks it

Very common since CDNs added AI-bot blocking. See [is Cloudflare blocking AI crawlers?](https://aicrawltest.com/blog/cloudflare-blocking-ai-crawlers).

## 3. Content needs JavaScript

See [do AI crawlers render JavaScript?](https://aicrawltest.com/blog/do-ai-crawlers-render-javascript).

## 4. Pages aren't indexed anywhere

Check Google Search Console and Bing Webmaster Tools. If search engines can't see a page, AI search often can't either.

## 5. You're not the best answer - yet

If access is fine, the issue is relevance and authority: other sources answer the question more directly, or are corroborated by more third parties. See [how to get cited in AI answers](https://aicrawltest.com/blog/get-cited-in-ai-answers) and [does domain authority matter?](https://aicrawltest.com/blog/domain-authority-ai-search).

## 6. You asked the wrong way

Answers vary by phrasing, session and location. Test a set of realistic questions several times, rather than one query once. See [how to measure AI visibility](https://aicrawltest.com/blog/measure-brand-visibility-ai-search).

> Steps 1-3 are checked automatically by the [free AI Crawl Test scan](https://aicrawltest.com/).

## Related

- [How to Show Up in ChatGPT Search](https://aicrawltest.com/blog/how-to-show-up-in-chatgpt-search.md)
- [Is Cloudflare Blocking AI Crawlers on Your Site?](https://aicrawltest.com/blog/cloudflare-blocking-ai-crawlers.md)
- [How to Check Whether ChatGPT Can Crawl Your Website](https://aicrawltest.com/blog/check-if-chatgpt-can-crawl-your-website.md)
