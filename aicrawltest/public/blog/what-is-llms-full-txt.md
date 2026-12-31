# What Is llms-full.txt?

> llms-full.txt is a convention for publishing your docs' full content in one Markdown file. How it relates to llms.txt and when it makes sense.

**Published:** December 15, 2026 | **Reading time:** 2 minutes | **Category:** llms.txt

**llms.txt** is an index: a short list of links. **llms-full.txt** is a widely used companion convention that puts the *full text* of those pages into one Markdown file, so a model or developer tool can load everything in a single request.

## Where it comes from

The original llms.txt proposal describes expanded context files generated from llms.txt. Documentation platforms then popularised the name `llms-full.txt` for a single file containing all docs content, and many developer-tool companies now publish one.

## When it makes sense

- Developer documentation that people paste into coding assistants or IDE agents.
- Reference material small enough to fit in a model's context window - usually up to a few hundred thousand words at most.
- Not usually for marketing sites, where the content is better consumed page by page.

## Practical tips

- Generate it at build time from the same source as your docs, so it never drifts.
- Strip navigation, footers and repeated boilerplate.
- Link to it from llms.txt.

> For page-by-page Markdown, see [per-page Markdown files](https://aicrawltest.com/blog/per-page-markdown-files).

## Sources

- [llmstxt.org - The /llms.txt file proposal](https://llmstxt.org/)

## Related

- [How to Create an llms.txt File (Step by Step)](https://aicrawltest.com/blog/how-to-create-llms-txt.md)
- [llms.txt Explained: What It Does and Whether Your Website Needs It](https://aicrawltest.com/blog/what-is-llms-txt.md)
- [Per-Page Markdown Files: The Easiest Win for AI Crawlability](https://aicrawltest.com/blog/per-page-markdown-files.md)
