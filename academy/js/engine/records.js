// Module 7 — gradebook, mastery, benchmarks, attendance/hours, revenue ledger, report cards and transcript.
// Honest records: every number must point to a real source entry. Missing data stays blank and is flagged.
// ids stay unique when two devices add entries offline and are merged later
export const uid = (p) => `${p}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
export const CATEGORIES = ['test', 'project', 'daily', 'participation'];
export const LEVELS = ['not started', 'learning', 'proficient', 'mastered'];

const SOURCE_KINDS = new Set(['baseline', 'check', 'quiz', 'test', 'task', 'project', 'parent-rubric', 'feedback']);
export function addGrade(rec, g) {
  if (!g.source || !SOURCE_KINDS.has(g.source.kind) || !g.source.ref) throw new Error('grade rejected: needs a real source (kind + ref)');
  if (!CATEGORIES.includes(g.category)) throw new Error('grade rejected: unknown category');
  if (!(typeof g.score === 'number' && typeof g.max === 'number' && g.max > 0 && g.score >= 0 && g.score <= g.max)) throw new Error('grade rejected: score must be a real number between 0 and max');
  if (!sourceExists(rec, g.source)) throw new Error('grade rejected: source entry not found in the record');
  const entry = { id: uid('g'), date: g.date, subject: g.subject, category: g.category, title: g.title, score: g.score, max: g.max, source: g.source };
  rec.grades.push(entry); return entry;
}
export function sourceExists(rec, src) {
  if (src.kind === 'check' || src.kind === 'quiz') return rec.days.some((d) => d.date === src.ref.date && d.results?.[src.ref.subject]?.items?.length);
  if (src.kind === 'baseline') return !!rec.baseline?.report;
  if (src.kind === 'feedback') return rec.days.some((d) => d.date === src.ref && d.feedback);
  if (src.kind === 'parent-rubric' || src.kind === 'task' || src.kind === 'project') return !!(rec.work || []).find((w) => w.id === src.ref && w.scoredBy);
  if (src.kind === 'test') return !!(rec.tests || []).find((t) => t.id === src.ref);
  return false;
}

export function letter(p) { return p === null ? '' : p >= 90 ? 'A' : p >= 80 ? 'B' : p >= 70 ? 'C' : p >= 60 ? 'D' : 'F'; }

// Weighted subject grade over the categories that HAVE entries (weights renormalised). No entries → blank.
export function subjectGrade(rec, subject) {
  const W = rec.parent.weights, cats = {};
  for (const g of rec.grades.filter((x) => x.subject === subject)) { const c = (cats[g.category] ||= { s: 0, m: 0, n: 0 }); c.s += g.score; c.m += g.max; c.n++; }
  const present = Object.keys(cats);
  if (!present.length) return { pct: null, letter: '', flag: 'no graded work yet', categories: {} };
  const wsum = present.reduce((a, c) => a + W[c], 0);
  const pct = present.reduce((a, c) => a + (cats[c].s / cats[c].m) * 100 * (W[c] / wsum), 0);
  const missing = CATEGORIES.filter((c) => !cats[c] && W[c] > 0);
  return { pct: Math.round(pct * 10) / 10, letter: letter(pct), categories: Object.fromEntries(present.map((c) => [c, { pct: Math.round((cats[c].s / cats[c].m) * 1000) / 10, n: cats[c].n }])), flag: missing.length ? `no ${missing.join('/')} entries yet: weights renormalised` : null };
}

// Mastery per skill from dated evidence. Mastered = 90% or more on 3 separate days, across at least 6 different
// questions (the same few questions answered again do not count twice). Evidence recorded before question ids were
// kept counts as 2 questions per entry.
// The bar was 80% until the owner raised it to 90% on Dec 8 2026 "for future work": a check dated before
// MASTERY_RULE_DATE still counts at 80%, so a skill already mastered under the old rule stays mastered; every check
// from that date on needs 90%. A day at that bar is 'proficient' until the 3 days and 6 questions are there.
export const MASTERY_DAYS = 3, MASTERY_ITEMS = 6, MASTERY_PCT = 90, OLD_MASTERY_PCT = 80, MASTERY_RULE_DATE = '2026-12-08';
export const masteryBar = (date) => (String(date) < MASTERY_RULE_DATE ? OLD_MASTERY_PCT : MASTERY_PCT);
export function addEvidence(rec, skill, date, pct, source, items = []) {
  if (typeof pct !== 'number') return;
  const m = (rec.mastery[skill] ||= { level: 'not started', evidence: [] });
  m.evidence.push({ date, pct, source, items: [...new Set(items)] }); m.level = masteryLevel(m.evidence);
}
// K–12 lessons (owner, Dec 8 2026): a lesson stays until its skill is MASTERED at 90% or more — every check, old or
// new, must be 90%+ (engine/grades.js passes this as a fixed bar).
export const K12_MASTERY_PCT = 90;
export function masteryLevel(ev, pct = null) {
  if (!ev.length) return 'not started';
  const bar = (e) => (pct == null ? masteryBar(e.date) : pct);
  const good = ev.filter((e) => e.pct >= bar(e));
  const days = new Set(good.map((e) => e.date)).size;
  const items = new Set(good.flatMap((e) => e.items || [])).size + 2 * good.filter((e) => !e.items?.length).length;
  if (days >= MASTERY_DAYS && items >= MASTERY_ITEMS) return 'mastered';
  const last = ev[ev.length - 1];
  return last.pct >= bar(last) ? 'proficient' : 'learning';
}

// Benchmarks: share of each program's skills at proficient+ vs the share expected by this point of the year.
export function benchmarks(rec, skillmap, weekOfYear, weeksInYear = 36) {
  const expected = Math.min(1, Math.max(0, (weekOfYear - 1) / weeksInYear));
  return skillmap.benchmarks.map((b) => {
    if (b.cefr) {
      const conf = rec.settings?.languages?.[b.cefr]?.confirmed || null;
      return { id: b.id, name: b.name, status: conf ? 'level' : null, level: conf, plan: conf ? `Target: one CEFR level up this year (from ${conf}).` : 'Blank: take the day-4 language test to confirm a level.' };
    }
    const lv = b.skills.map((s) => rec.mastery[s]?.level || 'not started');
    const withEvidence = lv.filter((l) => l !== 'not started').length;
    if (!withEvidence) return { id: b.id, name: b.name, status: null, plan: 'Blank: no 8th-grade evidence yet for this program\'s skills.', expectedPct: Math.round(expected * 100) };
    const done = lv.filter((l) => l === 'proficient' || l === 'mastered').length / b.skills.length;
    const status = done >= expected + 0.15 ? 'ahead' : done >= expected - 0.05 ? 'at level' : 'behind';
    const gaps = b.skills.filter((s, i) => !['proficient', 'mastered'].includes(lv[i]));
    return { id: b.id, name: b.name, status, donePct: Math.round(done * 100), expectedPct: Math.round(expected * 100), gaps,
      plan: status === 'behind' ? `Prioritise ${gaps.slice(0, 3).join(', ')} in the next 3 weeks (extra practice slot + stretch).` : status === 'ahead' ? 'Keep stretch challenges; consider the next program stage for strongest skills.' : 'On track: keep the current plan.' };
  });
}

// Hours come only from timed, completed blocks (startedAt/endedAt) or parent-attested offline work.
export function logTime(rec, entry) {
  if (!entry.subject || !entry.date) throw new Error('time rejected: subject and date required');
  let minutes;
  if (entry.startedAt && entry.endedAt) minutes = Math.round((new Date(entry.endedAt) - new Date(entry.startedAt)) / 60000);
  else if (entry.attestedBy === 'parent' && entry.minutes > 0 && entry.description) minutes = entry.minutes;
  else throw new Error('time rejected: needs a measured start/end or a parent-attested entry with a description');
  if (!(minutes > 0 && minutes <= 480)) throw new Error('time rejected: implausible duration');
  (rec.time ||= []).push({ date: entry.date, subject: entry.subject, minutes, source: entry.startedAt ? 'timer' : 'parent-attested', description: entry.description || null });
  if (!rec.attendance.find((a) => a.date === entry.date)) rec.attendance.push({ date: entry.date, present: true, source: 'completed work logged' });
  return minutes;
}
export function hoursBySubject(rec) {
  const out = {}; for (const t of rec.time || []) out[t.subject] = (out[t.subject] || 0) + t.minutes;
  return Object.fromEntries(Object.entries(out).map(([k, m]) => [k, Math.round((m / 60) * 10) / 10]));
}

// Revenue ledger: only real, documented amounts, approved by the parent account holder.
export function addLedger(rec, e, parentSession) {
  if (!parentSession || parentSession.role !== 'parent') throw new Error('ledger: only the parent (account holder) can add entries');
  if (!['income', 'cost'].includes(e.type)) throw new Error('ledger: type must be income or cost');
  if (!(typeof e.amount === 'number' && e.amount > 0)) throw new Error('ledger: amount must be a real positive number');
  if (!e.currency || !e.document) throw new Error('ledger: currency and a source document (payout statement, invoice or receipt number) are required');
  const entry = { id: uid('L'), date: e.date, type: e.type, amount: Math.round(e.amount * 100) / 100, currency: e.currency, desc: e.desc || '', document: e.document, approvedBy: 'parent', at: new Date().toISOString() };
  rec.ledger.push(entry); return entry;
}
export function ledgerTotals(rec) {
  const t = {};
  for (const e of rec.ledger) { const c = (t[e.currency] ||= { income: 0, cost: 0 }); c[e.type] += e.amount; }
  for (const c of Object.values(t)) c.profit = Math.round((c.income - c.cost) * 100) / 100;
  return t;
}

// Exports
export function csv(rows) { return rows.map((r) => r.map((v) => (v === null || v === undefined ? '' : /[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : v)).join(',')).join('\n'); }
export function attendanceCSV(rec) { return csv([['date', 'present', 'source', 'minutes logged'], ...rec.attendance.map((a) => [a.date, a.present ? 'yes' : 'no', a.source, (rec.time || []).filter((t) => t.date === a.date).reduce((x, t) => x + t.minutes, 0)])]); }
export function ledgerCSV(rec) { return csv([['id', 'date', 'type', 'amount', 'currency', 'description', 'document', 'approved by'], ...rec.ledger.map((e) => [e.id, e.date, e.type, e.amount, e.currency, e.desc, e.document, e.approvedBy])]); }
export function gradesCSV(rec) { return csv([['id', 'date', 'subject', 'category', 'title', 'score', 'max', '%', 'source'], ...rec.grades.map((g) => [g.id, g.date, g.subject, g.category, g.title, g.score, g.max, Math.round((g.score / g.max) * 1000) / 10, `${g.source.kind}:${typeof g.source.ref === 'object' ? JSON.stringify(g.source.ref) : g.source.ref}`])]); }
