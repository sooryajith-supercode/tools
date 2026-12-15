'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { validate, parse } = require('../src/validator.js');
const samples = require('../src/samples.js');

const rules = (r) => r.issues.map((i) => i.rule);
const has = (r, rule) => rules(r).includes(rule);

test('clean sample scores 100 with no issues', () => {
  const r = validate(samples.good);
  assert.equal(r.valid, true);
  assert.equal(r.score, 100);
  assert.deepEqual(r.counts, { error: 0, warning: 0, tip: 0 });
  assert.equal(r.stats.sections, 4);
  assert.equal(r.stats.links, 7);
  assert.equal(r.stats.notedPercent, 100);
});

test('problem sample is invalid and catches each planted mistake', () => {
  const r = validate(samples.problems);
  assert.equal(r.valid, false);
  assert.ok(r.score < 70);
  for (const rule of [
    'h1-not-first', 'multiple-h1', 'empty-notes', 'continuation-lines', 'notes-no-colon',
    'item-not-link', 'h3-in-section', 'prose-in-section', 'base-url-misplaced',
    'long-summary', 'insecure-url', 'tracking-params', 'duplicate-url', 'empty-section',
    'ai-directive', 'contact-details', 'horizontal-rule', 'optional-section', 'sitemap-link',
    'marketing-copy'
  ]) {
    assert.ok(has(r, rule), `expected rule ${rule}`);
  }
});

test('empty file', () => {
  const r = validate('');
  assert.equal(r.valid, false);
  assert.ok(has(r, 'empty-file'));
});

test('only an H1 is required', () => {
  const r = validate('# Just a title\n');
  assert.equal(r.valid, true);
  assert.equal(r.counts.error, 0);
});

test('BOM before the H1 is allowed', () => {
  const r = validate('﻿# Title\n\n> Summary.\n');
  assert.ok(!has(r, 'h1-not-first'));
  assert.ok(!has(r, 'missing-h1'));
});

test('Base URL is parsed and validated', () => {
  assert.equal(parse('# T\n\nBase URL: https://x.example/docs/\n').baseUrl, 'https://x.example/docs/');
  assert.ok(has(validate('# T\n\nBase URL: x.example\n'), 'bad-base-url'));
  assert.ok(has(validate('# T\n\nBase URL: https://x.example/docs\n'), 'base-url-slash'));
  assert.ok(has(validate('# T\n\n## S\n- [A](a.md): a\nBase URL: https://x.example/\n'), 'base-url-misplaced'));
});

test('H3 allowed in the top section but not inside H2 sections', () => {
  const top = validate('# T\n\n> S.\n\n### Notes\nSome detail.\n\n## Docs\n- [A](a.md): page a\n');
  assert.ok(!has(top, 'h3-in-section'));
  const inside = validate('# T\n\n> S.\n\n## Docs\n### Sub\n- [A](a.md): page a\n');
  assert.ok(has(inside, 'h3-in-section'));
});

test('section summary before the list is allowed; prose after it is not', () => {
  const ok = validate('# T\n\n> S.\n\n## Docs\nWhat these pages cover.\n- [A](a.md): page a\n');
  assert.equal(ok.counts.error, 0);
  const bad = validate('# T\n\n> S.\n\n## Docs\n- [A](a.md): page a\n\nA long FAQ answer here.\n');
  assert.ok(has(bad, 'prose-in-section'));
});

test('description on the next line is an error', () => {
  const r = validate('# T\n\n> S.\n\n## Docs\n- [A](https://x.example/a/):\n  The description is here.\n');
  assert.ok(has(r, 'empty-notes'));
  assert.ok(has(r, 'continuation-lines'));
});

test('duplicate URLs resolve against Base URL', () => {
  const r = validate('# T\n\n> S.\n\nBase URL: https://x.example/\n\n## A\n- [One](page.md): one\n\n## B\n- [Two](https://x.example/page.md): two\n');
  assert.ok(has(r, 'duplicate-url'));
});

test('different #anchors on one page are not duplicates; identical URLs are', () => {
  const anchors = validate('# T\n\n> S.\n\n## FAQ\n- [Q1](faq.md#q1): first\n- [Q2](faq.md#q2): second\n');
  assert.ok(!has(anchors, 'duplicate-url'));
  const same = validate('# T\n\n> S.\n\n## FAQ\n- [Q1](https://x.example/faq/): first\n- [Q2](https://x.example/faq): second\n');
  assert.ok(has(same, 'duplicate-url'));
});

test('long descriptions warn, 16-30 words tip', () => {
  const words = (n) => Array.from({ length: n }, (_, i) => 'word' + i).join(' ');
  const long = validate(`# T\n\n> S.\n\n## D\n- [A](a.md): ${words(35)}\n`);
  assert.ok(has(long, 'long-description'));
  const mid = validate(`# T\n\n> S.\n\n## D\n- [A](a.md): ${words(20)}\n`);
  assert.ok(has(mid, 'description-words'));
  assert.ok(!has(mid, 'long-description'));
});

test('size checks are warnings or tips, never errors', () => {
  const line = '- [Page](https://x.example/page-NNN.md): A short description of what this page covers\n';
  let body = '# T\n\n> S.\n\n## Pages\n';
  for (let i = 0; i < 800; i++) body += line.replace('NNN', i);
  const r = validate(body);
  assert.ok(has(r, 'file-too-large'));
  assert.ok(has(r, 'split-file'));
  assert.equal(r.counts.error, 0);
});

test('links to Markdown copies avoid the HTML tip', () => {
  const md = validate('# T\n\n> S.\n\n## D\n- [A](a.md): a\n- [B](b.md): b\n- [C](c/index.md): c\n');
  assert.ok(!has(md, 'no-markdown-links'));
  const html = validate('# T\n\n> S.\n\n## D\n- [A](https://x.example/a/): a\n- [B](https://x.example/b/): b\n- [C](https://x.example/c/): c\n');
  assert.ok(has(html, 'no-markdown-links'));
});

test('Windows line endings parse the same', () => {
  const r = validate(samples.good.replace(/\n/g, '\r\n'));
  assert.equal(r.score, 100);
});

test('code blocks in the details section are ignored', () => {
  const r = validate('# T\n\n> S.\n\n```\n# not a heading\n## not a section\n```\n\n## D\n- [A](a.md): a\n');
  assert.equal(r.stats.sections, 1);
  assert.ok(!has(r, 'multiple-h1'));
});

test('heading without a space after # is reported, not counted as prose', () => {
  const r = validate('# Site\n\n> S.\n\n## Company\n- [A](https://a.example/a.md): A\n\n##Authors\n- [B](https://a.example/b.md): B\n');
  const issue = r.issues.find((i) => i.rule === 'heading-no-space');
  assert.ok(issue);
  assert.equal(issue.line, 8);
  assert.match(issue.message, /Write "## Authors"/);
  assert.ok(!has(r, 'prose-in-section'), 'not also reported as prose');
  assert.equal(r.outline.sections.length, 1, 'still read as text, the way parsers read it');
  const fenced = validate('# Site\n\n```\n#!/bin/sh\n```\n');
  assert.ok(!has(fenced, 'heading-no-space'), 'code blocks are ignored');
});
