import type { Metadata } from "next"
import { PageShell, PageHero } from "@/components/SiteChrome"
import { OG_IMAGE } from "@/lib/og"

const SITE_URL = "https://aicrawltest.com"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for AI Crawl Test by Supercode. Learn what data we collect, how we use it, and your rights.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    images: [OG_IMAGE],
    title: "Privacy Policy - AI Crawl Test",
    description: "Privacy policy for AI Crawl Test by Supercode.",
    url: `${SITE_URL}/privacy`,
    type: "website",
  },
}

export default function PrivacyPage() {
  return (
    <PageShell>

      <PageHero  title={<>Privacy Policy</>} intro={<>Last updated: December 2026</>} />

      <main className="container pb-24 [&>*]:max-w-3xl">
        {([
          {
            title: "Who we are",
            body: "AI Crawl Test (aicrawltest.com) is operated by Supercode Design Pvt. Ltd., Second Floor, J K Embassy, No. 3, Sundaramurthy Road, Cox Town, Bengaluru, Karnataka 560005, India (\u201cSupercode\u201d, \u201cwe\u201d). Supercode decides how your data is used and is responsible for it.",
          },
          {
            title: "What we collect",
            body: [
              "When you run a test: the URL you submit, the timestamp, and basic technical data such as IP address and browser type.",
              "When you unlock the full report: your name, work email, and your contact preference.",
              "Optionally, after unlocking: whether you are planning a website revamp, and which sections of the report you viewed.",
            ],
          },
          {
            title: "How we use it",
            body: [
              "To generate and deliver your assessment.",
              "If you opt in, Supercode\u2019s team may contact you by email or phone about your results and Supercode\u2019s website design and development services; this is optional and not required to get your report.",
              "To send occasional updates on AI visibility and AEO; every email includes an unsubscribe link.",
              "To improve the tool, using aggregated data about the types of sites tested.",
            ],
          },
          {
            title: "AI analysis of your website",
            body: [
              "To check how well AI understands your site, we read up to 8 public pages of the website you submit and send their text to an AI provider, Google (Gemini API), for analysis. We send only the public page text and the questions we ask about it, never your email address.",
              "Google processes this content under its paid Gemini API terms, which state that prompts and responses are not used to improve Google\u2019s products.",
              "Reports, including the page text we read, are kept so that repeat tests of the same site within 7 days can be answered from the saved report.",
            ],
          },
          {
            title: "Analytics",
            body: "We use Google Tag Manager to collect anonymous usage analytics - page views, feature interactions, and error rates. No personally identifiable information is included in these events. You can opt out via your browser's privacy settings.",
          },
          {
            title: "Data storage",
            body: "Submitted URL logs and reports are stored in Supabase (cloud database). Email addresses collected via the lead gate are stored in Supabase as well. To prevent abuse we store a one-way hash of your IP address with each new test, not the address itself. Data is retained for up to 12 months and then deleted.",
          },
          {
            title: "Your rights",
            body: "You can request deletion of any data associated with your email address by contacting us at contact@supercode.in. We will process requests within 30 days.",
          },
          {
            title: "Changes",
            body: "We may update this policy from time to time. Continued use of the service after changes constitutes acceptance of the updated policy.",
          },
          {
            title: "Contact",
            body: "Questions about this policy? Email contact@supercode.in.",
          },
        ] as { title: string; body: string | string[] }[]).map(({ title, body }) => (
          <div key={title} style={{ borderTop: "1px solid #ECEEF1", paddingTop: "1.5rem", marginTop: "1.5rem" }}>
            <h2
              className="mb-3"
              style={{ fontFamily: "var(--font-inter), sans-serif", fontWeight: 600, fontSize: "1.15rem", color: "#0A0A0A" }}
            >
              {title}
            </h2>
            {Array.isArray(body) ? (
              <ul className="list-disc pl-5 space-y-2" style={{ color: "#3A3F47", lineHeight: 1.75 }}>
                {body.map((item) => <li key={item}>{item}</li>)}
              </ul>
            ) : (
              <p style={{ color: "#3A3F47", lineHeight: 1.75 }}>{body}</p>
            )}
          </div>
        ))}
      </main>

    </PageShell>
  )
}
