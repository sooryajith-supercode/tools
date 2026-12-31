"use client"

import { useState } from "react"
import { ArrowLeft, Check, Loader2 } from "lucide-react"
import { DialogFrame } from "@/components/UnlockDialog"
import { EMAIL_RE, emailMatchesSite } from "@/lib/v3/domain"

/**
 * Access popup for the advanced report.
 *  1. Work email at the site's domain → we email a 6-digit code → onVerified(access grant).
 *  2. No address at that domain → "Request access" with their own email → the Supercode team
 *     approves by email, and the requester gets a link to the full report.
 */

type Step = "email" | "code" | "request" | "requested"

async function post<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error((data as { error?: string }).error || "Something went wrong. Please try again.")
  return data as T
}

const inputClass = "gate-input flex h-11 w-full rounded-md px-3 py-2 text-sm outline-none"
const inputStyle = { backgroundColor: "#fff", border: "1px solid #ECEEF1", color: "#0A0A0A" }
const primary = "h-11 rounded-md px-4 text-sm font-medium transition-opacity hover:opacity-90 disabled:opacity-50 flex items-center justify-center gap-2"
const link = "text-sm underline underline-offset-2 transition-opacity hover:opacity-70 disabled:opacity-50"

export function AccessDialog({ open, onClose, url, domain, onVerified, onRequested, onPreview }: {
  open: boolean
  onClose: () => void
  /** The website being tested */
  url: string
  /** Its domain without www, e.g. supercode.in */
  domain: string
  /** Called with the access grant once the emailed code is confirmed */
  onVerified: (access: string, email: string) => void | Promise<void>
  /** Called after an access request was sent */
  onRequested?: (email: string) => void
  /** Shown after a request: see the free part of the report meanwhile */
  onPreview?: () => void
}) {
  const [step, setStep] = useState<Step>("email")
  const [email, setEmail] = useState("")
  const [consent, setConsent] = useState(false)
  const [code, setCode] = useState("")
  const [challenge, setChallenge] = useState("")
  const [devHint, setDevHint] = useState("")
  const [duplicate, setDuplicate] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  // Fresh start each time it opens (state adjusted during render, as React recommends)
  const [wasOpen, setWasOpen] = useState(open)
  if (open !== wasOpen) {
    setWasOpen(open)
    if (open) { setStep("email"); setCode(""); setChallenge(""); setDevHint(""); setError(""); setLoading(false) }
  }

  const typed = email.trim().toLowerCase()
  const mismatch = EMAIL_RE.test(typed) && !emailMatchesSite(typed, domain)

  function go(next: Step) { setStep(next); setError(""); setDevHint("") }

  async function sendCode(e?: React.FormEvent) {
    e?.preventDefault()
    if (!EMAIL_RE.test(typed)) { setError("Please enter a valid email"); return }
    if (!emailMatchesSite(typed, domain)) { setError(`Please use an email address at ${domain}, or request access below.`); return }
    if (!consent) { setError("Please agree to the Privacy Policy to continue"); return }
    setLoading(true); setError("")
    try {
      const res = await post<{ challenge: string; devCode?: string }>("/api/v3/access/code", { url, email: typed, consent })
      setChallenge(res.challenge)
      setCode("")
      go("code")
      if (res.devCode) setDevHint(`Testing mode (no email service yet): your code is ${res.devCode}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  async function verify(e: React.FormEvent) {
    e.preventDefault()
    if (code.replace(/\D/g, "").length !== 6) { setError("Please enter the 6-digit code"); return }
    setLoading(true); setError("")
    try {
      const res = await post<{ access: string; email: string }>("/api/v3/access/verify", { challenge, code })
      await onVerified(res.access, res.email)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  async function request(e: React.FormEvent) {
    e.preventDefault()
    if (!EMAIL_RE.test(typed)) { setError("Please enter a valid email"); return }
    if (!consent) { setError("Please agree to the Privacy Policy to continue"); return }
    setLoading(true); setError("")
    try {
      const res = await post<{ ok: boolean; duplicate?: boolean; devApproveUrl?: string }>("/api/v3/access/request", { url, email: typed, consent })
      go("requested")
      setDuplicate(Boolean(res.duplicate))
      if (res.devApproveUrl) setDevHint(res.devApproveUrl)
      onRequested?.(typed)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const consentBox = (
    <label className="flex items-start gap-2 text-sm cursor-pointer" style={{ color: "#4B5563" }}>
      <input type="checkbox" checked={consent} onChange={(e) => { setConsent(e.target.checked); setError("") }} disabled={loading}
        className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer" style={{ accentColor: "#1A2CF0" }} />
      <span>
        I agree to the{" "}
        <a href="/privacy" target="_blank" rel="noopener noreferrer" className="underline" style={{ color: "#1A2CF0" }}>Privacy Policy</a>
        , which explains how Supercode handles my details
      </span>
    </label>
  )
  const errorLine = error && <p className="text-sm" role="alert" style={{ color: "#b53333" }}>{error}</p>

  const copy: Record<Step, { title: string; description: React.ReactNode }> = {
    email: {
      title: "Verify your work email",
      description: <>Access to the advanced report is restricted to email addresses under <strong>{domain}</strong>. Please enter your email and we&apos;ll send you a 6-digit code. If you use a different email domain, you can still request access by submitting an assessment request.</>,
    },
    code: {
      title: "Enter your code",
      description: <>We sent a 6-digit code to <strong>{typed}</strong>. It expires in 10 minutes.</>,
    },
    request: {
      title: "Request access",
      description: <>No email at <strong>@{domain}</strong>? Send us a request with your email. Once we approve it, we&apos;ll email you a link to the full report.</>,
    },
    requested: {
      title: "Request sent",
      description: <>We&apos;ll review your request and email <strong>{typed}</strong> a link to the full report for <strong>{domain}</strong> once it&apos;s approved.</>,
    },
  }

  return (
    <DialogFrame open={open} onClose={onClose} label="Advanced scan" eyebrow={domain} title={copy[step].title} description={copy[step].description}>
      {step === "email" && (
        <form onSubmit={sendCode} className="flex flex-col gap-3">
          <input type="email" autoComplete="email" aria-label="Work email" autoFocus placeholder={`you@${domain}`} value={email}
            onChange={(e) => { setEmail(e.target.value); setError("") }} disabled={loading} className={inputClass} style={inputStyle} />
          {mismatch && !error && (
            <p className="text-sm rounded-md px-3 py-2" style={{ backgroundColor: "#FFF7E6", color: "#8A5A00" }}>
              This address isn&apos;t at {domain}. Use your @{domain} email, or request access instead.
            </p>
          )}
          {consentBox}
          {errorLine}
          <button type="submit" disabled={loading || mismatch} className={primary} style={{ backgroundColor: "#1A2CF0", color: "#FFFFFF" }}>
            {loading ? <><Loader2 className="h-4 w-4 animate-spin" />Sending code…</> : "Send code →"}
          </button>
          <div className="mt-1 pt-4 text-sm text-center" style={{ borderTop: "1px solid #ECEEF1", color: "#5A606B" }}>
            Don&apos;t have an @{domain} email?{" "}
            <button type="button" onClick={() => go("request")} className={link} style={{ color: "#1A2CF0" }}>Request access</button>
          </div>
        </form>
      )}

      {step === "code" && (
        <form onSubmit={verify} className="flex flex-col gap-3">
          <input inputMode="numeric" autoComplete="one-time-code" aria-label="6-digit code" autoFocus placeholder="123456" maxLength={7} value={code}
            onChange={(e) => { setCode(e.target.value.replace(/[^\d ]/g, "")); setError("") }} disabled={loading}
            className={`${inputClass} text-center tracking-[0.5em] text-lg`} style={inputStyle} />
          {devHint && <p className="text-xs rounded-md px-3 py-2" style={{ backgroundColor: "#F2F3F5", color: "#5A606B" }}>{devHint}</p>}
          {errorLine}
          <button type="submit" disabled={loading} className={primary} style={{ backgroundColor: "#1A2CF0", color: "#FFFFFF" }}>
            {loading ? <><Loader2 className="h-4 w-4 animate-spin" />Checking…</> : "Verify and run advanced scan →"}
          </button>
          <div className="flex items-center justify-between">
            <button type="button" onClick={() => go("email")} disabled={loading} className={`${link} inline-flex items-center gap-1 no-underline`} style={{ color: "#5A606B" }}>
              <ArrowLeft className="h-3.5 w-3.5" />Change email
            </button>
            <button type="button" onClick={() => sendCode()} disabled={loading} className={link} style={{ color: "#1A2CF0" }}>Send a new code</button>
          </div>
        </form>
      )}

      {step === "request" && (
        <form onSubmit={request} className="flex flex-col gap-3">
          <label className="text-sm font-medium" htmlFor="access-request-email" style={{ color: "#0A0A0A" }}>My email</label>
          <input id="access-request-email" type="email" autoComplete="email" autoFocus placeholder="you@company.com" value={email}
            onChange={(e) => { setEmail(e.target.value); setError("") }} disabled={loading} className={inputClass} style={inputStyle} />
          {consentBox}
          {errorLine}
          <button type="submit" disabled={loading} className={primary} style={{ backgroundColor: "#1A2CF0", color: "#FFFFFF" }}>
            {loading ? <><Loader2 className="h-4 w-4 animate-spin" />Sending request…</> : "Send request →"}
          </button>
          <button type="button" onClick={() => go("email")} disabled={loading} className={`${link} inline-flex items-center justify-center gap-1 no-underline`} style={{ color: "#5A606B" }}>
            <ArrowLeft className="h-3.5 w-3.5" />I have an @{domain} email
          </button>
        </form>
      )}

      {step === "requested" && (
        <div className="flex flex-col gap-3">
          <p className="text-sm flex items-center gap-2 rounded-md px-3 py-2.5" style={{ backgroundColor: "#ECF8F0", color: "#1E7A3E" }}>
            <Check className="h-4 w-4 shrink-0" />{duplicate ? "We already have your request. No need to send it again." : "Your request is with our team."}
          </p>
          {devHint && (
            <p className="text-xs rounded-md px-3 py-2 break-all" style={{ backgroundColor: "#F2F3F5", color: "#5A606B" }}>
              Testing mode (no email service yet). Team approve link:{" "}
              <a href={devHint} target="_blank" rel="noopener noreferrer" className="underline" style={{ color: "#1A2CF0" }}>open</a>
            </p>
          )}
          {onPreview && (
            <button type="button" onClick={onPreview} className={primary} style={{ backgroundColor: "#0A0A0A", color: "#FFFFFF" }}>
              See the free preview meanwhile
            </button>
          )}
          <button type="button" onClick={onClose} className={link} style={{ color: "#5A606B" }}>Close</button>
        </div>
      )}
    </DialogFrame>
  )
}
