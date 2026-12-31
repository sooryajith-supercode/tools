"use client"

import { useEffect, useId, useState } from "react"
import { Loader2, RotateCcw } from "lucide-react"
import { buildCrawlReport } from "@/lib/crawl-data"
import type { CheckResult, AccessIssue, CrawlReport } from "@/lib/crawl-data"

type Row = {
  name: string
  domain: string
  state: "loading" | "done" | "error"
  score?: number
  grade?: CrawlReport["grade"]
}

// Box colours: brand blue with white text
const BLUE = "#1A2CF0"
const MUTED = "rgba(255,255,255,0.78)"
const LINE = "rgba(255,255,255,0.2)"

const GRADE_COLOR: Record<CrawlReport["grade"], { bg: string; fg: string }> = {
  A: { bg: "#E8F6EC", fg: "#2E8A4C" },
  B: { bg: "#E8F6EC", fg: "#2E8A4C" },
  C: { bg: "#FDEFD3", fg: "#8A5A00" },
  D: { bg: "#FDE7E7", fg: "#B42318" },
  F: { bg: "#FDE7E7", fg: "#B42318" },
}

/**
 * Right-hand box on the report: finds the site's competitors (/api/competitors)
 * then scores each one with the same audit (/api/check-site).
 * Results are shown only to the visitor who ran the scan; nothing is stored or shared.
 */
export function CompetitorsPanel({ url, score, grade }: { url: string; score: number; grade: CrawlReport["grade"] }) {
  const hostname = new URL(url).hostname.replace(/^www\./, "")
  const [phase, setPhase] = useState<"finding" | "ready" | "empty">("finding")
  const [rows, setRows] = useState<Row[]>([])
  const [attempt, setAttempt] = useState(0)
  const [country, setCountry] = useState("")

  function retry() {
    setPhase("finding")
    setRows([])
    setAttempt((n) => n + 1)
  }

  useEffect(() => {
    // Fresh state per scan comes from the parent's key={url}, so nothing to reset here
    let cancelled = false

    ;(async () => {
      try {
        const res = await fetch(`/api/competitors?url=${encodeURIComponent(hostname)}`)
        const data: { competitors?: { name: string; domain: string }[]; location?: { city: string; country: string } | null } =
          res.ok ? await res.json() : {}
        const found = data.competitors ?? []
        if (cancelled) return
        setCountry(data.location?.country ?? "")
        if (found.length === 0) { setPhase("empty"); return }

        setRows(found.map((c) => ({ ...c, state: "loading" })))
        setPhase("ready")

        // Score every competitor in parallel; each row fills in as its scan finishes
        await Promise.all(found.map(async (c) => {
          try {
            const r = await fetch(`/api/check-site?url=${encodeURIComponent(`https://${c.domain}`)}`)
            if (!r.ok) throw new Error()
            const d: { checks: CheckResult[]; access?: AccessIssue } = await r.json()
            const report = buildCrawlReport(`https://${c.domain}`, d.checks, d.access)
            // A site that blocked us can't be scored fairly, so don't show a number for it
            const next: Partial<Row> = report.access ? { state: "error" } : { state: "done", score: report.score, grade: report.grade }
            if (!cancelled) setRows((prev) => prev.map((row) => row.domain === c.domain ? { ...row, ...next } : row))
          } catch {
            if (!cancelled) setRows((prev) => prev.map((row) => row.domain === c.domain ? { ...row, state: "error" } : row))
          }
        }))
      } catch {
        if (!cancelled) setPhase("empty")
      }
    })()

    return () => { cancelled = true }
  }, [hostname, attempt])

  const scored = rows.filter((r) => r.state === "done")
  const allDone = rows.length > 0 && rows.every((r) => r.state !== "loading")
  const rank = 1 + scored.filter((r) => (r.score ?? 0) > score).length

  return (
    <aside
      className="md:col-span-2 lg:col-span-1"
      style={{ backgroundColor: BLUE, color: "#fff" }}
      aria-labelledby="competitors-title"
    >
      <div className="p-7 flex flex-col h-full">
        <div className="flex items-center gap-2 mb-1">
          <CompetitorsIcon className="h-8 w-8 shrink-0" />
          <p id="competitors-title" className="text-[15px] font-medium" style={{ color: "#fff" }}>Your competitors</p>
        </div>
        <p className="text-[12px] mb-5" style={{ color: MUTED }}>{country ? `Companies based in ${country} · same audit, run live` : "Same audit, run live on similar sites"}</p>

        {phase === "empty" ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-10">
            <p className="text-5 mb-4" style={{ color: MUTED }}>We couldn&apos;t find close competitors for {hostname} right now.</p>
            <button
              type="button"
              onClick={retry}
              className="inline-flex h-9 items-center gap-1.5 rounded px-4 text-5 font-medium transition-opacity hover:opacity-85"
              style={{ backgroundColor: "#fff", color: BLUE }}
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Try again
            </button>
          </div>
        ) : phase === "finding" ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-10">
            <Loader2 className="h-5 w-5 animate-spin mb-3" style={{ color: "#fff" }} />
            <p className="text-5" style={{ color: MUTED }}>Finding sites like {hostname}…</p>
          </div>
        ) : (
          <>
            <ul>
              <ScoreRow label={hostname} sub="You" score={score} grade={grade} highlight />
              {rows.map((r) => (
                <ScoreRow
                  key={r.domain}
                  label={r.domain}
                  sub={r.name}
                  score={r.score}
                  grade={r.grade}
                  state={r.state}
                  diff={r.state === "done" ? (r.score ?? 0) - score : undefined}
                />
              ))}
            </ul>

            {allDone && scored.length > 0 && (
              <p className="text-[14px] mt-5 pt-4" style={{ borderTop: `1px solid ${LINE}`, color: "#fff" }}>
                You rank <span className="font-medium">{rank} of {scored.length + 1}</span>
                {rank === 1 ? " - ahead of these competitors." : ". Fixing the issues in your report can move you up."}
              </p>
            )}

            <p className="text-[11px] leading-[16px] mt-auto pt-6" style={{ color: "rgba(255,255,255,0.65)" }}>
              Competitors are suggested by AI and may not be exact. Scores are automated results from public pages, checked {new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}.
            </p>
          </>
        )}
      </div>
    </aside>
  )
}

function ScoreRow({ label, sub, score, grade, state = "done", diff, highlight }: {
  label: string
  sub: string
  score?: number
  grade?: CrawlReport["grade"]
  state?: Row["state"]
  diff?: number
  highlight?: boolean
}) {
  const g = grade ? GRADE_COLOR[grade] : null
  return (
    <li
      className={`flex items-center gap-3 py-3 ${highlight ? "rounded-md px-3 -mx-3" : ""}`}
      style={highlight ? { backgroundColor: "rgba(255,255,255,0.14)" } : { borderBottom: `1px solid ${LINE}` }}
    >
      <div className="flex-1 min-w-0">
        <p className="text-[14px] font-medium truncate" style={{ color: "#fff" }}>{label}</p>
        <p className="text-[12px] truncate" style={{ color: MUTED }}>
          {sub}
          {diff !== undefined && diff !== 0 && (
            <span style={{ color: "#fff" }}> · {diff > 0 ? `▲ ${diff} ahead of you` : `▼ ${-diff} behind you`}</span>
          )}
        </p>
      </div>
      {state === "loading" ? (
        <Loader2 className="h-4 w-4 animate-spin shrink-0" style={{ color: MUTED }} aria-label="Scoring" />
      ) : state === "error" ? (
        <span className="text-[12px] shrink-0" style={{ color: MUTED }}>Couldn&apos;t check</span>
      ) : (
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[16px] font-medium tabular-nums" style={{ color: "#fff" }}>{score}</span>
          {g && <span className="rounded px-1.5 py-0.5 text-[12px] font-medium" style={{ backgroundColor: g.bg, color: g.fg }}>{grade}</span>}
        </div>
      )}
    </li>
  )
}

// Three people on descending podium bars with a magnifying glass in front.
// The mask cuts a gap around the magnifier so it reads clearly at small sizes; colour follows currentColor.
function CompetitorsIcon({ className }: { className?: string }) {
  const maskId = useId()
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <defs>
        <mask id={maskId}>
          <rect width="24" height="24" fill="#fff" />
          <circle cx="8.6" cy="15.6" r="4.9" fill="#000" />
          <line x1="5.9" y1="18.3" x2="1.4" y2="22.8" stroke="#000" strokeWidth="3.1" strokeLinecap="round" />
        </mask>
      </defs>
      <g mask={`url(#${maskId})`}>
        <circle cx="7.4" cy="2.5" r="1.45" />
        <path d="M4.9 6a2.5 2.1 0 0 1 5 0z" />
        <rect x="5.5" y="6.6" width="3.8" height="9" />
        <circle cx="12.9" cy="6" r="1.4" />
        <path d="M10.5 9.4a2.5 2.1 0 0 1 5 0z" />
        <rect x="11.1" y="10" width="3.8" height="8.9" />
        <circle cx="18.6" cy="9.6" r="1.4" />
        <path d="M16.1 13.1a2.5 2.1 0 0 1 5 0z" />
        <rect x="16.8" y="13.7" width="3.6" height="5.2" />
      </g>
      <circle cx="8.6" cy="15.6" r="3.7" fill="none" stroke="currentColor" strokeWidth="1.25" />
      <line x1="5.9" y1="18.3" x2="1.6" y2="22.6" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  )
}
