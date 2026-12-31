/**
 * Custom analytics events, sent to GA4 through the gtag snippet in app/layout.tsx
 * (or to the GTM dataLayer if gtag isn't loaded). No personal data in event parameters.
 *
 * Report v3 events: scan_started, summary_viewed, section_opened, unlock, competitor_added, cta_clicked
 */
type Params = Record<string, string | number | boolean | undefined>

export function track(event: string, params: Params = {}): void {
  if (typeof window === "undefined") return
  const w = window as unknown as { gtag?: (...args: unknown[]) => void; dataLayer?: unknown[] }
  try {
    if (typeof w.gtag === "function") w.gtag("event", event, params)
    else (w.dataLayer ??= []).push({ event, ...params })
  } catch {
    // analytics must never break the page
  }
}
