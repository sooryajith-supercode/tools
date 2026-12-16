/* UI wiring for the llms.txt validator page. */
(function () {
  'use strict';

  var V = window.LlmsTxtValidator;
  var S = window.LlmsTxtSamples;
  var STORAGE_KEY = 'llmstxt-validator:text'; // older versions saved the text here
  var RING_LEN = 2 * Math.PI * 52;

  var $ = function (id) { return document.getElementById(id); };
  var input = $('input');
  var gutter = $('gutter');
  var editor = $('editor');
  var issuesEl = $('issues');
  var fileNameEl = $('file-name');

  var lastResult = null;
  var filter = 'all';
  var timer = null;
  var sourceName = '';
  var sourceUrl = null;

  // Link check state: results by address, kept while the same file is edited.
  var LINK_BATCH = 10;        // addresses per request (the server's limit)
  var LINK_PARALLEL = 2;      // requests at a time
  var LINK_MAX = 200;         // addresses checked per file
  var linkResults = {};
  var linkRun = { id: 0, running: false, done: 0, total: 0, unavailable: false };

  // ---- helpers
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function toast(msg) {
    var t = $('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.classList.remove('show'); }, 1800);
  }


  // ---- gutter
  function renderGutter(result) {
    var count = input.value.split('\n').length;
    var marks = {};
    var rank = { error: 3, warning: 2, tip: 1 };
    if (result) {
      result.issues.forEach(function (i) {
        var lines = i.lines && i.lines.length ? [i.line] : [i.line];
        lines.forEach(function (ln) {
          if (!ln) return;
          if (!marks[ln] || rank[i.severity] > rank[marks[ln]]) marks[ln] = i.severity;
        });
      });
    }
    var html = new Array(count);
    for (var n = 1; n <= count; n++) {
      html[n - 1] = '<div' + (marks[n] ? ' class="g-' + marks[n] + '"' : '') + '>' + n + '</div>';
    }
    gutter.innerHTML = html.join('');
    gutter.scrollTop = input.scrollTop;
  }

  // ---- results
  function render(result) {
    lastResult = result;
    var empty = !input.value.trim();

    var ring = $('ring');
    ring.className = 'ring tone-' + (empty ? 'good' : result.verdict.tone) + (empty || result.score === 0 ? ' is-zero' : '');
    $('ring-value').style.strokeDashoffset = empty ? RING_LEN : RING_LEN * (1 - result.score / 100);
    $('score').textContent = empty ? '–' : result.score;
    $('verdict').textContent = empty ? 'Paste a file to start' : result.verdict.label;
    $('count-error').textContent = empty ? 0 : result.counts.error;
    $('count-warning').textContent = empty ? 0 : result.counts.warning;
    $('count-tip').textContent = empty ? 0 : result.counts.tip;

    var st = result.stats;
    $('stat-size').textContent = empty ? '0 KB' : st.sizeLabel;
    $('stat-tokens').textContent = '~' + (empty ? 0 : st.tokens.toLocaleString('en-US'));
    $('stat-sections').textContent = empty ? 0 : st.sections;
    $('stat-noted').textContent = (empty ? 0 : st.notedPercent) + '%';
    $('stat-noted-label').textContent = 'of ' + (empty ? 0 : st.links) + ' link' + (st.links === 1 ? '' : 's') + ' noted';

    renderIssues();
    renderLinkStatus();
    renderOutline(result, empty);
    renderGutter(empty ? null : result);
  }

  // Every status has a shape and a text label (DESIGN.md: never colour alone).
  var STATUS = { error: [' fail', 'Error'], warning: [' warn', 'Warning'], tip: ['', 'Tip'] };

  function renderIssues() {
    var result = lastResult;
    if (!input.value.trim()) {
      issuesEl.innerHTML = '<li class="empty">No file yet.</li>';
      return;
    }
    var list = result.issues.filter(function (i) { return filter === 'all' || i.severity === filter; });
    if (!result.issues.length) {
      issuesEl.innerHTML = '<li class="empty">No issues found.</li>';
      return;
    }
    if (!list.length) {
      issuesEl.innerHTML = '<li class="empty">No ' + filter + 's.</li>';
      return;
    }
    issuesEl.innerHTML = list.map(function (i) {
      var lineBtn = i.line ? '<button type="button" class="issue-line" data-line="' + i.line + '">Line ' + i.line + '</button>' : '';
      var badge = STATUS[i.severity] || STATUS.tip;
      return '<li class="sev-' + i.severity + '">' +
        '<i class="dot dot-' + i.severity + '" aria-hidden="true"></i>' +
        '<div class="issue-head"><span class="issue-title">' + esc(i.title) + '</span>' +
        '<span class="status' + badge[0] + '">' + badge[1] + '</span>' + lineBtn + '</div>' +
        '<p class="issue-msg">' + esc(i.message) + '</p></li>';
    }).join('');
  }

  function renderOutline(result, empty) {
    var o = result.outline;
    var el = $('outline');
    // Heading: "<Company> llms.txt file outline", using the file's H1 title.
    var name = !empty && o.title ? o.title.trim() : '';
    if (name.length > 60) name = name.slice(0, 59) + '…';
    $('outline-title').textContent = (name ? name + ' ' : '') + 'llms.txt file outline';
    if (empty) { el.innerHTML = '<p class="muted">The file\'s structure appears here.</p>'; return; }
    var html = '<h3>' + esc(o.title || '(no H1 title)') + '</h3>';
    if (o.summary) html += '<p class="summary">' + esc(o.summary) + '</p>';
    var meta = [];
    if (o.baseUrl) meta.push('Base URL ' + esc(o.baseUrl));
    if (o.detailLines) meta.push(o.detailLines + ' line' + (o.detailLines === 1 ? '' : 's') + ' of details');
    if (meta.length) html += '<p class="meta">' + meta.join(' · ') + '</p>';
    if (o.sections.length) {
      html += '<ul>' + o.sections.map(function (s) {
        return '<li><a href="#" data-line="' + s.line + '">' + esc(s.name || '(empty heading)') + '</a> <span>· ' +
          s.links + ' link' + (s.links === 1 ? '' : 's') + '</span></li>';
      }).join('') + '</ul>';
    } else {
      html += '<p class="muted">No H2 sections.</p>';
    }
    el.innerHTML = html;
  }

  function check() {
    var text = input.value;
    render(V.validate(text, { fileUrl: sourceUrl, linkResults: linkResults }));
  }

  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(check, 120);
    renderGutter(lastResult);
  }

  // The editor and results stay hidden until there is something to show:
  // a checked URL, a dropped or pasted file, the sample, or "Paste it instead".
  var results = $('results');
  function showResults(scroll) {
    var wasHidden = results.hidden;
    results.hidden = false;
    if (wasHidden && scroll) results.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function setText(text, name, url) {
    if (text) { showResults(true); if (typeof hideNotice === 'function') hideNotice(); }
    input.value = text;
    sourceName = name || '';
    sourceUrl = url || null;
    fileNameEl.textContent = name ? 'Loaded ' + name : '';
    input.scrollTop = 0;
    // A new file: forget old link results and stop any check in progress.
    linkResults = {};
    linkRun.id++;
    linkRun.running = false;
    check();
    // Check links straight away, except for the built-in samples (their example addresses don't exist).
    if (text.trim() && sourceName.indexOf('sample') !== 0) checkLinks();
  }

  // ---- link check
  function linkCheckPossible() { return /^https?:$/.test(location.protocol); }

  function postLinks(urls) {
    return fetch('check-links', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ urls: urls })
    }).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    });
  }

  function checkLinks(again) {
    if (!lastResult || !lastResult.links || !lastResult.links.length) return;
    if (!linkCheckPossible()) { linkRun.unavailable = true; renderLinkStatus(); return; }
    var all = lastResult.links.slice(0, LINK_MAX);
    if (again) all.forEach(function (u) { delete linkResults[u]; });
    var todo = all.filter(function (u) { return !linkResults[u]; });
    if (!todo.length) { renderLinkStatus(); return; }

    var id = ++linkRun.id;
    linkRun.running = true;
    linkRun.unavailable = false;
    linkRun.done = 0;
    linkRun.total = todo.length;
    renderLinkStatus();
    if (again) check();

    var batches = [];
    for (var i = 0; i < todo.length; i += LINK_BATCH) batches.push(todo.slice(i, i + LINK_BATCH));
    var next = 0, failed = false;
    function worker() {
      if (id !== linkRun.id || failed || next >= batches.length) return Promise.resolve();
      var batch = batches[next++];
      return postLinks(batch).then(function (data) {
        if (id !== linkRun.id) return;
        (data.results || []).forEach(function (r) { linkResults[r.url] = r; });
        linkRun.done += batch.length;
        check();
        return worker();
      }, function () {
        if (id !== linkRun.id) return;
        failed = true;
        linkRun.unavailable = true;
      });
    }
    var workers = [];
    for (var w = 0; w < LINK_PARALLEL; w++) workers.push(worker());
    Promise.all(workers).then(function () {
      if (id !== linkRun.id) return;
      linkRun.running = false;
      check();
    });
  }

  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : (many || one + 's')); }

  function renderLinkStatus() {
    var bar = $('linkbar'), text = $('link-status'), btn = $('btn-links');
    var r = lastResult, lc = r && r.linkCheck;
    if (!input.value.trim() || !lc || (!lc.total && !lc.unresolved)) { bar.hidden = true; return; }
    bar.hidden = false;
    var parts = [], state = '';
    btn.hidden = false;
    btn.disabled = false;
    if (linkRun.running) {
      state = 'running';
      parts.push('Checking links… ' + Math.min(linkRun.done, linkRun.total) + ' of ' + linkRun.total);
      btn.textContent = 'Checking…';
      btn.disabled = true;
    } else if (linkRun.unavailable) {
      state = 'off';
      parts.push(linkCheckPossible()
        ? 'Links could not be checked. The link checker is not available right now.'
        : 'Links are checked when the page runs on a server (npm start, or the live site).');
      btn.textContent = 'Try again';
      btn.hidden = !linkCheckPossible();
    } else if (!lc.total) {
      parts.push('No full link addresses to check');
      btn.hidden = true;
    } else if (!lc.checked) {
      parts.push(plural(lc.total, 'link') + ' not checked yet');
      btn.textContent = 'Check links';
    } else {
      var capped = Math.min(lc.total, LINK_MAX);
      var bad = [];
      if (lc.broken) bad.push(plural(lc.broken, 'broken link'));
      if (lc.unverified) bad.push(lc.unverified + ' could not be checked');
      if (lc.redirect) bad.push(plural(lc.redirect, 'redirect'));
      state = lc.broken ? 'bad' : (bad.length ? 'warn' : 'good');
      parts.push(bad.length ? bad.join(', ') + ', ' + lc.ok + ' working' : 'All ' + plural(lc.checked, 'link') + ' work');
      if (lc.checked < capped) parts.push((capped - lc.checked) + ' changed since the check');
      if (lc.total > LINK_MAX) parts.push('only the first ' + LINK_MAX + ' are checked');
      btn.textContent = lc.checked < capped ? 'Check links' : 'Check again';
    }
    if (lc.unresolved) parts.push(plural(lc.unresolved, 'relative link') + ' skipped (add a Base URL line to check them)');
    text.textContent = parts.join(' · ');
    bar.className = 'linkbar' + (state ? ' is-' + state : '');
  }

  // ---- jump to a line
  function goToLine(n) {
    var lines = input.value.split('\n');
    n = Math.max(1, Math.min(n, lines.length));
    var start = 0;
    for (var i = 0; i < n - 1; i++) start += lines[i].length + 1;
    var end = start + lines[n - 1].length;
    input.focus();
    input.setSelectionRange(start, end);
    var lh = parseFloat(getComputedStyle(input).lineHeight) || 25;
    input.scrollTop = Math.max(0, (n - 4) * lh);
    gutter.scrollTop = input.scrollTop;
  }

  // ---- files
  function readFile(file) {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { toast('That file is over 5 MB'); return; }
    var reader = new FileReader();
    reader.onload = function () { setText(String(reader.result), file.name); };
    reader.onerror = function () { toast('Could not read the file'); };
    reader.readAsText(file);
  }

  // ---- URLs
  // "example.com" -> "https://example.com/llms.txt"; a bare site root gets /llms.txt.
  function normalizeUrl(raw) {
    var v = raw.trim();
    if (!v) return null;
    if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(v)) v = 'https://' + v;
    var u;
    try { u = new URL(v); } catch (e) { return null; }
    if (!/^https?:$/.test(u.protocol)) return null;
    if (u.pathname === '/' && !u.search) u.pathname = '/llms.txt';
    return u.href;
  }

  function looksLikeHtml(type, text) {
    return /text\/html/i.test(type || '') && /^\s*(<!doctype html|<html)/i.test(text);
  }

  // Fetch an llms.txt: through the server's /fetch route when there is one,
  // otherwise straight from the browser.
  function fetchText(url) {
    function direct() {
      return fetch(url, { headers: { Accept: 'text/plain, text/markdown, */*' } }).then(function (res) {
        if (!res.ok) throw new Error('The site returned HTTP ' + res.status);
        return res.text().then(function (text) {
          return { text: text, url: res.url || url, type: res.headers.get('content-type') };
        });
      });
    }
    function viaServer() {
      return fetch('fetch?url=' + encodeURIComponent(url)).then(function (res) {
        return res.text().then(function (text) {
          if (!res.ok) throw new Error(text || 'The local server could not fetch it (HTTP ' + res.status + ')');
          return { text: text, url: res.headers.get('x-final-url') || url, type: res.headers.get('x-content-type') };
        });
      });
    }
    // With a server behind the page (live site or npm start), always use it:
    // asking the site directly is blocked by most sites and only logs a CORS error.
    if (/^https?:$/.test(location.protocol)) return viaServer();
    // Opened as a file: only sites that allow cross-origin requests can be read.
    return direct().catch(function (err) {
      if (/HTTP \d+/.test(err.message)) throw err;
      throw new Error('The site blocks browser requests. Run "npm start" and open http://localhost:4321 to fetch URLs.');
    });
  }

  function loadUrl(raw) {
    var url = normalizeUrl(raw);
    if (!url) { toast('Enter an http(s) URL'); return; }
    $('url-input').value = url;
    var btn = $('btn-fetch');
    btn.disabled = true;
    btn.textContent = 'Fetching…';
    hideNotice();
    fetchText(url).then(function (r) {
      if (looksLikeHtml(r.type, r.text)) {
        var e = new Error('The site sent back a web page instead of a text file');
        e.kind = 'html';
        throw e;
      }
      setText(r.text, r.url, r.url);
    }).catch(function (err) {
      showNotice(url, err);
    }).then(function () {
      btn.disabled = false;
      btn.textContent = 'Check URL';
    });
  }

  // ---- "couldn't load" notice in the URL card
  // Explains a failed URL check in plain words, with next steps that fit the case.
  var notice = $('url-notice');

  function hideNotice() {
    notice.hidden = true;
    notice.textContent = '';
    $('dropzone').classList.remove('is-suggested');
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  function classify(err) {
    var msg = (err && err.message) || '';
    var code = (msg.match(/HTTP (\d{3})/) || [])[1];
    if (err && err.kind === 'html') return { kind: 'missing', detail: 'the site sent back a web page instead of a text file, which usually means the file doesn\'t exist' };
    if (code === '404' || code === '410') return { kind: 'missing', detail: 'the site says the page doesn\'t exist (HTTP ' + code + ')' };
    if (/Could not find|ENOTFOUND|EAI_AGAIN/.test(msg)) return { kind: 'nosite' };
    if (code === '401' || code === '403' || code === '429' || code === '451') return { kind: 'blocked', detail: 'HTTP ' + code };
    return { kind: 'other', detail: msg || 'The request failed' };
  }

  function developerNote(url, detail) {
    var u = new URL(url);
    var date = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    var here = /^https?:$/.test(location.protocol) && !/^(localhost|127\.)/.test(location.hostname) ? location.origin + location.pathname : '';
    return [
      'Hi,',
      '',
      'Our website doesn\'t have an llms.txt file yet. I checked ' + url + ' on ' + date + ', and ' + detail + '.',
      '',
      'llms.txt is a short text file on the website that tells AI tools such as ChatGPT, Claude and Perplexity what the site is about and which pages matter most. Could you add one at ' + u.origin + '/llms.txt?',
      '',
      'Format: https://llmstxt.org/'
    ].concat(here ? ['Checker: ' + here] : []).join('\n') + '\n';
  }

  function copyText(text, done) {
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); toast(done); } catch (e) { toast('Copy failed'); }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(function () { toast(done); }, fallback);
    else fallback();
  }

  function showNotice(url, err) {
    var c = classify(err);
    var host = new URL(url).host;
    var title, body, actions = [], suggestDrop = false;
    var pasteBtn = function (label) {
      return { label: label, run: function () { hideNotice(); showResults(true); input.focus({ preventScroll: true }); } };
    };
    if (c.kind === 'missing') {
      title = 'No llms.txt found on ' + host;
      body = [
        'We looked at ' + url + ', and ' + c.detail + '.',
        'That means AI tools can\'t find a summary of this site either. If the file lives somewhere else (such as /docs/llms.txt), enter its full address above. If the site doesn\'t have one yet, add it.',
        'Have a draft? Drop it in the box below, or choose or paste it there, to check it before it goes live.'
      ];
      suggestDrop = true;
      // actions.push({ label: 'Copy a note for your developer', primary: true, run: function () { copyText(developerNote(url, c.detail), 'Note copied'); } });
    } else if (c.kind === 'nosite') {
      title = 'We couldn\'t find ' + host;
      body = ['No website answers at this address. Check the spelling, for example liftlab.com rather than liftlab.co.'];
    } else if (c.kind === 'blocked') {
      title = host + ' blocked our check';
      body = [
        'The site refused automated requests (' + c.detail + '), so we couldn\'t read the file. It may still exist.',
        'Open it in your browser. If it loads, copy all of its text and paste it here.'
      ];
      actions.push({ label: 'Open the file', href: url });
      actions.push(pasteBtn('Paste the text'));
    } else {
      title = 'Couldn\'t load the file';
      body = [c.detail + '.', 'This can be temporary. Try again in a moment, or paste the file\'s text instead.'];
      actions.push({ label: 'Try again', primary: true, run: function () { loadUrl(url); } });
      actions.push(pasteBtn('Paste the text'));
    }

    notice.textContent = '';
    notice.className = 'notice is-' + c.kind;
    var head = el('div', 'notice-head');
    head.innerHTML = '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8"/><path d="M10 6v5M10 14h.01"/></svg>';
    head.appendChild(el('p', 'notice-title', title));
    notice.appendChild(head);
    body.forEach(function (t) { notice.appendChild(el('p', 'notice-text', t)); });
    if (actions.length) {
      var row = el('div', 'notice-actions');
      actions.forEach(function (a) {
        var b;
        if (a.href) {
          b = el('a', 'btn', a.label);
          b.href = a.href;
          b.target = '_blank';
          b.rel = 'noopener';
        } else {
          b = el('button', 'btn' + (a.primary ? ' btn-primary' : ''), a.label);
          b.type = 'button';
          b.addEventListener('click', a.run);
        }
        row.appendChild(b);
      });
      notice.appendChild(row);
    }
    notice.hidden = false;
    $('dropzone').classList.toggle('is-suggested', suggestDrop);
  }

  // ---- events
  $('url-input').addEventListener('input', hideNotice);
  $('url-form').addEventListener('submit', function (e) {
    e.preventDefault();
    loadUrl($('url-input').value);
  });

  input.addEventListener('input', schedule);
  input.addEventListener('scroll', function () { gutter.scrollTop = input.scrollTop; });
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Tab' && !e.shiftKey) {
      e.preventDefault();
      var s = input.selectionStart, en = input.selectionEnd;
      input.setRangeText('  ', s, en, 'end');
      schedule();
    }
  });

  $('btn-sample').addEventListener('click', function () { setText(S.good, 'sample file'); });
  $('btn-clear').addEventListener('click', function () { setText('', ''); input.focus(); });

  // The share report: plain language first, developer details after.
  function buildReport() {
    var source = sourceName && sourceName.indexOf('sample') !== 0 ? sourceName : '';
    var here = /^https?:$/.test(location.protocol) && !/^(localhost|127\.)/.test(location.hostname)
      ? location.origin + location.pathname : '';
    return V.shareReport(lastResult, { source: source, text: input.value, checkUrl: here });
  }

  $('btn-download').addEventListener('click', function () {
    if (!input.value.trim()) { toast('Nothing to download yet'); return; }
    var blob = new Blob([buildReport()], { type: 'text/plain;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'llms-txt-report.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    toast('Report downloaded');
  });

  $('btn-copy').addEventListener('click', function () {
    if (!input.value.trim()) { toast('Nothing to copy yet'); return; }
    var text = buildReport();
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); toast('Report copied'); } catch (e) { toast('Copy failed'); }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { toast('Report copied'); }, fallback);
    } else {
      fallback();
    }
  });

  $('filters').addEventListener('click', function (e) {
    var b = e.target.closest('.seg-btn');
    if (!b) return;
    filter = b.getAttribute('data-filter');
    Array.prototype.forEach.call(this.querySelectorAll('.seg-btn'), function (c) {
      c.classList.toggle('active', c === b);
      c.setAttribute('aria-pressed', String(c === b));
    });
    renderIssues();
  });

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-line]');
    if (!t || t.closest('.gutter')) return;
    e.preventDefault();
    goToLine(parseInt(t.getAttribute('data-line'), 10));
  });

  // drag and drop anywhere on the page
  var dragDepth = 0;
  document.addEventListener('dragenter', function (e) {
    if (!e.dataTransfer || Array.prototype.indexOf.call(e.dataTransfer.types, 'Files') === -1) return;
    dragDepth++;
    editor.classList.add('dragging');
    document.body.classList.add('dragging');
  });
  document.addEventListener('dragleave', function () {
    dragDepth = Math.max(0, dragDepth - 1);
    if (!dragDepth) { editor.classList.remove('dragging'); document.body.classList.remove('dragging'); }
  });
  document.addEventListener('dragover', function (e) { e.preventDefault(); });
  document.addEventListener('drop', function (e) {
    e.preventDefault();
    dragDepth = 0;
    editor.classList.remove('dragging');
    document.body.classList.remove('dragging');
    if (e.dataTransfer && e.dataTransfer.files.length) readFile(e.dataTransfer.files[0]);
  });

  // Drop box in the URL card: click anywhere (or "choose a file") to pick a file.
  $('dropzone').addEventListener('click', function (e) {
    if (e.target.closest('#btn-paste')) return;
    $('file-input').click();
  });
  $('file-input').addEventListener('click', function (e) { e.stopPropagation(); });
  $('file-input').addEventListener('change', function (e) { readFile(e.target.files[0]); e.target.value = ''; });

  $('btn-links').addEventListener('click', function () {
    var lc = lastResult && lastResult.linkCheck;
    checkLinks(!!(lc && lc.checked >= Math.min(lc.total, LINK_MAX)));
  });

  // "Paste the text": open the empty editor.
  $('btn-paste').addEventListener('click', function () {
    showResults(true);
    input.focus({ preventScroll: true });
  });

  // Pasting while nothing is focused (e.g. Cmd+V on the empty page) fills the editor.
  document.addEventListener('paste', function (e) {
    var t = e.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
    var text = e.clipboardData && e.clipboardData.getData('text/plain');
    if (!text || !text.trim()) return;
    e.preventDefault();
    setText(text, '');
  });

  // ---- start
  // Every visit starts empty: nothing is kept between page loads.
  try { localStorage.removeItem(STORAGE_KEY); } catch (e) { /* storage unavailable */ }
  $('url-input').value = '';
  setText('', '');
  // Coming back with the browser's Back button can restore the old page as it was.
  window.addEventListener('pageshow', function (e) {
    if (e.persisted) { $('url-input').value = ''; setText('', ''); results.hidden = true; }
  });
})();
