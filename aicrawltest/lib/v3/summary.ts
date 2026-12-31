import { INTERVIEW_QUESTIONS, MENTIONS, UNDERSTANDING } from "./config"
import type {
  CompanyCount, MentionAnswer, MentionLabel, MentionSummary,
  CriticalSummary, InterviewAnswer, ModuleStatus, TechnicalCheck, UnderstandingLabel, UnderstandingSummary,
} from "./types"

/**
 * Summary labels are always calculated here from counted results, never chosen by a model.
 * Safe to import in the browser.
 */

const CORE_IDS = new Set(INTERVIEW_QUESTIONS.filter((q) => q.core).map((q) => q.id))

export function understandingSummary(
  answers: InterviewAnswer[],
  opts: { status: ModuleStatus; readableText: boolean },
): UnderstandingSummary {
  const count = (s: InterviewAnswer["status"]) => answers.filter((a) => a.status === s).length
  const answered = count("answered")
  const partly = count("partly")
  const notFound = count("not_found")
  const errors = count("error")
  const evaluated = answered + partly + notFound
  const score = evaluated > 0 ? (answered + UNDERSTANDING.partlyWeight * partly) / evaluated : 0
  const base = { answered, partly, notFound, errors, evaluated, total: answers.length || INTERVIEW_QUESTIONS.length, score }

  let label: UnderstandingLabel | null
  if (!opts.readableText) label = "cant_read"
  else if (opts.status === "failed") label = "couldnt_check"
  else if (opts.status !== "done") label = null
  else if (evaluated === 0) label = "couldnt_check"
  else label = understandingLabel(score, answers)
  return { ...base, label }
}

export function understandingLabel(score: number, answers: InterviewAnswer[]): UnderstandingLabel {
  let label: UnderstandingLabel =
    score >= UNDERSTANDING.veryWell ? "very_well" : score >= UNDERSTANDING.moderately ? "moderately" : "poorly"
  // "What do they do?" and "Who is it for?" must be fully answered for "Very well"
  const coreGap = answers.some((a) => CORE_IDS.has(a.questionId) && a.status !== "answered")
  if (label === "very_well" && coreGap) label = "moderately"
  return label
}

export function criticalSummary(checks: TechnicalCheck[]): CriticalSummary {
  return {
    count: checks.filter((c) => c.severity === "critical" && c.status === "fail").length,
    improvements: checks.filter((c) => c.status === "fail" || c.status === "warn").length,
  }
}

export const UNDERSTANDING_TEXT: Record<UnderstandingLabel, string> = {
  very_well: "Very well",
  moderately: "Moderately",
  poorly: "Poorly",
  cant_read: "AI can't read your site",
  couldnt_check: "Couldn't check",
}

/** Gaps a buyer would notice: partly answered or not found */
export function gapCount(s: UnderstandingSummary): number {
  return s.partly + s.notFound
}

// ---------------------------------------------------------------------------------------------
// Does AI mention you?
// ---------------------------------------------------------------------------------------------

export const MENTIONS_PLANNED = Object.values(MENTIONS.mix).reduce((s, n) => s + n, 0) * MENTIONS.engines.length

export function mentionSummary(answers: MentionAnswer[], status: ModuleStatus): MentionSummary {
  const valid = answers.filter((a) => a.status === "ok")
  const named = valid.filter((a) => a.mentioned).length
  const cited = valid.filter((a) => a.cited).length
  const planned = Math.max(answers.length, MENTIONS_PLANNED)
  let label: MentionLabel | null
  if (status === "failed") label = "couldnt_check"
  else if (status !== "done") label = null
  else if (valid.length < planned * MENTIONS.minValidShare) label = "couldnt_check"
  else label = mentionLabel(named / valid.length)
  return { label, named, valid: valid.length, planned, cited }
}

export function mentionLabel(share: number): MentionLabel {
  if (share >= MENTIONS.often) return "often"
  if (share >= MENTIONS.sometimes) return "sometimes"
  if (share > 0) return "rarely"
  return "no"
}

export const MENTION_TEXT: Record<MentionLabel, string> = {
  often: "Yes, often",
  sometimes: "Sometimes",
  rarely: "Rarely",
  no: "No",
  couldnt_check: "Couldn't check",
}

/**
 * Companies named across the answers, by number of answers naming each. Directories and
 * publishers are left out. The company itself is always in the list, even at zero.
 */
export function companiesNamed(answers: MentionAnswer[], you: { name: string; domain: string }, limit = 10): CompanyCount[] {
  const valid = answers.filter((a) => a.status === "ok")
  const keyOf = (c: { name: string; domain: string }) => c.domain || c.name.toLowerCase().replace(/[^a-z0-9]+/g, "")
  const youKey = you.domain
  const counts = new Map<string, CompanyCount>()
  for (const a of valid) {
    const inThis = new Set<string>()
    for (const c of a.companies) {
      if (c.kind !== "vendor") continue
      const isYou = !!c.domain && (c.domain === you.domain || c.domain.endsWith(`.${you.domain}`))
      const key = isYou ? youKey : keyOf(c)
      if (!key || inThis.has(key)) continue
      inThis.add(key)
      const row = counts.get(key) ?? { name: c.name, domain: c.domain, count: 0, isYou }
      row.count++
      counts.set(key, row)
    }
  }
  // Our own detection is the source of truth for the company itself
  const youNamed = valid.filter((a) => a.mentioned).length
  counts.set(youKey, { name: you.name || you.domain, domain: you.domain, count: youNamed, isYou: true })
  // Drop entries that are the company under another name
  const youName = (you.name || "").toLowerCase().replace(/[^a-z0-9]+/g, "")
  for (const key of [...counts.keys()]) {
    if (key !== youKey && youName && key === youName) counts.delete(key)
  }
  const ranked = [...counts.values()].sort((a, b) => b.count - a.count || Number(b.isYou) - Number(a.isYou) || a.name.localeCompare(b.name))
  const top = ranked.filter((c) => c.count > 0 || c.isYou).slice(0, limit)
  if (!top.some((c) => c.isYou)) top[top.length - 1] = ranked.find((c) => c.isYou)!
  return top
}
