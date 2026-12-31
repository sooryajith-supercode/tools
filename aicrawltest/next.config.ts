import type { NextConfig } from "next"
import { execSync } from "child_process"
import { version } from "./package.json"

let gitHash = "dev"
try {
  gitHash = execSync("git rev-parse --short HEAD").toString().trim()
} catch {
  // not a git repo or git unavailable
}

const isDev = process.env.NODE_ENV !== "production"

// Third parties the browser talks to: Google Tag Manager + GA4, and Supabase (saving scans)
const GOOGLE = "https://www.googletagmanager.com https://*.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com"
const SUPABASE = "https://*.supabase.co wss://*.supabase.co"

const contentSecurityPolicy = [
  "default-src 'self'",
  // Next.js and the GTM/GA bootstrap use inline scripts; dev mode also needs eval for hot reload
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} ${GOOGLE}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  `connect-src 'self' ${GOOGLE} ${SUPABASE}${isDev ? " ws: wss:" : ""}`,
  "frame-src https://www.googletagmanager.com",
  "frame-ancestors 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ")

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  ...(isDev ? [] : [{ key: "Strict-Transport-Security", value: "max-age=31536000" }]),
]

const nextConfig: NextConfig = {
  // Dev only: let any device on the local network (e.g. http://192.168.1.86:3000) load the dev
  // server's scripts. Without this the page renders but nothing on it works (no clicks, no scans).
  // The Wi-Fi address changes, so allow the private ranges rather than one IP.
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", ...(process.env.DEV_ORIGINS?.split(",").map((s) => s.trim()).filter(Boolean) ?? [])],
  env: {
    NEXT_PUBLIC_APP_VERSION: `${version}-${gitHash}`,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          ...securityHeaders,
          {
            key: "Link",
            value: [
              '</llms.txt>; rel="ai-manifest"',
              '</sitemap.xml>; rel="sitemap"',
              '</openapi.json>; rel="service-desc"',
            ].join(", "),
          },
        ],
      },
    ]
  },
}

export default nextConfig
