import type { MentionQuestionType, PageType } from "./config"
import type { AccessIssue, CheckResult } from "@/lib/crawl-data"

export type ModuleStatus = "pending" | "running" | "done" | "failed"
export type ModuleName = "technical" | "interview" | "mentions"

/** Why a module failed, when it matters to the reader ("budget" = daily AI limit reached) */
export type ModuleNote = "budget" | "no_text" | "no_profile" | "error"

export interface CompanyProfile {
  name: string
  nameVariants: string[]
  category: string
  offerings: string[]
  industries: string[]
  buyerRoles: string[]
  /** Markets the company targets or serves (countries, regions), as its pages state */
  regions: string[]
  /** Industry the company itself is in, e.g. "IT services / web design". Missing on older reports */
  industry?: string
  /** Where it is based, e.g. "Bengaluru, India". Missing on older reports */
  headquarters?: string
}

export interface CrawledPage {
  url: string
  type: PageType
  /** HTTP status, or 0 when the request failed */
  status: number
  title: string
  /** Visible text from the raw HTML (no JavaScript run), truncated */
  text: string
  noindex: boolean
  /** Word count of the raw-HTML text before truncation */
  words: number
}

export interface InterviewAnswer {
  questionId: string
  question: string
  asker: string
  status: "answered" | "partly" | "not_found" | "error"
  answer: string
  evidence: { quote: string; url: string }[]
  whyItMatters: string
  fix: string
}

export type TechnicalSeverity = "critical" | "important" | "optional"
export type TechnicalStatus = "pass" | "warn" | "fail" | "info" | "error"
export type Owner = "marketing" | "development" | "infrastructure"

export interface TechnicalCheck {
  id: string
  status: TechnicalStatus
  severity: TechnicalSeverity
  plainTitle: string
  technicalTitle: string
  impact: string
  evidence: string
  fix: string
  owner: Owner
  /** Counts toward the 0-100 score */
  scored: boolean
  weight: number
}

export interface TechnicalResult {
  checks: TechnicalCheck[]
  score: number
  grade: "A" | "B" | "C" | "D" | "F"
  access?: AccessIssue
}

export interface CostEntry {
  module: string
  model?: string
  inputTokens?: number
  outputTokens?: number
  costUsd: number
  ms: number
}

/** The full report as stored on the server. Never sent to the browser as-is. */
export interface StoredReport {
  id: string
  domain: string
  url: string
  scannedAt: string
  pages: CrawledPage[]
  profile: CompanyProfile | null
  modules: Record<ModuleName, ModuleStatus>
  moduleNotes: Partial<Record<ModuleName, ModuleNote>>
  /** When each module last started, to spot abandoned runs */
  moduleStartedAt: Partial<Record<ModuleName, string>>
  interview: InterviewAnswer[]
  technical: TechnicalResult | null
  /** Mention check answers (older reports lack it) */
  mentions?: MentionAnswer[]
  /** The original 23 checks as they ran, for the classic score card (older reports lack it) */
  legacy?: LegacyResult
  cost: CostEntry[]
}

export interface MentionAnswer {
  question: string
  type: MentionQuestionType
  engine: string
  status: "ok" | "error"
  answer: string
  /** Companies the answer names, as extracted after the fact */
  companies: { name: string; domain: string; kind: "vendor" | "directory" }[]
  sources: { url: string; title: string }[]
  /** Detected in code from name variants and the domain */
  mentioned: boolean
  /** One of the cited sources is the company's own site */
  cited: boolean
  askedAt: string
}

export interface LegacyResult {
  checks: CheckResult[]
  access?: AccessIssue
}

// ---------------------------------------------------------------------------------------------
// What the browser receives
// ---------------------------------------------------------------------------------------------

export type UnderstandingLabel = "very_well" | "moderately" | "poorly" | "cant_read" | "couldnt_check"

export interface UnderstandingSummary {
  label: UnderstandingLabel | null
  answered: number
  partly: number
  notFound: number
  errors: number
  evaluated: number
  total: number
  score: number
}

export interface CriticalSummary {
  count: number
  improvements: number
}

export type MentionLabel = "often" | "sometimes" | "rarely" | "no" | "couldnt_check"

export interface MentionSummary {
  label: MentionLabel | null
  /** Valid answers that name the company */
  named: number
  valid: number
  planned: number
  /** Valid answers that cite the company's site */
  cited: number
}

export interface CompanyCount {
  name: string
  domain: string
  count: number
  isYou: boolean
}

export type ViewMention =
  | (MentionAnswer & { locked?: false })
  | { locked: true; question: string; type: MentionQuestionType; engine: string; status: MentionAnswer["status"]; mentioned: boolean; cited: boolean }

export interface LockedInterviewAnswer {
  locked: true
  questionId: string
  question: string
  asker: string
  status: InterviewAnswer["status"]
}

export type ViewInterviewAnswer = (InterviewAnswer & { locked?: false }) | LockedInterviewAnswer

export type ViewTechnical =
  | { locked: false; checks: TechnicalCheck[]; score: number; grade: TechnicalResult["grade"]; access?: AccessIssue }
  | {
      locked: true
      /** Titles of failing critical checks only */
      critical: { id: string; plainTitle: string }[]
      counts: Record<TechnicalSeverity, number>
      access?: AccessIssue
    }

export interface ReportView {
  id: string
  domain: string
  url: string
  scannedAt: string
  unlocked: boolean
  pages: { url: string; type: PageType; status: number; title: string }[]
  profile: Pick<CompanyProfile, "name" | "category" | "buyerRoles" | "offerings" | "industries" | "regions" | "industry" | "headquarters"> | null
  modules: Record<ModuleName, ModuleStatus>
  moduleNotes: Partial<Record<ModuleName, ModuleNote>>
  summary: { understanding: UnderstandingSummary; critical: CriticalSummary | null; mentions: MentionSummary }
  interview: ViewInterviewAnswer[]
  technical: ViewTechnical | null
  legacy: LegacyResult | null
  mentions: ViewMention[]
  /** Companies AI named, most often first; the company itself is always included */
  companiesNamed: CompanyCount[]
  mentionsAskedAt: string | null
}
