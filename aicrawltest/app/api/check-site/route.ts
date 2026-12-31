import { NextRequest, NextResponse } from "next/server"
import { runLegacyChecks } from "@/lib/checks/legacy"
import { assertPublicUrl, UnsafeUrlError } from "@/lib/v3/safe-fetch"

export async function GET(request: NextRequest) {
  const rawUrl = request.nextUrl.searchParams.get("url")
  if (!rawUrl) return NextResponse.json({ error: "url param required" }, { status: 400 })

  let origin: string
  try {
    const parsed = new URL(rawUrl.startsWith("http") ? rawUrl : `https://${rawUrl}`)
    origin = `${parsed.protocol}//${parsed.hostname}`
  } catch {
    return NextResponse.json({ error: "invalid url" }, { status: 400 })
  }

  // Refuse private and internal addresses so the scanner can't be pointed at our own network
  try {
    await assertPublicUrl(origin)
  } catch (error) {
    // A domain that doesn't resolve still gets a report (every check fails), as before
    if (!(error instanceof UnsafeUrlError) || error.code !== "unresolved") {
      return NextResponse.json({ error: "invalid url" }, { status: 400 })
    }
  }

  return NextResponse.json(await runLegacyChecks(origin))
}
