import type { Metadata } from "next"
import type { ReactNode } from "react"
import { PageShell, PageHero, CtaCard } from "@/components/SiteChrome"
import { AssessmentTool } from "@/components/AssessmentTool"
import { ContentSections, RelatedPosts } from "@/components/ContentSections"
import { getPostsBySlug, type ContentSection } from "@/lib/blog"
import { OG_IMAGE } from "@/lib/og"

/*
 * Commercial landing pages reuse the existing content-page template: PageShell + PageHero,
 * the blog article body renderer, the "More articles" grid and the closing CtaCard.
 * No new visual components - only existing building blocks.
 */

const SITE_URL = "https://aicrawltest.com"

export interface LandingContent {
  /** Path without trailing slash, e.g. "/ai-visibility-checker" */
  path: string
  /** <title> (the layout template appends " | AI Crawl Test") */
  seoTitle: string
  description: string
  eyebrow: string
  h1: ReactNode
  /** Plain-text H1 for structured data */
  name: string
  intro: ReactNode
  sections: ContentSection[]
  /** Blog slugs shown under "Further reading" */
  related: string[]
  cta: { title: string; text: string }
  /** Line shown at the top of the on-page assessment form */
  toolPrompt: string
  /** ISO date of the last content update */
  updatedAt: string
}

export function landingMetadata(page: LandingContent): Metadata {
  return {
    title: page.seoTitle,
    description: page.description,
    alternates: { canonical: page.path },
    openGraph: {
      images: [OG_IMAGE],
      title: `${page.seoTitle} | AI Crawl Test`,
      description: page.description,
      url: `${SITE_URL}${page.path}`,
      type: "website",
      siteName: "AI Crawl Test",
    },
    twitter: {
      card: "summary_large_image",
      title: `${page.seoTitle} | AI Crawl Test`,
      description: page.description,
      images: [OG_IMAGE.url],
    },
  }
}

export function LandingPage({ page }: { page: LandingContent }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}${page.path}#webpage`,
    url: `${SITE_URL}${page.path}`,
    name: page.name,
    description: page.description,
    dateModified: page.updatedAt,
    inLanguage: "en",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#app` },
    publisher: { "@id": `${SITE_URL}/#organization` },
  }

  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero eyebrow={page.eyebrow} title={page.h1} intro={page.intro} />

      {/* The same free assessment as the homepage, so visitors can test from this page */}
      <AssessmentTool center={false} prompt={page.toolPrompt} sectionClassName="container pb-14 sm:pb-16" />

      <main className="container pb-20 [&>*]:max-w-3xl">
        <ContentSections sections={page.sections} />
      </main>

      <RelatedPosts posts={getPostsBySlug(page.related)} title="Further reading" />

      <CtaCard title={page.cta.title} text={page.cta.text} href="#assess" />
    </PageShell>
  )
}
