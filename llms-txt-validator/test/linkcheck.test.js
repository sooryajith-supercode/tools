'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const { checkLinks, checkOne, isPrivateIp } = require('../lib/linkcheck.js');
const { validate, shareReport } = require('../src/validator.js');
const handler = require('../../api/llms-text-validator/check-links.js');

// A local site with one route per case. The checker blocks private addresses,
// so these tests pass allowPrivate.
function startSite() {
  const server = http.createServer((req, res) => {
    const p = req.url;
    if (p === '/ok.md') { res.writeHead(200, { 'Content-Type': 'text/markdown' }); return res.end('# ok'); }
    if (p === '/gone.md') { res.writeHead(404); return res.end('nope'); }
    if (p === '/removed.md') { res.writeHead(410); return res.end(); }
    if (p === '/moved.md') { res.writeHead(301, { Location: '/ok.md' }); return res.end(); }
    if (p === '/slash') { res.writeHead(301, { Location: '/slash/' }); return res.end(); }
    if (p === '/slash/') { res.writeHead(200); return res.end('ok'); }
    if (p === '/blocked.md') { res.writeHead(403); return res.end(); }
    if (p === '/limited.md') { res.writeHead(429); return res.end(); }
    if (p === '/error.md') { res.writeHead(500); return res.end(); }
    if (p === '/no-head.md') {
      if (req.method === 'HEAD') { res.writeHead(405); return res.end(); }
      res.writeHead(200); return res.end('ok');
    }
    if (p === '/loop') { res.writeHead(302, { Location: '/loop' }); return res.end(); }
    if (p === '/to-metadata') { res.writeHead(302, { Location: 'http://169.254.169.254/latest/' }); return res.end(); }
    res.writeHead(404); res.end();
  });
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve(server)));
}

test('link states: ok, broken, redirect, blocked, server error, HEAD refused', async () => {
  const server = await startSite();
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    const paths = ['/ok.md', '/gone.md', '/removed.md', '/moved.md', '/slash', '/blocked.md', '/limited.md', '/error.md', '/no-head.md', '/loop'];
    const results = await checkLinks(paths.map((p) => base + p), { allowPrivate: true });
    const by = Object.fromEntries(results.map((r) => [new URL(r.url).pathname, r]));
    assert.equal(by['/ok.md'].state, 'ok');
    assert.equal(by['/gone.md'].state, 'broken');
    assert.equal(by['/gone.md'].status, 404);
    assert.equal(by['/removed.md'].state, 'broken');
    assert.equal(by['/moved.md'].state, 'redirect');
    assert.equal(by['/moved.md'].finalUrl, base + '/ok.md');
    assert.equal(by['/slash'].state, 'ok', 'adding a trailing slash is not reported as a redirect');
    assert.equal(by['/blocked.md'].state, 'unverified');
    assert.equal(by['/limited.md'].state, 'unverified');
    assert.equal(by['/error.md'].state, 'broken');
    assert.equal(by['/no-head.md'].state, 'ok', 'falls back to GET when HEAD is refused');
    assert.equal(by['/loop'].state, 'broken');
    assert.match(by['/loop'].reason, /Too many redirects/);
  } finally {
    server.close();
  }
});

test('private and local addresses are refused, including through a redirect', async () => {
  for (const ip of ['127.0.0.1', '10.0.0.5', '192.168.1.1', '172.16.0.1', '169.254.169.254', '::1', 'fd00::1']) {
    assert.equal(isPrivateIp(ip), true, ip);
  }
  assert.equal(isPrivateIp('93.184.216.34'), false);

  const local = await checkOne('http://127.0.0.1/page.md');
  assert.equal(local.state, 'unverified');
  assert.match(local.reason, /Private and local/);

  const server = await startSite();
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    // Allowed to reach the local test site, but the redirect target is still checked.
    const r = await checkOne(base + '/to-metadata', { allowPrivate: false });
    assert.equal(r.state, 'unverified');
  } finally {
    server.close();
  }
});

test('non-http links and unknown hosts', async () => {
  assert.equal((await checkOne('ftp://example.com/a')).state, 'unverified');
  assert.equal((await checkOne('not a url')).state, 'broken');
  const r = await checkOne('https://no-such-host.invalid/page.md');
  assert.equal(r.state, 'broken');
  assert.match(r.reason, /could not be found/);
});

test('validator turns link results into issues on the right lines', () => {
  const text = [
    '# Site',
    '',
    '> Summary.',
    '',
    'Base URL: https://site.example/',
    '',
    '## Docs',
    '- [Good](good.md): Works',
    '- [Gone](gone.md): Missing page',
    '- [Moved](https://site.example/old.md): Redirects',
    '- [Blocked](https://other.example/a.md): Blocked',
    '- [Again](good.md#part): Same page as Good'
  ].join('\n');

  const plain = validate(text);
  assert.deepEqual(plain.links, [
    'https://site.example/good.md',
    'https://site.example/gone.md',
    'https://site.example/old.md',
    'https://other.example/a.md'
  ], 'relative links resolve against Base URL, and #fragments are dropped');
  assert.equal(plain.linkCheck.checked, 0);
  assert.ok(!plain.issues.some((i) => /link-|broken-link/.test(i.rule)));

  const linkResults = {
    'https://site.example/good.md': { state: 'ok', status: 200 },
    'https://site.example/gone.md': { state: 'broken', status: 404, reason: 'Page not found (HTTP 404)' },
    'https://site.example/old.md': { state: 'redirect', status: 200, finalUrl: 'https://site.example/new.md' },
    'https://other.example/a.md': { state: 'unverified', status: 403, reason: 'The site blocked the check (HTTP 403)' }
  };
  const r = validate(text, { linkResults });
  const find = (rule) => r.issues.filter((i) => i.rule === rule);
  assert.deepEqual(find('broken-link').map((i) => i.line), [9]);
  assert.equal(find('broken-link')[0].severity, 'warning');
  assert.deepEqual(find('link-redirects').map((i) => i.line), [10]);
  assert.deepEqual(find('link-unverified').map((i) => i.line), [11]);
  assert.deepEqual(
    { checked: r.linkCheck.checked, ok: r.linkCheck.ok, broken: r.linkCheck.broken, redirect: r.linkCheck.redirect, unverified: r.linkCheck.unverified },
    { checked: 4, ok: 1, broken: 1, redirect: 1, unverified: 1 }
  );

  const report = shareReport(r, { text });
  assert.match(report, /A link goes to a page that doesn't work/);
  assert.match(report, /Links checked: 4 of 4 addresses\. 1 work, 1 broken, 1 redirect, 1 could not be checked\./);
  assert.match(report, /Line 9: {2}- \[Gone\]\(gone\.md\): Missing page/);
});

test('relative links without a Base URL or file URL are counted, not checked', () => {
  const r = validate('# Site\n\n> S.\n\n## Docs\n- [A](a.md): A\n- [B](https://b.example/b.md): B\n');
  assert.deepEqual(r.links, ['https://b.example/b.md']);
  assert.equal(r.linkCheck.unresolved, 1);
  const withFile = validate('# Site\n\n> S.\n\n## Docs\n- [A](a.md): A\n', { fileUrl: 'https://c.example/docs/llms.txt' });
  assert.deepEqual(withFile.links, ['https://c.example/docs/a.md']);
});

test('check-links endpoint validates its input', async () => {
  const server = http.createServer(handler);
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const url = `http://127.0.0.1:${server.address().port}/`;
  try {
    assert.equal((await fetch(url)).status, 405);
    assert.equal((await fetch(url, { method: 'POST', body: 'nope' })).status, 400);
    const tooMany = { urls: Array.from({ length: 11 }, (_, i) => `https://x.example/${i}`) };
    assert.equal((await fetch(url, { method: 'POST', body: JSON.stringify(tooMany) })).status, 400);
    const res = await fetch(url, { method: 'POST', body: JSON.stringify({ urls: ['http://127.0.0.1/x.md'] }) });
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.results[0].state, 'unverified', 'the public endpoint refuses local addresses');
  } finally {
    server.close();
  }
});
