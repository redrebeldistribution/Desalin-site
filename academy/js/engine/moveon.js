// Move on when understood (owner, Dec 22 2026: "student report they get little learning material but instead gets lots
// of quizzes when they feel if they understand a material they should move to the next material not get repeated quiz").
// 8th-grade program, core subjects only (a K–12 map subject keeps its own rule, engine/grades.js):
//  - a lesson is UNDERSTOOD when its latest check is 90%+ (owner, Dec 22 2026: "90% score to move on"); from the next school day the
//    plan teaches the next lesson of the course instead of the same one again;
//  - the same day, the time left goes to the next lesson (full explanation, worked examples, a few questions), not to
//    more questions on the lesson just understood;
//  - "Mastered" in the gradebook keeps its own stricter rule (records.js: 90%+ on 3 days); warm-ups keep reviewing.
export const MOVE_SUBJECTS = ['math', 'english', 'science', 'world'];
export const MOVE_PCT = 90, STAGE_ITEMS = 5, STAGE_TRIES = 2;

const checks = (rec, id, before) => (rec?.mastery?.[id]?.evidence || []).filter((e) => /^check\b/.test(e.source || '') && (!before || e.date < before));
export function understood(rec, id, before) { const c = checks(rec, id, before); return !!c.length && c[c.length - 1].pct >= MOVE_PCT; }
/** Which day of the lesson this is for the student (1 = first), whatever the weekday. */
export const lessonDay = (rec, id, before) => new Set(checks(rec, id, before).map((e) => e.date)).size + 1;

/** The next lessons of the course: started but not understood first, then the coming weeks in order. */
export function nextLessons(rec, cur, lessons, subj, week, before, exclude = [], n = 1) {
  const all = [...(cur?.weeks || []).map((w) => ({ week: w.week, ids: w[subj]?.skills8 || [] })), ...(cur?.outline || []).map((o) => ({ week: o.week, ids: o[subj] || [] }))].sort((a, b) => a.week - b.week);
  const open = (id) => lessons?.skills?.[id] && !exclude.includes(id) && !understood(rec, id, before);
  const started = all.filter((w) => w.week < week).flatMap((w) => w.ids).filter((id) => open(id) && checks(rec, id, before).length);
  const coming = all.filter((w) => w.week >= week).flatMap((w) => w.ids).filter(open);
  const never = all.filter((w) => w.week < week).flatMap((w) => w.ids).filter(open);
  return [...new Set([...started, ...coming, ...never])].slice(0, n);
}

/** Today's lessons for a week's list: null = no change (nothing understood yet, or the whole course is done). */
export function moveOn(rec, cur, lessons, subj, skills, week, before) {
  const done = skills.filter((id) => understood(rec, id, before)); if (!done.length) return null;
  const left = skills.filter((id) => !done.includes(id));
  if (left.length) return { skills: left, from: done, ahead: false };
  const next = nextLessons(rec, cur, lessons, subj, week, before, skills, 1);
  return next.length ? { skills: next, from: done, ahead: true } : null;
}

/** Same day, after a strong check: which next lesson (stage) and which try, from the rounds already done. */
export function stageAt(rounds = []) {
  let stage = 0, tries = 0;
  for (const r of rounds) { if (r.stage !== stage) continue; tries++; if (!r.of || r.right / r.of >= MOVE_PCT / 100 || tries >= STAGE_TRIES) { stage++; tries = 0; } }
  return { stage, tries };
}
/** A few questions spread over the whole lesson; the second try takes other ones. */
export function stageItems(items, tries = 0, n = STAGE_ITEMS) {
  const xs = items.filter((x) => x.type === 'mc' || x.type === 'num'), step = Math.max(1, Math.floor(xs.length / n));
  return xs.slice(tries % step).filter((_, i) => i % step === 0).slice(0, n);
}
/** Question id without the prefixes of warm-ups and rounds, so the same question is recognised everywhere. */
export const baseId = (id) => String(id).replace(/^(?:m\d+-|deep-|nx-|rv-|ah-|w-|sr-)+/, '');
/** Questions never met on an earlier day come first. */
export const freshFirst = (items, seen) => items.filter((x) => !seen.has(baseId(x.id))).concat(items.filter((x) => seen.has(baseId(x.id))));
export function seenBefore(rec, before) {
  const s = new Set();
  for (const d of rec?.days || []) if (d.date < before) for (const r of Object.values(d.results || {})) [...(r.items || []), ...(r.tried || []), ...(r.more?.seen || [])].forEach((id) => s.add(baseId(id)));
  return s;
}
/** Check question k, spread over the whole lesson (moving on needs proof of all of it, not of its first page).
 *  With two lessons interleaved (A, B, A, B…) the step is odd, so both are asked. */
export function spreadIndex(k, len, start = 0, lessons = 1, n = 5) {
  let step = Math.max(1, Math.floor(len / n)); if (lessons > 1 && step % 2 === 0) step--;
  return (start + k * step) % Math.max(1, len);
}
