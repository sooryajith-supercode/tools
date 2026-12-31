/**
 * Report v3 settings. Thresholds, question sets, model names, limits and prices live here,
 * never in components. Anything that may need tuning without a deploy reads from an env var first.
 */

const num = (value: string | undefined, fallback: number) => {
  const n = Number(value)
  return Number.isFinite(n) && value !== "" && value !== undefined ? n : fallback
}

// ---------------------------------------------------------------------------------------------
// Feature flag
// ---------------------------------------------------------------------------------------------

/** Turns the v3 report on for everyone. Without it, v3 is only shown with ?report=v3 in the URL. */
export const REPORT_V3_ENABLED = process.env.NEXT_PUBLIC_REPORT_V3 === "1"

// ---------------------------------------------------------------------------------------------
// Crawl
// ---------------------------------------------------------------------------------------------

export const CRAWL = {
  /** Key pages read per site, including the homepage */
  pageLimit: 8,
  /** Characters of page text kept per page (stored, and sent to the model) */
  maxTextChars: 12_000,
  /** Total characters of page text sent to the model in one request */
  maxPromptChars: 60_000,
  /** Sitemap URLs considered when choosing key pages */
  maxSitemapUrls: 1_000,
  /** Child sitemaps followed from a sitemap index */
  maxChildSitemaps: 3,
}

/** Network limits for every fetch the v3 pipeline makes (applies to competitor URLs too) */
export const FETCH_LIMITS = {
  timeoutMs: 8_000,
  maxBytes: 2_000_000,
  maxRedirects: 5,
  userAgent: "AI-Crawlability-Bot/1.0 (+https://aicrawltest.com)",
}

export type PageType =
  | "home" | "about" | "offering" | "industries" | "case-studies" | "pricing" | "security" | "contact"

/**
 * Key page types, in the order they are filled. Path patterns are matched against the URL path,
 * label patterns against the link text in the site's navigation.
 */
export const PAGE_TYPES: { type: Exclude<PageType, "home">; path: RegExp; label: RegExp }[] = [
  { type: "about", path: /\/(about|about-us|company|who-we-are|our-story|team)(\/|$)/i, label: /^(about|about us|company|who we are|our story)$/i },
  { type: "offering", path: /\/(services?|products?|solutions?|platform|what-we-do|capabilities|offerings?|features?)(\/|$)/i, label: /^(services?|products?|solutions?|platform|what we do|capabilities|features?)$/i },
  { type: "case-studies", path: /\/(case-stud(y|ies)|customers?|clients?|success-stories|work|portfolio|results)(\/|$)/i, label: /^(case stud(y|ies)|customers?|clients?|our work|work|portfolio|success stories)$/i },
  { type: "industries", path: /\/(industr(y|ies)|sectors?|verticals?|markets?|who-we-serve)(\/|$)/i, label: /^(industr(y|ies)|sectors?|who we serve|markets?)$/i },
  { type: "pricing", path: /\/(pricing|plans|engagement|engagement-models?|how-we-work|packages)(\/|$)/i, label: /^(pricing|plans|engagement models?|how we work|packages)$/i },
  { type: "security", path: /\/(security|trust|compliance|privacy-and-security|gdpr|soc-?2|iso)(\/|$)/i, label: /^(security|trust( center)?|compliance)$/i },
  { type: "contact", path: /\/(contact|contact-us|get-in-touch|book-a-call|talk-to-us|demo|request-a-demo)(\/|$)/i, label: /^(contact( us)?|get in touch|book a (call|demo)|talk to us|request a demo)$/i },
]

// ---------------------------------------------------------------------------------------------
// Buyer interview
// ---------------------------------------------------------------------------------------------

export interface InterviewQuestion {
  id: string
  question: string
  asker: string
  /** When this isn't fully answered, the understanding label can't be higher than "Moderately" */
  core?: boolean
}

export const INTERVIEW_QUESTIONS: InterviewQuestion[] = [
  { id: "what", question: "What does this company do?", asker: "Everyone", core: true },
  { id: "who-for", question: "Who is it for?", asker: "Marketing", core: true },
  { id: "customers", question: "Which customers do they work with?", asker: "Procurement" },
  { id: "results", question: "What measurable results have they delivered?", asker: "CFO" },
  { id: "pricing", question: "How does pricing or engagement work?", asker: "Procurement" },
  { id: "process", question: "What is the process and timeline?", asker: "Operations" },
  { id: "technology", question: "What technology or integrations are involved?", asker: "CTO" },
  { id: "location-size", question: "Where are they, and how large is the team?", asker: "Procurement" },
  { id: "security", question: "What security or compliance proof exists?", asker: "CTO" },
  { id: "difference", question: "How are they different from alternatives?", asker: "CMO" },
  { id: "contact", question: "How do I start a conversation?", asker: "Everyone" },
]

// ---------------------------------------------------------------------------------------------
// Summary labels (calibrate in Phase 0)
// ---------------------------------------------------------------------------------------------

export const UNDERSTANDING = {
  /** Weight of a "Partly answered" result in the understanding score */
  partlyWeight: 0.5,
  /** Score at or above which the label is "Very well" */
  veryWell: 0.8,
  /** Score at or above which the label is "Moderately" */
  moderately: 0.5,
}

// ---------------------------------------------------------------------------------------------
// AI models and cost
// ---------------------------------------------------------------------------------------------

/**
 * Gemini models tried in order: a busy or rate-limited model falls through to the next.
 * Checked against https://ai.google.dev/gemini-api/docs/models in Dec 2026.
 * Free-tier keys work, but on the free tier Google may use submitted content to improve its
 * products, and rate limits are low. Move to a paid key before launch.
 */
export const AI_MODELS = [process.env.GEMINI_MODEL_V3, "gemini-3.8-flash", "gemini-flash-latest", "gemini-3.5-flash-lite"]
  .filter((m, i, all): m is string => !!m && all.indexOf(m) === i)

export const AI_TIMEOUT_MS = num(process.env.V3_AI_TIMEOUT_MS, 90_000)

/** USD per 1M tokens, paid tier. Unknown models are costed at the most expensive known rate. */
const PRICES: { model: RegExp; from?: string; input: number; output: number }[] = [
  { model: /flash-lite/, input: 0.3, output: 2.5 },
  { model: /flash/, from: "2027-01-01", input: 1.5, output: 7.5 },
  { model: /flash/, input: 0.75, output: 3.75 },
]

export function modelPrice(model: string, at = new Date()): { input: number; output: number } {
  const day = at.toISOString().slice(0, 10)
  const match = PRICES.find((p) => p.model.test(model) && (!p.from || day >= p.from))
  return match ?? { input: num(process.env.V3_PRICE_INPUT, 1.5), output: num(process.env.V3_PRICE_OUTPUT, 7.5) }
}

/**
 * Google Search grounding, per search query Gemini runs. Free on the free tier (within its daily
 * limit); set this for the paid tier so the daily spend cap counts it. Paid rate in Dec 2026: $0.014.
 */
export const SEARCH_COST_USD = num(process.env.V3_SEARCH_COST_USD, 0)

// ---------------------------------------------------------------------------------------------
// Mention check: does AI name the company when buyers ask unbranded questions?
// ---------------------------------------------------------------------------------------------

export type MentionQuestionType = "shortlist" | "use_case" | "industry_region" | "comparison"

export const MENTIONS = {
  /** Question mix (plan 5.3): 8 unbranded questions written from the company profile */
  mix: { shortlist: 3, use_case: 2, industry_region: 2, comparison: 1 } as Record<MentionQuestionType, number>,
  /** Engines asked. Only Gemini for now; add more when keys exist */
  engines: ["gemini"] as const,
  /**
   * "auto": use Google Search, and if the key has no search quota (free tier), ask without it.
   * "off": never search. "on": search only (questions fail without quota).
   */
  webSearch: (process.env.V3_MENTION_WEB_SEARCH ?? "auto") as "auto" | "on" | "off",
  engineLabel: {
    gemini: "Gemini with Google Search",
    "gemini-no-search": "Gemini without web search",
  } as Record<string, string>,
  /** Questions asked at once (free-tier keys allow few requests per minute) */
  concurrency: num(process.env.V3_MENTION_CONCURRENCY, 2),
  /** "Couldn't check" when fewer than this share of planned answers came back */
  minValidShare: 0.75,
  /** Share of valid answers naming the company */
  often: 0.6,
  sometimes: 0.25,
}

export const MENTION_TYPE_LABEL: Record<MentionQuestionType, string> = {
  shortlist: "Shortlist",
  use_case: "Use case",
  industry_region: "Industry or region",
  comparison: "Alternatives",
}

// ---------------------------------------------------------------------------------------------
// Abuse, cost and cache
// ---------------------------------------------------------------------------------------------

export const LIMITS = {
  /** Reuse a domain's report for this long; the scan date is always shown */
  cacheDays: 7,
  /** New (uncached) scans allowed per IP per hour */
  scansPerIpPerHour: num(process.env.V3_SCANS_PER_IP_HOUR, 10),
  /** New (uncached) scans allowed per domain per hour */
  scansPerDomainPerHour: num(process.env.V3_SCANS_PER_DOMAIN_HOUR, 3),
  /** When AI spend today (UTC) reaches this, only technical checks run */
  dailySpendCapUsd: num(process.env.V3_DAILY_SPEND_CAP_USD, 25),
  /** A module still "running" after this long is treated as abandoned and may be re-run */
  staleRunningMs: 3 * 60_000,
}

// ---------------------------------------------------------------------------------------------
// Free vs gated content
// ---------------------------------------------------------------------------------------------

export const FREE = {
  /** Interview answers shown in full before unlock (one answered, at least one gap) */
  interviewAnswers: 3,
}

/** Domains treated as personal email; these are allowed but flagged in the lead record */
export const PERSONAL_EMAIL_DOMAINS = new Set([
  "gmail.com", "googlemail.com", "yahoo.com", "yahoo.co.in", "yahoo.co.uk", "hotmail.com", "outlook.com",
  "live.com", "msn.com", "icloud.com", "me.com", "mac.com", "aol.com", "proton.me", "protonmail.com",
  "gmx.com", "gmx.net", "mail.com", "yandex.com", "yandex.ru", "rediffmail.com", "zohomail.com", "hey.com",
])

export const REVAMP_OPTIONS = [
  { value: "3_months", label: "In 3 months" },
  { value: "6_12_months", label: "In 6-12 months" },
  { value: "not_planned", label: "Not planned" },
] as const
