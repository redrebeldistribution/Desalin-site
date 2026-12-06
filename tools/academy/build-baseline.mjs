// Build the public baseline test (answers replaced by salted hashes) + a PRIVATE answer key for the parent.
// Usage: node tools/academy/build-baseline.mjs <private-src.mjs> [private-key-out.md]
// The private source and key must never be committed (the repo is public).
import { writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { answerHash, randomCode } from '../../academy/js/crypto.js';
import { canonNum } from '../../academy/js/engine/scoring.js';

const [src, keyOut = 'Baseline-Answer-Key.md'] = process.argv.slice(2);
if (!src) { console.error('usage: build-baseline.mjs <src.mjs> [key.md]'); process.exit(1); }
const S0 = await import(pathToFileURL(src).href);
// More private sources (BASELINE_EXTRA=a.mjs,b.mjs) may add placement banks, e.g. the Spanish-reading bank kept in
// claude/academy-private/esreading-src.mjs. Their banks and Spanish texts are merged into the main source.
const S = { ...S0, placement: { ...(S0.placement || {}) }, placementEs: { ...(S0.placementEs || {}) }, placementEsHelp: { ...(S0.placementEsHelp || {}) } };
for (const extra of (process.env.BASELINE_EXTRA || '').split(',').filter(Boolean)) {
  const E = await import(pathToFileURL(extra).href);
  for (const [subj, lv] of Object.entries(E.placement || {})) { if (S.placement[subj]) throw new Error(`${extra}: placement bank "${subj}" already exists`); S.placement[subj] = lv; }
  Object.assign(S.placementEs, E.placementEs || {});
  Object.assign(S.placementEsHelp, E.placementEsHelp || {});
}
// PLACEMENT_ONLY=1: the source holds only placement banks; rebuild just those banks inside the existing public file
// (same salt), leaving every other part of tests.json as it is.
const ONLY = !!process.env.PLACEMENT_ONLY;
// keep the existing salt so stored answers and the parent's printed key stay valid (FRESH_SALT=1 to rotate)
let salt = randomCode(16);
try { if (!process.env.FRESH_SALT) salt = JSON.parse((await import('node:fs')).readFileSync(new URL('../../academy/content/baseline/tests.json', import.meta.url))).salt || salt; } catch {}
const AUTO = new Set(['mc', 'num']);
const map = JSON.parse((await import('node:fs')).readFileSync(new URL('../../academy/content/skillmap.json', import.meta.url)));
const rootmap = JSON.parse((await import('node:fs')).readFileSync(new URL('../../academy/content/baseline/rootmap.json', import.meta.url)));
const skills = new Set(Object.values(map.grade7).flat().map((s) => s.id).concat(Object.values(map.grade8).flat().map((s) => s.id), Object.keys(S.followups || {}), Object.keys(rootmap.nodes)));
for (const [subj, lv] of Object.entries(S.placement || {})) for (const g of Object.keys(lv)) skills.add(`PL.${subj}.${g}`);
for (const [sk, nodes] of Object.entries(rootmap.skills)) { if (!skills.has(sk)) throw new Error('rootmap: unknown skill ' + sk); for (const n of nodes) if (!rootmap.nodes[n]) throw new Error('rootmap: unknown node ' + n); }
for (const [n, v] of Object.entries(rootmap.nodes)) for (const x of v.needs) if (!rootmap.nodes[x]) throw new Error(`rootmap: ${n} needs unknown ${x}`);

let key = `# Desalin Academy — 7th-grade baseline: PRIVATE answer key and rubrics\n\nBuild salt: ${salt}. Keep this file away from the student.\n`;
const ids = new Set();
async function item([id, skill, type, q, o, a, extra = {}]) {
  if (ids.has(id)) throw new Error('duplicate id ' + id); ids.add(id);
  if (!skills.has(skill)) throw new Error(`${id}: unknown skill ${skill}`);
  const out = { id, skill, type, q };
  if (o) out.o = o;
  if (type === 'mc') { if (!(a >= 0 && a < o.length)) throw new Error(id + ': bad answer index'); out.h = [await answerHash(salt, id, String(a))]; }
  else if (type === 'num') { out.h = await Promise.all(a.map((x) => answerHash(salt, id, canonNum(x)))); if (out.h.includes(null)) throw new Error(id); }
  if (extra.check !== undefined) {           // independent calculation must equal the key (never published)
    const c = canonNum(extra.check), keys = type === 'num' ? a.map(canonNum) : [canonNum(o[a])];
    if (c === null || !keys.includes(c)) throw new Error(`${id}: key does not match its check ${extra.check}`);
    if (type === 'mc' && o.some((x, k) => k !== a && canonNum(x) === c)) throw new Error(`${id}: two options match the check`);
  }
  if (extra.mis) {                           // common wrong answers → mistake label, stored as hashes (the values stay private)
    out.mis = [];
    for (const [v, label] of Object.entries(extra.mis)) {
      const canon = type === 'num' ? canonNum(v) : String(v);
      if (canon === null) throw new Error(`${id}: unreadable wrong answer ${v}`);
      if (type === 'mc' ? Number(v) === a : a.map(canonNum).includes(canon)) throw new Error(`${id}: "${v}" is tagged as a mistake but is the right answer`);
      out.mis.push([await answerHash(salt, id, canon), label]);
    }
  }
  if (extra.es) {                            // Spanish text: same id, same key, options in the same (shuffled) order
    const [eq, eo] = extra.es;
    if (typeof eq !== 'string' || !eq.trim()) throw new Error(id + ': empty Spanish text');
    if (type === 'mc' ? !(Array.isArray(eo) && eo.length === o.length && eo.every((x) => typeof x === 'string' && x.trim())) : eo != null) throw new Error(id + ': Spanish options must match the English options one for one');
    if (type === 'mc' && new Set(eo).size !== eo.length) throw new Error(id + ': two Spanish options are the same');
    out.es = eo ? { q: eq, o: eo } : { q: eq };
  }
  if (extra.help) {                          // a Spanish line saying WHAT TO DO; the question and options stay in English
    const hs = extra.help.es;
    if (extra.es) throw new Error(id + ': an item has either Spanish text or a Spanish help line, not both');
    if (typeof hs !== 'string' || !hs.trim() || hs.length > 200) throw new Error(id + ': Spanish help line must be 1–200 characters');
    const right = type === 'mc' ? o[a] : null, low = hs.toLowerCase();
    if (right && right.length >= 3 && new RegExp('(^|[^\\p{L}])' + right.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^\\p{L}])', 'u').test(low)) throw new Error(id + ': the Spanish help line names the right answer');
    out.help = { es: hs };
  }
  for (const k of ['calc', 'passage', 'tts', 'timed']) if (extra[k] !== undefined) out[k] = extra[k];
  if (extra.rubric) out.rubric = extra.rubric.map(([c, m]) => [c, m]);
  if (!AUTO.has(type) && type !== 'typing' && !extra.rubric) throw new Error(id + ': non-auto item needs rubric');
  const shown = type === 'mc' ? `${String.fromCharCode(65 + a)} — ${o[a]}` : Array.isArray(a) ? a.join(' or ') : a;
  key += `| ${id} | ${skill} | ${shown}${extra.rubric ? ' — rubric: ' + extra.rubric.map(([c, m]) => `${c} (/${m})`).join('; ') : ''} |\n`;
  return out;
}
const outSections = [];
for (const s of ONLY ? [] : S.sections) {
  key += `\n## Day ${s.day} — ${s.title}\n\n| Item | Skill | Answer / scoring |\n|---|---|---|\n`;
  outSections.push({ ...s, items: await Promise.all(s.items.map(item)) });
}
const fu = {};
key += `\n## 6th-grade follow-up checks\n\n| Item | Skill | Answer |\n|---|---|---|\n`;
for (const [k, list] of Object.entries(ONLY ? {} : S.followups)) fu[k] = await Promise.all(list.map(item));
const rc = {};
key += `\n## Re-checks (4 more questions when a 2-question skill scored 1 of 2)\n\n| Item | Skill | Answer |\n|---|---|---|\n`;
// re-check options are written with the right answer first; shuffle them here with a seed from the item id
function shuffled([id, skill, type, q, o, a, extra]) {
  if (type !== 'mc') return [id, skill, type, q, o, a, extra];
  let h = 2166136261; for (const c of id + salt) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  const idx = [...o.keys()];
  for (let i = idx.length - 1; i > 0; i--) { h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0; const j = h % (i + 1); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  const mis = extra?.mis && Object.fromEntries(Object.entries(extra.mis).map(([k, v]) => [idx.indexOf(Number(k)), v]));
  let ex = mis ? { ...extra, mis } : extra;
  if (ex?.es?.[1]) ex = { ...ex, es: [ex.es[0], idx.map((i) => ex.es[1][i])] };   // Spanish options follow the same shuffle
  return [id, skill, type, q, idx.map((i) => o[i]), idx.indexOf(a), ex];
}
for (const [k, list] of Object.entries(ONLY ? {} : S.rechecks || {})) { if (list.length !== 4) throw new Error(k + ': a re-check needs 4 items'); rc[k] = await Promise.all(list.map((x) => item(shuffled(x)))); }
const rt = {};
key += `\n## Root finder (3 questions per earlier skill)\n\n| Item | Skill | Answer |\n|---|---|---|\n`;
for (const n of ONLY ? [] : Object.keys(rootmap.nodes)) { const list = S.roots?.[n]; if (!list || list.length !== 3) throw new Error(n + ': the root finder needs 3 items'); rt[n] = await Promise.all(list.map((x) => item(shuffled(x)))); }
const fm = {};
for (const [sid, vers] of Object.entries(ONLY ? {} : S.forms || {})) {
  const base = S.sections.find((x) => x.id === sid); if (!base) throw new Error('form for unknown section ' + sid);
  const sig = (l) => l.map((x) => x[1] + ':' + x[2]).sort().join(',');
  for (const [v, f] of Object.entries(vers)) {
    if (sig(f.items) !== sig(base.items)) throw new Error(`${sid} version ${v}: skills/types differ from the original section`);
    key += `\n## ${f.title} (alternate version ${v}, used after a reset)\n\n| Item | Skill | Answer / scoring |\n|---|---|---|\n`;
    (fm[sid] ||= {})[v] = { id: sid, day: base.day, subject: base.subject, title: f.title, minutes: f.minutes, note: f.note, items: await Promise.all(f.items.map((x) => item(shuffled(x)))) };
  }
}
const pl = {};
key += `\n## Placement (any grade, K = 0 … 12; 4 questions per grade)\n\n| Item | Level | Answer |\n|---|---|---|\n`;
for (const [subj, lv] of Object.entries(S.placement || {})) {
  for (let g = 0; g <= 12; g++) { const list = lv[g]; if (!list || list.length !== 4) throw new Error(`placement ${subj} grade ${g}: needs 4 items`); for (const x of list) if (x[1] !== `PL.${subj}.${g}`) throw new Error(x[0] + ': wrong placement skill'); }
  const withEs = (x) => (S.placementEs?.[x[0]] ? [x[0], x[1], x[2], x[3], x[4], x[5], { ...(x[6] || {}), es: S.placementEs[x[0]] }] : x);
  const withHelp = (x) => (S.placementEsHelp?.[x[0]] ? [x[0], x[1], x[2], x[3], x[4], x[5], { ...(x[6] || {}), help: { es: S.placementEsHelp[x[0]] } }] : x);
  pl[subj] = {}; for (let g = 0; g <= 12; g++) pl[subj][g] = await Promise.all(lv[g].map((x) => item(shuffled(withHelp(withEs(x))))));
}
for (const id of Object.keys(S.placementEsHelp || {})) if (!Object.values(S.placement?.reading || {}).some((l) => l.some((x) => x[0] === id))) throw new Error('Spanish help line for an item outside the English-reading bank: ' + id);
for (const id of Object.keys(S.placementEs || {})) if (!Object.values(S.placement || {}).some((lv) => Object.values(lv).some((l) => l.some((x) => x[0] === id)))) throw new Error('Spanish text for unknown placement item ' + id);
const st = {};
key += `\n## 8th-grade stretch\n\n| Item | Skill | Answer |\n|---|---|---|\n`;
for (const [k, list] of Object.entries(ONLY ? {} : S.stretch)) st[k] = await Promise.all(list.map(item));

if (ONLY) {
  const fs = await import('node:fs'), file = new URL('../../academy/content/baseline/tests.json', import.meta.url);
  const pub = JSON.parse(fs.readFileSync(file, 'utf8')), taken = new Set();
  const walk = (x) => { if (Array.isArray(x)) x.forEach(walk); else if (x && typeof x === 'object') { if (typeof x.id === 'string' && x.skill) taken.add(x.id); Object.values(x).forEach(walk); } };
  for (const [k, v] of Object.entries(pub)) if (k !== 'placement' || true) walk(k === 'placement' ? Object.fromEntries(Object.entries(v).filter(([sj]) => !pl[sj])) : v);
  for (const id of ids) if (taken.has(id)) throw new Error(`${id}: this id is already used in tests.json`);
  pub.placement = { ...(pub.placement || {}), ...pl }; pub.built = new Date().toISOString().slice(0, 10);
  fs.writeFileSync(file, JSON.stringify(pub, null, 1)); writeFileSync(keyOut, key);
  console.log(`placement only: rebuilt ${Object.keys(pl).join(', ')} (${Object.values(pl).flatMap((lv) => Object.values(lv).flat()).length} items) inside tests.json; key → ${keyOut}`);
  process.exit(0);
}
// coverage: every grade-7 skill tested by >= 2 items
const count = {};
for (const s of outSections) for (const it of s.items) count[it.skill] = (count[it.skill] || 0) + 1;
const missing = Object.values(map.grade7).flat().filter((s) => (count[s.id] || 0) < (s.id === 'D7.T' || s.id === 'FR.W' || s.id === 'FR.S' || s.id === 'ES.W' || s.id === 'E7.W1' ? 1 : 2));
if (missing.length) throw new Error('skills with < 2 items: ' + missing.map((s) => s.id).join(', '));

const pub = { version: map.version, built: new Date().toISOString().slice(0, 10), salt, passages: S.passages, sections: outSections, followups: fu, rechecks: rc, rootmap, roots: rt, forms: fm, placement: pl, stretch: st, typingPassage: S.typingPassage };
writeFileSync(new URL('../../academy/content/baseline/tests.json', import.meta.url), JSON.stringify(pub, null, 1));
writeFileSync(keyOut, key);
const n = outSections.reduce((a, s) => a + s.items.length, 0);
console.log(`built ${n} test items in ${outSections.length} sections, ${Object.values(fu).flat().length} follow-up, ${Object.values(rc).flat().length} re-check, ${Object.values(rt).flat().length} root-finder, ${Object.values(st).flat().length} stretch; every grade-7 skill covered; key → ${keyOut}`);
