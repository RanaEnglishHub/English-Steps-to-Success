/* English Steps to Success · usage tracker
 * - Anonymous visit counter (GoatCounter): counts visits, no names, no cookies.
 * - Optional class sign-in: a student enters name, class and teacher once; their
 *   progress summary is sent to the teacher's Google Sheet (see google-sheet/SETUP.md).
 *
 * ── TO ADD A NEW PAGE ── put this line before </body>:
 *     <script src="es-tracker.js" defer></script>
 * ── TO ADD A NEW LIBRARY / PRACTICE ── add one line to LIBRARIES or EXTRA below.
 */
(function () {
  'use strict';

  /* ===== Settings (Miss Rana edits only this block) ===== */
  var CONFIG = {
    // GoatCounter site code, e.g. 'englishsteps' for https://englishsteps.goatcounter.com
    goatcounter: '',
    // Google Apps Script web app URL (ends with /exec). Leave '' to switch class sign-in off.
    sheetUrl: '',
    school: "Al Munaei Girls' School"
  };

  // Interactive Library levels: [label, browser storage key]. Each has 6 units.
  var LIBRARIES = [
    ['Pre-A1', 'english-steps-prea1-progress-v2'],
    ['A1', 'english-steps-a1-progress-v1'],
    ['A2', 'english-steps-a2-progress-v1'],
    ['A2–B1', 'english-steps-a2b1-bridge-progress-v1'],
    ['B1–B2', 'english-steps-b1b2-progress-v1'],
    ['B2', 'english-steps-b2-mastery-progress-v1']
  ];
  // Class groups that share the same Term 2 curriculum (classes are grouped together).
  var GROUPS = [
    ['grade9-general', 'Grade 9 General'],
    ['grade9-advanced-10-general', 'Grade 9 Advanced / Grade 10 General'],
    ['grade10-advanced-11-general', 'Grade 10 Advanced / Grade 11 General'],
    ['grade11-advanced-12-general', 'Grade 11 Advanced / Grade 12 General'],
    ['grade12-advanced', 'Grade 12 Advanced'],
    ['other', 'Other / not sure']
  ];
  // Term 2 units save under keys that start with this (e.g. es_t2_g9g_ch3). New units are picked up automatically.
  var TERM2_PREFIX = 'es_t2_';
  // Future practice pages that save in a different shape: [label, storage key].
  // The tracker reports how many items each one has saved.
  var EXTRA = [];
  /* ===== End of settings ===== */

  var PROFILE_KEY = 'english_steps_student_v1';
  var SYNC_KEY = 'english_steps_sync_state_v1';
  var page = (location.pathname.split('/').pop() || 'index.html').replace(/\.html$/, '') || 'index';

  function read(key) {
    try { return JSON.parse(localStorage.getItem(key) || 'null') || {}; } catch (e) { return {}; }
  }
  function write(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }
  function count(o) { return o && typeof o === 'object' ? Object.keys(o).length : 0; }
  function newId() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return 'id-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
  }

  /* ---------- 1. Anonymous counter ---------- */
  if (CONFIG.goatcounter && !/^(localhost|127\.)/.test(location.hostname)) {
    var gc = document.createElement('script');
    gc.async = true;
    gc.src = 'https://gc.zgo.at/count.js';
    gc.setAttribute('data-goatcounter', 'https://' + CONFIG.goatcounter + '.goatcounter.com/count');
    document.head.appendChild(gc);
  }

  /* ---------- 2. Progress summary (reads what the site already saves) ---------- */
  function summarise() {
    var s = { diagnosticDone: false, finalDone: false, weeks: 0, libraryUnits: 0, libraryByLevel: {}, extra: {} };
    var scores = read('english_steps_assessment_score_summary_v2');
    var assess = read('english_steps_success_assessments_v1');
    var pre = scores.pre || {}, post = scores.post || {};
    s.diagnosticDone = !!(pre.submitted || (assess.pre && assess.pre.submitted));
    s.finalDone = !!(post.submitted || (assess.post && assess.post.submitted));
    if (pre.submitted && isFinite(pre.objective)) {
      s.diagnosticScore = Number(pre.objective);
      s.diagnosticLevel = s.diagnosticScore <= 6 ? 'Pre-A1' : s.diagnosticScore <= 11 ? 'A1' : 'A2';
    }
    if (post.submitted && isFinite(post.objective)) s.finalScore = Number(post.objective);

    var records = read('english_steps_success_progress_v1').records || {};
    var weeks = {};
    Object.keys(records).forEach(function (k) {
      var r = records[k]; if (!r || typeof r !== 'object') return;
      var any = (r.writing && r.writing.submitted) || (r.challenge && r.challenge.submitted);
      ['v', 'g', 'r'].forEach(function (g) {
        var ans = (r.sections && r.sections[g] && r.sections[g].answers) || {};
        Object.keys(ans).forEach(function (q) { if (ans[q] && ans[q].submitted) any = true; });
      });
      if (any) weeks[k.split('|')[0]] = 1;
    });
    s.weeks = count(weeks);

    LIBRARIES.forEach(function (lib) {
      var done = read(lib[1]).completed || {}, units = {};
      Object.keys(done).forEach(function (k) { if (done[k]) units[k.split(':')[0]] = 1; });
      var n = Math.min(6, count(units));
      if (n) s.libraryByLevel[lib[0]] = n;
      s.libraryUnits += n;
    });
    s.term2 = {}; s.term2Units = 0;
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k || k.indexOf(TERM2_PREFIX) !== 0) continue;
        var u = read(k), sc = u.scores || {}, best = null;
        Object.keys(sc).forEach(function (id) {
          if (!/^check/.test(id)) return;
          var m = String(sc[id]).match(/^(\d+)\/(\d+)$/);
          if (m && (!best || m[1] / m[2] > best[0] / best[1])) best = [+m[1], +m[2]];
        });
        var acts = count(sc) + (u.writing && Object.keys(u.writing).some(function (l) { return String(u.writing[l]).trim(); }) ? 1 : 0);
        if (!acts && !u.lv) continue;
        s.term2[k.slice(TERM2_PREFIX.length)] = { lv: u.lv || '', acts: acts, check: best ? best[0] + '/' + best[1] : '' };
        if (acts) s.term2Units++;
      }
    } catch (e) {}
    EXTRA.forEach(function (x) { var d = read(x[1]); if (count(d)) s.extra[x[0]] = count(d); });
    return s;
  }

  /* ---------- 3. Send to the teacher's Google Sheet ---------- */
  function sync(force) {
    var p = read(PROFILE_KEY);
    if (!CONFIG.sheetUrl || !p.id || !p.name) return;
    var st = read(SYNC_KEY);
    var today = new Date().toISOString().slice(0, 10);
    var summary = summarise();
    var visit = (st.visits || {})[page] !== today;
    var sig = JSON.stringify([p.name, p.group, p.classCode, p.teacher, summary]);
    if (!force && !visit && sig === st.sig) return;
    var body = JSON.stringify({ id: p.id, profile: { name: p.name, group: p.group || '', classCode: p.classCode, teacher: p.teacher, school: CONFIG.school }, summary: summary, page: page, visit: visit });
    var sent = function () {
      st.sig = sig; st.visits = st.visits || {}; st.visits[page] = today; write(SYNC_KEY, st);
    };
    try {
      if (document.visibilityState === 'hidden' && navigator.sendBeacon) {
        if (navigator.sendBeacon(CONFIG.sheetUrl, new Blob([body], { type: 'text/plain' }))) sent();
      } else {
        fetch(CONFIG.sheetUrl, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain' }, body: body, keepalive: true })
          .then(sent).catch(function () {});
      }
    } catch (e) {}
  }

  /* ---------- 4. Class sign-in panel ---------- */
  var css = '#es-join{position:fixed;left:14px;bottom:14px;z-index:9999;font:14px/1.45 system-ui,Arial,sans-serif;color:#15324a;max-width:min(360px,calc(100vw - 28px))}' +
    '#es-join .card{background:#fff;border:1px solid #cfe0e5;border-radius:14px;box-shadow:0 10px 30px #10304a33;padding:16px}' +
    '#es-join h3{margin:0 0 4px;font-size:17px}#es-join p{margin:0 0 10px;color:#4d6575;font-size:13px}' +
    '#es-join label{display:block;font-weight:600;font-size:13px;margin-top:8px}#es-join input,#es-join select{display:block;width:100%;box-sizing:border-box;margin-top:4px;padding:9px;border:1px solid #afc5ce;border-radius:8px;font:inherit}' +
    '#es-join button{border:0;border-radius:9px;padding:9px 14px;margin:12px 8px 0 0;font:inherit;cursor:pointer;background:#087f82;color:#fff}#es-join button.ghost{background:#e8f1f3;color:#15324a}' +
    '#es-join .chip{background:#fff;border:1px solid #cfe0e5;border-radius:999px;padding:6px 12px;box-shadow:0 4px 14px #10304a22;cursor:pointer;font:inherit;color:#15324a}' +
    '#es-join .err{color:#a3361b;font-size:13px;margin-top:6px}@media print{#es-join{display:none!important}}';

  function el(tag, attrs, text) {
    var e = document.createElement(tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (text) e.textContent = text;
    return e;
  }

  function render(open) {
    var box = document.getElementById('es-join');
    if (!box) {
      var style = el('style'); style.textContent = css; document.head.appendChild(style);
      box = el('div', { id: 'es-join', role: 'region', 'aria-label': 'Class sign-in' });
      document.body.appendChild(box);
    }
    box.innerHTML = '';
    var p = read(PROFILE_KEY);
    if (!open) {
      var chip = el('button', { type: 'button', class: 'chip' }, p.name ? '✓ ' + p.name + ' · ' + (p.classCode || '') : 'Join my class');
      chip.onclick = function () { render(true); };
      box.appendChild(chip);
      return;
    }
    var card = el('div', { class: 'card' });
    card.appendChild(el('h3', {}, 'Join my class'));
    card.appendChild(el('p', {}, 'Your teacher will see your name, class and progress summary, so they can follow your learning. Your writing is never sent.'));
    var fields = [['name', 'Your name', 'e.g. Mariam A.'], ['group', 'Grade and stream'], ['classCode', 'Class / section', 'e.g. 9G-3'], ['teacher', 'Teacher', 'e.g. Ms Rana']];
    var inputs = {};
    fields.forEach(function (f) {
      if (f[0] === 'group') {
        var gl = el('label', {}, f[1]);
        var sel = el('select', {});
        sel.appendChild(el('option', { value: '' }, 'Choose…'));
        GROUPS.forEach(function (g) { var o = el('option', { value: g[0] }, g[1]); if (p.group === g[0]) o.selected = true; sel.appendChild(o); });
        inputs.group = sel; gl.appendChild(sel); card.appendChild(gl); return;
      }
      var l = el('label', {}, f[1]);
      var i = el('input', { placeholder: f[2], maxlength: '60', autocomplete: 'off' });
      i.value = p[f[0]] || '';
      inputs[f[0]] = i; l.appendChild(i); card.appendChild(l);
    });
    var err = el('div', { class: 'err', role: 'alert' });
    card.appendChild(err);
    var save = el('button', { type: 'button' }, 'Save');
    save.onclick = function () {
      var np = { id: p.id || newId(), name: inputs.name.value.trim(), group: inputs.group.value, classCode: inputs.classCode.value.trim().toUpperCase(), teacher: inputs.teacher.value.trim(), dismissed: false };
      if (!np.name || !np.group || !np.classCode || !np.teacher) { err.textContent = 'Please fill in all four boxes.'; return; }
      write(PROFILE_KEY, np);
      sync(true);
      render(false);
    };
    var later = el('button', { type: 'button', class: 'ghost' }, p.name ? 'Close' : 'Not now');
    later.onclick = function () { if (!p.name) { p.dismissed = true; write(PROFILE_KEY, p); } render(false); };
    card.appendChild(save); card.appendChild(later);
    box.appendChild(card);
    inputs.name.focus();
  }

  function start() {
    if (!CONFIG.sheetUrl) return; // class sign-in switched off until the Sheet is set up
    var p = read(PROFILE_KEY);
    // Students who joined before groups existed are asked once to add their grade and stream.
    render((!p.name && !p.dismissed) || (p.name && !p.group));
    setTimeout(function () { sync(false); }, 2000);
    setInterval(function () { sync(false); }, 60000);
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') sync(false); });
  }

  window.EnglishStepsTracker = { summarise: summarise, sync: sync, openSignIn: function () { render(true); } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
