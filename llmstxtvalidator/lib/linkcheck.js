/* Checks whether the links in an llms.txt file work.
 * Used by the Vercel function (api/check-links.js), the local server
 * (serve.js) and the command line (cli.js --links).
 *
 * Each URL gets a HEAD request, or a GET when the server refuses HEAD. Only
 * the status is read; the body is never downloaded. For safety, as the
 * function is public:
 *   - http(s) only, ports 80 and 443, no usernames or passwords
 *   - public addresses only (no localhost, private ranges or cloud metadata),
 *     checked again on every redirect
 *   - at most 5 redirects and 8 seconds per link
 *
 * Result for each URL:
 *   { url, state, status, finalUrl, reason }
 *   state: "ok"         the page works
 *          "redirect"   works, but only after redirecting to finalUrl
 *          "broken"     404/410, a server error, or the site can't be reached
 *          "unverified" the site blocked the check (401/403/429) or it timed out
 */
'use strict';

const dns = require('dns').promises;
const net = require('net');

const MAX_REDIRECTS = 5;
const TIMEOUT_MS = 8000;
const USER_AGENT = 'Mozilla/5.0 (compatible; llmstxt-validator link check)';

function isPrivateIp(ip) {
  if (net.isIPv4(ip)) {
    const [a, b] = ip.split('.').map(Number);
    return a === 0 || a === 10 || a === 127 || a >= 224 ||
      (a === 100 && b >= 64 && b <= 127) ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 192 && b === 0) ||
      (a === 198 && (b === 18 || b === 19));
  }
  const v6 = ip.toLowerCase();
  if (v6.startsWith('::ffff:')) return isPrivateIp(v6.slice(7));
  return v6 === '::' || v6 === '::1' || /^f[cd]/.test(v6) || /^fe[89ab]/.test(v6) || v6.startsWith('ff');
}

class Stop extends Error {
  constructor(state, reason, status) { super(reason); this.state = state; this.status = status || null; }
}

async function vet(raw, opts) {
  let url;
  try { url = new URL(raw); } catch (e) { throw new Stop('broken', 'Not a valid address'); }
  if (!/^https?:$/.test(url.protocol)) throw new Stop('unverified', 'Only http and https links can be checked');
  if (url.username || url.password) throw new Stop('unverified', 'Links with a username or password are not checked');
  if (!opts.allowPrivate && url.port && url.port !== '80' && url.port !== '443') {
    throw new Stop('unverified', 'Only the standard ports 80 and 443 are checked');
  }
  const host = url.hostname.replace(/^\[|\]$/g, '');
  let addrs;
  try {
    addrs = net.isIP(host) ? [{ address: host }] : await dns.lookup(host, { all: true });
  } catch (e) {
    throw new Stop('broken', `The site ${url.hostname} could not be found`);
  }
  if (!opts.allowPrivate && (!addrs.length || addrs.some(a => isPrivateIp(a.address)))) {
    throw new Stop('unverified', 'Private and local addresses are not checked');
  }
  url.hash = '';
  return url;
}

async function request(url, method, signal) {
  const res = await fetch(url, {
    method,
    redirect: 'manual',
    signal,
    headers: { 'User-Agent': USER_AGENT, Accept: 'text/markdown, text/plain, text/html;q=0.9, */*;q=0.8' }
  });
  // Never read the body: cancel it so the connection closes.
  if (res.body) res.body.cancel().catch(() => {});
  return res;
}

function sameAddress(a, b) {
  const strip = (u) => u.replace(/^https?:\/\//i, '').replace(/\/$/, '').toLowerCase();
  return strip(a) === strip(b);
}

async function checkOne(raw, opts) {
  opts = opts || {};
  const signal = AbortSignal.timeout(opts.timeoutMs || TIMEOUT_MS);
  const start = raw;
  try {
    let url = await vet(raw, opts);
    for (let hop = 0; ; hop++) {
      let res = await request(url, 'HEAD', signal);
      // Many servers answer HEAD badly; ask again with GET before judging.
      if (res.status === 405 || res.status === 501 || res.status === 403 || res.status === 400 || res.status === 404) {
        res = await request(url, 'GET', signal);
      }
      const s = res.status;
      if (s >= 300 && s < 400) {
        const loc = res.headers.get('location');
        if (!loc) return { url: start, state: 'unverified', status: s, finalUrl: null, reason: `Redirect (HTTP ${s}) without a target` };
        if (hop >= MAX_REDIRECTS) return { url: start, state: 'broken', status: s, finalUrl: null, reason: 'Too many redirects' };
        url = await vet(new URL(loc, url).href, opts);
        continue;
      }
      const finalUrl = url.href;
      if (s >= 200 && s < 300) {
        const moved = hop > 0 && !sameAddress(finalUrl, new URL(start).href.replace(/#.*$/, ''));
        return { url: start, state: moved ? 'redirect' : 'ok', status: s, finalUrl: moved ? finalUrl : null, reason: null };
      }
      if (s === 404 || s === 410) return { url: start, state: 'broken', status: s, finalUrl, reason: s === 404 ? 'Page not found (HTTP 404)' : 'Page removed (HTTP 410)' };
      if (s === 401 || s === 403 || s === 429 || s === 451) {
        return { url: start, state: 'unverified', status: s, finalUrl, reason: `The site blocked the check (HTTP ${s})` };
      }
      if (s >= 500) return { url: start, state: 'broken', status: s, finalUrl, reason: `Server error (HTTP ${s})` };
      return { url: start, state: 'broken', status: s, finalUrl, reason: `The site returned HTTP ${s}` };
    }
  } catch (err) {
    if (err instanceof Stop) return { url: start, state: err.state, status: err.status, finalUrl: null, reason: err.message };
    if (err.name === 'TimeoutError' || err.name === 'AbortError') {
      return { url: start, state: 'unverified', status: null, finalUrl: null, reason: 'The site took too long to respond' };
    }
    const code = err.cause && err.cause.code;
    const reason = code === 'ECONNREFUSED' ? 'The site refused the connection'
      : /CERT|SSL|TLS/i.test(code || '') ? 'The site\'s security certificate is invalid'
      : 'The site could not be reached' + (code ? ` (${code})` : '');
    return { url: start, state: 'broken', status: null, finalUrl: null, reason };
  }
}

// Check a list of URLs, a few at a time.
async function checkLinks(urls, opts) {
  opts = opts || {};
  const limit = opts.concurrency || 6;
  const out = new Array(urls.length);
  let next = 0;
  async function worker() {
    while (next < urls.length) {
      const i = next++;
      out[i] = await checkOne(urls[i], opts);
      if (opts.onResult) opts.onResult(out[i], i);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, urls.length) }, worker));
  return out;
}

module.exports = { checkOne, checkLinks, isPrivateIp };
