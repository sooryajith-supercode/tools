# AI Crawlability Test.

A tool to test how well your website is crawlable by AI agents and LLMs. Checks for `llms.txt`, `robots.txt`, sitemaps, per-page markdown files, and more - with live results......

## Getting Started

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the tool.

## What It Checks

- `llms.txt` - AI-readable site summary
- `robots.txt` - crawler permissions
- `sitemap.xml` - page discovery
- Per-page `.md` files - structured content for LLMs
- Meta tags - AI-relevant metadata

## Version

Version is displayed in the header as `v{semver}-{git-hash}` and updates automatically on each build.

## Deploy

```bash
npm run build
npm run start
```

## Report v3 (behind a feature flag)

The v3 report answers three questions: does AI understand what you do, is anything technical stopping it, and (Phase 2) does AI mention you. Phase 1 ships the summary panel, buyer interview, severity-ranked technical report, server-side email gate and closing CTA.

- **Preview:** add `?report=v3` to any page URL (kept for the browser session; `?report=v2` switches back).
- **Turn on for everyone:** `NEXT_PUBLIC_REPORT_V3=1`.
- **Settings:** thresholds, questions, models, limits and prices live in `lib/v3/config.ts`.

Environment variables:

| Variable | Needed for |
|---|---|
| `GEMINI_API_KEY` | Buyer interview. Use a paid-tier key: on the free tier Google may use submitted content to improve its products. |
| `SUPABASE_SERVICE_ROLE_KEY` | Storing reports and leads on the server. Without it, reports are kept in memory (local development only). Server-side only, never `NEXT_PUBLIC_`. |
| `REPORT_SIGNING_SECRET` | Signing unlock tokens (any random string of 32+ characters). |
| `V3_DAILY_SPEND_CAP_USD` | Optional, default 25. When reached, only technical checks run. |
| `GEMINI_MODEL_V3` | Optional model override, tried first. |

Database: run `supabase/migrations/20261223000000_report_v3.sql` once.

```bash
npm test                                        # unit tests (labels, quotes, gating, SSRF, robots)
npm run v3:eval -- sites.txt --runs 3           # Phase 0: interview accuracy and label stability
```
