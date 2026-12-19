/* English Steps to Success · usage tracker
 * - Anonymous visit counter (GoatCounter): counts visits, no names, no cookies.
 * - Join box: a student chooses emirate, school and grade once (no names).
 *   Students in Miss Rana's remedial classes also enter a class PIN, and a student code
 *   (e.g. R12-05) only if she gave them one. No names are collected anywhere.
 *   A progress summary is sent to the teacher's Google Sheet (see google-sheet/SETUP.md).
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
    sheetUrl: 'https://script.google.com/macros/s/AKfycbwZG4YGuukmQDQ1z2mLZmMveBjgUpKdU8_CrkOgBYGof3F0Kvral57eIC9lMubvmP2mhA/exec',
    // Preview only: shows the join box without a Google Sheet and sends nothing. Test PINs: 4821, 7350.
    demo: false
  };
  var EMIRATES = ['Abu Dhabi', 'Dubai', 'Sharjah', 'Ajman', 'Umm Al Quwain', 'Ras Al Khaimah', 'Fujairah'];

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
    ['visitor', 'I’m a teacher or visitor']
  ];
  // Term 2 units save under keys that start with this (e.g. es_t2_g9g_ch3). New units are picked up automatically.
  var TERM2_PREFIX = 'es_t2_';
  var TERM2_MOCK_PREFIX = 'es_t2m_';   // Term 2 mock exams, e.g. es_t2m_g9gen_v1
  // Future practice pages that save in a different shape: [label, storage key].
  // The tracker reports how many items each one has saved.
  var EXTRA = [];
  /* ===== End of settings ===== */

  var DEMO_PINS = { '4821': 'Remedial · Grade 9 General', '7350': 'Remedial · Grade 12 General' };
  var PROFILE_KEY = 'english_steps_student_v3';   // v3: emirate + school; PIN classes use a student code, never a name
  var SYNC_KEY = 'english_steps_sync_state_v1';
  var page = (function () {
    var parts = location.pathname.split('/'), f = (parts.pop() || 'index.html').replace(/\.html$/, '') || 'index';
    var t = parts.indexOf('term2');   // Term 2 pages: "term2/grade9-general/ch3"
    return t >= 0 ? parts.slice(t).concat(f).join('/') : f;
  })();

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
    // Term 2 chapters (es_t2_<unit>) and mock exams (es_t2m_<group>_v1). Scores only, never writing.
    s.term2 = {}; s.term2Units = 0; s.mocks = {}; s.mockPapers = 0;
    function frac(v) { var m = String(v).match(/^(\d+)\/(\d+)$/); return m && +m[2] > 0 ? [+m[1], +m[2]] : null; }
    function better(a, b) { return !a || (b && b[0] / b[1] > a[0] / a[1]) ? b : a; }
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k) continue;
        if (/^es_t2m_[a-z0-9]+_v\d+$/.test(k)) {   // mock exams: only the best scores are read, never drafts
          var best = read(k).best || {}, mk = {};
          Object.keys(best).forEach(function (id) {
            var b = best[id], parts = id.split(':');
            if (!b || !isFinite(b.s) || !isFinite(b.t) || !(b.t > 0)) return;
            var m = mk[parts[0]] || (mk[parts[0]] = {});
            m[parts[1] === 'writing' ? 'w' : 'r'] = b.s + '/' + b.t;
            s.mockPapers++;
          });
          if (count(mk)) s.mocks[k.slice(TERM2_MOCK_PREFIX.length).replace(/_v\d+$/, '')] = mk;
          continue;
        }
        // Only chapter keys like es_t2_g9g_ch3. Never es_t2_name (printout name) or es_t2_lib_* (library).
        if (!/^es_t2_[a-z0-9]+_ch\d+$/.test(k)) continue;
        var u = read(k), sc = u.scores || {}, steps = {};
        Object.keys(sc).forEach(function (id) {
          var step = id.split('_')[0], f = frac(sc[id]);
          if (f) steps[step] = better(steps[step], f);
        });
        var acts = count(sc) + (u.writing && Object.keys(u.writing).some(function (l) { return String(u.writing[l]).trim(); }) ? 1 : 0);
        if (!acts && !u.lv) continue;
        var st = {};
        Object.keys(steps).forEach(function (x) { st[x] = steps[x][0] + '/' + steps[x][1]; });
        s.term2[k.slice(TERM2_PREFIX.length)] = { lv: u.lv || '', acts: acts, check: st.check || '', steps: st };
        if (acts) s.term2Units++;
      }
    } catch (e) {}
    // Term 2 diagnostic (es_t2_diag): before (pre) and after (post). Scores only: never the writing text or the feedback.
    s.t2diag = {};
    var dg = read('es_t2_diag');
    ['pre', 'post'].forEach(function (k) {
      var d = dg && dg[k];
      if (!d || typeof d !== 'object' || d.preview || !isFinite(d.score)) return;   // skip teacher/visitor previews
      var pair = function (x) { return Array.isArray(x) && isFinite(x[0]) && isFinite(x[1]) ? [+x[0], +x[1]] : null; };
      var wm = function (x) { var o = {}; ['length', 'topic', 'punct', 'link'].forEach(function (n) { if (x && isFinite(x[n])) o[n] = Math.max(0, Math.min(2, +x[n])); }); return o; };
      var sk = {};
      ['vocab', 'grammar', 'reading', 'writing'].forEach(function (n) { var v = pair(d.skills && d.skills[n]); if (v) sk[n] = v; });
      s.t2diag[k] = {
        cls: String(d.cls || '').slice(0, 4), band: String(d.band || '').slice(0, 6), group: String(d.group || '').slice(0, 40),
        score: +d.score, total: +d.total || 0, pct: isFinite(d.pct) ? +d.pct : null, core: pair(d.core), skills: sk,
        level: String(d.level || '').slice(0, 12), weak: Array.isArray(d.weak) ? d.weak.slice(0, 4).map(function (w) { return String(w).slice(0, 20); }) : String(d.weak || '').slice(0, 40),
        mins: isFinite(d.mins) ? +d.mins : null, when: String(d.when || '').slice(0, 30), timeUp: !!d.timeUp,
        writingAuto: !!d.writingAuto, writingMarks: wm(d.writingMarks)
      };
    });
    var roleKey = ''; try { roleKey = localStorage.getItem('es_t2_role') || ''; } catch (e) {}
    var prof = read(PROFILE_KEY);
    s.role = prof.group === 'visitor' || /visitor/.test(roleKey) ? 'visitor' : 'student';
    EXTRA.forEach(function (x) { var d = read(x[1]); if (count(d)) s.extra[x[0]] = count(d); });
    return s;
  }

  /* ---------- 3. Send to the teacher's Google Sheet ---------- */
  function sync(force) {
    var p = read(PROFILE_KEY);
    if (CONFIG.demo || !CONFIG.sheetUrl || !p.id || !p.school) return;
    var st = read(SYNC_KEY);
    var today = new Date().toISOString().slice(0, 10);
    var summary = summarise();
    var visit = (st.visits || {})[page] !== today;
    var sig = JSON.stringify([p.emirate, p.school, p.group, p.pin, p.code, summary]);
    if (!force && !visit && sig === st.sig) return;
    var body = JSON.stringify({ id: p.id, profile: { emirate: p.emirate, school: p.school, group: p.group, pin: p.pin || '', code: p.pin ? p.code : '' }, summary: summary, page: page, visit: visit });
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

  /* ---------- 4. Join box ---------- */
  var css = '#es-join{position:fixed;left:14px;bottom:14px;z-index:9999;font:14px/1.45 system-ui,Arial,sans-serif;color:#15324a;max-width:min(380px,calc(100vw - 28px))}' +
    '#es-join .card{background:#fff;border:1px solid #cfe0e5;border-radius:14px;box-shadow:0 10px 30px #10304a33;padding:16px;max-height:calc(100vh - 28px);overflow:auto}' +
    '#es-join h3{margin:0 0 4px;font-size:17px}#es-join p{margin:0 0 6px;color:#4d6575;font-size:13px}' +
    '#es-join label{display:block;font-weight:600;font-size:13px;margin-top:9px}#es-join input,#es-join select{display:block;width:100%;box-sizing:border-box;margin-top:4px;padding:9px;border:1px solid #afc5ce;border-radius:8px;font:inherit;font-size:16px;background:#fff}' +
    '#es-join button{border:0;border-radius:9px;padding:9px 14px;margin:12px 8px 0 0;font:inherit;cursor:pointer;background:#087f82;color:#fff}#es-join button:disabled{opacity:.45;cursor:default}#es-join button.ghost{background:#e8f1f3;color:#15324a}' +
    '#es-join button.link{background:none;color:#087f82;padding:0;margin:10px 0 0;text-decoration:underline}#es-join .box{background:#f3f9fa;border:1px solid #d7e6eb;border-radius:10px;padding:2px 12px 12px;margin-top:10px}' +
    '#es-join .hint{font-size:12px;color:#5d7180;margin-top:4px}#es-join .ok{color:#0b6b3a;font-size:13px;margin-top:6px;font-weight:600}#es-join .err{color:#a3361b;font-size:13px;margin-top:6px}' +
    '#es-join .privacy{font-size:12px;color:#5d7180;margin-top:10px;border-top:1px solid #e5eef1;padding-top:8px}' +
    '#es-join .role{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:8px 0 2px}#es-join .role button{margin:0;background:#e8f1f3;color:#15324a;border:2px solid transparent;padding:9px 6px}#es-join .role button[aria-checked="true"]{background:#e2f4f3;border-color:#087f82;font-weight:600}#es-join .chip.key{background:#087f82;color:#fff;border-color:#087f82;margin-left:6px}#es-join.full{inset:0;left:0;bottom:0;max-width:none;display:flex;padding:18px;box-sizing:border-box;overflow:auto;background:radial-gradient(circle at 20% 10%,#0f5f66 0,#0c3a4f 45%,#0a2638 100%)}#es-join.full .wrap{margin:auto;width:min(460px,100%)}#es-join.full .brand{text-align:center;color:#fff;margin:0 0 14px}#es-join.full .brand small{display:block;letter-spacing:.14em;font-size:11px;font-weight:700;color:#8fe0d6;text-transform:uppercase}#es-join.full .brand b{display:block;font-size:clamp(24px,6vw,32px);line-height:1.15;margin:6px 0 4px}#es-join.full .brand span{color:#cfe6ea;font-size:14px}#es-join.full .card{max-height:none;overflow:visible;padding:20px;box-shadow:0 18px 50px #0006}#es-join.full #esGo{width:100%;margin-right:0;padding:12px;font-size:16px;font-weight:600}#es-join .skip{display:block;margin:12px auto 0;background:none;color:#cfe6ea;padding:4px;font-size:12px;text-decoration:underline}#es-join .chip{background:#fff;border:1px solid #cfe0e5;border-radius:999px;padding:6px 12px;box-shadow:0 4px 14px #10304a22;cursor:pointer;font:inherit;color:#15324a;margin:0}@media print{#es-join{display:none!important}}';

  function esc(x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  function mountBox() {
    var box = document.getElementById('es-join');
    if (!box) {
      var style = document.createElement('style'); style.textContent = css; document.head.appendChild(style);
      box = document.createElement('div'); box.id = 'es-join'; box.setAttribute('role', 'region'); box.setAttribute('aria-label', 'Join English Steps');
      document.body.appendChild(box);
    }
    return box;
  }

  function render(open, pinFirst) {
    var box = mountBox(), p = read(PROFILE_KEY);
    box.className = open ? 'full' : '';
    // Full-screen welcome: the site stays hidden behind it until the person joins (or skips).
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (!open) {
      var label = p.school ? '✓ ' + (p.pin ? (p.code ? p.code + ' · ' : '') + p.className : p.school) : 'Join English Steps';
      box.innerHTML = '<button type="button" class="chip">' + esc(label) + '</button>' +
        (p.school && !p.pin && p.group !== 'visitor' ? ' <button type="button" class="chip key">🔑 I have a class PIN</button>' : '') +
        // Joined with the class PIN only: the teacher can give a student code later. Same device = same record, progress kept.
        (p.pin && !p.code ? ' <button type="button" class="chip key">🔑 Add my student code</button>' : '');
      box.firstChild.onclick = function () { render(true); };
      // Students chosen for remedial classes later: add the PIN any time. Their progress on this device carries over.
      if (box.querySelector('.key')) box.querySelector('.key').onclick = function () { render(true, true); };
      return;
    }
    var opt = function (v, t, sel) { return '<option value="' + esc(v) + '"' + (v === sel ? ' selected' : '') + '>' + esc(t) + '</option>'; };
    box.innerHTML = '<div class="wrap"><div class="brand"><small>English Language Support · Grades 9–12</small><b>English Steps to Success</b><span>Small Steps. Stronger Skills. Greater Confidence.</span></div><div class="card">' +
      '<h3>Welcome to English Steps 👋</h3><p>Tell us where you study. It takes 10 seconds.</p>' +
      '<div class="role" role="radiogroup" aria-label="I am"><button type="button" id="esRoleS" role="radio">🎒 I’m a student</button><button type="button" id="esRoleV" role="radio">🧑‍🏫 Teacher or visitor</button></div>' +
      '<label for="esEm">Emirate</label><select id="esEm">' + opt('', 'Choose your emirate', p.emirate) + EMIRATES.map(function (x) { return opt(x, x, p.emirate); }).join('') + '</select>' +
      '<label for="esSc">School name</label><input id="esSc" maxlength="80" autocomplete="off" placeholder="Your school’s name" value="' + esc(p.school) + '">' +
      '<div class="hint">Write your <b>school’s</b> name only, not your own name.</div>' +
      '<div id="esGrWrap"><label for="esGr">Grade and stream</label><select id="esGr">' + opt('', 'Choose your grade', p.group) + GROUPS.filter(function (g) { return g[0] !== 'visitor'; }).map(function (g) { return opt(g[0], g[1], p.group); }).join('') + '</select></div>' +
      '<div id="esStu">' +
      '<button type="button" class="link" id="esPinLink">I have a class PIN from my teacher</button>' +
      (p.school && !p.pin ? '<div class="hint">Joined a remedial class later? Add your PIN here. Your progress so far stays with you.</div>' : '') +
      '<div class="box" id="esPinBox" style="display:none">' +
      '<label for="esPin">Class PIN</label><input id="esPin" maxlength="20" autocomplete="off" inputmode="text" value="' + esc(p.pin) + '"><div id="esPinMsg"></div>' +
      '<div id="esNameWrap" style="display:none"><label for="esName">Student code <span style="font-weight:400;color:#5d7180">(optional)</span></label><input id="esName" maxlength="12" autocomplete="off" autocapitalize="characters" placeholder="e.g. R12-05" value="' + esc(p.code) + '">' +
      '<div class="hint">Only if your teacher gave you a code. Otherwise leave it empty. <b>Don’t write your name.</b></div><div id="esCodeMsg"></div></div></div>' +
      '</div>' +
      '<button type="button" id="esGo" disabled>Start learning →</button>' +
      '<div class="privacy">🔒 <b>We don’t collect names.</b> We only count visits by school and grade to improve the site. Your writing is never sent.</div></div>' +
      '<button type="button" class="skip" id="esLater">' + (p.school ? 'Close' : 'Not now, just look around') + '</button></div>';
    var $ = function (id) { return document.getElementById(id); };
    var pinOk = p.pin ? { pin: p.pin, className: p.className } : null, timer;
    function valid() {
      if (!$('esEm').value || $('esSc').value.trim().length < 3) return false;
      if (role === 'visitor') return true;
      if (!$('esGr').value) return false;
      var typed = $('esPin').value.trim().toUpperCase();
      if (!typed) return true;
      var c = $('esName').value.trim();   // student code is optional: the class PIN alone is enough
      return !!(pinOk && pinOk.pin === typed && (!c || CODE_RE.test(c)));
    }
    var CODE_RE = /^(?=.*\d)[A-Za-z0-9-]{2,12}$/;   // a code with at least one number, so names don't fit
    function refresh() {
      var c = $('esName').value.trim();
      $('esCodeMsg').innerHTML = c && !CODE_RE.test(c) ? '<div class="err">Use the code from your teacher, like R12-05.</div>' : '';
      $('esGo').disabled = !valid(); $('esNameWrap').style.display = pinOk && pinOk.pin === $('esPin').value.trim().toUpperCase() ? 'block' : 'none'; }
    var role = p.group === 'visitor' ? 'visitor' : 'student';
    function setRole(r) {
      role = r;
      $('esRoleS').setAttribute('aria-checked', r === 'student'); $('esRoleV').setAttribute('aria-checked', r === 'visitor');
      $('esGrWrap').style.display = $('esStu').style.display = r === 'visitor' ? 'none' : 'block';
      refresh();
    }
    $('esRoleS').onclick = function () { setRole('student'); };
    $('esRoleV').onclick = function () { setRole('visitor'); };
    ['esEm', 'esSc', 'esGr', 'esName'].forEach(function (id) { $(id).addEventListener('input', refresh); $(id).addEventListener('change', refresh); });
    $('esPinLink').onclick = function () { $('esPinBox').style.display = 'block'; $('esPin').focus(); };
    if (pinFirst) { $('esPinBox').style.display = 'block'; setTimeout(function () { (p.pin ? $('esName') : $('esPin')).focus(); }, 0); }
    if (p.pin) { $('esPinBox').style.display = 'block'; $('esPinMsg').innerHTML = '<div class="ok">✓ ' + esc(p.className) + '</div>'; }
    $('esPin').addEventListener('input', function () {
      clearTimeout(timer); pinOk = null; refresh();
      var pin = $('esPin').value.trim().toUpperCase();
      if (!pin) { $('esPinMsg').innerHTML = ''; return; }
      $('esPinMsg').innerHTML = '<div class="hint">Checking…</div>';
      timer = setTimeout(function () {
        (CONFIG.demo ? Promise.resolve({ ok: !!DEMO_PINS[pin], className: DEMO_PINS[pin] })
          : fetch(CONFIG.sheetUrl + '?action=checkpin&pin=' + encodeURIComponent(pin), { credentials: 'omit' }).then(function (r) { return r.json(); }))
          .then(function (d) {
            if ($('esPin').value.trim().toUpperCase() !== pin) return;
            if (d.ok) { pinOk = { pin: pin, className: d.className }; $('esPinMsg').innerHTML = '<div class="ok">✓ ' + esc(d.className) + '</div>'; }
            else $('esPinMsg').innerHTML = '<div class="err">This PIN is not correct. Check with your teacher, or leave it empty.</div>';
            refresh();
          })
          .catch(function () { $('esPinMsg').innerHTML = '<div class="err">Could not check the PIN. Try again later.</div>'; });
      }, 600);
    });
    $('esGo').onclick = function () {
      if (!valid()) return;
      var withPin = role !== 'visitor' && !!(pinOk && $('esPin').value.trim());
      write(PROFILE_KEY, {
        id: p.id || newId(), emirate: $('esEm').value, school: $('esSc').value.trim().replace(/\s+/g, ' '), group: role === 'visitor' ? 'visitor' : $('esGr').value,
        pin: withPin && role !== 'visitor' ? pinOk.pin : '', className: withPin ? pinOk.className : '', code: withPin && CODE_RE.test($('esName').value.trim()) ? $('esName').value.trim().toUpperCase() : ''
      });
      // Tell the Term 2 pages who this is (they unlock for teachers and visitors).
      try {
        if (role === 'visitor') localStorage.setItem('es_t2_role', 'visitor');
        else if (localStorage.getItem('es_t2_role') === 'visitor') localStorage.removeItem('es_t2_role');
      } catch (e) {}
      sync(true);
      render(false);
    };
    $('esLater').onclick = function () { if (!p.school) { p.dismissed = true; write(PROFILE_KEY, p); } render(false); };
    setRole(role);
    $('esEm').focus();
  }

  function start() {
    if (!CONFIG.sheetUrl && !CONFIG.demo) return; // join box switched off until the Sheet is set up
    try { localStorage.removeItem('english_steps_student_v1'); localStorage.removeItem('english_steps_student_v2'); } catch (e) {}  // older versions kept names
    var p = read(PROFILE_KEY);
    showCount();
    render(!p.school && !p.dismissed);
    setTimeout(function () { sync(false); }, 2000);
    setInterval(function () { sync(false); }, 60000);
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') sync(false); });
  }

  /* ---------- 5. Public counter on the main page (totals only) ---------- */
  function showCount() {
    var el = document.getElementById('es-count');
    if (!el || !CONFIG.sheetUrl) return;
    var st = document.createElement('style');
    st.textContent = '#es-count{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}#es-count[hidden]{display:none}#es-count div{background:#ffffff14;border:1px solid #ffffff2e;border-radius:12px;padding:8px 14px;color:#dff3f1;font:13px/1.3 system-ui,Arial,sans-serif}#es-count b{display:block;font-size:22px;color:#fff}';
    document.head.appendChild(st);
    var paint = function (d) {
      var all = d && (d.people || d.learners);   // everyone who joined: students, teachers and visitors
      if (!(all > 0)) return;
      var n = function (x) { return Number(x || 0).toLocaleString('en-US'); };
      el.innerHTML = '<div><b>' + n(all) + '</b>' + (all === 1 ? 'person has' : 'people have') + ' joined</div>' +
        (d.visits > 0 ? '<div><b>' + n(d.visits) + '</b>learning visits</div>' : '') +
        (d.schools > 1 ? '<div><b>' + n(d.schools) + '</b>schools</div>' : '');
      el.hidden = false;
    };
    if (CONFIG.demo) return paint({ people: 1250, learners: 1180, visits: 4870, schools: 18 });
    fetch(CONFIG.sheetUrl + '?action=count', { credentials: 'omit' }).then(function (r) { return r.json(); }).then(paint).catch(function () {});
  }

  window.EnglishStepsTracker = { summarise: summarise, sync: sync, openSignIn: function () { render(true); } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
