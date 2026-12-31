import Link from "next/link"
import type { ReactNode } from "react"
import { ArrowRight } from "lucide-react"
import { supercodeUrl } from "@/lib/utm"

/* Shared header, footer and page building blocks so every page matches the homepage */

function Logo({ byline = true }: { byline?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <Link href="/" className="flex items-center gap-2" style={{ textDecoration: "none" }}>
      <svg xmlns="http://www.w3.org/2000/svg" width="34" height="18" viewBox="0 0 34 18" fill="none">
        <circle opacity="0.2" cx="9" cy="9" r="8.5" stroke="black"/>
        <circle opacity="0.3" cx="13" cy="9" r="8.5" stroke="black"/>
        <circle opacity="0.4" cx="17" cy="9" r="8.5" stroke="black"/>
        <circle cx="21" cy="9" r="8.5" stroke="black"/>
        <circle cx="25" cy="9" r="8.5" fill="black" stroke="black"/>
      </svg>
      
      <span className="text-[15px] font-semibold tracking-tight" style={{ color: "#0A0A0A" }}>AI Crawl Test</span></Link>
      {byline && <a href={supercodeUrl("/", "header_byline")} target="_blank" rel="nofollow noopener noreferrer" className="hidden sm:inline text-xs" style={{ color: "#8A8F98", textDecoration: "none" }}>By SUPERCODE®</a>}
    </div>
  )
}

export function SiteHeader() {
  return (
    <>
      {/* Announcement bar */}
      <div className="px-4 py-2 text-center text-xs" style={{ backgroundColor: "#0A0A0A", color: "#fff" }}>
        We have added 15 new checks based on industry standards{" "}
        <Link href="/changelog" className="ml-1 inline-flex items-center gap-1 underline underline-offset-2" style={{ color: "#fff" }}>
          See what changed <ArrowRight className="h-3 w-3" />
        </Link>
      </div>

      {/* Nav */}
      <header
        className="sticky top-0 z-50 "
        style={{ backgroundColor: "rgba(255,255,255,0.9)", backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)" }}
      >
        <div className="flex items-center justify-between py-4 container">
        <Logo />
        <nav className="flex items-center gap-4 sm:gap-8">
          <Link href="/whats-new" className="text-5 hover-blue" style={{ color: "#0A0A0A", textDecoration: "none" }}>
            What&apos;s new in AEO
          </Link>
          <Link href="/blog" className="text-5 hover-blue" style={{ color: "#0A0A0A", textDecoration: "none" }}>
            Knowledge
          </Link>
          <a href={supercodeUrl("/about", "header_nav_about")} target="_blank" rel="nofollow noopener noreferrer" className="hidden sm:inline text-5 hover-blue" style={{ color: "#0A0A0A", textDecoration: "none" }}>
            About Supercode
          </a>
        </nav>
        </div>
      </header>
    </>
  )
}

const FOOTER_COLUMNS = [
  {
    title: "Explore",
    links: [
      { href: "/whats-new", label: "What’s new in AEO" },
      { href: "/blog", label: "Blog" },
      { href: "/changelog", label: "Changelog" },
    ],
  },
  {
    title: "Industries",
    links: [
      { href: "/ai-visibility-test/manufacturing-logistics", label: "Manufacturing & Logistics" },
      { href: "/ai-visibility-test/health-sciences", label: "Health Sciences" },
      { href: "/ai-visibility-test/health-tech", label: "Health Tech" },
      { href: "/ai-visibility-test/saas", label: "SaaS" },
      { href: "/ai-visibility-test/financial-services-banking", label: "Financial Services" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
      { href: "/faq", label: "FAQ" },
    ],
  },
  { title: "Legal", links: [{ href: "/privacy", label: "Privacy" }] },
  // { title: "Follow", links: [{ href: "https://x.com/aicrawltest", label: "X/Twitter" }] },
]

export function SiteFooter() {
  return (
    <footer className="mt-auto pt-16 pb-20 sm:pt-20 sm:pb-24" style={{ backgroundColor: "#fff" }}>
      <div className="container flex flex-col md:flex-row justify-between gap-12">
        <div>
          <Logo byline={false} />
          <a href={supercodeUrl("/", "footer_byline")} target="_blank" rel="nofollow noopener noreferrer" className="block text-5 mt-2" style={{ color: "#8A8F98", textDecoration: "none" }}>By SUPERCODE®</a>
        </div>
        <nav className="grid grid-cols-2 gap-x-12 gap-y-10 sm:flex sm:gap-x-16 lg:gap-x-[88px]" aria-label="Footer">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="text-5 font-semibold mb-4" style={{ color: "#0A0A0A" }}>{col.title}</p>
              <ul className="flex flex-col gap-3">
                {col.links.map((l) => (
                  <li key={l.href}>
                    {l.href.startsWith("http") ? (
                      <a href={l.href} target="_blank" rel="nofollow noopener noreferrer" className="text-5 hover-blue" style={{ color: "#5A606B", textDecoration: "none" }}>
                        {l.label}
                      </a>
                    ) : (
                      <Link href={l.href} className="text-5 hover-blue" style={{ color: "#5A606B", textDecoration: "none" }}>
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    </footer>
  )
}

/** Page wrapper: white canvas, decorative blob, header and footer */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative overflow-x-hidden flex flex-col" style={{ backgroundColor: "#fff", minHeight: "100vh" }}>
      <SiteHeader />
      {/* Decorative gradient: a CSS background rather than an <img> */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute left-0 top-[40px] w-[200px] sm:w-[260px] lg:w-[300px] aspect-[778/1143] opacity-30 sm:opacity-50"
        style={{ backgroundImage: "url(/assets/ai-crawl-banner.webp)", backgroundSize: "contain", backgroundRepeat: "no-repeat" }}
      />
      <div className="relative flex-1">{children}</div>
      <SiteFooter />
    </div>
  )
}

/** Page title block: mono eyebrow, large heading, optional intro */
export function PageHero({ eyebrow, title, intro, center = false }: {
  eyebrow?: string
  title: ReactNode
  intro?: ReactNode
  center?: boolean
}) {
  return (
    <section className={`container pt-14 sm:pt-20 pb-10 sm:pb-14 ${center ? "text-center" : ""}`}>
      {eyebrow && (
        <p className="text-[11px] uppercase tracking-[0.12em] mb-4" style={{ fontFamily: "var(--font-geist-mono), monospace", color: "#3A3F47" }}>
          {eyebrow}
        </p>
      )}
      <h1 className={`heading-3 max-w-4xl ${center ? "mx-auto" : ""}`} style={{ color: "#0A0A0A" }}>{title}</h1>
      {intro && (
        <p className={`text-[17px] leading-[28px] mt-5 max-w-2xl ${center ? "mx-auto" : ""}`} style={{ color: "#5A606B" }}>
          {intro}
        </p>
      )}
    </section>
  )
}

/** Closing call to action, styled like the homepage assessment card */
export function CtaCard({
  title = "Check your site now",
  text = "See how your site scores on AI visibility - instantly, for free.",
  href = "/#assess",
}: { title?: string; text?: string; href?: string }) {
  return (
    <section className="container py-16 sm:py-20">
      <div
        className="rounded-[6px] p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6"
        style={{ backgroundColor: "#F2F5FD", border: "1px solid #E3E9FB" }}
      >
        <div>
          <h2 className="text-1 mb-2" style={{ color: "#0A0A0A" }}>{title}</h2>
          <p className="text-[15px]" style={{ color: "#5A606B" }}>{text}</p>
        </div>
        <Link
          href={href}
          className="inline-flex h-11 shrink-0 items-center gap-2 rounded px-5 text-5 font-medium transition-opacity hover:opacity-85"
          style={{ backgroundColor: "#0A0A0A", color: "#fff", textDecoration: "none",cursor:"pointer"  }}
        >
          Get a free assessment <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </section>
  )
}
