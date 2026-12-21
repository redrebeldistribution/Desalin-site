// Speaking and writing checks for every French and Spanish unit (build plan, Dec 21 2026: "add speaking and writing
// checks to the French and Spanish units (a `write` item per unit; a spoken answer recorded or typed as a transcript,
// scored by Claude)"). Fills tools/academy/languages/tasks.json with one written task and one spoken task per unit,
// taken from the unit's own ✍️ write and 🗣 speak prompts, with a minimum length and a rubric scored by Claude.
// Entries already in tasks.json are never overwritten (edit them by hand to refine one unit).
// Run: node tools/academy/languages/make-tasks.mjs && node tools/academy/languages/merge.mjs
import fs from 'node:fs';
const W = new URL('../../../academy/content/curriculum/weeks.json', import.meta.url), T = new URL('./tasks.json', import.meta.url);
const cur = JSON.parse(fs.readFileSync(W, 'utf8'));
const out = fs.existsSync(T) ? JSON.parse(fs.readFileSync(T, 'utf8')) : {};
out.about = 'One written task and one spoken task per French and Spanish unit (Dec 21 2026). Both are scored by Claude against the rubric, never in the auto check. The spoken task is said aloud (the student may record it for the parent) and typed as a transcript. Merged into weeks.json as writeTask / speakTask by merge.mjs; made by make-tasks.mjs, refine any unit by hand.';
// rubric criteria are fixed names: never rename one (build plan rule)
export const WRITE_RUBRIC = { 'Does what the task asks': 4, 'Grammar of the unit': 4, 'Vocabulary': 4, 'Spelling and accents': 4 };
export const SPEAK_RUBRIC = { 'Does what the task asks': 4, 'Grammar of the unit': 4, 'Vocabulary': 4, 'Full sentences, enough said': 4 };
const DEF = { F0: [20, 15], A1: [30, 25], A2: [50, 40] };
const sentences = (s) => { const m = /(\d+)\s*(phrases|frases)/i.exec(s); return m ? Number(m[1]) * 4 : 0; };
function writeMin(s, track) { const m = /(\d+)\s*(mots|palabras)/i.exec(s); return m ? Number(m[1]) : Math.max(DEF[track][0], sentences(s)); }
function speakMin(s, track) {
  if (/1\s*min(ute|uto)?s?\s*(et\s*)?30|90\s*s/i.test(s)) return 70;
  if (/\b1\s*min/i.test(s)) return 50;
  return Math.max(DEF[track][1], sentences(s));
}
let added = 0;
for (const lg of ['french', 'spanish']) for (const [track, list] of Object.entries(cur.languages[lg])) {
  if (!Array.isArray(list) || !DEF[track]) continue;
  for (const u of list) {
    const slot = ((out[lg] ||= {})[track] ||= {});
    if (slot[u.week]) continue;
    if (!u.write || !u.speak) throw new Error(`${lg} ${track} ${u.week}: the unit needs its write and speak prompts`);
    slot[u.week] = { write: { q: u.write, minWords: writeMin(u.write, track), rubric: WRITE_RUBRIC }, speak: { q: u.speak, minWords: speakMin(u.speak, track), rubric: SPEAK_RUBRIC } };
    added++;
  }
}
fs.writeFileSync(T, JSON.stringify(out, null, 1) + '\n');
console.log(`tasks: ${added} units added`);
