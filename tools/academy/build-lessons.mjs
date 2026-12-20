import vm from 'node:vm';
// Checks every curated lesson in academy/content/lessons/ and writes lessons/index.json (key = file name without
// .json: <skill>, or <skill>-es for a Spanish language-arts lesson).
//   node tools/academy/build-lessons.mjs        (fails with a list of problems if any lesson is wrong)
// A math item may carry "calc": an independent expression for the answer. The checker evaluates it with the
// same parser the Academy uses to mark answers and refuses the lesson if it does not equal the answer key.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { canonNum } from '../../academy/js/engine/scoring.js';
import { parsePlay } from '../../academy/js/music.js';
import { execFileSync } from 'node:child_process';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '../../academy/content');
const LANGS8 = ['en', 'fr', 'ht'];
// Lessons for skills of the K–12 map (any grade, build plan items 4–12) are also read by Spanish-speaking
// students, so every text needs Spanish ('es') too.
const LANGS_K12 = ['en', 'fr', 'ht', 'es'];

export function checkLesson(les, skillmap, k12 = null) {
  const errs = [], E = (m) => errs.push(`${les?.skill || '?'}: ${m}`);
  const all = Object.values(skillmap.grade8).flat().concat(Object.values(skillmap.grade7).flat());
  const inMap8 = !!all.find((s) => s.id === les.skill), sk12 = k12?.skills?.[les.skill];
  if (!inMap8 && !sk12) E('skill not in the skill map');
  if (!inMap8 && sk12 && sk12.subject !== les.subject) E(`subject "${les.subject}" ≠ the K–12 map's "${sk12.subject}"`);
  // "lang": "es" marks a Spanish language-arts lesson (file <skill>-es.json): the same K–12 language-arts skill,
  // taught and practised on Spanish texts. Its instructions are in all four languages; the Spanish texts being read
  // stay in Spanish in every language (they are what the lesson teaches).
  if (les.lang !== undefined && (les.lang !== 'es' || !sk12 || inMap8 || sk12.subject !== 'english')) E('"lang": "es" is only for Spanish language-arts lessons of K–12 English-arts skills');
  const LANGS = inMap8 ? LANGS8 : LANGS_K12;
  const tri = (o, where, isList = false) => {
    if (!o || typeof o !== 'object') return E(`${where}: missing`);
    for (const l of LANGS) {
      const v = o[l];
      if (isList ? !(Array.isArray(v) && v.length && v.every((x) => typeof x === 'string' && x.trim())) : !(typeof v === 'string' && v.trim())) E(`${where}: missing ${l}`);
    }
    if (isList && LANGS.some((l) => o[l]?.length !== o.en?.length)) E(`${where}: languages have different lengths`);
  };
  tri(les.title, 'title'); tri(les.explain, 'explain', true); if (les.goals) tri(les.goals, 'goals', true); if (les.task) tri(les.task, 'task');
  if (!Array.isArray(les.days) || les.days.length !== 5) E('needs 5 days');
  (les.days || []).forEach((d, i) => { tri(d.focus, `day ${i + 1} focus`); if (d.world) tri(d.world, `day ${i + 1} world`); });
  (les.examples || []).forEach((x, i) => { tri(x.q, `example ${i + 1}`); tri(x.steps, `example ${i + 1} steps`, true); if (x.answer) tri(x.answer, `example ${i + 1} answer`); });
  if (!les.examples?.length) E('needs a worked example');
  if (!Array.isArray(les.stretch) || les.stretch.length < 2) E('needs at least 2 stretch problems');
  (les.stretch || []).forEach((x, i) => tri(x, `stretch ${i + 1}`));
  if (!Array.isArray(les.practice) || les.practice.length < 10) E('needs at least 10 practice items');
  // optional "advanced" part (owner, Dec 9/11 2026: challenge a student who finishes too fast): harder explanation,
  // harder checked practice and a longer project, shown in the 'Go deeper' card
  if (les.advanced !== undefined) {
    const A = les.advanced; tri(A.explain, 'advanced explain', true); if (A.project) tri(A.project, 'advanced project');
    if (!Array.isArray(A.practice) || A.practice.length < 8) E('advanced needs at least 8 practice items');   // owner, Dec 11: 8+ harder checked items
    if (!A.project) E('advanced needs a project (a 20–30 minute typed extension task)');
    (A.practice || []).forEach((p, i) => { if (p.type === 'num' && p.calc === undefined) E(`advanced practice ${i + 1}: a typed key needs its independent calculation (calc)`); });
  }
  const checkItems = (list, label) => (list || []).forEach((p, i) => {
    const w = `${label} ${i + 1}`; tri(p.q, w); if (p.type !== 'write') tri(p.why, w + ' why');   // a written answer gets Claude's feedback instead
    if (p.play !== undefined && !parsePlay(p.play)) E(`${w}: "play" is not valid notation (see academy/js/music.js)`);
    if (p.type === 'num') {
      const a = canonNum(p.a); if (a === null) E(`${w}: answer "${p.a}" is not a readable number`);
      if (p.calc !== undefined && canonNum(p.calc) !== a) E(`${w}: answer ${p.a} ≠ independent calculation ${p.calc} = ${canonNum(p.calc)}`);
    } else if (p.type === 'mc') {
      tri(p.o, w + ' options', true);
      const n = p.o?.en?.length || 0;
      if (n < 3) E(`${w}: needs 3+ options`);
      if (!(Number.isInteger(p.a) && p.a >= 0 && p.a < n)) E(`${w}: answer index out of range`);
      for (const l of LANGS) if (new Set(p.o?.[l] || []).size !== (p.o?.[l] || []).length) E(`${w}: repeated option (${l})`);
      if (p.calc !== undefined) {
        const c = canonNum(p.calc), vals = (p.o?.en || []).map(canonNum);
        if (vals[p.a] !== c) E(`${w}: marked option "${p.o.en[p.a]}" ≠ independent calculation ${p.calc}`);
        if (vals.filter((v, k) => k !== p.a && v !== null && v === c).length) E(`${w}: another option is also correct`);
      }
    } else if (p.type === 'write') {
      // a written answer, scored by Claude against its rubric (never auto-scored)
      if (!p.rubric || typeof p.rubric !== 'object' || !Object.keys(p.rubric).length) E(`${w}: a write item needs a rubric { criterion: max }`);
      if (p.minWords !== undefined && !(Number.isInteger(p.minWords) && p.minWords > 0)) E(`${w}: minWords must be a positive whole number`);
    } else if (p.type === 'code') {
      // code written on the phone: the reference solution must pass every test, the starter must not
      if (!['js', 'html'].includes(p.lang)) E(`${w}: code lang must be js or html`);
      if (!Array.isArray(p.tests) || !p.tests.length) E(`${w}: code needs tests`);
      if (typeof p.solution !== 'string') E(`${w}: code needs a reference solution`);
      else if (p.lang === 'js') {
        const pass = (src) => { try { const ctx = vm.createContext({ console: { log() {} } }); vm.runInContext(String(src), ctx, { timeout: 2000 });
          return (p.tests || []).every((t) => JSON.stringify(vm.runInContext(t.expr, ctx, { timeout: 2000 })) === JSON.stringify(t.expect)); } catch { return false; } };
        if (!pass(p.solution)) E(`${w}: the reference solution does not pass its tests`);
        if (pass(p.starter || '')) E(`${w}: the starter code already passes — the student would have nothing to do`);
      } else for (const t of p.tests || []) {
        const tag = /^[a-z][a-z0-9]*/i.exec(t.selector || '')?.[0];
        if (!t.selector) E(`${w}: an html test needs a selector`);
        else if (tag && !new RegExp(`<${tag}[\\s>]`, 'i').test(p.solution)) E(`${w}: the reference solution has no <${tag}> for test "${t.selector}"`);
      }
    } else E(`${w}: type must be num, mc, write or code`);
  });
  checkItems(les.practice, 'practice'); checkItems(les.advanced?.practice, 'advanced practice');
  // items with "run": "py" | "js" are executed; what they print must be the answer key
  [...(les.practice || []), ...(les.advanced?.practice || [])].forEach((p, i) => {
    if (!p.run) return;
    let out;
    try { out = execFileSync(p.run === 'js' ? 'node' : 'python3', [p.run === 'js' ? '-e' : '-c', p.code], { timeout: 5000, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); }
    catch { return E(`practice ${i + 1}: code did not run`); }
    const key = p.type === 'mc' ? p.o.en[p.a] : p.a;
    if (out !== String(key)) E(`practice ${i + 1}: code prints ${JSON.stringify(out)} but the key is ${JSON.stringify(key)}`);
  });
  const blob = JSON.stringify(les);
  if (/https?:\/\//i.test(blob)) E('contains a link');
  if (/<script|onerror=|javascript:/i.test(blob)) E('contains markup');
  return errs;
}

export function buildIndex() {
  const skillmap = JSON.parse(readFileSync(join(ROOT, 'skillmap.json'), 'utf8'));
  const k12 = JSON.parse(readFileSync(join(ROOT, 'k12/skills.json'), 'utf8'));
  const dir = join(ROOT, 'lessons'), files = readdirSync(dir).filter((f) => f.endsWith('.json') && f !== 'index.json').sort();
  const skills = {}, errors = [];
  for (const f of files) {
    const les = JSON.parse(readFileSync(join(dir, f), 'utf8'));
    const id = les.skill + (les.lang === 'es' ? '-es' : '');
    if (f !== id + '.json') errors.push(`${f}: file name must be ${id}.json`);
    errors.push(...checkLesson(les, skillmap, k12));
    skills[id] = { subject: les.subject, title: les.title, items: les.practice.length, ...(les.lang ? { lang: les.lang } : {}) };
  }
  return { skills, errors };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { skills, errors } = buildIndex();
  if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
  writeFileSync(join(ROOT, 'lessons/index.json'), JSON.stringify({ version: 1, skills }, null, 1) + '\n');
  console.log(`${Object.keys(skills).length} lessons checked, index written`);
}
