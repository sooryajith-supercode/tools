import type { Metadata } from "next"
import { Inter, Geist_Mono } from "next/font/google"
import Script from "next/script"
import "./globals.css"

const SITE_URL = "https://aicrawltest.com"
const GA_MEASUREMENT_ID = "G-K2TYPND1Z4"

// Names the product is actually known by (schema.org alternateName). Keep this short and true -
// keyword variants belong in page copy, not here.
const ALTERNATE_NAMES = ["AI Crawl Test by Supercode", "AI Crawlability Test"]

const TITLE = "AI Visibility Assessment for Enterprise Websites | AI Crawl Test"
const DESCRIPTION =
  "Free AI search readiness assessment for enterprise websites. Test AI crawler access, robots.txt, structured data, metadata and authority - with a fix for each issue."

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | AI Crawl Test",
  },
  description: DESCRIPTION,
  keywords: [
    "AI visibility assessment",
    "AI visibility checker",
    "AI search readiness",
    "AI search readiness checker",
    "AI website audit tool",
    "AEO checker",
    "GEO checker",
    "AI crawler checker",
    "AI crawlability checker",
    "llms.txt checker",
    "GPTBot",
    "ClaudeBot",
    "PerplexityBot",
  ],
  authors: [{ name: "Supercode", url: "https://supercode.in" }],
  creator: "Supercode",
  publisher: "Supercode",
  alternates: {
    canonical: "/",
    types: {
      "text/markdown": "/index.md",
    },
  },
  openGraph: {
    type: "website",
    siteName: "AI Crawl Test",
    title: TITLE,
    description: DESCRIPTION,
    url: SITE_URL,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    creator: "@aicrawltest",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "technology",
}

// Site-wide entities. Page-specific nodes (WebPage, BlogPosting) are emitted by each page
// and reference these by @id.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "AI Crawl Test",
      alternateName: ALTERNATE_NAMES,
      description:
        "Free AI visibility and AI search readiness assessment for enterprise websites, built by Supercode.",
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "WebApplication",
      "@id": `${SITE_URL}/#app`,
      name: "AI Crawl Test",
      alternateName: ALTERNATE_NAMES,
      url: SITE_URL,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Any",
      isAccessibleForFree: true,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      description:
        "Free AI search readiness assessment. Runs 20+ live checks of a website's technical foundations for AI discovery - crawler access, robots.txt AI directives, llms.txt, sitemap, structured data, metadata, HTML structure, performance and authority signals - and returns a score out of 100, an A-F grade and a recommendation for each failing check.",
      featureList: [
        "AI search readiness score (0-100) with an A-F grade",
        "20+ live checks across discovery, content, structure, metadata, performance, authority and access",
        "robots.txt rules for AI crawlers such as GPTBot, ClaudeBot and PerplexityBot",
        "Firewall and bot-protection blocking detection (e.g. Cloudflare)",
        "llms.txt, XML sitemap and Markdown representation checks",
        "Structured data (JSON-LD), meta title, meta description, Open Graph and canonical checks",
        "A recommendation for every failing check",
      ],
      provider: { "@id": `${SITE_URL}/#organization` },
      sameAs: ["https://x.com/aicrawltest"],
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Supercode",
      legalName: "Supercode Design Pvt. Ltd.",
      url: "https://supercode.in",
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/assets/supercode-logo.webp`,
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bengaluru",
        addressRegion: "Karnataka",
        addressCountry: "IN",
      },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#author`,
      name: "Soorya",
      url: `${SITE_URL}/about`,
      worksFor: { "@id": `${SITE_URL}/#organization` },
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <Script id="gtm" strategy="beforeInteractive">{`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-MMVT2P8D');`}</Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Google Analytics 4 (gtag.js) */}
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} strategy="afterInteractive" />
        <Script id="ga4" strategy="afterInteractive">{`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');`}</Script>
      </head>
      <body className="min-h-full flex flex-col">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-MMVT2P8D"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {children}
      </body>
    </html>
  )
}
