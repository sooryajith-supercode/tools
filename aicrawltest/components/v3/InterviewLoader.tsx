"use client"

import { useState, type ReactNode } from "react"

/**
 * Advanced-scan loader: [AI Crawl Test logo] >>>>>>> Interviewing >>>>>>> [the site's favicon],
 * with a wave running along the arrows from us to the site.
 */

const ARROWS = 7

function Arrows({ offset }: { offset: number }) {
  return (
    <span className="flex items-center" aria-hidden="true">
      {Array.from({ length: ARROWS }, (_, i) => (
        <span key={i} className="interview-arrow text-[18px] sm:text-[22px] font-semibold leading-none" style={{ animationDelay: `${(offset + i) * 0.09}s` }}>
          ›
        </span>
      ))}
    </span>
  )
}

function Tile({ children, caption }: { children: ReactNode; caption: string }) {
  return (
    <span className="flex w-20 sm:w-32 shrink-0 flex-col items-center gap-2">
      <span className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-[12px] overflow-hidden" style={{ backgroundColor: "#fff", border: "1px solid #E6E8EC", boxShadow: "0 6px 18px -8px rgba(20,30,60,0.25)" }}>
        {children}
      </span>
      <span className="max-w-full truncate text-[12px]" style={{ color: "#6B7079" }}>{caption}</span>
    </span>
  )
}

function SiteIcon({ host }: { host: string }) {
  const [failed, setFailed] = useState(false)
  if (failed || !host) {
    return <span className="text-[20px] font-semibold uppercase" style={{ color: "#1A2CF0" }}>{host.charAt(0) || "?"}</span>
  }
  // The site's own favicon, straight from the site (nothing is sent to a third party)
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`https://${host}/favicon.ico`} alt="" width={28} height={28} className="h-7 w-7 object-contain" onError={() => setFailed(true)} />
}

export function InterviewLoader({ host, label = "Interviewing" }: { host: string; label?: string }) {
  return (
    <div className="flex items-start justify-center gap-2 sm:gap-4" role="img" aria-label={`${label} ${host}`}>
      <Tile caption="AI Crawl Test">
        <svg xmlns="http://www.w3.org/2000/svg" width="30" height="16" viewBox="0 0 34 18" fill="none" aria-hidden="true">
          <circle opacity="0.2" cx="9" cy="9" r="8.5" stroke="black" />
          <circle opacity="0.3" cx="13" cy="9" r="8.5" stroke="black" />
          <circle opacity="0.4" cx="17" cy="9" r="8.5" stroke="black" />
          <circle cx="21" cy="9" r="8.5" stroke="black" />
          <circle cx="25" cy="9" r="8.5" fill="black" stroke="black" />
        </svg>
      </Tile>
      <span className="flex h-12 sm:h-14 min-w-0 items-center gap-1.5 sm:gap-3">
        <Arrows offset={0} />
        <span className="interview-label text-[14px] sm:text-[16px] font-medium whitespace-nowrap" style={{ color: "#0A0A0A" }}>{label}</span>
        <Arrows offset={ARROWS + 1} />
      </span>
      <Tile caption={host}>
        <SiteIcon host={host} />
      </Tile>
    </div>
  )
}
