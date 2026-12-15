#!/usr/bin/env node
/* Tiny static server for the validator page. No dependencies.
 *   node serve.js          -> http://localhost:4321
 *   PORT=8080 node serve.js
 * You can also just open index.html directly in a browser. */
'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');

const root = __dirname;
const port = Number(process.env.PORT) || 4321;
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.png': 'image/png',
  '.ico': 'image/x-icon'
};

const MAX_BYTES = 5 * 1024 * 1024;

// POST /check-links checks whether links work (see lib/linkcheck.js).
// GET /fetch?url=https://example.com/llms.txt
// Fetches an llms.txt for the page, since most sites block browser requests (CORS).
// Only answers requests from this machine, so it isn't an open proxy on the network.
async function proxy(req, res, target) {
  const remote = req.socket.remoteAddress || '';
  if (!/^(127\.|::1$|::ffff:127\.)/.test(remote)) {
    res.writeHead(403); return res.end('URL fetching is only available from this computer');
  }
  let url;
  try { url = new URL(target || ''); } catch (e) { url = null; }
  if (!url || !/^https?:$/.test(url.protocol)) {
    res.writeHead(400); return res.end('Enter an http(s) URL');
  }
  try {
    const r = await fetch(url, {
      headers: { Accept: 'text/plain, text/markdown, */*', 'User-Agent': 'llmstxt-validator' },
      redirect: 'follow',
      signal: AbortSignal.timeout(15000)
    });
    if (!r.ok) { res.writeHead(502); return res.end(`The site returned HTTP ${r.status}`); }
    const buf = Buffer.from(await r.arrayBuffer());
    if (buf.length > MAX_BYTES) { res.writeHead(413); return res.end('That file is over 5 MB'); }
    res.writeHead(200, {
      'Content-Type': 'text/plain; charset=utf-8',
      'X-Final-Url': r.url || url.href,
      'X-Content-Type': r.headers.get('content-type') || ''
    });
    res.end(buf);
  } catch (err) {
    const msg = err.name === 'TimeoutError' ? 'The site took too long to respond'
      : `Could not reach ${url.host}` + (err.cause && err.cause.code ? ` (${err.cause.code})` : '');
    res.writeHead(502); res.end(msg);
  }
}

const checkLinksRoute = require('../api/llms-text-validator/check-links.js');

http.createServer((req, res) => {
  if (req.url === '/check-links') {
    const remote = req.socket.remoteAddress || '';
    if (!/^(127\.|::1$|::ffff:127\.)/.test(remote)) {
      res.writeHead(403); return res.end('Link checking is only available from this computer');
    }
    return checkLinksRoute(req, res);
  }
  if (req.url.startsWith('/fetch?')) {
    return proxy(req, res, new URL(req.url, 'http://localhost').searchParams.get('url'));
  }
  let urlPath = decodeURIComponent(req.url.split('?')[0]);
  if (urlPath === '/') urlPath = '/index.html';
  const file = path.normalize(path.join(root, urlPath));
  if (!file.startsWith(root)) { res.writeHead(403); return res.end('Forbidden'); }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
    res.end(data);
  });
}).listen(port, () => {
  console.log(`llms.txt validator running at http://localhost:${port}`);
});
