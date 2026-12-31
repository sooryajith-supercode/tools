/** "skipped" = the check could not run (e.g. the site blocked our crawler); it is left out of the score */
export type CheckStatus = "pass" | "fail" | "warning" | "info" | "skipped"

export interface CheckResult {
  id: string
  category: string
  name: string
  description: string
  status: CheckStatus
  detail: string
  recommendation?: string
  weight: number
  /** true when the result came from a live network request */
  isReal?: boolean
}

/** Set when the site refused or failed to serve its homepage to our crawler */
export interface AccessIssue {
  blocked: true
  /** HTTP status the homepage returned, or null when the request failed outright */
  status: number | null
  /** Firewall / CDN that answered, when we can tell (e.g. "Cloudflare") */
  provider?: string
}

export interface CrawlReport {
  url: string
  access?: AccessIssue
  score: number
  grade: "A" | "B" | "C" | "D" | "F"
  summary: string
  checks: CheckResult[]
  scannedAt: string
}

export function buildCrawlReport(url: string, checks: CheckResult[], access?: AccessIssue): CrawlReport {
  // Checks that could not run don't count for or against the site
  const scored = checks.filter((c) => c.status !== "skipped")
  const totalWeight = scored.reduce((s, c) => s + c.weight, 0)
  const earned = scored.reduce((s, c) => {
    if (c.status === "pass") return s + c.weight
    if (c.status === "warning") return s + c.weight * 0.5
    return s
  }, 0)

  const score = totalWeight > 0 ? Math.round((earned / totalWeight) * 100) : 0
  const grade: CrawlReport["grade"] =
    score >= 90 ? "A" : score >= 75 ? "B" : score >= 60 ? "C" : score >= 40 ? "D" : "F"

  const summary = access
    ? "Your site blocked our crawler, so AI crawlers are likely blocked too. Most checks could not run until it is reachable."
    : grade === "A" ? "Excellent AI crawlability. This site follows most best practices for AI agents and crawlers." :
    grade === "B" ? "Good AI crawlability with some areas for improvement." :
    grade === "C" ? "Moderate AI crawlability. Several important checks are failing." :
    grade === "D" ? "Poor AI crawlability. Significant improvements needed." :
    "Critical issues found. This site is largely inaccessible to AI crawlers."

  return { url, access, score, grade, summary, checks, scannedAt: new Date().toISOString() }
}
