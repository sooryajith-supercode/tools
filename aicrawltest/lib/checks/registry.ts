import type { Owner, TechnicalSeverity } from "@/lib/v3/types"

/**
 * Severity, plain-language copy and owner for every technical check in report v3.
 *  - critical:  AI can't reach or read important content
 *  - important: AI can read it, but may misunderstand or miss pages
 *  - optional:  limited or no proven effect today; never counts toward the score
 */

export interface CheckApplicability {
  /** The homepage links to a login or app sign-in */
  hasLogin: boolean
}

export interface CheckMeta {
  severity: TechnicalSeverity
  /** Title when the check finds a problem, in plain words */
  problem: string
  /** Title when the check passes */
  ok: string
  technicalTitle: string
  /** Why it matters to a buyer-facing website */
  impact: string
  owner: Owner
  /** Weight in the 0-100 score (optional checks are never scored) */
  weight: number
  /** Hide the check when it doesn't apply to this site */
  appliesTo?: (ctx: CheckApplicability) => boolean
}

export const CHECKS: Record<string, CheckMeta> = {
  // ---- Critical ------------------------------------------------------------------------------
  "ai-access": {
    severity: "critical", weight: 15, owner: "development",
    problem: "AI search tools are blocked from your site",
    ok: "AI search tools can read your site",
    technicalTitle: "robots.txt rules for AI search and user-triggered bots",
    impact: "Assistants can't read your pages when a buyer asks about you, so they answer from other sources or leave you out.",
  },
  "login-wall": {
    severity: "critical", weight: 10, owner: "development",
    problem: "Your homepage can't be loaded without logging in",
    ok: "Your homepage is public",
    technicalTitle: "Homepage access without authentication",
    impact: "If the homepage needs a login or doesn't load, AI tools can't read what you do.",
  },
  "firewall": {
    severity: "critical", weight: 30, owner: "infrastructure",
    problem: "Your firewall is blocking AI crawlers",
    ok: "AI crawlers can reach your site",
    technicalTitle: "Homepage refused automated requests",
    impact: "AI tools are most likely refused the same way, so they can't read any of your pages.",
  },
  "key-pages-errors": {
    severity: "critical", weight: 10, owner: "development",
    problem: "Some of your key pages return errors",
    ok: "Your key pages load",
    technicalTitle: "HTTP status of key pages",
    impact: "Pages that error can't be read or cited, even when they're linked from your navigation.",
  },
  "key-pages-noindex": {
    severity: "critical", weight: 10, owner: "development",
    problem: "Some key pages tell search engines not to index them",
    ok: "Your key pages can be indexed",
    technicalTitle: "noindex in meta robots or X-Robots-Tag",
    impact: "AI search tools rely on search indexes. A noindex page won't appear in their answers.",
  },
  "js-content": {
    severity: "critical", weight: 15, owner: "development",
    problem: "Your homepage text only appears after JavaScript runs",
    ok: "Your homepage text is in the HTML",
    technicalTitle: "Main content present in server HTML",
    impact: "Most AI crawlers don't run JavaScript. They see an almost empty page and can't tell what you do.",
  },

  // ---- Important -----------------------------------------------------------------------------
  sitemap: {
    severity: "important", weight: 10, owner: "development",
    problem: "AI crawlers have no sitemap to find your pages",
    ok: "Your sitemap lists your pages",
    technicalTitle: "XML sitemap",
    impact: "Without a sitemap, crawlers find pages only through links and may miss important ones.",
  },
  "meta-title": {
    severity: "important", weight: 8, owner: "marketing",
    problem: "Some pages have no title",
    ok: "Every page we read has a title",
    technicalTitle: "<title> on every page",
    impact: "The title is the first label AI tools use to understand and cite a page.",
  },
  "meta-description": {
    severity: "important", weight: 8, owner: "marketing",
    problem: "Some pages have no description",
    ok: "Every page we read has a description",
    technicalTitle: "Meta description on every page",
    impact: "Descriptions give AI tools a ready summary of each page.",
  },
  "clean-structure": {
    severity: "important", weight: 8, owner: "development",
    problem: "Your homepage headings are unclear",
    ok: "Your homepage has a clear heading structure",
    technicalTitle: "Single H1, H2s and semantic HTML",
    impact: "Headings tell AI tools what each part of the page is about.",
  },
  canonical: {
    severity: "important", weight: 5, owner: "development",
    problem: "Duplicate versions of pages aren't marked",
    ok: "Your pages say which version is the original",
    technicalTitle: "Canonical link tags",
    impact: "Without a canonical tag, AI tools may cite a duplicate or outdated version of a page.",
  },
  "structured-data": {
    severity: "important", weight: 10, owner: "development",
    problem: "Your homepage has no structured data",
    ok: "Your homepage has structured data",
    technicalTitle: "JSON-LD structured data on the homepage",
    impact: "Structured data states facts about your company in a form machines read reliably.",
  },
  "page-schema": {
    severity: "important", weight: 8, owner: "development",
    problem: "Most pages have no structured data",
    ok: "Your pages have structured data",
    technicalTitle: "JSON-LD on every page",
    impact: "Structured data on each page tells AI tools what kind of page it is: a service, a case study, an article.",
  },
  authority: {
    severity: "important", weight: 10, owner: "development",
    problem: "AI may not recognise your company as an organisation",
    ok: "Your company is described as an organisation",
    technicalTitle: "Organization schema, logo and sameAs links",
    impact: "Organization details help AI tools connect your site, your name and your profiles elsewhere.",
  },
  "internal-linking": {
    severity: "important", weight: 8, owner: "marketing",
    problem: "Your homepage links to few of your pages",
    ok: "Your homepage links to your key pages",
    technicalTitle: "Internal links on the homepage",
    impact: "Crawlers follow links. Pages that aren't linked are found late or not at all.",
  },
  performance: {
    severity: "important", weight: 8, owner: "infrastructure",
    problem: "Your server responds slowly",
    ok: "Your server responds quickly",
    technicalTitle: "Time to first byte",
    impact: "Slow responses can time out, and crawlers then skip the page.",
  },
  expertise: {
    severity: "important", weight: 10, owner: "marketing",
    problem: "There's little to show who is behind the site",
    ok: "Your site shows who is behind it",
    technicalTitle: "About page, author meta and Person schema",
    impact: "AI tools prefer sources with an identifiable company and people behind them.",
  },
  reputation: {
    severity: "important", weight: 8, owner: "marketing",
    problem: "Basic trust pages are missing",
    ok: "Basic trust pages are in place",
    technicalTitle: "HTTPS, privacy policy, terms and contact",
    impact: "Missing trust pages make a site look less established to buyers and AI tools alike.",
  },
  "helpful-content": {
    severity: "important", weight: 10, owner: "marketing",
    problem: "There's no blog or resource section for AI to cite",
    ok: "You publish articles or resources",
    technicalTitle: "Blog or resource section",
    impact: "Articles and guides give AI tools something from you to quote when buyers research the topic.",
  },

  // ---- Optional (not scored) -----------------------------------------------------------------
  "ai-training": {
    severity: "optional", weight: 0, owner: "development",
    problem: "You block some AI training bots",
    ok: "AI training bots are allowed",
    technicalTitle: "robots.txt rules for AI training bots",
    impact: "Blocking training bots is a valid policy choice. It doesn't stop AI search tools from reading your site.",
  },
  "llms-txt": {
    severity: "optional", weight: 0, owner: "development",
    problem: "No llms.txt file",
    ok: "You publish an llms.txt file",
    technicalTitle: "llms.txt",
    impact: "A proposed standard. Studies so far show no clear link between llms.txt and AI citations.",
  },
  "markdown-repr": {
    severity: "optional", weight: 0, owner: "development",
    problem: "No Markdown versions of your pages",
    ok: "Your pages have Markdown versions",
    technicalTitle: "Markdown representation",
    impact: "Some AI agents read Markdown more cleanly. Limited proven effect today.",
  },
  "link-headers": {
    severity: "optional", weight: 0, owner: "development",
    problem: "No Link headers for AI agents",
    ok: "Link headers point agents to key resources",
    technicalTitle: "Link headers (RFC 8288)",
    impact: "Helps agents find resources such as an API description. Limited proven effect today.",
  },
  "open-graph": {
    severity: "optional", weight: 0, owner: "marketing",
    problem: "Sharing previews are incomplete",
    ok: "Sharing previews are complete",
    technicalTitle: "Open Graph and meta tags",
    impact: "Controls how links to your site look when shared. Limited effect on AI answers.",
  },
  "fresh-content": {
    severity: "optional", weight: 0, owner: "marketing",
    problem: "Your site shows no sign of recent updates",
    ok: "Your site shows recent updates",
    technicalTitle: "Last-Modified header and sitemap lastmod",
    impact: "Dates help crawlers decide what to re-read. Limited proven effect on AI answers.",
  },
  "knowledge-hub": {
    severity: "optional", weight: 0, owner: "marketing",
    problem: "No help or documentation section",
    ok: "You have a help or documentation section",
    technicalTitle: "Docs, help or FAQ section",
    impact: "Useful for software products with customers who need answers. Less relevant for service businesses.",
  },
  "api-access": {
    severity: "optional", weight: 0, owner: "development",
    problem: "No public API or feed",
    ok: "You publish an API or feed",
    technicalTitle: "Public API, RSS or Atom feed",
    impact: "Lets agents read structured data directly. Most business websites don't need one.",
  },
  "auth-discovery": {
    severity: "optional", weight: 0, owner: "development",
    problem: "No OAuth or OpenID discovery",
    ok: "OAuth or OpenID discovery is published",
    technicalTitle: "OAuth / OIDC discovery",
    impact: "Lets AI agents sign in to your product on a user's behalf. Only relevant if you have a login.",
    appliesTo: (ctx) => ctx.hasLogin,
  },
}

/** Legacy check ids replaced in v3 by more precise checks */
export const REPLACED_IN_V3 = new Set(["robots-ai"])
