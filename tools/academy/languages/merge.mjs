// Merges tools/academy/languages/lang-units.json into academy/content/curriculum/weeks.json (languages section).
// Adds teach/table/examples/days/practice/stretch (and listenText/write where missing) to each existing unit;
// creates units that do not exist yet (e.g. Spanish A2). Existing checks are kept. Run: node tools/academy/languages/merge.mjs
import fs from 'node:fs';
const W = new URL('../../../academy/content/curriculum/weeks.json', import.meta.url), U = new URL('./lang-units.json', import.meta.url);
const cur = JSON.parse(fs.readFileSync(W, 'utf8')), add = JSON.parse(fs.readFileSync(U, 'utf8'));
// French foundations (track F0, owner Dec 11 2026) live in their own file; 'week' = unit number
const F0 = new URL('./f0-units.json', import.meta.url);
if (fs.existsSync(F0)) Object.assign(add.french, JSON.parse(fs.readFileSync(F0, 'utf8')).french);
const need = ['teach', 'table', 'examples', 'days', 'practice', 'stretch'];
let n = 0;
for (const lg of ['french', 'spanish']) for (const [track, weeks] of Object.entries(add[lg])) {
  const list = (cur.languages[lg][track] ||= []);
  for (const [wk, unit] of Object.entries(weeks)) {
    for (const k of need) if (unit[k] == null) throw new Error(`${lg} ${track} week ${wk}: missing ${k}`);
    if (unit.days.length !== 5) throw new Error(`${lg} ${track} week ${wk}: 5 days needed`);
    for (const l of ['en', 'fr', 'ht', 'es']) if (!unit.teach[l]) throw new Error(`${lg} ${track} week ${wk}: teach.${l} missing`);
    for (const it of [...unit.practice, ...(unit.check || [])]) if (!(Array.isArray(it[1]) && Number.isInteger(it[2]) && it[2] < it[1].length && new Set(it[1]).size === it[1].length)) throw new Error(`${lg} ${track} week ${wk}: bad item ${JSON.stringify(it)}`);
    let u = list.find((x) => x.week === +wk);
    if (!u) { for (const k of ['theme', 'grammar', 'vocab', 'speak', 'check']) if (!unit[k]) throw new Error(`${lg} ${track} week ${wk}: new unit needs ${k}`); u = { week: +wk }; list.push(u); }
    Object.assign(u, unit); n++;
  }
  list.sort((a, b) => a.week - b.week);
}
// Speaking and writing checks (Dec 21 2026): every unit gets writeTask and speakTask from tasks.json — a written answer and
// a spoken answer (said aloud, typed as a transcript), each with a minimum length and a rubric, scored by Claude
const TK = JSON.parse(fs.readFileSync(new URL('./tasks.json', import.meta.url), 'utf8'));
for (const lg of ['french', 'spanish']) for (const [track, list] of Object.entries(cur.languages[lg])) {
  if (!Array.isArray(list)) continue;
  for (const u of list) {
    const t = TK[lg]?.[track]?.[u.week];
    if (!t) throw new Error(`${lg} ${track} week ${u.week}: no speaking and writing tasks in tasks.json (run make-tasks.mjs)`);
    for (const k of ['write', 'speak']) {
      const x = t[k];
      if (!x || typeof x.q !== 'string' || x.q.length < 10 || !(x.minWords >= 10) || !x.rubric || !Object.keys(x.rubric).length || !Object.values(x.rubric).every((v) => Number.isInteger(v) && v > 0)) throw new Error(`${lg} ${track} week ${u.week}: bad ${k} task`);
    }
    u.writeTask = t.write; u.speakTask = t.speak;
  }
}
cur.languages.spanish.about = 'Three sessions a week. Track from the baseline: A1 track if below A1, A2 track if A1 or above. Each unit: explanation, table, examples, a focus for each day, practice, a 5-question check, a stretch and a read-aloud listening text.';
fs.writeFileSync(W, JSON.stringify(cur, null, 1) + '\n');
console.log(`merged ${n} language units`);
