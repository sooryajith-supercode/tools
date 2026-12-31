import { NextResponse } from "next/server"
import { toView } from "./gating"
import { isValidUnlockToken, tokenFromRequest } from "./tokens"
import type { StoredReport } from "./types"

/** Shared bits for the /api/v3 routes */

export const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export function jsonError(message: string, status: number, extra?: Record<string, unknown>) {
  return NextResponse.json({ error: message, ...extra }, { status, headers: { "Cache-Control": "no-store" } })
}

/** Report view for this request: unlocked only with a valid token for this report */
export function viewResponse(req: Request, report: StoredReport, extra?: Record<string, unknown>) {
  const unlocked = isValidUnlockToken(report.id, tokenFromRequest(req))
  return NextResponse.json({ report: toView(report, unlocked), ...extra }, { headers: { "Cache-Control": "no-store" } })
}

export async function readJson(req: Request): Promise<Record<string, unknown>> {
  try {
    const body = await req.json()
    return body && typeof body === "object" && !Array.isArray(body) ? body : {}
  } catch {
    return {}
  }
}
