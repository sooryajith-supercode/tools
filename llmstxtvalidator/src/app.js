/* UI wiring for the llms.txt validator page. */
(function () {
  'use strict';

  var V = window.LlmsTxtValidator;
  var S = window.LlmsTxtSamples;
  var STORAGE_KEY = 'llmstxt-validator:text';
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

  function save(text) {
    try { localStorage.setItem(STORAGE_KEY, text); } catch (e) { /* storage unavailable */ }
  }
  function load() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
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
    save(text);
    render(V.validate(text, { fileUrl: sourceUrl }));
  }

  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(check, 120);
    renderGutter(lastResult);
  }

  function setText(text, name, url) {
    input.value = text;
    sourceName = name || '';
    sourceUrl = url || null;
    fileNameEl.textContent = name ? 'Loaded ' + name : '';
    input.scrollTop = 0;
    check();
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

  // Try the browser first; most sites block that (CORS), so fall back to the
  // local server's /fetch route when the page is served by serve.js.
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
      return fetch('/fetch?url=' + encodeURIComponent(url)).then(function (res) {
        return res.text().then(function (text) {
          if (!res.ok) throw new Error(text || 'The local server could not fetch it (HTTP ' + res.status + ')');
          return { text: text, url: res.headers.get('x-final-url') || url, type: res.headers.get('x-content-type') };
        });
      });
    }
    var canProxy = /^https?:$/.test(location.protocol);
    return direct().catch(function (err) {
      if (!canProxy || /HTTP \d+/.test(err.message)) throw canProxy ? err : new Error(
        'The site blocks browser requests. Run "npm start" and open http://localhost:4321 to fetch URLs.');
      return viaServer();
    });
  }

  function loadUrl(raw) {
    var url = normalizeUrl(raw);
    if (!url) { toast('Enter an http(s) URL'); return; }
    $('url-input').value = url;
    var btn = $('btn-fetch');
    btn.disabled = true;
    btn.textContent = 'Fetching…';
    fetchText(url).then(function (r) {
      if (looksLikeHtml(r.type, r.text)) throw new Error('That URL returned an HTML page, not an llms.txt file');
      setText(r.text, r.url, r.url);
    }).catch(function (err) {
      toast(err.message || 'Could not fetch that URL');
      fileNameEl.textContent = 'Could not load ' + url + ': ' + (err.message || 'request failed');
    }).then(function () {
      btn.disabled = false;
      btn.textContent = 'Check URL';
    });
  }

  // ---- events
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
  $('btn-problems').addEventListener('click', function () { setText(S.problems, 'sample with problems'); });
  $('btn-clear').addEventListener('click', function () { setText('', ''); input.focus(); });
  $('btn-open').addEventListener('click', function () { $('file-input').click(); });
  $('file-input').addEventListener('change', function (e) { readFile(e.target.files[0]); e.target.value = ''; });

  $('btn-copy').addEventListener('click', function () {
    if (!input.value.trim()) { toast('Nothing to copy yet'); return; }
    var text = V.report(lastResult, sourceName && sourceName.indexOf('sample') !== 0 ? sourceName : '');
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
  });
  document.addEventListener('dragleave', function () {
    dragDepth = Math.max(0, dragDepth - 1);
    if (!dragDepth) editor.classList.remove('dragging');
  });
  document.addEventListener('dragover', function (e) { e.preventDefault(); });
  document.addEventListener('drop', function (e) {
    e.preventDefault();
    dragDepth = 0;
    editor.classList.remove('dragging');
    if (e.dataTransfer && e.dataTransfer.files.length) readFile(e.dataTransfer.files[0]);
  });

  // ---- start
  var saved = load();
  setText(saved !== null ? saved : S.good, saved ? '' : 'sample file');
})();
