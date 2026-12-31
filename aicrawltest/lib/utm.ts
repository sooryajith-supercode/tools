/**
 * Builds a supercode.in link tagged with UTM parameters, so Supercode's analytics
 * shows the visit came from AI Crawl Test and which link was clicked.
 *
 *   supercodeUrl("/contact", "supercode_section_contact")
 *   → https://www.supercode.in/contact?utm_source=aicrawltest&utm_medium=referral&utm_campaign=ai_crawl_test&utm_content=supercode_section_contact
 */
const SUPERCODE_ORIGIN = "https://www.supercode.in"

export function supercodeUrl(path: string, content: string, medium = "referral") {
  const url = new URL(path, SUPERCODE_ORIGIN)
  url.searchParams.set("utm_source", "aicrawltest")
  url.searchParams.set("utm_medium", medium)
  url.searchParams.set("utm_campaign", "ai_crawl_test")
  url.searchParams.set("utm_content", content)
  return url.toString()
}
