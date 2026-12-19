/* English Learning Hub · Term 2 activity booklet (printable, follows the CCG lesson by lesson)
   Reads window.BOOKLET = {grade, key, chapters:[{title, weeks:[{week, lessons:[{n, title, focus, goal, grammar, fl, acts:[…]}]}]}]}
   Activity types: match · gap · mcq · tf · transform · order · write · speak · listen */
(function () {
  var B = window.BOOKLET, h = T2.h, esc = T2.esc, L = 'abcdefgh';
  var app = document.getElementById('app');
  var key = [], actNo = 0, writeNo = 0;
  var CRIT = [['Task completion', 'answered all parts; enough ideas'], ['Structure', 'clear order, paragraphs, linkers'], ['Grammar', 'correct tenses and sentences'], ['Vocabulary', 'topic words, variety'], ['Spelling & punctuation', 'capitals, full stops, commas']];
  var WHO = [['Self-assessment', 'Myself'], ['Peer assessment', 'A classmate'], ['Teacher assessment', 'My teacher']];
  function rubric(sample) {
    var who = sample ? sample.who : WHO[writeNo++ % 3];
    var rows = CRIT.map(function (c, i) {
      var m = sample ? '<b>' + sample.marks[i] + '</b>' : '';
      var cm = sample ? esc(sample.comments[i]) : '';
      return '<tr><td><b>' + c[0] + '</b><br><span class="small">' + c[1] + '</span></td><td class="bk-m">' + m + ' / 5</td><td>' + cm + '</td></tr>';
    }).join('');
    var tot = sample ? sample.marks.reduce(function (a, b) { return a + b; }, 0) : '';
    return '<div class="bk-rub"><div class="bk-rub-h">📝 Writing rubric · <b>' + who[0] + '</b></div>' +
      '<table><tr><th>Criterion</th><th>Mark</th><th>Comment</th></tr>' + rows + '<tr><td><b>Total</b></td><td class="bk-m"><b>' + tot + '</b> / 25</td><td></td></tr></table>' +
      '<div class="bk-rub-f">Marked by: ' + WHO.map(function (w) { return (w === who ? '☑' : '☐') + ' ' + w[1]; }).join(' &nbsp; ') +
      ' &nbsp; · Name: ' + (sample ? '<u>&nbsp;' + esc(sample.name) + '&nbsp;</u>' : blank(120)) + ' &nbsp; Date: ' + (sample ? '<u>&nbsp;' + esc(sample.date) + '&nbsp;</u>' : blank(60)) + '</div>' +
      (sample ? '' : '<div class="bk-rub-f small">One thing I did well: ' + blank(170) + ' &nbsp; One thing to improve: ' + blank(170) + '</div>') + '</div>';
  }

  function seedOf(s) { return T2.hashStr(s); }
  function perm(n, seed) { var a = []; for (var i = 0; i < n; i++) a.push(i); var x = seed || 1; for (i = n - 1; i > 0; i--) { x = (Math.imul(x, 1103515245) + 12345) >>> 0; var j = x % (i + 1); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function lines(n) { var s = ''; for (var i = 0; i < n; i++) s += '<div class="bk-line"></div>'; return s; }
  function blank(w) { return '<span class="bk-blank" style="min-width:' + (w || 90) + 'px"></span>'; }

  function act(a, id) {
    actNo++;
    var box = h('section', { class: 'bk-act' });
    var head = '<h4><span class="bk-no">' + actNo + '</span>' + esc(a.title) + '</h4>';
    if (a.intro) head += '<p class="bk-intro">' + a.intro + '</p>';
    box.innerHTML = head;
    var k = { no: actNo, title: a.title, ans: [] };
    var body = '';
    if (a.text) body += '<div class="bk-text">' + a.text.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div>';
    if (a.t === 'listen') {
      box.appendChild(h('div', { class: 'bk-listen noprint' }));
      box.lastChild.appendChild(T2.listenBtn(a.script, '🔊 Listen'));
      box.lastChild.appendChild(h('span', { class: 'small' }, ' Listen as many times as you need. (Printed copy: your teacher will read it aloud.)'));
      k.script = a.script;
    }
    if (a.t === 'match') {
      var p = perm(a.right.length, seedOf(id));
      body += '<div class="bk-match"><ol>' + a.left.map(function (x) { return '<li>' + esc(x) + ' ' + blank(40) + '</li>'; }).join('') + '</ol><ol type="a">' +
        p.map(function (i) { return '<li>' + esc(a.right[i]) + '</li>'; }).join('') + '</ol></div>';
      a.left.forEach(function (_, i) { k.ans.push((i + 1) + ' – ' + L[p.indexOf(i)]); });
    } else if (a.t === 'gap') {
      if (a.box) body += '<div class="bk-box">' + perm(a.box.length, seedOf(id + 'b')).map(function (i) { return '<span>' + esc(a.box[i]) + '</span>'; }).join('') + '</div>';
      body += '<ol>' + a.items.map(function (s) { return '<li>' + esc(s[0]).replace('___', blank(110)) + '</li>'; }).join('') + '</ol>';
      a.items.forEach(function (s, i) { k.ans.push((i + 1) + '. ' + s[1]); });
    } else if (a.t === 'mcq' || a.t === 'listen') {
      body += '<ol>' + a.qs.map(function (q, i) {
        var ord = T2.order(q, i, seedOf(id));
        k.ans.push((i + 1) + '. ' + L[ord.indexOf(q.a)]);
        return '<li><div>' + esc(q.q) + '</div><div class="bk-opts">' + ord.map(function (j, pos) { return '<span>' + L[pos] + ') ' + esc(q.o[j]) + '</span>'; }).join('') + '</div></li>';
      }).join('') + '</ol>';
    } else if (a.t === 'tf') {
      body += '<table class="bk-tf"><tr><th></th><th>Statement</th><th>T</th><th>F</th></tr>' + a.items.map(function (s, i) {
        k.ans.push((i + 1) + '. ' + (s[1] ? 'True' : 'False') + (s[2] ? ' (' + s[2] + ')' : ''));
        return '<tr><td>' + (i + 1) + '</td><td>' + esc(s[0]) + '</td><td class="bk-c">☐</td><td class="bk-c">☐</td></tr>';
      }).join('') + '</table>';
      if (a.correct) body += '<p class="bk-intro">Correct the false statements:</p>' + lines(2);
    } else if (a.t === 'transform') {
      body += '<ol>' + a.items.map(function (s) { return '<li>' + esc(s[0]) + '<br>' + blank(420) + '</li>'; }).join('') + '</ol>';
      a.items.forEach(function (s, i) { k.ans.push((i + 1) + '. ' + s[1]); });
    } else if (a.t === 'order') {
      var po = perm(a.items.length, seedOf(id));
      body += '<ol type="a">' + po.map(function (i) { return '<li>' + esc(a.items[i]) + ' ' + blank(30) + '</li>'; }).join('') + '</ol>';
      k.ans.push('Correct order: ' + a.items.map(function (_, i) { return L[po.indexOf(i)]; }).join(' – '));
    } else if (a.t === 'write') {
      if (a.plan) body += '<table class="bk-plan">' + a.plan.map(function (r) { return '<tr><th>' + esc(r) + '</th><td></td></tr>'; }).join('') + '</table>';
      body += '<p><b>Task:</b> ' + esc(a.task) + '</p>' + (a.bank ? '<p class="bk-intro"><b>Useful language:</b> ' + esc(a.bank) + '</p>' : '') + lines(a.lines || 8);
      if (a.check) body += '<div class="bk-check">' + a.check.map(function (c) { return '<span>☐ ' + esc(c) + '</span>'; }).join('') + '</div>';
      body += rubric();
      if (a.model) k.ans.push('Model answer: ' + a.model);
    } else if (a.t === 'speak') {
      body += '<div class="bk-cards">' + a.cards.map(function (c) { return '<div class="bk-card"><b>' + esc(c[0]) + '</b><br>' + esc(c[1]) + '</div>'; }).join('') + '</div>';
      if (a.bank) body += '<p class="bk-intro"><b>Useful language:</b> ' + esc(a.bank) + '</p>';
      if (a.notes) body += '<p class="bk-intro">Notes:</p>' + lines(a.notes);
    }
    var div = h('div'); div.innerHTML = body; box.appendChild(div);
    if (k.ans.length || k.script) key.push(k);
    return box;
  }

  function build() {
    app.innerHTML = '';
    var tools = h('div', { class: 'bk-tools noprint' },
      '<button class="btn" type="button" id="bkPrint">🖨 Print / Save as PDF</button> <label class="small"><input type="checkbox" id="bkKey" checked> Include the answer key (untick for a student copy)</label> <a class="small" href="' + (B.back || './') + '">← Back to Term 2 practice</a>');
    app.appendChild(tools);
    var cover = h('section', { class: 'bk-cover' },
      '<div class="bk-tag">Term 2 · Support Workbook</div><h2>' + esc(B.grade) + '</h2><p>' + esc(B.sub) + '</p>' +
      '<div class="bk-name">Name: ' + blank(260) + ' Class: ' + blank(80) + '</div>' +
      '<div class="bk-name" style="margin-top:12px">School: ' + blank(380) + '</div>' +
      '<p class="small">' + esc(B.blurb || 'Extra activities for every lesson, in the same order as your lessons. Do them after each lesson, or use them to revise.') + '</p>' +
      '<div class="bk-credit"><b>Developed by Ms Rana Rayes</b>, Cycle 3 English Language Teacher · English Steps to Success<br>' +
      'An independent teacher initiative to support students. This is <b>not an official publication of the Ministry of Education</b>. ' +
      'The activities are original and follow the lesson order, vocabulary and grammar of the Term 2 CCG (2026–2027); they do not replace the official lessons or resources.<br>' +
      'Free to use in class and at home. Please keep the author\'s name and this notice when you print or share it.<br>' +
      '<span class="small">© ' + new Date().getFullYear() + ' Ms Rana Rayes · Version ' + esc(B.version || '1.0') + ' · ranaenglishhub.github.io/English-Steps-to-Success</span></div>');
    app.appendChild(cover);
    var toc = h('section', { class: 'bk-toc' }, '<h3>Contents</h3>');
    var tl = '<p class="small bk-tocnote">📄 Every lesson starts with a <b>Sheet number</b> (top right), and every printed page shows <b>Page X of Y</b> at the bottom. Use them when you photocopy or give homework.</p><table>', sn = 0;
    B.chapters.forEach(function (c) { tl += '<tr><th colspan="4">' + esc(c.title) + '</th></tr>'; c.weeks.forEach(function (w) { w.lessons.forEach(function (l) { sn++; tl += '<tr><td class="bk-sn">Sheet ' + sn + '</td><td>Week ' + w.week + '</td><td>Lessons ' + esc(l.n) + '</td><td>' + esc(l.title) + ' <span class="small">(' + esc(l.focus) + ')</span></td></tr>'; }); }); });
    toc.innerHTML += tl + '</table>';
    app.appendChild(toc);
    var how = h('section', { class: 'bk-how' });
    how.innerHTML = '<h3>How to evaluate writing in this booklet</h3>' +
      '<p>Every writing task ends with the same <b>25-mark rubric</b> (5 criteria × 5 marks). The marker changes from task to task: <b>☑ Myself</b> (self-assessment), <b>☑ A classmate</b> (peer assessment) or <b>☑ My teacher</b> (teacher assessment). The ticked box shows who marks it this time, and the marker writes their name.</p>' +
      '<table class="bk-scale"><tr><th>5</th><td>Excellent: no or very few mistakes</td><th>4</th><td>Very good: a few small mistakes</td><th>3</th><td>Good: some mistakes, meaning is clear</td></tr><tr><th>2</th><td>Fair: many mistakes, meaning sometimes unclear</td><th>1</th><td>Weak: hard to understand</td><th>0</th><td>Not done / off topic</td></tr></table>' +
      '<p class="small"><b>Tips for markers:</b> read the task first · read the whole text once before marking · write one positive comment and one thing to improve · be kind and specific.</p>' +
      '<h4>Sample: peer assessment</h4><div class="bk-text"><p><b>Task:</b> Give your friend advice about healthy eating (4–5 sentences).</p><p><i>Student\'s writing:</i> "You should eat more fruit and vegetables every day. Also you shouldn\'t drink fizzy drinks because they has a lot of sugar. Why don\'t you try water with lemon? Finally, eat breakfast so you have energy at school."</p></div>' +
      rubric({ who: WHO[1], name: 'Mariam (classmate)', date: '12 Jan', marks: [5, 4, 3, 4, 4],
        comments: ['All parts answered with 4 clear pieces of advice.', 'Good order and linkers; add a closing sentence.', '"they has" → "they have".', 'Good topic words: fizzy drinks, energy.', 'Comma needed after "Also".'] });
    app.appendChild(how);
    var sheet = 0;
    B.chapters.forEach(function (c, ci) {
      app.appendChild(h('h2', { class: 'bk-chap' }, esc(c.title)));
      c.weeks.forEach(function (w) {
        w.lessons.forEach(function (l, li) {
          sheet++;
          var sec = h('section', { class: 'bk-lesson' });
          sec.innerHTML = '<div class="bk-sheet">Sheet ' + sheet + '</div><div class="bk-lh"><div><span class="bk-wk">Week ' + w.week + ' · Lessons ' + esc(l.n) + '</span><h3>' + esc(l.title) + '</h3><span class="chip">' + esc(l.focus) + '</span>' +
            (l.grammar ? '<span class="chip">Grammar: ' + esc(l.grammar) + '</span>' : '') + (l.fl ? '<span class="chip">' + esc(l.fl) + '</span>' : '') + '</div>' +
            '<div class="bk-self">I can… ' + esc(l.goal) + '<br>😀 ☐ 🙂 ☐ 😐 ☐</div></div>';
          if (l.vocab) sec.appendChild(h('div', { class: 'bk-words' }, '<b>🔑 Key words:</b> ' + l.vocab.map(function (w) { return '<span>' + esc(w) + '</span>'; }).join('')));
          if (l.tip) sec.appendChild(h('div', { class: 'bk-tip' }, '💡 ' + l.tip));
          l.acts.forEach(function (a, ai) { sec.appendChild(act(a, B.key + c.title + l.n + ai)); });
          sec.appendChild(h('div', { class: 'bk-sheetend' }, 'End of Sheet ' + sheet + ' · ' + esc(l.title)));
          app.appendChild(sec);
        });
      });
    });
    var ks = h('section', { class: 'bk-key', id: 'bkKeySec' }, '<h2>Answer key</h2>');
    key.forEach(function (k) {
      ks.appendChild(h('div', { class: 'bk-k' }, '<b>' + k.no + '. ' + esc(k.title) + '</b>' + (k.script ? '<div class="small"><i>Audio script:</i> ' + esc(k.script) + '</div>' : '') +
        (k.ans.length ? '<div>' + k.ans.map(esc).join(' &nbsp;·&nbsp; ') + '</div>' : '')));
    });
    app.appendChild(ks);
    document.getElementById('bkPrint').onclick = function () { T2.track('activity', 'Booklet printed'); window.print(); };
    var kb = document.getElementById('bkKey');
    function syncKey() { document.body.classList.toggle('bk-nokey', !kb.checked); }
    kb.onchange = syncKey; syncKey();
    T2.track('activity', 'Booklet opened');
  }
  window.HUB_MANUAL_SCORES = true;
  build();
})();
