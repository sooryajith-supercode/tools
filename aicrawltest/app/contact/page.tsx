import type { Metadata } from "next"
import Link from "next/link"
import { PageShell, PageHero } from "@/components/SiteChrome"
import { OG_IMAGE } from "@/lib/og"

const SITE_URL = "https://aicrawltest.com"

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the AI Crawl Test team at Supercode. Questions, feedback, or partnership inquiries welcome.",
  alternates: { canonical: "/contact" },
  openGraph: {
    images: [OG_IMAGE],
    title: "Contact - AI Crawl Test",
    description: "Get in touch with the AI Crawl Test team at Supercode.",
    url: `${SITE_URL}/contact`,
    type: "website",
  },
}

export default function ContactPage() {
  return (
    <PageShell>

      <PageHero eyebrow="Contact" title={<>Get in touch</>} intro={<>Questions, feedback, or ideas for new checks? We&apos;d love to hear from you.</>} />

      <main className="container pb-24 [&>*]:max-w-3xl">
        <div
          className="rounded-[10px] p-6 mb-6"
          style={{ backgroundColor: "#FFFFFF", border: "1px solid #ECEEF1" }}
        >
          <h2
            className="mb-3"
            style={{ fontFamily: "var(--font-inter), sans-serif", fontWeight: 600, fontSize: "1.1rem", color: "#0A0A0A" }}
          >
            Email us
          </h2>
          <p className="text-sm mb-2" style={{ color: "#5A606B", lineHeight: 1.6 }}>
            The fastest way to reach us is by email:
          </p>
          <a
            href="mailto:contact@supercode.in"
            style={{ color: "#1A2CF0", textDecoration: "none", fontSize: "1rem", fontWeight: 600 }}
          >
            contact@supercode.in
          </a>
        </div>

        <div
          className="rounded-[10px] p-6"
          style={{ backgroundColor: "#FFFFFF", border: "1px solid #ECEEF1" }}
        >
          <h2
            className="mb-3"
            style={{ fontFamily: "var(--font-inter), sans-serif", fontWeight: 600, fontSize: "1.1rem", color: "#0A0A0A" }}
          >
            Common questions
          </h2>
          <p className="text-sm" style={{ color: "#5A606B", lineHeight: 1.6 }}>
            Before reaching out, check the{" "}
            <Link href="/faq" style={{ color: "#1A2CF0", textDecoration: "none" }}>FAQ</Link>
            {" "}- most common questions about how the tool works are answered there.
          </p>
        </div>
      </main>

    </PageShell>
  )
}
