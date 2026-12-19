/**
 * English Steps to Success · student usage tracker (Google Apps Script)
 *
 * Paste this whole file into Extensions → Apps Script of a new Google Sheet,
 * then follow google-sheet/SETUP.md. It does two things:
 *   doPost  – receives progress snapshots from the website (one row per student)
 *   doGet   – returns the data to teacher-dashboard.html when the teacher key is correct
 *
 * The teacher key is NOT stored in this file. Set it in
 * Project Settings → Script Properties → TEACHER_KEY.
 */

const STUDENT_SHEET = 'Students';
const ACTIVITY_SHEET = 'Activity';
const STUDENT_HEADERS = [
  'Student ID', 'Name', 'Class', 'Teacher', 'School', 'First seen', 'Last seen',
  'Days active', 'Last page', 'Diagnostic done', 'Diagnostic score', 'Diagnostic level',
  'Final done', 'Final score', 'Programme weeks', 'Library units', 'Library by level', 'Extra (JSON)',
  'Class group', 'Term 2 units', 'Term 2 detail (JSON)'
];
const ACTIVITY_HEADERS = ['Date', 'Student ID', 'Class', 'Teacher', 'Page', 'Class group'];

function setup() {
  sheet_(STUDENT_SHEET, STUDENT_HEADERS);
  sheet_(ACTIVITY_SHEET, ACTIVITY_HEADERS);
}

function sheet_(name, headers) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) sh = ss.insertSheet(name);
  if (sh.getLastRow() === 0) {
    sh.appendRow(headers);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, headers.length).setFontWeight('bold');
  }
  return sh;
}

function clean_(v, max) {
  return String(v == null ? '' : v).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max || 80);
}
function num_(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n : '';
}
function noFormula_(s) {
  // Stop anything a student types from being read as a spreadsheet formula.
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return json_({ ok: false, error: 'busy' });
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const id = clean_(body.id, 40);
    if (!/^[a-z0-9-]{8,40}$/i.test(id)) return json_({ ok: false, error: 'bad id' });
    const p = body.profile || {};
    const s = body.summary || {};
    const today = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd');
    const page = clean_(body.page, 60);

    const sh = sheet_(STUDENT_SHEET, STUDENT_HEADERS);
    const ids = sh.getLastRow() > 1 ? sh.getRange(2, 1, sh.getLastRow() - 1, 1).getValues().map(r => r[0]) : [];
    const idx = ids.indexOf(id);
    const old = idx >= 0 ? sh.getRange(idx + 2, 1, 1, STUDENT_HEADERS.length).getValues()[0] : null;
    const lastSeenDay = old && old[6] ? Utilities.formatDate(new Date(old[6]), Session.getScriptTimeZone(), 'yyyy-MM-dd') : '';
    const days = (old ? Number(old[7]) || 0 : 0) + (lastSeenDay === today ? 0 : 1);

    const row = [
      id,
      noFormula_(clean_(p.name, 60)),
      noFormula_(clean_(p.classCode, 30).toUpperCase()),
      noFormula_(clean_(p.teacher, 60)),
      noFormula_(clean_(p.school, 80)),
      old ? old[5] : new Date(),
      new Date(),
      days,
      page,
      s.diagnosticDone ? 'Yes' : 'No',
      num_(s.diagnosticScore),
      noFormula_(clean_(s.diagnosticLevel, 10)),
      s.finalDone ? 'Yes' : 'No',
      num_(s.finalScore),
      num_(s.weeks),
      num_(s.libraryUnits),
      clean_(JSON.stringify(s.libraryByLevel || {}), 1000),
      clean_(JSON.stringify(s.extra || {}), 2000),
      noFormula_(clean_(p.group, 40)),
      num_(s.term2Units),
      clean_(JSON.stringify(s.term2 || {}), 4000)
    ];
    if (idx >= 0) sh.getRange(idx + 2, 1, 1, row.length).setValues([row]);
    else sh.appendRow(row);

    if (body.visit) {
      sheet_(ACTIVITY_SHEET, ACTIVITY_HEADERS).appendRow([today, id, row[2], row[3], page, row[18]]);
    }
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function doGet(e) {
  const key = PropertiesService.getScriptProperties().getProperty('TEACHER_KEY');
  const given = (e && e.parameter && e.parameter.key) || '';
  if (!key || given !== key) return json_({ ok: false, error: 'wrong key' });
  const read = (name, headers) => {
    const sh = sheet_(name, headers);
    if (sh.getLastRow() < 2) return [];
    return sh.getRange(2, 1, sh.getLastRow() - 1, headers.length).getValues().map(r => r.map(v =>
      v instanceof Date ? v.toISOString() : v));
  };
  return json_({ ok: true, students: read(STUDENT_SHEET, STUDENT_HEADERS), activity: read(ACTIVITY_SHEET, ACTIVITY_HEADERS) });
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
