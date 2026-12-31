import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Find <link rel="alternate" type="text/markdown" href="..."> in HTML
export function findMarkdownLinkTag(html: string): string | null {
  const head = html.slice(0, 15000) // only need the <head>
  const linkTagRegex = /<link\s[^>]+>/gi
  let match: RegExpExecArray | null
  while ((match = linkTagRegex.exec(head)) !== null) {
    const tag = match[0]
    if (/type=["']text\/markdown["']/i.test(tag)) {
      const href = tag.match(/href=["']([^"']+)["']/i)
      if (href) return href[1]
    }
  }
  return null
}
