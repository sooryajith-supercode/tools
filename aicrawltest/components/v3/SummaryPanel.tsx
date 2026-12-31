"use client"

import { ArrowDown, Loader2, RotateCcw } from "lucide-react"
import { INTERVIEW_QUESTIONS } from "@/lib/v3/config"
import { MENTION_TEXT, MENTIONS_PLANNED, UNDERSTANDING_TEXT } from "@/lib/v3/summary"
import type { ReportView } from "@/lib/v3/types"
import { C, TONE, type Tone } from "@/components/v3/ui"

/**
 * The three-question summary. Labels come from counted results (lib/v3/summary.ts), always with
 * the count underneath.
 */

const UNDERSTANDING_TONE: Record<string, Tone> = {
  very_well: "good", moderately: "warn", poorly: "bad", cant_read: "bad", couldnt_check: "muted",
}

function Card({ title, children, onClick, action, busy }: {
  title: string
  children: React.ReactNode
  onClick?: () => void
  action?: string
  busy?: boolean
}) {
  const body = (
    <>
      <p className="text-[18px] font-medium mb-3" style={{ color: C.muted }}>{title}</p>
      {children}
      {action && onClick && (
        <span className="mt-4 inline-flex items-center gap-1 text-[13px] font-medium" style={{ color: C.blue }}>
          {action}<ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      )}
    </>
  )
  const className = "flex flex-col items-start text-left rounded-[10px] p-5 sm:p-6 h-full w-full"
  return onClick ? (
    <button type="button" onClick={onClick} aria-busy={busy} className={`${className} transition-shadow hover:shadow-md focus-visible:outline-2`} style={C.card}>
      {body}
    </button>
  ) : (
    <div className={className} style={C.card} aria-busy={busy}>{body}</div>
  )
}

function Label({ tone, children }: { tone: Tone; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-[16px] leading-tight font-semibold tracking-tight" style={{ color: C.ink }}>
      <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: TONE[tone].fg }} />
      {children}
    </span>
  )
}

function Pending({ text }: { text: string }) {
  return (
    <p className="flex items-center gap-2 text-[15px]" style={{ color: C.body }} aria-live="polite">
      <Loader2 className="h-4 w-4 animate-spin" style={{ color: C.blue }} aria-hidden="true" />
      {text}
    </p>
  )
}

const MENTION_TONE: Record<string, Tone> = {
  often: "good", sometimes: "warn", rarely: "bad", no: "bad", couldnt_check: "muted",
}

export function SummaryPanel({ view, onUnderstanding, onCritical, onMentions, onRetryInterview, onRetryMentions }: {
  view: ReportView
  onUnderstanding: () => void
  onCritical: () => void
  onMentions: () => void
  onRetryInterview: () => void
  onRetryMentions: () => void
}) {
  const m = view.summary.mentions
  const mentionStatus = view.modules.mentions
  const mentionNote = view.moduleNotes.mentions
  let mentions: React.ReactNode
  const waitingOnInterview = mentionStatus === "pending" && view.modules.interview === "failed"
  if (waitingOnInterview) {
    mentions = (
      <>
        <Label tone="muted">Not checked yet</Label>
        <p className="text-[14px] mt-2" style={{ color: C.muted }}>This needs the buyer interview to work out what you sell first.</p>
      </>
    )
  } else if (mentionStatus === "pending" || mentionStatus === "running") {
    mentions = <Pending text={view.modules.interview === "done" ? `Asking AI ${MENTIONS_PLANNED} buyer questions…` : "Starts once we know what you sell…"} />
  } else if (!m.label || m.label === "couldnt_check") {
    mentions = (
      <>
        <Label tone="muted">Couldn&apos;t check</Label>
        <p className="text-[14px] mt-2" style={{ color: C.muted }}>
          {mentionNote === "budget" ? "We've reached today's limit for AI analysis. Please try again tomorrow."
            : mentionNote === "no_profile" ? "We couldn't work out what you sell from your pages."
            : m.valid > 0 ? `Only ${m.valid} of ${m.planned} AI answers came back, too few to judge.` : "The AI search didn't complete."}
        </p>
        {mentionNote !== "budget" && mentionNote !== "no_profile" && (
          <button type="button" onClick={onRetryMentions} className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-medium" style={{ color: C.blue }}>
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />Try again
          </button>
        )}
      </>
    )
  } else {
    mentions = (
      <>
        <Label tone={MENTION_TONE[m.label]}>{MENTION_TEXT[m.label]}</Label>
        <p className="text-[14px] mt-2" style={{ color: C.muted }}>
          Named in {m.named} of {m.valid} AI answers to buyer questions{m.cited > 0 && `; your site cited in ${m.cited}`}
        </p>
      </>
    )
  }
  const busyMentions = !waitingOnInterview && (mentionStatus === "pending" || mentionStatus === "running")
  const mentionsReady = mentionStatus === "done" && !!m.label && m.label !== "couldnt_check"

  const u = view.summary.understanding
  const crit = view.summary.critical
  const interviewStatus = view.modules.interview
  const note = view.moduleNotes.interview

  let understanding: React.ReactNode
  if (u.label === "cant_read") {
    understanding = (
      <>
        <Label tone="bad">{UNDERSTANDING_TEXT.cant_read}</Label>
        <p className="text-[14px] mt-2" style={{ color: C.muted }}>We couldn&apos;t get usable text from your pages without running JavaScript.</p>
      </>
    )
  } else if (interviewStatus === "pending" || interviewStatus === "running") {
    understanding = <Pending text={`Asking AI ${INTERVIEW_QUESTIONS.length} buyer questions about your site…`} />
  } else if (u.label === "couldnt_check" || !u.label) {
    understanding = (
      <>
        <Label tone="muted">Couldn&apos;t check</Label>
        <p className="text-[14px] mt-2" style={{ color: C.muted }}>
          {note === "budget" ? "We've reached today's limit for AI analysis, so only technical checks ran. Please try again tomorrow." : "The AI analysis didn't complete."}
        </p>
        {note !== "budget" && (
          // The card isn't clickable in this state, so a real button can sit inside it
          <button type="button" onClick={onRetryInterview} className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-medium" style={{ color: C.blue }}>
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />Try again
          </button>
        )}
      </>
    )
  } else {
    understanding = (
      <>
        <Label tone={UNDERSTANDING_TONE[u.label]}>{UNDERSTANDING_TEXT[u.label]}</Label>
        <p className="text-[14px] mt-2" style={{ color: C.muted }}>
          {u.answered} of {u.evaluated} buyer questions answered{u.partly > 0 && `, ${u.partly} partly`}
          {u.errors > 0 && <> · {u.errors} couldn&apos;t be evaluated</>}
        </p>
      </>
    )
  }

  const busyUnderstanding = interviewStatus === "pending" || interviewStatus === "running"
  const canJump = !busyUnderstanding && u.label !== "couldnt_check" && u.label !== null

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card title="How well AI understands your website" onClick={canJump || u.label === "cant_read" ? (u.label === "cant_read" ? onCritical : onUnderstanding) : undefined}
        action={u.label === "cant_read" ? "View technical issues" : "See the buyer interview"} busy={busyUnderstanding}>
        {understanding}
      </Card>

      <Card title="Critical technical issues found" onClick={crit ? onCritical : undefined} action={crit ? (crit.count > 0 ? "View issues" : "View suggestions") : undefined} busy={!crit}>
        {!crit ? (
          view.modules.technical === "failed"
            ? <Label tone="muted">Couldn&apos;t check</Label>
            : <Pending text="Running technical checks…" />
        ) : crit.count > 0 ? (
          <>
            <Label tone="bad">{crit.count}</Label>
            <p className="text-[14px] mt-2" style={{ color: C.muted }}>
              {crit.count === 1 ? "Issue that stops" : "Issues that stop"} AI reaching or reading important content
            </p>
          </>
        ) : (
          <>
            <Label tone="good">None found</Label>
            <p className="text-[14px] mt-2" style={{ color: C.muted }}>
              {crit.improvements > 0 ? `${crit.improvements} improvement${crit.improvements === 1 ? "" : "s"} suggested` : "No improvements needed in the checks we run"}
            </p>
          </>
        )}
      </Card>

      <Card title="Does AI mention you?" onClick={mentionsReady ? onMentions : undefined} action="See the questions" busy={busyMentions}>
        {mentions}
      </Card>
    </div>
  )
}
