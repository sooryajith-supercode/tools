# llms.txt validator

Checks an `llms.txt` file against the [llmstxt.org](https://llmstxt.org/) **v2.1** format, plus the practices that make the file useful to AI agents. Includes a browser tool and a command-line tool. No dependencies and no build step.

## Run it

**Browser:** open `index.html` directly, or serve it:

```bash
npm start            # http://localhost:4321
PORT=8080 npm start  # another port
```

Enter a URL and press **Check URL** (`example.com` becomes `https://example.com/llms.txt`), paste a file, drop one onto the page, or use **Open file**. It's checked as you type. Pasted text never leaves your machine. Most sites block browser requests, so URLs are fetched through `serve.js` (`/fetch?url=`), which only answers requests from this computer. When `index.html` is opened directly, only sites that allow cross-origin requests can be fetched.

**Command line** (Node 18+):

```bash
node cli.js path/to/llms.txt
node cli.js https://example.com/llms.txt
node cli.js llms.txt --json      # full result as JSON
node cli.js llms.txt --strict    # also fail on warnings
```

Exit code: `0` valid, `1` format errors (or warnings with `--strict`), `2` couldn't read the file. Use it in CI to stop a broken llms.txt from shipping.

**Tests:** `npm test`

## What it checks

### Errors: breaks the v2.1 format
The format, in order: optional BOM, **H1 title (the only required part)**, optional blockquote summary, optional `Base URL:` line, optional details (paragraphs, lists, code, H3+ subheadings), then H2 sections, each with an optional short summary and a list of `- [name](url): notes` links.

| Rule | Example |
|---|---|
| `missing-h1`, `h1-not-first`, `multiple-h1` | Text before the title; a second `#` heading |
| `item-not-link`, `empty-link` | `- Heat treatment` with no link |
| `notes-no-colon` | `- [A](a.md) notes` instead of `- [A](a.md): notes` |
| `empty-notes`, `continuation-lines` | Description on the line after the link |
| `prose-in-section` | FAQ answers or glossary definitions inside a section |
| `h3-in-section` | `###` inside an H2 section (v2.1 allows H3+ only in the top section) |
| `bad-base-url`, `base-url-misplaced`, `multiple-base-url` | `Base URL: example.com`, or the line after the first H2 |
| `unclosed-code` | A code fence that never closes |

### Warnings: valid, but agents get less out of it
No summary or a long one, empty sections, duplicate URLs, descriptions over 30 words, files over 50 KB, text addressed to AI tools ("preferred definitions for AI citation"), HTML tags, tracking parameters, `http://` links, marketing language.

### Tips
Descriptions over 15 words, links without descriptions, descriptions that repeat the title, files over 10 KB, mostly HTML links instead of Markdown copies, over 300 links in one file, a leftover `## Optional` section, horizontal rules, tables, contact details, links to `sitemap.xml`, a Base URL without a trailing slash.

The format sets **no size or word limits**. It only asks for brief descriptions in concise language and a file small enough to fit in context. So the 10 KB / 50 KB and 15 / 30 word thresholds are practical guidelines, and they are never errors. Change them in `LIMITS` at the top of `src/validator.js`.

### Score
Starts at 100. Each error costs 15, each warning 5, each tip 1, capped per rule (30 / 15 / 3) so one repeated problem can't dominate. Any error caps the score at 69.

## Sources

- **llmstxt.org v2.1** (Nov 2026): the format. Added the `Base URL:` line and relative links, H3+ subheadings in the top section, section summaries, and dropped the `Optional` section convention. v2 (Aug 2026) defined subpath scope, `.md` page URLs and `rel="describedby"` discovery. See [changes](https://llmstxt.org/changes.html).
- **Anthropic**: publishes a slim llms.txt index of `.md` page links, with the full content in a separate `llms-full.txt`.
- **Cloudflare**: a root llms.txt that links to per-product llms.txt files, every page available as Markdown (`/index.md` or `Accept: text/markdown`), and per-product `llms-full.txt`.

`llms-full.txt` is a common practice from Mintlify and Anthropic, not part of the llmstxt.org spec, so this tool checks `llms.txt` only.

## Files

```
index.html          page
styles.css          styles
src/validator.js    parser, rules, scoring, report (browser + Node)
src/samples.js      sample files
src/app.js          page logic
cli.js              command-line tool
serve.js            local server for npm start
test/               unit tests (node --test)
```
