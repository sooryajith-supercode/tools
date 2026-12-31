import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { LandingPage, landingMetadata, type LandingContent } from "@/components/LandingPage"
import { INDUSTRIES, getIndustry, faqSections, otherIndustriesSection, type Industry } from "@/lib/industries"

interface Props {
  params: Promise<{ industry: string }>
}

export const dynamicParams = false

export async function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ industry: i.slug }))
}

function toLanding(i: Industry): LandingContent {
  return {
    path: `/ai-visibility-test/${i.slug}`,
    seoTitle: i.seoTitle,
    description: i.description,
    eyebrow: `AI visibility test · ${i.name}`,
    name: i.seoTitle,
    h1: i.seoTitle,
    intro: i.intro,
    sections: [...i.sections, ...faqSections(i.faqs), ...otherIndustriesSection(i.slug)],
    related: i.related,
    cta: i.cta,
    toolPrompt: i.toolPrompt,
    updatedAt: i.updatedAt,
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { industry } = await params
  const i = getIndustry(industry)
  if (!i) return {}
  return { ...landingMetadata(toLanding(i)), keywords: i.keywords }
}

export default async function IndustryPage({ params }: Props) {
  const { industry } = await params
  const i = getIndustry(industry)
  if (!i) notFound()

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: i.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <LandingPage page={toLanding(i)} />
    </>
  )
}
