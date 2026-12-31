import Link from "next/link"
import type { BlogPost, ContentSection } from "@/lib/blog"

/*
 * Article body renderer and "More articles" grid, shared by blog posts and the
 * commercial landing pages so both use exactly the same markup and styles.
 */

function renderSection(section: ContentSection, index: number) {
  const key = index

  switch (section.type) {
    case "h2":
      return (
        <h2
          key={key}
          style={{
            fontFamily: "var(--font-inter), sans-serif",
            fontWeight: 600,
            fontSize: "clamp(1.4rem, 2.8vw, 1.75rem)",
            letterSpacing: "-0.02em",
            color: "#0A0A0A",
            lineHeight: 1.25,
            marginTop: "2.5rem",
            marginBottom: "0.75rem",
          }}
        >
          {section.content}
        </h2>
      )

    case "h3":
      return (
        <h3
          key={key}
          style={{
            fontFamily: "var(--font-inter), sans-serif",
            fontWeight: 600,
            fontSize: "1.1rem",
            color: "#0A0A0A",
            lineHeight: 1.3,
            marginTop: "2rem",
            marginBottom: "0.5rem",
          }}
        >
          {section.content}
        </h3>
      )

    case "p":
      return (
        <p
          key={key}
          style={{ color: "#3A3F47", lineHeight: 1.75, marginBottom: "1rem", fontSize: "1.0625rem" }}
          dangerouslySetInnerHTML={{ __html: section.content ?? "" }}
        />
      )

    case "ul":
      return (
        <ul key={key} style={{ marginBottom: "1rem", paddingLeft: "1.5rem" }}>
          {(section.items ?? []).map((item, i) => (
            <li
              key={i}
              style={{ color: "#3A3F47", lineHeight: 1.75, marginBottom: "0.4rem", fontSize: "1.0625rem" }}
              dangerouslySetInnerHTML={{ __html: item }}
            />
          ))}
        </ul>
      )

    case "ol":
      return (
        <ol key={key} style={{ marginBottom: "1rem", paddingLeft: "1.5rem" }}>
          {(section.items ?? []).map((item, i) => (
            <li
              key={i}
              style={{ color: "#3A3F47", lineHeight: 1.75, marginBottom: "0.4rem", fontSize: "1.0625rem" }}
              dangerouslySetInnerHTML={{ __html: item }}
            />
          ))}
        </ol>
      )

    case "code":
      return (
        <pre
          key={key}
          className="overflow-x-auto rounded-[8px] p-4 text-sm"
          style={{
            backgroundColor: "#0A0A0A",
            color: "#ECEEF1",
            fontFamily: "var(--font-geist-mono), monospace",
            lineHeight: 1.6,
            marginBottom: "1.25rem",
            marginTop: "0.5rem",
          }}
        >
          <code>{section.content}</code>
        </pre>
      )

    case "callout":
      return (
        <div
          key={key}
          className="rounded-[8px] p-5"
          style={{
            backgroundColor: "#F2F5FD",
            border: "1px solid #DCE4FB",
            marginBottom: "1.25rem",
            marginTop: "1.25rem",
          }}
        >
          <p
            style={{ color: "#0A0A0A", lineHeight: 1.7, fontSize: "1.0625rem", margin: 0 }}
            dangerouslySetInnerHTML={{ __html: section.content ?? "" }}
          />
        </div>
      )

    default:
      return null
  }
}

/** Article body. `content-links` gives inline links the site's existing link colour. */
export function ContentSections({ sections }: { sections: ContentSection[] }) {
  return <div className="content-links">{sections.map((section, i) => renderSection(section, i))}</div>
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

/** "More articles" card grid used under blog posts and landing pages */
export function RelatedPosts({ posts, title = "More articles" }: { posts: BlogPost[]; title?: string }) {
  if (posts.length === 0) return null
  return (
    <section className="container pt-12 pb-4" style={{ borderTop: "1px solid #ECEEF1" }}>
      <h2 className="heading-2 mb-8" style={{ color: "#0A0A0A" }}>{title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
        {posts.map((rel) => (
          <Link
            key={rel.slug}
            href={`/blog/${rel.slug}`}
            className="group rounded-[6px] bg-white border border-[#ECEEF1] shadow-[0_10px_30px_-18px_rgba(20,30,60,0.25)] p-5 flex flex-col min-h-[190px] transition-shadow hover:shadow-[0_16px_40px_-18px_rgba(20,30,60,0.35)]"
            style={{ textDecoration: "none" }}
          >
            <span className="self-start rounded-[3px] px-1.5 py-0.5 text-[10px] font-medium mb-4" style={{ backgroundColor: "#EAF0FD", color: "#0A0A0A" }}>
              {rel.category}
            </span>
            <p className="text-3" style={{ color: "#0A0A0A" }}>{rel.title}</p>
            <span className="mt-auto pt-10 text-[11px] group-hover:text-[#1A2CF0]" style={{ color: "#0A0A0A" }}>
              {formatDate(rel.publishedAt)} · {rel.readingTimeMinutes} min read →
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
