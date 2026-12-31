import { FREE } from "./config"
import { companiesNamed, criticalSummary, mentionSummary, understandingSummary } from "./summary"
import type { InterviewAnswer, ModuleStatus, ReportView, StoredReport, ViewInterviewAnswer, ViewMention, ViewTechnical } from "./types"

/**
 * Builds what the browser receives. Before unlock, locked content is left out entirely
 * (not blurred): no answers, fixes, quotes or technical detail beyond what's free.
 *
 * Free: full summary panel; 3 interview answers (1 answered + gaps, each with its fix);
 *       titles of failing critical checks.
 *       mention check: label, the questions asked, whether each answer named the company, and
 *       the companies AI named (the answer text and sources unlock).
 * Unlocked: everything.
 */

export function readableText(report: StoredReport): boolean {
  return report.pages.some((p) => p.words >= 20)
}

/** The answers shown free: one answered first (if any), then gaps, in question order */
export function freeAnswerIds(answers: InterviewAnswer[]): Set<string> {
  const answered = answers.find((a) => a.status === "answered")
  const gaps = answers.filter((a) => a.status === "not_found" || a.status === "partly")
  const rest = answers.filter((a) => a.status === "partly" || a.status === "answered")
  const picks: InterviewAnswer[] = []
  if (answered) picks.push(answered)
  for (const a of [...gaps, ...rest]) {
    if (picks.length >= FREE.interviewAnswers) break
    if (!picks.includes(a)) picks.push(a)
  }
  return new Set(picks.map((a) => a.questionId))
}

export function toView(report: StoredReport, unlocked: boolean): ReportView {
  const tech = report.technical
  const free = freeAnswerIds(report.interview)

  const interview: ViewInterviewAnswer[] = report.interview.map((a) =>
    unlocked || free.has(a.questionId)
      ? { ...a, locked: false as const }
      : { locked: true as const, questionId: a.questionId, question: a.question, asker: a.asker, status: a.status },
  )

  let technical: ViewTechnical | null = null
  if (tech) {
    technical = unlocked
      ? { locked: false, checks: tech.checks, score: tech.score, grade: tech.grade, access: tech.access }
      : {
          locked: true,
          critical: tech.checks.filter((c) => c.severity === "critical" && c.status === "fail").map((c) => ({ id: c.id, plainTitle: c.plainTitle })),
          counts: {
            critical: tech.checks.filter((c) => c.severity === "critical" && (c.status === "fail" || c.status === "warn")).length,
            important: tech.checks.filter((c) => c.severity === "important" && (c.status === "fail" || c.status === "warn")).length,
            optional: tech.checks.filter((c) => c.severity === "optional" && (c.status === "fail" || c.status === "warn")).length,
          },
          access: tech.access,
        }
  }

  const mentionAnswers = report.mentions ?? []
  const mentionStatus: ModuleStatus = report.modules.mentions ?? "pending"
  const mentions: ViewMention[] = mentionAnswers.map((a) =>
    unlocked
      ? { ...a, locked: false as const }
      : { locked: true as const, question: a.question, type: a.type, engine: a.engine, status: a.status, mentioned: a.mentioned, cited: a.cited },
  )

  return {
    id: report.id,
    domain: report.domain,
    url: report.url,
    scannedAt: report.scannedAt,
    unlocked,
    pages: report.pages.map((p) => ({ url: p.url, type: p.type, status: p.status, title: p.title })),
    profile: report.profile
      ? {
          name: report.profile.name,
          category: report.profile.category,
          buyerRoles: report.profile.buyerRoles,
          offerings: report.profile.offerings,
          industries: report.profile.industries,
          regions: report.profile.regions,
          industry: report.profile.industry ?? "",
          headquarters: report.profile.headquarters ?? "",
        }
      : null,
    modules: { ...report.modules, mentions: mentionStatus },
    moduleNotes: report.moduleNotes,
    summary: {
      understanding: understandingSummary(report.interview, { status: report.modules.interview, readableText: readableText(report) }),
      critical: tech ? criticalSummary(tech.checks) : null,
      mentions: mentionSummary(mentionAnswers, mentionStatus),
    },
    interview,
    // Same data the public /api/check-site returns; the score card does its own preview gating
    legacy: report.legacy ?? null,
    mentions,
    companiesNamed: mentionStatus === "done" ? companiesNamed(mentionAnswers, { name: report.profile?.name ?? "", domain: report.domain }) : [],
    mentionsAskedAt: mentionAnswers[0]?.askedAt ?? null,
    technical,
  }
}
