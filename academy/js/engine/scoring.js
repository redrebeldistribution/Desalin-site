// Baseline scoring by skill, Baseline Report, and the 7th-grade repair plan.
// Honest-records rules: a blank answer stays blank (never 0, never guessed); a rubric item the parent has
// not scored yet is "pending"; a skill with any blank or pending item gets no status until it is complete.
import { answerHash } from '../crypto.js';
import { findRoots } from './roots.js';

export const BANDS = { mastered: 80, shaky: 60 };   // ≥80 Mastered · 60–79 Shaky · <60 Gap
export const RUBRIC_WEIGHT = 2;                       // a rubric task counts like two questions

// Read a typed number answer. Accepts: 1.5 · 3/2 · 1 1/2 (mixed number) · −2 · 74,1 (decimal comma) · 1,000 ·
// 75% / 12 in / 60 mph / 85 mm / 4.5 L (units dropped) · and simple expressions: ( ) ^ √ π × ÷ + −  e.g. 2^3, √49, 3π, (2+1)/4.
// A small hand-written parser — typed text is never run as code. Returns a canonical string or null.
export function canonNum(x) {
  if (x === null || x === undefined) return null;
  let s = String(x).trim().toLowerCase()
    .replace(/[−–—]/g, '-').replace(/[×·]/g, '*').replace(/÷/g, '/').replace(/²/g, '^2').replace(/³/g, '^3')
    .replace(/^\$/, '').replace(/\s*(gourdes?|goud|khz|hz|hertz|kcal|kilocalories?|cm\^2|m\^2|km\^2|ft\^2|in\^2|cm\^3|m\^3|in\^3|ft\^3|oz|ounces?|minutes?|min|hours?|h|ml|mm|mg|l|cm²|cm³|in²|in³|sq\.? ?in|sq\.? ?ft|square (inches|feet)|cubic (inches|feet)|cm|m\/s|km\/h|km|mph|miles?|mi|feet|foot|ft|inches|inch|in|lbs?|pounds?|kg|gallons?|gal|litres?|liters?|°[cf]?|%|degrees?|kwh|kilojoules?|kj|joules?|j|watts?|w|amps?|amperes?|a|ohms?|ω|volts?|g|s|pa|v|m|m\/s\^2|n\/m\^2|n\/cm\^2|n\*m|n m|nm|newtons?|n)$/i, '');
  s = s.replace(/^\s*(?:[a-z]\s*=|≈|about|approx\.?|answer:?)\s*/i, '');   // x = 7, ≈ 3.14, about 12
  s = s.replace(/(^|[^\d.])0,(\d+)/g, '$10.$2');   // 0,875 → 0.875: after a leading 0 the comma is always a decimal comma (French answers)
  s = s.replace(/(\d),(\d{1,2}|\d{4,})(?!\d)/g, '$1.$2');   // 74,1 → 74.1 and 4,8×10^7 → 4.8×10^7 (a group of exactly 3 digits, as in 1,000, stays a thousands separator)
  s = s.replace(/,(?=\d{3}(\D|$))/g, '');
  const mixed = s.trim().match(/^(-?)(\d+)\s+(\d+)\s*\/\s*(\d+)$/);          // 4 1/2 → 4.5 (spaces matter here)
  let v;
  if (mixed) { if (+mixed[4] === 0) return null; v = (+mixed[2] + +mixed[3] / +mixed[4]) * (mixed[1] ? -1 : 1); }
  else v = evalMath(s.replace(/\s+/g, ''));
  if (v === null || !Number.isFinite(v)) return null;
  return String(+v.toFixed(6));
}

function evalMath(src) {
  let i = 0;
  const peek = () => src[i], eat = (c) => (src[i] === c ? (i++, true) : false);
  const isAtomStart = (c) => c !== undefined && (/[\d.(π√]/.test(c) || src.startsWith('pi', i) || src.startsWith('sqrt', i));
  function expr() { let v = term(); while (v !== null && (peek() === '+' || peek() === '-')) { const op = src[i++], r = term(); if (r === null) return null; v = op === '+' ? v + r : v - r; } return v; }
  function term() {
    let v = unary();
    while (v !== null) {
      if (peek() === '*' || peek() === '/') { const op = src[i++], r = unary(); if (r === null || (op === '/' && r === 0)) return null; v = op === '*' ? v * r : v / r; }
      else if (isAtomStart(peek())) { const r = power(); if (r === null) return null; v *= r; }   // implicit: 3π, 2(4), 2√9
      else break;
    }
    return v;
  }
  function unary() { if (eat('-')) { const v = unary(); return v === null ? null : -v; } if (eat('+')) return unary(); return power(); }
  function power() { const b = atom(); if (b === null) return null; if (eat('^')) { const e = unary(); return e === null ? null : Math.pow(b, e); } return b; }
  function atom() {
    if (eat('(')) { const v = expr(); return eat(')') ? v : null; }
    if (eat('π') || (src.startsWith('pi', i) && (i += 2))) return Math.PI;
    if (eat('√') || (src.startsWith('sqrt', i) && (i += 4))) { const v = power(); return v === null || v < 0 ? null : Math.sqrt(v); }
    const m = /^(\d+\.?\d*|\.\d+)/.exec(src.slice(i)); if (!m) return null; i += m[0].length; return parseFloat(m[0]);
  }
  if (!src) return null;
  const v = expr();
  return i === src.length ? v : null;
}

// Saved when a question's time ran out with nothing typed: counts as a wrong answer (not blank, not pending).
export const TIMEUP = '⏱ time up';
export function isBlank(v) { return v === undefined || v === null || (typeof v === 'string' && v.trim() === ''); }

export function statusOf(pct) { return pct >= BANDS.mastered ? 'mastered' : pct >= BANDS.shaky ? 'shaky' : 'gap'; }

// Typing is measured, not marked: words per minute + accuracy → band.
export function typingResult(t) {
  if (!t || !t.wpm) return null;
  const { wpm, acc } = t;
  const status = wpm >= 35 && acc >= 95 ? 'mastered' : wpm >= 25 && acc >= 90 ? 'shaky' : 'gap';
  return { status, wpm, acc };
}

// Score one item. resp = student response; rub = {criterion: score} entered by the parent.
export async function scoreItem(salt, it, resp, rub) {
  if (resp === TIMEUP) return { id: it.id, skill: it.skill, state: 'wrong', earned: 0, max: it.type === 'mc' || it.type === 'num' ? 1 : it.rubric ? RUBRIC_WEIGHT : 1, timeUp: true };
  if (it.type === 'mc' || it.type === 'num') {
    if (isBlank(resp)) return { id: it.id, skill: it.skill, state: 'blank', earned: null, max: 1 };
    const val = it.type === 'num' ? canonNum(resp) : String(resp);
    const ok = val !== null && it.h.includes(await answerHash(salt, it.id, val));
    return { id: it.id, skill: it.skill, state: ok ? 'correct' : 'wrong', earned: ok ? 1 : 0, max: 1 };
  }
  if (it.type === 'typing') {
    const r = typingResult(resp);
    return r ? { id: it.id, skill: it.skill, state: 'measured', typing: r, earned: null, max: 0 } : { id: it.id, skill: it.skill, state: 'blank', earned: null, max: 0 };
  }
  // rubric items (task, text, essay, speak)
  if (isBlank(resp) && !(resp && resp.audio)) return { id: it.id, skill: it.skill, state: 'blank', earned: null, max: RUBRIC_WEIGHT };
  const total = it.rubric.reduce((a, [, m]) => a + m, 0);
  if (!rub || it.rubric.some(([c]) => typeof rub[c] !== 'number')) return { id: it.id, skill: it.skill, state: 'pending', earned: null, max: RUBRIC_WEIGHT };
  const got = it.rubric.reduce((a, [c, m]) => a + Math.max(0, Math.min(m, rub[c])), 0);
  return { id: it.id, skill: it.skill, state: 'scored', earned: (got / total) * RUBRIC_WEIGHT, max: RUBRIC_WEIGHT, rubric: { got, total } };
}

export async function scoreItems(salt, items, responses = {}, rubrics = {}) {
  return Promise.all(items.map((it) => scoreItem(salt, it, responses[it.id], rubrics[it.id])));
}

// Aggregate item scores into skills.
export const MIN_FOR_MASTERY = 3;   // questions on a skill before a baseline score can say "mastered"
export function bySkill(scored) {
  const out = {};
  for (const s of scored) {
    const k = (out[s.skill] ||= { skill: s.skill, earned: 0, max: 0, answered: 0, blanks: 0, pending: 0, items: [] });
    k.items.push(s.id);
    if (s.state === 'blank') k.blanks++;
    else if (s.state === 'pending') k.pending++;
    else if (s.state === 'measured') { k.typing = s.typing; k.answered++; }
    else { k.earned += s.earned; k.max += s.max; k.answered++; }
  }
  for (const k of Object.values(out)) {
    k.pct = k.max ? Math.round((k.earned / k.max) * 100) : null;
    if (k.typing) k.status = k.typing.status;
    else if (k.blanks) k.status = 'incomplete';
    else if (k.pending) k.status = 'pending';
    else k.status = statusOf(k.pct);
    // too few questions to call it mastered: a mastered score on fewer than 3 questions only "looks solid"
    if (k.status === 'mastered' && k.answered < MIN_FOR_MASTERY) k.status = 'likely';
  }
  return out;
}

// "check": a 2-question skill scored 1 of 2. One slip should not decide a Gap, so the student is offered
// a 4-question re-check; the combined result (6 questions) then gives the real status.
// a 2-question skill with 1 of 2 (could be a slip) or 2 of 2 (too few to call mastered) gets a 4-question re-check
export function isCheck(k, rechecks) { return !!rechecks?.[k.skill] && k.max === 2 && !k.blanks && !k.pending && ((k.status === 'gap' && k.earned === 1) || (k.status === 'likely' && k.earned === 2)); }

export function subjectSummary(skills) {
  const list = Object.values(skills), n = (st) => list.filter((k) => k.status === st).length;
  const scored = list.filter((k) => ['mastered', 'likely', 'shaky', 'gap'].includes(k.status));
  const earned = list.reduce((a, k) => a + (k.status === 'incomplete' || k.status === 'pending' ? 0 : k.earned), 0);
  const max = list.reduce((a, k) => a + (k.status === 'incomplete' || k.status === 'pending' ? 0 : k.max), 0);
  return {
    skills: list.length, mastered: n('mastered'), likely: n('likely'), shaky: n('shaky'), gap: n('gap'), check: n('check'), incomplete: n('incomplete'), pending: n('pending'),
    pct: max ? Math.round((earned / max) * 100) : null,
    complete: n('incomplete') + n('pending') + n('check') === 0,
    stretchEligible: scored.length > 0 && n('incomplete') === 0 && (n('mastered') + n('likely')) / list.length >= 0.75,   // offering harder questions is low-stakes
  };
}

// Which 6th-grade follow-up sets are needed (one per pre6 family of each Gap skill).
export function followupsNeeded(skills, skillIndex) {
  const need = {};
  for (const k of Object.values(skills)) if (k.status === 'gap' && skillIndex[k.skill]?.pre6) (need[skillIndex[k.skill].pre6] ||= []).push(k.skill);
  return need;
}

// Root gap: if the 6th-grade family is also below 60 %, the gap starts at grade 6.
export function rootGaps(skills, followupSkills, skillIndex) {
  const roots = {};
  for (const k of Object.values(skills)) {
    if (k.status !== 'gap') continue;
    const fam = skillIndex[k.skill]?.pre6, f = fam && followupSkills[fam];
    roots[k.skill] = !f ? { startsAt: 'unknown', note: 'follow-up check not taken yet' }
      : f.status === 'incomplete' ? { startsAt: 'unknown', note: 'follow-up check incomplete' }
      : f.pct < BANDS.shaky ? { startsAt: 'grade 6', family: fam, pct: f.pct } : { startsAt: 'grade 7', family: fam, pct: f.pct };
  }
  return roots;
}

// Repair plan: place every Gap/Shaky 7th skill right before the first 8th-grade lesson that needs it.
// curriculum.lessons: [{week, day, subject, skills8:[...]}] in teaching order (weeks 2..9).
export function repairPlan(skills, roots, skillmap, curriculum, rootSearch = null) {
  const needers = {};
  for (const s of Object.values(skillmap.grade8).flat()) for (const n of s.needs || []) (needers[n] ||= []).push(s.id);
  const plan = [];
  for (const k of Object.values(skills)) {
    if (k.status !== 'gap' && k.status !== 'shaky' && k.status !== 'check') continue;
    if (k.status === 'check' && k.earned === k.max) continue;           // 2 of 2 waiting for confirmation: nothing to repair   // "check" gets a review slot until the re-check confirms it
    const targets = needers[k.skill] || [];
    const first = curriculum.lessons.find((l) => l.skills8.some((s) => targets.includes(s)));
    const kind = k.status === 'gap' ? 'repair' : 'review';
    const base = { skill: k.skill, status: k.status, kind, pct: k.pct, root: roots[k.skill]?.startsAt || null };
    if (!first) { plan.push({ ...base, fixFirst: rootSearch?.perSkill?.[k.skill]?.weak || [], week: null, day: null, beforeLesson: null, sessions: kind === 'repair' ? 3 : 1, note: 'no 8th-grade lesson in weeks 2–36 depends on it: schedule as a standalone review slot' }); continue; }
    // with a finished root search: 3 sessions on the skill itself + 1 per weak earlier skill underneath (max 8)
    const rs = rootSearch?.perSkill?.[k.skill], fixFirst = rs?.weak || [];
    const sessions = kind !== 'repair' ? 1 : rs && !rs.pending ? Math.min(8, 3 + fixFirst.length) : (roots[k.skill]?.startsAt === 'grade 6' ? 4 : 3);
    // repair sessions occupy the warm-up slots of the days immediately before the lesson
    // walk back from the lesson day (earliest allowed: week 1 day 5, after the test); if there is no room
    // (lessons in week 2), the remaining sessions become warm-ups on the following days of that same week.
    const slots = [];
    let w = first.week, d = first.day;
    while (slots.length < sessions && (w > 1 || d >= 5)) { slots.unshift({ week: w, day: d, when: 'before' }); d--; if (d < 1) { w--; d = 5; } }
    for (let dd = first.day + 1; slots.length < sessions && dd <= 5; dd++) slots.push({ week: first.week, day: dd, when: 'alongside' });
    plan.push({ ...base, fixFirst, beforeLesson: `${first.subject} W${first.week}D${first.day}`, needs: first.skills8.filter((s) => targets.includes(s)), week: first.week, day: first.day, sessions, slots });
  }
  return plan.sort((a, b) => (a.week ?? 99) - (b.week ?? 99) || (a.day ?? 9) - (b.day ?? 9));
}

// Full baseline: sections + responses + parent rubric scores → report pieces.
export async function scoreBaseline(tests, responses, rubrics, skillmap, curriculum, extra = {}) {
  const idx = Object.fromEntries(Object.values(skillmap.grade7).flat().map((s) => [s.id, s]));
  const subjects = {}, allSkills = {};
  // a main section only counts once it was submitted (extra.sections = baseline.sections); answers saved while a
  // section is still in progress are ignored, so its skills stay "incomplete" rather than scored early
  const finished = (id) => !extra.sections || !!extra.sections[id]?.submittedAt;
  for (const sec of tests.sections) {
    // after a reset the student answers an alternate version: score whichever version has answers (the newest one)
    let items = sec.items;
    for (const f of Object.values(tests.forms?.[sec.id] || {})) if (f.items.some((it) => !isBlank(responses[it.id]))) items = f.items;
    // a question the parent voided (e.g. a listening question the phone could not play) counts neither for nor against
    items = items.filter((it) => !extra.voided?.[it.id]);
    const scored = await scoreItems(tests.salt, items, finished(sec.id) ? responses : {}, finished(sec.id) ? rubrics : {});
    const sk = bySkill(scored);
    const sub = (subjects[sec.subject] ||= { skills: {}, items: [] });
    Object.assign(sub.skills, sk); sub.items.push(...scored); Object.assign(allSkills, sk);
  }
  // re-checks: merge 4 more questions into each 2-question skill that scored 1 of 2
  const recheckNeed = {}, rc = tests.rechecks || {};
  for (const [subj, s] of Object.entries(subjects)) for (const k of Object.values(s.skills)) {
    if (!isCheck(k, rc)) continue;
    const items = rc[k.skill].filter((it) => !extra.voided?.[it.id]);
    if (!items.some((it) => !isBlank(responses[it.id]))) { k.status = 'check'; (recheckNeed[subj] ||= []).push(k.skill); continue; }
    const extraK = bySkill(await scoreItems(tests.salt, items, responses, rubrics))[k.skill];
    k.earned += extraK.earned; k.max += extraK.max; k.answered += extraK.answered; k.blanks += extraK.blanks; k.items.push(...extraK.items); k.rechecked = true;
    k.pct = Math.round((k.earned / k.max) * 100);
    k.status = k.blanks ? 'incomplete' : statusOf(k.pct);
  }
  for (const s of Object.values(subjects)) s.summary = subjectSummary(s.skills);
  // follow-ups
  const mapped = tests.rootmap?.skills || {};
  const rootSearch = tests.roots ? await findRoots(tests, Object.values(allSkills).filter((k) => k.status === 'gap' && mapped[k.skill]).map((k) => k.skill), responses) : null;
  const fuNeed = followupsNeeded(Object.fromEntries(Object.entries(allSkills).filter(([id]) => !(rootSearch && mapped[id]))), idx), fuSkills = {};
  for (const fam of Object.keys(fuNeed)) {
    const items = tests.followups[fam] || [];
    const answered = items.some((it) => !isBlank(responses[it.id]));
    if (answered) Object.assign(fuSkills, bySkill(await scoreItems(tests.salt, items, responses, rubrics)));
  }
  const roots = rootGaps(allSkills, fuSkills, idx);
  if (rootSearch) for (const [sk, p] of Object.entries(rootSearch.perSkill)) roots[sk] = { startsAt: p.startsAt, via: 'root finder', fixFirst: p.weak, ...(p.pending ? { note: 'root finder not finished' } : {}) };
  // stretch (8th grade) only for eligible subjects that were attempted
  const stretch = {};
  for (const [subj, s] of Object.entries(subjects)) {
    const items = tests.stretch[subj]; if (!items || !s.summary.stretchEligible) continue;
    if (!items.some((it) => !isBlank(responses[it.id]))) { stretch[subj] = { offered: true, taken: false }; continue; }
    const sc = await scoreItems(tests.salt, items, responses, rubrics);
    const correct = sc.filter((x) => x.state === 'correct').length, answered = sc.filter((x) => x.state !== 'blank').length;
    stretch[subj] = { offered: true, taken: true, correct, answered, total: items.length, skills8: bySkill(sc) };
  }
  const repair = repairPlan(allSkills, roots, skillmap, curriculum, rootSearch);
  const strengths = Object.values(allSkills).filter((k) => k.status === 'mastered' && k.pct === 100).map((k) => k.skill);
  const flags = [];
  for (const k of Object.values(allSkills)) {
    if (k.status === 'incomplete') flags.push({ skill: k.skill, msg: `${k.blanks} blank answer(s): no status given — not guessed` });
    if (k.status === 'pending') flags.push({ skill: k.skill, msg: 'rubric not scored by parent yet' });
    if (k.status === 'check') flags.push({ skill: k.skill, msg: k.earned === k.max ? '2 of 2 right — too few questions to call mastered; a 4-question re-check is waiting' : '1 of 2 questions wrong — a 4-question re-check is waiting for the student' });
  }
  return { at: extra.at || new Date().toISOString(), subjects, skills: allSkills, recheckNeed, rootSearch, followupNeed: fuNeed, followupSkills: fuSkills, roots, stretch, repair, strengths, flags };
}
