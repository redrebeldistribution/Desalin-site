// Verb trainer and French foundations (owner, Dec 11 2026: "You should teach students the basics for language, for
// example verbs and grammar for French and Spanish for Jake, his French is below beginner level, you should pay
// attention and focus more").
//  - French foundations (track F0): mastery-paced units (content/curriculum/weeks.json languages.french.F0, 'week' =
//    unit number). A unit stays until its check is mastered (90%+ on 3 days, 6+ questions); then the next one.
//  - Verb trainer: every language block starts with typed conjugation questions (recall, not recognition) from the
//    verbs the student's level has unlocked; forms he got wrong come back first, then forms not seen for longest
//    (spaced retrieval).
import { masteryLevel, K12_MASTERY_PCT } from './records.js';

export const F0_TOTAL = 10;                            // planned foundations units (sounds … possessives)
export const f0Key = (n) => 'FR0.' + n;
const mastered = (rec, n) => { const ev = rec?.mastery?.[f0Key(n)]?.evidence || []; return ev.length > 0 && masteryLevel(ev, K12_MASTERY_PCT) === 'mastered'; };

// Today's foundations unit: the first written unit not yet mastered. When every written unit is mastered but the
// foundations are not finished (units still being written), the weakest written unit is reviewed — never a jump
// ahead to A1. Returns { unit, review } or { done: true } when all F0_TOTAL units are mastered.
export function f0Unit(rec, units) {
  const list = (units || []).slice().sort((a, b) => a.week - b.week);
  const open = list.find((u) => !mastered(rec, u.week));
  if (open) return { unit: open.week };
  if (list.length >= F0_TOTAL) return { done: true };
  const last = (u) => { const ev = rec?.mastery?.[f0Key(u.week)]?.evidence || []; return ev.length ? ev[ev.length - 1].pct : 0; };
  const weak = list.slice().sort((a, b) => last(a) - last(b) || a.week - b.week)[0];
  return weak ? { unit: weak.week, review: true } : { unit: 1 };
}
// Date the foundations were completed (last day the last unit was checked), or null.
export function f0DoneDate(rec) {
  const ev = rec?.mastery?.[f0Key(F0_TOTAL)]?.evidence || [];
  return ev.length && mastered(rec, F0_TOTAL) ? ev[ev.length - 1].date : null;
}
// Recent French checks under 70% on average (last 3 school days with a check) → the student is struggling.
export function struggling(rec, subj = 'french') {
  const checks = (rec?.days || []).filter((d) => d.results?.[subj]?.check != null).slice(-3).map((d) => d.results[subj].check);
  return checks.length >= 3 && checks.reduce((a, b) => a + b, 0) / checks.length < 70;
}

// ---- verb trainer ----
const RANK = { F0: 0, A1: 1, A2: 2, B1: 3 };
export function unlockedVerbs(V, lang, level) {
  const L = V?.[lang]; if (!L) return [];
  return L.verbs.filter((v) => {
    const u = v.unlock;
    if (u.startsWith('F0.')) return level.track !== 'F0' || +u.slice(3) <= (level.unit || 0);
    return (RANK[level.track] ?? 1) >= RANK[u];
  });
}
const strip = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
const norm = (s) => String(s ?? '').trim().toLowerCase().replace(/[’`]/g, "'").replace(/\s+/g, ' ');
// 'right' (exact), 'accent' (right letters, an accent missing or wrong — counted right, correct spelling shown), 'wrong'
export function checkForm(typed, expected) {
  const a = norm(typed), b = norm(expected);
  if (!a) return 'blank';
  if (a === b) return 'right';
  return strip(a) === strip(b) ? 'accent' : 'wrong';
}
// n items for today: forms missed before first, then never seen, then seen longest ago; stable order per day.
export function drillItems(V, lang, level, stats = {}, dayKey = '', n = 8) {
  const L = V?.[lang]; if (!L) return [];
  const all = [];
  for (const v of unlockedVerbs(V, lang, level)) v.forms.forEach((f, i) => all.push({ id: `vb:${lang}:${v.inf}:${v.tense}:${i}`, pronoun: L.pronouns[i], inf: v.verb || v.inf, tense: v.tense, en: v.en, answer: f }));
  let h = 0; for (const c of dayKey) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const rnd = (id) => { let x = h; for (const c of id) x = Math.imul(x ^ c.charCodeAt(0), 16777619) >>> 0; return x; };
  const score = (it) => { const s = stats[it.id]; if (!s) return 1; if (s.w > s.r || s.lastWrong) return 0; return 2; };
  const last = (it) => stats[it.id]?.last || '';
  all.sort((a, b) => score(a) - score(b) || (last(a) < last(b) ? -1 : last(a) > last(b) ? 1 : 0) || rnd(a.id) - rnd(b.id));
  // at most 2 forms of the same verb and tense, so a drill covers several verbs
  const nVerbs = new Set(all.map((it) => it.inf + it.tense)).size, cap = Math.max(2, Math.ceil(n / Math.max(1, nVerbs)));
  const out = [], per = {};
  for (const it of all) { const k = it.inf + it.tense; if ((per[k] || 0) >= cap) continue; per[k] = (per[k] || 0) + 1; out.push(it); if (out.length >= n) break; }
  return out;
}
export function recordForm(stats, id, result, date) {
  const s = (stats[id] ||= { r: 0, w: 0, last: '' });
  if (result === 'right' || result === 'accent') { s.r++; s.lastWrong = false; } else if (result === 'wrong') { s.w++; s.lastWrong = true; }
  s.last = date; return s;
}
