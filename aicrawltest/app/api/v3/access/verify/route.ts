import { NextResponse } from "next/server"
import { accessGrant, checkCode } from "@/lib/v3/access"
import { jsonError, readJson } from "@/lib/v3/http"

/**
 * POST /api/v3/access/verify { challenge, code }
 * Checks the emailed code and returns { access }: a grant to open the full report for that domain.
 */
export async function POST(req: Request) {
  const body = await readJson(req)
  const result = checkCode(body.challenge, body.code)
  if (!result.ok) return jsonError(result.error, 400)
  return NextResponse.json(
    { access: accessGrant(result.email, result.domain, "code"), email: result.email, domain: result.domain },
    { headers: { "Cache-Control": "no-store" } },
  )
}
