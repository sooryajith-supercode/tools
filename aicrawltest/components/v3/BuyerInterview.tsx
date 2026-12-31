"use client"

import { Check, ChevronDown, CircleDashed, ExternalLink, Loader2, Lock, RotateCcw, X } from "lucide-react"
import { INTERVIEW_QUESTIONS } from "@/lib/v3/config"
import type { InterviewAnswer, ReportView, ViewInterviewAnswer } from "@/lib/v3/types"
import { C, Pill, SectionHeading, pathOf, type Tone } from "@/components/v3/ui"

/**
 * Module 1: Buyer interview. Opens with one answered question (so the reader sees the analysis
 * understood their business), then gaps, then the rest. Gaps say "Not found on the n pages we
 * read", never "You don't have this".
 */

function statusMeta(status: InterviewAnswer["status"], pagesRead: number): { tone: Tone; label: string; icon: React.ReactNode } {
  switch (status) {
    case "answered": return { tone: "good", label: "Answered", icon: <Check className="h-3 w-3" aria-hidden="true" /> }
    case "partly": return { tone: "warn", label: "Partly answered", icon: <CircleDashed className="h-3 w-3" aria-hidden="true" /> }
    case "not_found": return { tone: "bad", label: `Not found on the ${pagesRead} pages we read`, icon: <X className="h-3 w-3" aria-hidden="true" /> }
    default: return { tone: "muted", label: "Couldn't evaluate", icon: null }
  }
}

const RANK: Record<InterviewAnswer["status"], number> = { not_found: 0, partly: 1, answered: 2, error: 3 }

/** One answered question first, then gaps, then other answers; locked items after free ones */
export function orderAnswers(items: ViewInterviewAnswer[]): ViewInterviewAnswer[] {
  const free = items.filter((a) => !a.locked)
  const locked = items.filter((a) => a.locked)
  const opener = free.find((a) => a.status === "answered")
  const rest = free.filter((a) => a !== opener).sort((a, b) => RANK[a.status] - RANK[b.status])
  return [...(opener ? [opener] : []), ...rest, ...locked.sort((a, b) => RANK[a.status] - RANK[b.status])]
}

function AnswerCard({ a, pagesRead, onUnlock }: { a: ViewInterviewAnswer; pagesRead: number; onUnlock: () => void }) {
  const meta = statusMeta(a.status, pagesRead)
  return (
    <li className="rounded-[10px]" style={C.card}>
      <details className="group">
        <summary className="flex cursor-pointer list-none items-start gap-3 rounded-[10px] p-5 [&::-webkit-details-marker]:hidden focus-visible:outline-2 focus-visible:outline-offset-2" style={{ outlineColor: C.blue }}>
          <span className="min-w-0 flex-1">
            <span className="block text-[16px] font-semibold leading-snug" style={{ color: C.ink }}>{a.question}</span>
            <span className="mt-1 block text-[13px]" style={{ color: C.faint }}>Typically asked by: {a.asker}</span>
            <span className="mt-2.5 flex"><Pill tone={meta.tone} icon={meta.icon}>{meta.label}</Pill></span>
          </span>
          <ChevronDown className="mt-0.5 h-5 w-5 shrink-0 transition-transform group-open:rotate-180" style={{ color: C.faint }} aria-hidden="true" />
        </summary>
        <div className="px-5 pb-5 -mt-1">
      {a.locked ? (
        <button type="button" onClick={onUnlock} className="w-full text-left rounded px-3 py-2.5 flex items-center gap-2 text-[14px] transition-opacity hover:opacity-80" style={{ backgroundColor: "#F2F5FD", color: "#1F2A44" }}>
          <Lock className="h-3.5 w-3.5 shrink-0" style={{ color: C.blue }} aria-hidden="true" />
          {a.status === "answered" ? "Unlock to see the answer and where we found it" : a.status === "error" ? "Unlock to see the full report" : "Unlock to see what's missing and how to fix it"}
        </button>
      ) : a.status === "error" ? (
        <p className="text-[14px]" style={{ color: C.muted }}>We couldn&apos;t confirm an answer against your pages, so this question isn&apos;t counted.</p>
      ) : (
        <>
          {a.answer && <p className="text-[15px]" style={{ color: C.body, lineHeight: 1.6 }}>{a.answer}</p>}
          {a.evidence.map((e, i) => (
            <figure key={i} className="mt-3 pl-3" style={{ borderLeft: `2px solid ${C.line}` }}>
              <blockquote className="text-[14px] italic" style={{ color: C.muted, lineHeight: 1.6 }}>“{e.quote}”</blockquote>
              <figcaption className="mt-1 text-[12px]">
                <a href={e.url} target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-1 hover:underline" style={{ color: C.blue }}>
                  {pathOf(e.url)}<ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </figcaption>
            </figure>
          ))}
          {(a.whyItMatters || a.fix) && (
            <div className="mt-4 grid gap-2">
              {a.whyItMatters && (
                <p className="text-[14px]" style={{ color: C.body, lineHeight: 1.6 }}><span className="font-semibold">Why it matters: </span>{a.whyItMatters}</p>
              )}
              {a.fix && (
                <p className="text-[14px] rounded px-3 py-2" style={{ backgroundColor: "#F2F5FD", color: "#1F2A44", lineHeight: 1.6 }}>
                  <span className="font-semibold">Fix: </span>{a.fix}
                </p>
              )}
            </div>
          )}
        </>
      )}
        </div>
      </details>
    </li>
  )
}

export function BuyerInterview({ view, onUnlock, onRetry }: { view: ReportView; onUnlock: () => void; onRetry: () => void }) {
  const status = view.modules.interview
  const u = view.summary.understanding
  const okPages = view.pages.filter((p) => p.status >= 200 && p.status < 300)
  const n = INTERVIEW_QUESTIONS.length
  const lockedCount = view.interview.filter((a) => a.locked).length

  const pagesList = (
    <details className="mt-3 text-[14px]">
      <summary className="cursor-pointer" style={{ color: C.blue }}>The {okPages.length} pages we read</summary>
      <ul className="mt-2 grid gap-1">
        {view.pages.map((p, i) => (
          <li key={`${i}-${p.url}`} style={{ color: C.muted }}>
            <a href={p.url} target="_blank" rel="noopener noreferrer nofollow" className="hover:underline" style={{ color: C.body }}>{pathOf(p.url)}</a>
            {p.title && <> · {p.title}</>}
            {!(p.status >= 200 && p.status < 300) && <> · {p.status ? `HTTP ${p.status}` : "didn't load"}</>}
          </li>
        ))}
      </ul>
    </details>
  )

  return (
    <div>
      <SectionHeading
       eyebrow=""
        title={`We asked AI ${n} questions a buyer would ask, using only your website.`}
        intro={<>AI answered only from the text on your pages, as a crawler sees it before JavaScript runs. Every answer links to the quote it came from.{pagesList}</>}
      />

      {(status === "pending" || status === "running") && (
        <div className="rounded-[10px] p-6 flex items-center gap-3" style={C.card} aria-live="polite">
          <Loader2 className="h-5 w-5 animate-spin" style={{ color: C.blue }} aria-hidden="true" />
          <p className="text-[15px]" style={{ color: C.body }}>Asking AI {n} buyer questions about your site. This usually takes under a minute.</p>
        </div>
      )}

      {status === "failed" && (
        <div className="rounded-[10px] p-6" style={C.card}>
          <p className="text-[15px] font-medium" style={{ color: C.ink }}>Couldn&apos;t check</p>
          <p className="text-[14px] mt-1" style={{ color: C.muted }}>
            {view.moduleNotes.interview === "no_text"
              ? "We couldn't get usable text from your pages without running JavaScript, so AI has nothing to read. See the technical report below."
              : view.moduleNotes.interview === "budget"
                ? "We've reached today's limit for AI analysis. Your technical report is below; please try the buyer interview again tomorrow."
                : "The AI analysis didn't complete. This is usually temporary."}
          </p>
          {view.moduleNotes.interview === "error" && (
            <button type="button" onClick={onRetry} className="mt-3 inline-flex h-9 items-center gap-1.5 rounded px-3 text-[14px] font-medium" style={{ border: `1px solid ${C.line}`, color: C.ink }}>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />Try again
            </button>
          )}
        </div>
      )}

      {status === "done" && (
        <>
          {u.errors > 0 && (
            <p className="text-[14px] mb-4" style={{ color: C.muted }}>
              {u.errors} question{u.errors === 1 ? "" : "s"} couldn&apos;t be evaluated and {u.errors === 1 ? "isn't" : "aren't"} counted in the summary.
            </p>
          )}
          <ul className="grid grid-cols-1 md:grid-cols-2 items-start gap-4">
            {orderAnswers(view.interview).map((a) => <AnswerCard key={a.questionId} a={a} pagesRead={okPages.length} onUnlock={onUnlock} />)}
          </ul>
          {lockedCount > 0 && (
            <div className="mt-4 rounded-[10px] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3" style={{ backgroundColor: C.ink }}>
              <p className="text-[14px]" style={{ color: "#fff" }}>
                <span className="font-medium">{lockedCount} more answers</span>, with what&apos;s missing and how to fix each one.
              </p>
              <button type="button" onClick={onUnlock} className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded px-4 text-[14px] font-medium" style={{ backgroundColor: "#fff", color: C.ink }}>
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />Unlock full report
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
