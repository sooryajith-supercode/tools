import type { BlogPost } from "@/lib/blog"

/* Cluster B - GEO, AEO and AI SEO */

const EXT = "rel='noopener' target='_blank'"

export const CLUSTER_B: BlogPost[] = [
  {
    slug: "geo-vs-aeo-vs-ai-seo",
    title: "GEO vs AEO vs AI SEO: Understanding the Differences",
    description:
      "Generative engine optimization, answer engine optimization and AI SEO explained: where each term comes from, how they overlap, how they relate to SEO, and which one matters for your team.",
    publishedAt: "2026-12-14",
    author: "Supercode",
    category: "GEO & AEO",
    tags: ["GEO vs AEO", "GEO vs SEO", "what is generative engine optimization", "what is answer engine optimization", "AI SEO"],
    readingTimeMinutes: 7,
    related: ["generative-engine-optimization-guide", "ai-search-vs-traditional-seo", "optimize-for-ai-search"],
    sections: [
      {
        type: "p",
        content:
          "Three labels compete for the same budget line: GEO, AEO and AI SEO. Vendors sometimes present them as distinct disciplines. In practice they describe overlapping goals with different emphases, and the technical work underneath is largely shared. Here is how to tell them apart - and why the distinction matters less than the work.",
      },
      { type: "h2", content: "Answer engine optimisation (AEO)" },
      {
        type: "p",
        content:
          "<strong>What it is:</strong> optimising content so that systems returning a direct answer - rather than a list of links - use it. The term predates generative AI: it was used for featured snippets, knowledge panels and voice assistants, and now extends to AI assistants and AI search modes.",
      },
      {
        type: "p",
        content:
          "<strong>Emphasis:</strong> question-led content, concise and well-structured answers, and the technical conditions for extraction.",
      },
      { type: "h2", content: "Generative engine optimisation (GEO)" },
      {
        type: "p",
        content:
          "<strong>What it is:</strong> optimising content and presence for answers written by generative AI systems such as ChatGPT, Gemini, Perplexity, Claude and Copilot. The term was popularised by a 2023 paper, <a href='https://arxiv.org/abs/2311.09735' " +
          EXT +
          ">“GEO: Generative Engine Optimization”</a> (Aggarwal et al.), which proposed a benchmark and tested how content changes - such as adding citations, quotations and statistics - affected how visible a source was in generated answers.",
      },
      {
        type: "p",
        content:
          "<strong>Emphasis:</strong> how generative systems retrieve, select and attribute sources, and the brand-level question of how you are described.",
      },
      { type: "h2", content: "AI SEO" },
      {
        type: "p",
        content:
          "<strong>What it is:</strong> a looser umbrella term. It can mean SEO adapted for AI search, or using AI tools to do SEO. When it refers to the former, it is effectively a synonym for the combination of GEO and AEO, with emphasis on continuity with existing SEO practice.",
      },
      { type: "h2", content: "How they overlap" },
      {
        type: "ul",
        items: [
          "<strong>Shared foundations:</strong> crawler access, indexability, content in server-rendered HTML, clear structure, accurate metadata and structured data, performance.",
          "<strong>Shared content principles:</strong> specific, verifiable, well-organised information with clear entities and authorship.",
          "<strong>Shared measurement problem:</strong> visibility in answers that vary, often without clicks.",
        ],
      },
      { type: "h2", content: "How they relate to SEO" },
      {
        type: "p",
        content:
          "<strong>GEO vs SEO</strong> is the comparison most teams care about. SEO targets rankings and clicks in search results; GEO targets inclusion and accurate representation in generated answers. But the dependency runs one way: most GEO outcomes rely on SEO foundations. Google’s own guidance is that optimising for its generative AI features is still SEO. Other platforms add requirements - their own crawlers, often without JavaScript rendering - but don’t replace the basics. <a href='/blog/ai-search-vs-traditional-seo'>AI search vs traditional SEO</a> goes deeper.",
      },
      { type: "h2", content: "A quick comparison" },
      {
        type: "ul",
        items: [
          "<strong>SEO</strong> - goal: rank and earn clicks. Unit: page. Core metrics: rankings, impressions, clicks.",
          "<strong>AEO</strong> - goal: be the source of the direct answer. Unit: passage. Core metrics: answer inclusion, featured placements.",
          "<strong>GEO</strong> - goal: be included, accurately described and cited in generated answers. Unit: passage and entity. Core metrics: mention rate, citation rate, accuracy.",
          "<strong>AI SEO</strong> - umbrella term; usually SEO extended to cover AEO and GEO.",
        ],
      },
      { type: "h2", content: "Which one should your team focus on?" },
      {
        type: "p",
        content:
          "Treat the terms as lenses rather than departments. For most enterprises the sequence is the same whatever you call it:",
      },
      {
        type: "ol",
        items: [
          "Make sure AI and search crawlers can access and parse your site - an <a href='/aeo-checker'>AEO checker</a> or <a href='/geo-checker'>GEO checker</a> assesses this, and both use the same underlying readiness checks.",
          "Structure content so key facts are explicit and extractable.",
          "Build authority and consistent entity information on and off your site.",
          "Measure visibility in answers alongside traditional SEO metrics.",
        ],
      },
      {
        type: "callout",
        content:
          "Be cautious of any offer that promises guaranteed placement in AI answers under any of these labels. No platform offers that, and the selection logic is not public. For the practical playbook, read <a href='/blog/generative-engine-optimization-guide'>a practical guide to GEO for enterprise websites</a>.",
      },
      { type: "h2", content: "Sources" },
      {
        type: "ul",
        items: [
          `<a href='https://arxiv.org/abs/2311.09735' ${EXT}>Aggarwal et al. - GEO: Generative Engine Optimization (arXiv:2311.09735)</a>`,
          `<a href='https://developers.google.com/search/docs/appearance/ai-features' ${EXT}>Google Search Central - AI features and your website</a>`,
        ],
      },
    ],
  },

  {
    slug: "generative-engine-optimization-guide",
    title: "A Practical Guide to Generative Engine Optimization for Enterprise Websites",
    seoTitle: "Generative Engine Optimization: Enterprise Guide",
    description:
      "A step-by-step GEO programme for enterprise websites: access and rendering, entity clarity, content structure, evidence and authority, governance and measurement - with realistic expectations.",
    publishedAt: "2026-12-14",
    author: "Supercode",
    category: "GEO & AEO",
    tags: ["generative engine optimization", "GEO", "GEO tools", "enterprise SEO", "AI search optimization"],
    readingTimeMinutes: 10,
    related: ["geo-vs-aeo-vs-ai-seo", "get-cited-in-ai-answers", "technical-seo-ai-search-accessibility"],
    sections: [
      {
        type: "p",
        content:
          "Generative engine optimisation (GEO) on an enterprise website is less about tricks and more about operations: dozens of templates, multiple teams publishing, security tooling that nobody in marketing configures, and years of legacy content. This guide sets out a practical programme in six workstreams, in the order that usually delivers results.",
      },
      { type: "h2", content: "Workstream 1: Access" },
      {
        type: "p",
        content:
          "Nothing else matters if the platforms’ crawlers cannot fetch your pages. Start here.",
      },
      {
        type: "ul",
        items: [
          "<strong>Decide your policy per agent.</strong> Separate AI search agents (OAI-SearchBot, Claude-SearchBot, PerplexityBot) from training agents (GPTBot, ClaudeBot). Many enterprises allow search and make a separate legal decision on training.",
          "<strong>Align robots.txt</strong> with that policy across every domain and subdomain you own.",
          "<strong>Audit firewall and CDN rules.</strong> Look for AI bot blocking, bot-fight modes and challenges that catch verified crawlers.",
          "<strong>Verify in logs</strong> that allowed agents receive 200 responses.",
        ],
      },
      {
        type: "p",
        content:
          "The <a href='/ai-crawler-checker'>AI crawler checker</a> flags robots.txt and firewall problems; <a href='/blog/gptbot-claudebot-perplexitybot'>GPTBot, ClaudeBot and PerplexityBot explained</a> covers the agents.",
      },
      { type: "h2", content: "Workstream 2: Rendering and parsability" },
      {
        type: "ul",
        items: [
          "Confirm that the main content of priority templates is present in the initial HTML, not injected by client-side JavaScript.",
          "Use a single H1 and a logical heading hierarchy that mirrors the content.",
          "Avoid putting key facts only in images, PDFs, carousels or click-to-load components.",
          "Keep pages fast and reliable for HTML requests.",
        ],
      },
      { type: "h2", content: "Workstream 3: Entity clarity" },
      {
        type: "p",
        content:
          "Generative systems need to know who you are, what you offer and how your offerings relate. Large companies are often ambiguous: renamed products, acquired brands, regional entities, overlapping solution pages.",
      },
      {
        type: "ul",
        items: [
          "Maintain one canonical page per product, solution and industry, with a clear, factual description in the first paragraph.",
          "Use consistent names everywhere - website, structured data, press materials, third-party profiles.",
          "Publish Organization structured data with legal name, logo and official profiles, and make sure it matches what is visible on the page. See <a href='/blog/json-ld-structured-data'>JSON-LD and structured data</a>.",
          "Retire or redirect outdated pages that describe discontinued offerings.",
        ],
      },
      { type: "h2", content: "Workstream 4: Content structure for extraction" },
      {
        type: "p",
        content:
          "Write sections that can stand alone. A generative system may use one passage without the surrounding page.",
      },
      {
        type: "ul",
        items: [
          "Lead each section with the direct answer, then the detail.",
          "Name the subject explicitly rather than relying on “we” and “our solution”.",
          "Use lists and tables for specifications, steps and comparisons.",
          "Cover the questions buyers ask at each stage, from definitions to implementation and pricing models.",
        ],
      },
      { type: "h2", content: "Workstream 5: Evidence and authority" },
      {
        type: "p",
        content:
          "The original GEO research found that adding citations, quotations and statistics improved how visible a source was in generated answers in the authors’ benchmark. Treat that as directional rather than a formula, but the underlying principle is sound: specific, verifiable claims are more useful to a system than generic ones.",
      },
      {
        type: "ul",
        items: [
          "Support claims with data and cite the source.",
          "Attribute content to named experts with relevant credentials.",
          "Publish original material that others will reference - research, benchmarks, documentation.",
          "Earn independent coverage that corroborates what your site says. This is outside the website, but often decisive.",
        ],
      },
      { type: "h2", content: "Workstream 6: Governance and measurement" },
      {
        type: "ul",
        items: [
          "<strong>Ownership:</strong> assign access to IT and security, templates to engineering, content and entity data to marketing.",
          "<strong>Release checks:</strong> add AI crawler access, metadata and rendering checks to your release process. A periodic <a href='/ai-website-audit'>AI website audit</a> catches regressions.",
          "<strong>Measurement:</strong> track a stable prompt set across platforms, plus AI referrals and crawler logs. See <a href='/blog/measure-brand-visibility-ai-search'>how to measure brand visibility</a>.",
        ],
      },
      { type: "h2", content: "What about llms.txt and other AI-specific files?" },
      {
        type: "p",
        content:
          "Files such as llms.txt and Markdown versions of pages are low-cost and may help some AI tools and agents. Google has said Google Search does not use them, and no major AI search platform has confirmed using them for source selection. Treat them as optional extras after the workstreams above - not as a substitute. <a href='/blog/what-is-llms-txt'>llms.txt explained</a> has the details.",
      },
      { type: "h2", content: "Setting expectations" },
      {
        type: "callout",
        content:
          "A GEO programme improves the probability and accuracy of your representation in AI answers. It cannot guarantee inclusion: platforms change models and retrieval systems frequently, and selection also depends on competitors and third-party sources. Report progress on readiness (which you control) separately from visibility (which you influence).",
      },
      {
        type: "p",
        content:
          "To establish your baseline for Workstreams 1, 2 and parts of 3, run the <a href='/#assess'>free assessment</a>.",
      },
      { type: "h2", content: "Sources" },
      {
        type: "ul",
        items: [
          `<a href='https://arxiv.org/abs/2311.09735' ${EXT}>Aggarwal et al. - GEO: Generative Engine Optimization</a>`,
          `<a href='https://developers.google.com/search/docs/appearance/ai-features' ${EXT}>Google Search Central - AI features and your website</a>`,
          `<a href='https://developers.openai.com/api/docs/bots' ${EXT}>OpenAI - Overview of OpenAI crawlers</a>`,
          `<a href='https://schema.org/Organization' ${EXT}>Schema.org - Organization</a>`,
        ],
      },
    ],
  },

  {
    slug: "optimize-for-chatgpt-gemini-perplexity",
    title: "How to Optimise Your Website for ChatGPT, Gemini and Perplexity",
    seoTitle: "Optimise Your Site for ChatGPT, Gemini & Perplexity",
    description:
      "Each AI platform retrieves web content differently. A platform-by-platform guide to what ChatGPT, Gemini and Google AI Overviews, and Perplexity need from your website - and what they have in common.",
    publishedAt: "2026-12-14",
    author: "Supercode",
    category: "GEO & AEO",
    tags: ["optimise website for AI search", "ChatGPT", "Gemini", "Perplexity", "AI search optimization"],
    readingTimeMinutes: 8,
    related: ["optimize-for-ai-search", "gptbot-claudebot-perplexitybot", "get-cited-in-ai-answers"],
    sections: [
      {
        type: "p",
        content:
          "General advice on AI search optimisation - clear structure, direct answers, structured data - is covered in <a href='/blog/optimize-for-ai-search'>how to optimise your website for AI search engines</a>. This article answers a narrower question: what does each major platform need from your website in order to retrieve your content, and where do they differ?",
      },
      { type: "h2", content: "ChatGPT" },
      { type: "h3", content: "How it retrieves content" },
      {
        type: "p",
        content:
          "When ChatGPT searches the web, it draws on OpenAI’s own crawler, <code>OAI-SearchBot</code>, together with third-party search providers. When a user asks ChatGPT to open a specific page, it fetches it with <code>ChatGPT-User</code>. <code>GPTBot</code> collects content that may be used for model training and is separate from search.",
      },
      { type: "h3", content: "What it needs from your site" },
      {
        type: "ul",
        items: [
          "Allow <code>OAI-SearchBot</code> in robots.txt. OpenAI says sites that opt out will not be shown in ChatGPT search answers, though they can still appear as navigational links.",
          "Allow OpenAI’s published IP ranges through your firewall if you use allowlists.",
          "Make sure content is present in the raw HTML.",
          "Expect about 24 hours for robots.txt changes to take effect.",
        ],
      },
      {
        type: "p",
        content:
          "You can allow OAI-SearchBot while disallowing GPTBot; OpenAI documents that the two are controlled independently.",
      },
      { type: "h2", content: "Gemini and Google AI Overviews / AI Mode" },
      { type: "h3", content: "How it retrieves content" },
      {
        type: "p",
        content:
          "Google’s AI features in Search - AI Overviews and AI Mode - use Google’s search index, which is built by Googlebot. There is no separate AI crawler to allow. <code>Google-Extended</code> is a robots.txt control token, not a crawler: it governs whether content Google crawls is used to train Gemini models and for grounding outside Search. Google states that it does not affect inclusion or ranking in Google Search.",
      },
      { type: "h3", content: "What it needs from your site" },
      {
        type: "ul",
        items: [
          "Standard SEO eligibility: the page must be indexed and eligible to be shown with a snippet. <code>nosnippet</code> and restrictive <code>max-snippet</code> settings limit this.",
          "No special files or markup: Google says you don’t need llms.txt, special schema or Markdown versions to appear in its AI features.",
          "Google Search Console provides a control for whether content is used in Search’s generative AI features.",
          "Googlebot renders JavaScript, but server-rendered content remains more robust.",
        ],
      },
      { type: "h2", content: "Perplexity" },
      { type: "h3", content: "How it retrieves content" },
      {
        type: "p",
        content:
          "Perplexity builds its search index with <code>PerplexityBot</code>, which it says is used to surface and link websites in results and not to train foundation models. <code>Perplexity-User</code> fetches pages when a user asks for them and, according to Perplexity, generally ignores robots.txt because the request is user-initiated.",
      },
      { type: "h3", content: "What it needs from your site" },
      {
        type: "ul",
        items: [
          "Allow <code>PerplexityBot</code> in robots.txt and its published IP ranges through your firewall.",
          "Allow up to 24 hours for changes to take effect.",
          "Perplexity shows sources prominently, so clear titles and descriptive headings directly affect how your page is presented.",
        ],
      },
      { type: "h2", content: "Microsoft Copilot and Claude" },
      {
        type: "p",
        content:
          "Copilot’s web answers are grounded in Bing, so Bing indexing and the <a href='https://www.bing.com/webmasters/help/webmasters-guidelines-30fba23a' " +
          EXT +
          ">Bing Webmaster Guidelines</a> apply. For Claude, Anthropic documents <code>Claude-SearchBot</code> for search quality and <code>Claude-User</code> for user-directed fetches, and says disabling them may reduce visibility in Claude’s search results.",
      },
      { type: "h2", content: "What all platforms have in common" },
      {
        type: "ol",
        items: [
          "<strong>Access.</strong> Each needs its crawler (or Googlebot/Bingbot) to reach your pages without blocks or challenges.",
          "<strong>Content in HTML.</strong> Server-rendered text works for every platform; client-side-only content does not.",
          "<strong>Clear structure.</strong> Descriptive headings and self-contained passages help every system extract the right information.",
          "<strong>Accurate metadata.</strong> Titles and descriptions often shape how sources are presented.",
          "<strong>Authority.</strong> All platforms favour sources that are credible and corroborated.",
        ],
      },
      {
        type: "callout",
        content:
          "<strong>A common mistake:</strong> blocking “AI bots” wholesale at the CDN to stop training, which also blocks OAI-SearchBot, Claude-SearchBot and PerplexityBot. Check what your rules actually do with the <a href='/ai-crawler-checker'>AI crawler checker</a>.",
      },
      {
        type: "p",
        content:
          "Optimising for these platforms improves eligibility; it doesn’t guarantee that any of them will cite you. Run a <a href='/#assess'>free readiness check</a> to confirm the foundations are in place.",
      },
      { type: "h2", content: "Sources" },
      {
        type: "ul",
        items: [
          `<a href='https://developers.openai.com/api/docs/bots' ${EXT}>OpenAI - Overview of OpenAI crawlers</a>`,
          `<a href='https://developers.google.com/search/docs/appearance/ai-features' ${EXT}>Google Search Central - AI features and your website</a>`,
          `<a href='https://developers.google.com/crawling/docs/google-extended' ${EXT}>Google - Google-Extended</a>`,
          `<a href='https://docs.perplexity.ai/guides/bots' ${EXT}>Perplexity - Perplexity crawlers</a>`,
          `<a href='https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler' ${EXT}>Anthropic - Does Anthropic crawl data from the web?</a>`,
        ],
      },
    ],
  },

  {
    slug: "get-cited-in-ai-answers",
    title: "How to Get Your Brand Cited in AI-Generated Answers",
    seoTitle: "How to Get Cited by ChatGPT and Other AI Answers",
    description:
      "What makes a page citable by ChatGPT, Perplexity, Gemini and Google AI Overviews: access, citable passages, evidence, entity consistency and corroboration - and why no one can guarantee citations.",
    publishedAt: "2026-12-14",
    author: "Supercode",
    category: "GEO & AEO",
    tags: ["how to get cited by ChatGPT", "AI citations", "GEO", "AEO", "brand visibility"],
    readingTimeMinutes: 8,
    related: ["generative-engine-optimization-guide", "measure-brand-visibility-ai-search", "what-is-ai-search-visibility"],
    sections: [
      {
        type: "p",
        content:
          "A citation in an AI answer - a link to your page as a source - is the most direct form of AI search visibility. It credits your company with the information, and gives the user a route to your site. Nobody can guarantee citations: the platforms don’t publish their selection logic, and answers change. But the conditions that make a page citable are reasonably well understood.",
      },
      { type: "h2", content: "1. Be retrievable" },
      {
        type: "p",
        content:
          "A system can only cite what it has retrieved. For ChatGPT search that means allowing OAI-SearchBot; for Perplexity, PerplexityBot; for Google’s AI features, being indexed by Googlebot and eligible for a snippet; for Copilot, being indexed by Bing. Check firewall rules as well as robots.txt. <a href='/blog/check-if-chatgpt-can-crawl-your-website'>How to check whether ChatGPT can crawl your website</a> walks through the steps.",
      },
      { type: "h2", content: "2. Write citable passages" },
      {
        type: "p",
        content:
          "Systems cite the source of a specific claim. The easier it is to lift a precise, self-contained statement from your page, the more useful the page is as a source.",
      },
      {
        type: "ul",
        items: [
          "<strong>Make definitive, specific statements.</strong> “The X200 sensor operates from −40°C to 85°C” is citable. “Built for extreme conditions” is not.",
          "<strong>Answer the question first.</strong> Put the direct answer at the start of the section, then the explanation.",
          "<strong>Name the subject.</strong> Use the product or company name rather than “it” or “we” in key statements.",
          "<strong>Use headings that match questions.</strong> A heading such as “How long does implementation take?” signals what the passage answers.",
        ],
      },
      { type: "h2", content: "3. Provide evidence" },
      {
        type: "p",
        content:
          "Pages that support their claims with data, named sources and quotations give a system something verifiable. In the original <a href='https://arxiv.org/abs/2311.09735' " +
          EXT +
          ">GEO research</a>, adding citations, quotations and statistics improved how visible a source was in generated answers in the authors’ benchmark. Real-world platforms differ from a research benchmark, but the direction is consistent with how they present sources.",
      },
      {
        type: "p",
        content:
          "Original material is particularly valuable: proprietary research, benchmark data, detailed documentation and specifications that exist nowhere else. If the fact is only available from you, you are the natural source to cite.",
      },
      { type: "h2", content: "4. Be the canonical source for your own facts" },
      {
        type: "p",
        content:
          "AI answers about your company are frequently built from third-party pages - directories, old press releases, review sites - because the company’s own site is vague, outdated or inaccessible. Make your site the clearest source for:",
      },
      {
        type: "ul",
        items: [
          "What the company does, for whom, and where.",
          "Current product and service names, and what each does.",
          "Leadership, locations, certifications and key facts.",
          "Pricing models or ranges, where you can share them.",
        ],
      },
      {
        type: "p",
        content:
          "Keep these consistent with structured data and major third-party profiles so systems see corroboration rather than conflict.",
      },
      { type: "h2", content: "5. Earn corroboration" },
      {
        type: "p",
        content:
          "Platforms favour information that is supported by multiple independent sources. Analyst coverage, industry media, standards bodies, customer reviews and reputable directories all contribute. This is PR and communications work rather than website work, but it is often what separates brands that are cited from those that are not.",
      },
      { type: "h2", content: "6. Keep content current" },
      {
        type: "p",
        content:
          "Show publication and update dates, maintain key pages when products change, and retire outdated content. For time-sensitive questions, stale pages are less likely to be used - and more likely to cause inaccurate answers when they are.",
      },
      { type: "h2", content: "What doesn’t work" },
      {
        type: "ul",
        items: [
          "<strong>Hidden text or prompt injection</strong> aimed at AI systems - it risks penalties and reputational damage.",
          "<strong>Mass-produced thin pages</strong> targeting every possible prompt - they dilute authority.",
          "<strong>Structured data that doesn’t match visible content</strong> - it is against Google’s guidelines and undermines trust.",
          "<strong>Relying on llms.txt alone</strong> - it is optional, and Google Search does not use it.",
        ],
      },
      {
        type: "callout",
        content:
          "Start by making sure nothing technical stands in the way: run the <a href='/#assess'>free AI visibility assessment</a> to check crawler access, structure, metadata and authority signals. Then track citations over time using the method in <a href='/blog/measure-brand-visibility-ai-search'>how to measure brand visibility across AI search platforms</a>.",
      },
      { type: "h2", content: "Sources" },
      {
        type: "ul",
        items: [
          `<a href='https://arxiv.org/abs/2311.09735' ${EXT}>Aggarwal et al. - GEO: Generative Engine Optimization</a>`,
          `<a href='https://developers.google.com/search/docs/appearance/ai-features' ${EXT}>Google Search Central - AI features and your website</a>`,
          `<a href='https://developers.google.com/search/docs/appearance/structured-data/sd-policies' ${EXT}>Google Search Central - Structured data general guidelines</a>`,
          `<a href='https://developers.openai.com/api/docs/bots' ${EXT}>OpenAI - Overview of OpenAI crawlers</a>`,
        ],
      },
    ],
  },
]
