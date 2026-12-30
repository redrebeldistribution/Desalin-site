// Acceptance checks from the build spec. Run: node --test academy/tests/
// Uses the real engine modules, a fast key-derivation setting (iter) and an in-memory store.
// Check 2 needs the PRIVATE answer source (not in the repo): set BASELINE_SRC=/path/to/baseline-src.mjs.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { Store, MemoryKV, ROLES } from '../js/store.js';
import { settingsFromAnswers, visibleSteps, validateStep } from '../js/engine/settings.js';
import { scoreBaseline, canonNum } from '../js/engine/scoring.js';
import { buildProfile } from '../js/engine/profile.js';
import { buildPlan, applyDay, newAdaptState } from '../js/engine/adapt.js';
import { addGrade, subjectGrade, logTime, addLedger, ledgerTotals, benchmarks, addEvidence } from '../js/engine/records.js';
import { lessonIndex } from '../js/engine/curriculum.js';
import { validateLesson } from '../js/ai.js';

const J = (p) => JSON.parse(readFileSync(new URL(p, import.meta.url)));
const onboarding = J('../content/onboarding.json'), discovery = J('../content/discovery.json'), hooks = J('../content/hooks.json');
const skillmap = J('../content/skillmap.json'), cur = J('../content/curriculum/weeks.json'), tests = J('../content/baseline/tests.json');
const store = () => new Store(new MemoryKV(), { iter: 1000 });

async function admin(s) { await s.adminSetup('correct horse battery'); return s.adminLogin('correct horse battery'); }
const ANSWERS = { display: 'Tési', grade: '8', ageRange: '13', country: 'HT', homeLangs: ['ht', 'fr'], uiLang: 'fr', days: ['1', '2', '3', '4', '5'], hours: '4.5', bestTime: 'morning', devices: ['phone', 'win'], internet: 'most', ram: '8-16', gpu: 'no', learnLangs: ['fr', 'es'], frSelf: '2', esSelf: '0' };

test('1. student number → onboarding fills every setting with no manual entry', async () => {
  const s = store(), a = await admin(s);
  const { num, setupCode } = await s.createStudent(a);
  assert.match(num, /^DA-\d{4}$/); assert.equal(setupCode.length, 8);
  const { session, parentCode } = await s.activate(num, setupCode, '482913');
  assert.equal(parentCode.length, 10);
  const steps = visibleSteps(onboarding.steps, ANSWERS);
  for (const st of steps) assert.ok(validateStep(st, ANSWERS[st.key]), 'answer for ' + st.key);
  const settings = settingsFromAnswers(ANSWERS);
  await s.update(session, (r) => { r.settings = settings; r.onboarding = { answers: ANSWERS, done: true }; });
  await s.saveIdentity(session, { display: ANSWERS.display, legal: null });
  const rec = await s.load(session);
  const walk = (o, p = '') => Object.entries(o).flatMap(([k, v]) => (v && typeof v === 'object' && !Array.isArray(v) ? walk(v, p + k + '.') : [[p + k, v]]));
  const empty = walk(rec.settings).filter(([k, v]) => (v === undefined || v === null || v === '') && !k.endsWith('confirmed'));
  assert.deepEqual(empty, [], 'every setting filled');
  assert.equal(rec.settings.hardware.tier, 'local-cpu');
  assert.equal(rec.settings.languages.kreyol.heritage, true);
  // the parent links with number + parent code and sees the same record
  const p = await s.login(num, parentCode, ROLES.PARENT);
  assert.equal((await s.load(p)).settings.schedule.hoursPerDay, 4.5);
  assert.equal((await s.loadIdentity(p)).display, 'Tési');
});

test('2. baseline with sample answers → scores, Mastered/Shaky/Gap map, follow-ups and repair plan', { skip: !process.env.BASELINE_SRC && 'set BASELINE_SRC to the private answer source' }, async () => {
  const S = await import(pathToFileURL(process.env.BASELINE_SRC).href);
  const key = {}; for (const sec of S.sections) for (const it of sec.items) key[it[0]] = it;
  for (const l of Object.values(S.followups)) for (const it of l) key[it[0]] = it;
  const right = (id) => (key[id][2] === 'mc' ? String(key[id][5]) : key[id][5][0]);
  const wrong = (id) => (key[id][2] === 'mc' ? String((key[id][5] + 1) % key[id][4].length) : '999999');
  const resp = {}, rub = {};
  for (const sec of tests.sections) for (const it of sec.items) if (it.type === 'mc' || it.type === 'num') resp[it.id] = right(it.id);
  // planned sample: M7.EE2 both wrong (Gap), M7.NS4 one blank (incomplete), E7.RL4 one wrong (Gap, 50%), typing measured
  resp.m17 = wrong('m17'); resp.m18 = wrong('m18'); delete resp.m14; resp.e08 = wrong('e08');
  resp.d16 = { wpm: 31, acc: 93 };
  // rubric tasks: essay scored 14/20 → 70% (Shaky on E7.W1); others left unscored (pending)
  resp.e43 = 'essay text…'; rub.e43 = { 'Claim and focus': 3, 'Evidence and reasoning': 3, 'Counterclaim and rebuttal': 2, 'Organisation and transitions': 3, 'Language and conventions': 3 };
  resp.m49 = 'work'; resp.m50 = 'work'; resp.s31 = 'my design…'; // s31 answered but not yet scored by the parent
   rub.m49 = { 'Correct method for both providers': 2, 'Accurate calculation': 2, 'Clear answer with comparison and units': 2 }; rub.m50 = { 'Bar model or equivalent representation': 2, 'Correct reasoning about the difference': 2, 'Correct answer (72)': 2 };
  // follow-up for M7.EE2's family F6.EE: 1 of 4 right → root gap at grade 6
  for (const it of tests.followups['F6.EE']) resp[it.id] = wrong(it.id); resp.x09 = right('x09');
  const r = await scoreBaseline(tests, resp, rub, skillmap, lessonIndex(cur));
  const st = (k) => r.skills[k].status;
  assert.equal(st('M7.RP1'), 'mastered'); assert.equal(r.skills['M7.RP1'].pct, 100);
  assert.equal(st('M7.EE2'), 'gap'); assert.equal(r.skills['M7.EE2'].pct, 0);
  assert.equal(st('M7.NS4'), 'incomplete', 'blank is never scored');
  assert.equal(st('E7.RL4'), 'check', '1 of 2 in English now goes to a re-check too'); assert.equal(r.skills['E7.RL4'].pct, 50);
  assert.equal(st('E7.W1'), 'shaky'); assert.equal(r.skills['E7.W1'].pct, 70);
  assert.equal(st('M7.PS'), 'mastered');
  assert.equal(st('D7.T'), 'shaky');
  assert.equal(st('S7.SP1'), 'pending', 'unscored rubric is pending, not zero');
  assert.ok(!r.followupNeed['F6.EE'], 'math gaps go to the root finder, not the old 4-question check');
  assert.deepEqual(r.rootSearch.next.sort(), ['R.DIST', 'R.EQ1', 'R.FRACOP', 'R.INT'], 'first round: the skills directly under M7.EE2');
  assert.equal(r.roots['M7.EE2'].startsAt, 'unknown');
  assert.equal(r.subjects.math.summary.incomplete, 1);
  assert.ok(r.subjects.math.summary.pct > 90 && r.subjects.math.summary.pct < 100);
  // repair: M7.EE2 → before M8.A1 (math week 2); 3 sessions until the root finder has run
  const fix = r.repair.find((x) => x.skill === 'M7.EE2');
  assert.equal(fix.beforeLesson, 'math W2D1'); assert.equal(fix.sessions, 3); assert.equal(fix.kind, 'repair');
  assert.deepEqual(fix.slots.map((x) => `${x.week}.${x.day}.${x.when}`), ['1.5.before', '2.1.before', '2.2.alongside']);
  const shaky = r.repair.find((x) => x.skill === 'E7.W1');
  assert.equal(shaky.kind, 'review'); assert.equal(shaky.beforeLesson, 'english W3D1');
  assert.ok(!r.repair.find((x) => x.skill === 'M7.RP1'), 'mastered skills are not repaired');
  assert.ok(r.flags.some((f) => f.skill === 'M7.NS4'));
});

test('2c. one wrong out of two → "needs a check"; the 4-question re-check decides', { skip: !process.env.BASELINE_SRC && 'set BASELINE_SRC to the private answer source' }, async () => {
  const S = await import(pathToFileURL(process.env.BASELINE_SRC).href);
  const key = {}; for (const sec of S.sections) for (const it of sec.items) key[it[0]] = it;
  // recheck options are shuffled at build time: read the right answer back from the hashes
  const { answerHash } = await import('../js/crypto.js');
  const rcRight = async (it) => { if (it.type === 'num') return key[it.id] ? null : S.rechecks[it.skill].find((x) => x[0] === it.id)[5][0];
    for (let k = 0; k < it.o.length; k++) if (it.h.includes(await answerHash(tests.salt, it.id, String(k)))) return String(k); };
  const right = (id) => (key[id][2] === 'mc' ? String(key[id][5]) : key[id][5][0]);
  const wrong = (id) => (key[id][2] === 'mc' ? String((key[id][5] + 1) % key[id][4].length) : '999999');
  const resp = {};
  for (const sec of tests.sections) for (const it of sec.items) if (it.type === 'mc' || it.type === 'num') resp[it.id] = right(it.id);
  resp.m05 = wrong('m05');            // M7.RP3: 1 of 2
  resp.m11 = wrong('m11');            // M7.NS3: 1 of 2
  resp.m17 = wrong('m17'); resp.m18 = wrong('m18');   // M7.EE2: 0 of 2 stays a real Gap
  let r = await scoreBaseline(tests, resp, {}, skillmap, lessonIndex(cur));
  assert.equal(r.skills['M7.RP3'].status, 'check'); assert.equal(r.skills['M7.EE2'].status, 'gap');
  assert.ok(['M7.NS3', 'M7.RP3'].every((x) => r.recheckNeed.math.includes(x)), '1-of-2 skills are re-checked');
  assert.equal(r.skills['M7.RP2'].status, 'check', '2 of 2 is too few to call mastered: re-checked too');
  assert.ok(r.recheckNeed.math.includes('M7.RP2')); assert.ok(!r.repair.some((x) => x.skill === 'M7.RP2'), 'nothing to repair while confirming 2 of 2');
  assert.ok(!r.followupNeed['F6.RP'], 'no grade-6 follow-up until the re-check confirms a gap');
  assert.equal(r.repair.find((x) => x.skill === 'M7.RP3').kind, 'review');
  assert.equal(r.subjects.math.summary.check, r.recheckNeed.math.length);
  // re-check: RP3 all 4 right → 5/6 = 83% mastered; NS3 only 1 of 4 right → 2/6 = 33% gap (+ grade-6 follow-up)
  for (const it of tests.rechecks['M7.RP3']) resp[it.id] = await rcRight(it);
  const ns3 = tests.rechecks['M7.NS3'];
  resp[ns3[0].id] = await rcRight(ns3[0]); for (const it of ns3.slice(1)) resp[it.id] = it.type === 'mc' ? String((Number(await rcRight(it)) + 1) % it.o.length) : '999999';
  r = await scoreBaseline(tests, resp, {}, skillmap, lessonIndex(cur));
  assert.equal(r.skills['M7.RP3'].status, 'mastered'); assert.equal(r.skills['M7.RP3'].pct, 83); assert.ok(r.skills['M7.RP3'].rechecked);
  assert.equal(r.skills['M7.NS3'].status, 'gap'); assert.equal(r.skills['M7.NS3'].pct, 33);
  assert.ok(['R.EXP', 'R.FACT'].every((n) => r.rootSearch.next.includes(n)), 'a confirmed gap goes to the root finder');
  assert.ok(!(r.recheckNeed.math || []).some((x) => x === 'M7.RP3' || x === 'M7.NS3'), 'those two are no longer waiting');
  // a blank re-check answer is never guessed
  delete resp[tests.rechecks['M7.RP3'][0].id];
  r = await scoreBaseline(tests, resp, {}, skillmap, lessonIndex(cur));
  assert.equal(r.skills['M7.RP3'].status, 'incomplete');
});

test('2d. root finder steps down to the earliest weak skill and names the mistake', { skip: !process.env.BASELINE_SRC && 'set BASELINE_SRC to the private answer source' }, async () => {
  const S = await import(pathToFileURL(process.env.BASELINE_SRC).href);
  const { answerHash } = await import('../js/crypto.js');
  const key = {}; for (const sec of S.sections) for (const it of sec.items) key[it[0]] = it;
  const src = {}; for (const l of Object.values(S.roots)) for (const it of l) src[it[0]] = it;
  const right = (id) => (key[id][2] === 'mc' ? String(key[id][5]) : key[id][5][0]);
  const wrong = (id) => (key[id][2] === 'mc' ? String((key[id][5] + 1) % key[id][4].length) : '999999');
  const nodeRight = async (it) => { if (it.type === 'num') return src[it.id][5][0]; for (let k = 0; k < it.o.length; k++) if (it.h.includes(await answerHash(tests.salt, it.id, String(k)))) return String(k); };
  const answerNode = async (resp, n, nRight) => { const items = tests.roots[n]; for (const [i, it] of items.entries()) resp[it.id] = i < nRight ? await nodeRight(it) : it.type === 'num' ? '999999' : String((Number(await nodeRight(it)) + 1) % it.o.length); };
  const resp = {};
  for (const sec of tests.sections) for (const it of sec.items) if (it.type === 'mc' || it.type === 'num') resp[it.id] = right(it.id);
  resp.m17 = wrong('m17'); resp.m18 = wrong('m18');                   // M7.EE2 gap
  // round 1: equations weak (with the classic "added instead of subtracting" mistake), the rest solid
  await answerNode(resp, 'R.EQ1', 1); resp.z37 = '13';
  await answerNode(resp, 'R.DIST', 3); await answerNode(resp, 'R.INT', 3); await answerNode(resp, 'R.FRACOP', 2);
  let r = await scoreBaseline(tests, resp, {}, skillmap, lessonIndex(cur));
  assert.deepEqual(r.rootSearch.next, ['R.EXPR'], 'weak R.EQ1 → step down to expressions');
  assert.equal(r.rootSearch.nodes['R.EQ1'].status, 'weak');
  assert.ok(r.rootSearch.nodes['R.EQ1'].mistakes.some((m) => /added 9 instead of subtracting/.test(m.label)), 'mistake named from the wrong answer');
  assert.equal(r.roots['M7.EE2'].startsAt, 'unknown');
  // round 2: expressions weak too → step down to order of operations
  await answerNode(resp, 'R.EXPR', 1);
  r = await scoreBaseline(tests, resp, {}, skillmap, lessonIndex(cur));
  assert.deepEqual(r.rootSearch.next, ['R.ORDER']);
  // round 3: order of operations solid → the root is R.EXPR (grade 6); repair = 3 + 2 weak skills
  await answerNode(resp, 'R.ORDER', 3);
  r = await scoreBaseline(tests, resp, {}, skillmap, lessonIndex(cur));
  assert.ok(r.rootSearch.done);
  assert.deepEqual(r.rootSearch.roots, ['R.EXPR']);
  assert.deepEqual([...r.rootSearch.perSkill['M7.EE2'].weak].sort(), ['R.EQ1', 'R.EXPR']);
  assert.equal(r.roots['M7.EE2'].startsAt, 'grade 6');
  const fix = r.repair.find((x) => x.skill === 'M7.EE2');
  assert.equal(fix.sessions, 5); assert.deepEqual(fix.fixFirst.sort(), ['R.EQ1', 'R.EXPR']);
  // a half-answered node is never guessed
  delete resp[tests.roots['R.ORDER'][0].id];
  r = await scoreBaseline(tests, resp, {}, skillmap, lessonIndex(cur));
  assert.equal(r.rootSearch.nodes['R.ORDER'].status, 'incomplete'); assert.deepEqual(r.rootSearch.roots, []);
});

test('2e. after a reset, the retake is scored on version B and the old answers do not count', { skip: !process.env.BASELINE_SRC && 'set BASELINE_SRC to the private answer source' }, async () => {
  const { answerHash } = await import('../js/crypto.js');
  const S = await import(pathToFileURL(process.env.BASELINE_SRC).href);
  const key = {}; for (const sec of S.sections) for (const it of sec.items) key[it[0]] = it;
  const rightMc = async (it) => { for (let k = 0; k < it.o.length; k++) if (it.h.includes(await answerHash(tests.salt, it.id, String(k)))) return String(k); };
  const resp = {};
  const world = tests.sections.find((x) => x.id === 'world');
  for (const it of world.items) if (it.type === 'mc') resp[it.id] = String(key[it.id][5]);
  let r = await scoreBaseline(tests, resp, {}, skillmap, lessonIndex(cur));
  assert.equal(r.skills['W7.H2'].status, 'check', '2 of 2 is not called mastered: it goes to a re-check');
  // parent resets: version A answers leave the live responses → the skills are no longer measured
  for (const it of world.items) delete resp[it.id];
  r = await scoreBaseline(tests, resp, {}, skillmap, lessonIndex(cur));
  assert.equal(r.skills['W7.H2'].status, 'incomplete', 'withdrawn results are not shown');
  // retake on version B: right on Africa (W7.H2), wrong on Asia (W7.H3)
  const B = tests.forms.world.B.items, f = (sk) => B.filter((it) => it.skill === sk);
  assert.ok(B.every((it) => !world.items.some((a) => a.id === it.id)), 'version B has its own question ids');
  for (const it of f('W7.H2')) resp[it.id] = await rightMc(it);
  for (const it of f('W7.H3')) resp[it.id] = String((Number(await rightMc(it)) + 1) % it.o.length);
  r = await scoreBaseline(tests, resp, {}, skillmap, lessonIndex(cur));
  assert.equal(r.skills['W7.H2'].status, 'check'); assert.equal(r.skills['W7.H3'].status, 'gap');
});

test('2f. answers saved in a section that was never submitted do not count', { skip: !process.env.BASELINE_SRC && 'set BASELINE_SRC to the private answer source' }, async () => {
  const S = await import(pathToFileURL(process.env.BASELINE_SRC).href);
  const resp = {}; for (const sec of S.sections) for (const it of sec.items) if (it[2] === 'mc') resp[it[0]] = String(it[5]); else if (it[2] === 'num') resp[it[0]] = it[5][0];
  const sections = Object.fromEntries(tests.sections.map((s) => [s.id, { startedAt: '2027-01-05T10:00:00Z', submittedAt: '2027-01-05T11:00:00Z' }]));
  let r = await scoreBaseline(tests, resp, {}, skillmap, lessonIndex(cur), { sections });
  assert.equal(r.skills['W7.H2'].status, 'check');
  sections.world = { startedAt: '2027-01-05T10:00:00Z' };                     // started, never finished
  r = await scoreBaseline(tests, resp, {}, skillmap, lessonIndex(cur), { sections });
  assert.equal(r.skills['W7.H2'].status, 'incomplete'); assert.equal(r.skills['M7.RP1'].status, 'mastered', 'other sections unaffected (4 questions)');
});

test('2b. numeric answers accept equivalent forms', () => {
  assert.equal(canonNum('3/2'), canonNum('1.5')); assert.equal(canonNum('−2'), '-2'); assert.equal(canonNum('$60'), '60'); assert.equal(canonNum('74,1'), '74.1'); assert.equal(canonNum('4,8×10^7'), '48000000'); assert.equal(canonNum('2,5 × 10^-3'), '0.0025'); assert.equal(canonNum('1,000'), '1000'); assert.equal(canonNum('abc'), null);
  assert.equal(canonNum('4 1/2'), '4.5', 'mixed number'); assert.equal(canonNum('1,000'), '1000'); assert.equal(canonNum('0,25'), '0.25'); assert.equal(canonNum('0,875'), '0.875', 'after a leading 0 the comma is a decimal comma'); assert.equal(canonNum('0,008'), '0.008'); assert.equal(canonNum('475 gourdes'), '475'); assert.equal(canonNum('1240 goud'), '1240');
  assert.equal(canonNum('2^3'), '8'); assert.equal(canonNum('√49'), '7'); assert.equal(canonNum('(2+1)/4'), '0.75'); assert.equal(canonNum('3π'), '9.424778');
  assert.equal(canonNum('60 mph'), '60'); assert.equal(canonNum('64 oz'), '64'); assert.equal(canonNum('180 min'), '180'); assert.equal(canonNum('40 cm²'), '40'); assert.equal(canonNum('49 m²'), '49'); assert.equal(canonNum('750 mL'), '750'); assert.equal(canonNum('3 h'), '3'); assert.equal(canonNum('2 h 15 min'), null, 'a mixed measure is not read as a number'); assert.equal(canonNum('alert(1)'), null, 'typed text is never run as code'); assert.equal(canonNum('1/0'), null);
});

function sampleRecord() {
  const rec = { settings: settingsFromAnswers(ANSWERS), startDate: '2027-01-04', days: [], adaptLog: [], flags: [], grades: [], attendance: [], ledger: [], mastery: {}, parent: { weights: { test: 40, project: 30, daily: 20, participation: 10 } }, adapt: newAdaptState() };
  const d = {
    interview: { answers: { flow: 'I edit videos for my YouTube channel and play Minecraft', dislike: 'sitting still copying notes', fix: 'clean water' } },
    interests: { ratings: { film: 5, games: 4, history: 4, animals: 2 }, riasec: discovery.activities[1].riasec.map((x) => ({ A: 5, I: 4, E: 4 }[x[0]] || 2)) },
    strengths: { top5: ['Creativity', 'Curiosity', 'Humor', 'Perseverance', 'Kindness'] },
    motivation: { answers: [4, 2, 4, 2, 4, 2, 5, 1, 5] },
    mindset: { answers: [4, 4, 2, 3], talk: 'ugh again', ev: { math: { can: 2, worth: 4 }, english: { can: 5, worth: 3 } } },
    habits: { answers: [3, 2, 3, 3, 3], focusMinutes: 20 },
    wellbeing: { answers: [4, 3, 4], sleep: 8 },
    choice: { done: [{ id: 'video', minutes: 28, rating: 5 }, { id: 'puzzle', minutes: 12, rating: 3 }] },
    _settings: { schedule: { bestTime: 'morning' } },
  };
  const baseline = { subjects: { math: { summary: { pct: 88 } }, english: { summary: { pct: 55 } } }, skills: {} };
  rec.profile = buildProfile(d, discovery, hooks, baseline);
  return rec;
}

test('3. sample Learner Profile → lessons use its interests and hooks', () => {
  const rec = sampleRecord(), p = rec.profile;
  assert.equal(p.interests[0].id, 'film', 'behaviour + words + ratings rank film first');
  assert.equal(p.riasec.code.length, 3); assert.equal(p.riasec.code[0], 'A');
  assert.equal(p.weakestNeed.need, 'competence');
  assert.match(p.confidence.math.note, /Low confidence, strong skill/);
  assert.match(p.confidence.english.note, /High confidence/);
  assert.equal(p.focus.source.startsWith('observed'), true);
  for (const s of ['math', 'english', 'science', 'world', 'languages', 'studio', 'finance']) assert.equal(p.hooks[s].length, 3);
  const plan = buildPlan(rec, cur, '2027-01-11');       // school day 6 → week 2 day 1
  assert.equal(plan.week, 2); assert.equal(plan.day, 1);
  const top3 = p.interests.slice(0, 3).map((i) => i.id);
  const withHook = plan.blocks.filter((b) => b.hook);
  assert.ok(withHook.length >= 5);
  for (const b of withHook) assert.ok(top3.includes(b.hook.interest), `${b.subject} hook from top interests`);
  assert.ok(plan.blocks.some((b) => b.world), 'world connection');
  assert.ok(plan.choice?.text, 'a real choice every day');
  assert.ok(plan.blocks.every((b) => b.subject === 'movement' || !b.breakAfter || b.breakAfter === p.focus.minutes));
});

test('4. five days of feedback → the plan adapts and every change is logged', () => {
  const rec = sampleRecord();
  const days = ['2027-01-11', '2027-01-12', '2027-01-13', '2027-01-14', '2027-01-15'], next = (i) => days[i + 1] || '2027-01-18';
  const sim = [
    { results: { math: { check: 60, topic: 'equations both sides' }, english: { check: 95 } }, fb: { mood: 4, subjects: { science: { interest: 2 } }, boring: 'reading the lab text' } },
    { results: { math: { check: 85 }, english: { check: 92 } }, fb: { mood: 2, subjects: {} } },
    { results: { math: { check: 80 }, english: { check: 80 } }, fb: { mood: 2, subjects: {} } },
    { results: { math: { check: 75 } }, fb: { mood: 1, subjects: { world: { interest: 1, preferred: 'debate' } } } },
    { results: { math: { check: null } }, fb: { mood: 4, subjects: {} } },
  ];
  sim.forEach((s, i) => {
    const plan = buildPlan(rec, cur, days[i]);
    applyDay(rec, days[i], s.results, s.fb, next(i));
    rec.days.push({ date: days[i], plan, results: s.results, feedback: s.fb });
  });
  const rules = rec.adaptLog.map((c) => `${c.rule}:${c.subject}`);
  assert.ok(rules.includes('RETEACH:math')); assert.ok(rules.includes('ADVANCE:english')); assert.ok(rules.includes('REFORMAT:science'));
  assert.ok(rules.includes('REFORMAT:world')); assert.equal(rec.adapt.world.format, 'debate');
  assert.ok(rules.includes('LIGHT:all')); assert.ok(rec.flags.some((f) => f.kind === 'wellbeing'));
  for (const c of rec.adaptLog) assert.ok(c.date && c.rule && c.subject && c.reason, 'every change has a reason');
  assert.equal(rec.adapt.english.level, 'advanced');
  const light = buildPlan(rec, cur, rec.lightNext);
  // owner's rule (Dec 6): a lighter day eases difficulty, never time — 4.5 h minimum, core subjects ≥ 30 min, no stretch
  assert.equal(light.light, true); assert.ok(light.minutes >= 4.5 * 60);
  for (const c of ['math', 'english', 'science', 'world']) { const b = light.blocks.find((x) => x.subject === c); assert.ok(b && b.minutes >= 30, c + ' kept'); }
  assert.ok(light.blocks.every((b) => !b.stretch), 'no stretch on a lighter day');
  // reteach shows up in the next day's math block
  rec.adapt.math.reteach = { topic: 'x', since: 'y' };
  assert.ok(buildPlan(rec, cur, '2027-01-18').blocks.find((b) => b.subject === 'math').reteach);
  // a missing check (null) changes nothing and is never guessed
  assert.ok(!rec.adaptLog.some((c) => c.date === '2027-01-15' && c.subject === 'math'));
});

test('5. no grade, hour or revenue figure without a real source entry', () => {
  const rec = sampleRecord();
  assert.equal(subjectGrade(rec, 'math').pct, null, 'blank, not zero');
  assert.throws(() => addGrade(rec, { subject: 'math', category: 'test', score: 9, max: 10, date: '2027-01-11' }), /source/);
  assert.throws(() => addGrade(rec, { subject: 'math', category: 'daily', score: 4, max: 5, date: '2027-01-11', source: { kind: 'check', ref: { date: '2027-01-11', subject: 'math' } } }), /not found/);
  rec.days.push({ date: '2027-01-11', results: { math: { check: 80, items: ['q1', 'q2', 'q3', 'q4', 'q5'] } } });
  addGrade(rec, { subject: 'math', category: 'daily', title: 'check', score: 4, max: 5, date: '2027-01-11', source: { kind: 'check', ref: { date: '2027-01-11', subject: 'math' } } });
  assert.equal(subjectGrade(rec, 'math').pct, 80); assert.match(subjectGrade(rec, 'math').flag, /renormalised/);
  assert.throws(() => addGrade(rec, { subject: 'math', category: 'daily', score: 6, max: 5, date: '2027-01-11', source: { kind: 'check', ref: { date: '2027-01-11', subject: 'math' } } }), /between/);
  assert.throws(() => logTime(rec, { date: '2027-01-11', subject: 'math', minutes: 60 }), /measured/);
  assert.equal(logTime(rec, { date: '2027-01-11', subject: 'math', startedAt: '2027-01-11T09:00:00Z', endedAt: '2027-01-11T09:47:00Z' }), 47);
  assert.throws(() => addLedger(rec, { type: 'income', amount: 25, currency: 'USD', document: 'inv-1' }, { role: 'student' }), /parent/);
  assert.throws(() => addLedger(rec, { type: 'income', amount: 25, currency: 'USD' }, { role: 'parent' }), /document/);
  assert.deepEqual(ledgerTotals(rec), {});
  addLedger(rec, { date: '2027-02-01', type: 'income', amount: 25, currency: 'USD', document: 'invoice 0001', desc: 'video for a bakery' }, { role: 'parent' });
  assert.equal(ledgerTotals(rec).USD.profit, 25);
  const b = benchmarks(rec, skillmap, 3);
  assert.ok(b.filter((x) => !x.cefr).every((x) => x.status === null || typeof x.status === 'string'));
  assert.equal(b.find((x) => x.id === 'SG').status, null, 'no evidence → blank');
  // mastered = 90%+ on 3 separate days across at least 6 different questions (80% for checks before Dec 8 2026)
  addEvidence(rec, 'M8.A1', '2027-01-12', 95, 'check', ['q1', 'q2', 'q3']); addEvidence(rec, 'M8.A1', '2027-01-13', 92, 'check', ['q4', 'q5']);
  assert.equal(rec.mastery['M8.A1'].level, 'proficient', 'two days are not enough');
  addEvidence(rec, 'M8.A2', '2027-01-12', 100, 'check', ['a1', 'a2']); addEvidence(rec, 'M8.A2', '2027-01-13', 100, 'check', ['a1', 'a2']); addEvidence(rec, 'M8.A2', '2027-01-14', 100, 'check', ['a1', 'a2']);
  assert.equal(rec.mastery['M8.A2'].level, 'proficient', 'the same two questions three times do not make mastery');
  addEvidence(rec, 'M8.A1', '2027-01-14', 85, 'check', ['q6', 'q7']);
  assert.equal(rec.mastery['M8.A1'].level, 'learning', 'since Dec 8 2026 a check under 90% does not count toward mastery');
  addEvidence(rec, 'M8.A1', '2027-01-15', 90, 'check', ['q6', 'q7']);
  assert.equal(rec.mastery['M8.A1'].level, 'mastered');
  assert.notEqual(benchmarks(rec, skillmap, 3).find((x) => x.id === 'SG').status, null);
});

test('6. noindex, login-protected, and one student can never read another student\'s data', async () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  assert.match(html, /<meta name="robots" content="noindex, nofollow, noarchive">/);
  assert.doesNotMatch(html, /google-analytics|gtag\(|googletagmanager|plausible|clarity\.ms/i, 'no third-party analytics');
  const s = store(), a = await admin(s);
  const A = await s.createStudent(a), B = await s.createStudent(a);
  const sa = (await s.activate(A.num, A.setupCode, '111111')).session;
  const sb = (await s.activate(B.num, B.setupCode, '222222')).session;
  await s.update(sa, (r) => { r.profile = { secret: 'A only' }; });
  await assert.rejects(s.load(null), /no access/);
  await assert.rejects(s.login(A.num, '222222'), /wrong/);                       // B's PIN can't open A
  await assert.rejects(s.login(A.num, A.setupCode), /wrong/);                    // setup code is one-time
  await assert.rejects(s.activate(A.num, A.setupCode, '333333'), /not available/);
  await assert.rejects(s.save(sb, { num: A.num }), /another student/);           // B can't write A
  const forged = { ...sb, num: A.num };                                          // B forges A's number with B's key
  await assert.rejects(s.load(forged));                                          // AES-GCM decryption fails
  const raw = JSON.stringify(await s.kv.get('v:' + A.num));
  assert.doesNotMatch(raw, /A only/, 'stored data is ciphertext');
  const list = await s.listStudents(a);
  assert.deepEqual(Object.keys(list[0]).sort(), ['created', 'lastActive', 'num', 'parentLinked', 'status']);
  await assert.rejects(s.load(a), /no access/, 'admin cannot read profiles');
  await assert.rejects(s.listStudents(sa), /admin only/);
  // PIN reset: admin issues a reset code, the new PIN needs the parent code too
  const { resetCode } = await s.adminResetPin(a, A.num);
  const pcode = (await s.reg()).students[A.num].parent; assert.ok(pcode);
});

test('AI lessons are only shown if they pass the skill-map check', () => {
  const good = { skill: 'M8.A1', title: 'Balancing film budgets', hook: 'film budgets', explain: 'An equation is a balance used for film budgets.', example: '2x+3=x+9 → x=6', stretch: 'x/2+3=x−1',
    practice: Array.from({ length: 5 }, (_, i) => ({ q: 'q' + i, o: ['a', 'b', 'c', 'd'], a: i % 4, why: 'w' })) };
  assert.equal(validateLesson(good, { skill: 'M8.A1', hook: 'film budgets and how creators earn' }, skillmap).ok, true);
  const bad = { ...good, skill: 'M9.ZZ', explain: 'see https://x.y and send me a photo' };
  const v = validateLesson(bad, { skill: 'M8.A1', hook: 'film budgets' }, skillmap);
  assert.equal(v.ok, false); assert.ok(v.errors.length >= 3);
});

test('7. curated lessons: every lesson passes the answer checks, and outline weeks use them', async () => {
  const { buildIndex } = await import('../../tools/academy/build-lessons.mjs');
  const { skills, errors } = buildIndex();
  assert.deepEqual(errors, [], 'no lesson problems');
  const index = J('../content/lessons/index.json');
  assert.deepEqual(Object.keys(index.skills).sort(), Object.keys(skills).sort(), 'index.json is up to date (run tools/academy/build-lessons.mjs)');
  const rec = sampleRecord();
  const plan = buildPlan(rec, cur, '2027-02-09');        // week 6, day 2 (a finance day)
  assert.equal(plan.week, 6); assert.equal(plan.day, 2);
  // part B of the Dec 20 2026 audit: week 6's money block also teaches EF8.1 (planning) once its lesson is written
  const want = { math: 'M8.N1', english: 'E8.INFO', science: 'S8.ELE', world: 'W8.IND', finance: ['F8.5', 'EF8.1'], studio: 'AI8.4' };
  for (const [subj, id] of Object.entries(want)) {
    const b = plan.blocks.find((x) => x.subject === subj);
    assert.ok(b, `${subj} block planned`); assert.ok(b.curated, `${subj} is curated`); assert.deepEqual(b.skills8, [].concat(id));
    for (const x of [].concat(id)) assert.ok(index.skills[x], `${x} has a written lesson`);
  }
});

test('8. two devices: a parent reset on one device survives a merge with the other device\'s older copy', async () => {
  const { mergeRecords } = await import('../js/sync.js');
  const { masteryLevel } = await import('../js/engine/records.js');
  const phone = { updatedAt: '2026-12-05T19:00:00Z', mastery: { 'W7.G1': { level: 'mastered', evidence: [{ date: '2026-12-04', pct: 100, source: 'baseline' }] } },
    baseline: { sections: { world: { startedAt: '2026-12-04T20:22:00Z', pos: 27 }, math: { startedAt: '2026-12-01T14:00:00Z', submittedAt: '2026-12-01T15:00:00Z' } }, responses: { w01: '1', m01: '2' }, mainDoneAt: '2026-12-04T21:00:00Z', done: true, report: { at: '2026-12-04T21:05:00Z', old: true } } };
  const computer = { updatedAt: '2026-12-05T18:00:00Z', mastery: { 'W7.G1': { level: 'none', evidence: [] } },
    baseline: { sections: { math: { startedAt: '2026-12-01T14:00:00Z', submittedAt: '2026-12-01T15:00:00Z' } }, responses: { m01: '2' }, form: { world: 'B' }, done: false, report: { at: '2026-12-05T18:00:00Z', old: false },
      resets: [{ section: 'world', form: 'A', next: 'B', at: '2026-12-05T18:00:00Z', responses: { w01: '1' }, skills: ['W7.G1'] }] } };
  const m = mergeRecords(phone, computer, masteryLevel);       // the phone saved last, with its stale copy
  assert.equal(m.baseline.sections.world, undefined, 'old attempt stays removed');
  assert.equal(m.baseline.responses.w01, undefined, 'old answers stay removed');
  assert.equal(m.baseline.responses.m01, '2');
  assert.equal(m.baseline.form.world, 'B');
  assert.equal(m.baseline.done, false); assert.equal(m.baseline.mainDoneAt, undefined);
  assert.equal(m.baseline.report.old, false, 'the report computed after the reset wins');
  assert.equal(m.mastery['W7.G1'].evidence.length, 0, 'withdrawn baseline evidence does not come back');
  // once retaken, the new attempt is kept
  m.baseline.sections.world = { startedAt: '2026-12-05T20:00:00Z', form: 'B', pos: 3 }; m.baseline.responses.wb01 = '2'; m.updatedAt = '2026-12-05T20:01:00Z';
  const m2 = mergeRecords(computer, m, masteryLevel);
  assert.equal(m2.baseline.sections.world.pos, 3); assert.equal(m2.baseline.responses.wb01, '2');
});

test('9. placement moves up or down a grade until the solid level is found, and flags gaps from grade or age', async () => {
  const P = await import('../js/engine/placement.js');
  const run = (settings, results) => { const st = { start: P.startLevel(settings), levels: {}, order: [] }; for (;;) { const r = P.step(st); if (r.done) return { ...st, solid: r.solid }; st.levels[r.next] = results(r.next); st.order.push(r.next); } };
  const up = run({ grade: '8', ageRange: '13' }, (g) => (g <= 8 ? 4 : 1));
  assert.deepEqual(up.order, [7, 8, 9]); assert.equal(up.solid, 8);
  const down = run({ grade: '8', ageRange: '13' }, (g) => (g <= 5 ? 3 : 1));
  assert.deepEqual(down.order, [7, 6, 5]); assert.equal(down.solid, 5);
  assert.ok(P.placementFlags('Math', 5, { grade: '8', ageRange: '13' }).length >= 1, 'start grade 6 vs entered 8 is flagged');
  const younger = run({ grade: '9', ageRange: '8' }, (g) => (g <= 2 ? 4 : 0));     // a wrong grade entered: age wins as the start
  assert.equal(younger.order[0], 2); assert.equal(younger.solid, 2);
  const none = run({ grade: '0', ageRange: '5' }, () => 0);
  assert.equal(none.solid, -1);
  const top = run({ grade: '12', ageRange: '17' }, () => 4);
  assert.equal(top.solid, 12);
});

test('10. placement covers math, reading, science and world, grades K–12, 4 questions each, and every private key matches its public hash', async () => {
  const P = await import('../js/engine/placement.js');
  const { answerHash } = await import('../js/crypto.js');
  for (const subj of ['math', 'reading', 'science', 'world']) {
    assert.ok(P.PL_SUBJECTS.includes(subj), subj + ' is offered'); assert.ok(P.PL_LABEL[subj], subj + ' has a label for the parent flags');
    for (let g = 0; g <= 12; g++) {
      const list = tests.placement[subj]?.[g]; assert.equal(list?.length, 4, `${subj} grade ${g}`);
      for (const it of list) { assert.equal(it.skill, `PL.${subj}.${g}`); assert.ok(it.h?.length, it.id + ' has a hash'); assert.equal(it.a, undefined, 'no answer in the public file'); }
    }
  }
  if (!process.env.BASELINE_SRC) return;
  const S = await import(pathToFileURL(process.env.BASELINE_SRC).href);
  for (const [subj, lv] of Object.entries(S.placement)) for (const [g, list] of Object.entries(lv)) for (const x of list) {
    const pub = tests.placement[subj][g].find((it) => it.id === x[0]);
    const val = x[2] === 'mc' ? String(pub.o.indexOf(x[4][x[5]])) : canonNum(x[5][0]);
    assert.ok(pub.h.includes(await answerHash(tests.salt, x[0], val)), x[0] + ': private key matches the public hash');
  }
});

test('11. Spanish placement: math, science and world have Spanish text with the same ids, keys and option order, and a Spanish student sees it', async () => {
  const P = await import('../js/engine/placement.js');
  for (const subj of ['math', 'science', 'world']) for (let g = 0; g <= 12; g++) for (const it of tests.placement[subj][g]) {
    assert.ok(it.es?.q?.trim(), it.id + ' has Spanish text');
    if (it.type === 'mc') { assert.equal(it.es.o?.length, it.o.length, it.id + ': one Spanish option per option'); assert.equal(new Set(it.es.o).size, it.o.length, it.id + ': Spanish options differ'); }
    else assert.equal(it.es.o, undefined, it.id + ': no options on a number question');
  }
  const set = tests.placement.science[3], es = P.localItems(set, 'es'), en = P.localItems(set, 'en');
  assert.deepEqual(en, set, 'English student: unchanged');
  es.forEach((it, k) => { assert.equal(it.id, set[k].id); assert.deepEqual(it.h, set[k].h, 'same answer hashes'); assert.equal(it.q, set[k].es.q); });
  if (!process.env.BASELINE_SRC) return;
  // the Spanish option at each position is the translation of the English option at that position
  const S = await import(pathToFileURL(process.env.BASELINE_SRC).href);
  for (const [subj, lv] of Object.entries(S.placement)) for (const [g, list] of Object.entries(lv)) for (const x of list) {
    const tr = S.placementEs?.[x[0]]; if (!tr) continue;
    const pub = tests.placement[subj][g].find((it) => it.id === x[0]);
    if (x[2] === 'mc') pub.o.forEach((o, k) => assert.equal(pub.es.o[k], tr[1][x[4].indexOf(o)], `${x[0]} option ${k}`));
    if (x[2] === 'mc') assert.equal(pub.es.o[pub.o.indexOf(x[4][x[5]])], tr[1][x[5]], x[0] + ': the right answer is the same in Spanish');
  }
});

test('12. languages: primary language from home languages, screen language and country; a Spanish speaker is placed in Spanish reading and in English as a second language', async () => {
  const Lg = await import('../js/engine/language.js');
  // Jake: English at home and on screen, in the US → English primary, no change to his placement subjects
  const jake = { homeLangs: ['en', 'ht'], uiLang: 'en', country: 'US', learnLangs: ['fr', 'es'] };
  assert.equal(Lg.langProfile(jake).primary, 'en');
  assert.deepEqual(Lg.placementSubjects(jake, tests.placement), ['math', 'reading', 'science', 'world']);
  // Spanish at home and on screen → Spanish primary, English second; both reading banks, Spanish first
  const ana = { homeLangs: ['es'], uiLang: 'es', country: 'DO' };
  assert.deepEqual(Lg.langProfile(ana), { primary: 'es', secondary: ['en'], country: 'DO', home: ['es'], ui: 'es' });
  assert.deepEqual(Lg.placementSubjects(ana, tests.placement), ['math', 'esreading', 'reading', 'science', 'world']);
  assert.ok(Lg.englishIsSecond(ana)); assert.ok(!Lg.englishIsSecond(jake));
  // screen in English but Spanish at home in a Spanish-speaking country → still Spanish primary
  assert.equal(Lg.langProfile({ homeLangs: ['es'], uiLang: 'en', country: 'MX' }).primary, 'es');
  // two home languages: the one spoken where the student lives wins when the screen language is neither
  assert.equal(Lg.langProfile({ homeLangs: ['en', 'es'], uiLang: 'fr', country: 'CO' }).primary, 'es');
  // the Spanish reading bank: K–12, 4 per grade, Spanish text, hashes only
  for (let g = 0; g <= 12; g++) {
    const list = tests.placement.esreading?.[g]; assert.equal(list?.length, 4, `esreading grade ${g}`);
    for (const it of list) { assert.equal(it.skill, `PL.esreading.${g}`); assert.ok(it.h?.length); assert.equal(it.a, undefined); assert.match(it.q, /[áéíóúñ¿«]|\b(el|la|los|las|de|un|una|es)\b/i, it.id + ' is in Spanish'); }
  }
  if (!process.env.BASELINE_EXTRA) return;
  const { answerHash } = await import('../js/crypto.js');
  for (const f of process.env.BASELINE_EXTRA.split(',')) {
    const E = await import(pathToFileURL(f).href);
    for (const [subj, lv] of Object.entries(E.placement)) for (const [g, list] of Object.entries(lv)) for (const x of list) {
      const pub = tests.placement[subj][g].find((it) => it.id === x[0]);
      const val = x[2] === 'mc' ? String(pub.o.indexOf(x[4][x[5]])) : canonNum(x[5][0]);
      assert.ok(pub.h.includes(await answerHash(tests.salt, x[0], val)), x[0] + ': private key matches the public hash');
    }
  }
});

test('13. English reading for a Spanish speaker stays in English (it measures English), with a Spanish line that only says what to do, and starts a grade lower', async () => {
  const P = await import('../js/engine/placement.js');
  for (let g = 0; g <= 12; g++) for (const it of tests.placement.reading[g]) {
    assert.equal(it.es, undefined, it.id + ': the English-reading question is never translated');
    assert.ok(it.help?.es?.trim(), it.id + ' has a Spanish line saying what to do');
    assert.match(it.help.es, /[áéíóúñ¿«]|\b(el|la|lee|elige|en|que)\b/i, it.id + ': the help line is in Spanish');
    assert.match(it.help.es, /inglés|inglesa|«/, it.id + ': the help line points to the English text instead of translating it');
  }
  const set = tests.placement.reading[4], es = P.localItems(set, 'es'), en = P.localItems(set, 'en');
  assert.deepEqual(en, set, 'English student: unchanged, no Spanish line');
  es.forEach((it, k) => { assert.equal(it.q, set[k].q, 'question stays English'); assert.deepEqual(it.o, set[k].o, 'options stay English, same order'); assert.deepEqual(it.h, set[k].h); assert.equal(it.help, set[k].help.es); assert.equal(it.lang, 'en'); });
  // the Spanish-language-arts bank and the other subjects are unaffected by the help line
  for (const subj of ['math', 'science', 'world', 'esreading']) for (const lv of Object.values(tests.placement[subj] || {})) for (const it of lv) assert.equal(it.help, undefined, it.id);
  // start: one grade lower than usual for English as a second language, unchanged for an English speaker
  const ana = { grade: '4', ageRange: '9', homeLangs: ['es'], uiLang: 'es', country: 'DO' }, jake = { grade: '8', ageRange: '13', homeLangs: ['en'], uiLang: 'en', country: 'US' };
  assert.equal(P.startLevel(ana, 'math'), 3); assert.equal(P.startLevel(ana, 'esreading'), 3); assert.equal(P.startLevel(ana, 'reading'), 2);
  assert.equal(P.startLevel(jake, 'reading'), 7); assert.equal(P.startLevel(jake), 7);
  assert.equal(P.startLevel({ grade: 'K', homeLangs: ['es'], uiLang: 'es' }, 'reading'), 0, 'never below K');
  if (!process.env.BASELINE_SRC) return;
  // no help line names the right option
  const S = await import(pathToFileURL(process.env.BASELINE_SRC).href);
  for (const [g, list] of Object.entries(S.placement.reading)) for (const x of list) if (x[2] === 'mc' && x[4][x[5]].length >= 3) assert.ok(!S.placementEsHelp[x[0]].toLowerCase().includes(x[4][x[5]].toLowerCase()), x[0] + ': the help line does not give the answer');
});

test('14. each subject has its own grade: below 8th grade the plan comes from the K–12 map (no 8th-grade weeks or stretch); Spanish speakers get Spanish language arts and English as a second language every day', async () => {
  const G = await import('../js/engine/grades.js');
  const K = J('../content/k12/skills.json'), lessons = J('../content/lessons/index.json');
  const mk = (ans, more = {}) => ({ settings: settingsFromAnswers({ days: ['1', '2', '3', '4', '5'], hours: '4.5', devices: ['phone'], learnLangs: [], ...ans }), startDate: '2027-01-04', days: [], adaptLog: [], flags: [], mastery: {}, adapt: newAdaptState(), ...more });
  const ctx = { k12: K, lessons };
  // Jake-like 8th grader: unchanged 8th-grade program (no map blocks, stretch kept, studio and finance kept)
  const jake = mk({ grade: '8', ageRange: '13', country: 'US', homeLangs: ['en'], uiLang: 'en', learnLangs: ['fr'] });
  const pj = buildPlan(jake, cur, '2027-01-12', ctx);
  assert.ok(pj.blocks.every((b) => !b.k12), 'no K–12 map blocks for an 8th grader');
  assert.ok(pj.blocks.some((b) => b.stretch)); assert.ok(pj.blocks.some((b) => b.subject === 'studio')); assert.ok(pj.blocks.some((b) => b.subject === 'finance'));
  assert.ok(!pj.blocks.some((b) => b.subject === 'lengua'));
  // a Spanish-speaking 4th grader, English reading placed at grade 3
  const ana = mk({ grade: '4', ageRange: '9', country: 'DO', homeLangs: ['es'], uiLang: 'es' }, { placement: { reading: { done: 'x', solid: 2, startGrade: 3 } } });
  for (const date of ['2027-01-11', '2027-01-12', '2027-01-13', '2027-01-14', '2027-01-15']) {
    const p = buildPlan(ana, cur, date, ctx), by = Object.fromEntries(p.blocks.map((b) => [b.subject, b]));
    assert.ok(p.minutes >= 270 && p.blocks.reduce((a, b) => a + b.minutes, 0) >= 270, '4.5 h minimum');
    for (const s of ['math', 'lengua', 'english', 'science', 'world']) { assert.ok(by[s]?.minutes >= 30, s + ' every day, 30+ min'); assert.ok(by[s].k12?.skill, s + ' has a K–12 skill'); }
    assert.ok(p.blocks.every((b) => !b.stretch && !b.stretchExtra && !b.skills8?.some((id) => /^[A-Z]+8\./.test(id))), 'no 8th-grade stretch or lessons');
    assert.ok(!by.studio && !by.finance, 'no 8th-grade studio or money units');
    assert.ok(p.blocks.every((b) => !b.k12 || !b.parts.some((x) => x.part === 'stretch')), 'no stretch slot in a map block');
    assert.notEqual(p.choice.kind, 'stretch', 'never asked to pick a stretch challenge that does not exist');
    assert.equal(by.math.k12.grade, 4); assert.equal(K.skills[by.math.k12.skill].grade, 4); assert.equal(K.skills[by.math.k12.skill].subject, 'math');
    assert.equal(by.english.k12.grade, 3, 'English as a second language at the grade its placement found'); assert.equal(by.english.k12.source, 'placement');
    assert.equal(by.lengua.k12.grade, 4); assert.equal(K.skills[by.lengua.k12.skill].subject, 'english', 'Spanish language arts teaches the language-arts skills');
  }
  // every grade-4 skill the plan names has a Spanish name (the student reads her plan in Spanish)
  for (const sk of Object.values(K.skills)) if (sk.grade >= 3 && sk.grade <= 5) assert.ok(sk.name.es?.trim(), sk.id + ' has a Spanish name');
  // the parent's choice wins over placement and setup
  ana.settings.gradeBySubject = { math: '3' };
  assert.deepEqual(G.planGrade(ana, 'math'), { grade: 3, source: 'parent' });
  assert.equal(buildPlan(ana, cur, '2027-01-11', ctx).blocks.find((b) => b.subject === 'math').k12.grade, 3);
  delete ana.settings.gradeBySubject;
  // a written lesson is taught first and stays until the skill is mastered (90%+ on 3 days, 6+ questions); Spanish evidence is kept apart
  // (a lesson index with only these two lessons, so this check does not depend on which real lessons are written; test 15 covers the real ones)
  const L2 = { skills: { 'M4.NF1': { subject: 'math' }, 'E4.RL1-es': { subject: 'english' } } };
  let m = buildPlan(ana, cur, '2027-01-13', { k12: K, lessons: L2 }).blocks.find((b) => b.subject === 'math');
  assert.equal(m.k12.skill, 'M4.NF1'); assert.ok(m.curated); assert.deepEqual(m.skills8, ['M4.NF1']);
  const lg = buildPlan(ana, cur, '2027-01-13', { k12: K, lessons: L2 }).blocks.find((b) => b.subject === 'lengua');
  assert.equal(lg.k12.skill, 'E4.RL1'); assert.deepEqual(lg.skills8, ['E4.RL1-es'], 'Spanish language-arts lesson file');
  addEvidence(ana, 'M4.NF1', '2027-01-13', 90, 'check', ['a', 'b', 'c', 'd', 'e']);
  m = buildPlan(ana, cur, '2027-01-14', { k12: K, lessons: L2 }).blocks.find((b) => b.subject === 'math');
  assert.equal(m.k12.skill, 'M4.NF1', 'one proficient day is not enough: the lesson stays');
  addEvidence(ana, 'M4.NF1', '2027-01-14', 100, 'check', ['f', 'g', 'h', 'i', 'j']); addEvidence(ana, 'M4.NF1', '2027-01-15', 100, 'check', ['a', 'c', 'e', 'g', 'i']);
  m = buildPlan(ana, cur, '2027-01-18', { k12: K, lessons: L2 }).blocks.find((b) => b.subject === 'math');
  assert.notEqual(m.k12.skill, 'M4.NF1', 'moves on once mastered (90%+ on 3 days, 6+ different questions)');
  addEvidence(ana, G.evidenceKey('lengua', 'E4.RL1'), '2027-01-13', 90, 'check', ['a']);
  assert.equal(G.skillStatus(ana, K, 'E4.RL1'), null, 'Spanish evidence does not count as English');
  // an 8th grader placed at grade 6 in math gets grade-6 math from the map, the rest of the 8th-grade program unchanged
  const mixed = mk({ grade: '8', ageRange: '13', country: 'US', homeLangs: ['en'], uiLang: 'en' }, { placement: { math: { done: 'x', solid: 5, startGrade: 6 } } });
  const L6 = { skills: { ...lessons.skills, [G.gradeSkills(K, 'math', 6)[0].id]: { subject: 'math' } } };
  const pm = buildPlan(mixed, cur, '2027-01-12', { k12: K, lessons: L6 }), mb = pm.blocks.find((b) => b.subject === 'math'), eb = pm.blocks.find((b) => b.subject === 'english');
  assert.equal(mb.k12.grade, 6); assert.ok(!mb.stretch); assert.ok(!eb.k12 && eb.stretch, 'English keeps the 8th-grade week');
  // owner, Dec 9 2026: an 8th grader placed at a grade whose lessons are not written yet (English 12, science 7) keeps
  // the written 8th-grade course for that subject — never a 'lesson being written' card (grade-7 science has lessons
  // since PR #312 and grade-7 world since PR #340, so the unwritten grades used here are English 12, world 10 and science 10)
  const jk = mk({ grade: '8', ageRange: '13', country: 'US', homeLangs: ['en'], uiLang: 'en' }, { placement: { reading: { done: 'x', solid: 11, startGrade: 12 }, world: { done: 'x', solid: 9, startGrade: 10 }, science: { done: 'x', solid: 9, startGrade: 10 } }, startDate: '2026-11-30' });
  const pk = buildPlan(jk, cur, '2026-12-09', ctx);
  for (const k of ['english', 'world', 'science']) { const b = pk.blocks.find((x) => x.subject === k); assert.ok(!b.k12 && b.title && b.core, `${k}: the 8th-grade lesson, not an empty K–12 card`); }
  assert.ok(pk.notes.some((n) => /grade 12; the grade-12 lessons are not written yet/.test(n)), 'the plan says why');
  const young4 = buildPlan(ana, cur, '2027-01-12', ctx).blocks.find((b) => b.subject === 'science');
  assert.ok(young4.k12, 'a 4th grader is never put on the 8th-grade course');
  assert.equal(G.programGrade(ana), 4); assert.equal(G.programGrade(mk({ ageRange: '13' })), 8, 'no grade entered → 8');
});

test('15. grade-4 math lessons (build plan item 4): written in English, French, Kreyòl and Spanish, answer-checked, and taught in the K–12 order until mastered', async () => {
  const G = await import('../js/engine/grades.js');
  const K = J('../content/k12/skills.json'), lessons = J('../content/lessons/index.json');
  const written = Object.keys(lessons.skills).filter((id) => K.skills[id]?.grade === 4 && K.skills[id]?.subject === 'math');
  assert.equal(written.length, 12, 'all 12 grade-4 math skills have a curated lesson');
  assert.deepEqual(written.sort(), G.gradeSkills(K, 'math', 4).map((s) => s.id).sort(), 'every grade-4 math skill of the K–12 map');
  for (const id of written) {
    const les = J(`../content/lessons/${id}.json`);
    assert.equal(les.subject, 'math');
    for (const f of ['title', 'explain', 'goals']) for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(les[f][l]?.length, `${id} ${f} in ${l}`);
    for (const p of les.practice) { for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(p.q[l]?.trim() && p.why[l]?.trim(), `${id}: every practice item in ${l}`); if (p.type === 'num') assert.ok(p.calc !== undefined, `${id}: every typed answer has an independent calculation`); }
    assert.ok(!/draw|print|dessine|imprime|desine|enprime|dibuj|imprim/i.test(JSON.stringify(les).replace(/(do not|you do not|pas besoin de|ou pa bezwen|no hace falta) (need to )?(draw|le dessiner|desine l|dibujarlo)/gi, '')), `${id}: no answer needs drawing or printing`);
  }
  // a Spanish-speaking 4th grader gets the written lessons in the map's teaching order, each until proficient
  const mk = (ans, more = {}) => ({ settings: settingsFromAnswers({ days: ['1', '2', '3', '4', '5'], hours: '4.5', devices: ['phone'], learnLangs: [], ...ans }), startDate: '2027-01-04', days: [], adaptLog: [], flags: [], mastery: {}, adapt: newAdaptState(), ...more });
  const ana = mk({ grade: '4', ageRange: '9', country: 'DO', homeLangs: ['es'], uiLang: 'es' });
  const order = G.gradeSkills(K, 'math', 4).map((s) => s.id).filter((id) => written.includes(id));
  let date = new Date('2027-01-11T12:00:00Z');
  for (const id of order) {
    for (let k = 0; k < 3; k++) {     // each lesson stays until mastered: 90%+ on 3 days, 6+ different questions
      const day = date.toISOString().slice(0, 10), m = buildPlan(ana, cur, day, { k12: K, lessons }).blocks.find((b) => b.subject === 'math');
      assert.equal(m.k12.skill, id, `taught in order, day ${k + 1} of the lesson`); assert.ok(m.curated); assert.deepEqual(m.skills8, [id]); assert.ok(!m.stretch, 'no 8th-grade stretch in the plan');
      addEvidence(ana, id, day, 90, 'check', ['a', 'b', 'c', 'd', 'e'].map((x) => x + k));
      date = new Date(date.getTime() + 86400000); if (date.getUTCDay() === 6) date = new Date(date.getTime() + 2 * 86400000);
    }
  }
});

test('16. grade-4 Spanish language arts (build plan item 5): lessons on Spanish texts (<skill>-es.json), instructions in all four languages, the Spanish texts never translated, taught in the K–12 order and kept apart from English', async () => {
  const G = await import('../js/engine/grades.js');
  const K = J('../content/k12/skills.json'), lessons = J('../content/lessons/index.json');
  const written = Object.keys(lessons.skills).filter((id) => id.endsWith('-es'));
  assert.ok(written.length >= 10, 'all grade-4 Spanish language-arts lessons are written (RL1–RL3, RI1, RI2, W1, W2, L1, V1, R1)');
  for (const id of written) {
    const les = J(`../content/lessons/${id}.json`), sk = K.skills[les.skill];
    assert.equal(id, les.skill + '-es'); assert.equal(les.lang, 'es'); assert.equal(lessons.skills[id].lang, 'es');
    assert.ok(sk && sk.subject === 'english' && les.subject === 'english', `${id}: a language-arts skill of the K–12 map`);
    for (const f of ['title', 'explain', 'goals']) for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(les[f][l]?.length, `${id} ${f} in ${l}`);
    for (const [k, p] of les.practice.entries()) {
      for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(p.q[l]?.trim() && p.why[l]?.trim(), `${id}: every practice item in ${l}`);
      // the Spanish text being read (in «…») is the same in every language: it is what the lesson teaches
      const quotes = (s) => (s.match(/«[^»]*»/g) || []).join('|');
      for (const l of ['en', 'fr', 'ht']) assert.equal(quotes(p.q[l]), quotes(p.q.es), `${id} item ${k + 1}: Spanish text kept in ${l}`);
    }
    assert.ok(!/draw|print|dessine|imprime|desine|enprime|dibuj|imprim/i.test(JSON.stringify(les)), `${id}: no answer needs drawing or printing`);
  }
  // a Spanish-speaking 4th grader gets them in the map's teaching order, each until proficient, with evidence under es:<skill>
  const mk = (ans, more = {}) => ({ settings: settingsFromAnswers({ days: ['1', '2', '3', '4', '5'], hours: '4.5', devices: ['phone'], learnLangs: [], ...ans }), startDate: '2027-01-04', days: [], adaptLog: [], flags: [], mastery: {}, adapt: newAdaptState(), ...more });
  const ana = mk({ grade: '4', ageRange: '9', country: 'DO', homeLangs: ['es'], uiLang: 'es' }, { placement: { reading: { done: 'x', solid: 3, startGrade: 4 } } });
  const order = G.gradeSkills(K, 'english', 4).map((s) => s.id).filter((s) => written.includes(s + '-es'));
  assert.deepEqual(order.slice(0, 10), ['E4.RL1', 'E4.RL2', 'E4.RL3', 'E4.RI1', 'E4.RI2', 'E4.W1', 'E4.W2', 'E4.L1', 'E4.V1', 'E4.R1'], 'every grade-4 skill of the teaching order has its Spanish lesson');
  assert.deepEqual(G.gradeSkills(K, 'english', 4).map((s) => s.id).filter((s) => !written.includes(s + '-es')), [], 'no grade-4 language-arts skill is left without a Spanish lesson');
  let date = new Date('2027-01-11T12:00:00Z');
  for (const sid of order) {
    for (let k = 0; k < 3; k++) {     // each lesson stays until mastered: 90%+ on 3 days, 6+ different questions
      const day = date.toISOString().slice(0, 10), p = buildPlan(ana, cur, day, { k12: K, lessons });
      const lg = p.blocks.find((b) => b.subject === 'lengua'), en = p.blocks.find((b) => b.subject === 'english');
      assert.equal(lg.k12.skill, sid, `taught in order, day ${k + 1} of the lesson`); assert.ok(lg.curated); assert.deepEqual(lg.skills8, [sid + '-es']);
      assert.ok(!(en.skills8 || []).some((x) => x.endsWith('-es')), 'English as a second language never gets a Spanish-text lesson');
      addEvidence(ana, G.evidenceKey('lengua', sid), day, 90, 'check', ['a', 'b', 'c', 'd', 'e'].map((x) => x + k));
      assert.equal(G.skillStatus(ana, K, sid), null, 'Spanish evidence does not count for the English skill');
      date = new Date(date.getTime() + 86400000); if (date.getUTCDay() === 6) date = new Date(date.getTime() + 2 * 86400000);
    }
  }
  // an English-speaking 4th grader never gets a Spanish-text lesson
  const ben = mk({ grade: '4', ageRange: '9', country: 'US', homeLangs: ['en'], uiLang: 'en' });
  const pb = buildPlan(ben, cur, '2027-01-12', { k12: K, lessons });
  assert.ok(!pb.blocks.some((b) => b.subject === 'lengua')); assert.ok(!pb.blocks.some((b) => (b.skills8 || []).some((x) => x.endsWith('-es'))));
  // practice item ids of a Spanish-text lesson differ from the English lesson of the same skill (mastery counts different questions)
  const app = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
  assert.ok(app.includes("`les:${les.skill}${les.lang === 'es' ? '-es' : ''}:${k}`"), 'Spanish-text lesson items have their own ids');
});

test('17. grade-4 English language arts (build plan item 5): lessons on English texts, instructions in all four languages, the English texts never translated, taught in the K–12 order to English speakers and to students of English as a second language', async () => {
  const G = await import('../js/engine/grades.js');
  const K = J('../content/k12/skills.json'), lessons = J('../content/lessons/index.json');
  const written = Object.keys(lessons.skills).filter((id) => K.skills[id]?.grade === 4 && K.skills[id]?.subject === 'english');
  assert.ok(written.length >= 10, 'every grade-4 English language-arts skill has its lesson (RL1–RL3, RI1, RI2, W1, W2, L1, V1, R1)');
  for (const id of written) {
    const les = J(`../content/lessons/${id}.json`);
    assert.equal(les.skill, id); assert.equal(les.subject, 'english'); assert.equal(les.lang, undefined, `${id}: an English-text lesson has no "lang"`);
    for (const f of ['title', 'explain', 'goals']) for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(les[f][l]?.length, `${id} ${f} in ${l}`);
    for (const [k, p] of les.practice.entries()) {
      for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(p.q[l]?.trim() && p.why[l]?.trim(), `${id}: every practice item in ${l}`);
      // the English text being read (in “…”) is the same in every language: it is what the lesson teaches
      const quotes = (s) => (s.match(/“[^”]*”/g) || []).join('|');
      for (const l of ['fr', 'ht', 'es']) assert.equal(quotes(p.q[l]), quotes(p.q.en), `${id} item ${k + 1}: English text kept in ${l}`);
    }
    assert.ok(!/draw|print|dessine|imprime|desine|enprime|dibuj|imprim/i.test(JSON.stringify(les)), `${id}: no answer needs drawing or printing`);
  }
  const order = G.gradeSkills(K, 'english', 4).map((s) => s.id).filter((s) => written.includes(s));
  assert.deepEqual(order.slice(0, 10), ['E4.RL1', 'E4.RL2', 'E4.RL3', 'E4.RI1', 'E4.RI2', 'E4.W1', 'E4.W2', 'E4.L1', 'E4.V1', 'E4.R1'], 'written in the teaching order');
  assert.deepEqual(G.gradeSkills(K, 'english', 4).map((s) => s.id).filter((s) => !written.includes(s)), [], 'no grade-4 English language-arts skill is left without its lesson');
  const mk = (ans, more = {}) => ({ settings: settingsFromAnswers({ days: ['1', '2', '3', '4', '5'], hours: '4.5', devices: ['phone'], learnLangs: [], ...ans }), startDate: '2027-01-04', days: [], adaptLog: [], flags: [], mastery: {}, adapt: newAdaptState(), ...more });
  // an English-speaking 4th grader and a Spanish speaker whose English as a second language is placed at grade 4 both get them in order, each until proficient
  const ben = mk({ grade: '4', ageRange: '9', country: 'US', homeLangs: ['en'], uiLang: 'en' });
  const ana = mk({ grade: '4', ageRange: '9', country: 'DO', homeLangs: ['es'], uiLang: 'es' }, { placement: { reading: { done: 'x', solid: 3, startGrade: 4 } } });
  for (const rec of [ben, ana]) {
    let date = new Date('2027-01-11T12:00:00Z');
    for (const sid of order) for (let k = 0; k < 3; k++) {     // each lesson stays until mastered: 90%+ on 3 days, 6+ different questions
      const day = date.toISOString().slice(0, 10), p = buildPlan(rec, cur, day, { k12: K, lessons });
      const en = p.blocks.find((b) => b.subject === 'english');
      assert.equal(en.k12.grade, 4); assert.equal(en.k12.skill, sid, `taught in order, day ${k + 1} of the lesson`); assert.ok(en.curated); assert.deepEqual(en.skills8, [sid], 'the English-text lesson, never the Spanish one');
      if (rec === ana) assert.ok(p.blocks.find((b) => b.subject === 'lengua').skills8.every((x) => x.endsWith('-es')), 'Spanish language arts keeps its Spanish-text lessons');
      addEvidence(rec, G.evidenceKey('english', sid), day, 90, 'check', ['a', 'b', 'c', 'd', 'e'].map((x) => x + k));
      date = new Date(date.getTime() + 86400000); if (date.getUTCDay() === 6) date = new Date(date.getTime() + 2 * 86400000);
    }
  }
});

test('18. mastery at 90% (owner, Dec 8 2026): a K–12 lesson stays until 90%+ on 3 separate days across 6+ different questions; the 8th-grade program uses 90% for checks from Dec 8 2026 and keeps what was mastered before', async () => {
  const G = await import('../js/engine/grades.js');
  const { masteryLevel, K12_MASTERY_PCT } = await import('../js/engine/records.js');
  assert.equal(K12_MASTERY_PCT, 90);
  const K = J('../content/k12/skills.json'), L1 = { skills: { 'M4.NBT1': { subject: 'math' }, 'M4.OA1': { subject: 'math' } } };
  const mk = () => ({ settings: settingsFromAnswers({ grade: '4', ageRange: '9', country: 'US', homeLangs: ['en'], uiLang: 'en', days: ['1', '2', '3', '4', '5'], hours: '4.5', devices: ['phone'], learnLangs: [] }), startDate: '2027-01-04', days: [], adaptLog: [], flags: [], mastery: {}, adapt: newAdaptState() });
  const math = (rec, day) => buildPlan(rec, cur, day, { k12: K, lessons: L1 }).blocks.find((b) => b.subject === 'math').k12.skill;
  const q = (k) => ['a', 'b', 'c', 'd', 'e'].map((x) => x + k);
  // 3 days at 80–89%: under the 90% bar, never mastered; the lesson stays
  const a = mk(); ['2027-01-11', '2027-01-12', '2027-01-13'].forEach((d, k) => addEvidence(a, 'M4.NBT1', d, 80 + 4 * k, 'check', q(k)));
  assert.equal(G.skillStatus(a, K, 'M4.NBT1'), 'learning'); assert.equal(math(a, '2027-01-14'), 'M4.NBT1', '80–89% keeps the lesson');
  assert.equal(a.mastery['M4.NBT1'].level, 'learning', 'from Dec 8 2026 the general record needs 90% too');
  // 2 days at 100%: not yet; the same 5 questions on 3 days: not yet (needs 6 different questions)
  const b = mk(); addEvidence(b, 'M4.NBT1', '2027-01-11', 100, 'check', q(0)); addEvidence(b, 'M4.NBT1', '2027-01-12', 100, 'check', q(1));
  assert.equal(math(b, '2027-01-13'), 'M4.NBT1', 'two days are not enough');
  const c = mk(); for (const d of ['2027-01-11', '2027-01-12', '2027-01-13']) addEvidence(c, 'M4.NBT1', d, 100, 'check', q(0));
  assert.equal(math(c, '2027-01-14'), 'M4.NBT1', 'the same questions again do not count twice');
  // a low day in between does not erase good days; 3 days at 90%+ with 6+ questions → mastered, the next lesson starts
  const d = mk(); addEvidence(d, 'M4.NBT1', '2027-01-11', 90, 'check', q(0)); addEvidence(d, 'M4.NBT1', '2027-01-12', 60, 'check', q(1));
  addEvidence(d, 'M4.NBT1', '2027-01-13', 100, 'check', q(2)); assert.equal(math(d, '2027-01-14'), 'M4.NBT1');
  addEvidence(d, 'M4.NBT1', '2027-01-14', 90, 'check', q(3));
  assert.equal(G.skillStatus(d, K, 'M4.NBT1'), 'mastered'); assert.equal(math(d, '2027-01-15'), 'M4.OA1', 'moves on once mastered');
  // the 8th-grade program (Jake, owner Dec 8 2026 "for future work"): 90% from Dec 8 2026; earlier checks keep the 80% bar,
  // so a skill mastered before stays mastered, while a K–12 lesson needs 90% on every check
  const old3 = [{ date: '2026-12-01', pct: 80, items: q(0) }, { date: '2026-12-02', pct: 85, items: q(1) }, { date: '2026-12-03', pct: 80, items: q(2) }];
  assert.equal(masteryLevel(old3), 'mastered', 'mastered under the old rule stays mastered');
  assert.equal(masteryLevel(old3, K12_MASTERY_PCT), 'learning', 'a K–12 lesson needs 90% on every check');
  const new3 = old3.map((e, k) => ({ ...e, date: ['2026-12-08', '2026-12-09', '2026-12-10'][k] }));
  assert.equal(masteryLevel(new3), 'learning', 'from Dec 8 2026, 80–89% does not count');
  assert.equal(masteryLevel(new3.map((e) => ({ ...e, pct: 90 }))), 'mastered');
  assert.equal(masteryLevel([...old3.slice(0, 2), { date: '2026-12-08', pct: 85, items: q(2) }]), 'learning', 'an 85% check from Dec 8 does not finish an old streak');
  assert.equal(masteryLevel([...old3.slice(0, 2), { date: '2026-12-08', pct: 95, items: q(2) }]), 'mastered');
});

test('19. grade-3 English language arts (build plan item 5, for English as a second language placed one grade lower): lessons on English texts, instructions in all four languages, the English texts never translated, written and taught in the K–12 teaching order', async () => {
  const G = await import('../js/engine/grades.js');
  const K = J('../content/k12/skills.json'), lessons = J('../content/lessons/index.json');
  const written = Object.keys(lessons.skills).filter((id) => K.skills[id]?.grade === 3 && K.skills[id]?.subject === 'english');
  const teach = G.gradeSkills(K, 'english', 3).map((s) => s.id);
  assert.ok(written.length >= 9, 'the grade-3 English lessons are written (FS1, FS2, RL1, RI1, W1, W2, L1, V1, SL1)');
  for (const id of ['E3.FS1', 'E3.FS2', 'E3.RL1', 'E3.RI1', 'E3.W1', 'E3.W2', 'E3.L1', 'E3.V1', 'E3.SL1']) assert.ok(written.includes(id), `${id} is written`);
  assert.deepEqual(teach.filter((s) => !written.includes(s)), [], 'every grade-3 English skill has its lesson');
  // lessons written from Dec 12 2026 on (learning-science rule): 2–3 named review items from earlier grade-3 English lessons
  // (spaced, interleaved retrieval) and a Go-deeper advanced part
  for (const id of ['E3.L1', 'E3.V1', 'E3.SL1']) {
    const les = J(`../content/lessons/${id}.json`);
    const rev = les.practice.filter((p) => /^Review \(E3\.[A-Z]+\d — [^)]+\): /.test(p.q.en));
    assert.ok(rev.length >= 2 && rev.length <= 3, `${id}: 2–3 review items from earlier lessons`);
    for (const p of rev) {
      const src = p.q.en.match(/^Review \((E3\.[A-Z]+\d)/)[1];
      assert.ok(teach.indexOf(src) >= 0 && teach.indexOf(src) < teach.indexOf(id), `${id}: review item from an earlier lesson (${src})`);
      assert.match(p.q.fr, /^Révision \(/); assert.match(p.q.ht, /^Revizyon \(/); assert.match(p.q.es, /^Repaso \(/);
    }
    assert.ok(les.practice.length - rev.length >= 13, `${id}: 13+ new practice items`);
    assert.ok(les.advanced?.practice?.length >= 8, `${id}: advanced part`);
  }
  assert.deepEqual(teach.filter((s) => written.includes(s)), teach.slice(0, written.length), 'written in the teaching order, with no gap');
  // English basics one grade further down (build plan item 5 'ESL basics', Dec 12 2026): grade-2 English lessons (E2.*),
  // same form, written in the K–12 teaching order; each new one has 2–3 named review items from EARLIER skills
  // (grade 1 or earlier in grade 2) and a Go-deeper advanced part
  const teach2 = G.gradeSkills(K, 'english', 2).map((s) => s.id), before2 = [...G.gradeSkills(K, 'english', 1).map((s) => s.id), ...teach2];
  const written2 = Object.keys(lessons.skills).filter((id) => K.skills[id]?.grade === 2 && K.skills[id]?.subject === 'english');
  for (const id of ['E2.FS1', 'E2.FS2', 'E2.RL1', 'E2.RI1', 'E2.W1', 'E2.L1', 'E2.L2']) assert.ok(written2.includes(id), `${id} is written`);
  assert.deepEqual(teach2.filter((s) => !written2.includes(s)), [], 'every grade-2 English skill has its lesson');
  assert.deepEqual(teach2.filter((s) => written2.includes(s)), teach2.slice(0, written2.length), 'grade-2 English written in the teaching order, with no gap');
  for (const id of written2) {
    const les = J(`../content/lessons/${id}.json`);
    const rev = les.practice.filter((p) => /^Review \(E[12]\.[A-Z]+\d — [^)]+\): /.test(p.q.en));
    assert.ok(rev.length >= 2 && rev.length <= 3, `${id}: 2–3 review items from earlier skills`);
    for (const p of rev) {
      const src = p.q.en.match(/^Review \((E[12]\.[A-Z]+\d)/)[1];
      assert.ok(before2.indexOf(src) >= 0 && before2.indexOf(src) < before2.indexOf(id), `${id}: review item from an earlier skill (${src})`);
      assert.match(p.q.fr, /^Révision \(/); assert.match(p.q.ht, /^Revizyon \(/); assert.match(p.q.es, /^Repaso \(/);
    }
    assert.ok(les.practice.length - rev.length >= 13, `${id}: 13+ new practice items`);
    assert.ok(les.advanced?.practice?.length >= 8, `${id}: advanced part`);
    assert.equal(les.days.length, 5); assert.ok(les.days.every((d) => d.world?.en), `${id}: every day has a world connection`);
  }
  for (const id of [...written, ...written2]) {
    const les = J(`../content/lessons/${id}.json`);
    assert.equal(les.skill, id); assert.equal(les.subject, 'english'); assert.equal(les.lang, undefined, `${id}: an English-text lesson has no "lang"`);
    for (const f of ['title', 'explain', 'goals']) for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(les[f][l]?.length, `${id} ${f} in ${l}`);
    for (const [k, p] of les.practice.entries()) {
      for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(p.q[l]?.trim() && p.why[l]?.trim(), `${id}: every practice item in ${l}`);
      const quotes = (s) => (s.match(/“[^”]*”/g) || []).join('|');
      for (const l of ['fr', 'ht', 'es']) assert.equal(quotes(p.q[l]), quotes(p.q.en), `${id} item ${k + 1}: English text kept in ${l}`);
      if (p.type === 'num') assert.ok(p.calc !== undefined, `${id}: every typed answer has an independent calculation`);
    }
    assert.ok(!/draw|print|dessine|imprime|desine|enprime|dibuj|imprim/i.test(JSON.stringify(les)), `${id}: no answer needs drawing or printing`);
  }
  const mk = (ans, more = {}) => ({ settings: settingsFromAnswers({ days: ['1', '2', '3', '4', '5'], hours: '4.5', devices: ['phone'], learnLangs: [], ...ans }), startDate: '2027-01-04', days: [], adaptLog: [], flags: [], mastery: {}, adapt: newAdaptState(), ...more });
  // an English-speaking 3rd grader, and a Spanish-speaking 4th grader whose English as a second language is placed at grade 3
  // (DA-0004's case), both get them in order, each until mastered; the Spanish speaker keeps grade-4 Spanish language arts
  const eli = mk({ grade: '3', ageRange: '8', country: 'US', homeLangs: ['en'], uiLang: 'en' });
  const ana = mk({ grade: '4', ageRange: '9', country: 'DO', homeLangs: ['es'], uiLang: 'es' }, { placement: { reading: { done: 'x', solid: 2, startGrade: 3 } } });
  for (const rec of [eli, ana]) {
    let date = new Date('2027-01-11T12:00:00Z');
    for (const sid of teach.filter((s) => written.includes(s))) for (let k = 0; k < 3; k++) {
      const day = date.toISOString().slice(0, 10), p = buildPlan(rec, cur, day, { k12: K, lessons });
      const en = p.blocks.find((b) => b.subject === 'english');
      assert.equal(en.k12.grade, 3); assert.equal(en.k12.skill, sid, `taught in order, day ${k + 1} of the lesson`); assert.ok(en.curated); assert.deepEqual(en.skills8, [sid]);
      if (rec === ana) { const lg = p.blocks.find((b) => b.subject === 'lengua'); assert.equal(lg.k12.grade, 4); assert.ok(lg.skills8.every((x) => x.endsWith('-es')), 'Spanish language arts stays at grade 4 with its Spanish-text lessons'); }
      addEvidence(rec, G.evidenceKey('english', sid), day, 90, 'check', ['a', 'b', 'c', 'd', 'e'].map((x) => x + k));
      date = new Date(date.getTime() + 86400000); if (date.getUTCDay() === 6) date = new Date(date.getTime() + 2 * 86400000);
    }
  }
  // a Spanish-speaking 3rd grader whose English placement found grade 2: the grade-2 English lessons, in order, each until mastered
  const beto = mk({ grade: '3', ageRange: '8', country: 'DO', homeLangs: ['es'], uiLang: 'es' }, { placement: { reading: { done: 'x', solid: 1, startGrade: 2 } } });
  let d2 = new Date('2027-01-11T12:00:00Z');
  for (const sid of teach2.filter((s) => written2.includes(s))) for (let k = 0; k < 3; k++) {
    const day = d2.toISOString().slice(0, 10), p = buildPlan(beto, cur, day, { k12: K, lessons });
    const en = p.blocks.find((b) => b.subject === 'english');
    assert.equal(en.k12.grade, 2); assert.equal(en.k12.skill, sid, `grade-2 English taught in order, day ${k + 1} of the lesson`); assert.ok(en.curated);
    addEvidence(beto, G.evidenceKey('english', sid), day, 90, 'check', ['a', 'b', 'c', 'd', 'e'].map((x) => x + k));
    d2 = new Date(d2.getTime() + 86400000); if (d2.getUTCDay() === 6) d2 = new Date(d2.getTime() + 2 * 86400000);
  }
});

test('20.8th-grade weeks 6–9 (build plan item 0): each outline skill with a written lesson is taught from it, week 7 math (M8.G1), English (E8.RES), science (S8.WAV), world (W8.CIV), money (F8.4) and AI Studio (AI8.5), and week 8 math (M8.A5), English (E8.LIT, E8.CRAFT), science (S8.BIO), world (W8.MED) and money (F8.2) have their answer-checked lessons, and week 9 math (M8.S1, M8.S2), English (E8.ARG), science (S8.EAR), world (W8.C20), money (F8.3) and AI Studio (AI8.3) have their answer-checked lessons, and every outline week has its own movement routine', async () => {
  const index = J('../content/lessons/index.json');
  // lessons written for weeks 6–9 by item 0 (week 7: math M8.G1, English E8.RES, science S8.WAV, world W8.CIV, money F8.4, AI Studio AI8.5)
  for (const id of ['M8.G1', 'E8.RES', 'S8.WAV', 'W8.CIV', 'F8.4', 'AI8.5', 'M8.A5', 'E8.LIT', 'E8.CRAFT', 'S8.BIO', 'W8.MED', 'F8.2', 'M8.S1', 'M8.S2', 'E8.ARG', 'S8.EAR', 'W8.C20', 'F8.3', 'AI8.3']) {
    const les = J(`../content/lessons/${id}.json`);
    assert.ok(index.skills[id], `${id} is in the lesson index`);
    for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(les.title[l] && les.explain[l]?.length === les.explain.en.length, `${id} has ${l}`);
    for (const p of les.practice) if (p.type === 'num') assert.ok(p.calc, `${id}: every typed answer has an independent calculation`);
    assert.ok(!/\b(draw|print)\b/i.test(JSON.stringify(les).replace(/no drawing|no drawing by hand|without drawing/gi, '')), `${id}: nothing to draw or print`);
  }
  assert.deepEqual(cur.outline.find((o) => o.week === 7).english, ['E8.RES']);
  assert.deepEqual(cur.outline.find((o) => o.week === 7).science, ['S8.WAV']);
  assert.deepEqual(cur.outline.find((o) => o.week === 7).world, ['W8.CIV']);
  // the week-7 civics lesson: constitutions, separation of powers, rights, democracy and the UN, each a day's focus
  const civ = J('../content/lessons/W8.CIV.json');
  assert.equal(civ.days.length, 5); assert.ok(civ.days.every((d) => d.world?.en), 'every day has a world connection');
  for (const w of [/constitution/i, /separation of powers/i, /rights/i, /democracy/i, /international institutions/i]) assert.ok(civ.days.some((d) => w.test(d.focus.en)), `W8.CIV day focus ${w}`);
  assert.ok(civ.practice.length >= 15);
  // the week-7 science experiment is the lesson's task: a fair test with named variables, in every language
  const wav = J('../content/lessons/S8.WAV.json');
  assert.match(wav.task.en, /Independent variable/); assert.match(wav.task.en, /Dependent variable/); assert.match(wav.task.en, /Control variables/);
  for (const l of ['fr', 'ht', 'es']) assert.ok(wav.task[l]?.length > wav.task.en.length * 0.7, `S8.WAV task in ${l}`);
  const routines = new Set();
  for (const [week, date] of [[6, '2027-02-08'], [7, '2027-02-15'], [8, '2027-02-22'], [9, '2027-03-01']]) {
    const OL = cur.outline.find((o) => o.week === week), plan = buildPlan(sampleRecord(), cur, date);
    assert.equal(plan.week, week); assert.equal(plan.day, 1);
    for (const [key, subj] of [['math', 'math'], ['english', 'english'], ['science', 'science'], ['world', 'world'], ['ai', 'studio']]) {
      const b = plan.blocks.find((x) => x.subject === subj);
      assert.ok(b?.curated, `week ${week} ${subj} is taught from curated lessons`); assert.deepEqual(b.skills8, OL[key]);
    }
    const mv = plan.blocks.find((x) => x.subject === 'movement');
    assert.ok(OL.health?.routine, `week ${week} has a movement routine`); assert.equal(mv.parts[0].text, OL.health.routine);
    routines.add(OL.health.routine);
  }
  assert.equal(routines.size, 4, 'a different routine each week');
  assert.deepEqual(cur.outline.find((o) => o.week === 7).math, ['M8.G1']);
  // week 8 math (owner, Dec 9: Jake's whole year written in advance): quadratics — expanding, factorising, algebraic fractions
  assert.deepEqual(cur.outline.find((o) => o.week === 8).math, ['M8.A5']);
  const quad = J('../content/lessons/M8.A5.json');
  for (const w of [/expanding/i, /special products/i, /factorising x²/i, /ax² \+ bx \+ c/i, /algebraic fractions/i]) assert.ok(quad.days.some((d) => w.test(d.focus.en)), `M8.A5 day focus ${w}`);
  assert.ok(quad.days.every((d) => d.world?.es) && quad.practice.length >= 15);
  for (const l of ['fr', 'ht', 'es']) assert.ok(quad.task[l]?.length > quad.task.en.length * 0.7, `M8.A5 task in ${l}`);
  const m8 = buildPlan(sampleRecord(), cur, '2027-02-24').blocks.find((x) => x.subject === 'math');
  assert.ok(m8?.curated, 'week 8 math is taught from its curated lesson'); assert.deepEqual(m8.skills8, ['M8.A5']);
  // week 8 English: reading a whole novel (E8.LIT) — the book comes from the parent or the library, analysis is typed
  assert.deepEqual(cur.outline.find((o) => o.week === 8).english, ['E8.LIT', 'E8.CRAFT']);
  const nov = J('../content/lessons/E8.LIT.json');
  for (const w of [/planning the reading/i, /character/i, /theme/i, /point of view/i, /analysis/i]) assert.ok(nov.days.some((d) => w.test(d.focus.en)), `E8.LIT day focus ${w}`);
  assert.ok(nov.days.every((d) => d.world?.es) && nov.practice.length >= 15);
  for (const l of ['fr', 'ht', 'es']) assert.ok(nov.task[l]?.length > nov.task.en.length * 0.7, `E8.LIT task in ${l}`);
  assert.doesNotMatch(JSON.stringify(nov), /https?:|www\./i); assert.ok(!/https?:|www\./i.test(JSON.stringify(nov)));
  const e8 = buildPlan(sampleRecord(), cur, '2027-02-24').blocks.find((x) => x.subject === 'english');
  assert.ok(e8?.curated && e8.skills8.includes('E8.LIT'), 'week 8 English is taught from its curated lesson');
  // week 8 English, second lesson: the writer's craft (E8.CRAFT) — word choice, devices, sentences, structure, writing about effect
  const craft = J('../content/lessons/E8.CRAFT.json');
  for (const w of [/word choice/i, /figurative language/i, /sentences and punctuation/i, /structure of a whole text/i, /writing about effect/i]) assert.ok(craft.days.some((d) => w.test(d.focus.en)), `E8.CRAFT day focus ${w}`);
  assert.ok(craft.days.every((d) => d.world?.es) && craft.practice.length >= 15);
  for (const l of ['fr', 'ht', 'es']) assert.ok(craft.task[l]?.length > craft.task.en.length * 0.7, `E8.CRAFT task in ${l}`);
  assert.doesNotMatch(JSON.stringify(craft), /https?:|www\./i); assert.ok(!/https?:|www\./i.test(JSON.stringify(craft)));
  assert.deepEqual(e8.skills8, ['E8.LIT', 'E8.CRAFT'], 'week 8 English teaches both of its lessons');
  // week 8 science: the human body — systems, health, disease and immunity (S8.BIO); the experiment (pulse and exercise) is its task
  assert.deepEqual(cur.outline.find((o) => o.week === 8).science, ['S8.BIO']);
  const bio = J('../content/lessons/S8.BIO.json');
  for (const w of [/organisation/i, /circulation and breathing/i, /homeostasis/i, /pathogens/i, /immunity/i]) assert.ok(bio.days.some((d) => w.test(d.focus.en)), `S8.BIO day focus ${w}`);
  assert.ok(bio.days.every((d) => d.world?.es) && bio.practice.length >= 15);
  assert.match(bio.task.en, /Independent variable/); assert.match(bio.task.en, /Dependent variable/); assert.match(bio.task.en, /Control variables/); assert.match(bio.task.en, /Safety/);
  for (const l of ['fr', 'ht', 'es']) assert.ok(bio.task[l]?.length > bio.task.en.length * 0.7, `S8.BIO task in ${l}`);
  assert.ok(!/AVERAGE|[D-Z]\d+:/.test(bio.task.en), 'the sheet task uses only what the built-in sheet can do (columns A–C, SUM)');
  const s8 = buildPlan(sampleRecord(), cur, '2027-02-24').blocks.find((x) => x.subject === 'science');
  assert.ok(s8?.curated, 'week 8 science is taught from its curated lesson'); assert.deepEqual(s8.skills8, ['S8.BIO']);
  // the week-7 money lesson (bookkeeping: ledger and P&L) is taught on the week's money days, with its tasks in every language
  assert.deepEqual(cur.outline.find((o) => o.week === 7).finance, ['F8.4', 'EF8.2']);   // part B (Dec 20 2026): EF8.2 time management joins F8.4 once written
  const bk = J('../content/lessons/F8.4.json');
  for (const w of [/ledger/i, /profit and loss/i, /margin/i, /honest/i]) assert.ok(bk.days.some((d) => w.test(d.focus.en)), `F8.4 day focus ${w}`);
  assert.ok(bk.days.every((d) => d.world?.es) && bk.practice.length >= 15);
  for (const l of ['fr', 'ht', 'es']) assert.ok(bk.task[l]?.length > bk.task.en.length * 0.7, `F8.4 task in ${l}`);
  const fin = buildPlan(sampleRecord(), cur, '2027-02-16').blocks.find((x) => x.subject === 'finance');
  assert.ok(fin?.curated, 'week 7 money is taught from its curated lessons'); assert.deepEqual(fin.skills8, ['F8.4', 'EF8.2']);
  // week 8 world: media literacy — sources, bias, misinformation, images and numbers, checking claims with SIFT (W8.MED)
  assert.deepEqual(cur.outline.find((o) => o.week === 8).world, ['W8.MED']);
  const med = J('../content/lessons/W8.MED.json');
  for (const w of [/sources and purpose/i, /bias and framing/i, /misinformation/i, /images and numbers/i, /checking claims/i]) assert.ok(med.days.some((d) => w.test(d.focus.en)), `W8.MED day focus ${w}`);
  assert.ok(med.days.every((d) => d.world?.es) && med.practice.length >= 15);
  for (const l of ['fr', 'ht', 'es']) assert.ok(med.task[l]?.length > med.task.en.length * 0.7, `W8.MED task in ${l}`);
  assert.match(med.task.en, /SIFT/); assert.match(med.task.en, /do not open any site yourself/);
  const w8 = buildPlan(sampleRecord(), cur, '2027-02-24').blocks.find((x) => x.subject === 'world');
  assert.ok(w8?.curated, 'week 8 world is taught from its curated lesson'); assert.deepEqual(w8.skills8, ['W8.MED']);
  // week 8 money: budgeting and saving (F8.2) on the week's money days; its sheet task stays within the built-in sheet
  assert.deepEqual(cur.outline.find((o) => o.week === 8).finance, ['F8.2', 'EF8.3']);   // part B (Dec 20 2026): EF8.3 study skills joins F8.2 once written
  const bud = J('../content/lessons/F8.2.json');
  for (const w of [/needs and wants/i, /budget/i, /saving goals/i, /inflation/i, /unit prices/i]) assert.ok(bud.days.some((d) => w.test(d.focus.en)), `F8.2 day focus ${w}`);
  assert.ok(bud.days.every((d) => d.world?.es) && bud.practice.length >= 15);
  for (const l of ['fr', 'ht', 'es']) assert.ok(bud.task[l]?.length > bud.task.en.length * 0.7, `F8.2 task in ${l}`);
  assert.ok(!/AVERAGE|[D-Z]\d+[:)]|[A-C](1[1-9]|[2-9]\d)\b/.test(bud.task.en), 'the sheet task uses only what the built-in sheet can do (columns A–C, rows 1–10, SUM)');
  const fin8 = buildPlan(sampleRecord(), cur, '2027-02-23').blocks.find((x) => x.subject === 'finance');
  assert.ok(fin8?.curated, 'week 8 money is taught from its curated lesson'); assert.deepEqual(fin8.skills8, ['F8.2', 'EF8.3']);
  // week 9 math (owner, Dec 9: Jake's whole year written in advance): bivariate data (M8.S1) and combined probability (M8.S2);
  // scatter plots are read from typed tables and lines are checked in the built-in grapher — nothing to draw; sheet tasks stay
  // within the built-in sheet (columns A–C, rows 1–10, SUM)
  assert.deepEqual(cur.outline.find((o) => o.week === 9).math, ['M8.S1', 'M8.S2']);
  const biv = J('../content/lessons/M8.S1.json'), prob = J('../content/lessons/M8.S2.json');
  for (const w of [/scatter plots/i, /describing association/i, /line of best fit/i, /correlation versus causation/i, /two-way tables/i]) assert.ok(biv.days.some((d) => w.test(d.focus.en)), `M8.S1 day focus ${w}`);
  for (const w of [/relative frequency/i, /sample spaces/i, /mutually exclusive/i, /independent events/i, /without replacement/i]) assert.ok(prob.days.some((d) => w.test(d.focus.en)), `M8.S2 day focus ${w}`);
  for (const [id, les] of [['M8.S1', biv], ['M8.S2', prob]]) {
    assert.ok(les.days.every((d) => d.world?.es) && les.practice.length >= 15, `${id}: world connections and 15+ practice items`);
    for (const l of ['fr', 'ht', 'es']) assert.ok(les.task[l]?.length > les.task.en.length * 0.7, `${id} task in ${l}`);
    assert.ok(!/AVERAGE|[D-Z]\d+[:)]|[A-C](1[1-9]|[2-9]\d)\b/.test(les.task.en), `${id}: the sheet task stays within the built-in sheet`);
    assert.match(les.task.en, /Open the sheet/); assert.ok(!/https?:|www\./i.test(JSON.stringify(les)), `${id}: no outside sites`);
  }
  assert.match(biv.task.en, /grapher/);
  const m9 = buildPlan(sampleRecord(), cur, '2027-03-03').blocks.find((x) => x.subject === 'math');
  assert.ok(m9?.curated, 'week 9 math is taught from its curated lessons'); assert.deepEqual(m9.skills8, ['M8.S1', 'M8.S2'], 'week 9 math teaches both of its lessons');
  // week 9 English: the argumentative essay — claim, evidence and reasoning, counterclaim and rebuttal, organisation, fallacies
  // and the timed essay (E8.ARG); the essay is typed and its evidence comes from books, the course or the student's own survey
  assert.deepEqual(cur.outline.find((o) => o.week === 9).english, ['E8.ARG']);
  const arg = J('../content/lessons/E8.ARG.json');
  for (const w of [/claims and thesis/i, /evidence and reasoning/i, /counterclaim and rebuttal/i, /organisation and transitions/i, /fallacies/i]) assert.ok(arg.days.some((d) => w.test(d.focus.en)), `E8.ARG day focus ${w}`);
  assert.ok(arg.days.every((d) => d.world?.es) && arg.practice.length >= 15);
  for (const l of ['fr', 'ht', 'es']) assert.ok(arg.task[l]?.length > arg.task.en.length * 0.7, `E8.ARG task in ${l}`);
  assert.doesNotMatch(JSON.stringify(arg), /https?:|www\./i); assert.ok(!/https?:|www\./i.test(JSON.stringify(arg)));
  for (const c of ['claim and focus', 'evidence and reasoning', 'counterclaim and rebuttal', 'organisation and transitions', 'language and conventions']) assert.ok(arg.task.en.includes(c), `E8.ARG task checks the essay rubric criterion "${c}"`);
  const e9 = buildPlan(sampleRecord(), cur, '2027-03-03').blocks.find((x) => x.subject === 'english');
  assert.ok(e9?.curated, 'week 9 English is taught from its curated lesson'); assert.deepEqual(e9.skills8, ['E8.ARG']);
  // week 9 science: Earth and climate (S8.EAR); the experiment (dark and light surfaces in the sun — albedo) is its task, a fair
  // test with named variables and safety; the sheet task stays within the built-in sheet (columns A–C, rows 1–10, SUM)
  assert.deepEqual(cur.outline.find((o) => o.week === 9).science, ['S8.EAR']);
  const ear = J('../content/lessons/S8.EAR.json');
  for (const w of [/greenhouse effect/i, /carbon cycle/i, /natural and human causes/i, /albedo experiment/i, /resources/i]) assert.ok(ear.days.some((d) => w.test(d.focus.en)), `S8.EAR day focus ${w}`);
  assert.ok(ear.days.every((d) => d.world?.es) && ear.practice.length >= 15);
  assert.match(ear.task.en, /Independent variable/); assert.match(ear.task.en, /Dependent variable/); assert.match(ear.task.en, /Control variables/); assert.match(ear.task.en, /Safety/);
  for (const l of ['fr', 'ht', 'es']) assert.ok(ear.task[l]?.length > ear.task.en.length * 0.7, `S8.EAR task in ${l}`);
  assert.ok(!/AVERAGE|[D-Z]\d+[:)]|[A-C](1[1-9]|[2-9]\d)\b/.test(ear.task.en), 'S8.EAR: the sheet task stays within the built-in sheet');
  assert.doesNotMatch(JSON.stringify(ear), /https?:|www\./i); assert.ok(!/https?:|www\./i.test(JSON.stringify(ear)));
  const s9 = buildPlan(sampleRecord(), cur, '2027-03-03').blocks.find((x) => x.subject === 'science');
  assert.ok(s9?.curated, 'week 9 science is taught from its curated lesson'); assert.deepEqual(s9.skills8, ['S8.EAR']);
  // week 9 world: the 20th century — world wars, decolonisation, the Cold War (W8.C20); its task is a family oral history
  // (the person may skip any question) and a typed timeline — nothing to draw, no outside sites
  assert.deepEqual(cur.outline.find((o) => o.week === 9).world, ['W8.C20']);
  const c20 = J('../content/lessons/W8.C20.json');
  for (const w of [/World War I:/, /World War II/, /Decolonisation/, /The Cold War:/, /end of the Cold War/]) assert.ok(c20.days.some((d) => w.test(d.focus.en)), `W8.C20 day focus ${w}`);
  assert.ok(c20.days.every((d) => d.world?.es) && c20.practice.length >= 15);
  for (const l of ['fr', 'ht', 'es']) assert.ok(c20.task[l]?.length > c20.task.en.length * 0.7, `W8.C20 task in ${l}`);
  assert.match(c20.task.en, /may skip any question/); assert.match(c20.task.en, /timeline/); assert.doesNotMatch(JSON.stringify(c20), /https?:|www\./i);
  assert.ok(!/https?:|www\./i.test(JSON.stringify(c20)));
  const w9 = buildPlan(sampleRecord(), cur, '2027-03-03').blocks.find((x) => x.subject === 'world');
  assert.ok(w9?.curated, 'week 9 world is taught from its curated lesson'); assert.deepEqual(w9.skills8, ['W8.C20']);
  // week 9 money: interest — simple and compound, borrowing and debt (F8.3), on the week's money days; its sheet task
  // (simple vs compound growth) stays within the built-in sheet, and real offers are looked at with a parent, on paper
  assert.deepEqual(cur.outline.find((o) => o.week === 9).finance, ['F8.3', 'EF8.4']);   // part B (Dec 20 2026): EF8.4 focus and self-monitoring joins F8.3 once written
  const intr = J('../content/lessons/F8.3.json');
  for (const w of [/simple interest/i, /compound interest/i, /borrowing/i, /credit cards/i, /comparing offers/i]) assert.ok(intr.days.some((d) => w.test(d.focus.en)), `F8.3 day focus ${w}`);
  assert.ok(intr.days.every((d) => d.world?.es) && intr.practice.length >= 15);
  for (const l of ['fr', 'ht', 'es']) assert.ok(intr.task[l]?.length > intr.task.en.length * 0.7, `F8.3 task in ${l}`);
  assert.ok(!/AVERAGE|[D-Z]\d+[:)]|[A-C](1[1-9]|[2-9]\d)\b/.test(intr.task.en), 'F8.3: the sheet task stays within the built-in sheet');
  assert.match(intr.task.en, /Open the sheet/); assert.match(intr.task.en, /does not open any website/); assert.ok(!/https?:|www\./i.test(JSON.stringify(intr)));
  assert.ok(intr.practice.filter((p) => p.type === 'num').length >= 10, 'F8.3: at least 10 typed answers, each checked by its calculation');
  for (const day of ['2027-03-02', '2027-03-04']) {
    const f9 = buildPlan(sampleRecord(), cur, day).blocks.find((x) => x.subject === 'finance');
    assert.ok(f9?.curated, `week 9 money (${day}) is taught from its curated lesson`); assert.deepEqual(f9.skills8, ['F8.3', 'EF8.4']);
  }
  // the AI Studio video lesson (weeks 7 and 8): story, typed shot list, filming, editing, honest and safe; it stays inside the
  // Academy (built-in sheet, the student's own Subtitle Maker, the family's video editor — no new accounts, no outside tools named)
  for (const wk of [7, 8]) assert.deepEqual(cur.outline.find((o) => o.week === wk).ai, ['AI8.5']);
  const vid = J('../content/lessons/AI8.5.json');
  for (const w of [/message/i, /shot list/i, /filming/i, /editing/i, /consent/i]) assert.ok(vid.days.some((d) => w.test(d.focus.en)), `AI8.5 day focus ${w}`);
  assert.ok(vid.days.every((d) => d.world?.es) && vid.practice.length >= 15);
  for (const l of ['fr', 'ht', 'es']) assert.ok(vid.task[l]?.length > vid.task.en.length * 0.7, `AI8.5 task in ${l}`);
  assert.match(vid.task.en, /Open the sheet/); assert.match(vid.task.en, /Subtitle Maker/); assert.match(vid.task.en, /no new accounts/);
  assert.ok(!/Kdenlive|DaVinci|Canva|CapCut|YouTube|TikTok|Instagram/i.test(JSON.stringify(vid)), 'AI8.5 names no outside tool or site');
  const stu = buildPlan(sampleRecord(), cur, '2027-02-17').blocks.find((x) => x.subject === 'studio');
  assert.ok(stu?.curated, 'week 7 AI Studio is taught from its curated lesson'); assert.deepEqual(stu.skills8, ['AI8.5']);
  // its shot list fits the built-in sheet (columns A–C, rows 1–10)
  assert.ok(!/AVERAGE|[D-Z]\d+[:)]|[A-C](1[1-9]|[2-9]\d)\b|[Cc]olumn [D-Z]\b/.test(vid.task.en), 'AI8.5: the shot list stays within the built-in sheet');
  // week 9 AI Studio: using AI as an assistant with human creativity (AI8.3) — the human–AI loop, prompts, checking,
  // keeping your own voice, honest disclosure; the Academy opens no AI website (a parent's own assistant, or the parent plays the AI)
  assert.deepEqual(cur.outline.find((o) => o.week === 9).ai, ['AI8.3']);
  const ast = J('../content/lessons/AI8.3.json');
  for (const w of [/human–AI loop/i, /prompting/i, /checking AI output/i, /own voice/i, /disclosure/i]) assert.ok(ast.days.some((d) => w.test(d.focus.en)), `AI8.3 day focus ${w}`);
  assert.ok(ast.days.every((d) => d.world?.es) && ast.practice.length >= 15);
  for (const l of ['fr', 'ht', 'es']) assert.ok(ast.task[l]?.length > ast.task.en.length * 0.7, `AI8.3 task in ${l}`);
  assert.match(ast.task.en, /does not open any AI website/); assert.match(ast.task.en, /no new accounts/); assert.match(ast.task.en, /AI log/);
  assert.ok(!/https?:|www\.|ChatGPT|Gemini|Copilot|Midjourney|Kdenlive|DaVinci|Canva|CapCut|YouTube|TikTok|Instagram/i.test(JSON.stringify(ast)), 'AI8.3 names no outside tool or site');
  const st9 = buildPlan(sampleRecord(), cur, '2027-03-03').blocks.find((x) => x.subject === 'studio');
  assert.ok(st9?.curated, 'week 9 AI Studio is taught from its curated lesson'); assert.deepEqual(st9.skills8, ['AI8.3']);
});

test('21. never an empty day (owner, Dec 9 2026): a block with no lesson gets a substitute — a curated lesson picked from the student\'s results (weakest first, never above the grade or more than 2 below) and a typed substitute challenge in all four languages', async () => {
  const { pickSubstitute, challengeText } = await import('../js/engine/substitute.js');
  const { buildPlan } = await import('../js/engine/adapt.js');
  const { settingsFromAnswers } = await import('../js/engine/settings.js');
  const { newAdaptState } = await import('../js/engine/adapt.js');
  const K = J('../content/k12/skills.json'), lessons = J('../content/lessons/index.json'), cur = { weeks: J('../content/curriculum/weeks.json').weeks, outline: J('../content/curriculum/weeks.json').outline, week1: J('../content/curriculum/weeks.json').week1 || [], languages: {} };
  const mk = (ans, more = {}) => ({ settings: settingsFromAnswers({ days: ['1', '2', '3', '4', '5'], hours: '4.5', devices: ['phone'], learnLangs: [], ...ans }), startDate: '2026-11-30', days: [], adaptLog: [], flags: [], mastery: {}, adapt: newAdaptState(), ...more });
  // weakest first: a grade-4 math lesson with a 40% check beats one at 80% and one not started
  const ana = mk({ grade: '4', ageRange: '9', country: 'US', homeLangs: ['en'], uiLang: 'en' });
  ana.mastery['M4.NF1'] = { evidence: [{ date: '2026-12-01', pct: 80, items: ['a'] }] };
  ana.mastery['M4.OA2'] = { evidence: [{ date: '2026-12-02', pct: 40, items: ['b'] }] };
  let s = pickSubstitute(ana, K, lessons, 'math', 4, 1);
  assert.equal(s.lesson, 'M4.OA2'); assert.equal(s.reason, 'weak');
  // never above the grade, never more than 2 below
  for (const [subj, g] of [['math', 4], ['english', 4], ['english', 3], ['math', 8], ['english', 8], ['science', 8], ['world', 8]]) {
    s = pickSubstitute(mk({}), K, lessons, subj, g, 2);
    assert.ok(s, `${subj} grade ${g} has a substitute lesson`);
    assert.ok(s.grade <= g && s.grade >= g - 2, `${subj} grade ${g}: substitute at grade ${s.grade}`);
  }
  // grade-4 science lessons exist since build plan item 6 (S4.PS1, S4.PS2): a 4th grader's science substitute is one of them, never 8th-grade science
  const sci4 = pickSubstitute(mk({}), K, lessons, 'science', 4, 1); assert.ok(sci4 && sci4.grade === 4 && /^S4\./.test(sci4.lesson), 'a 4th grader\'s science substitute is a grade-4 lesson, never 8th-grade science');
  // grade-4 world lessons exist since build plan item 7 (W4.1): a 4th grader's world substitute is one of them, never 8th-grade world studies
  const wor4 = pickSubstitute(mk({}), K, lessons, 'world', 4, 1); assert.ok(wor4 && wor4.grade === 4 && /^W4\./.test(wor4.lesson), 'a 4th grader\'s world substitute is a grade-4 lesson, never 8th-grade world studies');
  assert.ok(pickSubstitute(mk({}), K, lessons, 'lengua', 4, 1).lesson.endsWith('-es'), 'Spanish language arts substitutes with a Spanish lesson');
  // the challenge exists in every language for every subject
  for (const subj of ['math', 'english', 'lengua', 'science', 'world', 'studio', 'finance']) for (const li of [0, 1, 2, 3]) assert.ok(challengeText(subj, 'X', li).includes('X'), `${subj} challenge in language ${li}`);
  // every core block of an 8th grader for 20 weeks and of a 4th grader for 10 weeks has a lesson or a substitute lesson or the challenge
  const jake = mk({ grade: '8', ageRange: '13', country: 'US', homeLangs: ['en'], uiLang: 'en' }), ctx = { k12: K, lessons };
  let subs = 0;
  // a 5th grader too (grade-5 science and world are written since PR #235, English since PR #236), and a 9th grader (a 7th grader until
  // grade-7 world got its first lesson, W7.G1, in PR #340), whose lessons are not written yet (grade-7 English is written since PR #311, science from PR #312 on), so his blocks must reach the substitute (the 4th grader's no longer do since W4.1;
  // the 6th grader's no longer do since grade-6 world W6.1 was written)
  const ben = mk({ grade: '5', ageRange: '10', country: 'US', homeLangs: ['en'], uiLang: 'en' });
  // eli moved to grade 10 when grade-9 world got its first lessons (Dec 22 2026): every grade-9 subject now has lessons, grade 10 has none yet
  const eli = mk({ grade: '10', ageRange: '15', country: 'TT', homeLangs: ['en'], uiLang: 'en' });
  for (const [who, weeks] of [[jake, 20], [ana, 10], [ben, 10], [eli, 10]]) for (let w = 2; w <= weeks; w++) {
    const d = new Date(Date.UTC(2026, 10, 30 + (w - 1) * 7 + 1)).toISOString().slice(0, 10), p = buildPlan(who, cur, d, ctx);
    for (const b of p.blocks || []) {
      if (['french', 'spanish', 'movement'].includes(b.subject)) continue;
      const W = p.week && cur.weeks.find((x) => x.week === p.week)?.[b.subject === 'studio' ? 'ai' : b.subject];
      const empty = (b.k12 && !b.curated) || (!b.curated && !b.core?.length && !W);
      if (empty) { subs++; assert.ok(challengeText(b.subject, 'skill', 0), `week ${w} ${b.subject}: substitute challenge`); }
    }
  }
  assert.ok(subs > 0, 'weeks past the written course do reach the substitute');
});

test('22. typing math (owner, Dec 9 2026: "we are missing the pi symbol"): answers like x = 7, ≈ 3.14, 2π, 3², 6×4 are read; every typed answer key in the lessons and weeks can be read', async () => {
  const { canonNum } = await import('../js/engine/scoring.js');
  for (const [v, want] of [['x = 7', '7'], ['x=-3', '-3'], ['≈ 3.14', '3.14'], ['about 12', '12'], ['2π', '6.283185'], ['3²', '9'], ['6×4', '24'], ['12÷4', '3'], ['2√5', '4.472136'], ['45°', '45'], ['0,5', '0.5']]) assert.equal(canonNum(v), want, v);
  assert.equal(canonNum('a'), null);
  const fs = await import('node:fs'); const dir = new URL('../content/lessons/', import.meta.url);
  for (const f of fs.readdirSync(dir)) { if (f === 'index.json') continue; const l = JSON.parse(fs.readFileSync(new URL(f, dir))); for (const p of l.practice || []) if (p.type === 'num') for (const a of [].concat(p.a)) assert.notEqual(canonNum(a), null, `${f}: key ${a} can be typed and read`); }
  const app = fs.readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
  for (const c of ['π', '√', '²', '×', '÷', '≤', '≥', '°']) assert.ok(app.includes(`'${c}'`), `symbol key ${c} exists for typed working`);
});

test('23. language units for weeks 6–27 (owner, Dec 9 2026: the whole year written in advance): French A1 and A2 and Spanish A1 and A2 have a full unit every week 2–9, and Jake\'s tracks (French A1, Spanish A2) every week 2–27 — explanation in four languages, table, examples, 5 day focuses, 8 practice and 5 check questions with one right answer, stretch, listening text — and a Jake-like student gets them in his plan', async () => {
  const { settingsFromAnswers } = await import('../js/engine/settings.js');
  const L = cur.languages;
  const LAST = { 'french A1': 36, 'french A2': 36, 'spanish A1': 36, 'spanish A2': 36 };   // every track is written for the whole year (weeks 2–36) since priority (d) was finished
  for (const [lg, track] of [['french', 'A1'], ['french', 'A2'], ['spanish', 'A1'], ['spanish', 'A2']]) for (let w = 2; w <= Math.max(LAST[`${lg} ${track}`], ...L[lg][track].map((x) => x.week)); w++) {
    const u = L[lg][track].find((x) => x.week === w), at = `${lg} ${track} week ${w}`;
    assert.ok(u, `${at} exists`);
    for (const k of ['theme', 'grammar', 'listenText', 'speak', 'write', 'stretch']) assert.ok(typeof u[k] === 'string' && u[k].length >= 5, `${at}: ${k}`);
    for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(u.teach[l]?.length > 100, `${at}: teach.${l}`);
    assert.ok(u.table.length >= 3 && u.examples.length >= 5 && u.vocab.length >= 8, `${at}: table, examples, words`);
    assert.equal(u.days.length, 5, `${at}: 5 day focuses`);
    assert.ok(u.practice.length >= 8, `${at}: 8 practice items`); assert.equal(u.check.length, 5, `${at}: 5 check items`);
    for (const it of [...u.practice, ...u.check]) assert.ok(Array.isArray(it[1]) && it[1].length >= 2 && new Set(it[1]).size === it[1].length && Number.isInteger(it[2]) && it[2] < it[1].length, `${at}: ${it[0]}`);
    assert.ok(!/\b(draw|print|dessine|imprime|dibuja|imprime)\b/i.test(JSON.stringify(u)), `${at}: nothing to draw or print`);
  }
  // a Jake-like student (French A1, Spanish A2) gets the written unit — not the old /learn fallback — every week 6–13
  const rec = { settings: settingsFromAnswers({ ...ANSWERS, grade: '8', country: 'US', homeLangs: ['en'], uiLang: 'en', learnLangs: ['fr', 'es'] }), startDate: '2026-11-30', days: [], adaptLog: [], flags: [], mastery: {}, adapt: newAdaptState() };
  rec.settings.languages.spanish.confirmed = 'A1'; delete rec.settings.languages.french.confirmed; rec.settings.languages.french.level = 'A1';   // since Dec 11 2026 a student with no French result starts in the foundations (test 30); A1 is chosen here
  for (let w = 6; w <= LAST['french A1']; w++) {
    const d = new Date(Date.UTC(2026, 10, 30 + (w - 1) * 7)).toISOString().slice(0, 10), p = buildPlan(rec, cur, d);   // a Monday: French and Spanish both
    assert.equal(p.week, w);
    const fr = p.blocks.find((b) => b.subject === 'french'), es = p.blocks.find((b) => b.subject === 'spanish');
    assert.equal(fr?.track, 'A1'); assert.equal(es?.track, 'A2');
    assert.equal(fr.lesson.theme, L.french.A1.find((x) => x.week === w).theme, `week ${w} French unit`);
    assert.equal(es.lesson.theme, L.spanish.A2.find((x) => x.week === w).theme, `week ${w} Spanish unit`);
  }
  // the other two tracks: a student placed in French A2 (French baseline A1) and Spanish A1 (no Spanish yet) gets them every week 6 to the last written week
  const rec2 = { ...rec, settings: structuredClone(rec.settings), adapt: newAdaptState() };
  rec2.settings.languages.french.confirmed = 'A1'; delete rec2.settings.languages.french.level; delete rec2.settings.languages.spanish.confirmed;
  for (let w = 6; w <= Math.min(LAST['french A2'], LAST['spanish A1']); w++) {
    const d = new Date(Date.UTC(2026, 10, 30 + (w - 1) * 7)).toISOString().slice(0, 10), p = buildPlan(rec2, cur, d);
    const fr = p.blocks.find((b) => b.subject === 'french'), es = p.blocks.find((b) => b.subject === 'spanish');
    assert.equal(fr?.track, 'A2'); assert.equal(es?.track, 'A1');
    assert.equal(fr.lesson.theme, L.french.A2.find((x) => x.week === w).theme, `week ${w} French A2 unit`);
    assert.equal(es.lesson.theme, L.spanish.A1.find((x) => x.week === w).theme, `week ${w} Spanish A1 unit`);
  }
  // the options of a language question are shown in a seeded order, so the right answer is not always first
  const app = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
  assert.match(app, /function normItem[\s\S]{0,600}seededOrder\(p\[1\]\.length, k\)/);
});

test('24. the whole 8th-grade year is planned (owner, Dec 9 2026: "write full course in advance"): the outline runs to week 36, every 8th-grade skill is taught, the skills not yet taught come in weeks 10–16 with needed skills first, every week has its own movement routine, and a week whose lessons are not written yet still gets a lesson (the substitute)', async () => {
  const { needsSubstitute, pickSubstitute } = await import('../js/engine/substitute.js');
  const { repairPlan } = await import('../js/engine/scoring.js');
  const { settingsFromAnswers } = await import('../js/engine/settings.js');
  const index = J('../content/lessons/index.json'), K = J('../content/k12/skills.json');
  const KEYS = { math: 'math', english: 'english', science: 'science', world: 'world', finance: 'finance', ai: 'ai' };
  const g8 = Object.fromEntries(Object.entries(skillmap.grade8).map(([k, v]) => [k, v.map((x) => x.id)]));
  // weeks 6–36, one entry each, 1–2 skills per subject, all from that subject's 8th-grade skills
  assert.deepEqual(cur.outline.map((o) => o.week), Array.from({ length: 31 }, (_, i) => i + 6));
  const first = {};
  for (const w of cur.weeks) for (const k of Object.keys(KEYS)) for (const id of w[k]?.skills8 || []) first[id] ??= w.week;
  for (const o of cur.outline) for (const k of Object.keys(KEYS)) {
    assert.ok(Array.isArray(o[k]) && o[k].length >= 1 && o[k].length <= 2, `week ${o.week} ${k}: 1–2 skills`);
    for (const id of o[k]) { assert.ok(g8[k].includes(id), `week ${o.week} ${k}: ${id} is an 8th-grade ${k} skill`); first[id] ??= o.week; }
  }
  // every 8th-grade skill is taught during the year (languages and movement have their own units and routines)
  // skills added by the Dec 20 2026 audit wait in cur.pending until their lessons are written, then join the outline
  const pendingIds = new Set((cur.pending?.weeks || []).flatMap((w) => Object.values(w).filter(Array.isArray).flat()));
  for (const k of Object.keys(KEYS)) for (const id of g8[k]) assert.ok(first[id] || pendingIds.has(id), `${id} is taught`);
  // the skills not taught in weeks 2–9 come first, in weeks 10–16
  for (const id of ['M8.N2', 'M8.A6', 'M8.A7', 'M8.G2', 'M8.G3', 'M8.G4', 'M8.PS', 'S8.ENE', 'S8.GEN', 'S8.EVO', 'W8.NOW', 'W8.ECO', 'W8.HS']) assert.ok(first[id] >= 10 && first[id] <= 16, `${id} first taught in week ${first[id]}`);
  // needed skills first: every 8th-grade skill a skill needs is taught before it, and these teaching links too
  for (const s of Object.values(skillmap.grade8).flat()) for (const n of s.needs || []) if (first[n] && !pendingIds.has(s.id)) assert.ok(first[n] < first[s.id], `${n} before ${s.id}`);
  for (const [a, b] of [['M8.A5', 'M8.A6'], ['M8.A3', 'M8.A6'], ['M8.A1', 'M8.A7'], ['M8.N1', 'M8.N2'], ['M8.G1', 'M8.G3'], ['M8.G2', 'M8.G4'], ['S8.GEN', 'S8.EVO'], ['S8.FOR', 'S8.ENE'], ['W8.C20', 'W8.NOW']]) assert.ok(first[a] < first[b], `${a} (week ${first[a]}) before ${b} (week ${first[b]})`);
  // the audit's part-B math skills (Dec 20 2026) are planned after the first pass, in weeks 19+, so they come after M8.PS
  const PARTB_MATH = new Set(['M8.S3', 'M8.A8', 'M8.A9', 'M8.A10', 'M8.A11', 'M8.G5', 'M8.G6', 'M8.G7']);
  for (const id of g8.math.filter((x) => x !== 'M8.PS' && !pendingIds.has(x) && !PARTB_MATH.has(x))) assert.ok(first[id] < first['M8.PS'], `problem solving after ${id}`);
  for (const id of PARTB_MATH) if (first[id]) assert.ok(first[id] > first['M8.PS'], `part-B skill ${id} (week ${first[id]}) comes after the first pass`);
  // a movement routine and a habit every week, never the same routine twice in the year
  const routines = [...cur.weeks.map((w) => w.health.routine), ...cur.outline.map((o) => o.health?.routine)];
  assert.ok(cur.outline.every((o) => o.health?.routine?.length > 20 && o.health?.habit?.length > 20), 'routine and habit every week');
  assert.equal(new Set(routines).size, routines.length, 'a different routine every week');
  assert.ok(!/\b(draw|print)\b/i.test(JSON.stringify(cur.outline)), 'nothing to draw or print');
  // the teaching order used by the repair plan reaches week 36, so a 7th-grade gap is repaired before its first lesson
  const idx = lessonIndex(cur);
  assert.equal(Math.max(...idx.lessons.map((l) => l.week)), 36);
  const rp = repairPlan({ 'M7.EE3': { skill: 'M7.EE3', status: 'gap', pct: 0 } }, {}, skillmap, idx);
  assert.equal(rp[0].week, first['M8.A7'], 'the inequalities gap is repaired before the week-10 inequalities lesson');
  assert.ok(rp[0].slots.length >= 3 && rp[0].slots.every((s) => s.week < 10 || (s.week === 10 && s.day >= 1)));
  // a Jake-like student: every school day of weeks 10–36 has, for every subject, the outline's lessons — or, while a
  // lesson is still being written, a substitute lesson at his grade; never an empty block
  const jake = { settings: settingsFromAnswers({ ...ANSWERS, grade: '8', country: 'US', homeLangs: ['en'], uiLang: 'en' }), startDate: '2026-11-30', days: [], adaptLog: [], flags: [], mastery: {}, adapt: newAdaptState() };
  let written = 0, substituted = 0;
  for (let w = 10; w <= 36; w++) for (const day of [1, 2]) {
    const d = new Date(Date.UTC(2026, 10, 30 + (w - 1) * 7 + day - 1)).toISOString().slice(0, 10), p = buildPlan(jake, cur, d, { k12: K, lessons: index });
    const OL = cur.outline.find((o) => o.week === w);
    assert.equal(p.week, w); assert.equal(p.day, day);
    assert.equal(p.blocks.find((b) => b.subject === 'movement').parts[0].text, OL.health.routine);
    for (const [k, subj] of [['math', 'math'], ['english', 'english'], ['science', 'science'], ['world', 'world'], ['ai', 'studio'], ...(day === 2 ? [['finance', 'finance']] : [])]) {
      const b = p.blocks.find((x) => x.subject === subj);
      assert.ok(b?.curated, `week ${w} ${subj} planned from curated lessons`); assert.deepEqual(b.skills8, OL[k]);
      const { need, missing8 } = needsSubstitute(b, index, null);
      if (!need) { written++; assert.ok(b.skills8.some((id) => index.skills[id])); continue; }
      substituted++; assert.deepEqual(missing8, OL[k]);
      const sub = pickSubstitute(jake, K, index, subj, 8, day);
      assert.ok(sub && index.skills[sub.lesson] && sub.grade >= 6 && sub.grade <= 8, `week ${w} ${subj}: substitute lesson ${sub?.lesson}`);
    }
  }
  assert.ok(written > 0, 'lessons already written are taught');
  // the app uses the same rule
  const app = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
  assert.match(app, /needsSubstitute\(b, S\.C\.lessons, src\)/);
});

test('25. the rest of the 8th-grade year is written in advance (owner, Dec 9 2026, priority (c)): week 10 math (M8.A7, linear inequalities in context), English (E8.GRAM, verbals, voice, mood and advanced punctuation), science (S8.ENE, energy calculations, efficiency, power) world (W8.NOW, globalisation, development, migration, climate), money (F8.1, needs, wants and opportunity cost) and AI Studio (AI8.1, how generative AI works and where it fails), and week 11 math (M8.N2, real numbers, roots and surds), English (E8.VOC, academic vocabulary, etymology and nuance), science (S8.GEN, DNA, inheritance patterns and mutation) and world (W8.ECO, markets, trade and economic indicators) and AI Studio (AI8.2, AI ethics: bias, copyright, consent, disclosure), and week 12 math (M8.A6, quadratic graphs and solving by factorising), English (E8.SPK, public speaking), science (S8.EVO, evolution evidence and natural selection) and world (W8.HS, historical inquiry), and week 13 math (M8.G2, congruence, similarity, transformations and Thales’ theorem), science (S8.INQ, full investigations: hypothesis, controls, uncertainty, evaluation) and world (W8.EXC, encounters 1450–1750: exploration, Columbian exchange, Atlantic slave trade), and week 14 math (M8.G4, angle and polygon reasoning with proofs), science (S8.MAT, atoms, the periodic table, bonding and balanced equations) and world (W8.REV, the age of revolutions: American, French, Haitian, Latin American), and week 15 math (M8.G3, volume and surface area of pyramids, cones and spheres) and science (S8.RXN, reactions: conservation of mass, acids and bases, neutralisation, rates), and week 16 math (M8.PS, non-routine problems and justification) and science (S8.FOR, forces, pressure, moments and Newton’s laws), and week 17 math (M8.A1, equations with the unknown on both sides and changing the subject; M8.A2, direct and inverse proportion), and week 18 math (M8.A3, functions, slope as a rate of change and y = mx + c; M8.A4, simultaneous linear equations by graph, substitution and elimination) have full answer-checked lessons in four languages, and the week-10 to week-16 blocks teach them instead of a substitute', async () => {
  const { needsSubstitute } = await import('../js/engine/substitute.js');
  const index = J('../content/lessons/index.json');
  const OL = cur.outline.find((o) => o.week === 10);
  assert.deepEqual(OL.math, ['M8.A7']); assert.deepEqual(OL.english, ['E8.GRAM']);
  assert.deepEqual(OL.science, ['S8.ENE']); assert.deepEqual(OL.world, ['W8.NOW']);
  assert.deepEqual(OL.finance, ['F8.1', 'EF8.5']); assert.deepEqual(OL.ai, ['AI8.1']);
  const topics = { 'S8.ENE': [/conservation/i, /kinetic and gravitational potential/i, /work and power/i, /efficiency/i, /kilowatt-hours/i],
    'W8.NOW': [/globalisation/i, /development/i, /migration/i, /population growth and cities/i, /sustainable development/i], 'M8.A7': [/signs/i, /reversing the sign/i, /in context/i, /double inequalities/i, /several conditions/i],
    'E8.GRAM': [/verbals/i, /active and passive/i, /mood/i, /semicolons and colons/i, /dashes, ellipses and hyphens/i],
    'F8.1': [/scarcity/i, /next best alternative/i, /opportunity cost of time/i, /at the margin/i, /specialisation/i],
    'AI8.1': [/rules or learning/i, /training a model/i, /next-word probabilities/i, /images, voices and video/i, /where AI fails/i],
    'M8.N2': [/rational and irrational/i, /square and cube roots/i, /estimating roots/i, /surds/i, /exact or approximate/i],
    'E8.VOC': [/context clues/i, /greek and latin roots/i, /etymology/i, /nuance/i, /figurative language/i],
    'S8.GEN': [/DNA, genes and chromosomes/i, /punnett squares/i, /codominance, sex-linked and polygenic/i, /mutations/i, /genetic technology and ethics/i],
    'W8.ECO': [/supply and demand/i, /shortages and surpluses/i, /monopoly/i, /tariffs, quotas and exchange rates/i, /GDP, inflation, unemployment and inequality/i] };
  for (const [id, days] of Object.entries(topics)) {
    const les = J(`../content/lessons/${id}.json`);
    assert.ok(index.skills[id], `${id} is in the lesson index`);
    for (const l of ['en', 'fr', 'ht', 'es']) {
      assert.ok(les.title[l] && les.explain[l]?.length === les.explain.en.length && les.goals[l]?.length === les.goals.en.length, `${id} has ${l}`);
      assert.ok(les.task[l]?.length > les.task.en.length * 0.7, `${id} task in ${l}`);
      assert.ok(les.days.every((d) => d.focus[l] && d.world?.[l]), `${id}: every day has a focus and a world connection in ${l}`);
    }
    for (const w of days) assert.ok(les.days.some((d) => w.test(d.focus.en)), `${id} day focus ${w}`);
    assert.ok(les.practice.length >= 15 && les.examples.length >= 2 && les.stretch.length >= 3, `${id}: 15+ practice items, 2 worked examples, 3 stretch`);
    for (const p of les.practice) if (p.type === 'num') assert.ok(p.calc, `${id}: every typed answer has an independent calculation`);
    const blob = JSON.stringify(les);
    assert.ok(!/\b(draw|print)\b/i.test(blob), `${id}: nothing to draw or print`);
    assert.ok(!/https?:|www\./i.test(blob), `${id}: no outside sites`);
  }
  // inequalities: most answers are typed and checked; the context items round the right way (down for "at most", up for buses)
  const ine = J('../content/lessons/M8.A7.json');
  assert.ok(ine.practice.filter((p) => p.type === 'num').length >= 10);
  assert.equal(canonNum(ine.practice.find((p) => /630 kg/.test(p.q.en)).a), canonNum('8'));
  assert.equal(ine.practice.find((p) => /45 people/.test(p.q.en)).o.en[ine.practice.find((p) => /45 people/.test(p.q.en)).a], '5');
  // English grammar: the English sentences being studied (in “…”) are never translated
  const gram = J('../content/lessons/E8.GRAM.json');
  const quoted = (s) => [...s.matchAll(/“([^”]+)”/g)].map((m) => m[1]);
  for (const p of gram.practice) for (const l of ['fr', 'ht', 'es']) {
    for (const q of quoted(p.q.en)) assert.ok(p.q[l].includes(q), `E8.GRAM: “${q}” stays in English in ${l}`);
    if (p.type === 'mc' && p.o.en.every((o) => /^[“A-Z]/.test(o) && /[.”]$/.test(o))) assert.deepEqual(p.o[l], p.o.en, 'English sentence options stay in English');
  }
  // energy: every typed answer is checked; the experiment names its variables, keeps the student safe and stays within the built-in sheet (A–C, rows 1–10)
  const ene = J('../content/lessons/S8.ENE.json');
  assert.ok(ene.practice.filter((p) => p.type === 'num').length >= 12);
  assert.equal(canonNum(ene.practice.find((p) => /60 kg runner/.test(p.q.en)).a), canonNum('750 J'));
  assert.ok(/independent variable/.test(ene.task.en) && /dependent variable/.test(ene.task.en) && /control variables/.test(ene.task.en), 'S8.ENE experiment names its variables');
  assert.ok(/parent is present/.test(ene.task.en) && /never run/.test(ene.task.en) && /never open an appliance/.test(ene.task.en), 'S8.ENE experiment safety');
  for (const ref of ene.task.en.match(/\b[A-Z]\d+\b/g)) assert.ok(/^[A-C]([1-9]|10)$/.test(ref), `S8.ENE sheet cell ${ref} is inside A1–C10`);
  // today's world: the interview is voluntary and stays in the family
  const now = J('../content/lessons/W8.NOW.json');
  assert.ok(/may skip any question/.test(now.task.en) && /stay in the family/.test(now.task.en), 'W8.NOW interview consent');
  // money: opportunity cost is worked in money and time, every typed answer is checked, and the family sheet stays within
  // the built-in sheet (A1–C10, SUM only) and keeps family amounts private
  const opp = J('../content/lessons/F8.1.json');
  assert.ok(opp.practice.filter((p) => p.type === 'num').length >= 10, 'F8.1: at least 10 typed answers, each checked by its calculation');
  assert.equal(canonNum(opp.practice.find((p) => /babysitting for 3 hours/.test(p.q.en)).a), canonNum('31'));
  assert.match(opp.task.en, /Open the sheet/); assert.match(opp.task.en, /family money stays private/);
  for (const ref of opp.task.en.match(/\b[A-Z]\d+\b/g)) assert.ok(/^[A-C]([1-9]|10)$/.test(ref), `F8.1 sheet cell ${ref} is inside A1–C10`);
  assert.ok(!/AVERAGE|SUMIF|COUNT\(/.test(opp.task.en), 'F8.1: only SUM in the sheet');
  // AI Studio: how generative AI works — the student builds a next-word model by hand; the Academy opens no AI website
  const gen = J('../content/lessons/AI8.1.json');
  assert.ok(gen.practice.filter((p) => p.type === 'num').length >= 8, 'AI8.1: typed answers, each checked by its calculation');
  assert.match(gen.task.en, /does not open any AI website/); assert.match(gen.task.en, /no new accounts/); assert.match(gen.task.en, /Open the sheet/);
  for (const ref of gen.task.en.match(/\b[A-Z]\d+\b/g)) assert.ok(/^[A-C]([1-9]|10)$/.test(ref), `AI8.1 sheet cell ${ref} is inside A1–C10`);
  assert.ok(!/ChatGPT|Gemini|Copilot|Midjourney|Kdenlive|DaVinci|Canva|CapCut|YouTube|TikTok|Instagram/i.test(JSON.stringify(gen)), 'AI8.1 names no outside tool or site');
  assert.ok(/no names of people outside the family/.test(gen.task.en), 'AI8.1: the family text keeps private information out');
  // the week-10 money days (2 and 4) and AI Studio blocks teach F8.1 (with EF8.5 since part B of the audit) and AI8.1
  for (const day of ['2027-03-09', '2027-03-11']) {
    const f = buildPlan(sampleRecord(), cur, day).blocks.find((x) => x.subject === 'finance');
    assert.ok(f?.curated, `week 10 money (${day}) is taught from its curated lesson`); assert.deepEqual(f.skills8, ['F8.1', 'EF8.5']);
    assert.equal(needsSubstitute(f, index, null).need, false, 'week 10 money needs no substitute');
  }
  for (const day of ['2027-03-08', '2027-03-10', '2027-03-12']) {
    const st = buildPlan(sampleRecord(), cur, day).blocks.find((x) => x.subject === 'studio');
    assert.ok(st?.curated, `week 10 AI Studio (${day}) is taught from its curated lesson`); assert.deepEqual(st.skills8, ['AI8.1']);
    assert.equal(needsSubstitute(st, index, null).need, false, 'week 10 AI Studio needs no substitute');
  }
  // the week-10 math, English, science and world blocks teach the written lessons (no substitute), on every school day
  for (const day of ['2027-03-08', '2027-03-10', '2027-03-12']) {
    const p = buildPlan(sampleRecord(), cur, day);
    assert.equal(p.week, 10);
    for (const [subj, id] of [['math', 'M8.A7'], ['english', 'E8.GRAM'], ['science', 'S8.ENE'], ['world', 'W8.NOW']]) {
      const b = p.blocks.find((x) => x.subject === subj);
      assert.ok(b?.curated, `week 10 ${subj} (${day}) is taught from its curated lesson`); assert.deepEqual(b.skills8, [id]);
      assert.equal(needsSubstitute(b, index, null).need, false, `week 10 ${subj} needs no substitute`);
    }
  }
  // week 11: real numbers — most answers are typed and checked; an exact surd is read whether typed as 2√5 or √20, and a
  // comma decimal is read; no item asks for 3 decimals (a French or Kreyòl 1,414 would be read as a thousand)
  const N2 = cur.outline.find((o) => o.week === 11);
  assert.deepEqual(N2.math, ['M8.N2']); assert.deepEqual(N2.english, ['E8.VOC']);
  const rn = J('../content/lessons/M8.N2.json');
  assert.ok(rn.practice.filter((p) => p.type === 'num').length >= 15, 'M8.N2: 15+ typed answers, each checked by its calculation');
  const garden = rn.practice.find((p) => /area of 20 m²/.test(p.q.en));
  assert.equal(canonNum('2√5'), canonNum(garden.a)); assert.equal(canonNum('√20'), canonNum(garden.a));
  assert.equal(canonNum('5,5'), canonNum(rn.practice.find((p) => /estimate √30/.test(p.q.en)).a));
  for (const p of rn.practice) if (p.type === 'num') assert.ok(!/to 3 decimal places/.test(p.q.en), 'M8.N2: no 3-decimal typed answers');
  for (const ref of rn.task.en.match(/\b[A-Z]\d+\b/g)) assert.ok(/^[A-C]([1-9]|10)$/.test(ref), `M8.N2 sheet cell ${ref} is inside A1–C10`);
  // week 11: vocabulary — the English words and texts being studied (in “…”) are never translated
  const voc = J('../content/lessons/E8.VOC.json');
  for (const p of voc.practice) for (const l of ['fr', 'ht', 'es']) {
    for (const q of quoted(p.q.en)) assert.ok(p.q[l].includes(q), `E8.VOC: “${q}” stays in English in ${l}`);
    if (p.type === 'mc' && p.o.en.every((o) => o.startsWith('“'))) assert.deepEqual(p.o[l], p.o.en, 'E8.VOC: English word options stay in English');
  }
  assert.ok(voc.practice.some((p) => /Dèyè mòn gen mòn/.test(p.q.en)), 'E8.VOC: a Haitian proverb as figurative language');
  // week 11 science: genetics — Punnett squares are typed (nothing to draw), every typed answer is checked, the week's
  // experiment (coin Punnett square + fruit DNA extraction) names its variables, keeps the student safe, stays within the
  // built-in sheet and keeps the student's own DNA private
  assert.deepEqual(N2.science, ['S8.GEN']); assert.deepEqual(N2.world, ['W8.ECO']);
  const gn = J('../content/lessons/S8.GEN.json');
  assert.ok(gn.practice.filter((p) => p.type === 'num').length >= 12, 'S8.GEN: 12+ typed answers, each checked by its calculation');
  assert.equal(canonNum(gn.practice.find((p) => /30% of the bases are adenine/.test(p.q.en)).a), canonNum('20'));
  assert.equal(canonNum(gn.practice.find((p) => /Two Tt pea plants give 200 seeds/.test(p.q.en)).a), canonNum('50'));
  assert.ok(/independent variable/.test(gn.task.en) && /dependent variable/.test(gn.task.en) && /control variables/.test(gn.task.en), 'S8.GEN experiment names its variables');
  assert.ok(/your parent handles it/.test(gn.task.en) && /never drink or taste/.test(gn.task.en) && /far from any flame/.test(gn.task.en), 'S8.GEN experiment safety');
  assert.match(gn.task.en, /Your own DNA stays private/);
  for (const ref of gn.task.en.match(/\b[A-Z]\d+\b/g)) assert.ok(/^[A-C]([1-9]|10)$/.test(ref), `S8.GEN sheet cell ${ref} is inside A1–C10`);
  assert.ok(!/AVERAGE|COUNT\(/.test(gn.task.en), 'S8.GEN: only SUM in the sheet');
  // week 11 world: economics — the mango-market table gives one equilibrium, every typed answer is checked, a trade
  // deficit is typed with a minus sign, and the family price watch stays within the sheet and keeps family money private
  const eco = J('../content/lessons/W8.ECO.json');
  assert.ok(eco.practice.filter((p) => p.type === 'num').length >= 12, 'W8.ECO: 12+ typed answers, each checked by its calculation');
  assert.equal(canonNum(eco.practice.find((p) => /equilibrium price/.test(p.q.en)).a), canonNum('3'));
  assert.equal(canonNum(eco.practice.find((p) => /trade balance/.test(p.q.en)).a), canonNum('−3.3'));
  assert.equal(canonNum(eco.practice.find((p) => /15% tariff/.test(p.q.en)).a), canonNum('$23'));
  assert.match(eco.task.en, /family money stays private/); assert.match(eco.task.en, /Open the sheet|built-in sheet/);
  for (const ref of eco.task.en.match(/\b[A-Z]\d+\b/g)) assert.ok(/^[A-C]([1-9]|10)$/.test(ref), `W8.ECO sheet cell ${ref} is inside A1–C10`);
  assert.ok(!/AVERAGE|SUMIF|COUNT\(/.test(eco.task.en), 'W8.ECO: only SUM in the sheet');
  for (const day of ['2027-03-15', '2027-03-17', '2027-03-19']) {
    const p = buildPlan(sampleRecord(), cur, day);
    assert.equal(p.week, 11);
    for (const [subj, id] of [['math', 'M8.N2'], ['english', 'E8.VOC'], ['science', 'S8.GEN'], ['world', 'W8.ECO']]) {
      const b = p.blocks.find((x) => x.subject === subj);
      assert.ok(b?.curated, `week 11 ${subj} (${day}) is taught from its curated lesson`); assert.deepEqual(b.skills8, [id]);
      assert.equal(needsSubstitute(b, index, null).need, false, `week 11 ${subj} needs no substitute`);
    }
  }
  // week 11 AI Studio (AI8.2, AI ethics: bias, copyright, consent, disclosure) and week 12 math (M8.A6, quadratic graphs
  // and solving by factorising): full lessons in four languages, every typed answer checked, nothing to draw or print
  assert.deepEqual(N2.ai, ['AI8.2']);
  const W12 = cur.outline.find((o) => o.week === 12);
  assert.deepEqual(W12.math, ['M8.A6']);
  const topics2 = { 'AI8.2': [/bias and fairness/i, /copyright: who owns what/i, /copyright and AI/i, /consent and privacy/i, /deepfakes and the ethics checklist/i],
    'M8.A6': [/parabolas/i, /vertex, the axis of symmetry/i, /zero-product rule/i, /two, one or no x-intercepts/i, /in context/i] };
  for (const [id, days] of Object.entries(topics2)) {
    const les = J(`../content/lessons/${id}.json`);
    assert.ok(index.skills[id], `${id} is in the lesson index`);
    for (const l of ['en', 'fr', 'ht', 'es']) {
      assert.ok(les.title[l] && les.explain[l]?.length === les.explain.en.length && les.goals[l]?.length === les.goals.en.length, `${id} has ${l}`);
      assert.ok(les.task[l]?.length > les.task.en.length * 0.7, `${id} task in ${l}`);
      assert.ok(les.days.every((d) => d.focus[l] && d.world?.[l]), `${id}: every day has a focus and a world connection in ${l}`);
    }
    for (const w of days) assert.ok(les.days.some((d) => w.test(d.focus.en)), `${id} day focus ${w}`);
    assert.ok(les.practice.length >= 15 && les.examples.length >= 2 && les.stretch.length >= 3, `${id}: 15+ practice items, 2 worked examples, 3 stretch`);
    for (const p of les.practice) if (p.type === 'num') assert.ok(p.calc, `${id}: every typed answer has an independent calculation`);
    const blob = JSON.stringify(les);
    assert.ok(!/\b(draw|print)\b/i.test(blob), `${id}: nothing to draw or print`);
    assert.ok(!/https?:|www\./i.test(blob), `${id}: no outside sites`);
    for (const ref of les.task.en.match(/\b[A-Z]\d+\b/g)) assert.ok(/^[A-C]([1-9]|10)$/.test(ref), `${id} sheet cell ${ref} is inside A1–C10`);
    assert.ok(!/AVERAGE|SUMIF|COUNT\(/.test(les.task.en), `${id}: only SUM in the sheet`);
  }
  // AI ethics: fairness is measured with error rates per group and the four-fifths rule; consent and privacy are kept;
  // the Academy opens no AI website and names no outside tool
  const eth = J('../content/lessons/AI8.2.json');
  assert.ok(eth.practice.filter((p) => p.type === 'num').length >= 10, 'AI8.2: 10+ typed answers, each checked by its calculation');
  assert.equal(canonNum(eth.practice.find((p) => /How many times higher is the Kreyòl error rate/.test(p.q.en)).a), canonNum('5'));
  assert.equal(canonNum(eth.practice.find((p) => /lower rate is what percent/.test(p.q.en)).a), canonNum('75'));
  assert.match(eth.task.en, /does not open any AI website/); assert.match(eth.task.en, /no new accounts/); assert.match(eth.task.en, /Open the sheet/);
  assert.match(eth.task.en, /no names of people outside the family/); assert.match(eth.task.en, /may say no or change their mind/);
  assert.ok(!/ChatGPT|Gemini|Copilot|Midjourney|Kdenlive|DaVinci|Canva|CapCut|YouTube|TikTok|Instagram/i.test(JSON.stringify(eth)), 'AI8.2 names no outside tool or site');
  assert.match(eth.explain.en.join(' '), /no deepfakes and no voice clones of real people, ever/);
  // quadratics: most answers are typed and checked; a negative root is read; the context answers reject negative lengths
  const quad = J('../content/lessons/M8.A6.json');
  assert.ok(quad.practice.filter((p) => p.type === 'num').length >= 15, 'M8.A6: 15+ typed answers, each checked by its calculation');
  assert.equal(canonNum(quad.practice.find((p) => /x² − 49 = 0/.test(p.q.en)).a), canonNum('−7'));
  assert.equal(canonNum(quad.practice.find((p) => /length is 3 cm more than its width/.test(p.q.en)).a), canonNum('5 cm'));
  assert.match(quad.task.en, /Graphs with the grapher/); assert.match(quad.task.en, /Open the sheet/);
  // the week-11 AI Studio block (days 1, 3, 5) teaches AI8.2 and the week-12 math block teaches M8.A6, with no substitute
  for (const day of ['2027-03-15', '2027-03-17', '2027-03-19']) {
    const st = buildPlan(sampleRecord(), cur, day).blocks.find((x) => x.subject === 'studio');
    assert.ok(st?.curated, `week 11 AI Studio (${day}) is taught from its curated lesson`); assert.deepEqual(st.skills8, ['AI8.2']);
    assert.equal(needsSubstitute(st, index, null).need, false, 'week 11 AI Studio needs no substitute');
  }
  for (const day of ['2027-03-22', '2027-03-24', '2027-03-26']) {
    const p = buildPlan(sampleRecord(), cur, day);
    assert.equal(p.week, 12);
    const b = p.blocks.find((x) => x.subject === 'math');
    assert.ok(b?.curated, `week 12 math (${day}) is taught from its curated lesson`); assert.deepEqual(b.skills8, ['M8.A6']);
    assert.equal(needsSubstitute(b, index, null).need, false, 'week 12 math needs no substitute');
  }
  // week 12 English (E8.SPK, public speaking) and science (S8.EVO, evolution evidence and natural selection): full lessons
  // in four languages, every typed answer checked, nothing to draw or print, no outside sites, sheet tasks inside A1–C10
  assert.deepEqual(W12.english, ['E8.SPK']); assert.deepEqual(W12.science, ['S8.EVO']);
  const topics3 = { 'E8.SPK': [/purpose, audience and one clear message/i, /structure: the opening, signposts/i, /evidence you can hear/i, /delivery: voice, pace/i, /listening, questions, discussion and feedback/i],
    'S8.EVO': [/variation and natural selection/i, /fossils and rock layers/i, /anatomy, embryos and DNA/i, /natural selection observed today/i, /artificial selection, new species and antibiotic resistance/i] };
  for (const [id, days] of Object.entries(topics3)) {
    const les = J(`../content/lessons/${id}.json`);
    assert.ok(index.skills[id], `${id} is in the lesson index`);
    for (const l of ['en', 'fr', 'ht', 'es']) {
      assert.ok(les.title[l] && les.explain[l]?.length === les.explain.en.length && les.goals[l]?.length === les.goals.en.length, `${id} has ${l}`);
      assert.ok(les.task[l]?.length > les.task.en.length * 0.7, `${id} task in ${l}`);
      assert.ok(les.days.every((d) => d.focus[l] && d.world?.[l]), `${id}: every day has a focus and a world connection in ${l}`);
      for (const p of les.practice) assert.ok(p.q[l] && p.why[l] && (p.type !== 'mc' || p.o[l]?.length === p.o.en.length), `${id}: every item in ${l}`);
    }
    for (const w of days) assert.ok(les.days.some((d) => w.test(d.focus.en)), `${id} day focus ${w}`);
    assert.ok(les.practice.length >= 15 && les.examples.length >= 2 && les.stretch.length >= 3, `${id}: 15+ practice items, 2 worked examples, 3 stretch`);
    for (const p of les.practice) if (p.type === 'num') assert.ok(p.calc, `${id}: every typed answer has an independent calculation`);
    const blob = JSON.stringify(les);
    assert.ok(!/\b(draw|print)\b/i.test(blob), `${id}: nothing to draw or print`);
    assert.ok(!/https?:|www\./i.test(blob), `${id}: no outside sites`);
    assert.match(les.task.en, /Open the sheet/);
    for (const ref of les.task.en.match(/\b[A-Z]\d+\b/g)) assert.ok(/^[A-C]([1-9]|10)$/.test(ref), `${id} sheet cell ${ref} is inside A1–C10`);
    assert.ok(!/AVERAGE|SUMIF|COUNT\(/.test(les.task.en), `${id}: only SUM in the sheet`);
  }
  // public speaking: timing answers are typed and checked; sources are said aloud; a recording stays in the family
  const spk = J('../content/lessons/E8.SPK.json');
  assert.ok(spk.practice.filter((p) => p.type === 'num').length >= 6, 'E8.SPK: 6+ typed timing and survey answers');
  assert.equal(canonNum(spk.practice.find((p) => /fit in a 3-minute talk/.test(p.q.en)).a), canonNum('420'));
  assert.equal(canonNum(spk.practice.find((p) => /How many words must you cut/.test(p.q.en)).a), canonNum('100'));
  assert.match(spk.task.en, /recording stays in the family and is not posted anywhere/);
  assert.match(spk.task.en, /=SUM\(B2:B6\)/);
  // evolution: half-life and selection arithmetic are typed and checked; the bean experiment names its variables,
  // keeps the student safe and stays within the built-in sheet; antibiotics are used only as a doctor prescribes
  const evo = J('../content/lessons/S8.EVO.json');
  assert.ok(evo.practice.filter((p) => p.type === 'num').length >= 10, 'S8.EVO: 10+ typed answers, each checked by its calculation');
  assert.equal(canonNum(evo.practice.find((p) => /¼ of its original carbon-14/.test(p.q.en)).a), canonNum('11460'));
  assert.equal(canonNum(evo.practice.find((p) => /percent of the survivors are dark/.test(p.q.en)).a), canonNum('87,5'));
  assert.ok(/independent variable/.test(evo.task.en) && /dependent variable/.test(evo.task.en) && /control variables/.test(evo.task.en), 'S8.EVO experiment names its variables');
  assert.ok(/never eat raw dried beans/.test(evo.task.en) && /small children/.test(evo.task.en) && /wash your hands/.test(evo.task.en), 'S8.EVO experiment safety');
  assert.match(evo.explain.en.join(' '), /only when a doctor prescribes them/);
  assert.match(evo.explain.en.join(' '), /we are not descended from chimpanzees/);
  // the week-12 English and science blocks teach them on every school day, with no substitute
  for (const day of ['2027-03-22', '2027-03-24', '2027-03-26']) {
    const p = buildPlan(sampleRecord(), cur, day);
    assert.equal(p.week, 12);
    for (const [subj, id] of [['english', 'E8.SPK'], ['science', 'S8.EVO']]) {
      const b = p.blocks.find((x) => x.subject === subj);
      assert.ok(b?.curated, `week 12 ${subj} (${day}) is taught from its curated lesson`); assert.deepEqual(b.skills8, [id]);
      assert.equal(needsSubstitute(b, index, null).need, false, `week 12 ${subj} needs no substitute`);
    }
  }
  // week 12 world (W8.HS, historical inquiry) and week 13 math (M8.G2, congruence, similarity, transformations, Thales):
  // full lessons in four languages, every typed answer checked, nothing to draw or print, no outside sites, sheet tasks inside A1–C10
  assert.deepEqual(W12.world, ['W8.HS']);
  const W13 = cur.outline.find((o) => o.week === 13);
  assert.deepEqual(W13.math, ['M8.G2']);
  const topics4 = { 'W8.HS': [/asking a historical question/i, /primary and secondary sources/i, /comparing sources: corroboration/i, /building a historical argument/i, /historians disagree/i],
    'M8.G2': [/translations, reflections and rotations/i, /congruence: rigid motions/i, /similarity: enlargements, scale factors/i, /thales' theorem/i, /proof and problems with similar triangles/i] };
  for (const [id, days] of Object.entries(topics4)) {
    const les = J(`../content/lessons/${id}.json`);
    assert.ok(index.skills[id], `${id} is in the lesson index`);
    for (const l of ['en', 'fr', 'ht', 'es']) {
      assert.ok(les.title[l] && les.explain[l]?.length === les.explain.en.length && les.goals[l]?.length === les.goals.en.length, `${id} has ${l}`);
      assert.ok(les.task[l]?.length > les.task.en.length * 0.7, `${id} task in ${l}`);
      assert.ok(les.days.every((d) => d.focus[l] && d.world?.[l]), `${id}: every day has a focus and a world connection in ${l}`);
      for (const p of les.practice) assert.ok(p.q[l] && p.why[l] && (p.type !== 'mc' || p.o[l]?.length === p.o.en.length), `${id}: every item in ${l}`);
      for (const x of les.stretch) assert.ok(x[l], `${id}: stretch in ${l}`);
    }
    for (const w of days) assert.ok(les.days.some((d) => w.test(d.focus.en)), `${id} day focus ${w}`);
    assert.ok(les.practice.length >= 15 && les.examples.length >= 2 && les.stretch.length >= 3, `${id}: 15+ practice items, 2 worked examples, 3 stretch`);
    for (const p of les.practice) if (p.type === 'num') assert.ok(p.calc, `${id}: every typed answer has an independent calculation`);
    const blob = JSON.stringify(les);
    assert.ok(!/\b(draw|print)\b/i.test(blob), `${id}: nothing to draw or print`);
    assert.ok(!/https?:|www\./i.test(blob), `${id}: no outside sites`);
    assert.match(les.task.en, /Open the sheet/);
    for (const ref of les.task.en.match(/\b[A-Z]\d+\b/g)) assert.ok(/^[A-C]([1-9]|10)$/.test(ref), `${id} sheet cell ${ref} is inside A1–C10`);
    assert.ok(!/AVERAGE|SUMIF|COUNT\(/.test(les.task.en), `${id}: only SUM in the sheet`);
  }
  // historical inquiry: OPVL, corroboration and estimates; the family inquiry keeps consent and privacy
  const hs = J('../content/lessons/W8.HS.json');
  assert.ok(hs.practice.filter((p) => p.type === 'num').length >= 6, 'W8.HS: 6+ typed answers, each checked by its calculation');
  assert.equal(canonNum(hs.practice.find((p) => /what percent of the people forced onto the ships died/.test(p.q.en)).a), canonNum('14,4'));
  assert.match(hs.explain.en.join(' '), /Origin — who made it/); assert.match(hs.explain.en.join(' '), /Corroboration means/);
  assert.match(hs.task.en, /may skip any question, and the answers stay in the family/); assert.match(hs.task.en, /no names of people outside the family/);
  assert.match(hs.task.en, /=B2-B1/);
  // congruence and similarity: coordinates only (nothing to sketch), k² and k³, Thales with the whole side, the shadow task is safe
  const g2 = J('../content/lessons/M8.G2.json');
  assert.ok(g2.practice.filter((p) => p.type === 'num').length >= 15, 'M8.G2: 15+ typed answers, each checked by its calculation');
  assert.equal(canonNum(g2.practice.find((p) => /area 12 cm² is enlarged by scale factor 3/.test(p.q.en)).a), canonNum('108 cm²'));
  assert.equal(canonNum(g2.practice.find((p) => /use the whole side AB/.test(p.q.en)).a), canonNum('12,5'));
  assert.equal(canonNum(g2.practice.find((p) => /small jug holds 500 mL/.test(p.q.en)).a), canonNum('4000 mL'));
  assert.match(g2.task.en, /Never look at the Sun/); assert.match(g2.task.en, /=SUM\(C2:C4\)\/3/);
  // the week-12 world block and the week-13 math block teach them on every school day, with no substitute
  for (const day of ['2027-03-22', '2027-03-24', '2027-03-26']) {
    const p = buildPlan(sampleRecord(), cur, day);
    assert.equal(p.week, 12);
    const b = p.blocks.find((x) => x.subject === 'world');
    assert.ok(b?.curated, `week 12 world (${day}) is taught from its curated lesson`); assert.deepEqual(b.skills8, ['W8.HS']);
    assert.equal(needsSubstitute(b, index, null).need, false, 'week 12 world needs no substitute');
  }
  for (const day of ['2027-03-29', '2027-03-31', '2027-04-02']) {
    const p = buildPlan(sampleRecord(), cur, day);
    assert.equal(p.week, 13);
    const b = p.blocks.find((x) => x.subject === 'math');
    assert.ok(b?.curated, `week 13 math (${day}) is taught from its curated lesson`); assert.deepEqual(b.skills8, ['M8.G2']);
    assert.equal(needsSubstitute(b, index, null).need, false, 'week 13 math needs no substitute');
  }
  // week 13 science (S8.INQ, full investigations) and world (W8.EXC, encounters 1450–1750): full lessons in four
  // languages, every typed answer checked, nothing to draw or print, no outside sites, sheet tasks inside A1–C10
  assert.deepEqual(W13.science, ['S8.INQ']); assert.deepEqual(W13.world, ['W8.EXC']);
  const topics5 = { 'S8.INQ': [/questions and hypotheses/i, /variables and fair tests/i, /measurement, uncertainty and repeats/i, /analysing data/i, /evaluating an investigation/i],
    'W8.EXC': [/the world around 1450/i, /1492 in Ayiti/i, /the Columbian Exchange/i, /the Atlantic slave trade and the Middle Passage/i, /resistance and consequences/i] };
  for (const [id, days] of Object.entries(topics5)) {
    const les = J(`../content/lessons/${id}.json`);
    assert.ok(index.skills[id], `${id} is in the lesson index`);
    for (const l of ['en', 'fr', 'ht', 'es']) {
      assert.ok(les.title[l] && les.explain[l]?.length === les.explain.en.length && les.goals[l]?.length === les.goals.en.length, `${id} has ${l}`);
      assert.ok(les.task[l]?.length > les.task.en.length * 0.7, `${id} task in ${l}`);
      assert.ok(les.days.every((d) => d.focus[l] && d.world?.[l]), `${id}: every day has a focus and a world connection in ${l}`);
      for (const p of les.practice) assert.ok(p.q[l] && p.why[l] && (p.type !== 'mc' || p.o[l]?.length === p.o.en.length), `${id}: every item in ${l}`);
      for (const x of les.stretch) assert.ok(x[l], `${id}: stretch in ${l}`);
    }
    for (const w of days) assert.ok(les.days.some((d) => w.test(d.focus.en)), `${id} day focus ${w}`);
    assert.ok(les.practice.length >= 15 && les.examples.length >= 2 && les.stretch.length >= 3, `${id}: 15+ practice items, 2 worked examples, 3 stretch`);
    for (const p of les.practice) if (p.type === 'num') assert.ok(p.calc, `${id}: every typed answer has an independent calculation`);
    const blob = JSON.stringify(les);
    assert.ok(!/\b(draw|print)\b/i.test(blob), `${id}: nothing to draw or print`);
    assert.ok(!/https?:|www\./i.test(blob), `${id}: no outside sites`);
    assert.match(les.task.en, /Open the sheet/);
    for (const ref of les.task.en.match(/\b[A-Z]\d+\b/g)) assert.ok(/^[A-C]([1-9]|10)$/.test(ref), `${id} sheet cell ${ref} is inside A1–C10`);
    assert.ok(!/AVERAGE|SUMIF|COUNT\(/.test(les.task.en), `${id}: only SUM in the sheet`);
  }
  // investigations: mean, half-range uncertainty and percentage uncertainty are typed and checked; the bounce
  // experiment names its variables, repeats, handles anomalies honestly and keeps everyone safe
  const inq = J('../content/lessons/S8.INQ.json');
  assert.ok(inq.practice.filter((p) => p.type === 'num').length >= 10, 'S8.INQ: 10+ typed answers, each checked by its calculation');
  assert.equal(canonNum(inq.practice.find((p) => /What is the mean, in seconds/.test(p.q.en)).a), canonNum('12,6'));
  assert.equal(canonNum(inq.practice.find((p) => /Using half the range/.test(p.q.en)).a), canonNum('0,2'));
  assert.equal(canonNum(inq.practice.find((p) => /percentage uncertainty/.test(p.q.en)).a), canonNum('5'));
  assert.ok(/independent variable/.test(inq.task.en) && /dependent variable/.test(inq.task.en) && /control variables/.test(inq.task.en), 'S8.INQ experiment names its variables');
  assert.match(inq.task.en, /3 times from each height/); assert.match(inq.task.en, /say which result you left out and why/);
  assert.match(inq.task.en, /nobody stands on a chair/); assert.match(inq.task.en, /=B2\/3/);
  assert.match(inq.explain.en.join(' '), /SYSTEMATIC ERRORS/); assert.match(inq.explain.en.join(' '), /CONTROL GROUP/);
  // encounters 1450–1750: dates and estimates are typed and checked; the slave-trade numbers match W8.HS; racism is
  // named as an invented justification; the food task stays at home and in the built-in sheet
  const exc = J('../content/lessons/W8.EXC.json');
  assert.ok(exc.practice.filter((p) => p.type === 'num').length >= 6, 'W8.EXC: 6+ typed answers, each checked by its calculation');
  assert.equal(canonNum(exc.practice.find((p) => /How many years apart are these two events/.test(p.q.en)).a), canonNum('312'));
  assert.equal(canonNum(exc.practice.find((p) => /About how many million died at sea/.test(p.q.en)).a), canonNum('1,8'));
  assert.match(exc.explain.en.join(' '), /about 12\.5 million Africans were forced onto ships between 1501 and 1866, and about 10\.7 million survived/);
  assert.match(exc.explain.en.join(' '), /racist ideas invented to defend it/);
  assert.match(exc.task.en, /=SUM\(B2:B9\)/); assert.match(exc.task.en, /=SUM\(C2:C9\)/);
  // the week-13 science and world blocks teach them on every school day, with no substitute
  for (const day of ['2027-03-29', '2027-03-31', '2027-04-02']) {
    const p = buildPlan(sampleRecord(), cur, day);
    assert.equal(p.week, 13);
    for (const [subj, id] of [['science', 'S8.INQ'], ['world', 'W8.EXC']]) {
      const b = p.blocks.find((x) => x.subject === subj);
      assert.ok(b?.curated, `week 13 ${subj} (${day}) is taught from its curated lesson`); assert.deepEqual(b.skills8, [id]);
      assert.equal(needsSubstitute(b, index, null).need, false, `week 13 ${subj} needs no substitute`);
    }
  }
  // week 14 math (M8.G4, angle and polygon reasoning with proofs) and science (S8.MAT, atoms, periodic table, bonding,
  // equations): full lessons in four languages, every typed answer checked, nothing to draw or print, no outside sites
  const W14 = cur.outline.find((o) => o.week === 14);
  assert.deepEqual(W14.math, ['M8.G4']); assert.deepEqual(W14.science, ['S8.MAT']);
  const topics6 = { 'M8.G4': [/angle facts and the language of proof/i, /parallel lines: corresponding, alternate and co-interior/i, /angles in triangles/i, /polygons: interior and exterior angle sums/i, /writing and checking proofs/i],
    'S8.MAT': [/inside the atom/i, /the periodic table: groups, periods/i, /electron shells/i, /bonding: ionic, covalent and metallic/i, /balanced equations: conservation of mass/i] };
  for (const [id, days] of Object.entries(topics6)) {
    const les = J(`../content/lessons/${id}.json`);
    assert.ok(index.skills[id], `${id} is in the lesson index`);
    for (const l of ['en', 'fr', 'ht', 'es']) {
      assert.ok(les.title[l] && les.explain[l]?.length === les.explain.en.length && les.goals[l]?.length === les.goals.en.length, `${id} has ${l}`);
      assert.ok(les.task[l]?.length > les.task.en.length * 0.7, `${id} task in ${l}`);
      assert.ok(les.days.every((d) => d.focus[l] && d.world?.[l]), `${id}: every day has a focus and a world connection in ${l}`);
      for (const p of les.practice) assert.ok(p.q[l] && p.why[l] && (p.type !== 'mc' || p.o[l]?.length === p.o.en.length), `${id}: every item in ${l}`);
      for (const x of les.stretch) assert.ok(x[l], `${id}: stretch in ${l}`);
    }
    for (const w of days) assert.ok(les.days.some((d) => w.test(d.focus.en)), `${id} day focus ${w}`);
    assert.ok(les.practice.length >= 15 && les.examples.length >= 2 && les.stretch.length >= 3, `${id}: 15+ practice items, 2 worked examples, 3 stretch`);
    assert.ok(les.practice.filter((p) => p.type === 'num').length >= 15, `${id}: 15+ typed answers`);
    for (const p of les.practice) if (p.type === 'num') assert.ok(p.calc, `${id}: every typed answer has an independent calculation`);
    const blob = JSON.stringify(les);
    assert.ok(!/\b(draw|print)\b/i.test(blob), `${id}: nothing to draw or print`);
    assert.ok(!/https?:|www\./i.test(blob), `${id}: no outside sites`);
    assert.match(les.task.en, /Open the sheet/);
    for (const ref of les.task.en.match(/\b[A-Z]\d+\b/g)) assert.ok(/^[A-C]([1-9]|10)$/.test(ref), `${id} sheet cell ${ref} is inside A1–C10`);
    assert.ok(!/AVERAGE|SUMIF|COUNT\(/.test(les.task.en), `${id}: only SUM in the sheet`);
  }
  // angles: reasons on every step, figures not to scale, polygon formulas checked, a counterexample, the ° key
  const g4 = J('../content/lessons/M8.G4.json');
  assert.equal(canonNum(g4.practice.find((p) => /one acute angle is 3 times the other/.test(p.q.en)).a), canonNum('22,5'));
  assert.equal(canonNum(g4.practice.find((p) => /interior angle of a regular polygon is 160°/.test(p.q.en)).a), canonNum('18'));
  assert.equal(canonNum(g4.practice.find((p) => /add up to 1440°/.test(p.q.en)).a), canonNum('10'));
  assert.match(g4.explain.en.join(' '), /NOT to scale/); assert.match(g4.explain.en.join(' '), /one counterexample is enough/);
  assert.match(g4.explain.en.join(' '), /The ° key is among the math keys/);
  assert.match(g4.task.en, /=\(A2-2\)\*180/); assert.match(g4.task.en, /=B2\/A2/);
  // atoms and equations: particles, Mr and balancing checked; the vinegar experiment names its variables and stays safe
  const mat = J('../content/lessons/S8.MAT.json');
  assert.equal(canonNum(mat.practice.find((p) => /chlorine-35/.test(p.q.en)).a), canonNum('18'));
  assert.equal(canonNum(mat.practice.find((p) => /H₂SO₄/.test(p.q.en)).a), canonNum('98'));
  assert.equal(canonNum(mat.practice.find((p) => /CH₄ \+ __O₂/.test(p.q.en)).a), canonNum('2'));
  assert.match(mat.explain.en.join(' '), /conservation of mass/); assert.match(mat.explain.en.join(' '), /change only the big numbers IN FRONT/);
  assert.ok(/independent variable/.test(mat.task.en) && /dependent variable/.test(mat.task.en) && /control variables/.test(mat.task.en), 'S8.MAT experiment names its variables');
  assert.match(mat.task.en, /never taste anything/); assert.match(mat.task.en, /never mix any other household chemicals/);
  assert.match(mat.task.en, /=B2-112/);
  // the week-14 math and science blocks teach them on every school day, with no substitute
  for (const day of ['2027-04-05', '2027-04-07', '2027-04-09']) {
    const p = buildPlan(sampleRecord(), cur, day);
    assert.equal(p.week, 14);
    for (const [subj, id] of [['math', 'M8.G4'], ['science', 'S8.MAT']]) {
      const b = p.blocks.find((x) => x.subject === subj);
      assert.ok(b?.curated, `week 14 ${subj} (${day}) is taught from its curated lesson`); assert.deepEqual(b.skills8, [id]);
      assert.equal(needsSubstitute(b, index, null).need, false, `week 14 ${subj} needs no substitute`);
    }
  }
  // week 14 world (W8.REV, the age of revolutions) and week 15 math (M8.G3, volume and surface area of pyramids,
  // cones and spheres): full lessons in four languages, every typed answer checked, nothing to draw or print, no
  // outside sites, sheet tasks inside A1–C10
  const W15 = cur.outline.find((o) => o.week === 15);
  assert.deepEqual(W14.world, ['W8.REV']); assert.deepEqual(W15.math, ['M8.G3']);
  const topics7 = { 'W8.REV': [/Enlightenment ideas and the American Revolution/i, /The French Revolution/i, /The Haitian Revolution: from Bois Caïman to Vertières/i, /Latin American independence and Haiti's help/i, /Comparing the revolutions/i],
    'M8.G3': [/Prisms and cylinders/i, /Pyramids: one third of a prism/i, /Cones: slant height/i, /Spheres and hemispheres/i, /Composite solids, working backwards and scale/i] };
  for (const [id, days] of Object.entries(topics7)) {
    const les = J(`../content/lessons/${id}.json`);
    assert.ok(index.skills[id], `${id} is in the lesson index`);
    for (const l of ['en', 'fr', 'ht', 'es']) {
      assert.ok(les.title[l] && les.explain[l]?.length === les.explain.en.length && les.goals[l]?.length === les.goals.en.length, `${id} has ${l}`);
      assert.ok(les.task[l]?.length > les.task.en.length * 0.7, `${id} task in ${l}`);
      assert.ok(les.days.every((d) => d.focus[l] && d.world?.[l]), `${id}: every day has a focus and a world connection in ${l}`);
      for (const p of les.practice) assert.ok(p.q[l] && p.why[l] && (p.type !== 'mc' || p.o[l]?.length === p.o.en.length), `${id}: every item in ${l}`);
      for (const x of les.stretch) assert.ok(x[l], `${id}: stretch in ${l}`);
    }
    for (const w of days) assert.ok(les.days.some((d) => w.test(d.focus.en)), `${id} day focus ${w}`);
    assert.ok(les.practice.length >= 15 && les.examples.length >= 2 && les.stretch.length >= 3, `${id}: 15+ practice items, 2 worked examples, 3 stretch`);
    for (const p of les.practice) if (p.type === 'num') assert.ok(p.calc, `${id}: every typed answer has an independent calculation`);
    const blob = JSON.stringify(les);
    assert.ok(!/\b(draw|print)\b/i.test(blob), `${id}: nothing to draw or print`);
    assert.ok(!/https?:|www\./i.test(blob), `${id}: no outside sites`);
    assert.match(les.task.en, /Open the sheet/);
    for (const ref of les.task.en.match(/\b[A-Z]\d+\b/g)) assert.ok(/^[A-C]([1-9]|10)$/.test(ref), `${id} sheet cell ${ref} is inside A1–C10`);
    assert.ok(!/AVERAGE|SUMIF|COUNT\(/.test(les.task.en), `${id}: only SUM in the sheet`);
  }
  // revolutions: dates typed and checked, the contested and painful parts named honestly, the 1825 indemnity matching
  // F8.3, Haiti's help to Bolívar, and Saint-Domingue's population as rounded estimates
  const rev = J('../content/lessons/W8.REV.json');
  assert.ok(rev.practice.filter((p) => p.type === 'num').length >= 6, 'W8.REV: 6+ typed answers, each checked by its calculation');
  assert.equal(canonNum(rev.practice.find((p) => /declared independence in 1776 and Haiti in 1804/.test(p.q.en)).a), canonNum('28'));
  assert.equal(canonNum(rev.practice.find((p) => /By what percentage was it reduced/.test(p.q.en)).a), canonNum('40'));
  const revText = rev.explain.en.join(' ');
  assert.match(revText, /tradition places at Bois Caïman \(its exact date and details are debated\)/);
  assert.match(revText, /an episode historians still debate/);
  assert.match(revText, /about 500,000 enslaved people, about 30,000 white colonists and about 30,000 free people of colour \(estimates vary\)/);
  assert.match(revText, /free the enslaved/); assert.match(revText, /1 January 1804/);
  assert.match(rev.task.en, /=B3-B2/); assert.match(rev.task.en, /=B9-B2/);
  // volume: exact answers in terms of π are read, 3.14 answers with a comma too, and the kitchen check stays safe
  const g3 = J('../content/lessons/M8.G3.json');
  assert.ok(g3.practice.filter((p) => p.type === 'num').length >= 15, 'M8.G3: 15+ typed answers');
  assert.equal(canonNum(g3.practice.find((p) => /A sphere has radius 6 cm. Find its volume/.test(p.q.en)).a), canonNum('288pi'));
  assert.equal(canonNum(g3.practice.find((p) => /A cone has radius 3 cm and height 10 cm/.test(p.q.en)).a), canonNum('94,2'));
  assert.equal(canonNum(g3.practice.find((p) => /Two cones are similar/.test(p.q.en)).a), canonNum('400'));
  assert.match(g3.explain.en.join(' '), /The π key is among the math keys/); assert.match(g3.explain.en.join(' '), /PERPENDICULAR height/);
  assert.match(g3.task.en, /=B2-C2/); assert.match(g3.task.en, /no glass, wipe up spills at once/);
  // the week-14 world block and the week-15 math block teach them on every school day, with no substitute
  for (const [week, subj, id, dates] of [[14, 'world', 'W8.REV', ['2027-04-05', '2027-04-07', '2027-04-09']], [15, 'math', 'M8.G3', ['2027-04-12', '2027-04-14', '2027-04-16']]]) {
    for (const day of dates) {
      const p = buildPlan(sampleRecord(), cur, day);
      assert.equal(p.week, week);
      const b = p.blocks.find((x) => x.subject === subj);
      assert.ok(b?.curated, `week ${week} ${subj} (${day}) is taught from its curated lesson`); assert.deepEqual(b.skills8, [id]);
      assert.equal(needsSubstitute(b, index, null).need, false, `week ${week} ${subj} needs no substitute`);
    }
  }
  // week 15 science (S8.RXN, reactions: conservation of mass, acids and bases, neutralisation, rates) and week 16 math
  // (M8.PS, non-routine problems and justification): full lessons in four languages, every typed answer checked,
  // nothing to draw or print, no outside sites, sheet tasks inside A1–C10 with SUM only
  const W16 = cur.outline.find((o) => o.week === 16);
  assert.deepEqual(W15.science, ['S8.RXN']); assert.deepEqual(W16.math, ['M8.PS']);
  const topics8 = { 'S8.RXN': [/conservation of mass: closed and open containers/i, /Acids, bases and the pH scale/i, /Neutralisation and salts/i, /Rates of reaction: collision theory/i, /Catalysts, combustion/i],
    'M8.PS': [/Pólya's four steps/i, /Bar models and before-and-after/i, /Working backwards and guess, check and improve/i, /Patterns, systematic counting and logical reasoning/i, /Justify: proof, counterexamples/i] };
  for (const [id, days] of Object.entries(topics8)) {
    const les = J(`../content/lessons/${id}.json`);
    assert.ok(index.skills[id], `${id} is in the lesson index`);
    for (const l of ['en', 'fr', 'ht', 'es']) {
      assert.ok(les.title[l] && les.explain[l]?.length === les.explain.en.length && les.goals[l]?.length === les.goals.en.length, `${id} has ${l}`);
      assert.ok(les.task[l]?.length > les.task.en.length * 0.7, `${id} task in ${l}`);
      assert.ok(les.days.every((d) => d.focus[l] && d.world?.[l]), `${id}: every day has a focus and a world connection in ${l}`);
      for (const p of les.practice) assert.ok(p.q[l] && p.why[l] && (p.type !== 'mc' || p.o[l]?.length === p.o.en.length), `${id}: every item in ${l}`);
      for (const x of les.stretch) assert.ok(x[l], `${id}: stretch in ${l}`);
      for (const x of les.examples) assert.ok(x.q[l] && x.steps[l]?.length === x.steps.en.length && x.answer[l], `${id}: worked example in ${l}`);
    }
    for (const w of days) assert.ok(les.days.some((d) => w.test(d.focus.en)), `${id} day focus ${w}`);
    assert.ok(les.practice.length >= 15 && les.examples.length >= 2 && les.stretch.length >= 3, `${id}: 15+ practice items, 2 worked examples, 3 stretch`);
    assert.ok(les.practice.filter((p) => p.type === 'num').length >= 15, `${id}: 15+ typed answers`);
    for (const p of les.practice) if (p.type === 'num') assert.ok(p.calc, `${id}: every typed answer has an independent calculation`);
    const blob = JSON.stringify(les);
    assert.ok(!/\b(draw|print)\b/i.test(blob), `${id}: nothing to draw or print`);
    assert.ok(!/https?:|www\./i.test(blob), `${id}: no outside sites`);
    assert.match(les.task.en, /Open the sheet/);
    for (const ref of les.task.en.match(/\b[A-Z]\d+\b/g)) assert.ok(/^[A-C]([1-9]|10)$/.test(ref), `${id} sheet cell ${ref} is inside A1–C10`);
    assert.ok(!/AVERAGE|SUMIF|COUNT\(/.test(les.task.en), `${id}: only SUM in the sheet`);
  }
  // reactions: conservation of mass in open and closed containers, the pH scale counted in powers of 10, rates and a
  // catalyst checked; the kitchen experiment names its variables, keeps cleaning products out and needs no tasting
  const rxn = J('../content/lessons/S8.RXN.json');
  assert.equal(canonNum(rxn.practice.find((p) => /OPEN cup/.test(p.q.en)).a), canonNum('1,76'));
  assert.equal(canonNum(rxn.practice.find((p) => /pH 3 than a solution of pH 5/.test(p.q.en)).a), canonNum('100'));
  assert.equal(canonNum(rxn.practice.find((p) => /between 20 s and 40 s/.test(p.q.en)).a), canonNum('0,8'));
  assert.equal(canonNum(rxn.practice.find((p) => /SEALED bottle/.test(p.q.en)).a), canonNum('54'));
  const rxnText = rxn.explain.en.join(' ');
  assert.match(rxnText, /acid \+ base → salt \+ water/); assert.match(rxnText, /activation energy/); assert.match(rxnText, /never mix cleaning products/i);
  assert.ok(/independent variable/.test(rxn.task.en) && /dependent variable/.test(rxn.task.en) && /control variables/.test(rxn.task.en), 'S8.RXN experiment names its variables');
  assert.match(rxn.task.en, /never taste anything/); assert.match(rxn.task.en, /never mix bleach or any cleaning product/);
  assert.match(rxn.task.en, /a parent handles the hot water/); assert.match(rxn.task.en, /=B2\/3/);
  // problem solving: before–after, working backwards, patterns, rates and rounding checked; a proof and a counterexample
  const ps = J('../content/lessons/M8.PS.json');
  assert.equal(canonNum(ps.practice.find((p) => /Jean gave Luc 12 marbles/.test(p.q.en)).a), canonNum('36'));
  assert.equal(canonNum(ps.practice.find((p) => /halve the result/.test(p.q.en)).a), canonNum('11'));
  assert.equal(canonNum(ps.practice.find((p) => /average speed for the whole trip/.test(p.q.en)).a), canonNum('4,8'));
  assert.equal(canonNum(ps.practice.find((p) => /buses with 45 seats/.test(p.q.en)).a), canonNum('6'));
  assert.equal(canonNum(ps.practice.find((p) => /1 \+ 2 \+ 3 \+ … \+ 50/.test(p.q.en)).a), canonNum('1 275'));
  assert.match(ps.explain.en.join(' '), /one COUNTEREXAMPLE is enough/); assert.match(ps.explain.en.join(' '), /LOOK BACK/);
  assert.match(ps.examples[1].steps.en.join(' '), /3\(n \+ 1\)/);
  assert.match(ps.task.en, /=A2\*\(A2-1\)\/2/); assert.match(ps.task.en, /=SUM\(C3:C9\)/);
  // the week-15 science block and the week-16 math block teach them on every school day, with no substitute
  for (const [week, subj, id, dates] of [[15, 'science', 'S8.RXN', ['2027-04-12', '2027-04-14', '2027-04-16']], [16, 'math', 'M8.PS', ['2027-04-19', '2027-04-21', '2027-04-23']]]) {
    for (const day of dates) {
      const p = buildPlan(sampleRecord(), cur, day);
      assert.equal(p.week, week);
      const b = p.blocks.find((x) => x.subject === subj);
      assert.ok(b?.curated, `week ${week} ${subj} (${day}) is taught from its curated lesson`); assert.deepEqual(b.skills8, [id]);
      assert.equal(needsSubstitute(b, index, null).need, false, `week ${week} ${subj} needs no substitute`);
    }
  }
  // week 16 science (S8.FOR, forces, pressure, moments, Newton's laws) and week 17 math (M8.A1, equations with the
  // unknown on both sides, changing the subject): full lessons in four languages, every typed answer checked
  const W17 = cur.outline.find((o) => o.week === 17);
  assert.deepEqual(W16.science, ['S8.FOR']); assert.deepEqual(W17.math, ['M8.A1', 'M8.A2']);
  const topics9 = { 'S8.FOR': [/Forces, resultant force, mass and weight/i, /first and second laws/i, /third law, friction and terminal velocity/i, /Pressure in solids, liquids and gases/i, /Moments, levers and stability/i],
    'M8.A1': [/unknown on both sides: the balance method/i, /Brackets, fractions and decimals/i, /One solution, no solution or infinitely many/i, /Equations from word problems/i, /Changing the subject of a formula/i],
    'M8.A2': [/Direct proportion: y = kx/i, /Solving direct-proportion problems/i, /Inverse proportion: y = k\/x/i, /Solving inverse-proportion problems/i, /squares, inverse squares, and choosing a model/i],
    'M8.A3': [/Functions: one output for each input/i, /Slope as a rate of change/i, /y = mx \+ c: slope, intercept/i, /Finding the equation/i, /Comparing functions and describing graphs/i],
    'M8.A4': [/What a system is/i, /The graphical method/i, /Substitution/i, /Elimination/i, /Systems from real problems/i] };
  for (const [id, days] of Object.entries(topics9)) {
    const les = J(`../content/lessons/${id}.json`);
    assert.ok(index.skills[id], `${id} is in the lesson index`);
    for (const l of ['en', 'fr', 'ht', 'es']) {
      assert.ok(les.title[l] && les.explain[l]?.length === les.explain.en.length && les.goals[l]?.length === les.goals.en.length, `${id} has ${l}`);
      assert.ok(les.task[l]?.length > les.task.en.length * 0.7, `${id} task in ${l}`);
      assert.ok(les.days.every((d) => d.focus[l] && d.world?.[l]), `${id}: every day has a focus and a world connection in ${l}`);
      for (const p of les.practice) assert.ok(p.q[l] && p.why[l] && (p.type !== 'mc' || p.o[l]?.length === p.o.en.length), `${id}: every item in ${l}`);
      for (const x of les.stretch) assert.ok(x[l], `${id}: stretch in ${l}`);
      for (const x of les.examples) assert.ok(x.q[l] && x.steps[l]?.length === x.steps.en.length && x.answer[l], `${id}: worked example in ${l}`);
    }
    for (const w of days) assert.ok(les.days.some((d) => w.test(d.focus.en)), `${id} day focus ${w}`);
    assert.ok(les.practice.length >= 15 && les.examples.length >= 2 && les.stretch.length >= 3, `${id}: 15+ practice items, 2 worked examples, 3 stretch`);
    assert.ok(les.practice.filter((p) => p.type === 'num').length >= 15, `${id}: 15+ typed answers`);
    for (const p of les.practice) if (p.type === 'num') assert.ok(p.calc, `${id}: every typed answer has an independent calculation`);
    const blob = JSON.stringify(les);
    assert.ok(!/\b(draw|print)\b/i.test(blob), `${id}: nothing to draw or print`);
    assert.ok(!/https?:|www\./i.test(blob), `${id}: no outside sites`);
    assert.match(les.task.en, /Open the sheet/);
    for (const ref of les.task.en.match(/\b[A-Z]\d+\b/g)) assert.ok(/^[A-C]([1-9]|10)$/.test(ref), `${id} sheet cell ${ref} is inside A1–C10`);
    assert.ok(!/AVERAGE|SUMIF|COUNT\(/.test(les.task.en), `${id}: only SUM in the sheet`);
  }
  // forces: weight, F = m × a with the resultant force first, pressure, hydraulics and moments checked; answers with
  // units (N, m/s², Pa, N·m) are read; the home experiment names its variables and its safety rules
  const fo = J('../content/lessons/S8.FOR.json');
  assert.equal(canonNum(fo.practice.find((p) => /Moon, where g = 1.6/.test(p.q.en)).a), canonNum('72 N'));
  assert.equal(canonNum(fo.practice.find((p) => /driving force of 2,500 N/.test(p.q.en)).a), canonNum('2 m/s²'));
  assert.equal(canonNum(fo.practice.find((p) => /from 0 to 20 m\/s in 8 s/.test(p.q.en)).a), canonNum('2,5 m/s²'));
  assert.equal(canonNum(fo.practice.find((p) => /elephant/.test(p.q.en)).a), canonNum('125 000 Pa'));
  assert.equal(canonNum(fo.practice.find((p) => /car jack/.test(p.q.en)).a), canonNum('5000 N'));
  assert.equal(canonNum(fo.practice.find((p) => /door with 20 N/.test(p.q.en)).a), canonNum('16 N·m'));
  const foText = fo.explain.en.join(' ');
  assert.match(foText, /W = m × g/); assert.match(foText, /F = m × a/); assert.match(foText, /p = F ÷ A/); assert.match(foText, /PRINCIPLE OF MOMENTS/); assert.match(foText, /act on DIFFERENT objects/);
  assert.ok(/independent variable/.test(fo.task.en) && /dependent variable/.test(fo.task.en) && /control variables/.test(fo.task.en), 'S8.FOR experiment names its variables');
  assert.match(fo.task.en, /a parent is present/); assert.match(fo.task.en, /nobody stands on a chair/); assert.match(fo.task.en, /=B2\/A2/);
  // equations: both sides, brackets, fractions, decimals, word problems and formulas checked; no-solution and identity
  // recognised; fraction and negative answers read
  const eq = J('../content/lessons/M8.A1.json');
  assert.equal(canonNum(eq.practice.find((p) => /4 − 3x = x \+ 24/.test(p.q.en)).a), canonNum('−5'));
  assert.equal(canonNum(eq.practice.find((p) => /\(2x − 1\)\/3 = \(x \+ 4\)\/5/.test(p.q.en)).a), canonNum('17/7'));
  assert.equal(canonNum(eq.practice.find((p) => /\(x \+ 5\)\/4/.test(p.q.en)).a), canonNum('3,8'));
  assert.equal(canonNum(eq.practice.find((p) => /riddle of Diophantus/.test(p.q.en)).a), canonNum('84'));
  assert.equal(canonNum(eq.practice.find((p) => /Phone plan A/.test(p.q.en)).a), canonNum('80'));
  assert.equal(canonNum(eq.practice.find((p) => /scales show the same number/.test(p.q.en)).a), canonNum('-40'));
  const eqText = eq.explain.en.join(' ');
  assert.match(eqText, /infinitely many solutions/); assert.match(eqText, /there is no solution/); assert.match(eqText, /C = 5\(F − 32\)\/9/); assert.match(eqText, /r = √\(A\/π\)/);
  assert.ok(eq.practice.some((p) => p.type === 'mc' && /3x \+ 1 = 3x \+ 5/.test(p.q.en) && /None/.test(p.o.en[p.a])), 'a no-solution equation is recognised');
  assert.ok(eq.practice.some((p) => p.type === 'mc' && /2\(x \+ 3\) = 2x \+ 6/.test(p.q.en) && /Infinitely many/.test(p.o.en[p.a])), 'an identity is recognised');
  assert.match(eq.task.en, /=20\+0.05\*A2/); assert.match(eq.task.en, /only prices your parent agrees to share/);
  // proportion: direct (constant ratio), inverse (constant product), squares and inverse squares checked; the model
  // test tells proportional from merely increasing; the home task keeps family numbers private and names its safety
  const pr = J('../content/lessons/M8.A2.json');
  assert.equal(canonNum(pr.practice.find((p) => /5 m of cloth cost \$35/.test(p.q.en)).a), canonNum('56'));
  assert.equal(canonNum(pr.practice.find((p) => /6 workers paint a school/.test(p.q.en)).a), canonNum('15'));
  assert.equal(canonNum(pr.practice.find((p) => /stretches 3 cm/.test(p.q.en)).a), canonNum('7,5'));
  assert.equal(canonNum(pr.practice.find((p) => /proportional to x², and y = 12/.test(p.q.en)).a), canonNum('75'));
  assert.equal(canonNum(pr.practice.find((p) => /small lamp/.test(p.q.en)).a), canonNum('4'));
  const prText = pr.explain.en.join(' ');
  assert.match(prText, /THROUGH THE ORIGIN/); assert.match(prText, /the PRODUCT stays the same/); assert.match(prText, /NOT proportional/); assert.match(prText, /ASSUMPTIONS/);
  assert.ok(pr.practice.some((p) => p.type === 'mc' && /taxi charges \$3 plus \$2 per km/.test(p.q.en) && /does not pass through the origin/.test(p.o.en[p.a])), 'a fixed fee is not proportional');
  assert.match(pr.task.en, /=75\*A2/); assert.match(pr.task.en, /=B2\/A2/); assert.match(pr.task.en, /a parent is present/);
  // functions and lines: slope from points, tables and forms, c from a point, rates with units, comparing functions
  const fn = J('../content/lessons/M8.A3.json');
  assert.equal(canonNum(fn.practice.find((p) => /through \(2, 1\) and \(6, −7\)/.test(p.q.en)).a), canonNum('−2'));
  assert.equal(canonNum(fn.practice.find((p) => /slope 3 and passes through \(2, 7\)/.test(p.q.en)).a), canonNum('1'));
  assert.equal(canonNum(fn.practice.find((p) => /Rewrite 2x \+ y = 6/.test(p.q.en)).a), canonNum('-2'));
  assert.equal(canonNum(fn.practice.find((p) => /rises 30 m over/.test(p.q.en)).a), canonNum('7,5'));
  assert.equal(canonNum(fn.practice.find((p) => /freezes at 0 °C = 32 °F/.test(p.q.en)).a), canonNum('1,8'));
  const fnText = fn.explain.en.join(' ');
  assert.match(fnText, /EXACTLY ONE output/); assert.match(fnText, /m = rise ÷ run/); assert.match(fnText, /SIMILAR/); assert.match(fnText, /F = 1.8C \+ 32/);
  assert.ok(fn.practice.some((p) => p.type === 'mc' && /NOT a function/.test(p.q.en) && /1, 2, 2, 3/.test(p.o.en[p.a])), 'a repeated input is not a function');
  assert.match(fn.task.en, /=0.3\*A2\+12/); assert.match(fn.task.en, /=B3-B2/); assert.match(fn.task.en, /only numbers your parent agrees to share/);
  // simultaneous equations: elimination, substitution, negative and fraction answers, word problems; parallel lines
  // and the same line recognised; the sheet task finds where two lines cross, also between rows
  const si = J('../content/lessons/M8.A4.json');
  assert.equal(canonNum(si.practice.find((p) => /2x \+ 3y = 13 and 5x − 2y = 4/.test(p.q.en)).a), canonNum('2'));
  assert.equal(canonNum(si.practice.find((p) => /x \+ y = 2 and x − y = 8/.test(p.q.en)).a), canonNum('−3'));
  assert.equal(canonNum(si.practice.find((p) => /2x \+ y = 7 and x − y = 1/.test(p.q.en)).a), canonNum('8/3'));
  assert.equal(canonNum(si.practice.find((p) => /adult tickets at \$5/.test(p.q.en)).a), canonNum('20'));
  assert.equal(canonNum(si.practice.find((p) => /Diophantus/.test(p.q.en)).a), canonNum('30'));
  assert.equal(canonNum(si.practice.find((p) => /one avocado cost/.test(p.q.en)).a), canonNum('3,5'));
  const siText = si.explain.en.join(' ');
  assert.match(siText, /BOTH original equations/); assert.match(siText, /NO solution/); assert.match(siText, /INFINITELY MANY/); assert.match(siText, /MULTIPLY first/);
  assert.ok(si.practice.some((p) => p.type === 'mc' && /y = 3x \+ 2 and y = 3x − 4/.test(p.q.en) && /parallel/.test(p.o.en[p.a])), 'parallel lines: no solution');
  assert.ok(si.practice.some((p) => p.type === 'mc' && /4x \+ 2y = 10/.test(p.q.en) && /same line/.test(p.o.en[p.a])), 'the same line: infinitely many');
  assert.match(si.task.en, /=2\*A2\+1/); assert.match(si.task.en, /=7-A2/); assert.match(si.task.en, /A10 type 1.5/); assert.match(si.task.en, /only prices your parent agrees to share/);
  // every skill of the 8th-grade year now has its curated lesson: no outline week needs a substitute any more
  for (const o of cur.outline) for (const subj of ['math', 'english', 'science', 'world', 'finance', 'ai']) for (const id of o[subj] || []) assert.ok(index.skills[id], `week ${o.week} ${subj}: ${id} has a curated lesson`);
  // the week-16 science block, the week-17 math block (M8.A1 + M8.A2) and the week-18 math block (M8.A3 + M8.A4)
  // teach them with no substitute
  for (const [week, subj, id, skills, dates] of [[16, 'science', 'S8.FOR', ['S8.FOR'], ['2027-04-19', '2027-04-21', '2027-04-23']], [17, 'math', 'M8.A1', ['M8.A1', 'M8.A2'], ['2027-04-26', '2027-04-28', '2027-04-30']], [17, 'math', 'M8.A2', ['M8.A1', 'M8.A2'], ['2027-04-26', '2027-04-28', '2027-04-30']], [18, 'math', 'M8.A3', ['M8.A3', 'M8.A4'], ['2027-05-03', '2027-05-05', '2027-05-07']], [18, 'math', 'M8.A4', ['M8.A3', 'M8.A4'], ['2027-05-03', '2027-05-05', '2027-05-07']]]) {
    for (const day of dates) {
      const p = buildPlan(sampleRecord(), cur, day);
      assert.equal(p.week, week);
      const b = p.blocks.find((x) => x.subject === subj);
      assert.ok(b?.curated, `week ${week} ${subj} (${day}) is taught from its curated lesson`); assert.deepEqual(b.skills8, skills);
      const sub = needsSubstitute(b, index, null);
      assert.equal(sub.need, false, `week ${week} ${subj} needs no substitute`); assert.ok(!sub.missing8.includes(id), `week ${week} ${subj} teaches ${id}`);
    }
  }
});

test('26. Jake\'s math repair lessons (build plan item 10, priority (e), Dec 11 2026): every root-finder node is repaired by a curated K–12 lesson at or below its grade; the written ones (M5.OA1 order of operations, M5.NBT1 decimals, M5.NF1 and M5.NF2 fractions, M5.MD1 volume, M6.NS2 negative numbers, M6.RP1 ratios and unit rates, M6.RP2 percents, M6.EE2 expressions with variables, M6.EE3 equivalent expressions, M6.EE4 one-step equations and inequalities, M6.NS3 coordinates in four quadrants, M6.G1 area of polygons, M6.EE1 powers and square roots, M6.SP1 mean, median, mode and range, M6.PR1 simple probability, M7.NS2 multiplying and dividing rational numbers, and the grade-4 lessons) are full answer-checked lessons in four languages; a repair day opens the lesson of the lowest weak node first and walks up the chain session by session', async () => {
  const { REPAIR_LESSONS, pickRepairLesson, repairLessonList } = await import('../js/engine/repair.js');
  const index = J('../content/lessons/index.json'), k12 = J('../content/k12/skills.json');
  for (const [node, n] of Object.entries(tests.rootmap.nodes)) {
    assert.ok(REPAIR_LESSONS[node]?.length, `${node} has a repair lesson planned`);
    for (const id of REPAIR_LESSONS[node]) {
      const sk = k12.skills[id]; assert.ok(sk && sk.subject === 'math', `${node} → ${id} is a K–12 math skill`);
      assert.ok(sk.grade <= n.grade, `${node} (grade ${n.grade}) is repaired at or below its grade (${id}: grade ${sk.grade})`);
    }
  }
  // written so far (raise this list as repair lessons are added)
  const WRITTEN = ['M4.OA1', 'M4.OA2', 'M4.NF1', 'M4.OA3', 'M4.G1', 'M5.OA1', 'M5.NBT1', 'M5.NF1', 'M5.NF2', 'M5.MD1', 'M6.NS2', 'M6.RP1', 'M6.RP2', 'M6.EE2', 'M6.EE3', 'M6.EE4', 'M6.NS3', 'M6.G1', 'M6.EE1', 'M6.SP1', 'M6.PR1', 'M7.NS2'];
  for (const id of WRITTEN) assert.ok(index.skills[id], `${id} is written`);
  const topics = { 'M5.OA1': [/multiply and divide before/i, /brackets first/i, /powers/i, /left to right/i, /word problems/i],
    'M5.NBT1': [/place value to thousandths/i, /comparing, ordering and rounding/i, /line up the decimal points/i, /count the decimal places/i, /dividing decimals/i],
    'M5.NF1': [/equivalent fractions and common denominators/i, /adding fractions with unlike/i, /subtracting fractions with unlike/i, /mixed numbers/i, /benchmarks/i],
    'M5.NF2': [/fraction of a quantity/i, /multiplying fractions/i, /mixed numbers and area/i, /dividing fractions/i, /choosing the operation/i],
    'M5.MD1': [/counting unit cubes/i, /length × width × height/i, /base area × height/i, /composite solids/i, /cubic units, missing edges/i],
    'M6.NS2': [/number line, opposites and absolute value/i, /comparing and ordering negative/i, /adding positive and negative/i, /subtracting negative numbers/i, /temperature, height and money/i],
    'M6.RP1': [/part-to-part and part-to-whole/i, /equivalent ratios and ratio tables/i, /unit rates and unit prices/i, /speed and other rates/i, /sharing in a ratio/i],
    'M6.RP2': [/per hundred/i, /percents, fractions and decimals/i, /percent of a quantity/i, /what percent one number is of another/i, /whole from a part and a percent/i],
    'M6.EE2': [/variables, terms and coefficients/i, /writing expressions from words/i, /substituting and evaluating/i, /powers and negative values/i, /formulas from real life/i],
    'M6.EE3': [/like terms and simplifying/i, /distributive property: expanding/i, /expanding with negative/i, /factorising/i, /proving that expressions are equivalent/i],
    'M6.EE4': [/equations as balances/i, /adding and subtracting/i, /multiplying and dividing/i, /writing equations from words/i, /inequalities and number lines/i],
    'M6.NS3': [/axes, origin and ordered pairs/i, /four quadrants/i, /distance along/i, /reflections in the axes/i, /shapes, perimeter and area/i],
    'M6.G1': [/area of rectangles and square units/i, /parallelograms: base × perpendicular height/i, /triangles: half/i, /trapezoids/i, /composite shapes and polygons/i],
    'M6.EE1': [/repeated multiplication: base and exponent/i, /square numbers and square roots/i, /cube numbers and powers of ten/i, /order of operations/i, /growth, area and volume/i],
    'M6.SP1': [/the mean: add everything/i, /the median: put the values in order/i, /the mode and the range/i, /outliers and choosing the best average/i, /working backwards and frequency tables/i],
    'M6.PR1': [/probability scale from 0/i, /equally likely outcomes/i, /does not happen: 1 − P/i, /experimental probability/i, /expected results and fair games/i],
    'M7.NS2': [/multiplying integers: the sign rules/i, /dividing integers, the fraction bar and powers/i, /negative fractions and decimals/i, /terminating and repeating/i, /order of operations and real contexts/i] };
  for (const [id, days] of Object.entries(topics)) {
    const les = J(`../content/lessons/${id}.json`);
    for (const l of ['en', 'fr', 'ht', 'es']) {
      assert.ok(les.title[l] && les.explain[l]?.length === les.explain.en.length && les.goals[l]?.length === les.goals.en.length, `${id} has ${l}`);
      assert.ok(les.task[l]?.length > les.task.en.length * 0.7, `${id} task in ${l}`);
      assert.ok(les.days.every((d) => d.focus[l] && d.world?.[l]), `${id}: every day has a focus and a world connection in ${l}`);
    }
    for (const w of days) assert.ok(les.days.some((d) => w.test(d.focus.en)), `${id} day focus ${w}`);
    assert.ok(les.practice.length >= 15 && les.examples.length >= 2 && les.stretch.length >= 3, `${id}: 15+ practice items, 2 worked examples, 3 stretch`);
    for (const p of les.practice) if (p.type === 'num') assert.equal(canonNum(p.a), canonNum(p.calc), `${id}: ${p.q.en} — key matches its independent calculation`);
    const blob = JSON.stringify(les);
    assert.ok(!/\b(draw|print)\b/i.test(blob), `${id}: nothing to draw or print`);
    assert.ok(!/https?:|www\./i.test(blob), `${id}: no outside sites`);
  }
  // the mistakes the root finder looks for are taught and practised
  const ord = J('../content/lessons/M5.OA1.json'), dec = J('../content/lessons/M5.NBT1.json');
  const key = (les, re) => les.practice.find((p) => re.test(p.q.en))?.a;
  assert.equal(key(ord, /^3 \+ 4 × 5/), '23'); assert.equal(key(ord, /^20 − 12 ÷ 4/), '17'); assert.equal(key(ord, /^\(8 − 2\) × 3 \+ 4²/), '34');
  assert.equal(key(dec, /^3\.7 \+ 0\.45/), '4.15'); assert.equal(key(dec, /^0\.6 × 0\.3/), '0.18');
  const fop = J('../content/lessons/M5.NF1.json'), fmul = J('../content/lessons/M5.NF2.json');
  assert.equal(canonNum(key(fop, /^1\/2 \+ 1\/3/)), canonNum('5/6')); assert.equal(canonNum(key(fop, /^3\/4 − 1\/6/)), canonNum('7/12')); assert.equal(canonNum(key(fop, /^2 1\/2 \+ 1 3\/4/)), canonNum('4.25'));
  assert.equal(canonNum(key(fmul, /^2\/3 × 3\/4/)), canonNum('1/2')); assert.equal(canonNum(key(fmul, /^3\/4 ÷ 1\/2/)), canonNum('1.5')); assert.equal(canonNum(key(fmul, /^What is 2\/5 of 30/)), '12');
  const vol = J('../content/lessons/M5.MD1.json'), neg = J('../content/lessons/M6.NS2.json');
  assert.equal(key(vol, /^A box is 3 in by 4 in by 5 in/), '60'); assert.equal(key(vol, /^How many 1-inch cubes fill a box that is 2 in by 2 in by 6 in/), '24');
  assert.equal(vol.practice.find((p) => /^Volume is measured in/.test(p.q.en)).o.en[0], 'cubic units, like cm³');
  assert.equal(neg.practice.find((p) => /^Which number is smaller, −7 or −2/.test(p.q.en)).o.en[0], '−7');
  assert.equal(canonNum(key(neg, /^−5 \+ 8 =/)), '3'); assert.equal(canonNum(key(neg, /^4 − \(−6\) =/)), '10');
  const rat = J('../content/lessons/M6.RP1.json'), pct = J('../content/lessons/M6.RP2.json');
  assert.equal(canonNum(key(rat, /^3 notebooks cost \$7\.50/)), '2.5'); assert.equal(key(rat, /^The ratio 15 : 25 is equal to 3 :/), '5');
  assert.equal(rat.practice.find((p) => /^A recipe uses 2 cups of flour for every 3 cups of milk/.test(p.q.en)).o.en[0], '9 cups');
  // M6.EE2 / M6.EE3 (Dec 12 2026): the root finder's R.EXPR and R.DIST mistakes are practised; every new lesson interleaves 2–3 named review items from earlier lessons and carries an advanced part
  const ee2 = J('../content/lessons/M6.EE2.json'), ee3 = J('../content/lessons/M6.EE3.json');
  assert.equal(key(ee2, /^Find the value of 4x \+ 3 when x = 5/), '23'); assert.equal(key(ee2, /^Find the value of x² − 2x when x = 3/), '3');
  assert.equal(ee2.practice.find((p) => /^Which expression means "7 less than a number n"/.test(p.q.en)).o.en[0], 'n − 7');
  assert.equal(ee3.practice.find((p) => /^Expand: 3\(x \+ 4\)/.test(p.q.en)).o.en[0], '3x + 12');
  assert.equal(ee3.practice.find((p) => /^Simplify: 4a \+ 2 \+ 3a − 5/.test(p.q.en)).o.en[0], '7a − 3');
  assert.equal(ee3.practice.find((p) => /^Expand: −2\(x − 5\)/.test(p.q.en)).o.en[0], '−2x + 10');
  // M6.EE4 / M6.NS3 (Dec 12 2026): the root finder's R.EQ1 and R.COORD mistakes are practised
  const ee4 = J('../content/lessons/M6.EE4.json'), ns3 = J('../content/lessons/M6.NS3.json');
  assert.equal(canonNum(key(ee4, /^Solve: x \+ 9 = 4/)), '-5'); assert.equal(key(ee4, /^Solve: 6x = 42/), '7'); assert.equal(key(ee4, /^Solve: x\/4 = 3/), '12');
  assert.equal(ns3.practice.find((p) => /^Which point is in the top-left quadrant/.test(p.q.en)).o.en[0], '(−3, 2)');
  assert.equal(key(ns3, /^How far apart are the points \(−4, 1\) and \(2, 1\)/), '6');
  assert.equal(ns3.practice.find((p) => /^To plot the point \(5, −3\) from the origin/.test(p.q.en)).o.en[0], '5 right, 3 down');
  // M6.G1 / M6.EE1 (Dec 12 2026): the root finder's R.AREA and R.EXP mistakes are practised
  const g1 = J('../content/lessons/M6.G1.json'), ee1 = J('../content/lessons/M6.EE1.json');
  assert.equal(key(g1, /^A rectangle is 9 ft by 4 ft/), '36'); assert.equal(key(g1, /^A triangle has base 10 in and height 6 in/), '30'); assert.equal(key(g1, /^A parallelogram has base 8 cm, height 5 cm and slanted side 6 cm/), '40');
  assert.equal(key(ee1, /^What is 2⁵/), '32'); assert.equal(key(ee1, /^What is 10³/), '1000'); assert.equal(key(ee1, /^Calculate 3² \+ 4²/), '25');
  // M6.SP1 / M6.PR1 (Dec 12 2026): the root finder's R.STAT and R.PROB mistakes are practised
  const sp1 = J('../content/lessons/M6.SP1.json'), pr1 = J('../content/lessons/M6.PR1.json');
  assert.equal(key(sp1, /^Find the mean of 6, 8 and 10/), '8'); assert.equal(key(sp1, /^Find the median of 9, 2, 7, 4, 5/), '5'); assert.equal(key(sp1, /^Find the mean of 3, 5 and 10/), '6');
  assert.equal(canonNum(key(pr1, /^A bag has 3 red and 7 blue counters/)), canonNum('3/10')); assert.equal(canonNum(key(pr1, /^A fair six-sided die is rolled\. What is the probability of an even number/)), canonNum('1/2'));
  assert.equal(pr1.practice.find((p) => /^What is the probability of an event that is impossible/.test(p.q.en)).o.en[0], '0');
  // M7.NS2 (Dec 12 2026): the root finder's R.INTMUL mistakes are practised — the last repair lesson
  const ns2b = J('../content/lessons/M7.NS2.json');
  assert.equal(key(ns2b, /^Calculate −3 × −4\./), '12'); assert.equal(canonNum(key(ns2b, /^Calculate −20 ÷ 5\./)), '-4'); assert.equal(canonNum(key(ns2b, /^Calculate \(−2\)³\./)), '-8');
  assert.equal(ns2b.practice.find((p) => /^Which fraction is equal to a repeating decimal/.test(p.q.en)).o.en[0], '7/12');
  for (const les of [ee2, ee3, ee4, ns3, g1, ee1, sp1, pr1, ns2b]) {
    const rev = les.practice.filter((p) => /^Review \((M\d\.[A-Z]+\d) — /.test(p.q.en));
    assert.ok(rev.length >= 2 && rev.length <= 3, `${les.skill}: 2–3 interleaved review items`);
    for (const p of rev) { const from = p.q.en.match(/^Review \(([^ ]+) /)[1]; assert.ok(index.skills[from] && from !== les.skill, `${les.skill}: review item names an earlier written lesson (${from})`); assert.match(p.q.fr, /^Révision \(/); assert.match(p.q.ht, /^Revizyon \(/); assert.match(p.q.es, /^Repaso \(/); }
    assert.ok(les.advanced && les.advanced.practice.length >= 8, `${les.skill} has an advanced part`);
  }
  assert.equal(key(pct, /^What is 25% of 80/), '20'); assert.equal(key(pct, /^Write 3\/5 as a percent/), '60'); assert.equal(key(pct, /^12 is what percent of 48/), '25');
  // the chain: lowest grade first, unwritten lessons skipped, never an invented lesson
  const chain = { fixFirst: ['R.ORDER', 'R.EXPR', 'R.DEC'], slots: 4 };
  assert.deepEqual(repairLessonList(chain.fixFirst, index), ['M5.OA1', ...(index.skills['M6.EE2'] ? ['M6.EE2'] : []), 'M5.NBT1'], 'chain order, written lessons only');
  assert.equal(pickRepairLesson({ ...chain, slot: 0 }, index).lesson, 'M5.OA1');
  assert.equal(pickRepairLesson({ ...chain, slot: 0 }, index).node, 'R.ORDER');
  assert.equal(pickRepairLesson({ ...chain, slot: 3 }, index).lesson, repairLessonList(chain.fixFirst, index).at(-1));
  assert.equal(pickRepairLesson({ fixFirst: [], slot: 0, slots: 3 }, index), null, 'no weak earlier skill → no repair lesson');
  assert.equal(pickRepairLesson({ fixFirst: ['R.NOPE'], slot: 0, slots: 3 }, index), null, 'an unknown node gets nothing invented');
  // the daily plan tells the block which repair session today is
  const rec = sampleRecord();
  rec.baseline = { ...(rec.baseline || {}), repair: [{ skill: 'M7.EE2', kind: 'repair', status: 'gap', root: 'grade 5', fixFirst: chain.fixFirst, sessions: 4, slots: [1, 2, 3, 4].map((d) => ({ week: 2, day: d, when: 'before' })) }] };
  const plan = buildPlan(rec, cur, '2027-01-12');      // week 2 day 2
  assert.equal(plan.week, 2); assert.equal(plan.day, 2);
  const rp = plan.blocks.find((b) => b.subject === 'math').repair?.[0];
  assert.ok(rp, 'the math block carries the repair');
  assert.equal(rp.slot, 1); assert.equal(rp.slots, 4); assert.deepEqual(rp.fixFirst, chain.fixFirst);
  const app = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
  assert.match(app, /pickRepairLesson\(r, S\.C\.lessons\)/, 'the block view opens the repair lesson');
  assert.match(readFileSync(new URL('../sw.js', import.meta.url), 'utf8'), /js\/engine\/repair\.js/, 'repair.js works offline');
});

test('27. time per subject and Go deeper (owner, Dec 11 2026): an 8th grader gets about 50–60 min of math and English and about 45 min of science and world studies a day; a check at 80%+ in under half the planned time opens harder material — the course\'s next lesson or one up to 2 grades higher, never a mastered one', async () => {
  const { buildPlan, newAdaptState } = await import('../js/engine/adapt.js');
  const { settingsFromAnswers } = await import('../js/engine/settings.js');
  const { finishedTooFast, pickChallenge } = await import('../js/engine/substitute.js');
  const W = J('../content/curriculum/weeks.json'), K = J('../content/k12/skills.json'), lessons = J('../content/lessons/index.json');
  const rec = { settings: settingsFromAnswers({ grade: '8', ageRange: '13', country: 'US', homeLangs: ['en'], uiLang: 'en', days: ['1', '2', '3', '4', '5'], hours: '4.5', devices: ['phone'], learnLangs: ['fr', 'es'] }), startDate: '2026-11-30', days: [], adaptLog: [], flags: [], mastery: {}, adapt: newAdaptState() };
  for (const d of ['2026-12-14', '2026-12-15', '2026-12-16']) {
    const p = buildPlan(rec, { ...W, languages: W.languages || {} }, d, {}), m = Object.fromEntries(p.blocks.map((b) => [b.subject, b.minutes]));
    assert.ok(m.math >= 50 && m.english >= 50, `${d}: math ${m.math}, English ${m.english}`);
    assert.ok(m.science >= 40 && m.world >= 40, `${d}: science ${m.science}, world ${m.world}`);
    assert.ok(p.blocks.reduce((a, b) => a + b.minutes, 0) >= 270, 'at least 4.5 hours');
  }
  assert.ok(finishedTooFast(10, 55, 100)); assert.ok(!finishedTooFast(40, 55, 100)); assert.ok(!finishedTooFast(10, 55, 60), 'a low score is not too fast: no harder work');
  const up = (W.outline || []).filter((o) => o.week > 7).flatMap((o) => o.math || []).filter((id) => lessons.skills[id]);
  const c = pickChallenge(rec, K, lessons, 'math', 8, ['M8.G1'], 1, up);
  assert.ok(c && c.lesson !== 'M8.G1');
  if (up.length) assert.equal(c.lesson, up[0], 'the course\'s next math lesson');
  rec.mastery[c.lesson] = { evidence: ['2026-12-01', '2026-12-02', '2026-12-03'].map((date, i) => ({ date, pct: 100, items: ['a' + i, 'b' + i] })) };
  const c2 = pickChallenge(rec, K, lessons, 'math', 8, ['M8.G1'], 1, up);
  assert.ok(!c2 || c2.lesson !== c.lesson, 'a mastered lesson is not a challenge');
  const g4 = pickChallenge({ mastery: {} }, K, lessons, 'math', 4, ['M4.NF1'], 1);
  assert.ok(g4 && K.skills[g4.lesson.replace(/-es$/, '')].grade >= 4 && K.skills[g4.lesson.replace(/-es$/, '')].grade <= 6);
});

test('28. learning science (owner, Dec 11 2026: "You are using georgia instead of psychology"): warm-ups use spaced retrieval from lessons done about a day, a week and a month ago; blocks are split into focus rounds of about 25 minutes', async () => {
  const { spacedLessons, focusRounds, SPACING } = await import('../js/engine/review.js');
  const lessons = J('../content/lessons/index.json');
  const math = Object.entries(lessons.skills).filter(([id, v]) => v.subject === 'math' && !id.endsWith('-es')).map(([id]) => id);
  assert.ok(math.length >= 4);
  const rec = { mastery: {} }, ev = (date) => ({ evidence: [{ date, pct: 100, items: ['a'] }] });
  rec.mastery[math[0]] = ev('2026-12-10'); rec.mastery[math[1]] = ev('2026-12-03'); rec.mastery[math[2]] = ev('2026-11-10'); rec.mastery[math[3]] = ev('2026-12-11');
  const s = spacedLessons(rec, lessons, 'math', '2026-12-11');
  assert.deepEqual(s.map((x) => x.tier), ['day', 'week', 'month']);
  assert.deepEqual(s.map((x) => x.lesson), [math[0], math[1], math[2]], 'today\'s own work is not a review');
  assert.equal(spacedLessons(rec, lessons, 'math', '2026-12-11', [math[0]]).some((x) => x.lesson === math[0]), false, 'today\'s lesson is skipped');
  assert.equal(SPACING.length, 3);
  assert.equal(focusRounds(20), 1); assert.equal(focusRounds(55), 2); assert.equal(focusRounds(45), 2);
});

test('29. international standards (owner, Dec 11 2026: "You still go back to Georgia when we were working with international standards"): the school day follows the OECD average instruction time for the level; no Georgia rule or Georgia content remains', async () => {
  const { OECD_DAY, dayFloor } = await import('../js/engine/adapt.js');
  assert.equal(OECD_DAY.lowerSecondary, 300, '919 h ÷ 184 days ≈ 5 h'); assert.equal(OECD_DAY.primary, 260, '799 h ÷ 186 days ≈ 4.3 h');
  assert.equal(dayFloor(8), 300); assert.equal(dayFloor(4), 260);
  const fs = await import('node:fs');
  for (const f of ['../js/engine/adapt.js', '../js/app.js', '../content/k12/skills.json']) assert.ok(!/georgia|O\.C\.G\.A/i.test(fs.readFileSync(new URL(f, import.meta.url), 'utf8')), `${f} has no Georgia rule or content`);
});

test('30. advanced parts (owner, Dec 11 2026: "he goes through them really fast"): Jake\'s next lessons carry an advanced part — a harder explanation in four languages, 8+ harder answer-checked items (every typed key with its independent calculation) and a 20–30 minute typed project — shown in the Go deeper card; build-lessons refuses a thinner one', async () => {
  const { checkLesson } = await import('../../tools/academy/build-lessons.mjs');
  const skillmap = J('../content/skillmap.json'), K = J('../content/k12/skills.json');
  // add each lesson here as its advanced part is written (week 3 first: Jake's next week)
  const WITH_ADVANCED = ['M8.A2', 'E8.ARG', 'M6.EE2', 'M6.EE3', 'S8.MAT', 'W8.EXC', 'F8.2', 'M6.EE4', 'M6.NS3', 'AI8.1', 'AI8.2', 'M8.A1', 'M6.G1', 'M6.EE1', 'E8.LIT', 'E8.CRAFT', 'S8.INQ', 'M6.SP1', 'M6.PR1', 'M8.A3', 'E8.GRAM', 'M7.NS2', 'S8.RXN', 'W8.REV', 'F8.3', 'E3.L1', 'E3.V1', 'M8.A4', 'E8.SPK', 'E8.VOC', 'E3.SL1', 'S8.FOR', 'F8.4', 'AI8.3', 'AI8.4', 'E2.FS1', 'E2.FS2', 'M8.N1', 'E8.INFO', 'S8.ELE', 'E2.RL1', 'E2.RI1', 'W8.IND', 'F8.5', 'E2.W1', 'E2.L1', 'M8.G1', 'E8.RES', 'S8.WAV', 'E2.L2', 'W8.CIV', 'AI8.5', 'S4.PS1', 'S4.PS2', 'M8.A5', 'S8.BIO', 'W8.MED', 'S4.LS1', 'S4.ES1', 'M8.S1', 'M8.S2', 'S8.EAR', 'S4.ES2', 'W8.C20', 'M8.A7', 'S8.ENE', 'W4.1', 'W8.NOW', 'F8.1', 'W4.2', 'M8.N2', 'S8.GEN', 'W8.ECO', 'W4.3', 'M8.A6', 'S8.EVO', 'W8.HS', 'W4.4', 'M8.G2', 'M8.G4', 'M8.G3', 'M8.PS', 'W4.5', 'M5.OA1', 'M5.NBT1', 'M5.NF1', 'W3.1', 'M5.NF2', 'M5.MD1', 'M6.NS2', 'W3.2', 'M6.RP1', 'M6.RP2', 'W3.3', 'M4.OA1', 'M4.OA2', 'M4.NF1', 'W3.4', 'M4.OA3', 'M4.G1', 'W3.5', 'M4.NBT1', 'M4.NF2', 'M4.NF3', 'M3.OA1', 'M3.OA2', 'M4.NF4', 'M4.MD1', 'M4.MD2', 'M3.OA3', 'M3.NBT1', 'M4.G2', 'E4.RL1-es', 'M3.NBT2', 'M3.NF1', 'E4.RL2-es', 'E4.RL3-es', 'M3.NF2', 'M3.MD1', 'E4.RI1-es', 'E4.RI2-es', 'M3.MD2', 'M3.MD3', 'E4.W1-es', 'E4.W2-es', 'M3.DA1', 'S3.LS1', 'E4.L1-es', 'E4.V1-es', 'S3.LS2', 'S3.LS3', 'E4.R1-es', 'E4.RL1', 'S3.PS1', 'S3.ES1', 'E4.RL2', 'E4.RL3', 'M5.NBT2', 'M5.OA2', 'E4.RI1', 'E4.RI2', 'M5.MD2', 'M5.G1', 'E4.W1', 'E4.W2', 'M5.G2', 'M5.DA1', 'E4.L1', 'E4.V1', 'S5.PS1', 'S5.PS2', 'E4.R1', 'E3.FS1', 'S5.LS1', 'S5.LS2', 'E3.FS2', 'E3.RL1', 'S5.ES1', 'S5.ES2', 'E3.RI1', 'E3.W1', 'S5.SP1', 'W5.1', 'E3.W2', 'W5.2', 'W5.3', 'W5.4', 'W5.5', 'E5.RL1', 'E5.RL2', 'E5.RI1', 'E5.RI2', 'E5.W1', 'E5.W2', 'E5.L1', 'E5.V1', 'M6.NS1', 'M6.NS4', 'M6.G2', 'M6.SP2', 'E6.RL1', 'E6.RL2', 'E6.RI1', 'E6.RI2', 'E6.W1', 'E6.W2', 'E6.L1', 'E6.V1', 'E6.SL1', 'BI8.1', 'AR8.1', 'MU8.1', 'HL8.1', 'CS8.1', 'BI8.2', 'AR8.2', 'MU8.2', 'CS8.2', 'BI8.3', 'HL8.2', 'BI8.4', 'AR8.3', 'MU8.3', 'CS8.3', 'BI8.5', 'HL8.3', 'AR8.4', 'MU8.4', 'CS8.4', 'BI8.6', 'AR8.5', 'BI8.7', 'MU8.5', 'HL8.4', 'CS8.5', 'BI8.8', 'AR8.6', 'MU8.6', 'CS8.6', 'BI8.9', 'HL8.5', 'S6.LS1', 'S6.PS1', 'BI8.10', 'AR8.7', 'S6.PS2', 'S6.ES1', 'MU8.7', 'CS8.7', 'S6.ES2', 'S6.SPACE', 'BI8.11', 'HL8.6', 'S6.SP1', 'S6.SP2', 'AR8.8', 'MU8.8', 'W6.1', 'W6.2', 'CS8.8', 'BI8.12', 'W6.3', 'W6.4', 'BI8.13', 'AR8.9', 'W6.5', 'W6.6', 'MU8.9', 'HL8.7', 'M7.RP1', 'M7.RP2', 'CS8.9', 'BI8.14', 'M7.RP3', 'M7.NS1', 'AR8.10', 'MU8.10', 'M7.NS3', 'M7.NS4', 'M7.EE1', 'M7.EE2', 'CS8.10', 'BI8.15', 'HL8.8', 'BI8.16', 'M7.EE3', 'M7.EE4', 'AR8.11', 'MU8.11', 'M7.EE5', 'M7.G1', 'HL8.9', 'AR8.12', 'M7.G2', 'M7.G3', 'MU8.12', 'M7.G4', 'M7.G5', 'M7.G6', 'M7.G7', 'M7.SP1', 'M7.SP2', 'M7.SP3', 'M7.SP4', 'M7.PS', 'E7.RL1', 'E7.RL2', 'E7.RL3', 'E7.RL4', 'E7.RL5', 'E7.RL6', 'E7.RI1', 'E7.RI2', 'E7.RI3', 'E7.RI4', 'E7.RI5', 'E7.RI6', 'E7.V1', 'E7.V2', 'E7.V3', 'E7.V4', 'E7.G1', 'E7.G2', 'E7.G3', 'E7.G4', 'E7.G5', 'E7.W1', 'S7.C1', 'S7.C2', 'S7.GN', 'S7.EC1', 'S7.EC2', 'S7.EV', 'S7.BS', 'S7.PF', 'S7.PE', 'S7.M1', 'S7.M2', 'S7.M3', 'S7.ES', 'S7.SP1', 'S7.SP2', 'W7.G1', 'W7.G2', 'W7.G3', 'W7.H1', 'W7.H2', 'W7.H3', 'W7.H4', 'W7.H5', 'W7.H6', 'W7.H7', 'W7.C1', 'W7.C2', 'W7.HS', 'EF8.1', 'EF8.2', 'EF8.3', 'EF8.4', 'EF8.5', 'CS8.11', 'F8.6', 'M8.A8', 'E8.EXP', 'S8.GEO', 'W8.GEO', 'F8.7', 'M8.A9', 'E8.NAR', 'S8.SPA', 'W8.USH', 'F8.8', 'M8.G6', 'E8.POE', 'S8.LAB', 'CS8.12', 'M8.G7', 'E8.DRA', 'M8.S3', 'E8.PROC', 'M8.A10', 'CS8.13', 'M8.A11', 'M8.G5', 'CS8.14', 'M9.A1', 'M9.A2', 'M9.A3', 'M9.A4', 'M9.A5', 'M9.A6', 'M9.A7', 'M9.A8', 'M9.S1', 'M9.P1', 'E9.LIT', 'E9.RHET', 'E9.ARG', 'E9.RES', 'E9.LANG', 'E9.SPK', 'E9.VOC', 'S9.BIO1', 'S9.BIO2', 'S9.BIO3', 'S9.BIO4', 'S9.BIO5', 'S9.BIO6', 'S9.INQ', 'W9.WH1', 'W9.GEO', 'W9.CIV', 'W9.HAI'];
  for (const id of WITH_ADVANCED) {
    const les = J(`../content/lessons/${id}.json`), A = les.advanced;
    assert.ok(A, `${id} has an advanced part`);
    for (const l of ['en', 'fr', 'ht', 'es']) {
      assert.ok(A.explain[l]?.length >= 2 && A.explain[l].length === A.explain.en.length, `${id}: advanced explanation in ${l}`);
      assert.ok(typeof A.project?.[l] === 'string' && A.project[l].length > 300, `${id}: advanced project in ${l}`);
    }
    assert.ok(A.practice.length >= 8, `${id}: 8+ advanced items`);
    for (const p of A.practice) {
      for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(p.q[l] && p.why[l], `${id}: every advanced item has a question and a why in ${l}`);
      if (p.type === 'num') assert.equal(canonNum(p.calc), canonNum(p.a), `${id}: ${p.q.en}`);
    }
    if (les.subject === 'math') assert.ok(A.practice.filter((p) => p.type === 'num').length >= A.practice.length * 0.7, `${id}: math advanced practice is mostly typed (recall)`);
    const ids = new Set(les.practice.map((p) => p.q.en)); assert.ok(A.practice.every((p) => !ids.has(p.q.en)), `${id}: advanced items are new, not copies of the practice`);
    assert.deepEqual(checkLesson(les, skillmap, K), [], `${id} passes the lesson build`);
    // the built-in sheet has columns A–C and rows 1–10 only (js/tools.js): a project must not ask for cells outside it
    for (const l of ['en', 'fr', 'ht', 'es']) assert.doesNotMatch(A.project[l], /(?:\bin |\bto |\ben |\bnan |\brive |\bhasta |\bà |=|\()\s?(?:[D-Z]\d{1,2}|[A-C](?:1[1-9]|[2-9]\d))\b/, `${id}: the ${l} project only uses sheet cells A1–C10`);
  }
  const thin = J('../content/lessons/M8.A2.json'); thin.advanced = { ...thin.advanced, practice: thin.advanced.practice.slice(0, 5) };
  assert.ok(checkLesson(thin, skillmap, K).some((e) => /at least 8/.test(e)), 'fewer than 8 advanced items is refused');
  const app = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
  assert.match(app, /les\?\.advanced/, 'the Go deeper card shows the lesson\'s advanced part');
  assert.match(app, /seededOrder\(o\.length, aid\)/, 'each advanced multiple-choice item is shuffled with its own seed, so the right option does not sit in the same place in every item');
});

test('31. language basics (owner, Dec 11 2026: "teach students the basics for language … verbs and grammar … his French is below beginner level, pay attention and focus more"): French foundations taught one unit at a time until mastered, with more time; a daily typed verb trainer in French and Spanish with correct tables', async () => {
  const V = J('../content/verbs.json'), W = J('../content/curriculum/weeks.json');
  const { f0Unit, f0Key, drillItems, checkForm, recordForm, unlockedVerbs, F0_TOTAL } = await import('../js/engine/verbs.js');
  const { buildPlan, newAdaptState, frenchTrack } = await import('../js/engine/adapt.js');
  const { settingsFromAnswers } = await import('../js/engine/settings.js');
  // tables: 6 French forms, 5 Spanish forms (no vosotros); regular verbs follow their pattern
  for (const v of V.french.verbs) assert.equal(v.forms.length, 6, v.inf);
  for (const v of V.spanish.verbs) assert.equal(v.forms.length, 5, v.inf);
  const er = (st) => [st + 'e', st + 'es', st + 'e', st + 'ons', st + 'ez', st + 'ent'];
  for (const inf of ['parler', 'aimer', 'habiter']) assert.deepEqual(V.french.verbs.find((v) => v.inf === inf).forms, er(inf.slice(0, -2)));
  assert.deepEqual(V.french.verbs.find((v) => v.inf === 'être').forms, ['suis', 'es', 'est', 'sommes', 'êtes', 'sont']);
  assert.deepEqual(V.french.verbs.find((v) => v.inf === 'avoir').forms, ['ai', 'as', 'a', 'avons', 'avez', 'ont']);
  const sp = (inf, tense) => V.spanish.verbs.find((v) => v.inf === inf && v.tense === tense).forms;
  assert.deepEqual(sp('hablar', 'presente'), ['hablo', 'hablas', 'habla', 'hablamos', 'hablan']);
  assert.deepEqual(sp('ser', 'presente'), ['soy', 'eres', 'es', 'somos', 'son']);
  assert.deepEqual(sp('hablar', 'pretérito'), ['hablé', 'hablaste', 'habló', 'hablamos', 'hablaron']);
  // foundations units: written in order from 1, 5 checks, explanation in 4 languages, a verb table
  const F0 = W.languages.french.F0; assert.ok(F0.length >= 4 && F0.length <= F0_TOTAL);
  F0.forEach((u, i) => { assert.equal(u.week, i + 1); assert.equal(u.check.length, 5); for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(u.teach[l]); assert.ok(u.table.length >= 3); assert.equal(u.days.length, 5); });
  // units are written in the owner's order (Dec 11 2026); all 10 foundations units exist now
  assert.equal(F0.length, F0_TOTAL, `F0 units written: ${F0.length}`);
  const TOPIC = { 5: /parlons.*parlez|-ons/, 6: /ne … pas/, 7: /petite.*belle.*vieille.*blanche/, 8: /vais.*allons.*vont.*au.*à la.*à l'.*aux.*infinitif/,
    9: /fais.*faisons.*faites.*font.*prends.*prenons.*prennent.*il fait.*il pleut.*une heure.*midi.*minuit.*et quart.*et demie.*moins le quart/,
    10: /mon.*ma.*mes.*ton.*ta.*tes.*son.*sa.*ses.*notre.*nos.*votre.*vos.*leur.*leurs.*mon amie.*sommes.*avons.*parlons.*allons.*faites/ };
  for (const [n, re] of Object.entries(TOPIC)) if (F0[n - 1]) assert.ok(re.test(JSON.stringify(F0[n - 1].table)), `unit ${n} table teaches its topic`);
  // verbs unlock with the unit that teaches them: a written unit N names every verb that unlocks at F0.N
  for (const v of V.french.verbs.filter((x) => x.unlock.startsWith('F0.'))) {
    const n = +v.unlock.slice(3); assert.ok(n >= 1 && n <= F0_TOTAL, v.inf);
    if (F0[n - 1] && v.inf !== 'être') assert.ok(   // être is drilled from day 1 and taught in unit 2
      F0[n - 1].vocab.includes(v.inf) || JSON.stringify(F0[n - 1].teach.fr).includes(v.inf), `unit ${n} teaches ${v.inf}`);
  }
  // from unit 5 on (learning science, owner Dec 11 2026): 5 checks + 8 new practice items + 2–3 review items from
  // earlier units (named), every item with a 'why' in 4 languages, 6–8 examples
  for (const u of F0.filter((x) => x.week >= 5)) {
    const review = u.practice.filter((p) => /^Révision \(unité (\d+)/.test(p[0]));
    assert.ok(u.practice.length - review.length >= 8, `unit ${u.week}: 8 new practice items`);
    assert.ok(review.length >= 2 && review.length <= 3, `unit ${u.week}: 2–3 review items`);
    for (const p of review) assert.ok(+/unité (\d+)/.exec(p[0])[1] < u.week, `unit ${u.week}: review comes from an earlier unit`);
    for (const p of [...u.check, ...u.practice]) for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(p[3]?.[l], `unit ${u.week}: why.${l} for "${p[0]}"`);
    assert.ok(u.examples.length >= 6 && u.examples.length <= 8, `unit ${u.week}: 6–8 examples`);
  }
  // a below-beginner student: F0 unit 1, about 40 min of French; the unit stays until mastered
  const rec = { settings: settingsFromAnswers({ grade: '8', ageRange: '13', country: 'US', homeLangs: ['en'], uiLang: 'en', days: ['1', '2', '3', '4', '5'], hours: '4.5', devices: ['phone'], learnLangs: ['fr', 'es'] }), startDate: '2026-11-30', days: [], adaptLog: [], flags: [], mastery: {}, adapt: newAdaptState() };
  rec.settings.languages.french.confirmed = 'pre-A1';
  assert.equal(frenchTrack(rec), 'F0');
  let fb = buildPlan(rec, W, '2026-12-14', {}).blocks.find((b) => b.subject === 'french');
  assert.equal(fb.track, 'F0'); assert.equal(fb.unit, 1); assert.deepEqual(fb.skills8, ['FR0.1']); assert.ok(fb.minutes >= 35, `French ${fb.minutes} min`);
  rec.mastery[f0Key(1)] = { evidence: [{ date: '2026-12-14', pct: 100, items: ['a', 'b', 'c'] }] };
  assert.equal(f0Unit(rec, F0).unit, 1, 'one good day is not mastery');
  rec.mastery[f0Key(1)].evidence.push({ date: '2026-12-15', pct: 100, items: ['d', 'e'] }, { date: '2026-12-16', pct: 100, items: ['f', 'a'] });
  assert.equal(f0Unit(rec, F0).unit, 2, 'mastered → next unit');
  // every unit mastered → the foundations are done (no review loop once all 10 are written)
  const all = { mastery: {} }; for (let n = 1; n <= F0_TOTAL; n++) all.mastery[f0Key(n)] = rec.mastery[f0Key(1)];
  assert.deepEqual(f0Unit(all, F0), { done: true });
  // the verb trainer reaches faire and prendre at unit 9, and they follow the irregular tables
  assert.deepEqual(V.french.verbs.find((v) => v.inf === 'faire').forms, ['fais', 'fais', 'fait', 'faisons', 'faites', 'font']);
  assert.deepEqual(V.french.verbs.find((v) => v.inf === 'prendre').forms, ['prends', 'prends', 'prend', 'prenons', 'prenez', 'prennent']);
  assert.ok(unlockedVerbs(V, 'french', { track: 'F0', unit: 9 }).some((v) => v.inf === 'prendre') && !unlockedVerbs(V, 'french', { track: 'F0', unit: 8 }).some((v) => v.inf === 'faire'));
  // the parent's choice wins; an A1 student who keeps failing goes back to the foundations
  rec.settings.languages.french.level = 'A1'; assert.equal(frenchTrack(rec), 'A1'); delete rec.settings.languages.french.level;
  rec.settings.languages.french.confirmed = 'A1'; assert.equal(frenchTrack(rec), 'A2');
  rec.days = ['2026-12-10', '2026-12-11', '2026-12-14'].map((date) => ({ date, results: { french: { check: 40 } } }));
  assert.equal(frenchTrack(rec), 'F0', 'struggling → foundations');
  // verb trainer: only unlocked verbs; missed forms first; accents forgiven but shown
  const lv = { track: 'F0', unit: 2 }; assert.deepEqual(unlockedVerbs(V, 'french', lv).map((v) => v.inf), ['être']); assert.deepEqual(unlockedVerbs(V, 'french', { track: 'F0', unit: 1 }).map((v) => v.inf), ['être'], 'être from the first day');
  const stats = {}; const first = drillItems(V, 'spanish', { track: 'A2' }, stats, '2026-12-14', 8);
  assert.equal(first.length, 8); recordForm(stats, first[5].id, 'wrong', '2026-12-14');
  assert.equal(drillItems(V, 'spanish', { track: 'A2' }, stats, '2026-12-15', 8)[0].id, first[5].id, 'a missed form comes back first');
  assert.equal(checkForm('etes', 'êtes'), 'accent'); assert.equal(checkForm(' Êtes ', 'êtes'), 'right'); assert.equal(checkForm('est', 'êtes'), 'wrong');
});

test('32. audit fixes (owner, Dec 11 2026: "Looks like you made lots of mistakes can you correct them"): no lesson sends the student to an outside chatbot or website; a block\'s parts add up to its minutes; the AI Studio toolkit names outside tools only to the parent; hooks appear only when they fit the lesson', async () => {
  const W = J('../content/curriculum/weeks.json');
  const { buildPlan, newAdaptState } = await import('../js/engine/adapt.js');
  const { settingsFromAnswers } = await import('../js/engine/settings.js');
  const outside = /free chatbot|ask a chatbot|public archive|search online|look it up online|on the internet/i;
  const scan = (x, p) => { if (typeof x === 'string') assert.ok(!outside.test(x), `${p}: sends the student outside the Academy — "${x.slice(0, 80)}"`); else if (Array.isArray(x)) x.forEach((y, i) => scan(y, p + i)); else if (x && typeof x === 'object') for (const [k, v] of Object.entries(x)) if (k !== 'practice' && k !== 'check') scan(v, p + '.' + k); };
  for (const w of W.weeks) for (const k of ['math', 'english', 'science', 'world', 'ai', 'finance']) if (w[k]) { scan(w[k].task, `week ${w.week} ${k} task`); scan(w[k].days, `week ${w.week} ${k} days`); }
  const rec = { settings: settingsFromAnswers({ grade: '8', ageRange: '13', country: 'US', homeLangs: ['en'], uiLang: 'en', days: ['1', '2', '3', '4', '5'], hours: '4.5', devices: ['phone'], learnLangs: ['fr', 'es'] }), startDate: '2026-11-30', days: [], adaptLog: [], flags: [], mastery: {}, adapt: newAdaptState() };
  for (const d of ['2026-12-14', '2026-12-15', '2027-01-13', '2027-02-16']) for (const b of buildPlan(rec, W, d, {}).blocks) if (b.parts?.length) assert.equal(b.parts.reduce((a, x) => a + x.minutes, 0), b.minutes, `${d} ${b.subject}: parts add up to ${b.minutes} min`);
  const fs = await import('node:fs'); const app = fs.readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
  assert.ok(/S\.session\?\.role === 'parent' \? `<table><tr><th>Job<\/th>/.test(app), 'toolkit table only for the parent');
  assert.ok(/function hookFits\(b\)/.test(app) && !/\$\{b\.hook \? /.test(app), 'hooks are shown only through hookFits');
});

test('33. grade-4 science (build plan item 6): lessons in English, French, Kreyòl and Spanish, written in the K–12 teaching order, each with 2–3 named review items from earlier science skills, a Go-deeper advanced part and a world connection every day, and taught to a 4th grader in order until mastered', async () => {
  const G = await import('../js/engine/grades.js');
  const K = J('../content/k12/skills.json'), lessons = J('../content/lessons/index.json');
  const teach = G.gradeSkills(K, 'science', 4).map((s) => s.id);
  const before = [0, 1, 2, 3, 4].flatMap((g) => G.gradeSkills(K, 'science', g).map((s) => s.id));
  const written = Object.keys(lessons.skills).filter((id) => K.skills[id]?.grade === 4 && K.skills[id]?.subject === 'science');
  for (const id of ['S4.PS1', 'S4.PS2', 'S4.LS1', 'S4.ES1', 'S4.ES2']) assert.ok(written.includes(id), `${id} is written`);
  assert.deepEqual([...written].sort(), [...teach].sort(), 'every grade-4 science skill has its lesson (build plan item 6 complete)');
  assert.deepEqual(teach.filter((s) => written.includes(s)), teach.slice(0, written.length), 'written in the teaching order, with no gap');
  for (const id of written) {
    const les = J(`../content/lessons/${id}.json`);
    assert.equal(les.skill, id); assert.equal(les.subject, 'science');
    for (const f of ['title', 'explain', 'goals', 'task']) for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(les[f][l]?.length, `${id} ${f} in ${l}`);
    const rev = les.practice.filter((p) => /^Review \(S[K0-9]\.[A-Z]+\d — [^)]+\): /.test(p.q.en));
    assert.ok(rev.length >= 2 && rev.length <= 3, `${id}: 2–3 review items from earlier skills`);
    for (const p of rev) {
      const src = p.q.en.match(/^Review \((S[K0-9]\.[A-Z]+\d)/)[1];
      assert.ok(before.indexOf(src) >= 0 && before.indexOf(src) < before.indexOf(id), `${id}: review item from an earlier skill (${src})`);
      assert.match(p.q.fr, /^Révision \(/); assert.match(p.q.ht, /^Revizyon \(/); assert.match(p.q.es, /^Repaso \(/);
    }
    assert.ok(les.practice.length - rev.length >= 13, `${id}: 13+ new practice items`);
    for (const p of les.practice) {
      for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(p.q[l]?.trim() && p.why[l]?.trim(), `${id}: every practice item in ${l}`);
      if (p.type === 'num') assert.ok(p.calc !== undefined, `${id}: every typed answer has an independent calculation`);
    }
    assert.ok(les.practice.filter((p) => p.type === 'num').length >= 5, `${id}: typed recall items, not only multiple choice`);
    assert.ok(les.advanced?.practice?.length >= 8 && les.advanced.project?.es, `${id}: advanced part`);
    assert.equal(les.days.length, 5); assert.ok(les.days.every((d) => d.world?.en && d.world?.es), `${id}: every day has a world connection`);
    assert.doesNotMatch(JSON.stringify(les), /https?:|www\./i); assert.match(les.task.en, /sheet/, `${id}: the experiment's results go in the built-in sheet`);
    assert.ok(!/draw|print|dessine|imprime|desine|enprime|dibuj|imprim/i.test(JSON.stringify(les)), `${id}: no answer needs drawing or printing`);
  }
  // a 4th grader (English speaker, and a Spanish speaker) gets the written grade-4 science lessons in order, each until mastered
  const mk = (ans) => ({ settings: settingsFromAnswers({ days: ['1', '2', '3', '4', '5'], hours: '4.5', devices: ['phone'], learnLangs: [], ...ans }), startDate: '2027-01-04', days: [], adaptLog: [], flags: [], mastery: {}, adapt: newAdaptState() });
  for (const rec of [mk({ grade: '4', ageRange: '9', country: 'JM', homeLangs: ['en'], uiLang: 'en' }), mk({ grade: '4', ageRange: '9', country: 'DO', homeLangs: ['es'], uiLang: 'es' })]) {
    let date = new Date('2027-01-11T12:00:00Z');
    for (const sid of teach.filter((s) => written.includes(s))) for (let k = 0; k < 3; k++) {
      const day = date.toISOString().slice(0, 10), b = buildPlan(rec, cur, day, { k12: K, lessons }).blocks.find((x) => x.subject === 'science');
      assert.equal(b.k12.grade, 4); assert.equal(b.k12.skill, sid, `taught in order, day ${k + 1} of the lesson`); assert.ok(b.curated); assert.deepEqual(b.skills8, [sid]);
      addEvidence(rec, G.evidenceKey('science', sid), day, 90, 'check', ['a', 'b', 'c', 'd', 'e'].map((x) => x + k));
      date = new Date(date.getTime() + 86400000); if (date.getUTCDay() === 6) date = new Date(date.getTime() + 2 * 86400000);
    }
  }
});

test('35. grade-4 world studies (build plan item 7): lessons in English, French, Kreyòl and Spanish, written in the K–12 teaching order, international (no single country\'s or state\'s standards), each with 2–3 named review items from earlier world skills, typed recall, a Go-deeper advanced part and a world connection every day, and taught to a 4th grader in order until mastered', async () => {
  const G = await import('../js/engine/grades.js');
  const K = J('../content/k12/skills.json'), lessons = J('../content/lessons/index.json');
  const teach = G.gradeSkills(K, 'world', 4).map((s) => s.id);
  const before = [0, 1, 2, 3, 4].flatMap((g) => G.gradeSkills(K, 'world', g).map((s) => s.id));
  const written = Object.keys(lessons.skills).filter((id) => K.skills[id]?.grade === 4 && K.skills[id]?.subject === 'world');
  for (const id of ['W4.1', 'W4.2', 'W4.3', 'W4.4', 'W4.5']) assert.ok(written.includes(id), `${id} is written`);
  assert.deepEqual(teach.filter((s) => !written.includes(s)), [], 'every grade-4 world skill has its lesson');
  assert.deepEqual(teach.filter((s) => written.includes(s)), teach.slice(0, written.length), 'written in the teaching order, with no gap');
  // STANDARDS (owner, Dec 11 2026): international framing, no single country's history as the skill
  assert.ok(!/^US history/.test(K.skills['W4.1'].name.en), 'W4.1 is framed as the Americas, not one country');
  assert.ok(!/United States/.test(K.skills['W4.3'].name.en) && /Americas/.test(K.skills['W4.3'].name.en), 'W4.3 is framed as the regions of the Americas, not one country');
  for (const id of written) {
    const les = J(`../content/lessons/${id}.json`);
    assert.equal(les.skill, id); assert.equal(les.subject, 'world');
    for (const f of ['title', 'explain', 'goals', 'task']) for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(les[f][l]?.length, `${id} ${f} in ${l}`);
    const rev = les.practice.filter((p) => /^Review \(W[K0-9]\.\d — [^)]+\): /.test(p.q.en));
    assert.ok(rev.length >= 2 && rev.length <= 3, `${id}: 2–3 review items from earlier skills`);
    for (const p of rev) {
      const src = p.q.en.match(/^Review \((W[K0-9]\.\d)/)[1];
      assert.ok(before.indexOf(src) >= 0 && before.indexOf(src) < before.indexOf(id), `${id}: review item from an earlier skill (${src})`);
      assert.match(p.q.fr, /^Révision \(/); assert.match(p.q.ht, /^Revizyon \(/); assert.match(p.q.es, /^Repaso \(/);
    }
    assert.ok(les.practice.length - rev.length >= 13, `${id}: 13+ new practice items`);
    for (const p of les.practice) {
      for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(p.q[l]?.trim() && p.why[l]?.trim(), `${id}: every practice item in ${l}`);
      if (p.type === 'num') assert.ok(p.calc !== undefined, `${id}: every typed answer has an independent calculation`);
    }
    assert.ok(les.practice.filter((p) => p.type === 'num').length >= 5, `${id}: typed recall items, not only multiple choice`);
    assert.ok(new Set(les.practice.filter((p) => p.type === 'mc').map((p) => p.a)).size > 1, `${id}: the right option is not always in the same place`);
    assert.ok(les.advanced?.practice?.length >= 8 && les.advanced.project?.es, `${id}: advanced part`);
    assert.ok(les.advanced.practice.filter((p) => p.type === 'num').length * 2 > les.advanced.practice.length, `${id}: advanced practice mostly typed`);
    assert.equal(les.days.length, 5); assert.ok(les.days.every((d) => d.world?.en && d.world?.es), `${id}: every day has a world connection`);
    assert.doesNotMatch(JSON.stringify(les), /https?:|www\./i);
    assert.ok(!/Georgia|draw|print|dessine|imprime|desine|enprime|dibuj|imprim/i.test(JSON.stringify(les)), `${id}: international content; no answer needs drawing or printing`);
  }
  // a 4th grader (English speaker, and a Spanish speaker) gets the written grade-4 world lessons in order, each until mastered
  const mk = (ans) => ({ settings: settingsFromAnswers({ days: ['1', '2', '3', '4', '5'], hours: '4.5', devices: ['phone'], learnLangs: [], ...ans }), startDate: '2027-01-04', days: [], adaptLog: [], flags: [], mastery: {}, adapt: newAdaptState() });
  for (const rec of [mk({ grade: '4', ageRange: '9', country: 'JM', homeLangs: ['en'], uiLang: 'en' }), mk({ grade: '4', ageRange: '9', country: 'DO', homeLangs: ['es'], uiLang: 'es' })]) {
    let date = new Date('2027-01-11T12:00:00Z');
    for (const sid of teach.filter((s) => written.includes(s))) for (let k = 0; k < 3; k++) {
      const day = date.toISOString().slice(0, 10), b = buildPlan(rec, cur, day, { k12: K, lessons }).blocks.find((x) => x.subject === 'world');
      assert.equal(b.k12.grade, 4); assert.equal(b.k12.skill, sid, `taught in order, day ${k + 1} of the lesson`); assert.ok(b.curated); assert.deepEqual(b.skills8, [sid]);
      addEvidence(rec, G.evidenceKey('world', sid), day, 90, 'check', ['a', 'b', 'c', 'd', 'e'].map((x) => x + k));
      date = new Date(date.getTime() + 86400000); if (date.getUTCDay() === 6) date = new Date(date.getTime() + 2 * 86400000);
    }
  }
});

test('36. grade-3 world studies (build plan item 8): lessons in English, French, Kreyòl and Spanish, written in the K–12 teaching order, international (W3.3 and W3.5 no longer framed on one country\'s or state\'s standards), each with 2–3 named review items from earlier world skills, typed recall, a Go-deeper advanced part and a world connection every day, and taught to a 3rd grader in order until mastered', async () => {
  const G = await import('../js/engine/grades.js');
  const K = J('../content/k12/skills.json'), lessons = J('../content/lessons/index.json');
  const teach = G.gradeSkills(K, 'world', 3).map((s) => s.id);
  const before = [0, 1, 2, 3].flatMap((g) => G.gradeSkills(K, 'world', g).map((s) => s.id));
  const written = Object.keys(lessons.skills).filter((id) => K.skills[id]?.grade === 3 && K.skills[id]?.subject === 'world');
  for (const id of ['W3.1', 'W3.2', 'W3.3', 'W3.4', 'W3.5']) assert.ok(written.includes(id), `${id} is written`);
  assert.deepEqual([...written].sort(), [...teach].sort(), 'every grade-3 world skill has its lesson (W3.5 was the last)');
  assert.deepEqual(teach.filter((s) => written.includes(s)), teach.slice(0, written.length), 'written in the teaching order, with no gap');
  // STANDARDS (owner, Dec 11 2026): no US-state government level, no Georgia-standards peoples as the skill
  for (const l of ['en', 'fr', 'ht', 'es']) {
    assert.doesNotMatch(K.skills['W3.3'].name[l], /state|État|eta\b|estatal/i, `W3.3 (${l}) is local, national and international, not state government`);
    assert.doesNotMatch(K.skills['W3.5'].name[l], /Cherokee|Muscogee|Creek|cheroqui/i, `W3.5 (${l}) is framed on the whole Americas`);
  }
  assert.match(K.skills['W3.3'].name.en, /international/); assert.match(K.skills['W3.5'].name.en, /Taíno/);
  for (const id of written) {
    const les = J(`../content/lessons/${id}.json`);
    assert.equal(les.skill, id); assert.equal(les.subject, 'world');
    for (const f of ['title', 'explain', 'goals', 'task']) for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(les[f][l]?.length, `${id} ${f} in ${l}`);
    const rev = les.practice.filter((p) => /^Review \(W[K0-9]\.\d — [^)]+\): /.test(p.q.en));
    assert.ok(rev.length >= 2 && rev.length <= 3, `${id}: 2–3 review items from earlier skills`);
    for (const p of rev) {
      const src = p.q.en.match(/^Review \((W[K0-9]\.\d)/)[1];
      assert.ok(before.indexOf(src) >= 0 && before.indexOf(src) < before.indexOf(id), `${id}: review item from an earlier skill (${src})`);
      assert.match(p.q.fr, /^Révision \(/); assert.match(p.q.ht, /^Revizyon \(/); assert.match(p.q.es, /^Repaso \(/);
    }
    assert.ok(les.practice.length - rev.length >= 13, `${id}: 13+ new practice items`);
    for (const p of les.practice) {
      for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(p.q[l]?.trim() && p.why[l]?.trim(), `${id}: every practice item in ${l}`);
      if (p.type === 'num') assert.ok(p.calc !== undefined, `${id}: every typed answer has an independent calculation`);
    }
    assert.ok(les.practice.filter((p) => p.type === 'num').length >= 5, `${id}: typed recall items, not only multiple choice`);
    assert.ok(new Set(les.practice.filter((p) => p.type === 'mc').map((p) => p.a)).size > 1, `${id}: the right option is not always in the same place`);
    assert.ok(les.advanced?.practice?.length >= 8 && les.advanced.project?.es, `${id}: advanced part`);
    assert.ok(les.advanced.practice.filter((p) => p.type === 'num').length * 2 > les.advanced.practice.length, `${id}: advanced practice mostly typed`);
    assert.equal(les.days.length, 5); assert.ok(les.days.every((d) => d.world?.en && d.world?.es), `${id}: every day has a world connection`);
    assert.doesNotMatch(JSON.stringify(les), /https?:|www\./i);
    assert.ok(!/Georgia|Cherokee|Muscogee|draw|print|dessine|imprime|desine|enprime|dibuj|imprim/i.test(JSON.stringify(les)), `${id}: international content; no answer needs drawing or printing`);
  }
  // a 3rd grader (English speaker, and a Spanish speaker) gets the written grade-3 world lessons in order, each until mastered
  const mk = (ans) => ({ settings: settingsFromAnswers({ days: ['1', '2', '3', '4', '5'], hours: '4.5', devices: ['phone'], learnLangs: [], ...ans }), startDate: '2027-01-04', days: [], adaptLog: [], flags: [], mastery: {}, adapt: newAdaptState() });
  for (const rec of [mk({ grade: '3', ageRange: '8', country: 'BS', homeLangs: ['en'], uiLang: 'en' }), mk({ grade: '3', ageRange: '8', country: 'DO', homeLangs: ['es'], uiLang: 'es' })]) {
    let date = new Date('2027-01-11T12:00:00Z');
    for (const sid of teach.filter((s) => written.includes(s))) for (let k = 0; k < 3; k++) {
      const day = date.toISOString().slice(0, 10), b = buildPlan(rec, cur, day, { k12: K, lessons }).blocks.find((x) => x.subject === 'world');
      assert.equal(b.k12.grade, 3); assert.equal(b.k12.skill, sid, `taught in order, day ${k + 1} of the lesson`); assert.ok(b.curated); assert.deepEqual(b.skills8, [sid]);
      addEvidence(rec, G.evidenceKey('world', sid), day, 90, 'check', ['a', 'b', 'c', 'd', 'e'].map((x) => x + k));
      date = new Date(date.getTime() + 86400000); if (date.getUTCDay() === 6) date = new Date(date.getTime() + 2 * 86400000);
    }
  }
  // 'Choose your challenge' (PR #192 note): a grade-3 plan must not offer the 8th-grade week's challenges — every core block of a
  // 3rd grader is a K–12 block, and app.js adds the week's challenges only to a block without k12
  const p3 = buildPlan(mk({ grade: '3', ageRange: '8', country: 'BS', homeLangs: ['en'], uiLang: 'en' }), cur, '2027-01-11', { k12: K, lessons });
  for (const b of p3.blocks.filter((x) => ['math', 'english', 'lengua', 'science', 'world'].includes(x.subject))) assert.ok(b.k12, `${b.subject}: a 3rd grader's block is a K–12 block`);
  assert.match(readFileSync(new URL('../js/app.js', import.meta.url), 'utf8'), /if \(!b\.k12\) \(C\.weeks\.find\(\(w\) => w\.week === plan\.week\)/, 'the challenge pool adds the 8th-grade week only to a block that is not K–12');
});

test('37. grade-3 math (build plan item 8): lessons in English, French, Kreyòl and Spanish, written in the K–12 teaching order, each with 2–3 named review items from earlier math skills, mostly typed recall with an independent calculation on every typed key, a Go-deeper advanced part and a world connection every day, and taught to a 3rd grader in order until mastered', async () => {
  const G = await import('../js/engine/grades.js');
  const K = J('../content/k12/skills.json'), lessons = J('../content/lessons/index.json');
  const teach = G.gradeSkills(K, 'math', 3).map((s) => s.id);
  const before = [0, 1, 2, 3].flatMap((g) => G.gradeSkills(K, 'math', g).map((s) => s.id));
  const written = Object.keys(lessons.skills).filter((id) => K.skills[id]?.grade === 3 && K.skills[id]?.subject === 'math');
  for (const id of ['M3.OA1', 'M3.OA2', 'M3.OA3', 'M3.NBT1', 'M3.NBT2', 'M3.NF1', 'M3.NF2', 'M3.MD1', 'M3.MD2', 'M3.MD3', 'M3.DA1']) assert.ok(written.includes(id), `${id} is written`);
  assert.deepEqual(teach.filter((s) => !written.includes(s)), [], 'every grade-3 math skill has its lesson');
  // STANDARDS (owner, Dec 11 2026): M3.MD3 teaches metric mass and volume first; customary units only as another system
  assert.equal(K.skills['M3.MD3'].name.en, 'Time intervals; mass (g, kg) and liquid volume (mL, L)');
  assert.deepEqual(teach.filter((s) => written.includes(s)), teach.slice(0, written.length), 'written in the teaching order, with no gap');
  for (const id of written) {
    const les = J(`../content/lessons/${id}.json`);
    assert.equal(les.skill, id); assert.equal(les.subject, 'math');
    for (const f of ['title', 'explain', 'goals', 'task']) for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(les[f][l]?.length, `${id} ${f} in ${l}`);
    assert.ok(les.examples.length >= 2, `${id}: 2+ worked examples`); assert.ok(les.stretch.length >= 3, `${id}: 3+ stretch tasks`);
    const rev = les.practice.filter((p) => /^Review \(M[K0-9]\.[A-Z]+\d — [^)]+\): /.test(p.q.en));
    assert.ok(rev.length >= 2 && rev.length <= 3, `${id}: 2–3 review items from earlier skills`);
    for (const p of rev) {
      const src = p.q.en.match(/^Review \((M[K0-9]\.[A-Z]+\d)/)[1];
      assert.ok(before.indexOf(src) >= 0 && before.indexOf(src) < before.indexOf(id), `${id}: review item from an earlier skill (${src})`);
      assert.match(p.q.fr, /^Révision \(/); assert.match(p.q.ht, /^Revizyon \(/); assert.match(p.q.es, /^Repaso \(/);
    }
    assert.ok(les.practice.length - rev.length >= 15, `${id}: 15+ new practice items`);
    for (const p of [...les.practice, ...les.advanced.practice]) {
      for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(p.q[l]?.trim() && p.why[l]?.trim(), `${id}: every item in ${l}`);
      if (p.type === 'num') assert.equal(canonNum(p.calc), canonNum(p.a), `${id}: typed key checked by its own calculation (${p.q.en})`);
    }
    assert.ok(les.practice.filter((p) => p.type === 'num').length * 2 > les.practice.length, `${id}: practice mostly typed recall`);
    assert.ok(new Set(les.practice.filter((p) => p.type === 'mc').map((p) => p.a)).size > 1, `${id}: the right option is not always in the same place`);
    assert.ok(les.advanced?.practice?.length >= 8 && les.advanced.project?.es, `${id}: advanced part`);
    assert.equal(les.days.length, 5); assert.ok(les.days.every((d) => d.world?.en && d.world?.es), `${id}: every day has a world connection`);
    assert.doesNotMatch(JSON.stringify(les), /https?:|www\./i);
    assert.ok(!/Georgia|draw|print|dessine|imprime|desine|enprime|dibuj|imprim/i.test(JSON.stringify(les)), `${id}: international content; no answer needs drawing or printing`);
  }
  // a 3rd grader (English speaker, and a Spanish speaker) gets the written grade-3 math lessons in order, each until mastered
  const mk = (ans) => ({ settings: settingsFromAnswers({ days: ['1', '2', '3', '4', '5'], hours: '4.5', devices: ['phone'], learnLangs: [], ...ans }), startDate: '2027-01-04', days: [], adaptLog: [], flags: [], mastery: {}, adapt: newAdaptState() });
  for (const rec of [mk({ grade: '3', ageRange: '8', country: 'JM', homeLangs: ['en'], uiLang: 'en' }), mk({ grade: '3', ageRange: '8', country: 'DO', homeLangs: ['es'], uiLang: 'es' })]) {
    let date = new Date('2027-01-11T12:00:00Z');
    for (const sid of teach.filter((s) => written.includes(s))) for (let k = 0; k < 3; k++) {
      const day = date.toISOString().slice(0, 10), b = buildPlan(rec, cur, day, { k12: K, lessons }).blocks.find((x) => x.subject === 'math');
      assert.equal(b.k12.grade, 3); assert.equal(b.k12.skill, sid, `taught in order, day ${k + 1} of the lesson`); assert.ok(b.curated); assert.deepEqual(b.skills8, [sid]);
      addEvidence(rec, G.evidenceKey('math', sid), day, 90, 'check', ['a', 'b', 'c', 'd', 'e'].map((x) => x + k));
      date = new Date(date.getTime() + 86400000); if (date.getUTCDay() === 6) date = new Date(date.getTime() + 2 * 86400000);
    }
  }
});

test('39. grade-5 math (build plan item 9): lessons in English, French, Kreyòl and Spanish, written in the K–12 teaching order, each new one with 2–3 named review items from earlier math skills, mostly typed recall with an independent calculation on every typed key, a Go-deeper advanced part and a world connection every day, and taught to a 5th grader in order until mastered', async () => {
  const G = await import('../js/engine/grades.js');
  const K = J('../content/k12/skills.json'), lessons = J('../content/lessons/index.json');
  const teach = G.gradeSkills(K, 'math', 5).map((s) => s.id);
  const before = [0, 1, 2, 3, 4, 5].flatMap((g) => G.gradeSkills(K, 'math', g).map((s) => s.id));
  const written = Object.keys(lessons.skills).filter((id) => K.skills[id]?.grade === 5 && K.skills[id]?.subject === 'math');
  for (const id of ['M5.NBT1', 'M5.NBT2', 'M5.NF1', 'M5.NF2', 'M5.OA1', 'M5.OA2', 'M5.MD1', 'M5.MD2', 'M5.G1', 'M5.G2', 'M5.DA1']) assert.ok(written.includes(id), `${id} is written`);
  assert.equal(written.length, teach.length, 'every grade-5 math skill has its lesson');
  // unit-conversion answers may be typed with their metric unit (M5.MD2)
  for (const [typed, v] of [['85 mm', '85'], ['4.5 L', '4.5'], ['1250 mL', '1250'], ['2,75 kg', '2.75'], ['250 mg', '250'], ['1,5 l', '1.5']]) assert.equal(canonNum(typed), v, `typed with its unit: ${typed}`);
  // repair lessons written before the review-item rule (PR #149) keep their form; every newer one has 2–3 named reviews and 15+ new items
  const OLDER = ['M5.NBT1', 'M5.NF1', 'M5.NF2', 'M5.OA1', 'M5.MD1'];
  assert.deepEqual(teach.filter((s) => written.includes(s)), teach.slice(0, written.length), 'written in the teaching order, with no gap');
  for (const id of written) {
    const les = J(`../content/lessons/${id}.json`);
    assert.equal(les.skill, id); assert.equal(les.subject, 'math');
    for (const f of ['title', 'explain', 'goals', 'task']) for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(les[f][l]?.length, `${id} ${f} in ${l}`);
    assert.ok(les.examples.length >= 2, `${id}: 2+ worked examples`); assert.ok(les.stretch.length >= 3, `${id}: 3+ stretch tasks`);
    const rev = les.practice.filter((p) => /^Review \(M[K0-9]\.[A-Z]+\d — [^)]+\): /.test(p.q.en));
    if (!OLDER.includes(id)) assert.ok(rev.length >= 2 && rev.length <= 3, `${id}: 2–3 review items from earlier skills`);
    for (const p of rev) {
      const src = p.q.en.match(/^Review \((M[K0-9]\.[A-Z]+\d)/)[1];
      assert.ok(before.indexOf(src) >= 0 && before.indexOf(src) < before.indexOf(id), `${id}: review item from an earlier skill (${src})`);
      assert.match(p.q.fr, /^Révision \(/); assert.match(p.q.ht, /^Revizyon \(/); assert.match(p.q.es, /^Repaso \(/);
    }
    assert.ok(les.practice.length - rev.length >= (OLDER.includes(id) ? 15 : 18), `${id}: enough new practice items`);
    for (const p of [...les.practice, ...les.advanced.practice]) {
      for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(p.q[l]?.trim() && p.why[l]?.trim(), `${id}: every item in ${l}`);
      if (p.type === 'num') assert.equal(canonNum(p.calc), canonNum(p.a), `${id}: typed key checked by its own calculation (${p.q.en})`);
    }
    assert.ok(les.practice.filter((p) => p.type === 'num').length * 2 > les.practice.length, `${id}: practice mostly typed recall`);
    assert.ok(new Set(les.practice.filter((p) => p.type === 'mc').map((p) => p.a)).size > 1, `${id}: the right option is not always in the same place`);
    assert.ok(les.advanced?.practice?.length >= 8 && les.advanced.project?.es, `${id}: advanced part`);
    assert.equal(les.days.length, 5); assert.ok(les.days.every((d) => d.world?.en && d.world?.es), `${id}: every day has a world connection`);
    assert.doesNotMatch(JSON.stringify(les), /https?:|www\./i);
    assert.ok(!/Georgia|draw|print|dessine|imprime|desine|enprime|dibuj|imprim/i.test(JSON.stringify(les)), `${id}: international content; no answer needs drawing or printing`);
  }
  // a 5th grader (English speaker, and a Spanish speaker) gets the written grade-5 math lessons in order, each until mastered
  const mk = (ans) => ({ settings: settingsFromAnswers({ days: ['1', '2', '3', '4', '5'], hours: '4.5', devices: ['phone'], learnLangs: [], ...ans }), startDate: '2027-01-04', days: [], adaptLog: [], flags: [], mastery: {}, adapt: newAdaptState() });
  for (const rec of [mk({ grade: '5', ageRange: '10', country: 'JM', homeLangs: ['en'], uiLang: 'en' }), mk({ grade: '5', ageRange: '10', country: 'DO', homeLangs: ['es'], uiLang: 'es' })]) {
    let date = new Date('2027-01-11T12:00:00Z');
    for (const sid of teach.filter((s) => written.includes(s))) for (let k = 0; k < 3; k++) {
      const day = date.toISOString().slice(0, 10), b = buildPlan(rec, cur, day, { k12: K, lessons }).blocks.find((x) => x.subject === 'math');
      assert.equal(b.k12.grade, 5); assert.equal(b.k12.skill, sid, `taught in order, day ${k + 1} of the lesson`); assert.ok(b.curated); assert.deepEqual(b.skills8, [sid]);
      addEvidence(rec, G.evidenceKey('math', sid), day, 90, 'check', ['a', 'b', 'c', 'd', 'e'].map((x) => x + k));
      date = new Date(date.getTime() + 86400000); if (date.getUTCDay() === 6) date = new Date(date.getTime() + 2 * 86400000);
    }
  }
});

test('38. grade-3 science (build plan item 8): lessons in English, French, Kreyòl and Spanish, written in the K–12 teaching order, each with 2–3 named review items from earlier science skills, a Go-deeper advanced part and a world connection every day, and taught to a 3rd grader in order until mastered', async () => {
  const G = await import('../js/engine/grades.js');
  const K = J('../content/k12/skills.json'), lessons = J('../content/lessons/index.json');
  const teach = G.gradeSkills(K, 'science', 3).map((s) => s.id);
  const before = [0, 1, 2, 3].flatMap((g) => G.gradeSkills(K, 'science', g).map((s) => s.id));
  const written = Object.keys(lessons.skills).filter((id) => K.skills[id]?.grade === 3 && K.skills[id]?.subject === 'science');
  for (const id of ['S3.LS1', 'S3.LS2', 'S3.LS3', 'S3.PS1', 'S3.ES1']) assert.ok(written.includes(id), `${id} is written`);
  assert.equal(written.length, teach.length, 'every grade-3 science skill has its lesson');
  assert.deepEqual(teach.filter((s) => written.includes(s)), teach.slice(0, written.length), 'written in the teaching order, with no gap');
  for (const id of written) {
    const les = J(`../content/lessons/${id}.json`);
    assert.equal(les.skill, id); assert.equal(les.subject, 'science');
    for (const f of ['title', 'explain', 'goals', 'task']) for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(les[f][l]?.length, `${id} ${f} in ${l}`);
    const rev = les.practice.filter((p) => /^Review \(S[K0-9]\.[A-Z]+\d — [^)]+\): /.test(p.q.en));
    assert.ok(rev.length >= 2 && rev.length <= 3, `${id}: 2–3 review items from earlier skills`);
    for (const p of rev) {
      const src = p.q.en.match(/^Review \((S[K0-9]\.[A-Z]+\d)/)[1];
      assert.ok(before.indexOf(src) >= 0 && before.indexOf(src) < before.indexOf(id), `${id}: review item from an earlier skill (${src})`);
      assert.match(p.q.fr, /^Révision \(/); assert.match(p.q.ht, /^Revizyon \(/); assert.match(p.q.es, /^Repaso \(/);
    }
    assert.ok(les.practice.length - rev.length >= 13, `${id}: 13+ new practice items`);
    for (const p of les.practice) {
      for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(p.q[l]?.trim() && p.why[l]?.trim(), `${id}: every practice item in ${l}`);
      if (p.type === 'num') assert.ok(p.calc !== undefined, `${id}: every typed answer has an independent calculation`);
    }
    assert.ok(les.practice.filter((p) => p.type === 'num').length >= 5, `${id}: typed recall items, not only multiple choice`);
    assert.ok(les.advanced?.practice?.length >= 8 && les.advanced.project?.es, `${id}: advanced part`);
    assert.equal(les.days.length, 5); assert.ok(les.days.every((d) => d.world?.en && d.world?.es), `${id}: every day has a world connection`);
    assert.doesNotMatch(JSON.stringify(les), /https?:|www\./i); assert.match(les.task.en, /sheet/, `${id}: the experiment's results go in the built-in sheet`);
    assert.ok(!/Georgia|draw|print|dessine|imprime|desine|enprime|dibuj|imprim/i.test(JSON.stringify(les)), `${id}: international content; no answer needs drawing or printing`);
  }
  // a 4th grader (English speaker, and a Spanish speaker) gets the written grade-3 science lessons in order, each until mastered
  const mk = (ans) => ({ settings: settingsFromAnswers({ days: ['1', '2', '3', '4', '5'], hours: '4.5', devices: ['phone'], learnLangs: [], ...ans }), startDate: '2027-01-04', days: [], adaptLog: [], flags: [], mastery: {}, adapt: newAdaptState() });
  for (const rec of [mk({ grade: '3', ageRange: '8', country: 'JM', homeLangs: ['en'], uiLang: 'en' }), mk({ grade: '3', ageRange: '8', country: 'DO', homeLangs: ['es'], uiLang: 'es' })]) {
    let date = new Date('2027-01-11T12:00:00Z');
    for (const sid of teach.filter((s) => written.includes(s))) for (let k = 0; k < 3; k++) {
      const day = date.toISOString().slice(0, 10), b = buildPlan(rec, cur, day, { k12: K, lessons }).blocks.find((x) => x.subject === 'science');
      assert.equal(b.k12.grade, 3); assert.equal(b.k12.skill, sid, `taught in order, day ${k + 1} of the lesson`); assert.ok(b.curated); assert.deepEqual(b.skills8, [sid]);
      addEvidence(rec, G.evidenceKey('science', sid), day, 90, 'check', ['a', 'b', 'c', 'd', 'e'].map((x) => x + k));
      date = new Date(date.getTime() + 86400000); if (date.getUTCDay() === 6) date = new Date(date.getTime() + 2 * 86400000);
    }
  }
});

test('40. grade-5 science (build plan item 9): lessons in English, French, Kreyòl and Spanish, written in the K–12 teaching order (S5.PS1 named "conservation of mass", metric and international), each with 2–3 named review items from earlier science skills, mostly typed recall with an independent calculation on every typed key, a Go-deeper advanced part and a world connection every day, and taught to a 5th grader in order until mastered', async () => {
  const G = await import('../js/engine/grades.js');
  const K = J('../content/k12/skills.json'), lessons = J('../content/lessons/index.json');
  const teach = G.gradeSkills(K, 'science', 5).map((s) => s.id);
  const before = [0, 1, 2, 3, 4, 5].flatMap((g) => G.gradeSkills(K, 'science', g).map((s) => s.id));
  const written = Object.keys(lessons.skills).filter((id) => K.skills[id]?.grade === 5 && K.skills[id]?.subject === 'science');
  for (const id of ['S5.PS1', 'S5.PS2', 'S5.LS1', 'S5.LS2', 'S5.ES1', 'S5.ES2', 'S5.SP1']) assert.ok(written.includes(id), `${id} is written`);
  assert.deepEqual(teach.filter((s) => !written.includes(s)), [], 'every grade-5 science skill has its lesson');
  assert.equal(K.skills['S5.PS1'].name.en, 'Matter is made of particles; mixtures; conservation of mass'); assert.match(K.skills['S5.PS1'].name.es, /masa/);
  assert.deepEqual(teach.filter((s) => written.includes(s)), teach.slice(0, written.length), 'written in the teaching order, with no gap');
  for (const id of written) {
    const les = J(`../content/lessons/${id}.json`);
    assert.equal(les.skill, id); assert.equal(les.subject, 'science');
    for (const f of ['title', 'explain', 'goals', 'task']) for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(les[f][l]?.length, `${id} ${f} in ${l}`);
    const rev = les.practice.filter((p) => /^Review \(S[K0-9]\.[A-Z]+\d — [^)]+\): /.test(p.q.en));
    assert.ok(rev.length >= 2 && rev.length <= 3, `${id}: 2–3 review items from earlier skills`);
    for (const p of rev) {
      const src = p.q.en.match(/^Review \((S[K0-9]\.[A-Z]+\d)/)[1];
      assert.ok(before.indexOf(src) >= 0 && before.indexOf(src) < before.indexOf(id), `${id}: review item from an earlier skill (${src})`);
      assert.match(p.q.fr, /^Révision \(/); assert.match(p.q.ht, /^Revizyon \(/); assert.match(p.q.es, /^Repaso \(/);
    }
    assert.ok(les.practice.length - rev.length >= 18, `${id}: 18+ new practice items`);
    for (const p of [...les.practice, ...les.advanced.practice]) {
      for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(p.q[l]?.trim() && p.why[l]?.trim(), `${id}: every item in ${l}`);
      if (p.type === 'num') assert.equal(canonNum(p.calc), canonNum(p.a), `${id}: typed key checked by its own calculation (${p.q.en})`);
    }
    assert.ok(les.practice.filter((p) => p.type === 'num').length >= 9, `${id}: typed recall items, not only multiple choice`);
    assert.ok(les.advanced.practice.filter((p) => p.type === 'num').length * 2 > les.advanced.practice.length, `${id}: advanced practice mostly typed`);
    assert.ok(new Set(les.practice.filter((p) => p.type === 'mc').map((p) => p.a)).size > 1, `${id}: the right option is not always in the same place`);
    assert.ok(les.advanced?.practice?.length >= 8 && les.advanced.project?.es, `${id}: advanced part`);
    assert.equal(les.days.length, 5); assert.ok(les.days.every((d) => d.world?.en && d.world?.es), `${id}: every day has a world connection`);
    assert.doesNotMatch(JSON.stringify(les), /https?:|www\./i); assert.match(les.task.en, /sheet/, `${id}: the experiment's results go in the built-in sheet`);
    assert.ok(!/Georgia|draw|print|dessine|imprime|desine|enprime|dibuj|imprim/i.test(JSON.stringify(les)), `${id}: international content; no answer needs drawing or printing`);
  }
  // a 5th grader (English speaker, and a Spanish speaker) gets the written grade-5 science lessons in order, each until mastered
  const mk = (ans) => ({ settings: settingsFromAnswers({ days: ['1', '2', '3', '4', '5'], hours: '4.5', devices: ['phone'], learnLangs: [], ...ans }), startDate: '2027-01-04', days: [], adaptLog: [], flags: [], mastery: {}, adapt: newAdaptState() });
  for (const rec of [mk({ grade: '5', ageRange: '10', country: 'JM', homeLangs: ['en'], uiLang: 'en' }), mk({ grade: '5', ageRange: '10', country: 'DO', homeLangs: ['es'], uiLang: 'es' })]) {
    let date = new Date('2027-01-11T12:00:00Z');
    for (const sid of teach.filter((s) => written.includes(s))) for (let k = 0; k < 3; k++) {
      const day = date.toISOString().slice(0, 10), b = buildPlan(rec, cur, day, { k12: K, lessons }).blocks.find((x) => x.subject === 'science');
      assert.equal(b.k12.grade, 5); assert.equal(b.k12.skill, sid, `taught in order, day ${k + 1} of the lesson`); assert.ok(b.curated); assert.deepEqual(b.skills8, [sid]);
      addEvidence(rec, G.evidenceKey('science', sid), day, 90, 'check', ['a', 'b', 'c', 'd', 'e'].map((x) => x + k));
      date = new Date(date.getTime() + 86400000); if (date.getUTCDay() === 6) date = new Date(date.getTime() + 2 * 86400000);
    }
  }
});

test('41. grade-5 world studies (build plan item 9): lessons in English, French, Kreyòl and Spanish, written in the K–12 teaching order, international (W5.1 is the abolition of slavery across the Americas, no longer one country\'s history), each with 2–3 named review items from earlier world skills, typed recall, a Go-deeper advanced part and a world connection every day, and taught to a 5th grader in order until mastered', async () => {
  const G = await import('../js/engine/grades.js');
  const K = J('../content/k12/skills.json'), lessons = J('../content/lessons/index.json');
  const teach = G.gradeSkills(K, 'world', 5).map((s) => s.id);
  const before = [0, 1, 2, 3, 4, 5].flatMap((g) => G.gradeSkills(K, 'world', g).map((s) => s.id));
  const written = Object.keys(lessons.skills).filter((id) => K.skills[id]?.grade === 5 && K.skills[id]?.subject === 'world');
  for (const id of ['W5.1', 'W5.2', 'W5.3', 'W5.4', 'W5.5']) assert.ok(written.includes(id), `${id} is written`);
  assert.deepEqual([...written].sort(), [...teach].sort(), 'every grade-5 world skill has its lesson');
  assert.deepEqual(teach.filter((s) => written.includes(s)), teach.slice(0, written.length), 'written in the teaching order, with no gap');
  // STANDARDS (owner, Dec 11 2026): W5.1 was 'US history: the Constitution to the Civil War and Reconstruction'
  for (const l of ['en', 'fr', 'ht', 'es']) assert.doesNotMatch(K.skills['W5.1'].name[l], /US history|États-Unis|Etazini|EE\. UU\./i, `W5.1 (${l}) is framed on the whole Americas`);
  assert.match(K.skills['W5.1'].name.en, /abolition of slavery in the Americas/);
  for (const id of written) {
    const les = J(`../content/lessons/${id}.json`);
    assert.equal(les.skill, id); assert.equal(les.subject, 'world');
    for (const f of ['title', 'explain', 'goals', 'task']) for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(les[f][l]?.length, `${id} ${f} in ${l}`);
    const rev = les.practice.filter((p) => /^Review \(W[K0-9]\.\d — [^)]+\): /.test(p.q.en));
    assert.ok(rev.length >= 2 && rev.length <= 3, `${id}: 2–3 review items from earlier skills`);
    for (const p of rev) {
      const src = p.q.en.match(/^Review \((W[K0-9]\.\d)/)[1];
      assert.ok(before.indexOf(src) >= 0 && before.indexOf(src) < before.indexOf(id), `${id}: review item from an earlier skill (${src})`);
      assert.match(p.q.fr, /^Révision \(/); assert.match(p.q.ht, /^Revizyon \(/); assert.match(p.q.es, /^Repaso \(/);
    }
    assert.ok(les.practice.length - rev.length >= 13, `${id}: 13+ new practice items`);
    for (const p of les.practice) {
      for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(p.q[l]?.trim() && p.why[l]?.trim(), `${id}: every practice item in ${l}`);
      if (p.type === 'num') assert.ok(p.calc !== undefined, `${id}: every typed answer has an independent calculation`);
    }
    assert.ok(les.practice.filter((p) => p.type === 'num').length >= 5, `${id}: typed recall items, not only multiple choice`);
    assert.ok(new Set(les.practice.filter((p) => p.type === 'mc').map((p) => p.a)).size > 1, `${id}: the right option is not always in the same place`);
    assert.ok(les.advanced?.practice?.length >= 8 && les.advanced.project?.es, `${id}: advanced part`);
    assert.ok(les.advanced.practice.filter((p) => p.type === 'num').length * 2 > les.advanced.practice.length, `${id}: advanced practice mostly typed`);
    assert.equal(les.days.length, 5); assert.ok(les.days.every((d) => d.world?.en && d.world?.es), `${id}: every day has a world connection`);
    assert.doesNotMatch(JSON.stringify(les), /https?:|www\./i);
    assert.ok(!/Georgia|Cherokee|Muscogee|draw|print|dessine|imprime|desine|enprime|dibuj|imprim/i.test(JSON.stringify(les)), `${id}: international content; no answer needs drawing or printing`);
  }
  // a 5th grader (English speaker, and a Spanish speaker) gets the written grade-5 world lessons in order, each until mastered
  const mk = (ans) => ({ settings: settingsFromAnswers({ days: ['1', '2', '3', '4', '5'], hours: '4.5', devices: ['phone'], learnLangs: [], ...ans }), startDate: '2027-01-04', days: [], adaptLog: [], flags: [], mastery: {}, adapt: newAdaptState() });
  for (const rec of [mk({ grade: '5', ageRange: '10', country: 'BS', homeLangs: ['en'], uiLang: 'en' }), mk({ grade: '5', ageRange: '10', country: 'DO', homeLangs: ['es'], uiLang: 'es' })]) {
    let date = new Date('2027-01-11T12:00:00Z');
    for (const sid of teach.filter((s) => written.includes(s))) for (let k = 0; k < 3; k++) {
      const day = date.toISOString().slice(0, 10), b = buildPlan(rec, cur, day, { k12: K, lessons }).blocks.find((x) => x.subject === 'world');
      assert.equal(b.k12.grade, 5); assert.equal(b.k12.skill, sid, `taught in order, day ${k + 1} of the lesson`); assert.ok(b.curated); assert.deepEqual(b.skills8, [sid]);
      addEvidence(rec, G.evidenceKey('world', sid), day, 90, 'check', ['a', 'b', 'c', 'd', 'e'].map((x) => x + k));
      date = new Date(date.getTime() + 86400000); if (date.getUTCDay() === 6) date = new Date(date.getTime() + 2 * 86400000);
    }
  }
  // 'Choose your challenge' (PR #192 note): a grade-3 plan must not offer the 8th-grade week's challenges — every core block of a
  // 3rd grader is a K–12 block, and app.js adds the week's challenges only to a block without k12
  const p3 = buildPlan(mk({ grade: '5', ageRange: '10', country: 'BS', homeLangs: ['en'], uiLang: 'en' }), cur, '2027-01-11', { k12: K, lessons });
  for (const b of p3.blocks.filter((x) => ['math', 'english', 'lengua', 'science', 'world'].includes(x.subject))) assert.ok(b.k12, `${b.subject}: a 5th grader's block is a K–12 block`);
  assert.match(readFileSync(new URL('../js/app.js', import.meta.url), 'utf8'), /if \(!b\.k12\) \(C\.weeks\.find\(\(w\) => w\.week === plan\.week\)/, 'the challenge pool adds the 8th-grade week only to a block that is not K–12');
});

test('42. grade-5 English language arts (build plan item 9): lessons on English texts, instructions in English, French, Kreyòl and Spanish, the English texts never translated, written in the K–12 teaching order, each with 2–3 named review items from earlier English skills, typed recall with an independent calculation on every typed key, a Go-deeper advanced part (mostly typed) and a world connection every day, and taught to a 5th grader in order until mastered', async () => {
  const G = await import('../js/engine/grades.js');
  const K = J('../content/k12/skills.json'), lessons = J('../content/lessons/index.json');
  const teach = G.gradeSkills(K, 'english', 5).map((s) => s.id);
  const before = [0, 1, 2, 3, 4, 5].flatMap((g) => G.gradeSkills(K, 'english', g).map((s) => s.id));
  const written = Object.keys(lessons.skills).filter((id) => K.skills[id]?.grade === 5 && K.skills[id]?.subject === 'english');
  for (const id of ['E5.RL1', 'E5.RL2', 'E5.RI1', 'E5.RI2', 'E5.W1', 'E5.W2', 'E5.L1', 'E5.V1']) assert.ok(written.includes(id), `${id} is written`);
  assert.deepEqual([...written].sort(), [...teach].sort(), 'every grade-5 English skill has its lesson');
  assert.deepEqual(teach.filter((s) => written.includes(s)), teach.slice(0, written.length), 'written in the teaching order, with no gap');
  for (const id of written) {
    const les = J(`../content/lessons/${id}.json`);
    assert.equal(les.skill, id); assert.equal(les.subject, 'english'); assert.equal(les.lang, undefined, `${id}: an English-text lesson has no "lang"`);
    for (const f of ['title', 'explain', 'goals', 'task']) for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(les[f][l]?.length, `${id} ${f} in ${l}`);
    const rev = les.practice.filter((p) => /^Review \(E[K0-9]\.[A-Z]+\d — [^)]+\): /.test(p.q.en));
    assert.ok(rev.length >= 2 && rev.length <= 3, `${id}: 2–3 review items from earlier skills`);
    for (const p of rev) {
      const src = p.q.en.match(/^Review \((E[K0-9]\.[A-Z]+\d)/)[1];
      assert.ok(before.indexOf(src) >= 0 && before.indexOf(src) < before.indexOf(id), `${id}: review item from an earlier skill (${src})`);
      assert.match(p.q.fr, /^Révision \(/); assert.match(p.q.ht, /^Revizyon \(/); assert.match(p.q.es, /^Repaso \(/);
    }
    assert.ok(les.practice.length - rev.length >= 15, `${id}: 15+ new practice items`);
    const quotes = (s) => (s.match(/“[^”]*”/g) || []).join('|');
    for (const [k, p] of [...les.practice, ...les.advanced.practice].entries()) {
      for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(p.q[l]?.trim() && p.why[l]?.trim(), `${id}: every item in ${l}`);
      for (const l of ['fr', 'ht', 'es']) assert.equal(quotes(p.q[l]), quotes(p.q.en), `${id} item ${k + 1}: English text kept in ${l}`);
      if (p.type === 'num') assert.ok(p.calc !== undefined, `${id}: every typed answer has an independent calculation`);
    }
    assert.ok(les.practice.filter((p) => p.type === 'num').length >= 5, `${id}: typed recall items, not only multiple choice`);
    assert.ok(new Set(les.practice.filter((p) => p.type === 'mc').map((p) => p.a)).size > 1, `${id}: the right option is not always in the same place`);
    assert.ok(les.advanced?.practice?.length >= 8 && les.advanced.project?.es, `${id}: advanced part`);
    assert.ok(les.advanced.practice.filter((p) => p.type === 'num').length * 2 > les.advanced.practice.length, `${id}: advanced practice mostly typed`);
    assert.equal(les.days.length, 5); assert.ok(les.days.every((d) => d.world?.en && d.world?.es), `${id}: every day has a world connection`);
    assert.doesNotMatch(JSON.stringify(les), /https?:|www\./i);
    assert.ok(!/Georgia|draw|print|dessine|imprime|desine|enprime|dibuj|imprim/i.test(JSON.stringify(les)), `${id}: international content; no answer needs drawing or printing`);
  }
  // an English-speaking 5th grader, and a Spanish-speaking 5th grader whose English placement found grade 5, get them in order, each until mastered
  const mk = (ans, more = {}) => ({ settings: settingsFromAnswers({ days: ['1', '2', '3', '4', '5'], hours: '4.5', devices: ['phone'], learnLangs: [], ...ans }), startDate: '2027-01-04', days: [], adaptLog: [], flags: [], mastery: {}, adapt: newAdaptState(), ...more });
  const recs = [mk({ grade: '5', ageRange: '10', country: 'JM', homeLangs: ['en'], uiLang: 'en' }), mk({ grade: '5', ageRange: '10', country: 'DO', homeLangs: ['es'], uiLang: 'es' }, { placement: { reading: { done: 'x', solid: 2, startGrade: 5 } } })];
  for (const rec of recs) {
    let date = new Date('2027-01-11T12:00:00Z');
    for (const sid of teach.filter((s) => written.includes(s))) for (let k = 0; k < 3; k++) {
      const day = date.toISOString().slice(0, 10), b = buildPlan(rec, cur, day, { k12: K, lessons }).blocks.find((x) => x.subject === 'english');
      assert.equal(b.k12.grade, 5); assert.equal(b.k12.skill, sid, `taught in order, day ${k + 1} of the lesson`); assert.ok(b.curated); assert.deepEqual(b.skills8, [sid]);
      addEvidence(rec, G.evidenceKey('english', sid), day, 90, 'check', ['a', 'b', 'c', 'd', 'e'].map((x) => x + k));
      date = new Date(date.getTime() + 86400000); if (date.getUTCDay() === 6) date = new Date(date.getTime() + 2 * 86400000);
    }
  }
});

test('34. Claude scoring (owner, Dec 13 2026: "When score with Claude it\'s the same 9 messages that comes back")', async () => {
  const { addGrade: add } = await import('../js/engine/records.js');
  const rec = { grades: [], days: [], work: [{ id: 'deep-2026-12-12-math', subject: 'math', category: 'daily', title: 'Go deeper', text: 'answer', scoredBy: 'Claude, approved by parent' }] };
  // the Apply button records Claude-scored work with this source; an unknown source used to abort the whole save
  assert.ok(add(rec, { date: '2026-12-12', subject: 'math', category: 'daily', title: 'Go deeper', score: 3, max: 4, source: { kind: 'parent-rubric', ref: 'deep-2026-12-12-math' } }));
  const app = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
  assert.ok(!app.includes("kind: 'claude-rubric"), 'no grade source the gradebook rejects');
  assert.match(app, /scoreWithClaude\(aiCfg\(\), pendingExport\(R,/, 'only work not yet scored is sent, unless the parent ticks score everything again');
  assert.match(app, /never lose the scores and messages over one grade/);
});

test('35. periodic table (owner, Dec 13 2026: "Add a periodic table he can tap through plus the check. Teach him the table with real world examples")', () => {
  const P = JSON.parse(readFileSync(new URL('../content/ptable.json', import.meta.url), 'utf8'));
  assert.equal(P.elements.length, 118);
  P.elements.forEach((e, i) => { assert.equal(e.n, i + 1); for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(e.name[l], `${e.sym} name ${l}`); });
  const by = Object.fromEntries(P.elements.map((e) => [e.sym, e]));
  const at = (s) => [by[s].period, by[s].group];
  assert.deepEqual(at('Na'), [3, 1]); assert.deepEqual(at('Fe'), [4, 8]); assert.deepEqual(at('Au'), [6, 11]); assert.deepEqual(at('Og'), [7, 18]); assert.equal(by.La.group, null);
  const cells = P.elements.filter((e) => e.group).map((e) => `${e.period}-${e.group}`); assert.equal(new Set(cells).size, cells.length, 'no two elements in one square');
  assert.deepEqual(by.Ca.shells, [2, 8, 8, 2]); assert.equal(by.Hg.state, 'liquid'); assert.equal(by.Br.state, 'liquid');
  assert.ok(P.elements.filter((e) => e.use).length >= 45, 'real-world examples for the common elements');
  assert.equal(P.tour.length, 12); P.tour.forEach((s) => assert.ok(P.elements[s.find.n - 1], s.id));
  // every check answer agrees with the table data
  const tap = Object.fromEntries(P.check.filter((c) => c.kind === 'tap').map((c) => [c.id, c.a]));
  assert.equal(tap.p1, by.O.n); assert.equal(by.Ar.cat, 'noble'); assert.equal(tap.p5, by.Ar.n); assert.equal(tap.p10, by.Li.n);
  assert.equal(P.check.find((c) => c.id === 'p2').a, by.Mg.n); assert.equal(P.check.find((c) => c.id === 'p3').a, 23 - by.Na.n);
  P.check.filter((c) => c.kind === 'mc').forEach((c) => assert.ok(c.o.length === 4 && c.a >= 0 && c.a < 4, c.id));
  const app = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8'), sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
  assert.match(app, /ptable \}\[path\]/); assert.match(app, /ptableLink\(b\)/); assert.match(app, /ptableParentCard\(R\)/);
  assert.ok(sw.includes("'js/ptable.js'") && sw.includes("'content/ptable.json'"), 'works offline');
});

test('36. Listen button (owner, Dec 14 2026: "There is no sound to listen to")', () => {
  const ui = readFileSync(new URL('../js/ui.js', import.meta.url), 'utf8'), app = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
  assert.match(ui, /u\.onstart = \(\) => end\('ok'\)/, 'a play only counts when speech really starts');
  assert.match(ui, /return 'novoice'/, 'a missing voice for the language is detected');
  assert.match(app, /if \(r === 'ok'\) \{ plays\+\+/, 'silent taps do not use up the 2 plays');
  assert.match(app, /B\.ttsShown \|\|= \{\}/, 'text fallback is recorded'); assert.match(app, /ttsNote\(R\)/, 'and shown to the parent');
  assert.ok(!/new SpeechSynthesisUtterance/.test(app), 'every read-aloud goes through speak()');
});

test('37. void a question (owner, Dec 14 2026: "Void that question if possible I had him move on")', async () => {
  const resp = {}; for (const s of tests.sections) for (const it of s.items) if (it.type === 'mc') resp[it.id] = '0';
  const sections = Object.fromEntries(tests.sections.map((s) => [s.id, { submittedAt: '2026-12-14T19:00:00Z' }]));
  const ids = (r) => Object.values(r.subjects).flatMap((s) => s.items.map((x) => x.id));
  const before = await scoreBaseline(tests, resp, {}, skillmap, lessonIndex(cur), { sections });
  const after = await scoreBaseline(tests, resp, {}, skillmap, lessonIndex(cur), { sections, voided: { p09: { by: 'parent' } } });
  assert.ok(ids(before).includes('p09')); assert.ok(!ids(after).includes('p09'), 'a voided question is not scored');
  assert.equal(ids(after).length, ids(before).length - 1, 'nothing else changes');
  const app = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
  assert.equal((app.match(/voided: B\.voided \}\)/g) || []).length, 3, 'every report computation honours voided questions');
  assert.match(app, /voidCard\(R\)/); assert.match(app, /voidBind\(R\)/);
});

test('38. native Android app (owner, Dec 14 2026: "Make app native" — screen capture when the student leaves the app)', () => {
  const R = (p) => readFileSync(new URL(p, import.meta.url), 'utf8');
  const man = R('../../academy-android/app/src/main/AndroidManifest.xml'), gradle = R('../../academy-android/app/build.gradle');
  const main = R('../../academy-android/app/src/main/java/org/desalin/academy/MainActivity.java'), svc = R('../../academy-android/app/src/main/java/org/desalin/academy/CaptureService.java');
  assert.match(gradle, /applicationId 'org\.desalin\.academy'/, 'same package, so it installs as an update');
  assert.match(gradle, /academy-release\.jks/, 'same signing key');
  assert.match(man, /foregroundServiceType="mediaProjection"/); assert.match(man, /FOREGROUND_SERVICE_MEDIA_PROJECTION/); assert.match(man, /TTS_SERVICE/);
  assert.match(main, /createConfigForDefaultDisplay/, 'whole screen only on Android 14+');
  assert.match(main, /isAcademy\(u\)\) return false/, 'other sites open in the browser');
  assert.match(svc, /AWAY_MAX = 6/); assert.match(svc, /AWAY_EVERY_MS = 10000/); assert.ok(!/FileOutputStream|getFilesDir|getCacheDir/.test(svc), 'pictures never written to the phone');
  const cap = R('../js/capture.js'), ui = R('../js/ui.js'), wf = R('../../.github/workflows/academy-android.yml');
  assert.match(cap, /isAndroidApp\(\) \? !!N\(\)\.captureAvailable\(\)/); assert.match(cap, /takeShots/);
  assert.match(ui, /app\(\)\.speak\(id, lang, text, rate\)/); assert.match(ui, /app\(\)\.saveFile/);
  assert.match(wf, /if: github\.ref == 'refs\/heads\/main'/, 'only main publishes a release');
});

test('39. the Android app asks for screen sharing at sign-in (owner, Dec 14 2026: "The app doesn\'t ask for permission to take screenshot")', () => {
  const app = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
  assert.match(app, /async function student\(\) \{[\s\S]{0,300}if \(isAndroidApp\(\) && !\(await captureGate\(\)\)\) return;/);
  assert.match(app, /📱 \$\{L\(\['Android app'/, 'the footer shows the app is in use');
});

test('40. time on task (owner, Dec 15 2026: "When student is finishing work too early give him more work so he can spend the needed time to practice")', async () => {
  const T = await import('../js/engine/timeontask.js');
  const res = { check: 60, startedAt: '2026-12-15T15:00:00Z', endedAt: '2026-12-15T15:08:00Z' };
  assert.equal(T.minutesUsed(res), 8); assert.ok(T.needsMore(res, 60, 'math'), 'check done in 8 of 60 min: not finished');
  assert.ok(!T.needsMore(res, 60, 'movement')); assert.ok(!T.needsMore({ ...res, check: null }, 60, 'math'));
  T.addRound(res, 60, { right: 4, of: 6, now: '2026-12-15T15:20:00Z' });
  assert.equal(T.minutesUsed(res), 20); assert.equal(T.minutesLeft(res, 60), 31);
  T.addRound(res, 60, { right: 5, of: 6, now: '2026-12-15T17:00:00Z' });   // phone left open: a round counts at most 20 min
  assert.equal(T.minutesUsed(res), 40);
  T.addRound(res, 60, { right: 6, of: 6, now: '2026-12-15T17:12:00Z' });
  assert.ok(!T.needsMore(res, 60, 'math'), '51 of 60 min (85%) is enough'); assert.equal(res.more.done, true);
  const harder = [{ id: 'h1' }, { id: 'h2' }], same = [{ id: 's1' }, { id: 'h1' }];
  assert.deepEqual(T.extraOrder(90, harder, same).map((x) => x.id), ['h1', 'h2', 's1'], 'strong check: harder first');
  assert.deepEqual(T.extraOrder(50, harder, same).map((x) => x.id), ['s1', 'h1', 'h2'], 'weak check: more of the same first');
  const app = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
  assert.match(app, /needsMore\(r, b\.minutes, b\.subject\) \? L\(\['Continue'/, 'the home page says Continue until the time is used');
  // owner, Dec 16 2026: "Student is still going through material faster than expected" — the rounds never run dry
  assert.match(app, /concat\(review, ahead\)/, 'earlier lessons and the lessons ahead feed the rounds'); assert.match(app, /const typedFirst =/, 'typed (recall) questions first');
});

test('43. grade-6 math (build plan item 12): the repair lessons already written stay, and the new lessons are written in the K–12 teaching order in English, French, Kreyòl and Spanish, each with 2–3 named review items from earlier math skills, 18+ new items, mostly typed recall with an independent calculation on every typed key, a Go-deeper advanced part (mostly typed) and a world connection every day, and a 6th grader is taught them in order until mastered', async () => {
  const G = await import('../js/engine/grades.js');
  const K = J('../content/k12/skills.json'), lessons = J('../content/lessons/index.json');
  const teach = G.gradeSkills(K, 'math', 6).map((s) => s.id);
  const before = [0, 1, 2, 3, 4, 5, 6].flatMap((g) => G.gradeSkills(K, 'math', g).map((s) => s.id));
  const written = Object.keys(lessons.skills).filter((id) => K.skills[id]?.grade === 6 && K.skills[id]?.subject === 'math');
  // repair lessons for Jake's root finder (PR #135–#155) were written before this item; the rest follow the teaching order
  const OLDER = ['M6.RP1', 'M6.RP2', 'M6.NS2', 'M6.NS3', 'M6.EE1', 'M6.EE2', 'M6.EE3', 'M6.EE4', 'M6.G1', 'M6.SP1', 'M6.PR1'];
  for (const id of [...OLDER, 'M6.NS1', 'M6.NS4', 'M6.G2', 'M6.SP2']) assert.ok(written.includes(id), `${id} is written`);
  // grade-6 math is complete since M6.G2 and M6.SP2 (build plan item 12): every grade-6 math skill has its lesson
  for (const sid of teach) assert.ok(written.includes(sid), `every grade-6 math skill has its lesson: ${sid}`);
  const fresh = teach.filter((s) => !OLDER.includes(s));
  assert.deepEqual(fresh.filter((s) => written.includes(s)), fresh.slice(0, written.length - OLDER.length), 'new grade-6 math lessons written in the teaching order, with no gap');
  for (const s of teach) assert.ok(K.skills[s].name.es, `${s} has a Spanish name`);
  for (const id of written) {
    const les = J(`../content/lessons/${id}.json`);
    assert.equal(les.skill, id); assert.equal(les.subject, 'math');
    for (const f of ['title', 'explain', 'goals', 'task']) for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(les[f][l]?.length, `${id} ${f} in ${l}`);
    assert.ok(les.examples.length >= 2, `${id}: 2+ worked examples`); assert.ok(les.stretch.length >= 3, `${id}: 3+ stretch tasks`);
    assert.ok(les.advanced?.practice?.length >= 8 && les.advanced.project?.es, `${id}: advanced part`);
    assert.equal(les.days.length, 5); assert.ok(les.days.every((d) => d.world?.en && d.world?.es), `${id}: every day has a world connection`);
    for (const p of [...les.practice, ...les.advanced.practice]) {
      for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(p.q[l]?.trim() && p.why[l]?.trim(), `${id}: every item in ${l}`);
      if (p.type === 'num') assert.equal(canonNum(p.calc), canonNum(p.a), `${id}: typed key checked by its own calculation (${p.q.en})`);
    }
    if (OLDER.includes(id)) continue;
    const rev = les.practice.filter((p) => /^Review \(M[K0-9]\.[A-Z]+\d — [^)]+\): /.test(p.q.en));
    assert.ok(rev.length >= 2 && rev.length <= 3, `${id}: 2–3 review items from earlier skills`);
    for (const p of rev) {
      const src = p.q.en.match(/^Review \((M[K0-9]\.[A-Z]+\d)/)[1];
      assert.ok(before.indexOf(src) >= 0 && before.indexOf(src) < before.indexOf(id), `${id}: review item from an earlier skill (${src})`);
      assert.match(p.q.fr, /^Révision \(/); assert.match(p.q.ht, /^Revizyon \(/); assert.match(p.q.es, /^Repaso \(/);
    }
    assert.ok(les.practice.length - rev.length >= 18, `${id}: 18+ new practice items`);
    assert.ok(les.practice.filter((p) => p.type === 'num').length * 2 > les.practice.length, `${id}: practice mostly typed recall`);
    assert.ok(les.advanced.practice.filter((p) => p.type === 'num').length * 2 > les.advanced.practice.length, `${id}: advanced practice mostly typed`);
    assert.ok(new Set(les.practice.filter((p) => p.type === 'mc').map((p) => p.a)).size > 1, `${id}: the right option is not always in the same place`);
    assert.doesNotMatch(JSON.stringify(les), /https?:|www\./i);
    assert.ok(!/Georgia|draw|print|dessine|imprime|desine|enprime|dibuj|imprim/i.test(JSON.stringify(les)), `${id}: international content; no answer needs drawing or printing`);
  }
  // a 6th grader (English speaker, and a Spanish speaker) gets the written grade-6 math lessons in teaching order, each until mastered
  const mk = (ans) => ({ settings: settingsFromAnswers({ days: ['1', '2', '3', '4', '5'], hours: '5', devices: ['phone'], learnLangs: [], ...ans }), startDate: '2027-01-04', days: [], adaptLog: [], flags: [], mastery: {}, adapt: newAdaptState() });
  for (const rec of [mk({ grade: '6', ageRange: '11', country: 'BS', homeLangs: ['en'], uiLang: 'en' }), mk({ grade: '6', ageRange: '11', country: 'MX', homeLangs: ['es'], uiLang: 'es' })]) {
    let date = new Date('2027-01-11T12:00:00Z');
    for (const sid of teach.filter((s) => written.includes(s))) for (let k = 0; k < 3; k++) {
      const day = date.toISOString().slice(0, 10), b = buildPlan(rec, cur, day, { k12: K, lessons }).blocks.find((x) => x.subject === 'math');
      assert.equal(b.k12.grade, 6); assert.equal(b.k12.skill, sid, `taught in order, day ${k + 1} of the lesson`); assert.ok(b.curated); assert.deepEqual(b.skills8, [sid]);
      addEvidence(rec, G.evidenceKey('math', sid), day, 90, 'check', ['a', 'b', 'c', 'd', 'e'].map((x) => x + k));
      date = new Date(date.getTime() + 86400000); if (date.getUTCDay() === 6) date = new Date(date.getTime() + 2 * 86400000);
    }
  }
});

test('44. grade-6 English language arts (build plan item 12): lessons on English texts, instructions in English, French, Kreyòl and Spanish, the English texts never translated, written in the K–12 teaching order, each with 2–3 named review items from earlier English skills, typed recall with an independent calculation on every typed key, a Go-deeper advanced part (mostly typed) and a world connection every day, and taught to a 6th grader in order until mastered', async () => {
  const G = await import('../js/engine/grades.js');
  const K = J('../content/k12/skills.json'), lessons = J('../content/lessons/index.json');
  const teach = G.gradeSkills(K, 'english', 6).map((s) => s.id);
  const before = [0, 1, 2, 3, 4, 5, 6].flatMap((g) => G.gradeSkills(K, 'english', g).map((s) => s.id));
  const written = Object.keys(lessons.skills).filter((id) => K.skills[id]?.grade === 6 && K.skills[id]?.subject === 'english');
  for (const id of ['E6.RL1', 'E6.RL2', 'E6.RI1', 'E6.RI2', 'E6.W1', 'E6.W2', 'E6.L1', 'E6.V1', 'E6.SL1']) assert.ok(written.includes(id), `${id} is written`);
  assert.deepEqual([...written].sort(), [...teach].sort(), 'every grade-6 English skill has its lesson');
  assert.deepEqual(teach.filter((s) => written.includes(s)), teach.slice(0, written.length), 'written in the teaching order, with no gap');
  for (const id of written) {
    const les = J(`../content/lessons/${id}.json`);
    assert.equal(les.skill, id); assert.equal(les.subject, 'english'); assert.equal(les.lang, undefined, `${id}: an English-text lesson has no "lang"`);
    for (const f of ['title', 'explain', 'goals', 'task']) for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(les[f][l]?.length, `${id} ${f} in ${l}`);
    const rev = les.practice.filter((p) => /^Review \(E[K0-9]\.[A-Z]+\d — [^)]+\): /.test(p.q.en));
    assert.ok(rev.length >= 2 && rev.length <= 3, `${id}: 2–3 review items from earlier skills`);
    for (const p of rev) {
      const src = p.q.en.match(/^Review \((E[K0-9]\.[A-Z]+\d)/)[1];
      assert.ok(before.indexOf(src) >= 0 && before.indexOf(src) < before.indexOf(id), `${id}: review item from an earlier skill (${src})`);
      assert.match(p.q.fr, /^Révision \(/); assert.match(p.q.ht, /^Revizyon \(/); assert.match(p.q.es, /^Repaso \(/);
    }
    assert.ok(les.practice.length - rev.length >= 16, `${id}: 16+ new practice items`);
    const quotes = (s) => (s.match(/“[^”]*”/g) || []).join('|');
    for (const [k, p] of [...les.practice, ...les.advanced.practice].entries()) {
      for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(p.q[l]?.trim() && p.why[l]?.trim(), `${id}: every item in ${l}`);
      for (const l of ['fr', 'ht', 'es']) assert.equal(quotes(p.q[l]), quotes(p.q.en), `${id} item ${k + 1}: English text kept in ${l}`);
      if (p.type === 'num') assert.ok(p.calc !== undefined, `${id}: every typed answer has an independent calculation`);
    }
    assert.ok(les.practice.filter((p) => p.type === 'num').length >= 8, `${id}: typed recall items, not only multiple choice`);
    assert.ok(new Set(les.practice.filter((p) => p.type === 'mc').map((p) => p.a)).size > 1, `${id}: the right option is not always in the same place`);
    assert.ok(les.advanced?.practice?.length >= 8 && les.advanced.project?.es, `${id}: advanced part`);
    assert.ok(les.advanced.practice.filter((p) => p.type === 'num').length * 2 > les.advanced.practice.length, `${id}: advanced practice mostly typed`);
    assert.equal(les.days.length, 5); assert.ok(les.days.every((d) => d.world?.en && d.world?.es), `${id}: every day has a world connection`);
    assert.doesNotMatch(JSON.stringify(les), /https?:|www\./i);
    assert.ok(!/Georgia|draw|print|dessine|imprime|desine|enprime|dibuj|imprim/i.test(JSON.stringify(les)), `${id}: international content; no answer needs drawing or printing`);
  }
  // an English-speaking 6th grader, and a Spanish-speaking 6th grader whose English placement found grade 6, get them in order, each until mastered
  const mk = (ans, more = {}) => ({ settings: settingsFromAnswers({ days: ['1', '2', '3', '4', '5'], hours: '4.5', devices: ['phone'], learnLangs: [], ...ans }), startDate: '2027-01-04', days: [], adaptLog: [], flags: [], mastery: {}, adapt: newAdaptState(), ...more });
  const recs = [mk({ grade: '6', ageRange: '11', country: 'JM', homeLangs: ['en'], uiLang: 'en' }), mk({ grade: '6', ageRange: '11', country: 'DO', homeLangs: ['es'], uiLang: 'es' }, { placement: { reading: { done: 'x', solid: 2, startGrade: 6 } } })];
  for (const rec of recs) {
    let date = new Date('2027-01-11T12:00:00Z');
    for (const sid of teach.filter((s) => written.includes(s))) for (let k = 0; k < 3; k++) {
      const day = date.toISOString().slice(0, 10), b = buildPlan(rec, cur, day, { k12: K, lessons }).blocks.find((x) => x.subject === 'english');
      assert.equal(b.k12.grade, 6); assert.equal(b.k12.skill, sid, `taught in order, day ${k + 1} of the lesson`); assert.ok(b.curated); assert.deepEqual(b.skills8, [sid]);
      addEvidence(rec, G.evidenceKey('english', sid), day, 90, 'check', ['a', 'b', 'c', 'd', 'e'].map((x) => x + k));
      date = new Date(date.getTime() + 86400000); if (date.getUTCDay() === 6) date = new Date(date.getTime() + 2 * 86400000);
    }
  }
});

test('45. grade-6 science (build plan item 12): lessons in English, French, Kreyòl and Spanish, written in the K–12 teaching order, metric and international, each with 2–3 named review items from earlier science skills, 18+ new items, mostly typed recall with an independent calculation on every typed key, a Go-deeper advanced part (mostly typed) and a world connection every day, and taught to a 6th grader in order until mastered', async () => {
  const G = await import('../js/engine/grades.js');
  const K = J('../content/k12/skills.json'), lessons = J('../content/lessons/index.json');
  const teach = G.gradeSkills(K, 'science', 6).map((s) => s.id);
  const before = [0, 1, 2, 3, 4, 5, 6].flatMap((g) => G.gradeSkills(K, 'science', g).map((s) => s.id));
  const written = Object.keys(lessons.skills).filter((id) => K.skills[id]?.grade === 6 && K.skills[id]?.subject === 'science');
  for (const id of ['S6.LS1', 'S6.PS1', 'S6.PS2', 'S6.ES1', 'S6.ES2', 'S6.SPACE', 'S6.SP1', 'S6.SP2']) assert.ok(written.includes(id), `${id} is written`);
  assert.deepEqual(teach.filter((s) => !written.includes(s)), [], 'every grade-6 science skill has its lesson');
  for (const id of teach) assert.ok(K.skills[id].name.es, `${id} has its Spanish name`);
  assert.deepEqual(teach.filter((s) => written.includes(s)), teach.slice(0, written.length), 'written in the teaching order, with no gap');
  for (const id of written) {
    const les = J(`../content/lessons/${id}.json`);
    assert.equal(les.skill, id); assert.equal(les.subject, 'science');
    for (const f of ['title', 'explain', 'goals', 'task']) for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(les[f][l]?.length, `${id} ${f} in ${l}`);
    const rev = les.practice.filter((p) => /^Review \(S[K0-9]\.[A-Z]+\d* — [^)]+\): /.test(p.q.en));
    assert.ok(rev.length >= 2 && rev.length <= 3, `${id}: 2–3 review items from earlier skills`);
    for (const p of rev) {
      const src = p.q.en.match(/^Review \((S[K0-9]\.[A-Z]+\d*)/)[1];
      assert.ok(before.indexOf(src) >= 0 && before.indexOf(src) < before.indexOf(id), `${id}: review item from an earlier skill (${src})`);
      assert.match(p.q.fr, /^Révision \(/); assert.match(p.q.ht, /^Revizyon \(/); assert.match(p.q.es, /^Repaso \(/);
    }
    assert.ok(les.practice.length - rev.length >= 18, `${id}: 18+ new practice items`);
    for (const p of [...les.practice, ...les.advanced.practice]) {
      for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(p.q[l]?.trim() && p.why[l]?.trim(), `${id}: every item in ${l}`);
      if (p.type === 'num') assert.equal(canonNum(p.calc), canonNum(p.a), `${id}: typed key checked by its own calculation (${p.q.en})`);
    }
    assert.ok(les.practice.filter((p) => p.type === 'num').length >= 9, `${id}: typed recall items, not only multiple choice`);
    assert.ok(les.advanced.practice.filter((p) => p.type === 'num').length * 2 > les.advanced.practice.length, `${id}: advanced practice mostly typed`);
    assert.ok(new Set(les.practice.filter((p) => p.type === 'mc').map((p) => p.a)).size > 1, `${id}: the right option is not always in the same place`);
    assert.ok(les.advanced?.practice?.length >= 8 && les.advanced.project?.es, `${id}: advanced part`);
    assert.equal(les.days.length, 5); assert.ok(les.days.every((d) => d.world?.en && d.world?.es), `${id}: every day has a world connection`);
    assert.doesNotMatch(JSON.stringify(les), /https?:|www\./i); assert.match(les.task.en, /sheet/, `${id}: the activity's results go in the built-in sheet`);
    assert.ok(!/Georgia|draw|print|dessine|imprime|desine|enprime|dibuj|imprim|\d ?(?:feet|foot|inch|inches|°F)\b/i.test(JSON.stringify(les)), `${id}: international and metric; no answer needs drawing or printing`);
  }
  // a 6th grader (English speaker, and a Spanish speaker) gets the written grade-6 science lessons in order, each until mastered
  const mk = (ans) => ({ settings: settingsFromAnswers({ days: ['1', '2', '3', '4', '5'], hours: '5', devices: ['phone'], learnLangs: [], ...ans }), startDate: '2027-01-04', days: [], adaptLog: [], flags: [], mastery: {}, adapt: newAdaptState() });
  for (const rec of [mk({ grade: '6', ageRange: '11', country: 'JM', homeLangs: ['en'], uiLang: 'en' }), mk({ grade: '6', ageRange: '11', country: 'DO', homeLangs: ['es'], uiLang: 'es' })]) {
    let date = new Date('2027-01-11T12:00:00Z');
    for (const sid of teach.filter((s) => written.includes(s))) for (let k = 0; k < 3; k++) {
      const day = date.toISOString().slice(0, 10), b = buildPlan(rec, cur, day, { k12: K, lessons }).blocks.find((x) => x.subject === 'science');
      assert.equal(b.k12.grade, 6); assert.equal(b.k12.skill, sid, `taught in order, day ${k + 1} of the lesson`); assert.ok(b.curated); assert.deepEqual(b.skills8, [sid]);
      addEvidence(rec, G.evidenceKey('science', sid), day, 90, 'check', ['a', 'b', 'c', 'd', 'e'].map((x) => x + k));
      date = new Date(date.getTime() + 86400000); if (date.getUTCDay() === 6) date = new Date(date.getTime() + 2 * 86400000);
    }
  }
});

test('46. grade-6 world studies (build plan item 12): lessons in English, French, Kreyòl and Spanish, written in the K–12 teaching order, international, each with 2–3 named review items from earlier world skills, 15+ new items, typed recall with an independent calculation on every typed key, a Go-deeper advanced part (mostly typed) and a world connection every day, and taught to a 6th grader in order until mastered', async () => {
  const G = await import('../js/engine/grades.js');
  const K = J('../content/k12/skills.json'), lessons = J('../content/lessons/index.json');
  const teach = G.gradeSkills(K, 'world', 6).map((s) => s.id);
  const before = [0, 1, 2, 3, 4, 5, 6].flatMap((g) => G.gradeSkills(K, 'world', g).map((s) => s.id));
  const written = Object.keys(lessons.skills).filter((id) => K.skills[id]?.grade === 6 && K.skills[id]?.subject === 'world');
  for (const id of ['W6.1', 'W6.2', 'W6.3', 'W6.4', 'W6.5', 'W6.6']) assert.ok(written.includes(id), `${id} is written`);
  for (const id of teach) assert.ok(written.includes(id), `every grade-6 world skill has its lesson (${id})`);
  for (const id of teach) assert.ok(K.skills[id].name.es, `${id} has its Spanish name`);
  assert.deepEqual(teach.filter((s) => written.includes(s)), teach.slice(0, written.length), 'written in the teaching order, with no gap');
  for (const id of written) {
    const les = J(`../content/lessons/${id}.json`);
    assert.equal(les.skill, id); assert.equal(les.subject, 'world');
    for (const f of ['title', 'explain', 'goals', 'task']) for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(les[f][l]?.length, `${id} ${f} in ${l}`);
    const rev = les.practice.filter((p) => /^Review \(W[K0-9]\.\d — [^)]+\): /.test(p.q.en));
    assert.ok(rev.length >= 2 && rev.length <= 3, `${id}: 2–3 review items from earlier skills`);
    for (const p of rev) {
      const src = p.q.en.match(/^Review \((W[K0-9]\.\d)/)[1];
      assert.ok(before.indexOf(src) >= 0 && before.indexOf(src) < before.indexOf(id), `${id}: review item from an earlier skill (${src})`);
      assert.match(p.q.fr, /^Révision \(/); assert.match(p.q.ht, /^Revizyon \(/); assert.match(p.q.es, /^Repaso \(/);
    }
    assert.ok(les.practice.length - rev.length >= 15, `${id}: 15+ new practice items`);
    for (const p of [...les.practice, ...les.advanced.practice]) {
      for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(p.q[l]?.trim() && p.why[l]?.trim(), `${id}: every item in ${l}`);
      if (p.type === 'num') assert.equal(canonNum(p.calc), canonNum(p.a), `${id}: typed key checked by its own calculation (${p.q.en})`);
    }
    assert.ok(les.practice.filter((p) => p.type === 'num').length >= 7, `${id}: typed recall items, not only multiple choice`);
    assert.ok(new Set(les.practice.filter((p) => p.type === 'mc').map((p) => p.a)).size > 1, `${id}: the right option is not always in the same place`);
    assert.ok(les.advanced?.practice?.length >= 8 && les.advanced.project?.es, `${id}: advanced part`);
    assert.ok(les.advanced.practice.filter((p) => p.type === 'num').length * 2 > les.advanced.practice.length, `${id}: advanced practice mostly typed`);
    assert.equal(les.days.length, 5); assert.ok(les.days.every((d) => d.world?.en && d.world?.es), `${id}: every day has a world connection`);
    assert.doesNotMatch(JSON.stringify(les), /https?:|www\./i);
    assert.ok(!/Georgia|Cherokee|Muscogee|draw|print|dessine|imprime|desine|enprime|dibuj|imprim/i.test(JSON.stringify(les)), `${id}: international content; no answer needs drawing or printing`);
  }
  // a 6th grader (English speaker, and a Spanish speaker) gets the written grade-6 world lessons in order, each until mastered
  const mk = (ans) => ({ settings: settingsFromAnswers({ days: ['1', '2', '3', '4', '5'], hours: '5', devices: ['phone'], learnLangs: [], ...ans }), startDate: '2027-01-04', days: [], adaptLog: [], flags: [], mastery: {}, adapt: newAdaptState() });
  for (const rec of [mk({ grade: '6', ageRange: '11', country: 'TT', homeLangs: ['en'], uiLang: 'en' }), mk({ grade: '6', ageRange: '11', country: 'DO', homeLangs: ['es'], uiLang: 'es' })]) {
    let date = new Date('2027-01-11T12:00:00Z');
    for (const sid of teach.filter((s) => written.includes(s))) for (let k = 0; k < 3; k++) {
      const day = date.toISOString().slice(0, 10), b = buildPlan(rec, cur, day, { k12: K, lessons }).blocks.find((x) => x.subject === 'world');
      assert.equal(b.k12.grade, 6); assert.equal(b.k12.skill, sid, `taught in order, day ${k + 1} of the lesson`); assert.ok(b.curated); assert.deepEqual(b.skills8, [sid]);
      addEvidence(rec, G.evidenceKey('world', sid), day, 90, 'check', ['a', 'b', 'c', 'd', 'e'].map((x) => x + k));
      date = new Date(date.getTime() + 86400000); if (date.getUTCDay() === 6) date = new Date(date.getTime() + 2 * 86400000);
    }
  }
});

test('47. grade-7 math (build plan item 12): the repair lesson already written stays, and the new lessons are written in the K–12 teaching order in English, French, Kreyòl and Spanish, metric and international, each with 2–3 named review items from earlier math skills, 18+ new items, mostly typed recall with an independent calculation on every typed key, a Go-deeper advanced part (mostly typed) and a world connection every day, and a 7th grader is taught them in order until mastered', async () => {
  const G = await import('../js/engine/grades.js');
  const K = J('../content/k12/skills.json'), lessons = J('../content/lessons/index.json');
  const teach = G.gradeSkills(K, 'math', 7).map((s) => s.id);
  const before = [0, 1, 2, 3, 4, 5, 6, 7].flatMap((g) => G.gradeSkills(K, 'math', g).map((s) => s.id));
  const written = Object.keys(lessons.skills).filter((id) => K.skills[id]?.grade === 7 && K.skills[id]?.subject === 'math');
  // M7.NS2 was written as Jake's repair lesson for R.INTMUL (PR #157), before this item; the rest follow the teaching order
  const OLDER = ['M7.NS2'];
  // add each new lesson here as it is written
  for (const id of [...OLDER, 'M7.RP1', 'M7.RP2', 'M7.RP3', 'M7.NS1', 'M7.NS3', 'M7.NS4', 'M7.EE1', 'M7.EE2', 'M7.EE3', 'M7.EE4', 'M7.EE5', 'M7.G1', 'M7.G2', 'M7.G3', 'M7.G4', 'M7.G5', 'M7.G6', 'M7.G7', 'M7.SP1', 'M7.SP2', 'M7.SP3', 'M7.SP4', 'M7.PS']) assert.ok(written.includes(id), `${id} is written`);
  // every grade-7 math skill now has its lesson (PR #300: M7.SP4 and M7.PS were the last)
  for (const id of teach) assert.ok(written.includes(id), `every grade-7 math skill has its lesson (${id})`);
  const fresh = teach.filter((s) => !OLDER.includes(s));
  assert.deepEqual(fresh.filter((s) => written.includes(s)), fresh.slice(0, written.length - OLDER.length), 'new grade-7 math lessons written in the teaching order, with no gap');
  for (const s of teach) assert.ok(K.skills[s].name.es, `${s} has a Spanish name`);
  for (const id of written) {
    const les = J(`../content/lessons/${id}.json`);
    assert.equal(les.skill, id); assert.equal(les.subject, 'math');
    for (const f of ['title', 'explain', 'goals', 'task']) for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(les[f][l]?.length, `${id} ${f} in ${l}`);
    assert.ok(les.examples.length >= 2, `${id}: 2+ worked examples`); assert.ok(les.stretch.length >= 3, `${id}: 3+ stretch tasks`);
    assert.ok(les.advanced?.practice?.length >= 8 && les.advanced.project?.es, `${id}: advanced part`);
    assert.equal(les.days.length, 5); assert.ok(les.days.every((d) => d.world?.en && d.world?.es), `${id}: every day has a world connection`);
    for (const p of [...les.practice, ...les.advanced.practice]) {
      for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(p.q[l]?.trim() && p.why[l]?.trim(), `${id}: every item in ${l}`);
      if (p.type === 'num') assert.equal(canonNum(p.calc), canonNum(p.a), `${id}: typed key checked by its own calculation (${p.q.en})`);
    }
    if (OLDER.includes(id)) continue;
    const rev = les.practice.filter((p) => /^Review \(M[K0-9]\.[A-Z]+\d* — [^)]+\): /.test(p.q.en));
    assert.ok(rev.length >= 2 && rev.length <= 3, `${id}: 2–3 review items from earlier skills`);
    for (const p of rev) {
      const src = p.q.en.match(/^Review \((M[K0-9]\.[A-Z]+\d*)/)[1];
      assert.ok(before.indexOf(src) >= 0 && before.indexOf(src) < before.indexOf(id), `${id}: review item from an earlier skill (${src})`);
      assert.match(p.q.fr, /^Révision \(/); assert.match(p.q.ht, /^Revizyon \(/); assert.match(p.q.es, /^Repaso \(/);
    }
    assert.ok(les.practice.length - rev.length >= 18, `${id}: 18+ new practice items`);
    assert.ok(les.practice.filter((p) => p.type === 'num').length * 2 > les.practice.length, `${id}: practice mostly typed recall`);
    assert.ok(les.advanced.practice.filter((p) => p.type === 'num').length >= les.advanced.practice.length * 0.7, `${id}: advanced practice mostly typed`);
    assert.ok(new Set(les.practice.filter((p) => p.type === 'mc').map((p) => p.a)).size > 1, `${id}: the right option is not always in the same place`);
    assert.doesNotMatch(JSON.stringify(les), /https?:|www\./i);
    assert.ok(!/Georgia|draw|print|dessine|imprime|desine|enprime|dibuj|imprim/i.test(JSON.stringify(les)), `${id}: international content; no answer needs drawing or printing`);
  }
  // a 7th grader (English speaker, and a Spanish speaker) gets the written grade-7 math lessons in teaching order, each until mastered
  const mk = (ans) => ({ settings: settingsFromAnswers({ days: ['1', '2', '3', '4', '5'], hours: '5', devices: ['phone'], learnLangs: [], ...ans }), startDate: '2027-01-04', days: [], adaptLog: [], flags: [], mastery: {}, adapt: newAdaptState() });
  for (const rec of [mk({ grade: '7', ageRange: '12', country: 'JM', homeLangs: ['en'], uiLang: 'en' }), mk({ grade: '7', ageRange: '12', country: 'CO', homeLangs: ['es'], uiLang: 'es' })]) {
    let date = new Date('2027-01-11T12:00:00Z');
    for (const sid of teach.filter((s) => written.includes(s))) for (let k = 0; k < 3; k++) {
      const day = date.toISOString().slice(0, 10), b = buildPlan(rec, cur, day, { k12: K, lessons }).blocks.find((x) => x.subject === 'math');
      assert.equal(b.k12.grade, 7); assert.equal(b.k12.skill, sid, `taught in order, day ${k + 1} of the lesson`); assert.ok(b.curated); assert.deepEqual(b.skills8, [sid]);
      addEvidence(rec, G.evidenceKey('math', sid), day, 90, 'check', ['a', 'b', 'c', 'd', 'e'].map((x) => x + k));
      date = new Date(date.getTime() + 86400000); if (date.getUTCDay() === 6) date = new Date(date.getTime() + 2 * 86400000);
    }
  }
});

test('52. grade-9 math (build plan item 12, after grade 8 had no gaps, Dec 21 2026): lessons are written in the K–12 teaching order in English, French, Kreyòl and Spanish, metric and international, each with 2–3 named review items from earlier math skills, 18+ new items, mostly typed recall with an independent calculation on every typed key, a Go-deeper advanced part (mostly typed) and a world connection every day, and a 9th grader is taught them in order until mastered', async () => {
  const G = await import('../js/engine/grades.js');
  const K = J('../content/k12/skills.json'), lessons = J('../content/lessons/index.json');
  const teach = G.gradeSkills(K, 'math', 9).map((s) => s.id);
  // earlier skills: the K–12 map up to grade 8, then the 8th-grade course skills of skillmap.json that are not in the map (e.g. the part-B M8.A8–A11, M8.G5–G7, M8.S3), then grade 9
  const SM8 = J('../content/skillmap.json').grade8.math.map((s) => s.id);
  const upTo8 = [0, 1, 2, 3, 4, 5, 6, 7, 8].flatMap((g) => G.gradeSkills(K, 'math', g).map((s) => s.id));
  const before = [...upTo8, ...SM8.filter((id) => !upTo8.includes(id)), ...teach];
  const written = Object.keys(lessons.skills).filter((id) => K.skills[id]?.grade === 9 && K.skills[id]?.subject === 'math');
  const OLDER = [];
  // add each new lesson here as it is written
  for (const id of [...OLDER, 'M9.A1', 'M9.A2', 'M9.A3', 'M9.A4', 'M9.A5', 'M9.A6', 'M9.A7', 'M9.A8', 'M9.S1', 'M9.P1']) assert.ok(written.includes(id), `${id} is written`);
  for (const id of teach) assert.ok(written.includes(id), `every grade-9 math skill has its lesson (${id})`);
  const fresh = teach.filter((s) => !OLDER.includes(s));
  assert.deepEqual(fresh.filter((s) => written.includes(s)), fresh.slice(0, written.length - OLDER.length), 'new grade-9 math lessons written in the teaching order, with no gap');
  for (const s of teach) assert.ok(K.skills[s].name.es, `${s} has a Spanish name`);
  for (const id of written) {
    const les = J(`../content/lessons/${id}.json`);
    assert.equal(les.skill, id); assert.equal(les.subject, 'math');
    for (const f of ['title', 'explain', 'goals', 'task']) for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(les[f][l]?.length, `${id} ${f} in ${l}`);
    assert.ok(les.examples.length >= 2, `${id}: 2+ worked examples`); assert.ok(les.stretch.length >= 3, `${id}: 3+ stretch tasks`);
    assert.ok(les.advanced?.practice?.length >= 8 && les.advanced.project?.es, `${id}: advanced part`);
    assert.equal(les.days.length, 5); assert.ok(les.days.every((d) => d.world?.en && d.world?.es), `${id}: every day has a world connection`);
    for (const p of [...les.practice, ...les.advanced.practice]) {
      for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(p.q[l]?.trim() && p.why[l]?.trim(), `${id}: every item in ${l}`);
      if (p.type === 'num') assert.equal(canonNum(p.calc), canonNum(p.a), `${id}: typed key checked by its own calculation (${p.q.en})`);
    }
    if (OLDER.includes(id)) continue;
    const rev = les.practice.filter((p) => /^Review \(M[K0-9]\.[A-Z]+\d* — [^)]+\): /.test(p.q.en));
    assert.ok(rev.length >= 2 && rev.length <= 3, `${id}: 2–3 review items from earlier skills`);
    for (const p of rev) {
      const src = p.q.en.match(/^Review \((M[K0-9]\.[A-Z]+\d*)/)[1];
      assert.ok(before.indexOf(src) >= 0 && before.indexOf(src) < before.indexOf(id), `${id}: review item from an earlier skill (${src})`);
      assert.match(p.q.fr, /^Révision \(/); assert.match(p.q.ht, /^Revizyon \(/); assert.match(p.q.es, /^Repaso \(/);
    }
    assert.ok(les.practice.length - rev.length >= 18, `${id}: 18+ new practice items`);
    assert.ok(les.practice.filter((p) => p.type === 'num').length * 2 > les.practice.length, `${id}: practice mostly typed recall`);
    assert.ok(les.advanced.practice.filter((p) => p.type === 'num').length >= les.advanced.practice.length * 0.7, `${id}: advanced practice mostly typed`);
    assert.ok(new Set(les.practice.filter((p) => p.type === 'mc').map((p) => p.a)).size > 1, `${id}: the right option is not always in the same place`);
    assert.doesNotMatch(JSON.stringify(les), /https?:|www\./i);
    assert.ok(!/\d\s?(?:feet|foot|inch|inches)\b|°F/.test(JSON.stringify(les)), `${id}: metric`);
    assert.ok(!/Georgia|draw|print|dessine|imprime|desine|enprime|dibuj|imprim/i.test(JSON.stringify(les)), `${id}: international content; no answer needs drawing or printing`);
  }
  // a 9th grader (English speaker, and a Spanish speaker) gets the written grade-9 math lessons in teaching order, each until mastered
  const mk = (ans) => ({ settings: settingsFromAnswers({ days: ['1', '2', '3', '4', '5'], hours: '5', devices: ['phone'], learnLangs: [], ...ans }), startDate: '2027-01-04', days: [], adaptLog: [], flags: [], mastery: {}, adapt: newAdaptState() });
  for (const rec of [mk({ grade: '9', ageRange: '14', country: 'JM', homeLangs: ['en'], uiLang: 'en' }), mk({ grade: '9', ageRange: '14', country: 'CO', homeLangs: ['es'], uiLang: 'es' })]) {
    let date = new Date('2027-01-11T12:00:00Z');
    for (const sid of teach.filter((s) => written.includes(s))) for (let k = 0; k < 3; k++) {
      const day = date.toISOString().slice(0, 10), b = buildPlan(rec, cur, day, { k12: K, lessons }).blocks.find((x) => x.subject === 'math');
      assert.equal(b.k12.grade, 9); assert.equal(b.k12.skill, sid, `taught in order, day ${k + 1} of the lesson`); assert.ok(b.curated); assert.deepEqual(b.skills8, [sid]);
      addEvidence(rec, G.evidenceKey('math', sid), day, 90, 'check', ['a', 'b', 'c', 'd', 'e'].map((x) => x + k));
      date = new Date(date.getTime() + 86400000); if (date.getUTCDay() === 6) date = new Date(date.getTime() + 2 * 86400000);
    }
  }
});

test('53. grade-9 English language arts (build plan item 12, Dec 22 2026, with the challenge rules of Dec 20): lessons on English texts, instructions in English, French, Kreyòl and Spanish, the English texts never translated, written in the K–12 teaching order, each with 2–3 named review items from earlier English skills, 18+ new items, 12+ typed recall items with an independent calculation on every typed key, 2+ written answers scored by Claude and at least half typed or written, a Go-deeper advanced part (mostly typed) and a world connection every day, and taught to a 9th grader in order until mastered', async () => {
  const G = await import('../js/engine/grades.js');
  const K = J('../content/k12/skills.json'), lessons = J('../content/lessons/index.json');
  const teach = G.gradeSkills(K, 'english', 9).map((s) => s.id);
  // earlier skills: the K–12 map up to grade 8, then the 8th-grade course lessons of skillmap.json not in the map (E8.EXP, E8.NAR, E8.POE, E8.DRA, E8.PROC), then grade 9
  const upTo8 = [0, 1, 2, 3, 4, 5, 6, 7, 8].flatMap((g) => G.gradeSkills(K, 'english', g).map((s) => s.id));
  const SM8 = J('../content/skillmap.json').grade8.english.map((s) => s.id);
  const before = [...upTo8, ...SM8.filter((id) => !upTo8.includes(id)), ...teach];
  const written = Object.keys(lessons.skills).filter((id) => K.skills[id]?.grade === 9 && K.skills[id]?.subject === 'english');
  // all 7 are written since PR #356 (E9.VOC last)
  for (const id of ['E9.LIT', 'E9.RHET', 'E9.ARG', 'E9.RES', 'E9.LANG', 'E9.SPK', 'E9.VOC']) assert.ok(written.includes(id), `${id} is written`);
  for (const s of teach) assert.ok(written.includes(s), `every grade-9 English skill has its lesson (${s})`);
  assert.deepEqual(teach.filter((s) => written.includes(s)), teach.slice(0, written.length), 'written in the teaching order, with no gap');
  for (const s of teach) assert.ok(K.skills[s].name.es, `${s} has a Spanish name`);
  assert.ok(!/\(MLA\)$/.test(K.skills['E9.RES'].name.en), 'E9.RES is not tied to one country\'s citation style');
  for (const id of written) {
    const les = J(`../content/lessons/${id}.json`);
    assert.equal(les.skill, id); assert.equal(les.subject, 'english'); assert.equal(les.lang, undefined, `${id}: an English-text lesson has no "lang"`);
    for (const f of ['title', 'explain', 'goals', 'task']) for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(les[f][l]?.length, `${id} ${f} in ${l}`);
    assert.ok(les.examples.length >= 2, `${id}: 2+ worked examples`); assert.ok(les.stretch.length >= 3, `${id}: 3+ stretch tasks`);
    const rev = les.practice.filter((p) => /^Review \(E[K0-9]\.[A-Z]+\d* — [^)]+\): /.test(p.q.en));
    assert.ok(rev.length >= 2 && rev.length <= 3, `${id}: 2–3 review items from earlier skills`);
    for (const p of rev) {
      const src = p.q.en.match(/^Review \((E[K0-9]\.[A-Z]+\d*)/)[1];
      assert.ok(before.indexOf(src) >= 0 && before.indexOf(src) < before.indexOf(id), `${id}: review item from an earlier skill (${src})`);
      assert.match(p.q.fr, /^Révision \(/); assert.match(p.q.ht, /^Revizyon \(/); assert.match(p.q.es, /^Repaso \(/);
    }
    assert.ok(les.practice.length - rev.length >= 18, `${id}: 18+ new practice items`);
    const quotes = (s) => (s.match(/“[^”]*”/g) || []).join('|');
    for (const [k, p] of [...les.practice, ...les.advanced.practice].entries()) {
      for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(p.q[l]?.trim() && p.why[l]?.trim(), `${id}: every item in ${l}`);
      for (const l of ['fr', 'ht', 'es']) assert.equal(quotes(p.q[l]), quotes(p.q.en), `${id} item ${k + 1}: English text kept in ${l}`);
      if (p.type === 'num') assert.equal(canonNum(p.calc), canonNum(p.a), `${id}: typed key checked by its own calculation (${p.q.en.slice(0, 60)})`);
      if (p.type === 'write') assert.ok(Object.keys(p.rubric || {}).length >= 2 && p.minWords > 0, `${id}: written answer has a rubric and a length`);
    }
    const n = (t) => les.practice.filter((p) => p.type === t).length;
    assert.ok(n('num') >= 12, `${id}: typed recall items, not only multiple choice`);
    assert.ok(n('write') >= 2, `${id}: 2+ written answers scored by Claude`);
    assert.ok((n('num') + n('write')) * 2 >= les.practice.length, `${id}: at least half typed or written`);
    assert.ok(new Set(les.practice.filter((p) => p.type === 'mc').map((p) => p.a)).size > 1, `${id}: the right option is not always in the same place`);
    assert.ok(les.advanced?.practice?.length >= 8 && les.advanced.project?.es, `${id}: advanced part`);
    assert.ok(les.advanced.practice.filter((p) => p.type === 'num').length >= les.advanced.practice.length * 0.7, `${id}: advanced practice mostly typed`);
    assert.equal(les.days.length, 5); assert.ok(les.days.every((d) => d.world?.en && d.world?.es), `${id}: every day has a world connection`);
    assert.doesNotMatch(JSON.stringify(les), /https?:|www\./i);
    assert.ok(!/\d\s?(?:feet|foot|inch|inches)\b|°F/.test(JSON.stringify(les)), `${id}: metric`);
    assert.ok(!/Georgia|draw|print|dessine|imprime|desine|enprime|dibuj|imprim/i.test(JSON.stringify(les)), `${id}: international content; no answer needs drawing or printing`);
    assert.ok(!/Kite Maker|Nadège|Storm Shutters|Woodly|Kerala/.test(JSON.stringify(les)), `${id}: does not reuse the placement-test texts`);
  }
  // an English-speaking 9th grader, and a Spanish-speaking 9th grader whose English placement found grade 9, get them in order, each until mastered
  const mk = (ans, more = {}) => ({ settings: settingsFromAnswers({ days: ['1', '2', '3', '4', '5'], hours: '5', devices: ['phone'], learnLangs: [], ...ans }), startDate: '2027-01-04', days: [], adaptLog: [], flags: [], mastery: {}, adapt: newAdaptState(), ...more });
  const recs = [mk({ grade: '9', ageRange: '14', country: 'JM', homeLangs: ['en'], uiLang: 'en' }), mk({ grade: '9', ageRange: '14', country: 'DO', homeLangs: ['es'], uiLang: 'es' }, { placement: { reading: { done: 'x', solid: 2, startGrade: 9 } } })];
  for (const rec of recs) {
    let date = new Date('2027-01-11T12:00:00Z');
    for (const sid of teach.filter((s) => written.includes(s))) for (let k = 0; k < 3; k++) {
      const day = date.toISOString().slice(0, 10), b = buildPlan(rec, cur, day, { k12: K, lessons }).blocks.find((x) => x.subject === 'english');
      assert.equal(b.k12.grade, 9); assert.equal(b.k12.skill, sid, `taught in order, day ${k + 1} of the lesson`); assert.ok(b.curated); assert.deepEqual(b.skills8, [sid]);
      addEvidence(rec, G.evidenceKey('english', sid), day, 90, 'check', ['a', 'b', 'c', 'd', 'e'].map((x) => x + k));
      date = new Date(date.getTime() + 86400000); if (date.getUTCDay() === 6) date = new Date(date.getTime() + 2 * 86400000);
    }
  }
});

test('48. grade-7 English language arts (build plan item 12): lessons on English texts, instructions in English, French, Kreyòl and Spanish, the English texts never translated, written in the K–12 teaching order, each with 2–3 named review items from earlier English skills, 18+ new items, 12+ typed recall items with an independent calculation on every typed key, a Go-deeper advanced part (mostly typed) and a world connection every day, and taught to a 7th grader in order until mastered', async () => {
  const G = await import('../js/engine/grades.js');
  const K = J('../content/k12/skills.json'), lessons = J('../content/lessons/index.json');
  const teach = G.gradeSkills(K, 'english', 7).map((s) => s.id);
  const before = [0, 1, 2, 3, 4, 5, 6, 7].flatMap((g) => G.gradeSkills(K, 'english', g).map((s) => s.id));
  const written = Object.keys(lessons.skills).filter((id) => K.skills[id]?.grade === 7 && K.skills[id]?.subject === 'english');
  // add each new lesson here as it is written
  for (const id of ['E7.RL1', 'E7.RL2', 'E7.RL3', 'E7.RL4', 'E7.RL5', 'E7.RL6', 'E7.RI1', 'E7.RI2', 'E7.RI3', 'E7.RI4', 'E7.RI5', 'E7.RI6', 'E7.V1', 'E7.V2', 'E7.V3', 'E7.V4', 'E7.G1', 'E7.G2', 'E7.G3', 'E7.G4', 'E7.G5', 'E7.W1']) assert.ok(written.includes(id), `${id} is written`);
  for (const s of teach) assert.ok(written.includes(s), `every grade-7 English skill has its lesson (${s})`);
  assert.deepEqual(teach.filter((s) => written.includes(s)), teach.slice(0, written.length), 'written in the teaching order, with no gap');
  for (const s of teach) assert.ok(K.skills[s].name.es, `${s} has a Spanish name`);
  for (const id of written) {
    const les = J(`../content/lessons/${id}.json`);
    assert.equal(les.skill, id); assert.equal(les.subject, 'english'); assert.equal(les.lang, undefined, `${id}: an English-text lesson has no "lang"`);
    for (const f of ['title', 'explain', 'goals', 'task']) for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(les[f][l]?.length, `${id} ${f} in ${l}`);
    assert.ok(les.examples.length >= 2, `${id}: 2+ worked examples`); assert.ok(les.stretch.length >= 3, `${id}: 3+ stretch tasks`);
    const rev = les.practice.filter((p) => /^Review \(E[K0-9]\.[A-Z]+\d — [^)]+\): /.test(p.q.en));
    assert.ok(rev.length >= 2 && rev.length <= 3, `${id}: 2–3 review items from earlier skills`);
    for (const p of rev) {
      const src = p.q.en.match(/^Review \((E[K0-9]\.[A-Z]+\d)/)[1];
      assert.ok(before.indexOf(src) >= 0 && before.indexOf(src) < before.indexOf(id), `${id}: review item from an earlier skill (${src})`);
      assert.match(p.q.fr, /^Révision \(/); assert.match(p.q.ht, /^Revizyon \(/); assert.match(p.q.es, /^Repaso \(/);
    }
    assert.ok(les.practice.length - rev.length >= 18, `${id}: 18+ new practice items`);
    const quotes = (s) => (s.match(/“[^”]*”/g) || []).join('|');
    for (const [k, p] of [...les.practice, ...les.advanced.practice].entries()) {
      for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(p.q[l]?.trim() && p.why[l]?.trim(), `${id}: every item in ${l}`);
      for (const l of ['fr', 'ht', 'es']) assert.equal(quotes(p.q[l]), quotes(p.q.en), `${id} item ${k + 1}: English text kept in ${l}`);
      if (p.type === 'num') assert.equal(canonNum(p.calc), canonNum(p.a), `${id}: typed key checked by its own calculation`);
    }
    assert.ok(les.practice.filter((p) => p.type === 'num').length >= 12, `${id}: typed recall items, not only multiple choice`);
    assert.ok(new Set(les.practice.filter((p) => p.type === 'mc').map((p) => p.a)).size > 1, `${id}: the right option is not always in the same place`);
    assert.ok(les.advanced?.practice?.length >= 8 && les.advanced.project?.es, `${id}: advanced part`);
    assert.ok(les.advanced.practice.filter((p) => p.type === 'num').length >= les.advanced.practice.length * 0.7, `${id}: advanced practice mostly typed`);
    assert.equal(les.days.length, 5); assert.ok(les.days.every((d) => d.world?.en && d.world?.es), `${id}: every day has a world connection`);
    assert.doesNotMatch(JSON.stringify(les), /https?:|www\./i);
    assert.ok(!/Georgia|draw|print|dessine|imprime|desine|enprime|dibuj|imprim/i.test(JSON.stringify(les)), `${id}: international content; no answer needs drawing or printing`);
    assert.ok(!/Kite Maker|Nadège|Storm Shutters|Woodly|Kerala/.test(JSON.stringify(les)), `${id}: does not reuse the placement-test texts`);
  }
  // an English-speaking 7th grader, and a Spanish-speaking 7th grader whose English placement found grade 7, get them in order, each until mastered
  const mk = (ans, more = {}) => ({ settings: settingsFromAnswers({ days: ['1', '2', '3', '4', '5'], hours: '5', devices: ['phone'], learnLangs: [], ...ans }), startDate: '2027-01-04', days: [], adaptLog: [], flags: [], mastery: {}, adapt: newAdaptState(), ...more });
  const recs = [mk({ grade: '7', ageRange: '12', country: 'JM', homeLangs: ['en'], uiLang: 'en' }), mk({ grade: '7', ageRange: '12', country: 'DO', homeLangs: ['es'], uiLang: 'es' }, { placement: { reading: { done: 'x', solid: 2, startGrade: 7 } } })];
  for (const rec of recs) {
    let date = new Date('2027-01-11T12:00:00Z');
    for (const sid of teach.filter((s) => written.includes(s))) for (let k = 0; k < 3; k++) {
      const day = date.toISOString().slice(0, 10), b = buildPlan(rec, cur, day, { k12: K, lessons }).blocks.find((x) => x.subject === 'english');
      assert.equal(b.k12.grade, 7); assert.equal(b.k12.skill, sid, `taught in order, day ${k + 1} of the lesson`); assert.ok(b.curated); assert.deepEqual(b.skills8, [sid]);
      addEvidence(rec, G.evidenceKey('english', sid), day, 90, 'check', ['a', 'b', 'c', 'd', 'e'].map((x) => x + k));
      date = new Date(date.getTime() + 86400000); if (date.getUTCDay() === 6) date = new Date(date.getTime() + 2 * 86400000);
    }
  }
});

test('49. grade-7 science (build plan item 12): lessons in English, French, Kreyòl and Spanish, written in the K–12 teaching order, metric and international, each with 2–3 named review items from earlier science skills, 18+ new items, 12+ typed recall items with an independent calculation on every typed key, a Go-deeper advanced part (70%+ typed) and a world connection every day, and taught to a 7th grader in order until mastered', async () => {
  const G = await import('../js/engine/grades.js');
  const K = J('../content/k12/skills.json'), lessons = J('../content/lessons/index.json');
  const teach = G.gradeSkills(K, 'science', 7).map((s) => s.id);
  const before = [0, 1, 2, 3, 4, 5, 6, 7].flatMap((g) => G.gradeSkills(K, 'science', g).map((s) => s.id));
  const written = Object.keys(lessons.skills).filter((id) => K.skills[id]?.grade === 7 && K.skills[id]?.subject === 'science');
  for (const id of ['S7.C1', 'S7.C2', 'S7.GN', 'S7.EC1', 'S7.EC2', 'S7.EV', 'S7.BS', 'S7.PF', 'S7.PE', 'S7.M1', 'S7.M2', 'S7.M3', 'S7.ES', 'S7.SP1', 'S7.SP2']) assert.ok(written.includes(id), `${id} is written`);
  assert.deepEqual(teach.filter((s) => !written.includes(s)), [], 'every grade-7 science skill has its lesson');
  for (const id of teach) assert.ok(K.skills[id].name.es, `${id} has its Spanish name`);
  assert.deepEqual(teach.filter((s) => written.includes(s)), teach.slice(0, written.length), 'written in the teaching order, with no gap');
  for (const id of written) {
    const les = J(`../content/lessons/${id}.json`);
    assert.equal(les.skill, id); assert.equal(les.subject, 'science');
    for (const f of ['title', 'explain', 'goals', 'task']) for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(les[f][l]?.length, `${id} ${f} in ${l}`);
    const rev = les.practice.filter((p) => /^Review \(S[K0-9]\.[A-Z]+\d* — [^)]+\): /.test(p.q.en));
    assert.ok(rev.length >= 2 && rev.length <= 3, `${id}: 2–3 review items from earlier skills`);
    for (const p of rev) {
      const src = p.q.en.match(/^Review \((S[K0-9]\.[A-Z]+\d*)/)[1];
      assert.ok(before.indexOf(src) >= 0 && before.indexOf(src) < before.indexOf(id), `${id}: review item from an earlier skill (${src})`);
      assert.match(p.q.fr, /^Révision \(/); assert.match(p.q.ht, /^Revizyon \(/); assert.match(p.q.es, /^Repaso \(/);
    }
    assert.ok(les.practice.length - rev.length >= 18, `${id}: 18+ new practice items`);
    for (const p of [...les.practice, ...les.advanced.practice]) {
      for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(p.q[l]?.trim() && p.why[l]?.trim(), `${id}: every item in ${l}`);
      if (p.type === 'num') assert.equal(canonNum(p.calc), canonNum(p.a), `${id}: typed key checked by its own calculation (${p.q.en})`);
    }
    assert.ok(les.practice.filter((p) => p.type === 'num').length >= 12, `${id}: typed recall items, not only multiple choice`);
    assert.ok(les.advanced.practice.filter((p) => p.type === 'num').length >= les.advanced.practice.length * 0.7, `${id}: advanced practice mostly typed`);
    assert.ok(new Set(les.practice.filter((p) => p.type === 'mc').map((p) => p.a)).size > 1, `${id}: the right option is not always in the same place`);
    assert.ok(les.advanced?.practice?.length >= 8 && les.advanced.project?.es, `${id}: advanced part`);
    assert.equal(les.days.length, 5); assert.ok(les.days.every((d) => d.world?.en && d.world?.es), `${id}: every day has a world connection`);
    assert.doesNotMatch(JSON.stringify(les), /https?:|www\./i); assert.match(les.task.en, /sheet/, `${id}: the activity's results go in the built-in sheet`);
    assert.ok(!/Georgia|draw|print|dessine|imprime|desine|enprime|dibuj|imprim|\d ?(?:feet|foot|inch|inches|°F)\b/i.test(JSON.stringify(les)), `${id}: international and metric; no answer needs drawing or printing`);
  }
  // a 7th grader (English speaker, and a Spanish speaker) gets the written grade-7 science lessons in order, each until mastered
  const mk = (ans) => ({ settings: settingsFromAnswers({ days: ['1', '2', '3', '4', '5'], hours: '5', devices: ['phone'], learnLangs: [], ...ans }), startDate: '2027-01-04', days: [], adaptLog: [], flags: [], mastery: {}, adapt: newAdaptState() });
  for (const rec of [mk({ grade: '7', ageRange: '12', country: 'JM', homeLangs: ['en'], uiLang: 'en' }), mk({ grade: '7', ageRange: '12', country: 'DO', homeLangs: ['es'], uiLang: 'es' })]) {
    let date = new Date('2027-01-11T12:00:00Z');
    for (const sid of teach.filter((s) => written.includes(s))) for (let k = 0; k < 3; k++) {
      const day = date.toISOString().slice(0, 10), b = buildPlan(rec, cur, day, { k12: K, lessons }).blocks.find((x) => x.subject === 'science');
      assert.equal(b.k12.grade, 7); assert.equal(b.k12.skill, sid, `taught in order, day ${k + 1} of the lesson`); assert.ok(b.curated); assert.deepEqual(b.skills8, [sid]);
      addEvidence(rec, G.evidenceKey('science', sid), day, 90, 'check', ['a', 'b', 'c', 'd', 'e'].map((x) => x + k));
      date = new Date(date.getTime() + 86400000); if (date.getUTCDay() === 6) date = new Date(date.getTime() + 2 * 86400000);
    }
  }
});

test('50. grade-7 world studies (build plan priority 1, challenge rules of Dec 20 2026): lessons in English, French, Kreyòl and Spanish, written in the K–12 teaching order, international, each with 2–3 named review items from earlier world skills, 18+ new items, at least half typed or written (num or write) and 2+ written answers scored by Claude, an independent calculation on every typed key, a Go-deeper advanced part (mostly typed) and a world connection every day, and taught to a 7th grader in order until mastered', async () => {
  const G = await import('../js/engine/grades.js');
  const K = J('../content/k12/skills.json'), lessons = J('../content/lessons/index.json');
  const teach = G.gradeSkills(K, 'world', 7).map((s) => s.id);
  const before = [0, 1, 2, 3, 4, 5, 6, 7].flatMap((g) => G.gradeSkills(K, 'world', g).map((s) => s.id));
  const written = Object.keys(lessons.skills).filter((id) => K.skills[id]?.grade === 7 && K.skills[id]?.subject === 'world');
  for (const id of ['W7.G1', 'W7.G2', 'W7.G3', 'W7.H1', 'W7.H2', 'W7.H3', 'W7.H4', 'W7.H5', 'W7.H6', 'W7.H7', 'W7.C1', 'W7.C2', 'W7.HS']) assert.ok(written.includes(id), `${id} is written`);
  assert.deepEqual(teach.filter((s) => !written.includes(s)), [], 'every grade-7 world skill has its lesson');
  for (const id of teach) assert.ok(K.skills[id].name.es, `${id} has its Spanish name`);
  assert.deepEqual(teach.filter((s) => written.includes(s)), teach.slice(0, written.length), 'written in the teaching order, with no gap');
  for (const id of written) {
    const les = J(`../content/lessons/${id}.json`);
    assert.equal(les.skill, id); assert.equal(les.subject, 'world');
    for (const f of ['title', 'explain', 'goals', 'task']) for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(les[f][l]?.length, `${id} ${f} in ${l}`);
    const rev = les.practice.filter((p) => /^Review \(W[K0-9]\.[A-Z0-9]+ — [^)]+\): /.test(p.q.en));
    assert.ok(rev.length >= 2 && rev.length <= 3, `${id}: 2–3 review items from earlier skills`);
    for (const p of rev) {
      const src = p.q.en.match(/^Review \((W[K0-9]\.[A-Z0-9]+)/)[1];
      assert.ok(before.indexOf(src) >= 0 && before.indexOf(src) < before.indexOf(id), `${id}: review item from an earlier skill (${src})`);
      assert.match(p.q.fr, /^Révision \(/); assert.match(p.q.ht, /^Revizyon \(/); assert.match(p.q.es, /^Repaso \(/);
    }
    assert.ok(les.practice.length - rev.length >= 18, `${id}: 18+ new practice items`);
    for (const p of [...les.practice, ...les.advanced.practice]) {
      for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(p.q[l]?.trim() && p.why[l]?.trim(), `${id}: every item in ${l}`);
      if (p.type === 'num') assert.equal(canonNum(p.calc), canonNum(p.a), `${id}: typed key checked by its own calculation (${p.q.en})`);
      if (p.type === 'write') assert.ok(Object.keys(p.rubric || {}).length >= 2 && p.minWords > 0, `${id}: a written answer has a rubric and a minimum length`);
    }
    assert.ok(les.practice.filter((p) => p.type === 'num' || p.type === 'write').length * 2 >= les.practice.length, `${id}: at least half of the practice is typed or written`);
    assert.ok(les.practice.filter((p) => p.type === 'write').length >= 2, `${id}: 2+ written answers`);
    assert.ok(les.practice.filter((p) => p.type === 'num').length >= 7, `${id}: typed recall items`);
    assert.ok(new Set(les.practice.filter((p) => p.type === 'mc').map((p) => p.a)).size > 1, `${id}: the right option is not always in the same place`);
    assert.ok(les.advanced?.practice?.length >= 8 && les.advanced.project?.es, `${id}: advanced part`);
    assert.ok(les.advanced.practice.filter((p) => p.type === 'num').length * 2 > les.advanced.practice.length, `${id}: advanced practice mostly typed`);
    assert.equal(les.days.length, 5); assert.ok(les.days.every((d) => d.world?.en && d.world?.es), `${id}: every day has a world connection`);
    assert.doesNotMatch(JSON.stringify(les), /https?:|www\./i);
    assert.ok(!/Georgia|Cherokee|Muscogee|draw|print|dessine|imprime|desine|enprime|dibuj|imprim|\d ?(?:feet|foot|inch|inches|°F)\b/i.test(JSON.stringify(les)), `${id}: international and metric; no answer needs drawing or printing`);
  }
  // a 7th grader (English speaker, and a Spanish speaker) gets the written grade-7 world lessons in order, each until mastered
  const mk = (ans) => ({ settings: settingsFromAnswers({ days: ['1', '2', '3', '4', '5'], hours: '5', devices: ['phone'], learnLangs: [], ...ans }), startDate: '2027-01-04', days: [], adaptLog: [], flags: [], mastery: {}, adapt: newAdaptState() });
  for (const rec of [mk({ grade: '7', ageRange: '12', country: 'BS', homeLangs: ['en'], uiLang: 'en' }), mk({ grade: '7', ageRange: '12', country: 'DO', homeLangs: ['es'], uiLang: 'es' })]) {
    let date = new Date('2027-01-11T12:00:00Z');
    for (const sid of teach.filter((s) => written.includes(s))) for (let k = 0; k < 3; k++) {
      const day = date.toISOString().slice(0, 10), b = buildPlan(rec, cur, day, { k12: K, lessons }).blocks.find((x) => x.subject === 'world');
      assert.equal(b.k12.grade, 7); assert.equal(b.k12.skill, sid, `taught in order, day ${k + 1} of the lesson`); assert.ok(b.curated); assert.deepEqual(b.skills8, [sid]);
      addEvidence(rec, G.evidenceKey('world', sid), day, 90, 'check', ['a', 'b', 'c', 'd', 'e'].map((x) => x + k));
      date = new Date(date.getTime() + 86400000); if (date.getUTCDay() === 6) date = new Date(date.getTime() + 2 * 86400000);
    }
  }
});

test('54. grade-9 science (build plan item 12, Dec 22 2026, with the challenge rules of Dec 20): lessons in English, French, Kreyòl and Spanish, written in the K–12 teaching order, metric and international, each with 2–3 named review items from earlier science skills, 18+ new items, 12+ typed recall items with an independent calculation on every typed key, 2+ written answers scored by Claude, 3+ data-reasoning items on invented data, a Go-deeper advanced part (70%+ typed) and a world connection every day, and taught to a 9th grader in order until mastered', async () => {
  const G = await import('../js/engine/grades.js');
  const K = J('../content/k12/skills.json'), lessons = J('../content/lessons/index.json');
  const teach = G.gradeSkills(K, 'science', 9).map((s) => s.id);
  // earlier skills: the K–12 map up to grade 8, then the 8th-grade course lessons of skillmap.json not in the map (S8.SPA, S8.GEO, S8.LAB), then grade 9
  const upTo8 = [0, 1, 2, 3, 4, 5, 6, 7, 8].flatMap((g) => G.gradeSkills(K, 'science', g).map((s) => s.id));
  const SM8 = J('../content/skillmap.json').grade8.science.map((s) => s.id);
  const before = [...upTo8, ...SM8.filter((id) => !upTo8.includes(id)), ...teach];
  const written = Object.keys(lessons.skills).filter((id) => K.skills[id]?.grade === 9 && K.skills[id]?.subject === 'science');
  // all 7 grade-9 science lessons are written (PR after #358): every grade-9 science skill has its lesson
  for (const id of ['S9.BIO1', 'S9.BIO2', 'S9.BIO3', 'S9.BIO4', 'S9.BIO5', 'S9.BIO6', 'S9.INQ']) assert.ok(written.includes(id), `${id} is written`);
  assert.deepEqual(teach.filter((s) => !written.includes(s)), [], 'every grade-9 science skill has its lesson');
  for (const id of teach) assert.ok(K.skills[id].name.es, `${id} has its Spanish name`);
  assert.deepEqual(teach.filter((s) => written.includes(s)), teach.slice(0, written.length), 'written in the teaching order, with no gap');
  for (const id of written) {
    const les = J(`../content/lessons/${id}.json`);
    assert.equal(les.skill, id); assert.equal(les.subject, 'science');
    for (const f of ['title', 'explain', 'goals', 'task']) for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(les[f][l]?.length, `${id} ${f} in ${l}`);
    const rev = les.practice.filter((p) => /^Review \(S[K0-9]\.[A-Z]+\d* — [^)]+\): /.test(p.q.en));
    assert.ok(rev.length >= 2 && rev.length <= 3, `${id}: 2–3 review items from earlier skills`);
    for (const p of rev) {
      const src = p.q.en.match(/^Review \((S[K0-9]\.[A-Z]+\d*)/)[1];
      assert.ok(before.indexOf(src) >= 0 && before.indexOf(src) < before.indexOf(id), `${id}: review item from an earlier skill (${src})`);
      assert.match(p.q.fr, /^Révision \(/); assert.match(p.q.ht, /^Revizyon \(/); assert.match(p.q.es, /^Repaso \(/);
    }
    assert.ok(les.practice.length - rev.length >= 18, `${id}: 18+ new practice items`);
    for (const p of [...les.practice, ...les.advanced.practice]) {
      for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(p.q[l]?.trim() && p.why[l]?.trim(), `${id}: every item in ${l}`);
      if (p.type === 'num') assert.equal(canonNum(p.calc), canonNum(p.a), `${id}: typed key checked by its own calculation (${p.q.en})`);
    }
    assert.ok(les.practice.filter((p) => p.type === 'num').length >= 18, `${id}: mostly typed recall items`);
    const wr = les.practice.filter((p) => p.type === 'write');
    assert.ok(wr.length >= 2 && wr.every((p) => Object.keys(p.rubric || {}).length >= 2 && p.minWords > 0), `${id}: 2+ written answers scored by Claude, each with a rubric and a length`);
    assert.ok(les.practice.filter((p) => /invented/i.test(p.q.en) && /\d/.test(p.q.en)).length >= 3, `${id}: 3+ data-reasoning items on invented data`);
    assert.ok(les.advanced.practice.filter((p) => p.type === 'num').length >= les.advanced.practice.length * 0.7, `${id}: advanced practice mostly typed`);
    assert.ok(new Set(les.practice.filter((p) => p.type === 'mc').map((p) => p.a)).size > 1, `${id}: the right option is not always in the same place`);
    assert.ok(les.advanced?.practice?.length >= 8 && les.advanced.project?.es, `${id}: advanced part`);
    assert.equal(les.days.length, 5); assert.ok(les.days.every((d) => d.world?.en && d.world?.es), `${id}: every day has a world connection`);
    assert.doesNotMatch(JSON.stringify(les), /https?:|www\./i); assert.match(les.task.en, /sheet/, `${id}: the activity's results go in the built-in sheet`);
    assert.ok(!/Georgia|draw|print|dessine|imprime|desine|enprime|dibuj|imprim|\d ?(?:feet|foot|inch|inches|°F)\b/i.test(JSON.stringify(les)), `${id}: international and metric; no answer needs drawing or printing`);
  }
  // a 9th grader (English speaker, and a Spanish speaker) gets the written grade-9 science lessons in order, each until mastered
  const mk = (ans) => ({ settings: settingsFromAnswers({ days: ['1', '2', '3', '4', '5'], hours: '5', devices: ['phone'], learnLangs: [], ...ans }), startDate: '2027-01-04', days: [], adaptLog: [], flags: [], mastery: {}, adapt: newAdaptState() });
  for (const rec of [mk({ grade: '9', ageRange: '14', country: 'JM', homeLangs: ['en'], uiLang: 'en' }), mk({ grade: '9', ageRange: '14', country: 'DO', homeLangs: ['es'], uiLang: 'es' })]) {
    let date = new Date('2027-01-11T12:00:00Z');
    for (const sid of teach.filter((s) => written.includes(s))) for (let k = 0; k < 3; k++) {
      const day = date.toISOString().slice(0, 10), b = buildPlan(rec, cur, day, { k12: K, lessons }).blocks.find((x) => x.subject === 'science');
      assert.equal(b.k12.grade, 9); assert.equal(b.k12.skill, sid, `taught in order, day ${k + 1} of the lesson`); assert.ok(b.curated); assert.deepEqual(b.skills8, [sid]);
      addEvidence(rec, G.evidenceKey('science', sid), day, 90, 'check', ['a', 'b', 'c', 'd', 'e'].map((x) => x + k));
      date = new Date(date.getTime() + 86400000); if (date.getUTCDay() === 6) date = new Date(date.getTime() + 2 * 86400000);
    }
  }
});

test('55. grade-9 world studies (build plan item 12, Dec 22 2026, with the challenge rules of Dec 20 and the STANDARDS rule): lessons in English, French, Kreyòl and Spanish, written in the K–12 teaching order, international (W9.CIV is no longer one country\'s government), each with 2–3 named review items from earlier world skills, 18+ new items, at least half typed or written and 2+ written answers scored by Claude, 12+ typed recall items with an independent calculation on every typed key, a Go-deeper advanced part (70%+ typed) and a world connection every day, and taught to a 9th grader in order until mastered', async () => {
  const G = await import('../js/engine/grades.js');
  const K = J('../content/k12/skills.json'), lessons = J('../content/lessons/index.json');
  const teach = G.gradeSkills(K, 'world', 9).map((s) => s.id);
  assert.ok(!/US |United States|États-Unis|Etazini|Estados Unidos/.test(JSON.stringify(K.skills['W9.CIV'].name)), 'W9.CIV has an international framing (STANDARDS rule)');
  // earlier skills: the K–12 map up to grade 8, then the 8th-grade course lessons of skillmap.json not in the map (W8.GEO, W8.USH), then grade 9
  const upTo8 = [0, 1, 2, 3, 4, 5, 6, 7, 8].flatMap((g) => G.gradeSkills(K, 'world', g).map((s) => s.id));
  const SM8 = J('../content/skillmap.json').grade8.world.map((s) => s.id);
  const before = [...upTo8, ...SM8.filter((id) => !upTo8.includes(id)), ...teach];
  const written = Object.keys(lessons.skills).filter((id) => K.skills[id]?.grade === 9 && K.skills[id]?.subject === 'world');
  for (const id of ['W9.WH1', 'W9.GEO', 'W9.CIV', 'W9.HAI']) assert.ok(written.includes(id), `${id} is written`);
  // when all 5 are written: assert.deepEqual(teach.filter((s) => !written.includes(s)), [], 'every grade-9 world skill has its lesson');
  for (const id of teach) assert.ok(K.skills[id].name.es, `${id} has its Spanish name`);
  assert.deepEqual(teach.filter((s) => written.includes(s)), teach.slice(0, written.length), 'written in the teaching order, with no gap');
  for (const id of written) {
    const les = J(`../content/lessons/${id}.json`);
    assert.equal(les.skill, id); assert.equal(les.subject, 'world');
    for (const f of ['title', 'explain', 'goals', 'task']) for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(les[f][l]?.length, `${id} ${f} in ${l}`);
    const rev = les.practice.filter((p) => /^Review \(W[K0-9]\.[A-Z0-9]+ — [^)]+\): /.test(p.q.en));
    assert.ok(rev.length >= 2 && rev.length <= 3, `${id}: 2–3 review items from earlier skills`);
    for (const p of rev) {
      const src = p.q.en.match(/^Review \((W[K0-9]\.[A-Z0-9]+)/)[1];
      assert.ok(before.indexOf(src) >= 0 && before.indexOf(src) < before.indexOf(id), `${id}: review item from an earlier skill (${src})`);
      assert.match(p.q.fr, /^Révision \(/); assert.match(p.q.ht, /^Revizyon \(/); assert.match(p.q.es, /^Repaso \(/);
    }
    assert.ok(les.practice.length - rev.length >= 18, `${id}: 18+ new practice items`);
    for (const p of [...les.practice, ...les.advanced.practice]) {
      for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(p.q[l]?.trim() && p.why[l]?.trim(), `${id}: every item in ${l}`);
      if (p.type === 'num') assert.equal(canonNum(p.calc), canonNum(p.a), `${id}: typed key checked by its own calculation (${p.q.en})`);
    }
    const wr = les.practice.filter((p) => p.type === 'write');
    assert.ok(wr.length >= 2 && wr.every((p) => Object.keys(p.rubric || {}).length >= 2 && p.minWords > 0), `${id}: 2+ written answers scored by Claude, each with a rubric and a length`);
    assert.ok(les.practice.filter((p) => p.type === 'num' || p.type === 'write').length * 2 >= les.practice.length, `${id}: at least half of the practice is typed or written`);
    assert.ok(les.practice.filter((p) => p.type === 'num').length >= 12, `${id}: 12+ typed recall items`);
    assert.ok(new Set(les.practice.filter((p) => p.type === 'mc').map((p) => p.a)).size > 1, `${id}: the right option is not always in the same place`);
    assert.ok(les.advanced?.practice?.length >= 8 && les.advanced.project?.es, `${id}: advanced part`);
    assert.ok(les.advanced.practice.filter((p) => p.type === 'num').length >= les.advanced.practice.length * 0.7, `${id}: advanced practice mostly typed`);
    assert.equal(les.days.length, 5); assert.ok(les.days.every((d) => d.world?.en && d.world?.es), `${id}: every day has a world connection`);
    assert.doesNotMatch(JSON.stringify(les), /https?:|www\./i);
    assert.ok(!/Georgia|Cherokee|Muscogee|draw|print|dessine|imprime|desine|enprime|dibuj|imprim|\d ?(?:feet|foot|inch|inches|°F)\b/i.test(JSON.stringify(les)), `${id}: international and metric; no answer needs drawing or printing`);
  }
  // a 9th grader (English speaker, and a Spanish speaker) gets the written grade-9 world lessons in order, each until mastered
  const mk = (ans) => ({ settings: settingsFromAnswers({ days: ['1', '2', '3', '4', '5'], hours: '5', devices: ['phone'], learnLangs: [], ...ans }), startDate: '2027-01-04', days: [], adaptLog: [], flags: [], mastery: {}, adapt: newAdaptState() });
  for (const rec of [mk({ grade: '9', ageRange: '14', country: 'TT', homeLangs: ['en'], uiLang: 'en' }), mk({ grade: '9', ageRange: '14', country: 'PA', homeLangs: ['es'], uiLang: 'es' })]) {
    let date = new Date('2027-01-11T12:00:00Z');
    for (const sid of teach.filter((s) => written.includes(s))) for (let k = 0; k < 3; k++) {
      const day = date.toISOString().slice(0, 10), b = buildPlan(rec, cur, day, { k12: K, lessons }).blocks.find((x) => x.subject === 'world');
      assert.equal(b.k12.grade, 9); assert.equal(b.k12.skill, sid, `taught in order, day ${k + 1} of the lesson`); assert.ok(b.curated); assert.deepEqual(b.skills8, [sid]);
      addEvidence(rec, G.evidenceKey('world', sid), day, 90, 'check', ['a', 'b', 'c', 'd', 'e'].map((x) => x + k));
      date = new Date(date.getTime() + 86400000); if (date.getUTCDay() === 6) date = new Date(date.getTime() + 2 * 86400000);
    }
  }
});

test('41. effort before the check, no waiting (owner, Dec 15 2026: "Jake is still going through lessons really fast" / "I don\'t want him to just sit looking at the screen if he is done just give him more material")', async () => {
  const E = await import('../js/engine/effort.js');
  const t0 = Date.parse('2026-12-15T15:00:00Z'), res = { startedAt: '2026-12-15T15:00:00Z' };
  assert.equal(E.gate(res, ['a', 'b']).open, false); assert.equal(E.gate(res, ['a', 'b']).practiceLeft, 2);
  res.tried = ['a', 'b']; assert.equal(E.gate(res, ['a', 'b']).open, true, 'practice done: the check opens at once, no minimum time');
  res.practiceOk = true; res.tried = []; assert.equal(E.gate(res, ['x', 'y']).open, true, 'a retake opens at once');
  const A = (secs, words = 30, seen = false) => secs.map((x) => ({ at: t0 + x * 1000, words, seen }));
  assert.equal(E.rushed(t0, A([1, 2.5, 3.5, 4, 5])), true, '5 long questions in 5 seconds');
  assert.equal(E.rushed(t0, A([20, 45, 70, 90, 120])), false, 'about 20 s per question');
  // owner, Dec 16 2026: repeated questions and short multiple choice are not "too fast"
  assert.equal(E.rushed(t0, A([1, 2.5, 3.5, 4, 5], 30, true)), false, 'questions seen before are recall');
  assert.equal(E.rushed(t0, A([2, 4, 6, 8, 10], 10)), false, 'short questions (10 words) at 2 s each');
  assert.equal(E.rushed(t0, A([1, 2, 30, 60, 90], 30)), false, 'two quick answers out of five');
  assert.equal(E.minSeconds(12), 2); assert.equal(E.minSeconds(100), 6); assert.equal(E.minSeconds(3), 1.5);
  assert.ok(!('minLessonMin' in E) && !('RETAKE_WAIT_MIN' in E), 'no minimum time and no wait');
  const app = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
  assert.match(app, /<div id="ckbody" hidden>/); assert.match(app, /todayTimeCard\(R\)/); assert.match(app, /res\.rotation \|\| 0\) \* 5/);
  assert.ok(!/retakeAt|gateTimer/.test(app));
});

test('42. Bible, Art, Music, Health, Computers (owner, Dec 15 2026: "Add all that we are missing so student can be at highest level possible")', async () => {
  const { buildPlan, subjOf } = await import('../js/engine/adapt.js');
  const { parsePlay, freq } = await import('../js/music.js');
  const { pruneCaptures } = await import('../js/capture.js');
  const sp = J('../content/curriculum/specials.json'), sm = J('../content/skillmap.json');
  for (const k of ['bible', 'art', 'music', 'health', 'computers']) for (const w of sp.weeks) for (const id of w[k]) {
    assert.equal(subjOf(id), k, id); assert.ok(Object.values(sm.grade8).flat().some((x) => x.id === id), `${id} in the skill map`);
  }
  assert.deepEqual(sp.days, { bible: [1, 2, 3, 4, 5], art: [1, 4], music: [2, 5], health: [3], computers: [1, 3, 5] });
  const rec = { settings: settingsFromAnswers({ grade: '8', ageRange: '13', country: 'US', homeLangs: ['en'], uiLang: 'en', days: ['1', '2', '3', '4', '5'], hours: '4.5', devices: ['phone'], learnLangs: [] }), startDate: '2026-11-30', days: [], baseline: {}, grades: [], flags: [] };
  const c2 = { ...cur, specials: sp }, idx = J('../content/lessons/index.json');
  const ready = { skills: { ...idx.skills, 'BI8.1': {}, 'AR8.1': {}, 'MU8.1': {}, 'HL8.1': {}, 'CS8.1': {} } };
  const mon = buildPlan(rec, c2, '2026-12-14', { lessons: ready }), tue = buildPlan(rec, c2, '2026-12-15', { lessons: ready });
  const subs = (p) => p.blocks.map((b) => b.subject);
  assert.ok(subs(mon).includes('bible') && subs(mon).includes('art') && subs(mon).includes('computers') && !subs(mon).includes('music'));
  assert.ok(subs(tue).includes('music') && !subs(tue).includes('art'));
  assert.deepEqual(mon.blocks.find((b) => b.subject === 'art').skills8, ['AR8.1']);
  assert.ok(Math.abs(mon.blocks.reduce((a, b) => a + b.minutes, 0) - mon.minutes) <= 20, 'same day length');
  const none = buildPlan(rec, c2, '2026-12-14', { lessons: idx });
  for (const k of ['bible', 'art', 'music', 'health', 'computers']) assert.ok(!subs(none).includes(k) || idx.skills[none.blocks.find((b) => b.subject === k).skills8[0]], `${k} only when its lesson is written`);
  assert.ok(parsePlay('bpm=80 C4 E4 G4/2 R/1 C4+E4+G4/2')); assert.equal(parsePlay('H4'), null); assert.equal(Math.round(freq('A4')), 440);
  const old = { id: 'a', kind: 'art', at: '2025-01-01T00:00:00Z' }, cap = { id: 'c', at: '2025-01-01T00:00:00Z' };
  assert.deepEqual(pruneCaptures([old, cap], Date.parse('2026-12-15')).map((x) => x.id), ['a'], 'artwork is kept; old screen captures are not');
  // the curated lessons written so far (in the order of the scheduled sessions: BI8.1, AR8.1, MU8.1, HL8.1, CS8.1, then the
  // earliest week in specials.json): the full 8th-grade form in four languages with an advanced part; add each new one here
  const WRITTEN = ['BI8.1', 'AR8.1', 'MU8.1', 'HL8.1', 'CS8.1', 'BI8.2', 'AR8.2', 'MU8.2', 'CS8.2', 'BI8.3', 'HL8.2', 'BI8.4', 'AR8.3', 'MU8.3', 'CS8.3', 'BI8.5', 'HL8.3', 'AR8.4', 'MU8.4', 'CS8.4', 'BI8.6', 'AR8.5', 'BI8.7', 'MU8.5', 'HL8.4', 'CS8.5', 'BI8.8', 'AR8.6', 'MU8.6', 'CS8.6', 'BI8.9', 'HL8.5', 'BI8.10', 'AR8.7', 'MU8.7', 'CS8.7', 'BI8.11', 'HL8.6', 'AR8.8', 'MU8.8', 'CS8.8', 'BI8.12', 'BI8.13', 'AR8.9', 'MU8.9', 'HL8.7', 'CS8.9', 'BI8.14', 'AR8.10', 'MU8.10', 'CS8.10', 'BI8.15', 'HL8.8', 'BI8.16', 'AR8.11', 'MU8.11', 'HL8.9', 'AR8.12', 'MU8.12', 'CS8.11', 'CS8.12', 'CS8.13', 'CS8.14'];
  for (const id of WRITTEN) {
    const les = J(`../content/lessons/${id}.json`), items = [...les.practice, ...les.advanced.practice];
    assert.equal(les.subject, subjOf(id), id);
    for (const l of ['en', 'fr', 'ht', 'es']) {
      assert.ok(les.title[l] && les.explain[l]?.length >= 4 && les.goals?.[l]?.length >= 3 && les.task?.[l] && les.advanced.project[l], `${id}: full text in ${l}`);
      for (const d of les.days) assert.ok(d.focus[l] && d.world?.[l], `${id}: 5 day focuses with a world connection in ${l}`);
      for (const p of items) assert.ok(p.q[l] && p.why[l], `${id}: every item has a why in ${l}`);
    }
    assert.equal(les.days.length, 5); assert.ok(les.examples.length >= 2 && les.stretch.length >= 2, `${id}: worked examples and stretch`);
    assert.ok(les.practice.length >= 13 && les.advanced.practice.length >= 8, `${id}: 13+ checked items and 8+ advanced`);
    assert.ok(les.practice.filter((p) => p.type === 'num').length >= 5, `${id}: typed recall items`);
    assert.doesNotMatch(JSON.stringify(les), /https?:\/\//, `${id}: no links`);
    for (const p of items) assert.doesNotMatch(p.q.en, /\b(draw|paint|sketch)\b/i, `${id}: no checked answer needs making art`);
    if (id.startsWith('BI')) {   // Bible literacy: public-domain translations named, the Kreyòl rendering labelled as the lesson's own
      const b = JSON.stringify(les);
      assert.match(b, /King James|World English/); assert.match(b, /Segond 1910/); assert.match(b, /Reina-Valera 1909/); assert.match(JSON.stringify(les.examples.map((x) => x.steps.ht)), /tradiksyon lib leson an/);
    }
    if (id.startsWith('CS')) assert.doesNotMatch(les.task.en, /\b(download|install) (the|this|an?) (app|program|software)\b/i, `${id}: phone only, nothing to install`);
    if (/^(BI|AR|MU|HL|CS)8\.([2-9]|1\d)$/.test(id)) {   // every lesson after the first of its subject mixes 2–3 named reviews of earlier lessons of the same subject
      const rev = les.practice.filter((p) => /^Review \((BI|AR|MU|HL|CS)8\.\d+ — /.test(p.q.en));
      assert.ok(rev.length >= 2 && rev.length <= 3 && rev.every((p) => p.q.en.slice(8, 10) === id.slice(0, 2)), `${id}: 2–3 named review items from earlier ${id.slice(0, 2)} lessons`);
    }
    if (id.startsWith('AR')) assert.match(les.task.en, /🎨/, `${id}: the hands-on piece is photographed in the 🎨 card`);
    if (id.startsWith('MU')) assert.ok(items.filter((p) => p.play).length >= 5, `${id}: 5+ ear-training items`);
    if (id.startsWith('MU')) for (const p of items.filter((x) => x.play)) assert.ok(parsePlay(p.play), `${id}: ${p.play} plays`);
    if (id.startsWith('HL')) {   // health: no diagnosis or medicine doses; points to a doctor or a trusted adult
      const b = JSON.stringify(les);
      assert.doesNotMatch(b, /\b(dose|dosage|diagnos)/i, `${id}: no doses or diagnosis`); assert.match(les.explain.en.join(' '), /doctor|trusted adult/, `${id}: points to a doctor or a trusted adult`);
    }
  }
  const real = buildPlan(rec, c2, '2026-12-14', { lessons: idx });
  assert.ok(subs(real).includes('bible') && subs(real).includes('art'), 'week 3 Monday: Bible and Art now reach the day');
  assert.ok(subs(buildPlan(rec, c2, '2026-12-15', { lessons: idx })).includes('music'), 'week 3 Tuesday: Music reaches the day');
  assert.ok(subs(buildPlan(rec, c2, '2026-12-16', { lessons: idx })).includes('health'), 'week 3 Wednesday: Health reaches the day');
  assert.ok(subs(real).includes('computers') && subs(buildPlan(rec, c2, '2026-12-16', { lessons: idx })).includes('computers'), 'week 3 Monday and Wednesday: Computers reaches the day');
  const w6 = (d) => buildPlan(rec, c2, d, { lessons: idx }).blocks;
  assert.deepEqual(w6('2027-01-04').find((b) => b.subject === 'art')?.skills8, ['AR8.2'], 'week 6 Monday: Art teaches AR8.2 (colour theory)');
  assert.deepEqual(w6('2027-01-05').find((b) => b.subject === 'music')?.skills8, ['MU8.2'], 'week 6 Tuesday: Music teaches MU8.2 (rhythm and metre)');
  assert.deepEqual(w6('2027-01-04').find((b) => b.subject === 'computers')?.skills8, ['CS8.2'], 'week 6 Monday: Computers teaches CS8.2 (binary and data)');
  assert.deepEqual(w6('2027-01-11').find((b) => b.subject === 'bible')?.skills8, ['BI8.3'], 'week 7 Monday: Bible teaches BI8.3 (the patriarchs)');
  assert.deepEqual(w6('2027-01-13').find((b) => b.subject === 'health')?.skills8, ['HL8.2'], 'week 7 Wednesday: Health teaches HL8.2 (how the body works)');
  assert.deepEqual(w6('2027-01-25').find((b) => b.subject === 'bible')?.skills8, ['BI8.4'], 'week 9 Monday: Bible teaches BI8.4 (Exodus)');
  assert.deepEqual(w6('2027-01-25').find((b) => b.subject === 'art')?.skills8, ['AR8.3'], 'week 9 Monday: Art teaches AR8.3 (observational drawing)');
  assert.deepEqual(w6('2027-01-26').find((b) => b.subject === 'music')?.skills8, ['MU8.3'], 'week 9 Tuesday: Music teaches MU8.3 (scales and keys)');
  assert.deepEqual(w6('2027-01-25').find((b) => b.subject === 'computers')?.skills8, ['CS8.3'], 'week 9 Monday: Computers teaches CS8.3 (files, folders and the cloud)');
  assert.deepEqual(w6('2027-02-08').find((b) => b.subject === 'bible')?.skills8, ['BI8.5'], 'week 11 Monday: Bible teaches BI8.5 (Joshua, Judges and Ruth)');
  assert.deepEqual(w6('2027-02-10').find((b) => b.subject === 'health')?.skills8, ['HL8.3'], 'week 11 Wednesday: Health teaches HL8.3 (sleep, rest and screens)');
  assert.deepEqual(w6('2027-02-15').find((b) => b.subject === 'art')?.skills8, ['AR8.4'], 'week 12 Monday: Art teaches AR8.4 (perspective)');
  assert.deepEqual(w6('2027-02-16').find((b) => b.subject === 'music')?.skills8, ['MU8.4'], 'week 12 Tuesday: Music teaches MU8.4 (intervals and chords)');
  assert.deepEqual(w6('2027-02-15').find((b) => b.subject === 'computers')?.skills8, ['CS8.4'], 'week 12 Monday: Computers teaches CS8.4 (how the internet and the web work)');
  assert.deepEqual(w6('2027-02-22').find((b) => b.subject === 'bible')?.skills8, ['BI8.6'], 'week 13 Monday: Bible teaches BI8.6 (the kingdom: Samuel, Saul, David, Solomon)');
  assert.deepEqual(w6('2027-03-08').find((b) => b.subject === 'art')?.skills8, ['AR8.5'], 'week 15 Monday: Art teaches AR8.5 (Haitian art)');
  assert.deepEqual(w6('2027-03-08').find((b) => b.subject === 'bible')?.skills8, ['BI8.7'], 'week 15 Monday: Bible teaches BI8.7 (wisdom and poetry)');
  assert.deepEqual(w6('2027-03-09').find((b) => b.subject === 'music')?.skills8, ['MU8.5'], 'week 15 Tuesday: Music teaches MU8.5 (melody, texture and form)');
  assert.deepEqual(w6('2027-03-10').find((b) => b.subject === 'health')?.skills8, ['HL8.4'], 'week 15 Wednesday: Health teaches HL8.4 (hygiene, safe water and vaccines)');
  assert.deepEqual(w6('2027-03-08').find((b) => b.subject === 'computers')?.skills8, ['CS8.5'], 'week 15 Monday: Computers teaches CS8.5 (searching well and checking sources)');
  assert.deepEqual(w6('2027-03-22').find((b) => b.subject === 'bible')?.skills8, ['BI8.8'], 'week 17 Monday: Bible teaches BI8.8 (the prophets)');
  assert.deepEqual(w6('2027-03-29').find((b) => b.subject === 'art')?.skills8, ['AR8.6'], 'week 18 Monday: Art teaches AR8.6 (art history I)');
  assert.deepEqual(w6('2027-03-30').find((b) => b.subject === 'music')?.skills8, ['MU8.6'], 'week 18 Tuesday: Music teaches MU8.6 (instruments and ensembles)');
  assert.deepEqual(w6('2027-03-29').find((b) => b.subject === 'computers')?.skills8, ['CS8.6'], 'week 18 Monday: Computers teaches CS8.6 (online safety and privacy)');
  assert.deepEqual(w6('2027-04-05').find((b) => b.subject === 'bible')?.skills8, ['BI8.9'], 'week 19 Monday: Bible teaches BI8.9 (exile and return)');
  assert.deepEqual(w6('2027-04-07').find((b) => b.subject === 'health')?.skills8, ['HL8.5'], 'week 19 Wednesday: Health teaches HL8.5 (mental and emotional health)');
  assert.deepEqual(w6('2027-04-19').find((b) => b.subject === 'bible')?.skills8, ['BI8.10'], 'week 21 Monday: Bible teaches BI8.10 (the world of Jesus)');
  assert.deepEqual(w6('2027-04-19').find((b) => b.subject === 'art')?.skills8, ['AR8.7'], 'week 21 Monday: Art teaches AR8.7 (art history II)');
  assert.deepEqual(w6('2027-04-20').find((b) => b.subject === 'music')?.skills8, ['MU8.7'], 'week 21 Tuesday: Music teaches MU8.7 (Haitian music)');
  assert.deepEqual(w6('2027-04-19').find((b) => b.subject === 'computers')?.skills8, ['CS8.7', 'CS8.11'], 'week 21 Monday: Computers teaches CS8.7 (digital citizenship) and, since part B, CS8.11 (programming 1)');
  assert.deepEqual(w6('2027-05-03').find((b) => b.subject === 'bible')?.skills8, ['BI8.11'], 'week 23 Monday: Bible teaches BI8.11 (the life of Jesus in the Gospels)');
  assert.deepEqual(w6('2027-05-05').find((b) => b.subject === 'health')?.skills8, ['HL8.6'], 'week 23 Wednesday: Health teaches HL8.6 (tobacco, alcohol and drugs)');
  assert.deepEqual(w6('2027-05-10').find((b) => b.subject === 'art')?.skills8, ['AR8.8'], 'week 24 Monday: Art teaches AR8.8 (principles of design and graphic design)');
  assert.deepEqual(w6('2027-05-11').find((b) => b.subject === 'music')?.skills8, ['MU8.8'], 'week 24 Tuesday: Music teaches MU8.8 (Western classical music)');
  assert.deepEqual(w6('2027-05-10').find((b) => b.subject === 'computers')?.skills8, ['CS8.8', 'CS8.12'], 'week 24 Monday: Computers teaches CS8.8 (algorithms and logic) and, since part B, CS8.12 (programming 2)');
  assert.deepEqual(w6('2027-05-17').find((b) => b.subject === 'bible')?.skills8, ['BI8.12'], 'week 25 Monday: Bible teaches BI8.12 (parables and the Sermon on the Mount)');
  assert.deepEqual(w6('2027-05-31').find((b) => b.subject === 'bible')?.skills8, ['BI8.13'], 'week 27 Monday: Bible teaches BI8.13 (Acts)');
  assert.deepEqual(w6('2027-05-31').find((b) => b.subject === 'art')?.skills8, ['AR8.9'], 'week 27 Monday: Art teaches AR8.9 (art of Africa, the Caribbean, Asia and the Americas)');
  assert.deepEqual(w6('2027-06-01').find((b) => b.subject === 'music')?.skills8, ['MU8.9'], 'week 27 Tuesday: Music teaches MU8.9 (music of the Americas and the Caribbean)');
  assert.deepEqual(w6('2027-06-02').find((b) => b.subject === 'health')?.skills8, ['HL8.7'], 'week 27 Wednesday: Health teaches HL8.7 (first aid and safety)');
  assert.deepEqual(w6('2027-05-31').find((b) => b.subject === 'computers')?.skills8, ['CS8.9', 'CS8.13'], 'week 27 Monday: Computers teaches CS8.9 (spreadsheets and documents) and, since part B, CS8.13 (programming 3)');
  assert.deepEqual(w6('2027-06-14').find((b) => b.subject === 'bible')?.skills8, ['BI8.14'], 'week 29 Monday: Bible teaches BI8.14 (letters of the New Testament and Revelation)');
  assert.deepEqual(w6('2027-06-21').find((b) => b.subject === 'art')?.skills8, ['AR8.10'], 'week 30 Monday: Art teaches AR8.10 (portraits and the figure)');
  assert.deepEqual(w6('2027-06-22').find((b) => b.subject === 'music')?.skills8, ['MU8.10'], 'week 30 Tuesday: Music teaches MU8.10 (African music)');
  assert.deepEqual(w6('2027-06-21').find((b) => b.subject === 'computers')?.skills8, ['CS8.10', 'CS8.14'], 'week 30 Monday: Computers teaches CS8.10 (keyboards and shortcuts) and, since part B, CS8.14 (building for the web)');
  assert.deepEqual(w6('2027-06-28').find((b) => b.subject === 'bible')?.skills8, ['BI8.15'], 'week 31 Monday: Bible teaches BI8.15 (Bible lands, archaeology, copying and translation)');
  assert.deepEqual(w6('2027-06-30').find((b) => b.subject === 'health')?.skills8, ['HL8.8'], 'week 31 Wednesday: Health teaches HL8.8 (relationships, respect, bullying and staying safe online)');
  assert.deepEqual(w6('2027-07-12').find((b) => b.subject === 'bible')?.skills8, ['BI8.16'], 'week 33 Monday: Bible teaches BI8.16 (the Bible in history, art, music and literature)');
  assert.deepEqual(w6('2027-07-12').find((b) => b.subject === 'art')?.skills8, ['AR8.11'], 'week 33 Monday: Art teaches AR8.11 (collage, printmaking and mixed media)');
  assert.deepEqual(w6('2027-07-13').find((b) => b.subject === 'music')?.skills8, ['MU8.11'], 'week 33 Tuesday: Music teaches MU8.11 (composing and music technology)');
  assert.deepEqual(w6('2027-07-28').find((b) => b.subject === 'health')?.skills8, ['HL8.9'], 'week 35 Wednesday: Health teaches HL8.9 (fitness: FITT, heart rate, warm-up and cool-down, goals)');
  assert.deepEqual(w6('2027-08-02').find((b) => b.subject === 'art')?.skills8, ['AR8.12'], 'week 36 Monday: Art teaches AR8.12 (looking at and talking about art; portfolio)');
  assert.deepEqual(w6('2027-08-03').find((b) => b.subject === 'music')?.skills8, ['MU8.12'], 'week 36 Tuesday: Music teaches MU8.12 (listening and critique) — every specials lesson is now written');
  for (const k of ['bible', 'art', 'music', 'health', 'computers']) for (const w of sp.weeks) for (const id of w[k]) assert.ok(idx.skills[id], `${id} (in specials.json) has its lesson`);
  assert.equal(canonNum('880 Hz'), '880'); assert.equal(canonNum('90 kcal'), '90');
  // the warm-up of a Bible/Art/Music/Health/Computers block reviews last week's lesson of the same subject — never the outline's
  // movement routine (outline[].health), which made the Health block fail from week 7 on
  assert.match(readFileSync(new URL('../js/app.js', import.meta.url), 'utf8'), /if \(SPECIALS\.includes\(subject\)\) \{[^\n]*\n\s*for \(const id of C\.specials\?\.weeks/, 'specials warm-up reads specials.json');   // typed answers in music and health may carry their unit
});

test('43. lessons offline (owner, Dec 20 2026: a lesson showed "not written yet" while the phone was offline)', () => {
  const app = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8'), sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
  assert.match(sw, /const LESSONS = 'academy-lessons'/); assert.match(sw, /k !== V && k !== LESSONS/, 'app updates keep the saved lessons');
  assert.match(app, /async function prefetchLessons\(\)/); assert.match(app, /setTimeout\(prefetchLessons, 2500\)/);
  assert.ok(!/Object\.keys\(lessons\.skills\)\.forEach\(\(id\) => fetch/.test(app), 'never download every lesson on every start');
  assert.match(app, /You are offline and this lesson is not saved on this phone yet/, 'offline is never called "not written yet"');
});

test('44. finish subjects in order (owner, Dec 20 2026: "Student is still spending less than two hours to complete all lessons")', () => {
  const app = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
  assert.match(app, /function unfinished\(plan, d, except\)/); assert.match(app, /Finish one subject first/, 'a new subject waits until the started one has used its practice time');
  assert.match(app, /x\.subject !== 'movement' && needsMore/, 'movement never blocks'); assert.match(app, /Today so far/, 'the home page shows the day total');
});

test('45. active time only, countdown, feedback after each round (owner, Dec 20 2026: "I don\'t want him to spend time on an open screen without moving forward just passing time so we need both countdown and more detailed materials to help him")', async () => {
  const T = await import('../js/engine/timeontask.js');
  const res = { check: 90, startedAt: '2026-12-20T15:00:00Z', endedAt: '2026-12-20T15:05:00Z' }, t0 = Date.parse('2026-12-20T15:00:00Z');
  let last = t0; last = T.addActive(res, last, t0 + 30000); last = T.addActive(res, last, t0 + 60000);
  last = T.addActive(res, last, t0 + 60000 + 15 * 60000);   // 15 minutes with nobody working: nothing added
  assert.equal(Math.round(res.active), 60); assert.equal(T.minutesUsed(res), 1, 'active time decides, not the clock');
  const app = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
  assert.match(app, /id="cdbar"/); assert.match(app, /paused — the clock only runs while you work/);
  assert.match(app, /function roundFeedback\(\)/); assert.match(app, /async function roundLessons\(/); assert.match(app, /res\.more\.wrong\.includes/, 'wrong answers come back');
  assert.match(app, /S\.stopActive\?\.\(\);   \/\/ the active-time clock runs only on its subject page/);
});

test('46. written work, lab reports, code and the weekly essay (owner, Dec 20 2026: "Do a1-a4 … give a full scored essay once a week instead of once a month, we really need to challenge this student so he doesn\'t get bored")', async () => {
  const app = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8'), work = readFileSync(new URL('../js/work.js', import.meta.url), 'utf8');
  const runner = readFileSync(new URL('../js/runner.js', import.meta.url), 'utf8'), sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
  // A1 every lesson task has a typed box, a block without a task gets the week's written work; prompt and rubric go to Claude
  assert.match(app, /\$\{taskBox\(les\)\}/); assert.match(app, /if \(!\/data-work=\|data-labid=\/\.test\(h\)/);
  assert.match(app, /prompt: w\.prompt \|\| null, rubric: w\.rubric \|\| null/);
  // A2 science tasks are CER lab reports with variables, 3 trials, means and a graph
  for (const k of ['question', 'hypothesis', 'iv', 'dv', 'cv', 'claim', 'evidence', 'reasoning', 'errors']) assert.match(work, new RegExp(`'${k}'`));
  assert.match(work, /function drawLab\(box\)/); assert.match(app, /\/\^S\\d\/\.test\(les\.skill\) \? labFormHtml/);
  // A3 code runs in a worker (an endless loop cannot freeze the phone), no network; HTML is parsed, never executed
  assert.match(work, /new Worker\(new URL\('\.\/runner\.js', import\.meta\.url\)\)/); assert.match(work, /w\.terminate\(\)/);
  assert.match(work, /new DOMParser\(\)\.parseFromString/); assert.match(runner, /'fetch', 'XMLHttpRequest'/);
  assert.match(sw, /'js\/work\.js', 'js\/runner\.js'/); assert.match(sw, /'content\/essays\.json'/);
  // A4 written answers: never in the auto check, one a day in practice; code questions daily too
  assert.match(app, /const auto = \(xs\) => xs\.filter\(\(x\) => x\.type !== 'write'\)/);
  assert.match(app, /const autoPool = pool\.filter\(\(x\) => x\.type !== 'write'\)/); assert.match(app, /daily\('write', 1\), daily\('code', 2\)/);
  // lessons: write items carry a rubric; code items pass their own tests and their starter does not
  const { readdirSync } = await import('node:fs'), dir = new URL('../content/lessons/', import.meta.url);
  let writes = 0, codes = 0;
  for (const f of readdirSync(dir)) { if (f === 'index.json') continue; const l = JSON.parse(readFileSync(new URL(f, dir)));
    for (const p of [...(l.practice || []), ...(l.advanced?.practice || [])]) {
      if (p.type === 'write') { writes++; assert.ok(p.rubric && Object.keys(p.rubric).length, `${f}: write item without rubric`); }
      if (p.type === 'code') { codes++; assert.ok(['js', 'html'].includes(p.lang) && p.tests?.length && p.solution, `${f}: code item incomplete`); } } }
  assert.ok(writes >= 15, `written answers in lessons: ${writes}`); assert.ok(codes >= 4, `code questions in lessons: ${codes}`);
  // weekly essay: 36 weeks, genres rotate, literary texts are public domain and shown in full; draft then revised final
  const E = J('../content/essays.json'); assert.equal(E.prompts.length, 36); assert.ok(E.minWords >= 500);
  E.prompts.forEach((p, i) => { assert.equal(p.week, i + 1); assert.equal(p.genre, ['argument', 'expository', 'narrative', 'literary'][i % 4]); assert.ok(p.prompt.en && p.prompt.es);
    if (p.genre === 'literary') { assert.ok(p.text?.body?.split('\n').length >= 8); const y = Number(/\((?:written c\. )?(\d{4})\)/.exec(p.text.title)?.[1]); assert.ok(y && y < 1929, `${p.text.title}: published before 1929`); } });
  assert.match(work, /essay-W\$\{week\}-draft/); assert.match(work, /essay-W\$\{week\}-final/);
  assert.match(app, /if \(subject === 'english' && S\.C\.essays\) h \+= essayCardHtml/);
  // a changed answer after scoring is scored again
  assert.match(work, /score: null, scoredBy: null/);
});

test('47. part B of the audit is planned (owner, Dec 20 2026: "do a complete lessons in B"): every new skill is in the skill map and has a pending slot; needed skills come first', async () => {
  const g8 = Object.values(skillmap.grade8).flat(), ids = new Set(g8.map((s) => s.id)), spec = J('../content/curriculum/specials.json');
  const NEW = ['M8.S3', 'M8.A8', 'M8.A9', 'M8.A10', 'M8.A11', 'M8.G5', 'M8.G6', 'M8.G7', 'E8.EXP', 'E8.NAR', 'E8.POE', 'E8.DRA', 'E8.PROC', 'S8.SPA', 'S8.GEO', 'S8.LAB', 'W8.GEO', 'W8.USH',
    'F8.6', 'F8.7', 'F8.8', 'EF8.1', 'EF8.2', 'EF8.3', 'EF8.4', 'EF8.5', 'CS8.11', 'CS8.12', 'CS8.13', 'CS8.14'];
  const slots = [...(cur.pending?.weeks || []), ...(spec.pending?.weeks || [])], planned = new Map();
  for (const w of slots) for (const v of Object.values(w)) if (Array.isArray(v)) for (const id of v) if (!planned.has(id)) planned.set(id, w.week);
  const taught = new Set([...cur.outline.flatMap((o) => Object.values(o).filter(Array.isArray).flat()), ...spec.weeks.flatMap((w) => Object.values(w).filter(Array.isArray).flat())]);
  for (const id of NEW) { assert.ok(ids.has(id), `${id} in the skill map`); assert.ok(planned.has(id) || taught.has(id), `${id} has a week`); }
  const firstOut = new Map(); for (const o of cur.outline) for (const v of Object.values(o)) if (Array.isArray(v)) for (const id of v) if (!firstOut.has(id)) firstOut.set(id, o.week);
  const when = (id) => Math.min(firstOut.get(id) ?? 99, planned.get(id) ?? 99);
  for (const s of g8) if (NEW.includes(s.id)) for (const n of s.needs || []) if (when(n) < 99) assert.ok(when(n) <= when(s.id), `${n} before ${s.id}`);
  // a pending slot moves into the plan only when every skill in it has its lesson; a planned new skill always has one
  const { existsSync } = await import('node:fs'), lessonOf = (id) => existsSync(new URL(`../content/lessons/${id}.json`, import.meta.url));
  for (const id of NEW) if (taught.has(id)) assert.ok(lessonOf(id), `${id} is planned, so its lesson is written`);
  for (const w of slots) assert.ok(Object.values(w).filter(Array.isArray).some((v) => v.some((id) => !lessonOf(id))), `week ${w.week}: a pending slot whose lessons are all written moves into the plan`);
  assert.deepEqual(cur.outline.find((o) => o.week === 6).finance, ['F8.5', 'EF8.1']); assert.deepEqual(cur.outline.find((o) => o.week === 7).finance, ['F8.4', 'EF8.2']);
  assert.deepEqual(cur.outline.find((o) => o.week === 8).finance, ['F8.2', 'EF8.3']); assert.deepEqual(cur.outline.find((o) => o.week === 9).finance, ['F8.3', 'EF8.4']);
  assert.deepEqual(cur.outline.find((o) => o.week === 10).finance, ['F8.1', 'EF8.5']); assert.deepEqual(spec.weeks.find((w) => w.week === 21).computers, ['CS8.7', 'CS8.11']);
  assert.deepEqual(cur.outline.find((o) => o.week === 19).finance, ['F8.6', 'F8.5']); assert.deepEqual(cur.outline.find((o) => o.week === 19).math, ['M8.A8', 'M8.N2']);
  assert.deepEqual(cur.outline.find((o) => o.week === 19).english, ['E8.EXP', 'E8.ARG']); assert.deepEqual(cur.outline.find((o) => o.week === 19).science, ['S8.GEO']);
  assert.deepEqual(cur.outline.find((o) => o.week === 31).science, ['S8.GEO', 'S8.EAR']); assert.deepEqual(cur.outline.find((o) => o.week === 34).english, ['E8.EXP', 'E8.ARG']);
  assert.deepEqual(cur.outline.find((o) => o.week === 19).world, ['W8.GEO']); assert.deepEqual(cur.outline.find((o) => o.week === 31).world, ['W8.GEO', 'W8.EXC']);
  assert.deepEqual(cur.outline.find((o) => o.week === 20).finance, ['F8.7', 'F8.1']);
  assert.deepEqual(cur.outline.find((o) => o.week === 20).math, ['M8.A9', 'M8.A6']); assert.deepEqual(cur.outline.find((o) => o.week === 20).english, ['E8.NAR']);
  assert.deepEqual(cur.outline.find((o) => o.week === 35).english, ['E8.NAR', 'E8.VOC']);
  assert.deepEqual(cur.outline.find((o) => o.week === 20).science, ['S8.SPA']); assert.deepEqual(cur.outline.find((o) => o.week === 20).world, ['W8.USH']);
  assert.deepEqual(cur.outline.find((o) => o.week === 30).science, ['S8.SPA', 'S8.BIO']); assert.deepEqual(cur.outline.find((o) => o.week === 32).world, ['W8.USH', 'W8.REV']);
  assert.deepEqual(cur.outline.find((o) => o.week === 21).math, ['M8.G6', 'M8.G2']); assert.deepEqual(cur.outline.find((o) => o.week === 21).finance, ['F8.8', 'F8.2']);
  assert.deepEqual(cur.outline.find((o) => o.week === 21).english, ['E8.POE']); assert.deepEqual(cur.outline.find((o) => o.week === 21).science, ['S8.LAB', 'S8.INQ']);
  assert.deepEqual(cur.outline.find((o) => o.week === 29).english, ['E8.POE', 'E8.GRAM']);
  assert.deepEqual(cur.outline.find((o) => o.week === 22).math, ['M8.G7', 'M8.G3']);
  assert.deepEqual(cur.outline.find((o) => o.week === 22).english, ['E8.DRA']); assert.deepEqual(cur.outline.find((o) => o.week === 31).english, ['E8.DRA', 'E8.LIT']);
  assert.deepEqual(cur.outline.find((o) => o.week === 23).math, ['M8.S3', 'M8.S2']);
  assert.deepEqual(cur.outline.find((o) => o.week === 23).english, ['E8.PROC', 'E8.LIT']); assert.deepEqual(cur.outline.find((o) => o.week === 24).math, ['M8.A10', 'M8.PS']);
  for (const wk of [24, 25, 26]) assert.deepEqual(spec.weeks.find((w) => w.week === wk).computers, ['CS8.8', 'CS8.12']);
  for (const wk of [27, 28, 29]) assert.deepEqual(spec.weeks.find((w) => w.week === wk).computers, ['CS8.9', 'CS8.13']);
  for (const wk of [30, 31, 32, 33, 34]) assert.deepEqual(spec.weeks.find((w) => w.week === wk).computers, ['CS8.10', 'CS8.14']);
  for (const wk of [35, 36]) assert.deepEqual(spec.weeks.find((w) => w.week === wk).computers, ['CS8.10', 'CS8.13', 'CS8.14']);
  assert.deepEqual(cur.outline.find((o) => o.week === 26).math, ['M8.G5', 'M8.S1']); assert.deepEqual(cur.outline.find((o) => o.week === 35).math, ['M8.A9', 'M8.G5']);
  assert.equal((cur.pending?.weeks || []).length + (spec.pending?.weeks || []).length, 0, 'every part-B slot is in the plan');
  assert.deepEqual(cur.outline.find((o) => o.week === 25).math, ['M8.A11', 'M8.G1']); assert.deepEqual(cur.outline.find((o) => o.week === 33).math, ['M8.G7', 'M8.A11']);
  // challenge rules (owner, Dec 20 2026: "we really need to challenge this student"): every written part-B lesson has an
  // advanced part, 2–3 named reviews; English, world and life skills 2+ written answers; English and world 50%+ typed or written;
  // programming 8+ code items; science an item with data
  for (const id of NEW.filter(lessonOf)) {
    const L = J(`../content/lessons/${id}.json`), P = L.practice, n = (t) => P.filter((p) => p.type === t).length;
    assert.ok(L.advanced?.practice?.length >= 8, `${id}: advanced part`);
    const rev = P.filter((p) => /^Review \([A-Z]+\d\.[A-Z0-9.]+ — [^)]+\): /.test(p.q.en)).length; assert.ok(rev >= 2 && rev <= 3, `${id}: 2–3 named reviews (${rev})`);
    if (/^(E8|W8|F8|EF8)\./.test(id)) assert.ok(n('write') >= 2, `${id}: 2+ written answers`);
    if (/^(E8|W8)\./.test(id)) assert.ok(n('num') + n('write') >= P.length / 2, `${id}: 50%+ typed or written`);
    if (/^CS8\./.test(id)) assert.ok(n('code') >= 8, `${id}: 8+ code items`);
    if (/^EF8\./.test(id)) assert.ok(n('num') + n('write') >= P.length * 0.6, `${id}: mostly typed or written`);
  }
});

test('51. speaking and writing checks in French and Spanish (build plan, Dec 21 2026: "add speaking and writing checks to the French and Spanish units (a `write` item per unit; a spoken answer recorded or typed as a transcript, scored by Claude)")', async () => {
  const app = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8'), work = readFileSync(new URL('../js/work.js', import.meta.url), 'utf8');
  const merge = readFileSync(new URL('../../tools/academy/languages/merge.mjs', import.meta.url), 'utf8');
  const WR = ['Does what the task asks', 'Grammar of the unit', 'Vocabulary', 'Spelling and accents'], SR = ['Does what the task asks', 'Grammar of the unit', 'Vocabulary', 'Full sentences, enough said'];
  let units = 0;
  for (const lg of ['french', 'spanish']) for (const [track, list] of Object.entries(cur.languages[lg])) {
    if (!Array.isArray(list)) continue;
    for (const u of list) {
      units++;
      for (const [k, crit] of [['writeTask', WR], ['speakTask', SR]]) {
        const x = u[k]; assert.ok(x && typeof x.q === 'string' && x.q.length >= 10, `${lg} ${track} ${u.week}: ${k}`);
        assert.ok(x.minWords >= 10, `${lg} ${track} ${u.week}: ${k} has a length`);
        assert.deepEqual(Object.keys(x.rubric), crit, `${lg} ${track} ${u.week}: ${k} rubric (criteria are never renamed)`);
      }
      assert.ok(u.writeTask.minWords >= ({ F0: 20, A1: 30, A2: 50 })[track], `${lg} ${track} ${u.week}: the written answer is long enough for the level`);
    }
  }
  assert.ok(units >= 150, `units with tasks: ${units}`);
  assert.match(merge, /no speaking and writing tasks in tasks\.json/);
  // in the day: both are written answers for Claude (never in the auto check), one of each in every session's practice
  assert.match(app, /pool = pool\.concat\(langTasks\(subject, b\.track/);
  assert.match(app, /type: 'write', mode: mode === 'speak' \? 'speak' : undefined/);
  assert.match(app, /x\.type === type && !x\.mode && !check\.includes\(x\)/);
  assert.match(app, /daily\('write', 1\), daily\('code', 2\), pool\.filter\(\(x\) => x\.mode === 'speak'\)/);
  assert.match(app, /'wr-' \+ it\.id\)\?\.text \|\| ''\) >= 10\) S\.onTried\(it\.id\)/, 'a saved answer counts as tried');
  // spoken: said aloud, optionally recorded for the parent (encrypted captures, 30 days, capped), transcript typed and scored
  assert.match(work, /kind: it\.mode === 'speak' \? 'spoken answer' : 'written answer'/); assert.match(work, /prompt: it\.prompt \|\| it\.q/);
  assert.match(work, /new MediaRecorder\(stream/); assert.match(work, /kind: 'voice'/); assert.match(app, /id="voices"/);
  const { pruneCaptures, MAX_VOICE } = await import('../js/capture.js'), now = Date.parse('2027-01-20');
  const v = (id, at) => ({ id, kind: 'voice', at, audio: 'data:audio/webm;base64,' });
  const kept = pruneCaptures([v('old', '2026-12-01T10:00:00Z'), ...Array.from({ length: MAX_VOICE + 3 }, (_, i) => v('v' + i, `2027-01-1${i % 10}T10:0${i % 6}:00Z`)), { id: 'art', kind: 'art', at: '2026-10-01T00:00:00Z', img: '' }], now);
  assert.equal(kept.filter((c) => c.kind === 'voice').length, MAX_VOICE); assert.ok(!kept.some((c) => c.id === 'old'), 'recordings go after 30 days'); assert.ok(kept.some((c) => c.id === 'art'), 'artwork stays');
});

test('56. move on when understood (owner, Dec 22 2026: "if they understand a material they should move to the next material not get repeated quiz"): 8th-grade core subjects', async () => {
  const M = await import('../js/engine/moveon.js');
  const lessons = J('../content/lessons/index.json'), K = J('../content/k12/skills.json');
  const mk = () => ({ settings: settingsFromAnswers({ grade: '8', ageRange: '13', country: 'US', homeLangs: ['en'], uiLang: 'en', days: ['1', '2', '3', '4', '5'], hours: '4.5', devices: ['phone'], learnLangs: ['fr'] }), startDate: '2026-11-30', days: [], adaptLog: [], flags: [], mastery: {}, adapt: newAdaptState() });
  const plan = (rec, d) => buildPlan(rec, cur, d, { k12: K, lessons }), math = (rec, d) => plan(rec, d).blocks.find((b) => b.subject === 'math');
  // week 6 starts Jan 4 2027 (start Nov 30, five school days a week)
  let rec = mk(); assert.deepEqual(math(rec, '2027-01-04').skills8, ['M8.N1']);
  assert.equal(M.MOVE_PCT, 90, 'owner, Dec 22 2026: 90% to move on');
  addEvidence(rec, 'M8.N1', '2027-01-04', 100, 'check 2027-01-04', ['a', 'b', 'c', 'd', 'e']);
  assert.deepEqual(math(rec, '2027-01-04').skills8, ['M8.N1'], 'the lesson never changes in the middle of the day');
  let b = math(rec, '2027-01-05'); assert.deepEqual(b.skills8, ['M8.G1'], 'next day: the next lesson'); assert.deepEqual(b.movedOn, ['M8.N1']); assert.equal(b.lessonDay, 1); assert.ok(b.curated);
  addEvidence(rec, 'M8.G1', '2027-01-05', 80, 'check 2027-01-05', ['f']);
  b = math(rec, '2027-01-06'); assert.deepEqual(b.skills8, ['M8.G1'], 'not understood: the lesson stays'); assert.equal(b.lessonDay, 2);
  // written week (2–5): the short unit gives way to the next full lesson
  rec = mk(); addEvidence(rec, 'M8.A1', '2026-12-07', 100, 'check 2026-12-07', ['a']);
  b = math(rec, '2026-12-08'); assert.deepEqual(b.skills8, ['M8.A2']); assert.ok(!b.core && !b.title && !b.task && b.curated);
  // a baseline score is not a check, and a two-lesson day keeps only what is left
  rec = mk(); addEvidence(rec, 'M8.A1', '2026-12-01', 100, 'baseline stretch'); assert.deepEqual(math(rec, '2026-12-08').skills8, ['M8.A1']);
  assert.deepEqual(M.moveOn({ mastery: { 'M8.S1': { evidence: [{ date: '2027-01-01', pct: 90, source: 'check x' }] } } }, cur, lessons, 'math', ['M8.S1', 'M8.S2'], 9, '2027-01-02').skills, ['M8.S2']);
  // the whole course understood: the planned lesson comes back as review, never an empty day
  rec = mk(); for (const id of Object.keys(lessons.skills).filter((x) => /^M8/.test(x))) addEvidence(rec, id, '2026-12-01', 100, 'check 2026-12-01', ['a']);
  assert.deepEqual(math(rec, '2027-01-04').skills8, ['M8.N1']);
  // same day: 90%+ opens the following lesson; below that one more try with other questions, then on
  assert.deepEqual(M.stageAt([]), { stage: 0, tries: 0 }); assert.deepEqual(M.stageAt([{ stage: 0, right: 5, of: 5 }]), { stage: 1, tries: 0 });
  assert.deepEqual(M.stageAt([{ stage: 0, right: 4, of: 5 }]), { stage: 0, tries: 1 }); assert.deepEqual(M.stageAt([{ stage: 0, right: 2, of: 5 }, { stage: 0, right: 3, of: 5 }]), { stage: 1, tries: 0 });
  const items = Array.from({ length: 16 }, (_, i) => ({ id: 'q' + i, type: i % 2 ? 'num' : 'mc' })), t0 = M.stageItems(items, 0), t1 = M.stageItems(items, 1);
  assert.equal(t0.length, 5); assert.equal(t1.length, 5); assert.ok(!t1.some((x) => t0.includes(x)), 'the second try asks other questions');
  assert.deepEqual([0, 1, 2, 3, 4].map((k) => M.spreadIndex(k, 16)), [0, 3, 6, 9, 12], 'the check covers the whole lesson');
  for (const len of [10, 20, 41]) { const ix = [0, 1, 2, 3, 4].map((k) => M.spreadIndex(k, len, 5, 2)); assert.equal(new Set(ix).size, 5); assert.ok(new Set(ix.map((i) => i % 2)).size === 2, 'both lessons are asked'); }
  const seen = M.seenBefore({ days: [{ date: '2027-01-04', results: { math: { items: ['q0'], tried: ['q1'], more: { seen: ['q2'] } } } }] }, '2027-01-05');
  assert.deepEqual(M.freshFirst([{ id: 'q0' }, { id: 'q3' }, { id: 'nx-q2' }], seen).map((x) => x.id), ['q3', 'q0', 'nx-q2']);
  const app = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
  assert.match(app, /id="iknow"/, 'the student can say "I understand" and go to the check'); assert.match(app, /curatedHtml\(nextLes, 1\)/, 'the next lesson is taught in full');
});

test('57. a slow or failing sync server never stops the student (Dec 22 2026: "sync academy_pull: 500 … statement timeout")', async () => {
  const { Remote, mergeRecords } = await import('../js/sync.js'); const K = await import('../js/crypto.js');
  const db = { entry: null, blobs: {} }; let mode = 'ok', live = 0, most = 0; const calls = [];
  const R = (status, body) => ({ ok: status < 400, status, json: async () => body, text: async () => JSON.stringify(body) }), timeout = () => R(500, { code: '57014', message: 'canceling statement due to statement timeout' });
  const fetchFn = async (url, o) => {
    const fn = url.split('/rpc/')[1], a = JSON.parse(o.body); calls.push(fn); live++; most = Math.max(most, live); await new Promise((r) => setTimeout(r, 5)); live--;
    if (mode === 'down' || (mode === 'pull500' && fn === 'academy_pull')) return timeout();
    if (fn === 'academy_salts') return R(200, { student: db.entry.pin.salt });
    if (fn === 'academy_pull') return R(200, { ok: true, entry: db.entry, blobs: structuredClone(db.blobs) });
    const cur = db.blobs[a.p_k]?.rev || 0; if (cur !== a.p_rev) return R(200, { ok: false, error: 'conflict', rev: cur });
    db.blobs[a.p_k] = { box: a.p_box, rev: cur + 1 }; return R(200, { ok: true, rev: cur + 1 });
  };
  const s0 = store(), adm = await admin(s0), c = await s0.createStudent(adm), act = await s0.activate(c.num, c.setupCode, '482913');
  db.entry = (await s0.reg()).students[c.num]; db.blobs.v = { box: await s0.kv.get('v:' + c.num), rev: 1 };
  const dev = () => new Store(new MemoryKV(), { iter: 1000, remote: new Remote('https://x.supabase.co', 'anon', fetchFn) });
  const A = dev(), B = dev(), a = await A.login(c.num, '482913'), b = await B.login(c.num, '482913');
  await B.update(b, (r) => { r.fromB = 1; });
  mode = 'pull500'; await A.update(a, (r) => { r.fromA = 1; });          // conflict, then the pull times out: used to throw
  assert.equal(A.syncState, 'offline'); assert.equal((await A.load(a)).fromA, 1, 'the work is on the device');
  const n = calls.length; await A.update(a, (r) => { r.fromA = 2; }); assert.equal(calls.length, n, 'no hammering: it waits before trying again');
  mode = 'ok'; A.backoff = 0; await A.flush(a); const end = await K.open(db.blobs.v.box, a.key); assert.equal(end.fromA, 2); assert.equal(end.fromB, 1, 'both devices\' work is on the server'); assert.equal(A.syncState, 'synced');
  most = 0; await Promise.all([1, 2, 3, 4].map((i) => A.saveIdentity(a, { display: 'n' + i }))); assert.equal(most, 1, 'one push at a time');
  assert.deepEqual(await K.open(db.blobs.id.box, a.key), await A.loadIdentity(a), 'the last save is on the server'); assert.deepEqual((await A.kv.get('dirty')) || {}, {});
  mode = 'down'; const A2 = await A.login(c.num, '482913'); assert.ok(A2.key, 'login works from the device copy while the server fails');
  // compressed boxes, and boxes saved before this change
  const big = { t: 'lesson text '.repeat(5000) }, box = await K.seal(big, a.key); assert.ok(box.z && box.ct.length < 5000); assert.deepEqual(await K.open(box, a.key), big);
  const iv = K.randomBytes(12), old = { iv: K.b64.to(iv), ct: K.b64.to(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, a.key, new TextEncoder().encode('{"x":1}'))) }; assert.deepEqual(await K.open(old, a.key), { x: 1 });
  // merging the same day twice does not make the plan longer
  const day = (m) => ({ date: '2026-12-22', plan: { blocks: [{ subject: 'math', minutes: m }] }, results: { math: { more: { rounds: [{ at: 't1', right: m }] } } } });
  const mg = mergeRecords({ updatedAt: '1', days: [day(1)] }, { updatedAt: '2', days: [day(2)] }); assert.equal(mg.days[0].plan.blocks.length, 1); assert.equal(mg.days[0].plan.blocks[0].minutes, 2); assert.equal(mg.days[0].results.math.more.rounds.length, 1);
});

test('58. the reading is about the subject (owner, Dec 22 2026: "Remove your comments on the app, the reading should be about learning materials not how you work")', async () => {
  const { readdirSync } = await import('node:fs'), dir = new URL('../content/lessons/', import.meta.url);
  for (const f of readdirSync(dir).filter((x) => /^[A-Z]+8\./.test(x))) {
    const les = J('../content/lessons/' + f), read = [...les.explain.en, ...(les.advanced?.explain.en || []), les.task?.en || '', les.advanced?.project?.en || ''].join(' ');
    if (f !== 'AI8.5.json') assert.doesNotMatch(read, /one step beyond this|no outside websites|is saved for your parent/i, f);   // AI8.5 keeps its video-safety rule
    assert.doesNotMatch(read + les.practice.map((p) => p.q.en).join(' '), /\([A-Z]{1,2}8\.[A-Z0-9]+\)/, `${f}: no internal lesson codes`);
  }
  const app = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
  for (const w of ['answers checked', 'Planned time for this subject', 'Remembering is what makes', 'You finished fast and well', 'This subject is planned for', 'is still being written and checked. Today']) assert.ok(!app.includes(w), w);
});

test('59. the periodic table section teaches the whole topic (owner, Dec 22 2026: "Is the section on periodic table enough to teach student?" / "Build what\'s missing"): 12 steps, worked examples, new questions at each check', async () => {
  const P = J('../content/ptable.json'), by = Object.fromEntries(P.elements.map((e) => [e.sym, e])), q = Object.fromEntries(P.check.map((c) => [c.id, c])), step = Object.fromEntries(P.tour.map((s) => [s.id, s]));
  for (const id of ['atom', 'shells', 'why', 'ions', 'share', 'predict']) for (const l of ['en', 'fr', 'ht', 'es']) assert.ok(step[id].teach[l].length > 350 && step[id].ex.s[l].length >= 3, `${id} ${l}`);
  // every typed or tapped answer agrees with the table
  const shells = (a) => P.elements.find((e) => e.shells?.join() === a).n, neutrons = (A, s) => A - by[s].n, outer = (s) => by[s].group <= 2 ? by[s].group : by[s].group - 10;
  assert.equal(q.q1.a, neutrons(19, 'F')); assert.equal(q.q2.a, 15 + 16); assert.equal(q.q4.a, neutrons(37, 'Cl')); assert.equal(q.q5.a, by.Si.shells.at(-1)); assert.equal(q.q6.a, shells('2,8,3')); assert.equal(q.q8.a, shells('2,5'));
  assert.equal(q.q12.a, outer('Ca')); assert.equal(q.q19.a, 8 - outer('O')); assert.equal(q.q21.a, P.elements.find((e) => e.period === 4 && e.group === 17).n); assert.equal(q.q22.a, P.elements.find((e) => e.cat === 'noble' && e.period === 2).n); assert.equal(q.q25.a, outer('Ba')); assert.equal(q.q26.a, by.Cl.n + 1);
  assert.equal(q.q7.o[q.q7.a].en, by.K.shells.join(', ')); assert.equal(step.atom.find.n, by.Cl.n); assert.equal(step.shells.find.n, shells('2,8,6')); assert.equal(step.why.find.n, by.F.n); assert.equal(step.predict.find.n, by.Ge.n); assert.deepEqual([by.Si.group, by.Si.period + 1], [by.Ge.group, by.Ge.period]);
  // ionic formulas: the charges add up to zero
  const ch = { Na: 1, Mg: 2, Ca: 2, O: -2, Cl: -1 }, sub = { '₂': 2, '₃': 3 }, sum = (f) => [...f.matchAll(/([A-Z][a-z]?)([₂₃]?)/g)].reduce((a, m) => a + ch[m[1]] * (sub[m[2]] || 1), 0);
  for (const id of ['q14', 'q15', 'q16']) q[id].o.forEach((o, i) => assert.equal(sum(o.en) === 0, i === q[id].a, `${id} ${o.en}`));
  // checks: 15 questions, others next time, missed ones come back, old records work
  const { pickCheck } = await import('../js/ptable.js'), ids = (c) => pickCheck(P.check, c, P.ask).map((x) => x.id), a = ids([]);
  assert.equal(new Set(a).size, 15); assert.ok(a.filter((x) => x[0] === 'q').length >= 6, 'basic and new questions from the first check');
  const b = ids([{ asked: a, missed: a.slice(0, 2) }]); assert.equal(b.filter((x) => a.includes(x)).length, 2); assert.deepEqual(b.slice(0, 2), a.slice(0, 2));
  assert.ok(ids([{ missed: ['p3'] }]).filter((x) => x[0] === 'p').length === 1, 'a check saved before today asked p1–p15');
});

test('60. every periodic table step opens (owner, Dec 22 2026: "7-12 in the periodic table doesn\'t open")', () => {
  const js = readFileSync(new URL('../js/ptable.js', import.meta.url), 'utf8');
  assert.match(js, /data-step="\$\{k\}"/); assert.match(js, /\$\{tourI < D\.tour\.length - 1 \? '' : 'disabled'\}/, 'the next step is not locked');
});

test('61. French and Spanish never run out of work or get stuck (owner, Dec 29 2026: "sometimes student is done with nothing to do and time available sometimes it\'s stuck last that happen in French module")', async () => {
  const T = await import('../js/engine/timeontask.js');
  const W = JSON.parse(readFileSync(new URL('../content/curriculum/weeks.json', import.meta.url), 'utf8'));
  const F0 = W.languages.french.F0;
  // unit 5 of the foundations: extra time reviews units 3, 2, 1 (unit 4 is the warm-up) and teaches units 6 and 7 ahead
  const x = T.langExtraUnits(F0, 5);
  assert.deepEqual(x.review.map((u) => u.week), [3, 2, 1]); assert.deepEqual(x.ahead.map((u) => u.week), [6, 7]);
  // enough questions for the longest language block (F0, about 40 min) at a 6-question round every few minutes
  const n = (us) => us.reduce((a, u) => a + (u.check?.length || 0) + (u.practice?.length || 0), 0);
  for (let u = 1; u <= F0.length; u++) { const e = T.langExtraUnits(F0, u); assert.ok(n([...e.review, ...e.ahead]) >= 24, `F0 unit ${u} has extra work`); }
  for (const [lg, tr] of [['french', 'A1'], ['spanish', 'A1']]) { const e = T.langExtraUnits(W.languages[lg][tr], 2); assert.ok(n(e.ahead) >= 24, `${lg} ${tr} first week has extra work`); }
  // written and spoken language tasks never lock the check; ordinary questions and other written work still do
  assert.equal(T.locksCheck({ type: 'write', lang: 'fr', mode: 'speak' }), false); assert.equal(T.locksCheck({ type: 'write', lang: 'es' }), false);
  assert.equal(T.locksCheck({ type: 'mc' }), true); assert.equal(T.locksCheck({ type: 'write' }), true);
  const app = readFileSync(new URL('../js/app.js', import.meta.url), 'utf8');
  assert.match(app, /practice\.filter\(locksCheck\)/, 'the check gate uses locksCheck');
  assert.match(app, /langExtraUnits\(/, 'language blocks get extra units after the check');
  assert.doesNotMatch(app, /!res\.more \|\| res\.more\.done/, 'the last task closes the block even when no extra round was done');
});
