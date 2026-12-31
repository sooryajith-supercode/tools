"use client"

import { useState, useEffect, useRef, type ReactNode } from "react"
import { Loader2, Link2, Check, RotateCcw } from "lucide-react"
import { getSupabase } from "@/lib/supabase"
import { ReportPreview } from "@/components/ReportPreview"
import { LoadingPromo } from "@/components/LoadingPromo"
import { UnlockDialog } from "@/components/UnlockDialog"
import { AccessDialog } from "@/components/v3/AccessDialog"
import { SKIP_ACCESS, SKIP_ACCESS_GRANT, siteDomain } from "@/lib/v3/domain"
import { ReportV3 } from "@/components/v3/ReportV3"
import { useReportV3 } from "@/lib/v3/flags"
import { buildCrawlReport } from "@/lib/crawl-data"
import type { AccessIssue, CrawlReport, CheckResult } from "@/lib/crawl-data"

/*
 * The free assessment: URL form, live scan, report preview and the email gate.
 * Used on the homepage and on the commercial landing pages so visitors can test their site
 * wherever they are. Behaviour (scan API, Supabase logging, gate) is identical everywhere.
 */
// Scroll so a section's top sits just below the sticky site header. Uses offsetTop, which
// ignores CSS transforms: the results are still mid slide-up (drawn lower than their final
// spot) when this runs, and scrollIntoView would overshoot and tuck the top under the header.
function scrollToSection(el: HTMLElement | null) {
  if (!el) return
  let top = 0
  for (let n: HTMLElement | null = el; n; n = n.offsetParent as HTMLElement | null) top += n.offsetTop
  const header = document.querySelector("header")?.getBoundingClientRect().height ?? 0
  window.scrollTo({ top: Math.max(0, top - header - 24), behavior: "smooth" })
}

// crypto.randomUUID only exists on secure pages (https or localhost), so build the id from
// getRandomValues, which works everywhere (e.g. on the dev server opened at http://192.168.x.x).
function uuid(): string {
  if (typeof crypto.randomUUID === "function") return crypto.randomUUID()
  const b = crypto.getRandomValues(new Uint8Array(16))
  b[6] = (b[6] & 0x0f) | 0x40
  b[8] = (b[8] & 0x3f) | 0x80
  const h = Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("")
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`
}

export function AssessmentTool({
  intro,
  prompt = "Test your website against 20+ AI search readiness checks",
  sectionClassName = "px-4 sm:px-6 pt-14 sm:pt-20 pb-20",
  center = true,
  autoFocus = false,
  onResultsChange,
}: {
  /** Rendered above the form card, inside the same section (the homepage H1) */
  intro?: ReactNode
  /** Line shown at the top of the form card */
  prompt?: ReactNode
  sectionClassName?: string
  /** Centre the form card (homepage) or align it with left-aligned page content */
  center?: boolean
  autoFocus?: boolean
  /** Called when a report appears or is cleared */
  onResultsChange?: (hasResults: boolean) => void
}) {
  const [url, setUrl] = useState("")
  const [results, setResults] = useState<CrawlReport | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  // Report v3 (behind a feature flag). With it on, the form offers two scans:
  // Basic = the current 23-check report; Advanced = report v3, unlocked with an email up front
  const v3 = useReportV3()
  const [mode, setMode] = useState<"basic" | "advanced">("basic")
  const modeGroup = useRef<HTMLDivElement>(null)
  // The browser can restore a radio it had checked (reload, back button, or a
  // click before the page finished loading) without React knowing: read it once.
  useEffect(() => {
    const checked = modeGroup.current?.querySelector<HTMLInputElement>("input:checked")
    if (checked?.value === "advanced") setMode("advanced")
  }, [v3])
  const advanced = v3 && mode === "advanced"
  const [v3Url, setV3Url] = useState<string | null>(null)
  // Advanced scan: an access grant (verified work email, or approved request) or a pending request
  const [v3Access, setV3Access] = useState<{ grant?: string; requestedBy?: string }>({})
  const [pendingUrl, setPendingUrl] = useState<string | null>(null)

  // Gate state
  const [gateUnlocked, setGateUnlocked] = useState(false)
  const [showGate, setShowGate] = useState(false)
  const resultsRef = useRef<HTMLElement>(null)
  const loadingRef = useRef<HTMLElement>(null)

  // id of the scanned_urls row for the current scan, so the gate form can attach name/email to it
  const scanRowId = useRef<string | null>(null)

  // Copy link state
  const [copiedLink, setCopiedLink] = useState(false)

  function isValidUrl(value: string) {
    try {
      const normalized = value.startsWith("http") ? value : `https://${value}`
      const parsed = new URL(normalized)
      return /^[^.]+\.[^.]{2,}/.test(parsed.hostname)
    } catch {
      return false
    }
  }

  async function runScan(normalized: string) {
    setError("")
    setLoading(true)
    setResults(null)
    setGateUnlocked(false)
    try {
      const res = await fetch(`/api/check-site?url=${encodeURIComponent(normalized)}`)
      if (!res.ok) throw new Error("API error")
      const data: { checks: CheckResult[]; access?: AccessIssue } = await res.json()
      const id = uuid()
      const { error: dbError } = (await getSupabase()?.from("scanned_urls").insert({ id, url: normalized })) ?? {}
      scanRowId.current = dbError ? null : id
      if (dbError) console.error("scanned_urls insert failed:", dbError.message)
      setResults(buildCrawlReport(normalized, data.checks, data.access))
    } catch {
      setError("Something went wrong. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const trimmed = url.trim()
    if (!trimmed) { setError("Please enter a URL"); return }
    if (!isValidUrl(trimmed)) { setError("Please enter a valid URL"); return }
    const normalized = trimmed.startsWith("http") ? trimmed : `https://${trimmed}`
    if (advanced && SKIP_ACCESS) { setResults(null); setV3Access({ grant: SKIP_ACCESS_GRANT }); setV3Url(normalized); return } // testing: no email check
    if (advanced) { setPendingUrl(normalized); return } // ask for the email first
    setV3Url(null)
    await runScan(normalized)
  }

  async function handleGateSubmit(email: string): Promise<string | null> {
    try {
      const normalized = url.startsWith("http") ? url : `https://${url}`
      const supabase = getSupabase()
      // Attach the email to this scan's row; fall back to a new row if that isn't possible.
      // The gate only asks for email now, so name is sent empty.
      const { error: rpcError } = scanRowId.current
        ? (await supabase?.rpc("attach_scan_contact", { p_id: scanRowId.current, p_name: "", p_email: email })) ?? {}
        : { error: { message: "no scan row" } }
      if (rpcError) {
        const { error: dbError } = (await supabase?.from("scanned_urls").insert({ email, url: normalized })) ?? {}
        if (dbError) console.error("scanned_urls insert failed:", dbError.message)
      }
      scanRowId.current = null
    } catch {
      // Don't block unlock on DB error
    } finally {
      setGateUnlocked(true)
      setShowGate(false)
      requestAnimationFrame(() => scrollToSection(resultsRef.current))
    }
    return null
  }

  function startAdvanced(access: { grant?: string; requestedBy?: string }) {
    if (!pendingUrl) return
    setResults(null)
    setV3Access(access)
    setV3Url(pendingUrl)
    setPendingUrl(null)
  }

  function resetScan() {
    setResults(null)
    setV3Url(null)
    setV3Access({})
    setGateUnlocked(false)
    setShowGate(false)
    setUrl("")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  // Scroll down to the "running audit" message as soon as a scan starts
  useEffect(() => {
    if (loading) loadingRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
  }, [loading])

  // Bring the report preview into view once a scan finishes
  useEffect(() => {
    if (results && !loading && !gateUnlocked) {
      scrollToSection(resultsRef.current)
    }
  }, [results, loading, gateUnlocked])

  function handleCopyLink() {
    if (!gateUnlocked) { setShowGate(true); return }
    const normalized = url.startsWith("http") ? url : `https://${url}`
    const hostname = new URL(normalized).hostname
    const link = `${window.location.origin}/results?url=${hostname}`
    navigator.clipboard.writeText(link).then(() => {
      setCopiedLink(true)
      setTimeout(() => setCopiedLink(false), 3000)
    })
  }

  useEffect(() => {
    onResultsChange?.(results !== null || v3Url !== null)
  }, [results, v3Url, onResultsChange])

  return (
    <>
      <section className={sectionClassName}>
       {intro}

        {/* Search form card */}
        <div
          id="assess"
          className={`max-w-[900px] ${center ? "mx-auto" : ""} rounded-[6px] p-5 sm:p-7 text-left scroll-mt-24`}
          style={{ backgroundColor: "#fff", border: "1px solid #E6E8EC", boxShadow: "0 20px 50px -20px rgba(20,30,60,0.18)" }}
        >
          <p className="text-1 mb-4" style={{ color: "#0A0A0A" }}>
            {prompt}
          </p>
          {v3 && (
            <div ref={modeGroup} role="radiogroup" aria-label="Scan type" className="flex flex-wrap items-center gap-5 mb-3">
              {(["basic", "advanced"] as const).map((m) => (
                <label key={m} className="text-3 fw-400 inline-flex items-center gap-2 cursor-pointer" style={{ color: "#0A0A0A" }}>
                  <input
                    type="radio"
                    name="scan-mode"
                    autoComplete="off"
                    value={m}
                    checked={mode === m}
                    onChange={() => { setMode(m); document.getElementById("assess-url")?.focus() }}
                    disabled={loading}
                    className="h-4 w-4 cursor-pointer"
                    style={{ accentColor: "#0A0A0A" }}
                  />
                  {m === "basic" ? "Basic" : <>
                    Advanced
                    <span
                      className="rounded px-1.5 py-0.5 text-[11px] font-medium uppercase leading-none tracking-wide"
                      style={{ backgroundColor: "#EEF0FE", color: "#1A2CF0" }}
                    >
                      New
                    </span>
                  </>}
                </label>
              ))}
            </div>
          )}
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
            <div className="relative sm:flex-1">
              <input
                id="assess-url"
                autoFocus={autoFocus}
                type="text"
                placeholder="https://yourwebsite.com"
                aria-label="Website URL"
                value={url}
                onChange={(e) => { setUrl(e.target.value); setError("") }}
                onBlur={() => {
                  const trimmed = url.trim()
                  if (trimmed && !isValidUrl(trimmed)) setError("Please enter a valid URL (e.g. example.com)")
                }}
                className={` text-2 fw-400 assess-input w-full h-15 rounded px-3 text-sm outline-none`}
                style={{ backgroundColor: "#fff", border: "1px solid #DDE0E5", color: "#0A0A0A" }}
                disabled={loading}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="h-15 shrink-0 rounded px-4 text-3 font-medium flex items-center justify-center gap-2 transition-opacity hover:opacity-85 disabled:opacity-60"
              style={{ backgroundColor: "#0A0A0A", color: "#fff",cursor:"pointer"  }}
            >
              {loading
                ? <><Loader2 className="h-4 w-4 animate-spin" />Running tests...</>
                : !v3 ? "Get a free assessment" : advanced ? "Run advanced assessment" : "Run basic assessment"
              }
            </button>
          </form>
          {error && <p className="text-sm mt-2" style={{ color: "#D93036" }}>{error}</p>}
          <p className="text-4 mt-4" style={{ color: "#8A8F98" }}>
            {advanced
              ? "We read up to 8 key pages of your site and ask AI the questions a buyer would ask, using only what those pages say, then check your technical readiness for AI discovery. Page text is sent to an AI provider for analysis. AI answers can vary, so treat the results as a starting point and verify details before acting on them."
              : "This assessment checks your website’s technical readiness for AI discovery. A high score does not guarantee that AI assistants will mention or cite your brand, so treat the results as a starting point and verify details before acting on them."}
          </p>
        </div>
      </section>


      {/* Loading state */}
      {loading && (
        <section ref={loadingRef} className="container py-16 sm:py-20 text-center scroll-mt-24" aria-live="polite">
          <Loader2 className="h-7 w-7 animate-spin mx-auto mb-4" style={{ color: "#1A2CF0" }} />
          <p className="text-1" style={{ color: "#0A0A0A" }}>
            Running AI visibility audit…
          </p>
          <p className="text-[14px] mt-2" style={{ color: "#6B7079" }}>
            Checking {url.replace(/^https?:\/\//, "").replace(/\/$/, "")} live. This usually takes a few seconds.
          </p>
          <LoadingPromo />
        </section>
      )}

      {/* Results section */}
      {!loading && results && (
        <section
          ref={resultsRef}
          className="scroll-mt-20 results-in"
        >
          <ReportPreview
            report={results}
            unlocked={gateUnlocked}
            onUnlock={() => setShowGate(true)}
            footer={
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={handleCopyLink}
                  className="h-9 rounded px-3 text-5 font-medium flex items-center justify-center gap-1.5 transition-opacity hover:opacity-85"
                  style={{ backgroundColor: "#0A0A0A", color: "#fff" }}
                >
                  {copiedLink
                    ? <><Check className="h-3.5 w-3.5" />Copied!</>
                    : <><Link2 className="h-3.5 w-3.5" />Copy link</>
                  }
                </button>
                <button
                  onClick={resetScan}
                  className="h-9 rounded px-3 text-5 font-medium flex items-center justify-center gap-1.5 transition-opacity hover:opacity-70"
                  style={{ backgroundColor: "#fff", color: "#0A0A0A", border: "1px solid #DDE0E5" }}
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  New test
                </button>
              </div>
            }
          />
        </section>
      )}

      {/* Report v3 */}
      {v3Url && (
        <section className="scroll-mt-20">
          <ReportV3 key={v3Url} url={v3Url} access={v3Access.grant} requestedBy={v3Access.requestedBy} onReset={resetScan} />
        </section>
      )}

      {/* Advanced scan: verify a work email at the site's domain (or request access) first */}
      <AccessDialog
        open={pendingUrl !== null}
        onClose={() => setPendingUrl(null)}
        url={pendingUrl ?? ""}
        domain={pendingUrl ? siteDomain(pendingUrl) : ""}
        onVerified={(grant) => startAdvanced({ grant })}
        onPreview={() => { if (pendingUrl) { setResults(null); setV3Url(pendingUrl) } setPendingUrl(null) }}
        onRequested={(email) => setV3Access({ requestedBy: email })}
      />

      {/* Gate popup */}
      {results && !gateUnlocked && (
        <UnlockDialog
          open={showGate}
          onClose={() => setShowGate(false)}
          onSubmit={handleGateSubmit}
          eyebrow={<>Score {results.score}/100 · Grade {results.grade}</>}
          description={<>Enter your email to see all {results.checks.length} checks and a step-by-step fix for every issue we found.</>}
        />
      )}

    </>
  )
}
