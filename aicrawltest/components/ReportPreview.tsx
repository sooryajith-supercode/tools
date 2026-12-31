"use client"

import { Check, AlertTriangle, Globe, Clock, X, Info, Minus, ShieldAlert, Lock } from "lucide-react"

import { useEffect, useRef, useState } from "react"
import type { ReactNode } from "react"
import type { CrawlReport } from "@/lib/crawl-data"

const PREVIEW_COUNT = 6
// Locked checks teased (blurred) under the preview before the visitor unlocks
const LOCKED_TEASE_COUNT = 4
const BLUE = "#2563EB"

// Point on a circle, angle in degrees measured clockwise from 3 o'clock (SVG coords)
function polar(cx: number, cy: number, r: number, deg: number) {
  const rad = (deg * Math.PI) / 180
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) }
}

function arcPath(cx: number, cy: number, r: number, start: number, end: number) {
  const a = polar(cx, cy, r, start)
  const b = polar(cx, cy, r, end)
  const large = end - start > 180 ? 1 : 0
  return `M ${a.x} ${a.y} A ${r} ${r} 0 ${large} 1 ${b.x} ${b.y}`
}

function ScoreGauge({ score }: { score: number }) {
  const cx = 70, cy = 70, r = 58
  const start = 135, sweep = 270
  const end = start + (sweep * score) / 100
  const knob = polar(cx, cy, r, end)
  return (
    <div className="relative mx-auto" style={{ width: 140, height: 140 }}>
      <svg viewBox="0 0 140 140" width="140" height="140" aria-hidden="true">
        <path d={arcPath(cx, cy, r, start, start + sweep)} fill="none" stroke="#E8EAF0" strokeWidth="8" strokeLinecap="round" />
        <path d={arcPath(cx, cy, r, start, end)} fill="none" stroke={BLUE} strokeWidth="8" strokeLinecap="round" />
        <circle cx={knob.x} cy={knob.y} r="6" fill="#fff" stroke="#0A0A0A" strokeWidth="2.5" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[44px] font-medium leading-none tracking-tight" style={{ color: "#0A0A0A" }}>{score}</span>
        <span className="text-[12px] mt-1" style={{ color: "#8A8F98" }}>out of 100</span>
      </div>
    </div>
  )
}

function MiniRing({ value, total, color }: { value: number; total: number; color: string }) {
  const r = 9, c = 2 * Math.PI * r
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" style={{ transform: "rotate(-90deg)" }}>
      <circle cx="12" cy="12" r={r} fill="none" stroke="#ECEDF1" strokeWidth="3" />
      <circle cx="12" cy="12" r={r} fill="none" stroke={color} strokeWidth="3" strokeLinecap="round"
        strokeDasharray={`${(value / total) * c} ${c}`} />
    </svg>
  )
}

const GRADE_META: Record<CrawlReport["grade"], { label: string; bg: string; fg: string; dot: string }> = {
  A: { label: "Excellent", bg: "#E8F6EC", fg: "#2E8A4C", dot: "#3BA55C" },
  B: { label: "Good", bg: "#E8F6EC", fg: "#2E8A4C", dot: "#3BA55C" },
  C: { label: "Moderate", bg: "#FDEFD3", fg: "#8A5A00", dot: "#E0A030" },
  D: { label: "Poor", bg: "#FDE8E8", fg: "#B42318", dot: "#E5484D" },
  F: { label: "Critical", bg: "#FDE8E8", fg: "#B42318", dot: "#E5484D" },
}

const STATUS_META = {
  pass: { label: "Pass", bg: "#E8F6EC", fg: "#2E8A4C", Icon: Check, iconColor: "#3BA55C" },
  warning: { label: "Warning", bg: "#FDEFD3", fg: "#8A5A00", Icon: AlertTriangle, iconColor: "#D08A10" },
  fail: { label: "Fail", bg: "#FDE8E8", fg: "#B42318", Icon: X, iconColor: "#E5484D" },
  info: { label: "Info", bg: "#EEF1F6", fg: "#3A3F47", Icon: Info, iconColor: "#5A606B" },
  skipped: { label: "Not checked", bg: "#F2F3F5", fg: "#6B7079", Icon: Minus, iconColor: "#8A8F98" },
} as const

// Display order: the access finding first, then problems before passes, skipped last.
// Leading with failures means the free preview shows what's wrong, which is the reason to unlock.
const SEVERITY = { fail: 0, warning: 1, info: 2, pass: 3, skipped: 4 } as const
function rank(c: CrawlReport["checks"][number]) {
  if (c.id === "login-wall") return -1
  return SEVERITY[c.status]
}

export function ReportPreview({ report, onUnlock, unlocked = false, footer, aside, heading }: {
  report: CrawlReport
  /** replaces "Results for: <host>" when the card sits under another report */
  heading?: ReactNode
  onUnlock: () => void
  /** once the visitor has unlocked, every check is listed inside the same card */
  unlocked?: boolean
  /** actions shown under the score once unlocked (copy link, new test) */
  footer?: ReactNode
  /** optional third column on the right (competitor comparison) */
  aside?: ReactNode
}) {
  const checks = [...report.checks].sort((a, b) => rank(a) - rank(b))
  const skipped = checks.filter((c) => c.status === "skipped").length
  const passed = checks.filter((c) => c.status === "pass").length
  const warnings = checks.filter((c) => c.status === "warning").length
  const failed = checks.filter((c) => c.status === "fail").length
  const preview = unlocked ? checks : checks.slice(0, PREVIEW_COUNT)
  const locked = unlocked ? [] : checks.slice(PREVIEW_COUNT)
  const issues = [
    failed > 0 && `${failed} failed check${failed === 1 ? "" : "s"}`,
    warnings > 0 && `${warnings} warning${warnings === 1 ? "" : "s"}`,
  ].filter(Boolean).join(" and ")
  const previewPassed = preview.filter((c) => c.status === "pass").length
  const previewTested = preview.filter((c) => c.status !== "skipped").length
  const grade = GRADE_META[report.grade]
  const hostname = new URL(report.url).hostname.replace(/^www\./, "")
  const scanned = new Date(report.scannedAt).toLocaleString("en-GB", {
    day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit",
  })

  // Show the floating unlock bar while the report card is on screen and the bar's resting spot is not
  const cardRef = useRef<HTMLDivElement>(null)
  const inlineBarRef = useRef<HTMLDivElement>(null)
  const [cardVisible, setCardVisible] = useState(false)
  const [inlineVisible, setInlineVisible] = useState(false)
  useEffect(() => {
    if (unlocked) return
    const watch = (el: Element | null, set: (v: boolean) => void) => {
      if (!el) return null
      const io = new IntersectionObserver(([entry]) => set(entry.isIntersecting))
      io.observe(el)
      return io
    }
    const observers = [watch(cardRef.current, setCardVisible), watch(inlineBarRef.current, setInlineVisible)]
    return () => observers.forEach((io) => io?.disconnect())
  }, [unlocked])
  const showFloating = !unlocked && cardVisible && !inlineVisible

  const unlockBar = (
    <div
      className="rounded-md px-4 py-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
      style={{ backgroundColor: "#0A0A0A", border: "1px solid rgba(255,255,255,0.15)", boxShadow: "0 12px 32px -8px rgba(10,10,10,0.45)" }}
    >
      <p className="text-[14px]" style={{ color: "#fff" }}>
        {issues
          ? <><span className="font-medium">{hostname} has {issues}.</span> See how to fix {failed + warnings === 1 ? "it" : "them"}{locked.length > 0 && `, plus ${locked.length} more checks`}.</>
          : `${locked.length} more checks in the full report`}
      </p>
      <button
        type="button"
        onClick={onUnlock}
        className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded px-4 text-3 font-medium transition-opacity hover:opacity-90"
        style={{ backgroundColor: "#fff", color: "#0A0A0A" }}
      >
        <Lock className="h-3.5 w-3.5" />
        Unlock full report
      </button>
    </div>
  )

  return (
    <section className="relative px-4 sm:px-6 pb-24" aria-labelledby="report-preview-title">
      {/* <div className="text-center mb-8">
        <p className="text-[11px] uppercase tracking-[0.12em] mb-3" style={{ fontFamily: "var(--font-geist-mono), monospace", color: "#3A3F47" }}>
          {unlocked ? "Full report" : "Report preview"}
        </p>
        <h2 id="report-preview-title" className="heading-2 mb-3 break-words" style={{ color: "#0A0A0A" }}>
          {heading ?? <>Results for: {hostname}</>}
        </h2>
        <p className="text-5 flex items-center justify-center gap-1.5" style={{ color: "#8A8F98" }}>
          <Clock className="h-3.5 w-3.5" />
          Scanned {scanned} · {checks.length} checks{skipped > 0 && ` · ${skipped} not checked`}
        </p>
      </div> */}

      {report.access && (
        <div
          className="max-w-[1220px] mx-auto mb-5 rounded-[8px] px-5 py-4 flex items-start gap-3"
          style={{ backgroundColor: "#FFF6E5", border: "1px solid #F6DFB0" }}
          role="status"
        >
          <ShieldAlert className="h-5 w-5 shrink-0 mt-0.5" style={{ color: "#B7791F" }} />
          <div>
            <p className="text-[15px] font-medium" style={{ color: "#0A0A0A" }}>
              {hostname} blocked our crawler ({[report.access.provider, report.access.status ? `HTTP ${report.access.status}` : "no response"].filter(Boolean).join(", ")})
            </p>
            <p className="text-[14px] leading-[22px] mt-1" style={{ color: "#5A606B" }}>
              AI crawlers like GPTBot and ClaudeBot are most likely being blocked the same way, which means AI can&apos;t read your content.
              {skipped > 0 && ` ${skipped} checks couldn't run, so they're marked “Not checked” and left out of your score.`}
            </p>
          </div>
        </div>
      )}

      <div
        ref={cardRef}
        className={`${aside ? "max-w-[1360px] lg:grid-cols-[300px_1fr_300px]" : "max-w-[1120px]"} mx-auto rounded-[10px] grid grid-cols-1 md:grid-cols-[320px_1fr] overflow-clip`}
        style={{ backgroundColor: "#fff", border: "1px solid #EEF0F3", boxShadow: "0 30px 80px -20px rgba(20,30,60,0.18)" }}
      >
        {/* Score */}
        <div className="md:border-r" style={{ borderColor: "#EEF0F3", backgroundColor: "#FCFCFD" }}>
        <div className="p-7 flex flex-col items-center text-center">
          <ScoreGauge score={report.score} />
          <span className="-mt-3 inline-flex items-center gap-1.5 rounded px-2 py-0.5 text-[12px] font-medium" style={{ backgroundColor: grade.bg, color: grade.fg }}>
            <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: grade.dot }} />
            Grade {report.grade}
          </span>
          <p className="text-lg font-medium mt-4 mb-3" style={{ color: "#0A0A0A" }}>{grade.label}</p>
          <p className="text-5 leading-relaxed mb-6" style={{ color: "#5A606B" }}>{report.summary}</p>
          <div className="w-full grid grid-cols-3 gap-2 pt-4 mt-auto" style={{ borderTop: "1px solid #EEF0F3" }}>
            {[
              { label: "Passed", value: passed, color: "#3BA55C" },
              { label: "Warnings", value: warnings, color: "#E0A030" },
              { label: "Failed", value: failed, color: "#E5484D" },
            ].map((s) => (
              <div key={s.label} className="flex items-center gap-1.5 text-left">
                <MiniRing value={s.value} total={Math.max(checks.length, 1)} color={s.color} />
                <div>
                  <p className="text-[12px] leading-none mb-1" style={{ color: "#6B7079" }}>{s.label}</p>
                  <p className="text-[15px] font-medium leading-none" style={{ color: "#0A0A0A" }}>{s.value}</p>
                </div>
              </div>
            ))}
          </div>
          {unlocked && footer && <div className="w-full mt-6">{footer}</div>}
        </div>
        </div>

        {/* Checks */}
        <div className={`p-6 sm:p-7 flex flex-col min-h-0 ${unlocked ? "max-h-[760px]" : ""}`}>
          <div className="flex items-center justify-between mb-3">
            <p className="text-[15px]" style={{ color: "#0A0A0A" }}>
              <span className="font-medium">{unlocked ? "All checks" : "Preview"}</span>
              <span style={{ color: "#8A8F98" }}> — {unlocked ? `${checks.length} checks` : `${preview.length} of ${checks.length} checks`}</span>
            </p>
            <p className="text-[12px] flex items-center gap-1" style={{ color: "#6B7079" }}>
              <Check className="h-3 w-3" />
              {previewPassed} of {skipped > 0 ? previewTested : preview.length} passed
              {skipped > 0 && <span style={{ color: "#8A8F98" }}>&nbsp;· {preview.length - previewTested} not checked</span>}
            </p>
          </div>

          <ul className={unlocked ? "report-scroll flex-1 min-h-0 overflow-y-auto -mr-3 pr-3" : undefined}>
            {preview.map((c) => {
              const st = STATUS_META[c.status]
              return (
                <li key={c.id} className="flex items-start gap-3 py-3.5" style={{ borderBottom: "1px solid #EEF0F3" }}>
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full" style={{ backgroundColor: st.bg }}>
                    <st.Icon className="h-3 w-3" style={{ color: st.iconColor }} />
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-0.5">
                      <span className="text-[15px] font-medium" style={{ color: "#0A0A0A" }}>{c.name}</span>
                      {c.isReal && (
                        <span className="inline-flex items-center gap-1 rounded px-1.5 py-px text-[12px] font-medium tracking-wide" style={{ border: "1px solid #DDE0E5", color: "#5A606B" }}>
                          <span className="h-1 w-1 rounded-full" style={{ backgroundColor: "#3BA55C" }} />
                          LIVE
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 text-[12px]" style={{ color: "#6B7079" }}>
                        <Globe className="h-3 w-3" />
                        {c.category}
                      </span>
                    </div>
                    <p className="text-5 leading-[20px]" style={{ color: "#5A606B" }}>{c.description}</p>
                    {unlocked && c.detail && (
                      <p className="text-5 leading-[20px] mt-1.5" style={{ color: "#3A3F47" }}>{c.detail}</p>
                    )}
                    {unlocked && c.recommendation && c.status !== "pass" && (
                      <p className="text-5 leading-[20px] mt-2 rounded px-2.5 py-1.5" style={{ backgroundColor: "#F2F5FD", color: "#1F2A44" }}>
                        <span className="font-medium">Fix: </span>{c.recommendation}
                      </p>
                    )}
                    {!unlocked && c.recommendation && c.status !== "pass" && (
                      <button
                        type="button"
                        onClick={onUnlock}
                        className="w-full text-left text-5 leading-[20px] mt-2 rounded px-2.5 py-1.5 flex items-center gap-1.5 transition-opacity hover:opacity-80"
                        style={{ backgroundColor: "#F2F5FD", color: "#1F2A44", cursor: "pointer" }}
                      >
                        <Lock className="h-3 w-3 shrink-0" style={{ color: "#1A2CF0" }} />
                        <span className="font-medium shrink-0">Fix:</span>
                        {/* placeholder text, so the real fix isn't in the page before unlocking */}
                        <span aria-hidden="true" className="truncate select-none" style={{ filter: "blur(4px)" }}>
                          Update this on your site so AI crawlers can read it properly
                        </span>
                        <span className="sr-only">Unlock to see how to fix this</span>
                      </button>
                    )}
                  </div>
                  <span className="shrink-0 rounded px-2 py-0.5 text-[12px] font-medium" style={{ backgroundColor: st.bg, color: st.fg }}>
                    {st.label}
                  </span>
                </li>
              )
            })}
          </ul>

          {locked.length > 0 && (
            <ul
              aria-hidden="true"
              className="relative"
              style={{ maskImage: "linear-gradient(to bottom, #000 40%, transparent)", WebkitMaskImage: "linear-gradient(to bottom, #000 40%, transparent)" }}
            >
              {locked.slice(0, LOCKED_TEASE_COUNT).map((c) => {
                const st = STATUS_META[c.status]
                return (
                  <li key={c.id} className="flex items-start gap-3 py-3.5 select-none" style={{ borderBottom: "1px solid #EEF0F3" }}>
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full" style={{ backgroundColor: st.bg }}>
                      <st.Icon className="h-3 w-3" style={{ color: st.iconColor }} />
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span className="text-[15px] font-medium" style={{ color: "#0A0A0A", filter: "blur(5px)" }}>{c.name}</span>
                        <span className="inline-flex items-center gap-1 text-[12px]" style={{ color: "#6B7079" }}>
                          <Globe className="h-3 w-3" />
                          {c.category}
                        </span>
                      </div>
                      <div className="h-2.5 w-4/5 rounded" style={{ backgroundColor: "#EEF0F3" }} />
                    </div>
                    <span className="shrink-0 rounded px-2 py-0.5 text-[12px] font-medium" style={{ backgroundColor: st.bg, color: st.fg }}>
                      {st.label}
                    </span>
                  </li>
                )
              })}
            </ul>
          )}

          {/* Resting place of the unlock bar, at the end of the checks */}
          {!unlocked && <div ref={inlineBarRef} className="mt-auto pt-6">{unlockBar}</div>}
        </div>

        {aside}
      </div>

      {/* Floating copy of the unlock bar: fixed to the bottom of the screen while the report card is
          on screen but the bar's own spot isn't, so the button is always in view. Fixed positioning
          works in every browser regardless of the layout around it (CSS sticky did not). */}
      {!unlocked && (
        <div
          className="fixed inset-x-0 bottom-4 z-40 px-4 transition-all duration-300"
          style={{
            opacity: showFloating ? 1 : 0,
            transform: showFloating ? "translateY(0)" : "translateY(16px)",
            pointerEvents: showFloating ? "auto" : "none",
          }}
          aria-hidden={!showFloating}
        >
          <div className="mx-auto max-w-[880px]">{unlockBar}</div>
        </div>
      )}
    </section>
  )
}
