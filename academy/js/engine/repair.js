// Repair lessons for the math root finder (build plan item 10, priority (e), Dec 11 2026).
// The root finder (engine/roots.js, content/baseline/rootmap.json) names the earlier skills under a 7th-grade gap
// that are also weak ("fixFirst", lowest grade first). Each of those root nodes is repaired with the curated,
// answer-checked K–12 lesson that teaches it (content/lessons/<K–12 skill>.json) — the same lesson a student
// placed in that grade gets, so one lesson serves both. A node whose lesson is not written yet is skipped (never
// an invented lesson); the warm-up then falls back to the usual review.
export const REPAIR_LESSONS = {
  'R.MULT': ['M4.OA1', 'M4.OA2'],   // multi-digit multiplication, then long division
  'R.ORDER': ['M5.OA1'],
  'R.FRAC': ['M4.NF1'],
  'R.FRACOP': ['M5.NF1'],
  'R.FRACMUL': ['M5.NF2'],
  'R.DEC': ['M5.NBT1'],
  'R.INT': ['M6.NS2'],
  'R.INTMUL': ['M7.NS2'],
  'R.RATIO': ['M6.RP1'],
  'R.PCT': ['M6.RP2'],
  'R.EXPR': ['M6.EE2'],
  'R.DIST': ['M6.EE3'],
  'R.EQ1': ['M6.EE4'],
  'R.COORD': ['M6.NS3'],
  'R.AREA': ['M6.G1'],
  'R.VOL': ['M5.MD1'],
  'R.FACT': ['M4.OA3'],
  'R.EXP': ['M6.EE1'],
  'R.STAT': ['M6.SP1'],
  'R.PROB': ['M6.PR1'],
  'R.ANG': ['M4.G1'],
};

// The written repair lessons for a chain of root nodes, in the chain's order (lowest grade first), no repeats.
export function repairLessonList(nodes, lessonIndex) {
  return [...new Set((nodes || []).flatMap((n) => REPAIR_LESSONS[n] || []))].filter((id) => lessonIndex?.skills?.[id]);
}

// One repair session = one lesson. r: { fixFirst: [node…], slot: index of today's session, slots: number of
// sessions }. The sessions walk the chain from the lowest grade up: with 4 sessions and 2 lessons, sessions 1–2
// teach the first lesson and sessions 3–4 the second. Returns { lesson, node, list } or null.
export function pickRepairLesson(r, lessonIndex) {
  const list = repairLessonList(r?.fixFirst, lessonIndex);
  if (!list.length) return null;
  const n = Math.max(1, r.slots || 1), i = Math.min(Math.max(0, r.slot ?? 0), n - 1);
  const lesson = list[Math.min(list.length - 1, Math.floor((i * list.length) / n))];
  const node = (r.fixFirst || []).find((x) => (REPAIR_LESSONS[x] || []).includes(lesson)) || null;
  return { lesson, node, list };
}
