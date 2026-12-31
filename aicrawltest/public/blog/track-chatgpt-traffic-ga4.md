# How to Track ChatGPT and AI Referral Traffic in GA4

> Set up a custom channel group in Google Analytics 4 to separate visits from ChatGPT, Perplexity, Gemini, Copilot and Claude.

**Published:** December 15, 2026 | **Reading time:** 3 minutes | **Category:** AI Search Visibility

By default GA4 lumps AI assistant visits into “Referral” (or sometimes “Direct”). A custom channel group makes them visible as their own channel.

## Step 1: Create the channel

1. In GA4, go to **Admin → Data display → Channel groups**.
2. Copy the default channel group, then **Add new channel** called “AI assistants”.
3. Set the condition: *Source* matches regex (below).
4. Drag the new channel **above Referral** - channel rules are evaluated in order.

```text
^(chatgpt\.com|chat\.openai\.com|perplexity\.ai|www\.perplexity\.ai|gemini\.google\.com|copilot\.microsoft\.com|claude\.ai)$|utm_source=chatgpt
```

ChatGPT adds `utm_source=chatgpt.com` to many outbound links, so sessions often show the source `chatgpt.com` even when the referrer is stripped.

## Step 2: Read it with care

- This captures clicks, not mentions. Many AI-influenced journeys end without a click - see [zero-click search](https://aicrawltest.com/blog/zero-click-search-ai).
- Some app traffic arrives without a referrer and shows as Direct.
- Look at landing pages and conversions, not just sessions - AI referrals often arrive later in the buying journey.

> Pair referral data with direct sampling of AI answers - see [how to measure brand visibility across AI search](https://aicrawltest.com/blog/measure-brand-visibility-ai-search).

## Related

- [What Is Zero-Click Search and How Does AI Make It Worse?](https://aicrawltest.com/blog/zero-click-search-ai.md)
- [How to Measure Brand Visibility Across AI Search Platforms](https://aicrawltest.com/blog/measure-brand-visibility-ai-search.md)
- [How AI Search Is Changing B2B Buyer Research](https://aicrawltest.com/blog/ai-search-b2b-buyer-research.md)
