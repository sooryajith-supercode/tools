# Do AI Crawlers Render JavaScript?

> Most AI crawlers fetch HTML but don't execute JavaScript. What that means for single-page apps and client-rendered content, and how to fix it.

**Published:** December 15, 2026 | **Reading time:** 3 minutes | **Category:** AI Crawlers

**Generally, no.** Googlebot renders pages with a headless browser, but most dedicated AI crawlers - including those from OpenAI, Anthropic and Perplexity - have been observed fetching the raw HTML without executing client-side JavaScript. An analysis published by Vercel in December 2024 found AI crawlers downloading JavaScript files but not running them.

## What that means

If your main content, product details or navigation only appear after JavaScript runs, an AI crawler may see an empty shell. Gemini and Google's AI features benefit from Google's rendering, but ChatGPT, Claude and Perplexity may not.

## How to check

1. View the page source (not the inspector) and search for a sentence from your main content.
2. Or fetch it from the command line: `curl -s https://www.example.com/page | grep "your sentence"`.
3. If the text isn't there, AI crawlers probably can't read it.

## How to fix it

- Use server-side rendering or static generation for content pages.
- Render critical text, headings and links in the initial HTML; hydrate interactivity afterwards.
- Avoid putting key content inside tabs or accordions that are only populated on click.
- Consider [per-page Markdown files](https://aicrawltest.com/blog/per-page-markdown-files) for your most important pages.

> The [AI website audit](https://aicrawltest.com/ai-website-audit) checks how much meaningful content is present in your server-rendered HTML.

## Sources

- [Google - JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
- [Vercel - The rise of the AI crawler](https://vercel.com/blog/the-rise-of-the-ai-crawler)

## Related

- [Technical SEO Factors That Affect AI Search Accessibility](https://aicrawltest.com/blog/technical-seo-ai-search-accessibility.md)
- [Why Isn't My Website Showing Up in ChatGPT?](https://aicrawltest.com/blog/why-website-not-showing-in-chatgpt.md)
- [How to Write Content AI Assistants Can Quote](https://aicrawltest.com/blog/write-content-ai-can-quote.md)
