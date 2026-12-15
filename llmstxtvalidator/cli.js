#!/usr/bin/env node
/*
 * Command-line llms.txt validator.
 *
 *   node cli.js path/to/llms.txt
 *   node cli.js https://example.com/llms.txt
 *   node cli.js llms.txt --json
 *
 * Exit code 1 when the file has format errors (or warnings, with --strict).
 */
'use strict';

const fs = require('fs');
const path = require('path');
const { validate, report } = require('./src/validator.js');

const args = process.argv.slice(2);
const flags = new Set(args.filter((a) => a.startsWith('--')));
const target = args.find((a) => !a.startsWith('--'));

if (!target || flags.has('--help')) {
  console.log([
    'Usage: node cli.js <file-or-url> [--json] [--strict]',
    '',
    '  <file-or-url>  a local llms.txt file, or an http(s) URL to fetch',
    '  --json         print the full result as JSON',
    '  --strict       exit with code 1 on warnings as well as errors'
  ].join('\n'));
  process.exit(target ? 0 : 2);
}

async function readTarget(t) {
  if (/^https?:\/\//i.test(t)) {
    const res = await fetch(t, { headers: { Accept: 'text/plain, text/markdown, */*' }, redirect: 'follow' });
    if (!res.ok) throw new Error(`Fetching ${t} returned HTTP ${res.status}`);
    const type = res.headers.get('content-type') || '';
    const text = await res.text();
    if (/text\/html/i.test(type) && /^\s*<!doctype html|^\s*<html/i.test(text)) {
      throw new Error(`${t} returned an HTML page, not an llms.txt file`);
    }
    return { text, fileUrl: res.url || t };
  }
  return { text: fs.readFileSync(path.resolve(t), 'utf8'), fileUrl: null };
}

(async () => {
  try {
    const { text, fileUrl } = await readTarget(target);
    const result = validate(text, { fileUrl });
    if (flags.has('--json')) {
      console.log(JSON.stringify(result, null, 2));
    } else {
      console.log(report(result, target));
    }
    const fail = result.counts.error > 0 || (flags.has('--strict') && result.counts.warning > 0);
    process.exit(fail ? 1 : 0);
  } catch (err) {
    console.error('Error: ' + err.message);
    process.exit(2);
  }
})();
