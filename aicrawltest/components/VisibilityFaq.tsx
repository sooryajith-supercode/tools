import { Plus } from "lucide-react"

/*
 * Homepage FAQ. Answers are HTML strings so they can carry contextual links; the FAQPage
 * structured data uses the same text with tags stripped, so markup always matches what is visible.
 * Uses native <details> so every answer is in the HTML (crawlable) even when collapsed.
 * Note: Google only shows FAQ rich results for well-known government and health sites, so this
 * markup describes the page but is not expected to produce a rich result.
 */
const FAQS = [
  {
    q: "What is an AI visibility assessment?",
    a: "An AI visibility assessment checks whether your website is technically ready to be found, read and understood by AI systems such as ChatGPT, Claude, Perplexity, Gemini and Google’s AI features. AI Crawl Test runs 20+ live checks - crawler access, robots.txt rules, structured data, metadata, page structure, performance and authority signals - and returns a score out of 100, an A–F grade and a recommendation for each failing check. See <a href=\"/ai-visibility-checker\">what the AI visibility checker measures</a>.",
  },
  {
    q: "What does AI search readiness mean for an enterprise website?",
    a: "AI search readiness is the degree to which your site’s technical and content foundations let AI-driven search systems access, interpret and attribute your information. For large sites it is often decided by things outside the content team’s control: CDN and firewall rules, JavaScript rendering, inconsistent templates and metadata. Read the <a href=\"/ai-search-readiness\">AI search readiness overview</a> for the full framework.",
  },
  {
    q: "How is AEO different from SEO and GEO?",
    a: "SEO aims for visibility in search results. Answer engine optimisation (AEO) aims for your content to be used in direct answers, and generative engine optimisation (GEO) for it to be used in answers written by generative AI. The terms overlap heavily and rest on the same technical foundation: content that crawlers can reach, parse and attribute. Compare them in <a href=\"/blog/geo-vs-aeo-vs-ai-seo\">GEO vs AEO vs AI SEO</a>, or test your site with the <a href=\"/aeo-checker\">AEO checker</a> or <a href=\"/geo-checker\">GEO checker</a>.",
  },
  {
    q: "How do I check if ChatGPT can crawl my website?",
    a: "Enter your URL above. The assessment reads your robots.txt to see whether rules for AI crawlers such as GPTBot, ClaudeBot and PerplexityBot allow access, and flags when your site refuses automated requests - often a sign that a firewall or bot-protection service such as Cloudflare is blocking AI crawlers too. It uses its own crawler rather than impersonating each AI bot, so confirm specific blocks in your server logs. The <a href=\"/blog/check-if-chatgpt-can-crawl-your-website\">step-by-step guide</a> explains how.",
  },
  {
    q: "What does AI Crawl Test check?",
    a: "Discovery (robots.txt AI directives, XML sitemap, llms.txt, Markdown versions of pages, Link headers), content (structured data, knowledge and resource sections, freshness), structure (HTML headings, internal linking), metadata (titles, descriptions, Open Graph and canonical URLs across sampled pages), performance (server response time and compression), authority (organisation, author, about and contact signals) and access (firewall blocking, login walls, API and auth discovery). The <a href=\"/ai-website-audit\">AI website audit</a> page covers each category.",
  },
  {
    q: "What is a good AI visibility score?",
    a: "90 or above (A) means the site passes almost every check. 75–89 (B) is good with a few gaps. 60–74 (C) means several important checks are failing, and below 60 there are technical gaps that likely make it harder for AI systems to reach or interpret your content. The score reflects technical readiness only: a high score does not guarantee that an AI assistant will cite or recommend your brand.",
  },
  {
    q: "Does AI Crawl Test track brand mentions in ChatGPT or other AI assistants?",
    a: "No. AI Crawl Test assesses your website’s technical readiness for AI discovery. It does not query AI assistants, track prompts, measure share of voice or monitor citations. For that side of the picture, read <a href=\"/blog/measure-brand-visibility-ai-search\">how to measure brand visibility across AI search platforms</a>.",
  },
  {
    q: "Is the AI visibility assessment free?",
    a: "Yes. The assessment is free and needs no account. You see your score and a preview instantly; enter your email to unlock every check and recommendation in the full report.",
  },
  {
    q: "How often should I reassess my website?",
    a: "After any redesign, CMS migration, robots.txt, CDN or firewall change, and periodically - quarterly is a sensible default. Security-tool updates and new AI crawler user agents can change who can reach your site without anyone editing the site itself.",
  },
]

const stripTags = (html: string) => html.replace(/<[^>]+>/g, "")

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: stripTags(a) },
  })),
}

export function VisibilityFaq() {
  return (
    <section className="px-4 sm:px-6 py-16 sm:py-20" aria-labelledby="visibility-faq-title">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <div className="container grid grid-cols-1 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)] gap-10 lg:gap-20">
        <div>
          <h2 id="visibility-faq-title" className="heading-3 mb-6" style={{ color: "#0A0A0A" }}>
            AI visibility assessment, explained
          </h2>
          <p className="text-[17px] leading-[28px] max-w-[460px]" style={{ color: "#5A606B" }}>
            AI Crawl Test is a free AI visibility and AI search readiness assessment. In seconds it shows whether the
            technical foundations AI systems rely on - crawler access, structure, metadata and authority signals - are
            in place on your website, and what to fix when they aren&apos;t.
          </p>
        </div>

        <div style={{ borderTop: "1px solid #ECEEF1" }}>
          {FAQS.map(({ q, a }) => (
            <details key={q} className="faq-item group" style={{ borderBottom: "1px solid #ECEEF1" }}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5">
                <h3 className="text-1" style={{ color: "#0A0A0A" }}>{q}</h3>
                <Plus
                  className="h-5 w-5 shrink-0 transition-transform duration-300 group-open:rotate-45"
                  style={{ color: "#0A0A0A" }}
                  aria-hidden="true"
                />
              </summary>
              <p
                className="content-links text-[16px] leading-[26px] pb-6 pr-10"
                style={{ color: "#5A606B" }}
                dangerouslySetInnerHTML={{ __html: a }}
              />
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
