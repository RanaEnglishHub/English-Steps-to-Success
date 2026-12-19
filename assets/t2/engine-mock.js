/* English Steps to Success · Term 2 remedial mock exams (adapted from the English Learning Hub engine).
   Adds: m.level (difficulty chip), writing p.frame / p.bank (help box), in-page two-click confirm (works where confirm() is blocked).
   Needs: engine-core.js, window.T2_MOCKSITE {key, grade, unitsUrl, paperWriting}, window.T2_MOCKS [...] */
(function () {
  'use strict';
  var T2 = window.T2, h = T2.h, esc = T2.esc;
  var SITE = window.T2_MOCKSITE, MOCKS = window.T2_MOCKS || [];
  var store = T2.store(SITE.key);
  var app = document.getElementById('app');
  var timer = null, running = false;
  function twoClick(btn, label, action) {
    var armed = false, t = null;
    btn.onclick = function () {
      if (!armed) { armed = true; btn.dataset.label = btn.textContent; btn.textContent = label; t = setTimeout(function () { armed = false; btn.textContent = btn.dataset.label; }, 5000); return; }
      clearTimeout(t); action();
    };
  }

  addEventListener('beforeunload', function (e) { if (running) { e.preventDefault(); e.returnValue = ''; } });
  addEventListener('hashchange', function () {
    if (running && !confirm('Your exam is still running. Leave it? Your answers will be lost.')) { history.pushState(null, '', stayHash); return; }
    running = false; render();
  });
  var stayHash = location.hash;

  function clear() { T2.stopSpeech(); if (timer) { timer.remove(); timer = null; } app.innerHTML = ''; scrollTo(0, 0); }
  function go(hash) { location.hash = hash; }
  function crumbs(parts) {
    var p = h('div', { class: 'crumbs' });
    parts.forEach(function (x, i) {
      if (i) p.appendChild(document.createTextNode(' › '));
      if (x[1] != null) { var b = h('button', { type: 'button' }, esc(x[0])); b.onclick = function () { go(x[1]); }; p.appendChild(b); }
      else p.appendChild(document.createTextNode(x[0]));
    });
    return p;
  }
  function mock(id) { for (var i = 0; i < MOCKS.length; i++) if (MOCKS[i].id === id) return MOCKS[i]; }
  function readingTotal(m) { var t = 0; m.reading.sections.forEach(function (s) { t += s.type === 'text' ? s.qs.length : s.maze.gaps.length; }); return t; }

  function render() {
    clear(); stayHash = location.hash;
    var parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    var m = parts[0] && mock(parts[0]);
    if (!m) return home();
    if (parts[1] === 'reading') return readingPaper(m);
    if (parts[1] === 'writing') return writingPaper(m);
    return mockHome(m);
  }

  /* ---------- list of mocks ---------- */
  function home() {
    app.appendChild(h('h2', null, '⏱️ Term 2 timed mock exams'));
    app.appendChild(h('p', { class: 'small' }, 'Each mock has two papers, just like the real end-of-term exam: a <b>Reading paper (60 minutes)</b> with two texts, a grammar MAZE and a vocabulary MAZE, and a <b>Writing paper (90 minutes)</b> with a summary and an essay.'));
    app.appendChild(h('div', { class: 'note' }, '🌱 These practice mocks get harder step by step: <b>Mocks 1 and 2</b> are warm-ups (a little easier than the real exam, with more help), <b>Mock 3</b> is close to the real level, and <b>Mock 4</b> is at exam level. Start with Mock 1 and enjoy your progress!'));
    var g = h('div', { class: 'grid' });
    MOCKS.forEach(function (m) {
      var r = store.data.best[m.id + ':reading'], w = store.data.best[m.id + ':writing'];
      var card = h('button', { class: 'card click', type: 'button' }, '<div class="ic">📝</div><h3>' + esc(m.title) + '</h3><p>Covers: ' + esc(m.covers) + '</p>' + (m.level ? '<p><span class="chip">' + esc(m.level) + '</span></p>' : '') + '<p style="margin-top:6px">' +
        (r ? '<span class="chip done">Reading best: ' + r.s + ' / ' + r.t + '</span>' : '<span class="chip">Reading: not tried yet</span>') +
        (w ? '<span class="chip done">Writing done</span>' : '<span class="chip">Writing: not tried yet</span>') + '</p>');
      card.onclick = function () { go('#' + m.id); };
      g.appendChild(card);
    });
    for (var i = MOCKS.length + 1; i <= 4; i++)
      g.appendChild(h('div', { class: 'card', style: 'opacity:.6' }, '<div class="ic">🔒</div><h3>Mock Exam ' + i + '</h3><p>Coming soon.</p>'));
    app.appendChild(g);
    app.appendChild(h('div', { class: 'note' }, '💡 Tip: do each paper in one sitting, in a quiet place, with your phone away, just like the real exam.'));
  }

  function mockHome(m) {
    app.appendChild(crumbs([['Mock exams', ''], [m.title]]));
    app.appendChild(h('h2', null, '📝 ' + esc(m.title)));
    app.appendChild(h('p', { class: 'small' }, 'Covers: ' + esc(m.covers) + (m.level ? ' · <b>' + esc(m.level) + '</b>' : '')));
    var g = h('div', { class: 'grid' });
    var rt = readingTotal(m), r = store.data.best[m.id + ':reading'], w = store.data.best[m.id + ':writing'];
    var rc = h('button', { class: 'card click', type: 'button' }, '<div class="ic">📖</div><h3>Reading paper</h3><p>' + m.reading.minutes + ' minutes · ' + rt + ' marks<br>2 reading texts · grammar MAZE · vocabulary MAZE</p>' + (r ? '<p style="margin-top:6px"><span class="chip done">Best: ' + r.s + ' / ' + r.t + '</span></p>' : ''));
    rc.onclick = function () { go('#' + m.id + '/reading'); };
    var wc = h('button', { class: 'card click', type: 'button' }, '<div class="ic">✍️</div><h3>Writing paper</h3><p>' + m.writing.minutes + ' minutes<br>' + m.writing.parts.map(function (p) { return esc(p.part + ': ' + p.title); }).join(' · ') + '</p>' + (w ? '<p style="margin-top:6px"><span class="chip done">Writing best: ' + w.s + ' / ' + w.t + '</span></p>' : ''));
    wc.onclick = function () { go('#' + m.id + '/writing'); };
    g.appendChild(rc); g.appendChild(wc);
    app.appendChild(g);
  }

  function startScreen(title, rules, onStart) {
    var c = h('div', { class: 'card' }, '<h3>' + esc(title) + '</h3><ul>' + rules.map(function (r) { return '<li>' + r + '</li>'; }).join('') + '</ul>');
    var b = h('button', { class: 'btn', type: 'button' }, '▶ Start the timer');
    b.onclick = function () { c.remove(); onStart(); };
    c.appendChild(b);
    app.appendChild(c);
  }

  /* ---------- reading paper ---------- */
  function readingPaper(m) {
    app.appendChild(crumbs([['Mock exams', ''], [m.title, '#' + m.id], ['Reading paper']]));
    app.appendChild(h('h2', null, '📖 ' + esc(m.title) + ': Reading paper'));
    var total = readingTotal(m), mins = m.reading.minutes;
    startScreen('Before you start', [
      'You have <b>' + mins + ' minutes</b> for the whole paper (' + total + ' marks).',
      'Suggested timing: about <b>22 minutes</b> for each text and <b>8 minutes</b> for each MAZE.',
      'Move between sections with the buttons at the top. You can change your answers until you submit.',
      'When the time is up, your answers are submitted automatically.'
    ], run);
    function run() {
      running = true;
      var lbl = 'T2 · ' + m.title + ' · Reading paper';
      T2.track('activity', lbl);
      timer = T2.timer({ minutes: mins, label: 'Reading paper · ' + mins + ' minutes', onEnd: function () { submit(true); } });
      app.appendChild(timer.el);
      var nav = h('div', { class: 'sec-nav' }), body = h('div');
      app.appendChild(nav); app.appendChild(body);
      var panes = [], runners = [];
      m.reading.sections.forEach(function (s, i) {
        var pane = h('div', { style: i ? 'display:none' : '' });
        pane.appendChild(h('h3', null, esc(s.title) + (s.kind ? ' <span class="chip">' + esc(s.kind) + '</span>' : '')));
        if (s.type === 'text') {
          var split = h('div', { class: 'split' }), pass = h('div', { class: 'passage' }), qw = h('div');
          s.text.forEach(function (p, k) { pass.appendChild(h('p', null, '<span class="pn">[' + (k + 1) + ']</span>' + esc(p))); });
          split.appendChild(pass); split.appendChild(qw); pane.appendChild(split);
          var start = 1; for (var k = 0; k < i; k++) start += m.reading.sections[k].type === 'text' ? m.reading.sections[k].qs.length : m.reading.sections[k].maze.gaps.length;
          runners.push(T2.quiz(qw, { qs: s.qs, mode: 'exam', external: true, noRetry: true, numberFrom: start, onChange: drawNav }));
        } else {
          pane.appendChild(h('p', { class: 'small' }, 'Choose the correct option for each gap.'));
          runners.push(T2.maze(pane, s.maze, { external: true, onChange: drawNav }));
        }
        var row = h('div', { class: 'row', style: 'margin:14px 0' });
        if (i) { var pv = h('button', { class: 'btn ghost', type: 'button' }, '← Previous'); pv.onclick = function () { show(i - 1); }; row.appendChild(pv); }
        row.appendChild(h('span', { class: 'spacer' }));
        if (i < m.reading.sections.length - 1) { var nx = h('button', { class: 'btn', type: 'button' }, 'Next section →'); nx.onclick = function () { show(i + 1); }; row.appendChild(nx); }
        else { var sb = h('button', { class: 'btn navy', type: 'button' }, '✔ Submit the paper'); twoClick(sb, 'Click again to submit ✔', function () { submit(false, true); }); row.appendChild(sb); }
        pane.appendChild(row);
        panes.push(pane); body.appendChild(pane);
      });
      var cur = 0;
      function answered(i) {
        var s = m.reading.sections[i], r = runners[i];
        if (s.type === 'text') return [r.answers.filter(function (x) { return x != null; }).length, s.qs.length];
        return [r.answered(), s.maze.gaps.length];
      }
      function drawNav() {
        nav.innerHTML = '';
        m.reading.sections.forEach(function (s, i) {
          var a = answered(i);
          var b = h('button', { type: 'button', class: i === cur ? 'on' : '' }, '<span class="dot' + (a[0] === a[1] ? ' full' : '') + '"></span>' + esc(s.title.split(':')[0]) + ' · ' + a[0] + '/' + a[1]);
          b.onclick = function () { show(i); };
          nav.appendChild(b);
        });
      }
      function show(i) { panes[cur].style.display = 'none'; cur = i; panes[i].style.display = ''; drawNav(); nav.scrollIntoView({ behavior: 'smooth' }); }
      drawNav();
      var submitted = false;
      function submit(timeUp) {
        if (submitted) return;
        submitted = true; running = false;
        var used = Math.round(timer.elapsed() / 60); timer.stop(); timer.el.querySelector('.lbl').textContent = 'Submitted ✔';
        runners.forEach(function (r) { r.finish(); });
        var score = 0, rows = '';
        m.reading.sections.forEach(function (s, i) {
          var sc = runners[i].score(), t = runners[i].total; score += sc;
          rows += '<div>' + esc(s.title.split(':')[0]) + '<b>' + sc + ' / ' + t + '</b></div>';
        });
        store.setBest(m.id + ':reading', score, total);
        T2.track('score', lbl + ' (' + Math.min(used, mins) + ' min)', score, total);
        var res = h('div', { class: 'result' }, (timeUp ? '<b>⏰ Time is up! Your answers were submitted.</b><br>' : '') + '<div class="big">' + score + ' / ' + total + '</div><div>' + esc(T2.praise(score, total)) + ' Time used: about ' + Math.min(used, mins) + ' of ' + mins + ' minutes.</div><div class="compare">' + rows + '</div><p class="small">Use the section buttons to review every answer and explanation.</p>');
        nav.after(res);
        drawNav();
        panes.forEach(function (p) { p.querySelectorAll('.btn.navy').forEach(function (b) { b.remove(); }); });
        res.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }

  /* ---------- writing paper ---------- */
  function writingPaper(m) {
    app.appendChild(crumbs([['Mock exams', ''], [m.title, '#' + m.id], ['Writing paper']]));
    app.appendChild(h('h2', null, '✍️ ' + esc(m.title) + ': Writing paper'));
    var mins = m.writing.minutes;
    var rules = ['You have <b>' + mins + ' minutes</b> for both parts.',
      'Suggested timing: ' + m.writing.parts.map(function (p) { return '<b>' + esc(p.part) + '</b> about ' + p.suggested + ' min'; }).join(', ') + '.'];
    if (SITE.paperWriting) rules.push('In the real exam you write on <b>paper</b>. You can write on paper with this timer, or type in the boxes to practise.');
    else rules.push('Type your answers in the boxes, just like the electronic exam.');
    rules.push('When you finish (or the time is up), you will see a checklist and a model answer for each part.');
    startScreen('Before you start', rules, run);
    function run() {
      running = true;
      var lbl = 'T2 · ' + m.title + ' · Writing paper';
      T2.track('activity', lbl);
      timer = T2.timer({ minutes: mins, label: 'Writing paper · ' + mins + ' minutes', onEnd: function () { finish(true); } });
      app.appendChild(timer.el);
      var boxes = [], afters = [];
      m.writing.parts.forEach(function (p, i) {
        var sec = h('div', { class: 'card', style: 'margin-bottom:16px' });
        sec.appendChild(h('h3', null, esc(p.part + ': ' + p.title) + ' <span class="chip">about ' + p.suggested + ' min · ' + p.minWords + '–' + p.maxWords + ' words</span>'));
        if (p.source) sec.appendChild(h('div', { class: 'passage', style: 'background:#FBF9FE' }, '<p>' + esc(p.source) + '</p>'));
        sec.appendChild(h('div', { class: 'box' }, '<b>Task</b><p style="margin:6px 0 0">' + esc(p.task) + '</p>' + (p.prompts ? '<ol class="prompts">' + p.prompts.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' : '')));
        if (p.frame || p.bank) sec.appendChild(h('details', p.open ? { class: 'box', open: '', style: 'background:#FFF8E6' } : { class: 'box', style: 'background:#FFF8E6' }, '<summary><b>💡 Help: plan and useful language</b></summary>' +
          (p.frame ? '<ol style="margin:8px 0">' + p.frame.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' : '') +
          (p.bank ? '<p style="margin:6px 0 0"><b>Useful words:</b> ' + esc(p.bank) + '</p>' : '')));
        boxes.push(T2.writingBox(sec, { id: m.id + ':w' + i, store: store, min: p.minWords, max: p.maxWords, placeholder: 'Type your answer here…' }));
        var af = h('div'); sec.appendChild(af); afters.push(af);
        app.appendChild(sec);
      });
      var fin = h('button', { class: 'btn navy', type: 'button' }, "✔ I've finished the paper");
      twoClick(fin, 'Click again to finish ✔', function () { finish(false); });
      app.appendChild(fin);
      var done = false;
      function finish(timeUp) {
        if (done) return; done = true; running = false;
        var used = Math.round(timer.elapsed() / 60); timer.stop(); fin.remove(); timer.el.querySelector('.lbl').textContent = 'Finished ✔';
        var marks = {};
        function saveAll() {
          var total = 0, max = 0, words = boxes.map(function (b) { return b.words(); }).join(' + ');
          Object.keys(marks).forEach(function (k) { total += marks[k][0]; max += marks[k][1]; });
          store.setBest(m.id + ':writing', total, max);
          T2.track('score', lbl + ' (' + Math.min(used, mins) + ' min, ' + words + ' words)', total, max);
        }
        m.writing.parts.forEach(function (p, i) {
          if (timeUp) boxes[i].lock();
          var af = afters[i];
          af.appendChild(h('p', { class: 'small' }, 'You wrote <b>' + boxes[i].words() + ' words</b>.'));
          if (p.rubric) {
            af.appendChild(T2.rubricBox(function (t, max) { marks[i] = [t, max]; saveAll(); }));
          } else {
            var cl = h('div', { class: 'check box' }, '<b>✅ Self-check</b>'), ticks = [];
            p.checklist.forEach(function (it) { var l = h('label', null, '<input type="checkbox"><span>' + esc(it) + '</span>'); ticks.push(l.querySelector('input')); cl.appendChild(l); });
            var sv = h('button', { class: 'btn', type: 'button', style: 'margin-top:8px' }, 'Save my self-check');
            sv.onclick = function () { var s = ticks.filter(function (t) { return t.checked; }).length; marks[i] = [s, ticks.length]; sv.textContent = 'Saved: ' + s + ' / ' + ticks.length + ' ✔'; sv.disabled = true; saveAll(); };
            cl.appendChild(sv);
            af.appendChild(cl);
          }
          var md = h('details', null, '<summary>📖 Model answer</summary>' + esc(p.model).split('\n\n').map(function (x) { return '<p>' + x + '</p>'; }).join(''));
          af.appendChild(md);
        });
        app.appendChild(h('div', { class: 'result' }, (timeUp ? '<b>⏰ Time is up!</b><br>' : '') + 'Time used: about <b>' + Math.min(used, mins) + ' of ' + mins + ' minutes</b>.<br>Mark each part (Part B with the Ministry rubric out of 25) and compare your writing with the model answers.'));
        timer.el.after(h('div', { class: 'note' }, '⬇ Scroll down to each part to mark your writing and see the model answer.'));
      }
    }
  }

  render();
})();
