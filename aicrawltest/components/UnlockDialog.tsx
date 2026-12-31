"use client"

import { useEffect, useState, type ReactNode } from "react"
import { Loader2, Lock, X } from "lucide-react"

/**
 * The email gate popup. Shared by the current report (AssessmentTool) and report v3.
 * onSubmit returns an error message to show, or null on success.
 */
export function UnlockDialog({ open, onClose, onSubmit, eyebrow, description, submitLabel = "See my full report →", title = "Unlock your complete report", label = "Free full report" }: {
  open: boolean
  onClose: () => void
  onSubmit: (email: string, consent: boolean) => Promise<string | null>
  /** Small line under "Free full report", e.g. the score */
  eyebrow?: ReactNode
  description: ReactNode
  submitLabel?: string
  title?: ReactNode
  /** Small blue label above the title */
  label?: ReactNode
}) {
  const [email, setEmail] = useState("")
  const [consent, setConsent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const trimmed = email.trim()
    if (!trimmed || !/\S+@\S+\.\S+/.test(trimmed)) { setError("Please enter a valid email"); return }
    if (!consent) { setError("Please agree to the Privacy Policy to continue"); return }
    setLoading(true)
    setError("")
    const message = await onSubmit(trimmed, consent)
    setLoading(false)
    if (message) setError(message)
  }

  return (
    <DialogFrame open={open} onClose={onClose} label={label} eyebrow={eyebrow} title={title} description={description}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="email"
          autoComplete="email"
          aria-label="Your email"
          autoFocus
          placeholder="you@company.com"
          value={email}
          onChange={(e) => { setEmail(e.target.value); setError("") }}
          disabled={loading}
          className="gate-input flex h-11 w-full rounded-md px-3 py-2 text-sm outline-none"
          style={{ backgroundColor: "#fff", border: "1px solid #ECEEF1", color: "#0A0A0A" }}
        />
        <label className="flex items-start gap-2 text-sm cursor-pointer" style={{ color: "#4B5563" }}>
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => { setConsent(e.target.checked); setError("") }}
            disabled={loading}
            className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer"
            style={{ accentColor: "#1A2CF0" }}
          />
          <span>
            I agree to the{" "}
            <a href="/privacy" target="_blank" rel="noopener noreferrer" className="underline" style={{ color: "#1A2CF0" }}>
              Privacy Policy
            </a>
            , which explains how Supercode handles my details
          </span>
        </label>
        {error && <p className="text-sm" role="alert" style={{ color: "#b53333" }}>{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="h-11 rounded-md px-4 text-sm font-medium transition-opacity hover:opacity-90 disabled:opacity-50 flex items-center justify-center gap-2"
          style={{ backgroundColor: "#1A2CF0", color: "#FFFFFF" }}
        >
          {loading ? <><Loader2 className="h-4 w-4 animate-spin" />Unlocking…</> : submitLabel}
        </button>
      </form>
    </DialogFrame>
  )
}

/** The popup shell shared by the email gate and the advanced-report access popup */
export function DialogFrame({ open, onClose, label, eyebrow, title, description, children }: {
  open: boolean
  onClose: () => void
  label: ReactNode
  eyebrow?: ReactNode
  title: ReactNode
  description: ReactNode
  children: ReactNode
}) {
  // Lock page scroll and allow Escape to dismiss while open
  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose() }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener("keydown", onKey)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 overlay-in"
      style={{ backgroundColor: "rgba(10,10,10,0.55)", backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)" }}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="gate-title"
        className="relative w-full max-w-md rounded-[14px] overflow-hidden modal-in"
        style={{ backgroundColor: "#FFFFFF", boxShadow: "0 24px 64px rgba(10,10,10,0.35)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-1" style={{ background: "#1A2CF0" }} />
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 rounded-md p-1 transition-opacity hover:opacity-60"
          style={{ color: "#6B7079" }}
        >
          <X className="h-4 w-4" />
        </button>

        <div className="p-8">
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full" style={{ backgroundColor: "#0A0A0A" }}>
                <Lock className="h-4 w-4" style={{ color: "#1A2CF0" }} />
              </span>
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.5px]" style={{ color: "#1A2CF0" }}>
                  {label}
                </p>
                {eyebrow && <p className="text-xs" style={{ color: "#6B7079" }}>{eyebrow}</p>}
              </div>
            </div>
            <h3
              id="gate-title"
              className="mb-2"
              style={{ fontFamily: "var(--font-inter), sans-serif", fontWeight: 500, fontSize: "1.4rem", color: "#0A0A0A", lineHeight: 1.2 }}
            >
              {title}
            </h3>
            <p className="text-sm" style={{ color: "#5A606B", lineHeight: 1.6 }}>{description}</p>
          </div>

          {children}
        </div>
      </div>
    </div>
  )
}
