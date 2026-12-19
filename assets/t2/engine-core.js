/* English Learning Hub · Term 2 engine core: storage, listening, timers, quizzes, MAZEs.
   Shared by the unit pages and the mock exam pages. */
(function () {
  'use strict';
  window.HUB_MANUAL_SCORES = true;   // these pages report their own scores to the hub tracker

  var T2 = window.T2 = {};

  /* ---------- helpers ---------- */
  T2.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  T2.h = function (tag, attrs, html) {
    var x = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (k === 'class') x.className = attrs[k];
      else if (k.slice(0, 2) === 'on') x.addEventListener(k.slice(2), attrs[k]);
      else x.setAttribute(k, attrs[k]);
    }
    if (html != null) x.innerHTML = html;
    return x;
  };
  T2.letters = 'ABCDEFGH';
  T2.track = function (kind, label, score, total) {
    try {
      if (!window.HubTrack) return;
      if (kind === 'activity') window.HubTrack.activity(label);
      else window.HubTrack.score(label, score, total);
    } catch (e) {}
  };

  /* ---------- storage (one key per site) ---------- */
  T2.store = function (key) {
    var data = {};
    try { data = JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch (e) { data = {}; }
    data.best = data.best || {}; data.mistakes = data.mistakes || []; data.checks = data.checks || {};
    data.drafts = data.drafts || {}; data.ticks = data.ticks || {}; data.seen = data.seen || {};
    var api = {
      data: data,
      save: function () { try { localStorage.setItem(key, JSON.stringify(data)); } catch (e) {} },
      setBest: function (id, score, total) {
        var b = data.best[id];
        if (!b || score / total > b.s / b.t) data.best[id] = { s: score, t: total };
        api.save();
      },
      addMistake: function (m) {
        var id = m.key;
        for (var i = 0; i < data.mistakes.length; i++) if (data.mistakes[i].key === id) return;
        data.mistakes.push(m);
        if (data.mistakes.length > 200) data.mistakes.shift();
        api.save();
      },
      removeMistake: function (key) {
        data.mistakes = data.mistakes.filter(function (m) { return m.key !== key; });
        api.save();
      }
    };
    return api;
  };

  /* ---------- 🔊 listen (built-in browser voices) ---------- */
  var voice = null;
  function pickVoice() {
    if (!('speechSynthesis' in window)) return;
    var vs = speechSynthesis.getVoices() || [];
    var pref = ['en-GB', 'en-US', 'en-AU', 'en'];
    for (var i = 0; i < pref.length && !voice; i++)
      for (var j = 0; j < vs.length; j++) if ((vs[j].lang || '').indexOf(pref[i]) === 0) { voice = vs[j]; break; }
  }
  if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  T2.canListen = 'speechSynthesis' in window;
  T2.say = function (text, btn) {
    if (!T2.canListen) return;
    if (speechSynthesis.speaking) {
      speechSynthesis.cancel();
      if (btn && btn.dataset.playing) { delete btn.dataset.playing; btn.textContent = '🔊 Listen'; return; }
    }
    document.querySelectorAll('[data-playing]').forEach(function (b) { delete b.dataset.playing; b.textContent = '🔊 Listen'; });
    var u = new SpeechSynthesisUtterance(String(text).replace(/\{\d+\}/g, '…'));
    if (voice) u.voice = voice;
    u.lang = voice ? voice.lang : 'en-GB'; u.rate = T2.rate || 0.92;
    if (btn) {
      btn.dataset.playing = 1; btn.textContent = '⏹ Stop';
      u.onend = u.onerror = function () { delete btn.dataset.playing; btn.textContent = '🔊 Listen'; };
    }
    speechSynthesis.speak(u);
  };
  T2.listenBtn = function (text, label) {
    if (!T2.canListen) return document.createTextNode('');
    var b = T2.h('button', { class: 'listen', type: 'button', title: 'Listen' }, label || '🔊 Listen');
    b.addEventListener('click', function (e) { e.stopPropagation(); T2.say(typeof text === 'function' ? text() : text, b); });
    return b;
  };
  T2.stopSpeech = function () { try { if (T2.canListen) speechSynthesis.cancel(); } catch (e) {} };

  /* ---------- ⏱ timer ---------- */
  T2.fmt = function (sec) {
    sec = Math.max(0, Math.round(sec));
    var h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60;
    return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(s).padStart(2, '0');
  };
  /* Exam mode counts down and calls onEnd at zero; practice mode just counts up. */
  T2.timer = function (opts) {
    var bar = T2.h('div', { class: 'timer' });
    var lbl = T2.h('span', { class: 'lbl' }, T2.esc(opts.label || (opts.minutes ? 'Exam mode · suggested time ' + opts.minutes + ' min' : 'Practice mode')));
    var clock = T2.h('span', { class: 'clock' });
    if (!opts.minutes) bar.classList.add('practice');
    bar.appendChild(lbl); bar.appendChild(clock);
    var total = (opts.minutes || 0) * 60, start = Date.now(), stopped = false, iv, warned = false;
    function elapsed() { return (Date.now() - start) / 1000; }
    function tick() {
      if (stopped) return;
      if (total) {
        var left = total - elapsed();
        clock.textContent = '⏱ ' + T2.fmt(left);
        if (left <= 300 && !warned) { warned = true; bar.classList.add('low'); if (opts.onWarn) opts.onWarn(); }
        if (left <= 0) { api.stop(); if (opts.onEnd) opts.onEnd(); }
      } else clock.textContent = '⏱ ' + T2.fmt(elapsed());
    }
    var api = {
      el: bar,
      elapsed: elapsed,
      stop: function () { stopped = true; clearInterval(iv); },
      remove: function () { api.stop(); if (bar.parentNode) bar.parentNode.removeChild(bar); }
    };
    tick(); iv = setInterval(tick, 500);
    return api;
  };

  /* Fixed, varied option order (same every visit) so the answer is not always in the same place.
     Options that refer to other options ("Both…", "None…", "All…") keep the written order. */
  /* Answer positions: within each block of n questions every letter is used once, in a seeded
     order, so answers are spread evenly across A, B, C (D) and the pattern is hard to guess.
     Options that refer to other options ("Both…", "None…", "All…") keep the written order. */
  function hashStr(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h; }
  function seededPerm(n, seed) {
    var a = []; for (var i = 0; i < n; i++) a.push(i);
    var x = seed || 1;
    for (var j = n - 1; j > 0; j--) { x = (Math.imul(x, 1103515245) + 12345) >>> 0; var k = x % (j + 1); var t = a[j]; a[j] = a[k]; a[k] = t; }
    return a;
  }
  T2.order = function (q, idx, seed) {
    var n = q.o.length, all = q.o.map(function (_, i) { return i; });
    if (q.keepOrder || q.o.some(function (o) { return /^(both|none|all) of|^all the above/i.test(o); })) return all;
    var h = hashStr(q.q + '|' + q.o.join('|'));
    var target;
    if (idx == null) target = h % n;
    else target = seededPerm(n, (seed || 7) + Math.floor(idx / n) * 7919)[idx % n];
    var rest = all.filter(function (i) { return i !== q.a; });
    // shuffle the distractors too
    var x = h || 1;
    for (var j = rest.length - 1; j > 0; j--) { x = (Math.imul(x, 1103515245) + 12345) >>> 0; var k = x % (j + 1); var t = rest[j]; rest[j] = rest[k]; rest[k] = t; }
    rest.splice(target, 0, q.a);
    return rest;
  };
  T2.hashStr = hashStr;

  /* ---------- multiple-choice questions ----------
     opts: {qs, mode:'practice'|'exam', id, label, onDone(score,total,answers), store, chapter, source, numberFrom}
     Practice: feedback after each click. Exam: answers hidden until "Check my answers". */
  T2.quiz = function (wrap, opts) {
    var qs = opts.qs, answers = new Array(qs.length), locked = false;
    var exam = opts.mode === 'exam';
    var list = T2.h('div');
    wrap.appendChild(list);
    qs.forEach(function (q, i) {
      var box = T2.h('div', { class: 'q' });
      var qt = T2.h('div', { class: 'qt' }, '<span class="n">' + ((opts.numberFrom || 1) + i) + '.</span>' + T2.esc(q.q));
      box.appendChild(qt);
      var ops = T2.h('div', { class: 'opts' });
      var why = T2.h('div');
      var order = T2.order(q, (opts.numberFrom || 1) - 1 + i, T2.hashStr((opts.id || opts.label || '') + (qs[0] ? qs[0].q : '')));
      q._order = order;
      order.forEach(function (j, pos) {
        var o = q.o[j];
        var b = T2.h('button', { class: 'opt', type: 'button', 'data-j': j }, '<span class="k">' + T2.letters[pos] + '</span><span>' + T2.esc(o) + '</span>');
        b.addEventListener('click', function () {
          if (locked || (!exam && answers[i] != null)) return;
          answers[i] = j;
          ops.querySelectorAll('.opt').forEach(function (x) { x.classList.remove('sel'); });
          b.classList.add('sel');
          if (!exam) { mark(i, ops, why); maybeDone(); }
          if (opts.onChange) opts.onChange(answers);
        });
        ops.appendChild(b);
      });
      box.appendChild(ops); box.appendChild(why);
      list.appendChild(box);
      q._ops = ops; q._why = why;
    });
    function mark(i, ops, why) {
      var q = qs[i], a = answers[i];
      ops.querySelectorAll('.opt').forEach(function (x) {
        var j = +x.dataset.j;
        x.classList.remove('sel');
        if (j === q.a) x.classList.add('right');
        else if (j === a) x.classList.add('wrong');
      });
      var ok = a === q.a;
      why.className = 'why ' + (ok ? 'ok' : 'no');
      why.innerHTML = (ok ? '✔ Correct. ' : (a == null ? '✖ Not answered. ' : '✖ Not quite. ')) + T2.esc(q.why || '') +
        (ok ? '' : ' <b>Answer: ' + T2.letters[q._order.indexOf(q.a)] + '</b>');
      if (opts.onAnswer) opts.onAnswer(i, ok);
      if (opts.store && !opts.noMistakes) {
        var key = (opts.id || '') + '#' + i;
        if (!ok) opts.store.addMistake({ key: key, chapter: opts.chapter || '', source: opts.label || '', q: q.q, o: q.o, a: q.a, why: q.why || '' });
        else opts.store.removeMistake(key);
      }
    }
    var resultBox = T2.h('div');
    wrap.appendChild(resultBox);
    function score() { var s = 0; qs.forEach(function (q, i) { if (answers[i] === q.a) s++; }); return s; }
    function finish() {
      locked = true;
      qs.forEach(function (q, i) { mark(i, q._ops, q._why); });
      var s = score();
      if (opts.store && opts.id) opts.store.setBest(opts.id, s, qs.length);
      T2.track('score', opts.label || opts.id, s, qs.length);
      resultBox.innerHTML = '';
      var r = T2.h('div', { class: 'result' }, '<div class="big">' + s + ' / ' + qs.length + '</div><div>' + T2.esc(praise(s, qs.length)) + '</div>');
      if (!opts.noRetry) {
        var again = T2.h('button', { class: 'btn ghost', type: 'button', style: 'margin-top:10px' }, '↻ Try again');
        again.addEventListener('click', function () { wrap.innerHTML = ''; T2.quiz(wrap, opts); wrap.scrollIntoView({ behavior: 'smooth' }); });
        r.appendChild(again);
      }
      resultBox.appendChild(r);
      if (opts.onDone) opts.onDone(s, qs.length, answers);
    }
    function maybeDone() {
      for (var i = 0; i < qs.length; i++) if (answers[i] == null) return;
      finish();
    }
    if (exam && !opts.external) {
      var sub = T2.h('button', { class: 'btn', type: 'button' }, 'Check my answers');
      sub.addEventListener('click', function () {
        var miss = answers.filter(function (x) { return x == null; }).length;
        if (miss && !confirm(miss + ' question(s) not answered. Check anyway?')) return;
        sub.remove(); finish();
      });
      resultBox.appendChild(sub);
    }
    return { finish: function () { if (!locked) finish(); }, score: score, answers: answers, total: qs.length, locked: function () { return locked; } };
  };
  function praise(s, t) {
    var p = s / t;
    if (p === 1) return 'Perfect! 🌟';
    if (p >= 0.8) return 'Excellent work! 💜';
    if (p >= 0.6) return 'Good job. Review the ones you missed.';
    return 'Keep practising: read the explanations and try again.';
  }
  T2.praise = praise;

  /* ---------- MAZE (gap-fill with drop-down choices) ----------
     maze: {title, text with {1}..{n}, gaps:[{o,a,why}]} */
  T2.maze = function (wrap, maze, opts) {
    opts = opts || {};
    var sels = [], locked = false;
    var box = T2.h('div', { class: 'maze' });
    var html = T2.esc(maze.text).replace(/\{(\d+)\}/g, function (m, n) {
      return '<span class="gn">' + n + '</span><select data-g="' + (n - 1) + '"><option value="">— choose —</option></select>';
    });
    box.innerHTML = html;
    box.querySelectorAll('select').forEach(function (s) {
      var g = maze.gaps[+s.dataset.g];
      // fixed but varied order so the answer is not always first
      var order = g.o.map(function (_, i) { return i; });
      var shift = (+s.dataset.g * 2 + 1) % g.o.length;
      order = order.slice(shift).concat(order.slice(0, shift));
      order.forEach(function (i) { var o = document.createElement('option'); o.value = i; o.textContent = g.o[i]; s.appendChild(o); });
      s.addEventListener('change', function () { if (opts.onChange) opts.onChange(); });
      sels[+s.dataset.g] = s;
    });
    wrap.appendChild(box);
    var fb = T2.h('div');
    wrap.appendChild(fb);
    function score() { var c = 0; maze.gaps.forEach(function (g, i) { if (sels[i].value !== '' && +sels[i].value === g.a) c++; }); return c; }
    function finish() {
      locked = true;
      var items = '';
      maze.gaps.forEach(function (g, i) {
        var s = sels[i], ok = s.value !== '' && +s.value === g.a;
        s.classList.add(ok ? 'right' : 'wrong'); s.disabled = true;
        items += '<li>' + (ok ? '✔ ' : '✖ ') + '<b>' + (i + 1) + '. ' + T2.esc(g.o[g.a]) + '</b> — ' + T2.esc(g.why || '') + '</li>';
        if (opts.store && !opts.noMistakes) {
          var key = (opts.id || 'maze') + '#' + i;
          if (!ok) opts.store.addMistake({ key: key, chapter: opts.chapter || '', source: maze.title, q: 'MAZE gap ' + (i + 1) + ': ' + gapContext(maze.text, i + 1), o: g.o, a: g.a, why: g.why || '' });
          else opts.store.removeMistake(key);
        }
      });
      var s = score();
      if (opts.store && opts.id) opts.store.setBest(opts.id, s, maze.gaps.length);
      if (!opts.external) T2.track('score', maze.title, s, maze.gaps.length);
      fb.innerHTML = '';
      if (!opts.external) {
        var r = T2.h('div', { class: 'result' }, '<div class="big">' + s + ' / ' + maze.gaps.length + '</div><div>' + T2.esc(praise(s, maze.gaps.length)) + '</div>');
        var again = T2.h('button', { class: 'btn ghost', type: 'button', style: 'margin-top:10px' }, '↻ Try again');
        again.addEventListener('click', function () { wrap.innerHTML = ''; T2.maze(wrap, maze, opts); });
        r.appendChild(again); fb.appendChild(r);
      }
      fb.appendChild(T2.h('ul', { class: 'fb' }, items));
      if (opts.onDone) opts.onDone(s, maze.gaps.length);
    }
    if (!opts.external) {
      var b = T2.h('button', { class: 'btn', type: 'button', style: 'margin-top:12px' }, 'Check my answers');
      b.addEventListener('click', function () {
        var miss = sels.filter(function (s) { return s.value === ''; }).length;
        if (miss && !confirm(miss + ' gap(s) empty. Check anyway?')) return;
        b.remove(); finish();
      });
      fb.appendChild(b);
    }
    return { finish: function () { if (!locked) finish(); }, score: score, total: maze.gaps.length,
      answered: function () { return sels.filter(function (s) { return s.value !== ''; }).length; } };
  };
  function gapContext(text, n) {
    var i = text.indexOf('{' + n + '}');
    var a = text.slice(Math.max(0, i - 60), i).replace(/\{\d+\}/g, '…');
    var b = text.slice(i + String(n).length + 2, i + String(n).length + 2 + 40).replace(/\{\d+\}/g, '…');
    return '…' + a.replace(/^\S*\s/, '') + ' ____ ' + b.replace(/\s\S*$/, '') + '…';
  }

  /* ---------- writing box with live word count and saved draft ---------- */
  T2.writingBox = function (wrap, opts) {
    var ta = T2.h('textarea', { placeholder: opts.placeholder || 'Type your answer here…', spellcheck: opts.spellcheck === false ? 'false' : 'true' });
    var wc = T2.h('div', { class: 'wc' });
    ta.value = (opts.store && opts.store.data.drafts[opts.id]) || '';
    function count() {
      var n = (ta.value.trim().match(/\S+/g) || []).length;
      var range = opts.min ? ' (aim for ' + opts.min + '–' + opts.max + ')' : '';
      wc.textContent = n + ' words' + range;
      wc.className = 'wc' + (opts.min && n >= opts.min && n <= opts.max ? ' ok' : '');
      return n;
    }
    var t;
    ta.addEventListener('input', function () {
      count();
      clearTimeout(t);
      t = setTimeout(function () { if (opts.store) { opts.store.data.drafts[opts.id] = ta.value; opts.store.save(); } }, 600);
    });
    count();
    wrap.appendChild(ta); wrap.appendChild(wc);
    return { el: ta, words: count, text: function () { return ta.value; }, lock: function () { ta.readOnly = true; } };
  };

  /* ---------- Ministry writing rubric: 5 criteria × 5 marks ---------- */
  T2.RUBRIC = [
    { name: 'Task completion', d5: 'All 3 prompts answered fully with clear, relevant ideas and examples.', d3: 'Most prompts answered; some ideas are thin or off topic.', d1: 'Prompts mostly not answered.' },
    { name: 'Structure & organisation', d5: '5 clear paragraphs: introduction with thesis, 3 body paragraphs, conclusion; linking words connect ideas smoothly.', d3: 'Paragraphs are there, but the thesis, topic sentences or linking are weak.', d1: 'No clear paragraphs or order.' },
    { name: 'Grammar', d5: 'A range of structures used accurately, including this chapter\'s grammar.', d3: 'Simple structures mostly correct; some errors in longer sentences.', d1: 'Frequent errors make meaning unclear.' },
    { name: 'Vocabulary', d5: 'Wide, precise vocabulary, including chapter words, used correctly.', d3: 'Adequate vocabulary with some repetition or wrong word choice.', d1: 'Very basic, repeated vocabulary.' },
    { name: 'Spelling & punctuation', d5: 'Almost no spelling mistakes; capitals, full stops and commas used correctly.', d3: 'Some mistakes, but meaning is clear.', d1: 'Many mistakes that make reading difficult.' }
  ];
  /* Self-assessment with the rubric. onSave(total, max, scores) */
  T2.rubricBox = function (onSave) {
    var box = T2.h('div', { class: 'card', style: 'margin:12px 0' }, '<h3>📏 Mark yourself with the Ministry rubric</h3><p class="small">For each criterion, choose the mark that best matches your writing (5 = excellent). Be honest!</p>');
    var scores = new Array(T2.RUBRIC.length);
    var totalEl = T2.h('div', { class: 'result', style: 'margin-top:10px' }, 'Total: <b>– / 25</b>');
    T2.RUBRIC.forEach(function (r, i) {
      var row = T2.h('div', { class: 'rub' });
      row.appendChild(T2.h('div', { class: 'rub-n' }, '<b>' + T2.esc(r.name) + '</b><span class="small"> · 5: ' + T2.esc(r.d5) + ' · 3: ' + T2.esc(r.d3) + ' · 1: ' + T2.esc(r.d1) + '</span>'));
      var btns = T2.h('div', { class: 'rub-b' });
      [1, 2, 3, 4, 5].forEach(function (v) {
        var b = T2.h('button', { type: 'button' }, String(v));
        b.onclick = function () {
          scores[i] = v;
          btns.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', +x.textContent === v); });
          var t = 0, all = true; scores.forEach(function (s) { t += s || 0; }); for (var k = 0; k < scores.length; k++) if (!scores[k]) all = false;
          totalEl.innerHTML = 'Total: <b>' + t + ' / 25</b>' + (all ? '' : ' <span class="small">(choose a mark for every criterion)</span>');
          save.disabled = !all;
        };
        btns.appendChild(b);
      });
      row.appendChild(btns);
      box.appendChild(row);
    });
    box.appendChild(totalEl);
    var save = T2.h('button', { class: 'btn', type: 'button', style: 'margin-top:8px', disabled: 'disabled' }, 'Save my marks');
    save.onclick = function () {
      var t = scores.reduce(function (a, b) { return a + b; }, 0);
      save.disabled = true; save.textContent = 'Saved: ' + t + ' / 25 ✔';
      box.querySelectorAll('.rub-b button').forEach(function (b) { b.disabled = true; });
      onSave(t, 25, scores.slice());
    };
    box.appendChild(save);
    return box;
  };
  T2.levelFromScore = function (t) { return t >= 20 ? 3 : t >= 14 ? 2 : 1; };

  /* ---------- highlight linking words and chapter vocabulary in a model ---------- */
  T2.LINKERS = ['in my opinion', 'i strongly believe', 'from my point of view', 'firstly', 'secondly', 'thirdly', 'first of all', 'finally', 'lastly', 'in addition', 'moreover', 'furthermore', 'also', 'however', 'on the other hand', 'although', 'while', 'whereas', 'therefore', 'as a result', 'consequently', 'because', 'since', 'so that', 'for example', 'for instance', 'such as', 'to sum up', 'in conclusion', 'overall', 'in short', 'this means that', 'not only', 'but also', 'some people argue', 'others believe', 'after that', 'at first', 'looking back', 'when', 'by contrast', 'similarly', 'even though', 'unless', 'instead'];
  T2.highlight = function (text, vocab) {
    var html = T2.esc(text);
    var marks = [];
    function mark(list, cls) {
      list.slice().sort(function (a, b) { return b.length - a.length; }).forEach(function (w) {
        var re = new RegExp('(^|[^A-Za-z>])(' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ /g, '\\s+') + ')(?![A-Za-z])', 'gi');
        html = html.replace(re, function (m, pre, word) { marks.push('<mark class="' + cls + '">' + word + '</mark>'); return pre + '\u0000' + (marks.length - 1) + '\u0001'; });
      });
    }
    mark(T2.LINKERS, 'lk');
    if (vocab && vocab.length) mark(vocab, 'vc');
    return html.replace(/\u0000(\d+)\u0001/g, function (m, i) { return marks[+i]; });
  };

  /* ---------- simple grouped bar chart (SVG) ---------- */
  T2.barChart = function (c) {
    var W = 640, H = 320, L = 52, B = 46, T = 34, R = 16;
    var max = 0; c.series.forEach(function (s) { s.values.forEach(function (v) { max = Math.max(max, v); }); });
    var step = max > 200 ? 50 : max > 100 ? 25 : 10; var top = Math.ceil(max / step) * step;
    var cols = ['#6B3FA0', '#2F8F83'];
    var gw = (W - L - R) / c.labels.length, bw = Math.min(34, (gw - 18) / c.series.length);
    var y = function (v) { return T + (H - T - B) * (1 - v / top); };
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" role="img" aria-label="' + T2.esc(c.title) + '" style="max-width:680px;display:block;margin:auto;font-family:inherit">';
    s += '<text x="' + W / 2 + '" y="18" text-anchor="middle" font-size="15" font-weight="700" fill="#1B2A4A">' + T2.esc(c.title) + '</text>';
    for (var v = 0; v <= top; v += step) {
      s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y(v) + '" y2="' + y(v) + '" stroke="#E6DCF5"/>';
      s += '<text x="' + (L - 6) + '" y="' + (y(v) + 4) + '" text-anchor="end" font-size="12" fill="#5D6275">' + v + '</text>';
    }
    c.labels.forEach(function (lab, i) {
      var gx = L + gw * i + (gw - bw * c.series.length - 2 * (c.series.length - 1)) / 2;
      c.series.forEach(function (se, k) {
        var x = gx + k * (bw + 2), v = se.values[i];
        s += '<rect x="' + x + '" y="' + y(v) + '" width="' + bw + '" height="' + (y(0) - y(v)) + '" rx="3" fill="' + cols[k % 2] + '"><title>' + T2.esc(se.name + ', ' + lab + ': ' + v) + '</title></rect>';
        s += '<text x="' + (x + bw / 2) + '" y="' + (y(v) - 4) + '" text-anchor="middle" font-size="11" fill="#1F2433">' + v + '</text>';
      });
      s += '<text x="' + (L + gw * i + gw / 2) + '" y="' + (H - B + 18) + '" text-anchor="middle" font-size="13" fill="#1F2433">' + T2.esc(lab) + '</text>';
    });
    var lx = L;
    c.series.forEach(function (se, k) {
      s += '<rect x="' + lx + '" y="' + (H - 16) + '" width="12" height="12" rx="2" fill="' + cols[k % 2] + '"/><text x="' + (lx + 17) + '" y="' + (H - 6) + '" font-size="13" fill="#1F2433">' + T2.esc(se.name) + '</text>';
      lx += 30 + se.name.length * 8;
    });
    s += '<text x="' + (W - R) + '" y="' + (H - 6) + '" text-anchor="end" font-size="12" fill="#5D6275">' + T2.esc(c.unit || '') + '</text>';
    return s + '</svg>';
  };
})();
