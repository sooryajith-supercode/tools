"use client"

import { Suspense, useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Loader2, Search } from "lucide-react"
import { ReportPreview } from "@/components/ReportPreview"
import { buildCrawlReport } from "@/lib/crawl-data"
import { getSupabase } from "@/lib/supabase"
import type { AccessIssue, CrawlReport, CheckResult } from "@/lib/crawl-data"
import { PageShell } from "@/components/SiteChrome"
import { ReportV3 } from "@/components/v3/ReportV3"
import { useReportV3 } from "@/lib/v3/flags"

function ResultsContent() {
  const searchParams = useSearchParams()
  const rawParam = searchParams.get("url") || ""
  const scannedUrl = rawParam.startsWith("http") ? rawParam : rawParam ? `https://${rawParam}` : ""

  const v3 = useReportV3()
  const [results, setResults] = useState<CrawlReport | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    if (!scannedUrl || v3) return
    async function runScan() {
      setLoading(true)
      setError("")
      try {
        const res = await fetch(`/api/check-site?url=${encodeURIComponent(scannedUrl)}`)
        if (!res.ok) throw new Error("API error")
        const data: { checks: CheckResult[]; access?: AccessIssue } = await res.json()
        const { error: dbError } = (await getSupabase()?.from("scanned_urls").insert({ url: scannedUrl })) ?? {}
        if (dbError) console.error("scanned_urls insert failed:", dbError.message)
        setResults(buildCrawlReport(scannedUrl, data.checks, data.access))
      } catch {
        setError("Something went wrong. Please try again.")
      } finally {
        setLoading(false)
      }
    }
    runScan()
  }, [scannedUrl, v3])

  const displayHost = (() => {
    try { return new URL(scannedUrl).hostname } catch { return scannedUrl }
  })()

  // Report v3: shared links get the free view; locked content needs that visitor's own unlock,
  // or the access link from an approved request (?access=…)
  if (v3 && scannedUrl) {
    return (
      <div className="pt-14 sm:pt-20">
        <ReportV3 key={scannedUrl} url={scannedUrl} access={searchParams.get("access") ?? undefined} />
      </div>
    )
  }

  // Full report box, same as the homepage once unlocked (no gate on shared links)
  if (!loading && results) {
    return (
      <div className="pt-14 sm:pt-20">
        <ReportPreview
          report={results}
          unlocked
          onUnlock={() => {}}
          footer={
            <Link
              href="/#assess"
              className="h-9 w-full rounded px-3 text-5 font-medium flex items-center justify-center gap-1.5 transition-opacity hover:opacity-85"
              style={{ backgroundColor: "#0A0A0A", color: "#fff", textDecoration: "none" }}
            >
              <Search className="h-3.5 w-3.5" />
              Check your own site
            </Link>
          }
        />
      </div>
    )
  }

  return (
    <main className="container pt-14 sm:pt-20 pb-24 [&>*]:max-w-3xl">
      <div className="mb-8">
        
        <h1 className="heading-2 break-words" style={{ color: "#0A0A0A" }}>
          {displayHost || "Results"}
        </h1>
        {scannedUrl && (
          <p className="text-sm mt-2 break-all" style={{ color: "#6B7079" }}>
            {scannedUrl}
          </p>
        )}
      </div>

      {/* No URL provided */}
      {!scannedUrl && (
        <div
          className="rounded-[6px] p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          style={{ backgroundColor: "#F2F5FD", border: "1px solid #E3E9FB" }}
        >
          <p className="text-[15px]" style={{ color: "#3A3F47" }}>
            No URL provided. Head back and run a test first.
          </p>
          <Link
            href="/#assess"
            className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded px-4 text-5 font-medium"
            style={{ backgroundColor: "#0A0A0A", color: "#fff", textDecoration: "none",cursor:"pointer" }}
          >
            <Search className="h-3.5 w-3.5" />
            Get a free assessment
          </Link>
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="py-16">
          <Loader2 className="h-6 w-6 animate-spin mb-4" style={{ color: "#1A2CF0" }} />
          <p className="font-medium" style={{ color: "#0A0A0A" }}>
            Running AI visibility assessment…
          </p>
          <p className="text-sm mt-1" style={{ color: "#6B7079" }}>
            Fetching live data from {displayHost}
          </p>
        </div>
      )}

      {/* Error */}
      {error && (
        <div
          className="rounded-[6px] p-5"
          style={{ backgroundColor: "#FDE8E8", border: "1px solid #F8CFCF" }}
        >
          <p className="text-sm" style={{ color: "#B42318" }}>{error}</p>
        </div>
      )}
    </main>
  )
}

function PageSkeleton() {
  return (
    <main className="container pt-14 sm:pt-20 pb-24">
      <div className="mb-8">
        <div className="h-3 w-32 rounded mb-2" style={{ backgroundColor: "#ECEEF1" }} />
        <div className="h-8 w-48 rounded" style={{ backgroundColor: "#ECEEF1" }} />
      </div>
      <div className="py-16">
        <Loader2 className="h-6 w-6 animate-spin mb-4" style={{ color: "#1A2CF0" }} />
        <p className="font-medium" style={{ color: "#0A0A0A" }}>Loading report…</p>
      </div>
    </main>
  )
}

export default function ResultsPage() {
  return (
    <PageShell>

      <Suspense fallback={<PageSkeleton />}>
        <ResultsContent />
      </Suspense>

    </PageShell>
  )
}
