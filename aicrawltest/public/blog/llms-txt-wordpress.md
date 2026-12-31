# How to Add llms.txt to WordPress

> Three ways to publish llms.txt on a WordPress site - SEO plugin, a dedicated plugin, or a static file - and how to check it's being served.

**Published:** December 15, 2026 | **Reading time:** 2 minutes | **Category:** llms.txt

## Option 1: your SEO plugin

Major WordPress SEO plugins, including Yoast SEO and Rank Math, have added llms.txt generation. Look for an llms.txt setting in the plugin, enable it, and choose which post types and pages to include. This is the easiest option to keep current.

## Option 2: a dedicated plugin

Several standalone plugins generate llms.txt (and sometimes llms-full.txt) from your content. Check that the plugin is actively maintained and lets you curate the list rather than dumping every URL.

## Option 3: upload a static file

Write the file by hand using the [step-by-step template](https://aicrawltest.com/blog/how-to-create-llms-txt) and upload it to the web root - the same directory as `wp-config.php`. A static file takes precedence over WordPress routing on most hosts.

## Check it

- Visit `https://yoursite.com/llms.txt` - you should see plain Markdown, not your theme's 404 page.
- Make sure caching or security plugins don't serve a challenge page to bots requesting it.
- Confirm links point to the live, canonical URLs.

> Run your site through the [AI Crawl Test scanner](https://aicrawltest.com/) to validate the file.

## Related

- [How to Create an llms.txt File (Step by Step)](https://aicrawltest.com/blog/how-to-create-llms-txt.md)
- [How to Add llms.txt to a Next.js Site](https://aicrawltest.com/blog/llms-txt-nextjs.md)
- [llms.txt Explained: What It Does and Whether Your Website Needs It](https://aicrawltest.com/blog/what-is-llms-txt.md)
