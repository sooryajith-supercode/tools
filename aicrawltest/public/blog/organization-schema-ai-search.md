# Organization Schema: Help AI Describe Your Company Correctly

> How to add Organization structured data that gives AI systems an unambiguous, consistent description of your company, with a JSON-LD example.

**Published:** December 15, 2026 | **Reading time:** 3 minutes | **Category:** Content & Schema

Organization markup describes who you are in machine-readable form: name, logo, URL, contact details and links to your official profiles. It's one of the simplest ways to reduce ambiguity about your brand.

## Example

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Example Co",
  "legalName": "Example Co GmbH",
  "url": "https://www.example.com",
  "logo": "https://www.example.com/logo.png",
  "description": "Inventory software for mid-size manufacturers in Europe.",
  "foundingDate": "2014",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Berlin",
    "addressCountry": "DE"
  },
  "sameAs": [
    "https://www.linkedin.com/company/example-co",
    "https://www.wikidata.org/wiki/Q000000"
  ]
}
```

## Tips

- Put it on your home page or About page - one canonical definition.
- Use `sameAs` to link official profiles; this helps systems connect mentions of you across the web.
- Keep every value identical to what's visible on your site and in third-party profiles.
- Use a more specific type where one fits (for example `Corporation`, or a local business type - see [AI search for local businesses](https://aicrawltest.com/blog/ai-search-local-business)).

> Inconsistent facts are a common cause of AI errors - see [what to do when ChatGPT gets your facts wrong](https://aicrawltest.com/blog/chatgpt-wrong-information-about-company).

## Sources

- [Schema.org - Organization](https://schema.org/Organization)
- [Google - General structured data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)

## Related

- [What to Do When ChatGPT Gets Facts About Your Company Wrong](https://aicrawltest.com/blog/chatgpt-wrong-information-about-company.md)
- [AI Search for Local Businesses: How to Get Recommended](https://aicrawltest.com/blog/ai-search-local-business.md)
- [JSON-LD and Structured Data: Making Your Content AI-Readable](https://aicrawltest.com/blog/json-ld-structured-data.md)
