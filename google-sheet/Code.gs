/**
 * English Steps to Success · student usage tracker (Google Apps Script)
 * Prepared for Miss Rana Rayes.
 *
 * Paste this whole file into Extensions → Apps Script of a new Google Sheet,
 * then follow google-sheet/SETUP.md.
 *
 * Privacy: NO names are stored. Students give their emirate, school name and grade.
 * Students in your remedial classes also enter a class PIN (from the "Classes" tab)
 * and a student code you give them (e.g. R12-05). Keep the list of who has which
 * code in your own file, not in this Sheet.
 *
 * The dashboard password is NOT in this file. Set it in
 * Project Settings → Script Properties → TEACHER_KEY.
 */

var STUDENT_SHEET = 'Students';
var ACTIVITY_SHEET = 'Activity';
var CLASSES_SHEET = 'Classes';
var STUDENT_HEADERS = [
  'Device ID', 'Emirate', 'School', 'Grade & stream', 'Class (from PIN)', 'Student code',
  'First seen', 'Last seen', 'Days active', 'Last page',
  'Diagnostic done', 'Diagnostic score', 'Diagnostic level', 'Final done', 'Final score',
  'Programme weeks', 'Library units', 'Library by level', 'Term 2 units', 'Term 2 detail (JSON)', 'Extra (JSON)',
  'Mock papers done', 'Mock exams (JSON)',
  'Role', 'T2 diagnostic (JSON)'
];
var ACTIVITY_HEADERS = ['Date', 'Device ID', 'Emirate', 'School', 'Grade & stream', 'Class (from PIN)', 'Page'];

/* ---------- one-time setup: choose "setup" and press Run ---------- */
function setup() {
  sheet_(STUDENT_SHEET, STUDENT_HEADERS);
  sheet_(ACTIVITY_SHEET, ACTIVITY_HEADERS);
  var c = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CLASSES_SHEET);
  if (!c) {
    c = sheet_(CLASSES_SHEET, ['Class PIN', 'Class name', 'Active (yes/no)']);
    c.appendRow(['4821', 'Remedial · Grade 9 General', 'yes']);
    c.appendRow(['7350', 'Remedial · Grade 12 General', 'yes']);
  }
}

function sheet_(name, headers) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(name) || ss.insertSheet(name);
  if (sh.getLastRow() === 0) {
    sh.appendRow(headers);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, headers.length).setFontWeight('bold');
  }
  return sh;
}

function clean_(v, max) {
  return String(v == null ? '' : v).replace(/[\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max || 80);
}
function num_(v) { var n = Number(v); return v !== '' && v != null && isFinite(n) ? n : ''; }
// Stop anything typed by a student from being read as a spreadsheet formula.
function safe_(s) { return /^[=+\-@]/.test(s) ? "'" + s : s; }

function classes_() {
  var hit = CacheService.getScriptCache().get('classes');
  if (hit) return JSON.parse(hit);
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CLASSES_SHEET), out = {};
  if (sh && sh.getLastRow() > 1) {
    sh.getRange(2, 1, sh.getLastRow() - 1, 3).getValues().forEach(function (r) {
      var pin = String(r[0]).trim().toUpperCase();
      if (pin && !/^no/i.test(String(r[2]).trim())) out[pin] = String(r[1]).trim() || pin;
    });
  }
  CacheService.getScriptCache().put('classes', JSON.stringify(out), 120);
  return out;
}

function keyOk_(k) {
  var key = PropertiesService.getScriptProperties().getProperty('TEACHER_KEY');
  return !!key && String(k || '') === key;
}

// Term 2 diagnostic: keep only score fields (never the student's writing or the feedback text).
function diag_(d) {
  var out = {};
  ['pre', 'post'].forEach(function (k) {
    var x = d && d[k];
    if (!x || typeof x !== 'object' || x.preview) return;   // teacher/visitor previews are not counted
    var pair = function (v) { return Array.isArray(v) && isFinite(v[0]) && isFinite(v[1]) ? [Number(v[0]), Number(v[1])] : null; };
    var sk = {}, wm = {};
    ['vocab', 'grammar', 'reading', 'writing'].forEach(function (n) { var v = pair(x.skills && x.skills[n]); if (v) sk[n] = v; });
    ['length', 'topic', 'punct', 'link'].forEach(function (n) { var m = x.writingMarks && x.writingMarks[n]; if (m !== '' && m != null && isFinite(m)) wm[n] = Math.max(0, Math.min(2, Number(m))); });
    out[k] = { cls: clean_(x.cls, 4), band: clean_(x.band, 6), score: num_(x.score), total: num_(x.total), pct: num_(x.pct),
      core: pair(x.core), skills: sk, level: clean_(x.level, 12), mins: num_(x.mins), when: clean_(x.when, 30), timeUp: !!x.timeUp,
      writingAuto: !!x.writingAuto, writingMarks: wm };
  });
  return out;
}

/* ---------- GET: check a class PIN (the join box uses this) ---------- */
function doGet(e) {
  var p = (e && e.parameter) || {};
  if (p.action === 'checkpin') {
    var c = classes_(), pin = clean_(p.pin, 20).toUpperCase();
    return json_(c[pin] ? { ok: true, className: c[pin] } : { ok: false });
  }
  if (p.action === 'count') return json_(publicCount_());
  return json_({ ok: true, service: 'English Steps tracker' });
}

/* ---------- Public counter for the main page: totals only, never any names, schools or codes ---------- */
function publicCount_() {
  var cache = CacheService.getScriptCache(), hit = cache.get('publicCount');
  if (hit) return JSON.parse(hit);
  var st = sheet_(STUDENT_SHEET, STUDENT_HEADERS), act = sheet_(ACTIVITY_SHEET, ACTIVITY_HEADERS);
  var people = 0, learners = 0, schools = {}, roleCol = STUDENT_HEADERS.indexOf('Role'), schoolCol = STUDENT_HEADERS.indexOf('School');
  if (st.getLastRow() > 1) {
    st.getRange(2, 1, st.getLastRow() - 1, STUDENT_HEADERS.length).getValues().forEach(function (r) {
      people++;
      if (String(r[roleCol]) !== 'visitor') learners++;
      var sc = String(r[schoolCol]).toLowerCase().replace(/[^a-z0-9\u0600-\u06ff]+/g, ' ').trim();
      if (sc) schools[sc] = 1;
    });
  }
  var out = { ok: true, people: people, learners: learners, schools: Object.keys(schools).length, visits: Math.max(0, act.getLastRow() - 1) };
  cache.put('publicCount', JSON.stringify(out), 600);   // refreshes every 10 minutes
  return out;
}

/* ---------- POST: save a student's progress, or send data to the dashboard ---------- */
function doPost(e) {
  var body = {};
  try { body = JSON.parse((e && e.postData && e.postData.contents) || '{}'); } catch (err) { return json_({ ok: false }); }

  if (body.action === 'data') {
    if (!keyOk_(body.key)) return json_({ ok: false, error: 'wrong key' });
    var read = function (name, headers) {
      var sh = sheet_(name, headers);
      if (sh.getLastRow() < 2) return [];
      return sh.getRange(2, 1, sh.getLastRow() - 1, headers.length).getValues().map(function (r) {
        return r.map(function (v) { return v instanceof Date ? v.toISOString() : v; });
      });
    };
    return json_({ ok: true, students: read(STUDENT_SHEET, STUDENT_HEADERS), activity: read(ACTIVITY_SHEET, ACTIVITY_HEADERS) });
  }

  var lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return json_({ ok: false, error: 'busy' });
  try {
    var id = clean_(body.id, 40);
    if (!/^[a-z0-9-]{8,40}$/i.test(id)) return json_({ ok: false, error: 'bad id' });
    var p = body.profile || {}, s = body.summary || {};
    var tz = Session.getScriptTimeZone();
    var today = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd');
    var page = clean_(body.page, 80);
    var pin = clean_(p.pin, 20).toUpperCase();
    var cls = pin ? classes_()[pin] : '';
    var code = cls ? clean_(p.code, 12).toUpperCase() : '';   // student codes only for your PIN classes
    if (!/^(?=.*\d)[A-Z0-9-]{2,12}$/.test(code)) code = '';

    var sh = sheet_(STUDENT_SHEET, STUDENT_HEADERS);
    var ids = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues().map(function (r) { return r[0]; }) : [];
    var idx = ids.indexOf(id);
    var old = idx >= 0 ? sh.getRange(idx + 2, 1, 1, STUDENT_HEADERS.length).getValues()[0] : null;
    var lastDay = old && old[7] ? Utilities.formatDate(new Date(old[7]), tz, 'yyyy-MM-dd') : '';
    var days = (old ? Number(old[8]) || 0 : 0) + (lastDay === today ? 0 : 1);

    var row = [
      id,
      safe_(clean_(p.emirate, 30)),
      safe_(clean_(p.school, 80)),
      safe_(clean_(p.group, 40)),
      safe_(cls || ''),
      code,
      old ? old[6] : new Date(),
      new Date(),
      days,
      page,
      s.diagnosticDone ? 'Yes' : 'No',
      num_(s.diagnosticScore),
      safe_(clean_(s.diagnosticLevel, 10)),
      s.finalDone ? 'Yes' : 'No',
      num_(s.finalScore),
      num_(s.weeks),
      num_(s.libraryUnits),
      clean_(JSON.stringify(s.libraryByLevel || {}), 1000),
      num_(s.term2Units),
      clean_(JSON.stringify(s.term2 || {}), 4000),
      clean_(JSON.stringify(s.extra || {}), 2000),
      num_(s.mockPapers),
      clean_(JSON.stringify(s.mocks || {}), 3000),
      s.role === 'visitor' ? 'visitor' : 'student',
      clean_(JSON.stringify(diag_(s.t2diag)), 3000)
    ];
    if (idx >= 0) sh.getRange(idx + 2, 1, 1, row.length).setValues([row]);
    else sh.appendRow(row);

    if (body.visit) sheet_(ACTIVITY_SHEET, ACTIVITY_HEADERS).appendRow([today, id, row[1], row[2], row[3], row[4], page]);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
