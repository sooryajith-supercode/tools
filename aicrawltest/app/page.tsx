"use client"

import { useState, type ReactNode } from "react"
import Link from "next/link"
import { Bot, Braces, Zap, Landmark } from "lucide-react"
import { HomeSections } from "@/components/HomeSections"
import { AssessmentTool } from "@/components/AssessmentTool"
import { SiteHeader, SiteFooter } from "@/components/SiteChrome"

const LINK = { color: "#1A2CF0", textDecoration: "none" }

const FEATURES: { icon: typeof Bot; title: string; desc: ReactNode }[] = [
  { icon: Bot, title: "AI discovery", desc: <>Checks robots.txt rules for <Link href="/ai-crawler-checker" style={LINK}>AI crawlers such as GPTBot and ClaudeBot</Link>, firewall blocking, sitemap.xml, llms.txt and Markdown versions of pages, so crawlers can reach your content.</> },
  { icon: Braces, title: "Structured data & SEO", desc: <>Verifies JSON-LD schema, meta titles and descriptions, Open Graph tags and canonical URLs across a sample of pages - the core of an <Link href="/ai-website-audit" style={LINK}>AI website audit</Link>.</> },
  { icon: Zap, title: "Performance & structure", desc: "Measures server response time, compression, heading structure and internal linking - the basics that decide whether content can be fetched and parsed." },
  { icon: Landmark, title: "Authority & expertise", desc: "Looks for Organization schema, about and contact pages, author signals and trust basics that help AI systems understand who stands behind your content." },
]

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://aicrawltest.com/#webpage",
  url: "https://aicrawltest.com/",
  name: "AI Visibility Assessment for Enterprise Websites",
  description:
    "Free AI search readiness assessment for enterprise websites. Test AI crawler access, robots.txt, structured data, metadata and authority - with a fix for each issue.",
  isPartOf: { "@id": "https://aicrawltest.com/#website" },
  about: { "@id": "https://aicrawltest.com/#app" },
  publisher: { "@id": "https://aicrawltest.com/#organization" },
}

export default function Home() {
  // Hide "What we check" once a report is on screen, as before
  const [hasResults, setHasResults] = useState(false)

  return (
    <div className="relative overflow-x-clip" style={{ backgroundColor: "#fff", minHeight: "100vh" }}>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(PAGE_JSON_LD) }} />
      <SiteHeader />

      {/* Decorative gradient blob */}
      {/* Purely decorative, so a CSS background rather than an <img> */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute left-0 top-[80px] w-[680px] sm:w-[440px] lg:w-[680px] aspect-[778/1143] opacity-50 sm:opacity-100"
        style={{ backgroundImage: "url(/assets/ai-crawl-banner.webp)", backgroundSize: "contain", backgroundRepeat: "no-repeat" }}
      />

      <main className="relative">
      <AssessmentTool
        autoFocus
        onResultsChange={setHasResults}
        intro={
       <div className="max-w-[1200px] mx-auto text-center">
        <h1
          className="heading-1 mb-8"
          style={{ color: "#0A0A0A" }}
        >
          AI visibility assessment <br className="hidden sm:block" />for <span style={{ color: "#1A2CF0" }}>enterprise websites</span>
        </h1>
       </div>
        }
      />

      <HomeSections
        beforeTrend={
          // What we check - only when no results shown yet
          !hasResults && (
          <section className="px-4 sm:px-6 py-16 sm:py-20">
            <div className="container">
              <h2 className="heading-3 mb-10 sm:mb-14" style={{ color: "#0A0A0A" }}>
                What the AI visibility assessment checks
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-10">
                {FEATURES.map((item, i) => (
                  <div
                    key={item.title}
                    className={`sm:px-8 ${i % 2 === 1 ? "sm:border-l" : "sm:pl-0"} ${i > 0 ? "lg:border-l lg:pl-8" : "lg:pl-0"}`}
                    style={{ borderColor: "#ECEEF1" }}
                  >
                    <span
                      className="flex h-[52px] w-[52px] items-center justify-center rounded-[6px] mb-5"
                      style={{ backgroundColor: "#F2F5FD", border: "1px solid #E3E9FB" }}
                    >
                      <item.icon className="h-5 w-5" style={{ color: "#2F5BEA" }} strokeWidth={1.75} />
                    </span>
                    <h3 className="text-1 mb-6 lg:min-h-[64px]" style={{ color: "#0A0A0A" }}>
                      {item.title}
                    </h3>
                    <p className="text-[15px] leading-[26px]" style={{ color: "#5A606B" }}>
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
          )
        }
      />

      {/* SEO content - only when no results shown yet */}
     
      </main>

      <SiteFooter />
    </div>
  )
}