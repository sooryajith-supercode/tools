import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { BLOG_POSTS, getBlogPost, getRelatedPosts } from "@/lib/blog"
import { PageShell, CtaCard } from "@/components/SiteChrome"
import { ContentSections, RelatedPosts, formatDate } from "@/components/ContentSections"
import { OG_IMAGE } from "@/lib/og"

const SITE_URL = "https://aicrawltest.com"

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) return {}

  return {
    title: post.seoTitle ?? post.title,
    description: post.description,
    keywords: post.tags,
    authors: [{ name: post.author, url: `${SITE_URL}/about` }],
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: `${SITE_URL}/blog/${post.slug}`,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt ?? post.publishedAt,
      authors: [post.author],
      tags: post.tags,
      siteName: "AI Crawl Test",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [OG_IMAGE.url],
    },
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) notFound()

  const related = getRelatedPosts(slug, 3)

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    image: `${SITE_URL}${OG_IMAGE.url}`,
    author: post.author === "Soorya"
      ? { "@type": "Person", "@id": `${SITE_URL}/#author`, name: post.author, url: `${SITE_URL}/about` }
      : { "@type": "Organization", name: post.author, url: "https://supercode.in" },
    publisher: { "@id": `${SITE_URL}/#organization` },
    isPartOf: { "@id": `${SITE_URL}/#website` },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/blog/${post.slug}`,
    },
    keywords: post.tags.join(", "),
    articleSection: post.category,
    timeRequired: `PT${post.readingTimeMinutes}M`,
    url: `${SITE_URL}/blog/${post.slug}`,
  }

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />


      {/* Article */}
      <article className="container pt-14 sm:pt-20 pb-20 [&>*]:max-w-3xl">
        {/* Meta */}
        <div className="flex items-center gap-3 mb-5 flex-wrap">
          <span
            className="rounded-[3px] px-1.5 py-0.5 text-[11px] font-medium"
            style={{ backgroundColor: "#EAF0FD", color: "#0A0A0A" }}
          >
            {post.category}
          </span>
          <span className="text-sm" style={{ color: "#6B7079" }}>
            By {post.author}
          </span>
          <span className="text-sm" style={{ color: "#6B7079" }}>
            · {formatDate(post.publishedAt)}
          </span>
          <span className="text-sm" style={{ color: "#6B7079" }}>
            · {post.readingTimeMinutes} min read
          </span>
        </div>

        {/* Title */}
        <h1 className="heading-2 mb-5" style={{ color: "#0A0A0A" }}>
          {post.title}
        </h1>

        {/* Description */}
        <p
          className="text-lg mb-8 pb-8"
          style={{
            color: "#5A606B",
            lineHeight: 1.65,
            borderBottom: "1px solid #ECEEF1",
          }}
        >
          {post.description}
        </p>

        {/* Content */}
        <ContentSections sections={post.sections} />

        {/* Tags */}
        <div
          className="flex flex-wrap gap-2 mt-12 pt-8"
          style={{ borderTop: "1px solid #ECEEF1" }}
        >
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2.5 py-1 rounded"
              style={{ backgroundColor: "#ECEEF1", color: "#5A606B" }}
            >
              {tag}
            </span>
          ))}
        </div>
      </article>

      <RelatedPosts posts={related} />

      <CtaCard title="Check your site’s AI search readiness" text="Free, instant, live checks of your site’s technical foundations - no account required." />

    </PageShell>
  )
}
