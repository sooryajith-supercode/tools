"use client"

import { useSyncExternalStore } from "react"

/**
 * Report v3 feature flag for the browser.
 * NEXT_PUBLIC_REPORT_V3=1 turns v3 on for everyone (?report=v2 shows the old report).
 * Otherwise v3 shows only after visiting any page with ?report=v3 (kept for the browser session).
 */
const ENV_ON = process.env.NEXT_PUBLIC_REPORT_V3 === "1"
const KEY = "report-version"

function read(): boolean {
  try {
    const param = new URLSearchParams(window.location.search).get("report")
    if (param === "v3" || param === "v2") sessionStorage.setItem(KEY, param)
    const chosen = param ?? sessionStorage.getItem(KEY)
    return chosen === "v3" ? true : chosen === "v2" ? false : ENV_ON
  } catch {
    return ENV_ON
  }
}

const subscribe = () => () => {}

export function useReportV3(): boolean {
  return useSyncExternalStore(subscribe, read, () => ENV_ON)
}
