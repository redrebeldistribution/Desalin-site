// Teaching order for weeks 2–36 (full weeks 2–5 + outline weeks 6–36), used by the repair plan and benchmarks.
const SUBJ = { math: 'math', english: 'english', science: 'science', world: 'world', finance: 'finance', ai: 'studio' };
export function lessonIndex(cur) {
  const lessons = [];
  for (const w of cur.weeks) for (const [k, s] of Object.entries(SUBJ)) if (w[k]?.skills8) lessons.push({ week: w.week, day: 1, subject: s, skills8: w[k].skills8 });
  for (const o of cur.outline) for (const [k, s] of Object.entries(SUBJ)) if (o[k]) lessons.push({ week: o.week, day: 1, subject: s, skills8: o[k] });
  return { lessons: lessons.sort((a, b) => a.week - b.week || a.day - b.day) };
}
// Parse "learn:<lang>:<subject>:<id>" references to desalin.org/learn units.
export function parseRef(ref) { const m = /^learn:(fr|ht|en):(\w+):(\w+)$/.exec(ref || ''); return m ? { lang: m[1], subject: m[2], id: m[3], src: `/learn/data/${m[1]}/${m[2]}.js` } : null; }
