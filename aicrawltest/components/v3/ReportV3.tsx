"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { Check, Clock, Link2, Lock, RotateCcw } from "lucide-react"
import { AccessDialog } from "@/components/v3/AccessDialog"
import { SummaryPanel } from "@/components/v3/SummaryPanel"
import { BuyerInterview } from "@/components/v3/BuyerInterview"
import { TechnicalReport } from "@/components/v3/TechnicalReport"
import { AiMentions } from "@/components/v3/AiMentions"
import { BusinessProfile } from "@/components/v3/BusinessProfile"
import { InterviewLoader } from "@/components/v3/InterviewLoader"
import { ClosingCta } from "@/components/v3/ClosingCta"
import { ReportPreview } from "@/components/ReportPreview"
import { buildCrawlReport } from "@/lib/crawl-data"
import { track } from "@/lib/analytics"
import { REVAMP_OPTIONS } from "@/lib/v3/config"
import type { LegacyResult, ReportView } from "@/lib/v3/types"
import { C } from "@/components/v3/ui"

/**
 * Report v3: one scrolling page answering three questions for a B2B buyer-facing site.
 * Cards load independently: the technical report arrives with the scan, the buyer interview
 * follows. Locked content is never sent to the browser; unlocking fetches it with a token.
 */

const SECTIONS = [
  { id: "interview", label: "Competition vs You" },
  { id: "mentions", label: "Common questions" },
  { id: "technical", label: "Technical report" },
] as const

const tokenKey = (id: string) => `v3-unlock:${id}`
const leadKey = (id: string) => `v3-lead:${id}`
const storage = {
  get(key: string) { try { return localStorage.getItem(key) } catch { return null } },
  set(key: string, value: string) { try { localStorage.setItem(key, value) } catch { /* private mode */ } },
}

async function api<T>(path: string, init: RequestInit & { token?: string | null } = {}): Promise<T> {
  const headers: Record<string, string> = { "Content-Type": "application/json" }
  if (init.token) headers.Authorization = `Bearer ${init.token}`
  const res = await fetch(path, { ...init, headers })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error((data as { error?: string }).error || "Something went wrong. Please try again.")
  return data as T
}

export function ReportV3({ url, onReset, access, requestedBy }: {
  url: string
  onReset?: () => void
  /** Access grant (verified email at the domain, or an approved request): unlock as soon as the report exists */
  access?: string
  /** This visitor asked for access and is waiting for approval */
  requestedBy?: string
}) {
  const [requested, setRequested] = useState(requestedBy ?? "")
  const [view, setView] = useState<ReportView | null>(null)
  const [error, setError] = useState("")
  const [showGate, setShowGate] = useState(false)
  const [askRevamp, setAskRevamp] = useState(false)
  const [revampDone, setRevampDone] = useState(false)
  const [copied, setCopied] = useState(false)
  const [focusCritical, setFocusCritical] = useState(0)
  const tokenRef = useRef<string | null>(null)
  const leadRef = useRef<string | null>(null)
  const viewed = useRef(new Set<string>())
  // Classic score card data for reports cached before it was stored with them
  const [fallbackLegacy, setFallbackLegacy] = useState<LegacyResult | null>(null)
  const needsLegacy = view !== null && view.legacy === null && view.technical !== null
  useEffect(() => {
    if (!needsLegacy) return
    let cancelled = false
    fetch(`/api/check-site?url=${encodeURIComponent(url)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d: LegacyResult | null) => { if (!cancelled && d?.checks) setFallbackLegacy(d) })
      .catch(() => {})
    return () => { cancelled = true }
  }, [needsLegacy, url])

  // Applies a server response; if we hold a token but got a locked view (a request started
  // before unlocking), fetch the unlocked one
  const apply = useCallback(async (next: ReportView) => {
    setView(next)
    if (!next.unlocked && tokenRef.current) {
      const fresh = await api<{ report: ReportView }>(`/api/v3/report/${next.id}`, { token: tokenRef.current }).catch(() => null)
      if (fresh) setView(fresh.report)
    }
  }, [])

  const runInterview = useCallback(async (id: string) => {
    setView((v) => v && { ...v, modules: { ...v.modules, interview: "running" }, moduleNotes: { ...v.moduleNotes, interview: undefined } })
    try {
      let { report } = await api<{ report: ReportView }>(`/api/v3/report/${id}/interview`, { method: "POST", token: tokenRef.current })
      // Another request is already running it: wait for that one
      for (let i = 0; i < 40 && report.modules.interview === "running"; i++) {
        await new Promise((r) => setTimeout(r, 5000))
        report = (await api<{ report: ReportView }>(`/api/v3/report/${id}`, { token: tokenRef.current })).report
      }
      await apply(report)
      return report
    } catch {
      setView((v) => v && { ...v, modules: { ...v.modules, interview: "failed" }, moduleNotes: { ...v.moduleNotes, interview: "error" } })
      return null
    }
  }, [apply])

  const runMentions = useCallback(async (id: string) => {
    setView((v) => v && { ...v, modules: { ...v.modules, mentions: "running" }, moduleNotes: { ...v.moduleNotes, mentions: undefined } })
    try {
      let { report } = await api<{ report: ReportView }>(`/api/v3/report/${id}/mentions`, { method: "POST", token: tokenRef.current })
      for (let i = 0; i < 60 && report.modules.mentions === "running"; i++) {
        await new Promise((r) => setTimeout(r, 5000))
        report = (await api<{ report: ReportView }>(`/api/v3/report/${id}`, { token: tokenRef.current })).report
      }
      await apply(report)
    } catch {
      setView((v) => v && { ...v, modules: { ...v.modules, mentions: "failed" }, moduleNotes: { ...v.moduleNotes, mentions: "error" } })
    }
  }, [apply])

  // Scan, then the interview
  useEffect(() => {
    let cancelled = false
    track("scan_started", { report: "v3" })
    ;(async () => {
      try {
        const scan = await api<{ report: ReportView; leadId: string | null }>("/api/v3/scan", { method: "POST", body: JSON.stringify({ url }) })
        if (cancelled) return
        const id = scan.report.id
        tokenRef.current = storage.get(tokenKey(id))
        leadRef.current = storage.get(leadKey(id)) ?? scan.leadId
        if (scan.leadId && !storage.get(leadKey(id))) storage.set(leadKey(id), scan.leadId)
        let first = scan.report
        if (access && !tokenRef.current) {
          const res = await api<{ token: string; leadId: string | null; report: ReportView }>("/api/v3/unlock", {
            method: "POST",
            body: JSON.stringify({ id, leadId: leadRef.current, access }),
          }).catch(() => null)
          if (cancelled) return
          if (res) {
            tokenRef.current = res.token
            storage.set(tokenKey(id), res.token)
            if (res.leadId) { leadRef.current = res.leadId; storage.set(leadKey(id), res.leadId) }
            first = res.report
            setAskRevamp(true)
            track("unlock", { report: "v3", via: "advanced_scan" })
          }
        }
        await apply(first)
        let latest = first
        if (!cancelled && (latest.modules.interview === "pending" || latest.modules.interview === "running")) {
          latest = (await runInterview(id)) ?? latest
        }
        // The mention check needs the company profile the interview produces
        if (!cancelled && latest.profile && (latest.modules.mentions === "pending" || latest.modules.mentions === "running")) {
          await runMentions(id)
        }
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : "Something went wrong. Please try again.")
      }
    })()
    return () => { cancelled = true }
    // access only matters for the first scan of this url; the component is keyed by url
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url, apply, runInterview, runMentions])

  // Sections viewed: analytics, and the lead record once there is one
  const sectionRef = useCallback((node: HTMLElement | null) => {
    if (!node) return
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || viewed.current.has(node.id)) return
      viewed.current.add(node.id)
      track(node.id === "summary" ? "summary_viewed" : "section_opened", { section: node.id, report: "v3" })
      const id = node.dataset.reportId
      if (id && leadRef.current) {
        api(`/api/v3/lead`, { method: "POST", body: JSON.stringify({ id, leadId: leadRef.current, sectionsViewed: [...viewed.current] }) }).catch(() => {})
      }
    }, { threshold: 0.25 })
    io.observe(node)
    return () => io.disconnect()
  }, [])

  async function unlock(grant: string): Promise<void> {
    if (!view) throw new Error("Please try again.")
    {
      const res = await api<{ token: string; leadId: string | null; report: ReportView }>("/api/v3/unlock", {
        method: "POST",
        body: JSON.stringify({ id: view.id, leadId: leadRef.current, access: grant }),
      })
      tokenRef.current = res.token
      storage.set(tokenKey(view.id), res.token)
      if (res.leadId) { leadRef.current = res.leadId; storage.set(leadKey(view.id), res.leadId) }
      setView(res.report)
      setShowGate(false)
      setAskRevamp(true)
      setRequested("")
      track("unlock", { report: "v3" })
    }
  }

  function answerRevamp(value: string) {
    setRevampDone(true)
    if (view && leadRef.current) {
      api("/api/v3/lead", { method: "POST", body: JSON.stringify({ id: view.id, leadId: leadRef.current, revampTiming: value }) }).catch(() => {})
    }
  }

  function copyLink() {
    if (!view) return
    const link = `${window.location.origin}/results?url=${encodeURIComponent(view.domain)}&report=v3`
    navigator.clipboard.writeText(link).then(() => { setCopied(true); setTimeout(() => setCopied(false), 3000) }).catch(() => {})
  }

  function jumpTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  const host = (() => { try { return new URL(url).hostname.replace(/^www\./, "") } catch { return url } })()

  if (error) {
    return (
      <div className="px-4 sm:px-6 pb-24">
        <div className="max-w-[1220px] mx-auto rounded-[8px] p-5" role="alert" style={{ backgroundColor: "#FDE8E8", border: "1px solid #F8CFCF" }}>
          <p className="text-sm" style={{ color: "#B42318" }}>{error}</p>
        </div>
      </div>
    )
  }

  if (!view) {
    return (
      <div className="px-4 sm:px-6 py-16 text-center" aria-live="polite">
        <div className="mb-8"><InterviewLoader host={host} /></div>
        <p className="text-1" style={{ color: C.ink }}>Reading {host}…</p>
        <p className="text-[14px] mt-2" style={{ color: C.muted }}>Finding your key pages and running technical checks. This takes a few seconds.</p>
      </div>
    )
  }

  const legacy = view.legacy ?? fallbackLegacy
  const classic = legacy ? { ...buildCrawlReport(view.url, legacy.checks, legacy.access), scannedAt: view.scannedAt } : null
  const scanned = new Date(view.scannedAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
  const pagesRead = view.pages.filter((p) => p.status >= 200 && p.status < 300).length

  return (
    <section className="relative px-4 sm:px-6 pb-24 results-in" aria-labelledby="v3-title">
      <div className="max-w-[1220px] mx-auto">
        {/* Heading */}
        <div className="mb-6">
         
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <h2 id="v3-title" className="heading-2 break-words" style={{ color: C.ink }}>Results for: {view.domain}</h2>
            <p className="text-5 flex items-center gap-1.5 shrink-0" style={{ color: C.faint }}>
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              Scanned {scanned} · {pagesRead} page{pagesRead === 1 ? "" : "s"} read
            </p>
          </div>
          <BusinessProfile view={view} />
        </div>

        {requested && !view.unlocked && (
          <div className="mb-5 rounded-[8px] px-5 py-3.5 text-[14px] flex items-center gap-2" role="status" style={{ backgroundColor: "#F2F5FD", border: "1px solid #E3E9FB", color: C.ink }}>
            <Clock className="h-4 w-4 shrink-0" aria-hidden="true" style={{ color: C.blue }} />
            <span>Access requested. We&apos;ll email <strong>{requested}</strong> a link to the full report once it&apos;s approved. Meanwhile, here&apos;s the free preview.</span>
          </div>
        )}

        {/* Summary */}
        <div id="summary" ref={sectionRef} data-report-id={view.id} className="scroll-mt-32">
          <SummaryPanel
            view={view}
            onUnderstanding={() => jumpTo("interview")}
            onCritical={() => setFocusCritical((n) => n + 1)}
            onMentions={() => jumpTo("mentions")}
            onRetryInterview={async () => { const r = await runInterview(view.id); if (r?.profile && r.modules.mentions !== "done") await runMentions(view.id) }}
            onRetryMentions={() => runMentions(view.id)}
          />
        </div>

        {/* After unlock: one optional question */}
        {askRevamp && (
          <div className="mt-5 rounded-[8px] px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-3" style={{ backgroundColor: "#F2F5FD", border: "1px solid #E3E9FB" }}>
            {revampDone ? (
              <p className="text-[14px] flex items-center gap-2" style={{ color: C.ink }}><Check className="h-4 w-4" aria-hidden="true" style={{ color: C.green }} />Thanks, noted.</p>
            ) : (
              <>
                <p className="text-[14px] font-medium" style={{ color: C.ink }}>Optional: are you planning a website revamp?</p>
                <div className="flex flex-wrap gap-2 sm:ml-auto">
                  {REVAMP_OPTIONS.map((o) => (
                    <button key={o.value} type="button" onClick={() => answerRevamp(o.value)}
                      className="h-8 rounded px-3 text-[13px] font-medium transition-opacity hover:opacity-80"
                      style={{ backgroundColor: "#fff", color: C.ink, border: `1px solid ${C.line}` }}>
                      {o.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {/* Sticky section nav */}
        <nav aria-label="Report sections" className="sticky top-[68px] z-30 mt-8 -mx-4 sm:mx-0 px-4 sm:px-0 py-2" style={{ backgroundColor: "rgba(255,255,255,0.94)", backdropFilter: "blur(8px)" }}>
          <ul className="flex gap-1 overflow-x-auto whitespace-nowrap" style={{ scrollbarWidth: "none" }}>
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} onClick={(e) => { e.preventDefault(); jumpTo(s.id); track("section_opened", { section: s.id, via: "nav", report: "v3" }) }}
                  className="inline-flex h-9 items-center rounded px-3 text-[14px] font-medium hover:bg-[#F2F3F5]" style={{ color: C.ink, textDecoration: "none" }}>
                  {s.label}
                </a>
              </li>
            ))}
            {!view.unlocked && (
              <li className="ml-auto pl-2">
                <button type="button" onClick={() => setShowGate(true)} className="inline-flex h-9 items-center gap-1.5 rounded px-3 text-[14px] font-medium transition-opacity hover:opacity-85" style={{ backgroundColor: C.ink, color: "#fff" }}>
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />Unlock full report
                </button>
              </li>
            )}
          </ul>
        </nav>

        <div id="interview" ref={sectionRef} data-report-id={view.id} className="scroll-mt-36 pt-8">
          <BuyerInterview view={view} onUnlock={() => setShowGate(true)} onRetry={async () => { const r = await runInterview(view.id); if (r?.profile && r.modules.mentions !== "done") await runMentions(view.id) }} />
        </div>

        <div id="mentions" ref={sectionRef} data-report-id={view.id} className="scroll-mt-36 pt-14">
          <AiMentions view={view} onUnlock={() => setShowGate(true)} onRetry={() => runMentions(view.id)} />
        </div>

        <div id="technical" ref={sectionRef} data-report-id={view.id} className="scroll-mt-36 pt-14">
          <TechnicalReport view={view} focusCritical={focusCritical} onUnlock={() => setShowGate(true)} />
        </div>

        <div id="cta" ref={sectionRef} data-report-id={view.id} className="pt-14">
          <ClosingCta view={view} />
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          <button type="button" onClick={copyLink} className="h-9 rounded px-3 text-5 font-medium flex items-center gap-1.5 transition-opacity hover:opacity-80" style={{ backgroundColor: "#fff", color: C.ink, border: `1px solid ${C.line}` }}>
            {copied ? <><Check className="h-3.5 w-3.5" />Copied</> : <><Link2 className="h-3.5 w-3.5" />Copy link</>}
          </button>
          {onReset && (
            <button type="button" onClick={onReset} className="h-9 rounded px-3 text-5 font-medium flex items-center gap-1.5 transition-opacity hover:opacity-80" style={{ backgroundColor: "#fff", color: C.ink, border: `1px solid ${C.line}` }}>
              <RotateCcw className="h-3.5 w-3.5" />New test
            </button>
          )}
        </div>
      </div>

      {/* Classic score card: the original checks with the 0-100 score and grade */}
      {classic && (
        <div id="score" ref={sectionRef} data-report-id={view.id} className="pt-16 -mx-4 sm:-mx-6 -mb-24">
          <ReportPreview
            report={classic}
            heading="Your AI crawlability score"
            unlocked={view.unlocked}
            onUnlock={() => setShowGate(true)}
          />
        </div>
      )}

      <AccessDialog
        open={showGate && !view.unlocked}
        onClose={() => setShowGate(false)}
        url={view.url}
        domain={view.domain}
        onVerified={(grant) => unlock(grant)}
        onRequested={(email) => setRequested(email)}
      />
    </section>
  )
}
