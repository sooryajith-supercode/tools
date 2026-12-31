"use client"

import { Check, ChevronDown, ExternalLink, Loader2, Lock, RotateCcw, X } from "lucide-react"
import { MENTION_TYPE_LABEL, MENTIONS } from "@/lib/v3/config"
import { MENTIONS_PLANNED } from "@/lib/v3/summary"
import type { ReportView, ViewMention } from "@/lib/v3/types"
import { C, Pill, SectionHeading } from "@/components/v3/ui"

/**
 * Module 2, part A: who AI names. Unbranded buyer questions, asked with Google Search on.
 * Free: the questions, whether each answer named the company, and the companies named.
 * Unlocked: the full answers and their sources.
 */

/** Gemini answers in Markdown; show it as plain text with simple bullets */
function plain(md: string): string {
  return md
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^\s*[*-]\s+/gm, "• ")
    .replace(/\[(\d+(?:,\s*\d+)*)\]/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
}

function MentionCard({ m, domain, onUnlock }: { m: ViewMention; domain: string; onUnlock: () => void }) {
  const pill = m.status === "error"
    ? <Pill tone="muted">No answer returned</Pill>
    : m.mentioned
      ? <Pill tone="good" icon={<Check className="h-3 w-3" aria-hidden="true" />}>Your site is in the answer{m.cited ? " and cited as a source" : ""}</Pill>
      : <Pill tone="bad" icon={<X className="h-3 w-3" aria-hidden="true" />}>Your site isn&apos;t in the answer</Pill>

  const named = m.locked ? [] : m.companies.filter((c) => c.kind === "vendor").map((c) => c.name)

  return (
    <li className="rounded-[10px]" style={C.card}>
      <details className="group">
        <summary className="flex cursor-pointer list-none items-start gap-3 rounded-[10px] p-5 [&::-webkit-details-marker]:hidden focus-visible:outline-2 focus-visible:outline-offset-2" style={{ outlineColor: C.blue }}>
          <span className="min-w-0 flex-1">
            <span className="block text-[16px] font-semibold leading-snug" style={{ color: C.ink }}>“{m.question}”</span>
            <span className="mt-1 block text-[13px]" style={{ color: C.faint }}>
              {MENTION_TYPE_LABEL[m.type]}
            </span>
            <span className="mt-2.5 flex">{pill}</span>
          </span>
          <ChevronDown className="mt-0.5 h-5 w-5 shrink-0 transition-transform group-open:rotate-180" style={{ color: C.faint }} aria-hidden="true" />
        </summary>
        <div className="px-5 pb-5 -mt-1">
          {m.status === "error" ? (
            <p className="text-[14px]" style={{ color: C.muted }}>This question didn&apos;t get an answer, so it isn&apos;t counted.</p>
          ) : m.locked ? (
            <button type="button" onClick={onUnlock} className="w-full text-left rounded px-3 py-2.5 flex items-center gap-2 text-[14px] transition-opacity hover:opacity-80" style={{ backgroundColor: "#F2F5FD", color: "#1F2A44" }}>
              <Lock className="h-3.5 w-3.5 shrink-0" style={{ color: C.blue }} aria-hidden="true" />
              {m.engine.endsWith("-no-search") ? "Unlock to read AI's full answer" : "Unlock to read AI's full answer and the sources it used"}
            </button>
          ) : (
            <>
              {named.length > 0 && (
                <p className="text-[13px] mb-2" style={{ color: C.muted }}>
                  <span className="font-medium" style={{ color: C.ink }}>Named: </span>{named.join(", ")}
                </p>
              )}
              <p className="text-[14px] whitespace-pre-line" style={{ color: C.body, lineHeight: 1.6 }}>{plain(m.answer)}</p>
              {m.sources.length > 0 && (
                <div className="mt-3">
                  <p className="text-[12px] font-medium mb-1" style={{ color: C.muted }}>Sources AI used</p>
                  <ul className="flex flex-wrap gap-x-3 gap-y-1">
                    {m.sources.map((src, i) => {
                      const own = src.title.replace(/^www\./, "").toLowerCase().endsWith(domain)
                      return (
                        <li key={i}>
                          <a href={src.url} target="_blank" rel="noopener noreferrer nofollow" className="inline-flex items-center gap-1 text-[12px] hover:underline" style={{ color: own ? C.green : C.blue, fontWeight: own ? 600 : 400 }}>
                            {src.title || "source"}<ExternalLink className="h-3 w-3" aria-hidden="true" />
                          </a>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              )}
            </>
          )}
        </div>
      </details>
    </li>
  )
}

export function AiMentions({ view, onUnlock, onRetry }: { view: ReportView; onUnlock: () => void; onRetry: () => void }) {
  const status = view.modules.mentions
  const s = view.summary.mentions
  const note = view.moduleNotes.mentions
  const asked = view.mentionsAskedAt
    ? new Date(view.mentionsAskedAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
    : null
  const max = Math.max(1, ...view.companiesNamed.map((c) => c.count))
  const lockedCount = view.mentions.filter((m) => m.locked && m.status === "ok").length
  const used = [...new Set(view.mentions.filter((x) => x.status === "ok").map((x) => x.engine))]
  const engines = (used.length ? used : [...MENTIONS.engines]).map((e) => MENTIONS.engineLabel[e] ?? e).join(" and ")
  const noWeb = used.length > 0 && used.every((e) => e.endsWith("-no-search"))
  const p = view.profile
  const who = p ? [p.industry || p.category, p.regions.length ? `in ${p.regions.slice(0, 3).join(", ")}` : ""].filter(Boolean).join(" ") : ""

  return (
    <div>
      <SectionHeading
      eyebrow=""
        title="Common questions buyers ask AI. Does your site show up?"
        intro={<>From your industry and target markets{who && <> (<strong style={{ color: C.ink }}>{who}</strong>)</>}, we wrote {MENTIONS_PLANNED / MENTIONS.engines.length} questions a buyer looking for what you sell would ask, without naming you, and asked {engines}. Then we checked whether each answer included your site.</>}
      />

      {status === "pending" && view.modules.interview === "failed" && (
        <div className="rounded-[10px] p-6" style={C.card}>
          <p className="text-[15px] font-medium" style={{ color: C.ink }}>Not checked yet</p>
          <p className="text-[14px] mt-1" style={{ color: C.muted }}>We write these questions from what your site says you sell, so this runs once the buyer interview above completes.</p>
        </div>
      )}

      {(status === "running" || (status === "pending" && view.modules.interview !== "failed")) && (
        <div className="rounded-[10px] p-6 flex items-center gap-3" style={C.card} aria-live="polite">
          <Loader2 className="h-5 w-5 animate-spin" style={{ color: C.blue }} aria-hidden="true" />
          <p className="text-[15px]" style={{ color: C.body }}>
            {status === "pending" && view.modules.interview !== "done"
              ? "Waiting for the buyer interview to work out what you sell…"
              : `Asking AI ${MENTIONS_PLANNED} buyer questions. This takes a minute or two.`}
          </p>
        </div>
      )}

      {status === "failed" && (
        <div className="rounded-[10px] p-6" style={C.card}>
          <p className="text-[15px] font-medium" style={{ color: C.ink }}>Couldn&apos;t check</p>
          <p className="text-[14px] mt-1" style={{ color: C.muted }}>
            {note === "no_profile"
              ? "We need to know what you sell before we can write buyer questions, and the buyer interview couldn't work that out."
              : note === "budget"
                ? "We've reached today's limit for AI analysis. Please try again tomorrow."
                : "The AI search didn't complete. This is usually temporary."}
          </p>
          {note === "error" && (
            <button type="button" onClick={onRetry} className="mt-3 inline-flex h-9 items-center gap-1.5 rounded px-3 text-[14px] font-medium" style={{ border: `1px solid ${C.line}`, color: C.ink }}>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />Try again
            </button>
          )}
        </div>
      )}

      {status === "done" && (
        <>
          <div className="rounded-[10px] px-5 py-4 mb-4 flex flex-wrap items-baseline gap-x-3 gap-y-1" style={{ backgroundColor: s.named > 0 ? "#ECF8F0" : "#FDF0F0" }}>
            <p className="text-[22px] font-semibold tabular-nums" style={{ color: s.named > 0 ? C.green : "#B42318" }}>{s.named} of {s.valid}</p>
            <p className="text-[15px]" style={{ color: C.ink }}>
              {s.named === 0 ? "AI answers included your site. Buyers asking these questions won't find you yet." : s.named === s.valid ? "AI answers included your site. Nice." : "AI answers included your site."}
            </p>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-2 items-start gap-4">
            {view.mentions.map((m, i) => <MentionCard key={i} m={m} domain={view.domain} onUnlock={onUnlock} />)}
          </ul>

          {/* Companies named */}
          <div className="rounded-[10px] p-5 sm:p-6 mt-4" style={C.card}>
            <p className="text-[15px] font-semibold mb-1" style={{ color: C.ink }}>Companies AI named</p>
            <p className="text-[13px] mb-4" style={{ color: C.faint }}>Number of the {s.valid} answers that named each company. Directories and review sites are left out.</p>
            <ol className="grid gap-2">
              {view.companiesNamed.map((c) => (
                <li key={`${c.name}-${c.domain}`} className="grid grid-cols-[minmax(0,180px)_1fr_auto] sm:grid-cols-[minmax(0,240px)_1fr_auto] items-center gap-3">
                  <span className="text-[14px] truncate" style={{ color: C.ink, fontWeight: c.isYou ? 600 : 400 }}>
                    {c.name}{c.isYou && " (you)"}
                  </span>
                  <span className="h-2 rounded-full" style={{ backgroundColor: "#ECEEF1" }} aria-hidden="true">
                    <span className="block h-2 rounded-full" style={{ width: `${(c.count / max) * 100}%`, backgroundColor: c.isYou ? C.blue : "#9AA1AD" }} />
                  </span>
                  <span className="text-[13px] tabular-nums" style={{ color: C.muted }}>{c.count}</span>
                </li>
              ))}
            </ol>
          </div>


          {lockedCount > 0 && (
            <div className="mt-4 rounded-[10px] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3" style={{ backgroundColor: C.ink }}>
              <p className="text-[14px]" style={{ color: "#fff" }}>
                <span className="font-medium">Read all {lockedCount} answers</span>{noWeb ? " to see why AI picked these companies." : " and the sources AI used to pick these companies."}
              </p>
              <button type="button" onClick={onUnlock} className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded px-4 text-[14px] font-medium" style={{ backgroundColor: "#fff", color: C.ink }}>
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />Unlock full report
              </button>
            </div>
          )}

          <p className="text-[13px] mt-4" style={{ color: C.faint }}>
            Based on {s.valid} answers collected{asked && ` on ${asked}`}.
            {noWeb && " These answers come from what the model already knows, without a live web search, so recent changes to your site won't show up yet."}
            {" "}AI answers vary between runs, and may differ from what you see in the ChatGPT or Gemini app.
          </p>
        </>
      )}
    </div>
  )
}
