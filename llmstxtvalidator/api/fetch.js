/* Vercel serverless version of serve.js's /fetch route.
 * GET /fetch?url=https://example.com/llms.txt  (rewritten to /api/fetch by vercel.json)
 *
 * Most sites block browser requests (CORS), so the page asks this function to
 * fetch the file. It is public, so it only does what the validator needs:
 *   - http(s) URLs whose path ends in llms.txt or llms-full.txt
 *   - public addresses only (no localhost, private ranges or cloud metadata),
 *     checked again on every redirect
 *   - at most 5 MB, 15 seconds, 5 redirects
 *   - no CORS headers, so other sites can't call it from their pages */
'use strict';

const dns = require('dns').promises;
const net = require('net');

const MAX_BYTES = 5 * 1024 * 1024;
const MAX_REDIRECTS = 5;
const TIMEOUT_MS = 15000;

class UserError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

function isPrivateIp(ip) {
  if (net.isIPv4(ip)) {
    const [a, b] = ip.split('.').map(Number);
    return a === 0 || a === 10 || a === 127 || a >= 224 ||
      (a === 100 && b >= 64 && b <= 127) ||   // carrier-grade NAT
      (a === 169 && b === 254) ||             // link-local, cloud metadata
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 192 && b === 0) ||
      (a === 198 && (b === 18 || b === 19));
  }
  const v6 = ip.toLowerCase();
  if (v6.startsWith('::ffff:')) return isPrivateIp(v6.slice(7));
  return v6 === '::' || v6 === '::1' || /^f[cd]/.test(v6) || /^fe[89ab]/.test(v6) || v6.startsWith('ff');
}

async function checkUrl(raw) {
  let url;
  try { url = new URL(raw || ''); } catch (e) { url = null; }
  if (!url || !/^https?:$/.test(url.protocol)) throw new UserError(400, 'Enter an http(s) URL');
  if (url.username || url.password) throw new UserError(400, 'URLs with a username or password are not supported');
  if (url.port && url.port !== '80' && url.port !== '443') throw new UserError(400, 'Only the standard ports 80 and 443 can be fetched');
  if (!/(^|\/)llms(-full)?\.txt$/i.test(url.pathname)) {
    throw new UserError(400, 'Only files named llms.txt or llms-full.txt can be fetched');
  }
  const host = url.hostname.replace(/^\[|\]$/g, '');
  let addrs;
  try {
    addrs = net.isIP(host) ? [{ address: host }] : await dns.lookup(host, { all: true });
  } catch (e) {
    throw new UserError(502, `Could not find ${url.host}`);
  }
  if (!addrs.length || addrs.some(a => isPrivateIp(a.address))) {
    throw new UserError(400, 'Only public sites can be fetched');
  }
  return url;
}

async function readCapped(res) {
  const declared = Number(res.headers.get('content-length'));
  if (declared > MAX_BYTES) throw new UserError(413, 'That file is over 5 MB');
  const chunks = [];
  let total = 0;
  for await (const chunk of res.body) {
    total += chunk.length;
    if (total > MAX_BYTES) throw new UserError(413, 'That file is over 5 MB');
    chunks.push(chunk);
  }
  return Buffer.concat(chunks.map(c => Buffer.from(c)));
}

async function fetchFollowing(raw, signal) {
  let url = await checkUrl(raw);
  for (let hop = 0; ; hop++) {
    const r = await fetch(url, {
      headers: { Accept: 'text/plain, text/markdown, */*', 'User-Agent': 'llmstxt-validator' },
      redirect: 'manual',
      signal
    });
    if (r.status >= 300 && r.status < 400 && r.headers.get('location')) {
      if (hop >= MAX_REDIRECTS) throw new UserError(502, 'Too many redirects');
      url = await checkUrl(new URL(r.headers.get('location'), url).href);
      continue;
    }
    if (!r.ok) throw new UserError(502, `The site returned HTTP ${r.status}`);
    return { res: r, url };
  }
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (req.method !== 'GET') {
    res.statusCode = 405;
    return res.end('Use GET');
  }
  const target = new URL(req.url, 'http://localhost').searchParams.get('url');
  try {
    const { res: r, url } = await fetchFollowing(target, AbortSignal.timeout(TIMEOUT_MS));
    const buf = await readCapped(r);
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('X-Final-Url', url.href);
    res.setHeader('X-Content-Type', r.headers.get('content-type') || '');
    res.end(buf);
  } catch (err) {
    res.statusCode = err.status || 502;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end(err instanceof UserError ? err.message
      : err.name === 'TimeoutError' ? 'The site took too long to respond'
      : 'Could not reach that site');
  }
};
