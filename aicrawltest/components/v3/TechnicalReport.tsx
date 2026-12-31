"use client"

import { useEffect, useRef, useState } from "react"
import { AlertTriangle, Check, ChevronDown, ClipboardCopy, Info, Lock, Minus, ShieldAlert, X } from "lucide-react"
import { issuesToMarkdown } from "@/lib/v3/markdown"
import type { ReportView, TechnicalCheck, TechnicalSeverity } from "@/lib/v3/types"
import { C, Pill, SectionHeading, type Tone } from "@/components/v3/ui"

/**
 * Module 4: Technical report. Grouped by severity; only failed and warning checks show by
 * default, passed checks collapse into "n checks passed". Plain language first, technical
 * detail on expand. The 0-100 score and grade live here, not in the page headline.
 */

const GROUPS: { severity: TechnicalSeverity; title: string; intro: string }[] = [
  { severity: "critical", title: "Critical", intro: "AI can't reach or read important content." },
  { severity: "important", title: "Important", intro: "AI can read it, but may misunderstand it or miss pages." },
  { severity: "optional", title: "Optional", intro: "Limited or no proven effect today. These don't affect your score." },
]

const OWNER = { marketing: "Marketing", development: "Development", infrastructure: "Infrastructure" } as const

function statusMeta(c: TechnicalCheck): { tone: Tone; label: string; icon: React.ReactNode } {
  switch (c.status) {
    case "fail": return { tone: "bad", label: "Issue", icon: <X className="h-3 w-3" aria-hidden="true" /> }
    case "warn": return { tone: "warn", label: "Needs work", icon: <AlertTriangle className="h-3 w-3" aria-hidden="true" /> }
    case "info": return { tone: "neutral", label: "For information", icon: <Info className="h-3 w-3" aria-hidden="true" /> }
    case "error": return { tone: "muted", label: "Not checked", icon: <Minus className="h-3 w-3" aria-hidden="true" /> }
    default: return { tone: "good", label: "Passed", icon: <Check className="h-3 w-3" aria-hidden="true" /> }
  }
}

const isOpenIssue = (c: TechnicalCheck) => c.status === "fail" || c.status === "warn" || (c.status === "info" && !!c.fix)

function IssueCard({ c }: { c: TechnicalCheck }) {
  const meta = statusMeta(c)
  return (
    <li className="rounded-[10px] p-5" style={C.card}>
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
        <p className="text-[16px] font-semibold" style={{ color: C.ink }}>{c.plainTitle}</p>
        <div className="flex gap-1.5 shrink-0">
          <Pill tone={meta.tone} icon={meta.icon}>{meta.label}</Pill>
          <Pill tone="muted">{OWNER[c.owner]}</Pill>
        </div>
      </div>
      <p className="text-[14px] mt-1.5" style={{ color: C.body, lineHeight: 1.6 }}>{c.impact}</p>
      {c.fix && (
        <p className="text-[14px] mt-3 rounded px-3 py-2 whitespace-pre-line" style={{ backgroundColor: "#F2F5FD", color: "#1F2A44", lineHeight: 1.6 }}>
          <span className="font-semibold">Fix: </span>{c.fix}
        </p>
      )}
      <details className="mt-3 text-[13px]">
        <summary className="cursor-pointer" style={{ color: C.muted }}>Technical detail</summary>
        <p className="mt-2" style={{ color: C.body }}><span className="font-medium">{c.technicalTitle}:</span> {c.evidence}</p>
      </details>
    </li>
  )
}

function Group({ severity, title, intro, checks, open, setOpen, headingRef }: {
  severity: TechnicalSeverity
  title: string
  intro: string
  checks: TechnicalCheck[]
  open: boolean
  setOpen: (v: boolean) => void
  headingRef?: React.Ref<HTMLHeadingElement>
}) {
  const issues = checks.filter(isOpenIssue)
  const passed = checks.filter((c) => c.status === "pass" || (c.status === "info" && !c.fix))
  const notChecked = checks.filter((c) => c.status === "error")
  const panelId = `tech-group-${severity}`
  return (
    <div className="rounded-[10px]" style={{ border: `1px solid ${C.softLine}` }}>
      <h4 ref={headingRef} tabIndex={-1} className="outline-none focus-visible:ring-2 rounded-[10px]">
        <button type="button" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen(!open)}
          className="w-full flex items-center justify-between gap-3 px-5 py-4 text-left">
          <span>
            <span className="text-[17px] font-semibold" style={{ color: C.ink }}>{title}</span>
            <span className="text-[14px] ml-2" style={{ color: C.muted }}>
              {issues.length > 0 ? `${issues.length} to fix` : "Nothing to fix"}
              {passed.length > 0 && ` · ${passed.length} passed`}
            </span>
            <span className="block text-[13px] mt-0.5" style={{ color: C.faint }}>{intro}</span>
          </span>
          <ChevronDown className="h-4 w-4 shrink-0 transition-transform" style={{ transform: open ? "rotate(180deg)" : undefined, color: C.muted }} aria-hidden="true" />
        </button>
      </h4>
      {open && (
        <div id={panelId} className="px-3 sm:px-5 pb-5">
          {issues.length > 0 && <ul className="grid gap-3">{issues.map((c) => <IssueCard key={c.id} c={c} />)}</ul>}
          {passed.length > 0 && (
            <details className="mt-3 text-[14px]">
              <summary className="cursor-pointer" style={{ color: C.muted }}>{passed.length} check{passed.length === 1 ? "" : "s"} passed</summary>
              <ul className="mt-2 grid gap-1.5">
                {passed.map((c) => (
                  <li key={c.id} className="flex items-start gap-2" style={{ color: C.body }}>
                    <Check className="h-4 w-4 mt-0.5 shrink-0" style={{ color: C.green }} aria-hidden="true" />
                    <span>{c.plainTitle} <span style={{ color: C.faint }}>· {c.evidence}</span></span>
                  </li>
                ))}
              </ul>
            </details>
          )}
          {notChecked.length > 0 && (
            <details className="mt-2 text-[14px]">
              <summary className="cursor-pointer" style={{ color: C.muted }}>{notChecked.length} couldn&apos;t be checked</summary>
              <ul className="mt-2 grid gap-1.5">
                {notChecked.map((c) => <li key={c.id} style={{ color: C.body }}>{c.technicalTitle} <span style={{ color: C.faint }}>· {c.evidence}</span></li>)}
              </ul>
            </details>
          )}
        </div>
      )}
    </div>
  )
}

export function TechnicalReport({ view, focusCritical, onUnlock }: { view: ReportView; focusCritical: number; onUnlock: () => void }) {
  const tech = view.technical
  const criticalRef = useRef<HTMLHeadingElement>(null)
  const [open, setOpen] = useState<Record<TechnicalSeverity, boolean | null>>({ critical: null, important: null, optional: null })
  const [copied, setCopied] = useState(false)
  // Value of focusCritical when the reader last toggled the Critical group themselves
  const [criticalToggledAt, setCriticalToggledAt] = useState(0)

  // The summary's critical count was clicked: the group opens (see isOpen) and focus moves to it
  useEffect(() => {
    if (!focusCritical) return
    requestAnimationFrame(() => {
      criticalRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })
      criticalRef.current?.focus({ preventScroll: true })
    })
  }, [focusCritical])

  const access = tech?.access
  const accessBanner = access && (
    <div className="mb-5 rounded-[8px] px-5 py-4 flex items-start gap-3" style={{ backgroundColor: "#FFF6E5", border: "1px solid #F6DFB0" }} role="status">
      <ShieldAlert className="h-5 w-5 shrink-0 mt-0.5" style={{ color: "#B7791F" }} aria-hidden="true" />
      <p className="text-[14px]" style={{ color: C.body, lineHeight: 1.6 }}>
        <span className="font-medium" style={{ color: C.ink }}>{view.domain} refused our crawler ({[access.provider, access.status ? `HTTP ${access.status}` : "no response"].filter(Boolean).join(", ")}).</span>{" "}
        AI crawlers are most likely refused the same way. Checks that couldn&apos;t run are marked &ldquo;Not checked&rdquo; and left out of the score.
      </p>
    </div>
  )

  const heading = (
    <SectionHeading eyebrow="" title="Is anything technical stopping AI?"
      intro="The checks that decide whether AI tools can reach, read and understand your pages, ordered by how much they matter." />
  )

  if (!tech) {
    return <div>{heading}<p className="text-[15px]" style={{ color: C.muted }}>Running technical checks…</p></div>
  }

  if (tech.locked) {
    return (
      <div>
        {heading}
        {accessBanner}
        <div className="rounded-[10px]" style={{ border: `1px solid ${C.softLine}` }}>
          <h4 ref={criticalRef} tabIndex={-1} className="px-5 pt-4 text-[17px] font-semibold outline-none focus-visible:ring-2" style={{ color: C.ink }}>
            Critical <span className="text-[14px] font-normal" style={{ color: C.muted }}>{tech.critical.length > 0 ? `${tech.critical.length} to fix` : "Nothing to fix"}</span>
          </h4>
          <ul className="px-5 py-3 grid gap-2">
            {tech.critical.map((c) => (
              <li key={c.id} className="flex items-start gap-2 text-[15px]" style={{ color: C.ink }}>
                <X className="h-4 w-4 mt-0.5 shrink-0" style={{ color: "#A3201A" }} aria-hidden="true" />{c.plainTitle}
              </li>
            ))}
            {tech.critical.length === 0 && <li className="text-[14px]" style={{ color: C.muted }}>No critical issues found.</li>}
          </ul>
        </div>
        <div className="mt-4 rounded-[10px] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3" style={{ backgroundColor: C.ink }}>
          <p className="text-[14px]" style={{ color: "#fff" }}>
            <span className="font-medium">Full technical report:</span>{" "}
            {tech.counts.important + tech.counts.optional > 0
              ? `${tech.counts.important} important and ${tech.counts.optional} optional improvements, your score, and the exact fix for each.`
              : "your score and every check we ran, with the evidence behind each."}
          </p>
          <button type="button" onClick={onUnlock} className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded px-4 text-[14px] font-medium" style={{ backgroundColor: "#fff", color: C.ink }}>
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />Unlock full report
          </button>
        </div>
      </div>
    )
  }

  const bySeverity = (s: TechnicalSeverity) => tech.checks.filter((c) => c.severity === s)
  const openIssues = tech.checks.filter((c) => c.status === "fail" || c.status === "warn")
  const isOpen = (s: TechnicalSeverity) =>
    (s === "critical" && focusCritical > criticalToggledAt) || (open[s] ?? (s !== "optional" && bySeverity(s).some(isOpenIssue)))

  function copyForDeveloper() {
    if (!tech || tech.locked) return
    navigator.clipboard.writeText(issuesToMarkdown(view.domain, view.scannedAt, tech.checks))
      .then(() => { setCopied(true); setTimeout(() => setCopied(false), 3000) })
      .catch(() => {})
  }

  return (
    <div>
      {heading}
      {accessBanner}
      <div className="mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-[15px]" style={{ color: C.body }}>
          Technical readiness score: <span className="font-semibold" style={{ color: C.ink }}>{tech.score}/100</span> · Grade {tech.grade}
          <span className="block text-[13px]" style={{ color: C.faint }}>A high score means AI can read your site. It doesn&apos;t mean your pages answer buyers&apos; questions.</span>
        </p>
        {openIssues.length > 0 && (
          <button type="button" onClick={copyForDeveloper} className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded px-3 text-[14px] font-medium transition-opacity hover:opacity-80" style={{ border: `1px solid ${C.line}`, color: C.ink, backgroundColor: "#fff" }}>
            {copied ? <><Check className="h-3.5 w-3.5" aria-hidden="true" />Copied {openIssues.length} issues</> : <><ClipboardCopy className="h-3.5 w-3.5" aria-hidden="true" />Copy for my developer</>}
          </button>
        )}
      </div>
      <div className="grid gap-3">
        {GROUPS.map((g) => (
          <Group key={g.severity} {...g} checks={bySeverity(g.severity)} open={isOpen(g.severity)}
            setOpen={(v) => {
              setOpen((o) => ({ ...o, [g.severity]: v }))
              if (g.severity === "critical") setCriticalToggledAt(focusCritical)
            }}
            headingRef={g.severity === "critical" ? criticalRef : undefined} />
        ))}
      </div>
    </div>
  )
}
