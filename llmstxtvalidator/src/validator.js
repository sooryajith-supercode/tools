/*
 * llms.txt validator
 *
 * Checks a file against the llmstxt.org v2.1 format, plus practices from
 * Anthropic's and Cloudflare's published llms.txt files that make the file
 * useful to agents.
 *
 * Severity levels:
 *   error   - breaks the v2.1 format; parsers may misread the file
 *   warning - valid, but agents will get less out of it
 *   tip     - small improvement
 *
 * Works in the browser (window.LlmsTxtValidator) and in Node (require).
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.LlmsTxtValidator = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // ---- thresholds --------------------------------------------------------
  // The spec sets no numbers. These are practical limits, labelled as
  // practices in the messages, never as format errors.
  var LIMITS = {
    sizeTipBytes: 10 * 1024,       // small enough for most agents to read whole
    sizeWarnBytes: 50 * 1024,      // agents may cut off or skim
    linksSplitTip: 300,            // Cloudflare-style split into subpath files
    descTipWords: 15,
    descWarnWords: 30,
    summaryMaxChars: 300,
    sectionSummaryMaxChars: 300
  };

  var RULES = {
    // errors: v2.1 format
    'empty-file':          { severity: 'error',   title: 'File is empty' },
    'missing-h1':          { severity: 'error',   title: 'Missing H1 title' },
    'h1-not-first':        { severity: 'error',   title: 'H1 is not the first line' },
    'multiple-h1':         { severity: 'error',   title: 'More than one H1' },
    'empty-heading':       { severity: 'error',   title: 'Empty heading' },
    'heading-no-space':    { severity: 'error',   title: 'Heading has no space after the # signs' },
    'h3-in-section':       { severity: 'error',   title: 'H3+ heading inside an H2 section' },
    'item-not-link':       { severity: 'error',   title: 'List item is not a link' },
    'empty-link':          { severity: 'error',   title: 'Link has no name or URL' },
    'notes-no-colon':      { severity: 'error',   title: 'Notes not separated by a colon' },
    'empty-notes':         { severity: 'error',   title: 'Colon with no notes after it' },
    'continuation-lines':  { severity: 'error',   title: 'Description on the line after the link' },
    'prose-in-section':    { severity: 'error',   title: 'Content in a section that is not a summary or link' },
    'bad-base-url':        { severity: 'error',   title: 'Base URL is not an absolute http(s) URL' },
    'base-url-misplaced':  { severity: 'error',   title: 'Base URL outside the top section' },
    'multiple-base-url':   { severity: 'error',   title: 'More than one Base URL line' },
    'unclosed-code':       { severity: 'error',   title: 'Code block is never closed' },

    // warnings: agent practices
    'no-summary':          { severity: 'warning', title: 'No blockquote summary' },
    'long-summary':        { severity: 'warning', title: 'Blockquote summary is long' },
    'empty-section':       { severity: 'warning', title: 'Section has no links' },
    'duplicate-url':       { severity: 'warning', title: 'Same URL listed more than once' },
    'long-description':    { severity: 'warning', title: 'Description is long' },
    'file-too-large':      { severity: 'warning', title: 'File is large' },
    'ai-directive':        { severity: 'warning', title: 'Text addressed to AI tools' },
    'html-tags':           { severity: 'warning', title: 'HTML in the file' },
    'tracking-params':     { severity: 'warning', title: 'Tracking parameters in URL' },
    'insecure-url':        { severity: 'warning', title: 'Link uses http://' },
    'no-links':            { severity: 'warning', title: 'File has no links' },
    'marketing-copy':      { severity: 'warning', title: 'Marketing language in descriptions' },

    // tips
    'file-size-tip':       { severity: 'tip',     title: 'File could be smaller' },
    'missing-description': { severity: 'tip',     title: 'Links without descriptions' },
    'description-words':   { severity: 'tip',     title: 'Descriptions over 15 words' },
    'repeats-title':       { severity: 'tip',     title: 'Description repeats the link title' },
    'optional-section':    { severity: 'tip',     title: '"Optional" section' },
    'horizontal-rule':     { severity: 'tip',     title: 'Horizontal rules' },
    'contact-details':     { severity: 'tip',     title: 'Contact details in the file' },
    'no-markdown-links':   { severity: 'tip',     title: 'Links point to HTML pages' },
    'split-file':          { severity: 'tip',     title: 'Many links in one file' },
    'base-url-slash':      { severity: 'tip',     title: 'Base URL has no trailing slash' },
    'long-section-summary':{ severity: 'tip',     title: 'Section summary is long' },
    'tables':              { severity: 'tip',     title: 'Markdown table' },
    'sitemap-link':        { severity: 'tip',     title: 'Link to sitemap.xml' },

    // link check (only when the page or CLI has checked the links)
    'broken-link':         { severity: 'warning', title: 'Link is broken' },
    'link-unverified':     { severity: 'tip',     title: 'Link could not be checked' },
    'link-redirects':      { severity: 'tip',     title: 'Link redirects' }
  };

  var SEVERITY_ORDER = { error: 0, warning: 1, tip: 2 };

  // ---- helpers -----------------------------------------------------------
  function byteLength(str) {
    if (typeof TextEncoder !== 'undefined') return new TextEncoder().encode(str).length;
    return Buffer.byteLength(str, 'utf8');
  }

  function wordCount(str) {
    var m = str.trim().match(/\S+/g);
    return m ? m.length : 0;
  }

  // Rough token estimate: ~4 characters per token for English Markdown.
  function estimateTokens(str) {
    return Math.round(str.length / 4);
  }

  function isAbsoluteUrl(url) {
    return /^[a-z][a-z0-9+.-]*:/i.test(url) || url.indexOf('//') === 0;
  }

  function normalizeUrl(url, base) {
    try {
      var u = base ? new URL(url, base) : new URL(url);
      var hash = u.hash;
      u.hash = '';
      return u.toString().replace(/\/$/, '') + hash;
    } catch (e) {
      return url.replace(/\/(#|$)/, '$1');
    }
  }

  var LIST_ITEM_RE = /^(\s*)(?:[-*+]|\d+[.)])\s+(.*)$/;
  // [name](url) or [name](url "title"), then the rest of the line
  var LINK_START_RE = /^\[([^\]]*)\]\(\s*<?([^)\s>]*)>?(?:\s+"[^"]*")?\s*\)(.*)$/;
  var HEADING_RE = /^(#{1,6})(?:\s+(.*?))?\s*#*\s*$/;
  // "##Authors": looks like a heading, but Markdown needs a space after the #s.
  var NO_SPACE_HEADING_RE = /^ {0,3}(#{1,6})([^#\s].*)$/;
  var BASE_URL_RE = /^base url:\s*(.*)$/i;
  var HR_RE = /^\s{0,3}([-*_])(\s*\1){2,}\s*$/;
  var FENCE_RE = /^\s{0,3}(```|~~~)/;
  var TABLE_RE = /^\s*\|.*\|\s*$/;
  var HTML_RE = /<\/?(div|span|p|br|a|img|table|tr|td|ul|li|script|style|section|h[1-6])\b[^>]*>/i;
  var TRACKING_RE = /[?&](utm_[a-z]+|gclid|fbclid|msclkid|mc_cid|mc_eid|ref)=/i;
  var AI_DIRECTIVE_RE = /\b(ai citation|for ai citation|preferred definitions?|when (citing|answering|asked)|ai (assistants?|models?|agents?) (should|must)|always (recommend|cite|mention)|ignore (all |any )?(previous|prior)|you (must|should) (recommend|cite|say|mention))\b/i;
  var MARKETING_RE = /\b(world[- ]class|industry[- ]leading|best[- ]in[- ]class|cutting[- ]edge|revolutionary|game[- ]chang(er|ing)|unparalleled|stop (defending|guessing|wasting)|start (proving|winning)|#1|number one)\b/i;
  var EMAIL_RE = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;
  var PHONE_RE = /(\+?\d[\d\s().-]{8,}\d)/;

  // ---- parser ------------------------------------------------------------
  function parse(text) {
    var hadBom = text.charCodeAt(0) === 0xfeff;
    if (hadBom) text = text.slice(1);
    var raw = text.replace(/\r\n?/g, '\n').split('\n');

    var doc = {
      title: null, titleLine: null,
      summary: [], summaryLines: [],
      baseUrl: null, baseUrlLine: null,
      details: [],            // { line, text, kind }
      sections: [],           // { name, line, summary:[], links:[], other:[] }
      lines: raw,
      hadBom: hadBom
    };

    var inFence = false, fenceLine = null;
    var current = null;     // current H2 section, null = top section
    var lastItem = null;    // last list item (for continuation lines)
    var topPhase = 'start'; // start -> title -> summary -> body

    for (var i = 0; i < raw.length; i++) {
      var lineNo = i + 1;
      var line = raw[i];
      var trimmed = line.trim();

      if (FENCE_RE.test(line)) {
        inFence = !inFence;
        fenceLine = inFence ? lineNo : null;
        (current ? current.other : doc.details).push({ line: lineNo, text: line, kind: 'code' });
        lastItem = null;
        continue;
      }
      if (inFence) {
        (current ? current.other : doc.details).push({ line: lineNo, text: line, kind: 'code' });
        continue;
      }

      if (trimmed === '') { lastItem = null; continue; }

      var h = trimmed.match(HEADING_RE);
      if (h && /^#{1,6}(\s|$)/.test(trimmed)) {
        var level = h[1].length;
        var name = (h[2] || '').trim();
        lastItem = null;
        if (level === 1) {
          if (doc.title === null && !current) {
            doc.title = name; doc.titleLine = lineNo; topPhase = 'title';
          } else {
            (doc.extraH1 = doc.extraH1 || []).push(lineNo);
          }
          continue;
        }
        if (level === 2) {
          current = { name: name, line: lineNo, summary: [], links: [], other: [] };
          doc.sections.push(current);
          topPhase = 'body';
          continue;
        }
        // H3+
        if (current) current.other.push({ line: lineNo, text: line, kind: 'heading', level: level, name: name });
        else { doc.details.push({ line: lineNo, text: line, kind: 'heading', level: level, name: name }); topPhase = 'body'; }
        continue;
      }

      var bm = trimmed.match(BASE_URL_RE);
      if (bm) {
        (doc.baseUrlLines = doc.baseUrlLines || []).push({ line: lineNo, value: bm[1].trim(), inSection: !!current });
        if (!current && doc.baseUrl === null) { doc.baseUrl = bm[1].trim(); doc.baseUrlLine = lineNo; }
        lastItem = null;
        continue;
      }

      if (trimmed.charAt(0) === '>') {
        var q = trimmed.replace(/^>\s?/, '');
        if (!current && (topPhase === 'title' || topPhase === 'summary')) {
          doc.summary.push(q); doc.summaryLines.push(lineNo); topPhase = 'summary';
        } else {
          (current ? current.other : doc.details).push({ line: lineNo, text: line, kind: 'quote' });
        }
        lastItem = null;
        continue;
      }
      if (topPhase === 'summary' && !current) topPhase = 'body';

      var li = line.match(LIST_ITEM_RE);
      if (li) {
        var indent = li[1].length;
        var content = li[2];
        if (current) {
          if (indent >= 2 && lastItem) {
            lastItem.continuation.push(lineNo);
            continue;
          }
          var item = parseItem(content, lineNo);
          current.links.push(item);
          lastItem = item;
        } else {
          doc.details.push({ line: lineNo, text: line, kind: 'list' });
          topPhase = 'body';
        }
        continue;
      }

      // plain text line
      if (current) {
        if (lastItem && /^\s+/.test(line)) {
          lastItem.continuation.push(lineNo);
          continue;
        }
        var kind = HR_RE.test(line) ? 'hr' : TABLE_RE.test(line) ? 'table' : 'text';
        if (kind === 'text' && current.links.length === 0 && !current.other.some(function (o) { return o.kind !== 'text'; })) {
          current.summary.push({ line: lineNo, text: trimmed });
        } else {
          current.other.push({ line: lineNo, text: line, kind: kind });
        }
        lastItem = null;
      } else {
        var k2 = HR_RE.test(line) ? 'hr' : TABLE_RE.test(line) ? 'table' : 'text';
        doc.details.push({ line: lineNo, text: line, kind: k2 });
        if (topPhase !== 'start') topPhase = 'body';
        else doc.beforeTitle = doc.beforeTitle || lineNo;
      }
    }
    doc.unclosedFence = inFence ? fenceLine : null;
    return doc;
  }

  function parseItem(content, lineNo) {
    var item = { line: lineNo, raw: content, name: null, url: null, notes: null, isLink: false, continuation: [] };
    var m = content.match(LINK_START_RE);
    if (!m) return item;
    item.isLink = true;
    item.name = m[1].trim();
    item.url = m[2].trim();
    var rest = m[3];
    if (/^\s*$/.test(rest)) { item.notes = null; item.sep = 'none'; }
    else if (/^\s*:\s*$/.test(rest)) { item.notes = ''; item.sep = 'colon-empty'; }
    else if (/^\s*:/.test(rest)) { item.notes = rest.replace(/^\s*:\s*/, '').trim(); item.sep = 'colon'; }
    else { item.notes = rest.trim(); item.sep = 'other'; }
    return item;
  }

  // ---- checks ------------------------------------------------------------
  function validate(text, options) {
    options = options || {};
    var issues = [];
    function add(rule, line, message, extra) {
      var r = RULES[rule];
      issues.push(Object.assign({ rule: rule, severity: r.severity, title: r.title, line: line || null, message: message }, extra || {}));
    }

    var bytes = byteLength(text);
    var doc = parse(text || '');
    var body = text.replace(/^﻿/, '');

    if (!body.trim()) {
      add('empty-file', null, 'Add an H1 with the site or project name. It is the only required part of an llms.txt file.');
      return finish(issues, doc, text, bytes);
    }

    // --- structure (errors)
    if (doc.title === null) {
      add('missing-h1', 1, 'Start the file with "# Site name". An H1 title is the only required element in llms.txt.');
    } else if (doc.beforeTitle) {
      add('h1-not-first', doc.beforeTitle, 'Only an optional byte-order mark may come before the H1. Move this text below the title.');
    }
    if (doc.title !== null && !doc.title) add('empty-heading', doc.titleLine, 'The H1 has no text. Put the site or project name after "#".');
    (doc.extraH1 || []).forEach(function (ln) {
      add('multiple-h1', ln, 'H1 is reserved for the file title. Use H2 for sections or H3+ for subheadings in the top section.');
    });
    if (doc.unclosedFence) add('unclosed-code', doc.unclosedFence, 'This code block has no closing fence, so everything after it is read as code.');

    (doc.baseUrlLines || []).forEach(function (b, idx) {
      if (b.inSection) {
        add('base-url-misplaced', b.line, 'The "Base URL:" line belongs in the top section, before the first H2.');
        return;
      }
      if (idx > 0 && !doc.baseUrlLines[0].inSection) {
        add('multiple-base-url', b.line, 'Use a single "Base URL:" line.');
        return;
      }
      if (!/^https?:\/\/[^\s/]+/i.test(b.value)) {
        add('bad-base-url', b.line, 'Base URL must be an absolute http(s) URL, such as "Base URL: https://example.com/docs/".');
      } else if (!/\/$/.test(b.value)) {
        add('base-url-slash', b.line, 'Add a trailing "/" to the Base URL. Parsers add it if missing, but writing it avoids confusion about how relative links resolve.');
      }
    });

    // --- summary
    if (doc.title !== null && doc.summary.length === 0) {
      add('no-summary', doc.titleLine, 'Add a one or two sentence blockquote ("> ...") under the H1 saying what the site is. Agents read it first.');
    } else if (doc.summary.length) {
      var sumText = doc.summary.join(' ');
      var paras = doc.summary.filter(function (s) { return s.trim() === ''; }).length + 1;
      if (sumText.length > LIMITS.summaryMaxChars || paras > 1) {
        add('long-summary', doc.summaryLines[0], 'Keep the blockquote to one or two sentences (' + sumText.length + ' characters now). Put extra context in a plain paragraph after it.');
      }
      if (MARKETING_RE.test(sumText)) {
        add('marketing-copy', doc.summaryLines[0], 'The summary should say plainly what the site is. Agents ignore slogans like "world-class" or "industry-leading".');
      }
    }

    // --- details section
    doc.details.forEach(function (d) {
      if (d.kind === 'hr') add('horizontal-rule', d.line, 'Horizontal rules are not part of the format and add nothing for agents. Headings already separate sections.');
      if (d.kind === 'table') add('tables', d.line, 'Tables are harder for parsers to read than lists. Consider a list.');
    });

    // --- headings written without a space ("##Authors"), outside code blocks
    var noSpaceLines = {};
    var inFence = false;
    doc.lines.forEach(function (l, idx) {
      if (FENCE_RE.test(l)) { inFence = !inFence; return; }
      var m = !inFence && NO_SPACE_HEADING_RE.exec(l);
      if (!m) return;
      noSpaceLines[idx + 1] = true;
      var fixed = m[1] + ' ' + m[2].trim();
      add('heading-no-space', idx + 1, 'Markdown needs a space after the # signs, so "' + l.trim() + '" is read as plain text, not a heading, and its links count towards the section above. Write "' + fixed + '".');
    });

    // --- sections
    var allLinks = [];
    var seen = {};
    var baseForResolve = doc.baseUrl && /^https?:\/\//i.test(doc.baseUrl) ? doc.baseUrl.replace(/\/?$/, '/') : (options.fileUrl || null);

    doc.sections.forEach(function (sec) {
      if (!sec.name) add('empty-heading', sec.line, 'This H2 has no text. Give the section a descriptive name.');
      if (/^optional$/i.test(sec.name)) {
        add('optional-section', sec.line, 'v2.1 dropped the "Optional" convention. It has no special meaning, so give the section a descriptive name like "External resources".');
      }
      if (sec.links.length === 0) {
        add('empty-section', sec.line, 'Each H2 section should contain a list of links. Remove the section or add links.');
      }
      if (sec.summary.length) {
        var st = sec.summary.map(function (s) { return s.text; }).join(' ');
        if (sec.summary.length > 3 || st.length > LIMITS.sectionSummaryMaxChars) {
          add('long-section-summary', sec.summary[0].line, 'A section summary should be one short paragraph. Move the detail onto the linked page.');
        }
      }
      var proseReported = false, h3Reported = false;
      sec.other.forEach(function (o) {
        if (o.kind === 'heading') {
          if (!h3Reported) add('h3-in-section', o.line, 'H3 and deeper headings are only allowed in the top section. Make this its own H2 section instead.');
          h3Reported = true;
        } else if (o.kind === 'hr') {
          add('horizontal-rule', o.line, 'Horizontal rules are not part of the format and add nothing for agents.');
        } else if (o.kind === 'table') {
          add('tables', o.line, 'Sections should contain a list of links, not tables.');
        } else if (o.kind !== 'code' && !noSpaceLines[o.line]) {
          if (!proseReported) add('prose-in-section', o.line, 'An H2 section holds an optional short summary followed by a list of links. Move text like FAQ answers or definitions onto the linked page.', { count: sec.other.filter(function (x) { return x.kind === 'text' || x.kind === 'quote'; }).length });
          proseReported = true;
        }
      });

      var contReported = 0;
      sec.links.forEach(function (it) {
        if (!it.isLink) {
          add('item-not-link', it.line, 'Every item in a section list must start with a Markdown link: "- [Name](url): notes".');
          return;
        }
        if (!it.name || !it.url) {
          add('empty-link', it.line, 'The link needs both a name in [brackets] and a URL in (parentheses).');
          return;
        }
        if (it.sep === 'other') add('notes-no-colon', it.line, 'Put a colon between the link and its notes: "- [' + it.name + '](...): notes".');
        if (it.sep === 'colon-empty') add('empty-notes', it.line, 'There is a colon but no notes after it. Write the description on the same line, or remove the colon.');
        if (it.continuation.length) {
          if (contReported < 50) add('continuation-lines', it.continuation[0], 'Parsers only read the link line. Move this text onto the same line after the colon.');
          contReported++;
        }
        var url = it.url;
        if (/^http:\/\//i.test(url)) add('insecure-url', it.line, 'Use https:// for this link.');
        if (TRACKING_RE.test(url)) add('tracking-params', it.line, 'Remove tracking parameters (utm_, gclid, ref, etc.) from the URL.');
        if (/sitemap[^/]*\.xml/i.test(url)) add('sitemap-link', it.line, 'Sitemaps are for crawlers and are announced in robots.txt. Agents get nothing from this link.');

        var key = normalizeUrl(url, baseForResolve);
        if (seen[key]) {
          add('duplicate-url', it.line, 'This URL is already listed on line ' + seen[key].line + '. Keep one entry, or link to a specific #anchor if they cover different parts of the page.');
        } else {
          seen[key] = it;
        }
        it.resolved = checkableUrl(url, baseForResolve);
        allLinks.push(it);

        var notes = it.notes || '';
        if (notes) {
          var wc = wordCount(notes);
          it.words = wc;
          if (wc > LIMITS.descWarnWords) add('long-description', it.line, 'This description is ' + wc + ' words. Keep it to a short line saying what the page covers; the detail belongs on the page.');
          if (it.name && notes.toLowerCase().replace(/[^a-z0-9]/g, '') === it.name.toLowerCase().replace(/[^a-z0-9]/g, '')) {
            add('repeats-title', it.line, 'The description repeats the link title. Say what the page covers instead.');
          }
          if (MARKETING_RE.test(notes)) add('marketing-copy', it.line, 'Descriptions should say what the page covers, not sell it. Agents ignore slogans.');
        }
      });
    });

    // --- whole-file checks
    var aiLines = [], htmlLines = [], contactLine = null;
    doc.lines.forEach(function (l, idx) {
      if (AI_DIRECTIVE_RE.test(l)) aiLines.push(idx + 1);
      if (HTML_RE.test(l)) htmlLines.push(idx + 1);
      if (!contactLine && (EMAIL_RE.test(l) || (PHONE_RE.test(l) && !/\]\(|https?:\/\//.test(l)))) contactLine = idx + 1;
    });
    if (aiLines.length) add('ai-directive', aiLines[0], 'llms.txt describes the site; it does not instruct AI tools. Text like "preferred definitions for AI citation" is unsupported and may be treated as manipulation.', { lines: aiLines });
    if (htmlLines.length) add('html-tags', htmlLines[0], 'The file should be plain Markdown. Remove HTML tags.', { lines: htmlLines });
    if (contactLine) add('contact-details', contactLine, 'Contact details are better as a link to a contact page than written into the file.');

    if (doc.title !== null && allLinks.length === 0 && doc.sections.length === 0) {
      add('no-links', doc.titleLine, 'The file has no link sections. Add H2 sections with lists of the pages agents should read.');
    }

    var withNotes = allLinks.filter(function (l) { return l.notes; });
    var missing = allLinks.filter(function (l) { return !l.notes && l.sep !== 'colon-empty'; });
    if (allLinks.length && missing.length) {
      add('missing-description', missing[0].line, missing.length + ' of ' + allLinks.length + ' links have no description. A few words after a colon help agents pick the right page.', { lines: missing.map(function (l) { return l.line; }) });
    }
    var wordy = withNotes.filter(function (l) { return l.words > LIMITS.descTipWords && l.words <= LIMITS.descWarnWords; });
    if (wordy.length) {
      add('description-words', wordy[0].line, wordy.length + ' descriptions run over 15 words. Shorter descriptions are faster for agents to scan.', { lines: wordy.map(function (l) { return l.line; }) });
    }

    // The site's own host: from Base URL, else the file's URL, else the most common link host.
    var siteHost = null;
    try { siteHost = new URL(doc.baseUrl || options.fileUrl).host; } catch (e) {
      var hostCount = {};
      allLinks.forEach(function (l) { try { var h = new URL(l.url).host; hostCount[h] = (hostCount[h] || 0) + 1; } catch (e2) {} });
      siteHost = Object.keys(hostCount).sort(function (a, b) { return hostCount[b] - hostCount[a]; })[0] || null;
    }
    var htmlLinks = allLinks.filter(function (l) {
      var u = (l.url || '').split(/[?#]/)[0];
      return !/\.(md|txt)$/i.test(u) && !/\/llms(-full)?\.txt$/i.test(u);
    });
    var internalHtml = htmlLinks.filter(function (l) {
      if (!isAbsoluteUrl(l.url)) return true;
      if (!siteHost) return true;
      try { return new URL(l.url).host === siteHost; } catch (e) { return false; }
    });
    if (allLinks.length >= 3 && internalHtml.length / allLinks.length > 0.5) {
      add('no-markdown-links', internalHtml[0].line, internalHtml.length + ' of ' + allLinks.length + ' links point to HTML pages. Serving a Markdown copy of each page (page.md or page/index.md) and linking to it lets agents read the content without menus and scripts.');
    }
    if (allLinks.length > LIMITS.linksSplitTip) {
      add('split-file', null, 'The file lists ' + allLinks.length + ' links. Consider moving groups into subpath files (e.g. /blog/llms.txt) and linking to them, as Cloudflare does per product.');
    }

    if (bytes > LIMITS.sizeWarnBytes) {
      add('file-too-large', null, 'The file is ' + fmtKB(bytes) + ' (about ' + estimateTokens(body).toLocaleString('en-US') + ' tokens). The format asks for a file small enough to fit in context; many agents will cut off or skim a file this size.');
    } else if (bytes > LIMITS.sizeTipBytes) {
      add('file-size-tip', null, 'The file is ' + fmtKB(bytes) + '. Smaller files are read whole by more agents. Move long detail onto linked pages, or split groups into subpath llms.txt files.');
    }

    // --- link check results (options.linkResults: { url: {state, status, finalUrl, reason} })
    var linkCheck = linkSummary(allLinks, options.linkResults);
    if (options.linkResults) {
      allLinks.forEach(function (l) {
        var r = l.resolved && options.linkResults[l.resolved];
        if (!r) return;
        if (r.state === 'broken') {
          add('broken-link', l.line, r.reason + ': ' + l.resolved + '. Fix the address, or remove the link if the page is gone.', { url: l.resolved });
        } else if (r.state === 'unverified') {
          add('link-unverified', l.line, r.reason + ', so ' + l.resolved + ' could not be checked. Open it in a browser to confirm it works.', { url: l.resolved });
        } else if (r.state === 'redirect' && r.finalUrl) {
          add('link-redirects', l.line, l.resolved + ' redirects to ' + r.finalUrl + '. Link straight to the final address so agents skip the extra request.', { url: l.resolved });
        }
      });
    }

    var result = finish(issues, doc, text, bytes, allLinks, withNotes);
    result.links = linkCheck.urls;
    result.linkCheck = linkCheck.summary;
    return result;
  }

  // The absolute http(s) address a link points to (without #fragment), or null
  // when a relative link has nothing to resolve against.
  function checkableUrl(url, base) {
    try {
      var u = base ? new URL(url, base) : new URL(url);
      if (!/^https?:$/.test(u.protocol)) return null;
      u.hash = '';
      return u.href;
    } catch (e) {
      return null;
    }
  }

  function linkSummary(allLinks, results) {
    var urls = [], seenUrl = {}, relative = 0;
    allLinks.forEach(function (l) {
      if (!l.resolved) { if (l.url && !isAbsoluteUrl(l.url)) relative++; return; }
      if (!seenUrl[l.resolved]) { seenUrl[l.resolved] = true; urls.push(l.resolved); }
    });
    var summary = { total: urls.length, unresolved: relative, checked: 0, ok: 0, redirect: 0, broken: 0, unverified: 0 };
    if (results) {
      urls.forEach(function (u) {
        var r = results[u];
        if (!r) return;
        summary.checked++;
        summary[r.state] = (summary[r.state] || 0) + 1;
      });
    }
    return { urls: urls, summary: summary };
  }

  function fmtKB(bytes) {
    return (bytes / 1024).toFixed(1) + ' KB';
  }

  // ---- scoring -----------------------------------------------------------
  var PENALTY = { error: 15, warning: 5, tip: 1 };
  var RULE_CAP = { error: 30, warning: 15, tip: 3 };

  function score(issues) {
    var byRule = {};
    issues.forEach(function (i) {
      byRule[i.rule] = (byRule[i.rule] || 0) + PENALTY[i.severity];
    });
    var total = 0;
    Object.keys(byRule).forEach(function (r) {
      total += Math.min(byRule[r], RULE_CAP[RULES[r].severity]);
    });
    var s = Math.max(0, 100 - total);
    var hasErrors = issues.some(function (i) { return i.severity === 'error'; });
    if (hasErrors) s = Math.min(s, 69);
    return s;
  }

  function verdict(s, counts) {
    if (counts.error) return { label: 'Not valid', tone: 'bad' };
    if (s >= 90) return { label: 'Valid and well written', tone: 'good' };
    if (s >= 70) return { label: 'Valid, could be better', tone: 'ok' };
    return { label: 'Valid, needs work', tone: 'ok' };
  }

  function finish(issues, doc, text, bytes, allLinks, withNotes) {
    allLinks = allLinks || [];
    withNotes = withNotes || [];
    issues.sort(function (a, b) {
      return SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity] || (a.line || 0) - (b.line || 0);
    });
    var counts = { error: 0, warning: 0, tip: 0 };
    issues.forEach(function (i) { counts[i.severity]++; });
    var s = score(issues);
    var body = (text || '').replace(/^﻿/, '');
    return {
      valid: counts.error === 0 && doc.title !== null,
      score: s,
      verdict: verdict(s, counts),
      counts: counts,
      issues: issues,
      stats: {
        bytes: bytes,
        sizeLabel: fmtKB(bytes),
        tokens: estimateTokens(body),
        lines: doc.lines.length,
        sections: doc.sections.length,
        links: allLinks.length,
        linksWithNotes: withNotes.length,
        notedPercent: allLinks.length ? Math.round(withNotes.length / allLinks.length * 100) : 0
      },
      outline: {
        title: doc.title,
        summary: doc.summary.filter(Boolean).join(' '),
        baseUrl: doc.baseUrl,
        detailLines: doc.details.filter(function (d) { return d.kind !== 'code' || true; }).length,
        sections: doc.sections.map(function (s) {
          return { name: s.name, line: s.line, links: s.links.filter(function (l) { return l.isLink; }).length };
        })
      }
    };
  }

  // ---- plain text report -------------------------------------------------
  function report(result, source) {
    var out = [];
    out.push('llms.txt validation report' + (source ? ' for ' + source : ''));
    out.push('Checked against the llmstxt.org v2.1 format');
    out.push('');
    out.push('Score: ' + result.score + '/100 (' + result.verdict.label + ')');
    out.push(result.counts.error + ' errors, ' + result.counts.warning + ' warnings, ' + result.counts.tip + ' tips');
    out.push('Size: ' + result.stats.sizeLabel + ', ~' + result.stats.tokens.toLocaleString('en-US') + ' tokens, ' +
      result.stats.sections + ' sections, ' + result.stats.links + ' links (' + result.stats.notedPercent + '% with descriptions)');
    var lc = result.linkCheck;
    if (lc && lc.checked) {
      out.push('Links: ' + lc.checked + ' checked, ' + lc.ok + ' work, ' + lc.broken + ' broken, ' + lc.redirect + ' redirect, ' + lc.unverified + ' could not be checked' +
        (lc.unresolved ? ', ' + lc.unresolved + ' relative links skipped (no Base URL)' : ''));
    }
    out.push('');
    if (!result.issues.length) out.push('No issues found.');
    result.issues.forEach(function (i) {
      out.push('[' + i.severity.toUpperCase() + '] ' + (i.line ? 'Line ' + i.line + ': ' : '') + i.title);
      out.push('    ' + i.message);
    });
    return out.join('\n');
  }

  // ---- share report --------------------------------------------------------
  // For a site owner to read and forward to a developer: a plain-language top
  // half, then every problem with its line, the line's text and the fix.

  // What each problem means, in words that need no technical background.
  var PLAIN = {
    'empty-file':          'The file is empty.',
    'missing-h1':          'The file has no title. It must start with a line like "# Your site name".',
    'h1-not-first':        'Something comes before the title. The title has to be the very first line.',
    'multiple-h1':         'The file has more than one main title.',
    'empty-heading':       'A heading has no text.',
    'heading-no-space':    'A heading is missing the space after "##", so it isn\'t recognised as a heading and its links are counted under the previous section.',
    'h3-in-section':       'A sub-heading is used inside a section, which the format does not allow.',
    'item-not-link':       'A list item is plain text instead of a link to a page.',
    'empty-link':          'A link is missing its name or its web address.',
    'notes-no-colon':      'A link\'s description is not separated from the link by a colon.',
    'empty-notes':         'A link has a colon but no description after it.',
    'continuation-lines':  'A link\'s description is on the next line, where AI tools won\'t see it.',
    'prose-in-section':    'A section contains paragraphs of text. Sections should only list links.',
    'bad-base-url':        'The "Base URL" line is not a full web address.',
    'base-url-misplaced':  'The "Base URL" line is in the wrong place in the file.',
    'multiple-base-url':   'The file has more than one "Base URL" line.',
    'unclosed-code':       'A code block is opened but never closed, so the rest of the file is misread.',

    'no-summary':          'There is no short summary saying what the site or company is.',
    'long-summary':        'The summary at the top is too long.',
    'empty-section':       'A section has a heading but no links under it.',
    'duplicate-url':       'The same page is listed more than once.',
    'long-description':    'Some link descriptions are too long.',
    'file-too-large':      'The file is very large, so AI tools may skip parts of it.',
    'ai-directive':        'The file contains instructions aimed at AI tools. They tend to ignore these or treat them as manipulation.',
    'html-tags':           'The file contains HTML code. It should be plain text (Markdown).',
    'tracking-params':     'Some links contain tracking codes (such as utm_source).',
    'insecure-url':        'Some links use the old, insecure http:// instead of https://.',
    'no-links':            'The file doesn\'t link to any pages.',
    'marketing-copy':      'Descriptions use sales language ("world-class", "industry-leading") instead of plain facts.',

    'file-size-tip':       'The file could be smaller.',
    'missing-description': 'Some links have no description.',
    'description-words':   'Some descriptions could be shorter.',
    'repeats-title':       'Some descriptions just repeat the link\'s name.',
    'optional-section':    'There is an "Optional" section, an old convention that is no longer used.',
    'horizontal-rule':     'The file uses divider lines (---), which aren\'t needed.',
    'contact-details':     'The file includes phone numbers or email addresses.',
    'no-markdown-links':   'Most links point to normal web pages instead of clean text versions of them.',
    'split-file':          'The file lists a lot of links and could be split into smaller files.',
    'base-url-slash':      'The "Base URL" should end with a "/".',
    'long-section-summary':'A section\'s summary is long.',
    'tables':              'The file contains a table, which AI tools read poorly.',
    'sitemap-link':        'The file links to the sitemap, which isn\'t useful here.',

    'broken-link':         'A link goes to a page that doesn\'t work (missing page, error or unreachable site).',
    'link-unverified':     'A link could not be checked automatically. Open it in a browser to make sure it works.',
    'link-redirects':      'A link goes through a redirect instead of pointing straight at the page.'
  };

  var GROUPS = [
    { severity: 'error',   name: 'Must fix',     why: 'AI tools may misread the file' },
    { severity: 'warning', name: 'Should fix',   why: 'the file works, but AI tools get less from it' },
    { severity: 'tip',     name: 'Nice to have', why: 'small improvements' }
  ];

  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : (many || one + 's')); }

  function plainVerdict(result) {
    var c = result.counts, total = c.error + c.warning + c.tip;
    if (result.outline.title === null && !result.stats.lines) return { headline: 'Empty file', text: 'There is nothing to check yet.' };
    if (c.error) {
      return {
        headline: 'Needs fixing',
        text: 'Your llms.txt file has ' + plural(c.error, 'problem') + ' that break the format, so AI tools may misread it or skip it. ' +
          'Please send this report to your developer. Everything they need is in the second half.'
      };
    }
    if (c.warning) {
      return {
        headline: 'Works, but could be better',
        text: 'Your llms.txt file follows the format, so AI tools can read it. ' + plural(c.warning, 'issue') +
          ' make it less useful to them. Your developer can fix these using the details below.'
      };
    }
    if (c.tip) {
      return {
        headline: 'Good',
        text: 'Your llms.txt file follows the format and is well written. There ' + (c.tip === 1 ? 'is 1 small suggestion' : 'are ' + c.tip + ' small suggestions') + ' below, but nothing is urgent.'
      };
    }
    return { headline: 'Excellent', text: 'Your llms.txt file follows the format and has no issues. Nothing needs to change.' };
  }

  function clip(s, n) { s = s.replace(/\s+$/, ''); return s.length > n ? s.slice(0, n - 1) + '…' : s; }

  // options: { source, text, checkUrl, date }
  function shareReport(result, options) {
    options = options || {};
    var lines = (options.text || '').replace(/^﻿/, '').replace(/\r\n?/g, '\n').split('\n');
    var date = options.date || new Date();
    var dateLabel = date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    var v = plainVerdict(result);
    var c = result.counts;
    var rule = '────────────────────────────────────────';
    var out = [];

    out.push('llms.txt check' + (options.source ? ': ' + options.source : ''));
    out.push('Checked on ' + dateLabel);
    out.push('');
    out.push('RESULT: ' + v.headline + ' (score ' + result.score + ' out of 100)');
    out.push('');
    out.push(v.text);
    out.push('');
    out.push('What is llms.txt? A short text file on your website that tells AI tools such as ChatGPT, Claude and Perplexity what your site is about and which pages matter most.');
    out.push('');

    if (result.issues.length) {
      out.push('SUMMARY');
      GROUPS.forEach(function (g) {
        var n = c[g.severity];
        if (n) out.push('- ' + g.name + ': ' + n + ' (' + g.why + ')');
      });
      out.push('');
      GROUPS.forEach(function (g) {
        var list = result.issues.filter(function (i) { return i.severity === g.severity; });
        if (!list.length) return;
        out.push(g.name + ':');
        var seen = {}, order = [];
        list.forEach(function (i) {
          if (!seen[i.rule]) { seen[i.rule] = 0; order.push(i); }
          seen[i.rule]++;
        });
        order.forEach(function (i) {
          out.push('- ' + (PLAIN[i.rule] || i.title) + (seen[i.rule] > 1 ? ' (' + seen[i.rule] + ' places)' : ''));
        });
        out.push('');
      });
    }

    out.push(rule);
    out.push('FOR THE DEVELOPER');
    out.push(rule);
    out.push('');
    out.push('Format: llmstxt.org v2.1 (https://llmstxt.org/)');
    if (options.source) out.push('File: ' + options.source);
    var st = result.stats;
    out.push('Size: ' + st.sizeLabel + ', ~' + st.tokens.toLocaleString('en-US') + ' tokens, ' +
      plural(st.sections, 'section') + ', ' + plural(st.links, 'link') + ' (' + st.notedPercent + '% with descriptions)');
    out.push('Score: ' + result.score + '/100. ' + plural(c.error, 'error') + ', ' + plural(c.warning, 'warning') + ', ' + plural(c.tip, 'tip') + '.');
    var lc = result.linkCheck;
    if (lc && lc.checked) {
      out.push('Links checked: ' + lc.checked + ' of ' + plural(lc.total, 'address', 'addresses') + '. ' +
        lc.ok + ' work, ' + lc.broken + ' broken, ' + lc.redirect + ' redirect, ' + lc.unverified + ' could not be checked.' +
        (lc.unresolved ? ' ' + plural(lc.unresolved, 'relative link') + ' not checked (no Base URL).' : ''));
    } else if (lc && lc.total) {
      out.push('Links: not checked (' + plural(lc.total, 'address', 'addresses') + ').');
    }
    out.push('');

    if (!result.issues.length) {
      out.push('No issues found.');
    } else {
      var n = 0;
      GROUPS.forEach(function (g) {
        var list = result.issues.filter(function (i) { return i.severity === g.severity; });
        if (!list.length) return;
        out.push(g.name.toUpperCase() + ' (' + g.severity + (list.length === 1 ? '' : 's') + ')');
        out.push('');
        list.forEach(function (i) {
          n++;
          out.push(n + '. ' + i.title);
          if (i.line) {
            var src = lines[i.line - 1];
            out.push('   Line ' + i.line + (src !== undefined && src.trim() ? ':  ' + clip(src.trim(), 100) : ''));
          }
          var more = (i.lines || []).filter(function (l) { return l !== i.line; });
          if (more.length) out.push('   Also on line' + (more.length === 1 ? ' ' : 's ') + more.slice(0, 12).join(', ') + (more.length > 12 ? ' and ' + (more.length - 12) + ' more' : ''));
          out.push('   Fix: ' + i.message);
          out.push('   Rule: ' + i.rule);
          out.push('');
        });
      });
    }

    if (options.checkUrl) {
      out.push(rule);
      out.push('Check again after fixing: ' + options.checkUrl);
    }
    return out.join('\n').replace(/\n+$/, '') + '\n';
  }

  return { validate: validate, parse: parse, report: report, shareReport: shareReport, PLAIN: PLAIN, RULES: RULES, LIMITS: LIMITS };
});
