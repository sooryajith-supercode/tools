import type { Metadata } from "next"
import Link from "next/link"
import { PageShell, PageHero, CtaCard } from "@/components/SiteChrome"
import { AssessmentTool } from "@/components/AssessmentTool"
import { INDUSTRIES } from "@/lib/industries"
import { OG_IMAGE } from "@/lib/og"

const TITLE = "AI Visibility Test (AEO) by Industry"
const DESCRIPTION =
  "Free AI visibility and AEO readiness tests for manufacturing & logistics, health sciences, health tech, SaaS and financial services websites. See what stops AI search from finding and citing you."

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["AI visibility test", "AEO test", "AI search readiness by industry", "GEO checker"],
  alternates: { canonical: "/ai-visibility-test" },
  openGraph: {
    images: [OG_IMAGE],
    title: `${TITLE} | AI Crawl Test`,
    description: DESCRIPTION,
    url: "https://aicrawltest.com/ai-visibility-test",
    type: "website",
    siteName: "AI Crawl Test",
  },
}

export default function IndustriesIndexPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="AI visibility test"
        title={<>AI visibility test (AEO) by industry</>}
        intro={
          <>
            Every industry has its own blind spots for AI search - specs in PDFs, gated clinical content, JavaScript-only
            product sites, strict bank firewalls. Pick your industry for a tailored guide, or run the free test now.
          </>
        }
      />

      <AssessmentTool center={false} prompt="Test your website’s AI visibility" sectionClassName="container pb-14 sm:pb-16" />

      <section className="container pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {INDUSTRIES.map((i) => (
            <Link
              key={i.slug}
              href={`/ai-visibility-test/${i.slug}`}
              className="rounded-[6px] bg-white border border-[#ECEEF1] shadow-[0_10px_30px_-18px_rgba(20,30,60,0.25)] group p-6 flex flex-col min-h-[220px] transition-shadow hover:shadow-[0_16px_40px_-18px_rgba(20,30,60,0.35)]"
              style={{ textDecoration: "none" }}
            >
              <span className="self-start rounded-[3px] px-1.5 py-0.5 text-[10px] font-medium mb-4" style={{ backgroundColor: "#EAF0FD", color: "#0A0A0A" }}>
                {i.name}
              </span>
              <h2 className="text-1 mb-3 group-hover:text-[#1A2CF0]" style={{ color: "#0A0A0A" }}>{i.seoTitle}</h2>
              <p className="text-4" style={{ color: "#5A606B" }}>{i.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <CtaCard title="Run the free AI visibility test" text="Get an AI search readiness score, grade and a fix for each failing check." href="#assess" />
    </PageShell>
  )
}
