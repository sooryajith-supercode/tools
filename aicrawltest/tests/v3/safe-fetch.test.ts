import { describe, expect, it } from "vitest"
import { assertPublicUrl, isPrivateIp, safeFetch, UnsafeUrlError } from "@/lib/v3/safe-fetch"

describe("isPrivateIp", () => {
  it.each(["127.0.0.1", "10.1.2.3", "172.16.0.1", "172.31.255.255", "192.168.1.1", "169.254.169.254", "100.64.0.1", "0.0.0.0", "::1", "::", "fd00::1", "fe80::1", "::ffff:127.0.0.1", "::ffff:7f00:1", "64:ff9b::a00:1"])(
    "blocks %s", (ip) => expect(isPrivateIp(ip)).toBe(true),
  )
  it.each(["8.8.8.8", "172.32.0.1", "1.1.1.1", "2606:4700::1111", "::ffff:8.8.8.8"])(
    "allows %s", (ip) => expect(isPrivateIp(ip)).toBe(false),
  )
})

const publicDns = async () => [{ address: "93.184.216.34" }]

describe("assertPublicUrl", () => {
  it("rejects private IP literals, internal names and odd schemes or ports", async () => {
    for (const u of ["http://127.0.0.1/", "http://[::1]/", "http://localhost/", "http://intranet.corp/", "ftp://example.com/", "https://example.com:8080/", "https://user:pw@example.com/"]) {
      await expect(assertPublicUrl(u, { lookup: publicDns })).rejects.toBeInstanceOf(UnsafeUrlError)
    }
  })
  it("rejects a domain that resolves to a private address", async () => {
    await expect(assertPublicUrl("https://evil.example/", { lookup: async () => [{ address: "10.0.0.5" }] })).rejects.toBeInstanceOf(UnsafeUrlError)
  })
  it("rejects when any resolved address is private", async () => {
    await expect(assertPublicUrl("https://mixed.example/", { lookup: async () => [{ address: "8.8.8.8" }, { address: "127.0.0.1" }] })).rejects.toBeInstanceOf(UnsafeUrlError)
  })
  it("accepts a public domain", async () => {
    await expect(assertPublicUrl("https://example.com/", { lookup: publicDns })).resolves.toBeInstanceOf(URL)
  })
})

describe("safeFetch redirects", () => {
  it("refuses a redirect to a private address", async () => {
    const fetchMock = (async (url: string) =>
      url.startsWith("https://example.com")
        ? new Response(null, { status: 302, headers: { location: "http://169.254.169.254/latest/meta-data" } })
        : new Response("secret")) as unknown as typeof fetch
    await expect(safeFetch("https://example.com/", {}, { lookup: publicDns, fetch: fetchMock })).rejects.toBeInstanceOf(UnsafeUrlError)
  })
  it("refuses a redirect to a host that resolves privately", async () => {
    const lookup = async (host: string) => [{ address: host === "example.com" ? "93.184.216.34" : "192.168.0.10" }]
    const fetchMock = (async () => new Response(null, { status: 301, headers: { location: "https://internal.example/" } })) as unknown as typeof fetch
    await expect(safeFetch("https://example.com/", {}, { lookup, fetch: fetchMock })).rejects.toBeInstanceOf(UnsafeUrlError)
  })
  it("follows a public redirect and caps the body size", async () => {
    const fetchMock = (async (url: string) =>
      url === "https://example.com/"
        ? new Response(null, { status: 301, headers: { location: "/home" } })
        : new Response("x".repeat(5000))) as unknown as typeof fetch
    const res = await safeFetch("https://example.com/", { maxBytes: 100 }, { lookup: publicDns, fetch: fetchMock })
    expect(res?.url).toBe("https://example.com/home")
    expect(res?.text.length).toBe(100)
  })
})
