/* Vercel function: check whether links work.
 * POST /check-links  {"urls": ["https://example.com/page.md", ...]}  (at most 10)
 * -> {"results": [{url, state, status, finalUrl, reason}, ...]}
 * Rewritten from /check-links by vercel.json. Safety rules are in lib/linkcheck.js. */
'use strict';

const { checkLinks } = require('../../llms-text-validator/lib/linkcheck.js');

const MAX_URLS = 10;
const MAX_BODY = 64 * 1024;

function readJson(req) {
  if (req.body && typeof req.body === 'object') return Promise.resolve(req.body);
  if (typeof req.body === 'string') return Promise.resolve(JSON.parse(req.body));
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (c) => {
      size += c.length;
      if (size > MAX_BODY) { reject(new Error('too large')); req.destroy(); return; }
      chunks.push(c);
    });
    req.on('end', () => {
      try { resolve(JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}')); } catch (e) { reject(e); }
    });
    req.on('error', reject);
  });
}

function send(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
}

async function handler(req, res) {
  if (req.method !== 'POST') return send(res, 405, { error: 'Use POST' });
  let body;
  try { body = await readJson(req); } catch (e) { return send(res, 400, { error: 'Send JSON: {"urls": [...]}' }); }
  const urls = Array.isArray(body && body.urls) ? body.urls.filter((u) => typeof u === 'string' && u.length <= 2048) : null;
  if (!urls || !urls.length) return send(res, 400, { error: 'Send JSON: {"urls": [...]}' });
  if (urls.length > MAX_URLS) return send(res, 400, { error: `At most ${MAX_URLS} links per request` });
  const results = await checkLinks(urls, { concurrency: MAX_URLS });
  send(res, 200, { results });
}

module.exports = handler;
module.exports.MAX_URLS = MAX_URLS;
