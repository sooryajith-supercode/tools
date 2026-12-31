import { runLegacyChecks } from "@/lib/checks/legacy"
import { LIMITS } from "./config"
import { crawlSite } from "./crawl"
import { readableText } from "./gating"
import { runInterview } from "./interview"
import { callJson, type JsonCaller, type SearchCaller } from "./ai"
import { runMentionCheck } from "./mentions"
import { mentionSummary } from "./summary"
import { assertPublicUrl } from "./safe-fetch"
import { buildTechnical } from "./technical"
import type { ReportStore } from "./store"
import type { StoredReport } from "./types"

/** Report v3 pipeline: URL -> crawl + technical checks -> company profile + buyer interview -> mention check */

export function normalizeTarget(raw: string): { origin: string; domain: string } | null {
  try {
    const parsed = new URL(/^https?:\/\//i.test(raw.trim()) ? raw.trim() : `https://${raw.trim()}`)
    if (!/^[^.]+\.[^.]{2,}/.test(parsed.hostname)) return null
    return { origin: `${parsed.protocol}//${parsed.hostname}`, domain: parsed.hostname.toLowerCase().replace(/^www\./, "") }
  } catch {
    return null
  }
}

/** Crawl and technical checks. Throws UnsafeUrlError for private or internal targets. */
/**
 * A cached report made before the profile had industry and headquarters (added 24 Dec 2026):
 * scan again rather than show "Not stated" for facts the site does state.
 */
export function profileOutdated(report: StoredReport): boolean {
  return report.profile != null && (report.profile.industry === undefined || report.profile.headquarters === undefined)
}

export async function scanSite(origin: string, domain: string): Promise<StoredReport> {
  await assertPublicUrl(origin)
  const started = Date.now()
  const [crawl, legacy] = await Promise.all([crawlSite(origin), runLegacyChecks(origin)])
  const technical = buildTechnical(legacy, crawl)
  const report: StoredReport = {
    id: crypto.randomUUID(),
    domain,
    url: `${origin}/`,
    scannedAt: new Date().toISOString(),
    pages: crawl.pages,
    profile: null,
    modules: { technical: "done", interview: "pending", mentions: "pending" },
    moduleNotes: {},
    moduleStartedAt: {},
    interview: [],
    technical,
    legacy: { checks: legacy.checks, access: legacy.access },
    cost: [{ module: "crawl+technical", costUsd: 0, ms: Date.now() - started }],
  }
  if (!readableText(report)) {
    report.modules.interview = "failed"
    report.moduleNotes.interview = "no_text"
    report.modules.mentions = "failed"
    report.moduleNotes.mentions = "no_profile"
  }
  return report
}

export function startOfUtcDay(now = new Date()): Date {
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()))
}

/** True when the interview may (re)start: pending, failed for a retryable reason, or abandoned */
export function canRunInterview(report: StoredReport, now = Date.now()): boolean {
  const status = report.modules.interview
  if (status === "pending") return true
  if (status === "failed") return report.moduleNotes.interview !== "no_text"
  if (status === "running") {
    const started = Date.parse(report.moduleStartedAt.interview ?? "")
    return !Number.isFinite(started) || now - started > LIMITS.staleRunningMs
  }
  return false
}

/**
 * Runs the profile + interview module and saves progress. When today's AI spend has reached
 * the cap, the module fails with note "budget" and only technical results are shown.
 */
export async function runInterviewModule(report: StoredReport, store: ReportStore, call: JsonCaller = callJson): Promise<StoredReport> {
  const spent = await store.spendSince(startOfUtcDay())
  if (spent >= LIMITS.dailySpendCapUsd) {
    report.modules.interview = "failed"
    report.moduleNotes.interview = "budget"
    await store.update(report)
    return report
  }

  report.modules.interview = "running"
  report.moduleStartedAt.interview = new Date().toISOString()
  delete report.moduleNotes.interview
  await store.update(report)

  try {
    const run = await runInterview(report.pages, call)
    report.profile = run.profile
    report.interview = run.answers
    report.cost.push(...run.cost)
    report.modules.interview = "done"
  } catch (error) {
    console.error("v3 interview failed:", error instanceof Error ? error.message : error)
    report.modules.interview = "failed"
    report.moduleNotes.interview = "error"
  }
  await store.update(report)
  return report
}

/** True when the mention check may (re)start. It needs the company profile from the interview */
export function canRunMentions(report: StoredReport, now = Date.now()): boolean {
  if (!report.profile) return false
  const status = report.modules.mentions ?? "pending"
  if (status === "pending") return true
  // Finished with too few answers to judge: allow a retry
  if (status === "done") return mentionSummary(report.mentions ?? [], "done").label === "couldnt_check"
  if (status === "failed") return report.moduleNotes.mentions !== "no_profile"
  if (status === "running") {
    const started = Date.parse(report.moduleStartedAt.mentions ?? "")
    return !Number.isFinite(started) || now - started > LIMITS.staleRunningMs
  }
  return false
}

/** Runs the mention check (unbranded buyer questions, Google Search on) and saves progress */
export async function runMentionsModule(
  report: StoredReport,
  store: ReportStore,
  deps: { call?: JsonCaller; search?: SearchCaller } = {},
): Promise<StoredReport> {
  if (!report.profile) {
    report.modules.mentions = "failed"
    report.moduleNotes.mentions = "no_profile"
    await store.update(report)
    return report
  }
  const spent = await store.spendSince(startOfUtcDay())
  if (spent >= LIMITS.dailySpendCapUsd) {
    report.modules.mentions = "failed"
    report.moduleNotes.mentions = "budget"
    await store.update(report)
    return report
  }

  report.modules.mentions = "running"
  report.moduleStartedAt.mentions = new Date().toISOString()
  delete report.moduleNotes.mentions
  await store.update(report)

  try {
    const run = await runMentionCheck(report.profile, report.domain, deps)
    report.mentions = run.answers
    report.cost.push(...run.cost)
    report.modules.mentions = "done"
  } catch (error) {
    console.error("v3 mention check failed:", error instanceof Error ? error.message : error)
    report.modules.mentions = "failed"
    report.moduleNotes.mentions = "error"
  }
  await store.update(report)
  return report
}
