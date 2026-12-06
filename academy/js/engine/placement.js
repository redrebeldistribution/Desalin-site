// Adaptive placement, any grade K–12 (K = 0). 4 questions per grade. Start one grade below the lower of
// "grade the child entered" and "grade expected for the age"; 3+ right = solid → go up; 2 or fewer → go down.
// English reading for a student whose primary language is not English (English as a second language) starts one
// grade lower still, so the first set is not discouraging; it moves up quickly when the student is solid.
// Stop at the highest grade that is solid with the next grade up not solid. The plan starts one grade above it.
import { englishIsSecond } from './language.js';
export const PL_SUBJECTS = ['math', 'reading', 'esreading', 'science', 'world'];   // who gets which: engine/language.js placementSubjects
export const PL_LABEL = { math: 'Math', reading: 'Reading/English', esreading: 'Spanish reading (Lengua)', science: 'Science', world: 'World studies' };
export const PASS = 3, MAX_STEPS = 8;
const clamp = (g) => Math.max(0, Math.min(12, g));
export const gradeLabel = (g) => (g < 0 ? 'pre-K' : g === 0 ? 'K' : String(g));

export function parseGrade(v) { if (v == null || v === '') return null; if (/^k/i.test(String(v))) return 0; const n = parseInt(v, 10); return Number.isFinite(n) ? clamp(n) : null; }
export function ageGrade(ageRange) { const n = parseInt(String(ageRange || ''), 10); return Number.isFinite(n) ? clamp(n - 5) : null; }   // 5 → K, 13 → 8

export function startLevel(settings, subject) {
  const g = parseGrade(settings?.grade), a = ageGrade(settings?.ageRange);
  const base = g == null ? a : a == null ? g : Math.min(g, a);
  const esl = subject === 'reading' && englishIsSecond(settings || {}) ? 1 : 0;
  return clamp((base ?? 6) - 1 - esl);
}

// state = { start, levels: {g: rightOutOf4}, steps: n }. Returns { next } or { done: true, solid }.
export function step(state) {
  const lv = state.levels || {}, tried = Object.keys(lv).map(Number);
  if (!tried.length) return { next: state.start };
  const last = state.order?.[state.order.length - 1] ?? tried[tried.length - 1];
  const pass = (g) => lv[g] != null && lv[g] >= PASS, fail = (g) => lv[g] != null && lv[g] < PASS;
  if ((state.order?.length || tried.length) >= MAX_STEPS) return { done: true, solid: Math.max(-1, ...tried.filter(pass)) };
  if (pass(last)) {
    if (last === 12 || fail(last + 1)) return { done: true, solid: last };
    return { next: last + 1 };
  }
  if (last === 0) return { done: true, solid: -1 };
  if (pass(last - 1)) return { done: true, solid: last - 1 };
  return { next: last - 1 };
}

// Flags for the parent when the measured level is far from the entered grade or the age.
export function placementFlags(subject, solid, settings) {
  const out = [], g = parseGrade(settings?.grade), a = ageGrade(settings?.ageRange), start = solid + 1;
  if (g != null && Math.abs(start - g) >= 2) out.push(`${subject}: placement says start at grade ${gradeLabel(start)}, but the grade entered at setup was ${gradeLabel(g)}. The plan uses the placement.`);
  if (a != null && Math.abs(start - a) >= 3) out.push(`${subject}: start grade ${gradeLabel(start)} is ${start > a ? 'well above' : 'well below'} what is usual for this age (grade ${gradeLabel(a)}). Worth a talk and a spoken check.`);
  return out;
}

// The student's language version of a placement set (owner, Dec 6 2026: a Spanish speaker reads the questions in
// Spanish). Same ids, same answer hashes, same option order: only the text changes. Items without that language
// stay as they are.
// English-reading items are never translated (they measure English): a Spanish student sees the English question
// and options with a short Spanish line (it.help) that only says what to do.
export function localItems(items, lang) {
  if (lang !== 'es') return items;
  return (items || []).map((it) => (it.es ? { ...it, q: it.es.q, o: it.es.o || it.o, lang: 'es' } : it.help?.es ? { ...it, help: it.help.es, lang: 'en' } : it));
}
