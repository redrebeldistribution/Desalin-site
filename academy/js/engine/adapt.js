// Module 2 — Today's Plan + feedback + adaptation engine. Every change is logged with its reason.
import { f0Unit, f0DoneDate, f0Key, struggling } from './verbs.js';
import { MOVE_SUBJECTS, moveOn, lessonDay } from './moveon.js';
import { PLAN_SUBJECTS, usesMap, mapBlock, planGrade, programGrade, hasLengua, PROGRAM_GRADE } from './grades.js';
export const RULES = {
  RETEACH: 'mastery check under 70% → reteach in a new way next day',
  ADVANCE: 'over 90% twice in a row → advance and add a harder challenge',
  REFORMAT: 'interest under 3 → change the context or format',
  LIGHT: 'low mood several days in a row → lighter day + flag for the parent',
};
// Minimum standards: the plan adapts HOW he learns (format, level, hooks, order) to what works for him,
// but never goes below these. The Academy follows combined international standards (owner, Dec 3 and Dec 11 2026),
// so the length of the day follows the international benchmark: the OECD average of compulsory instruction time —
// about 919 hours a year in lower secondary (grades 7–9) and 799 in primary, over about 184–186 school days
// (OECD, Education at a Glance 2019 and 2025) — about 5 hours a day in lower secondary and 4.3 in primary.
// The parent's own setting (hours per day) can only make the day longer.
export const OECD_DAY = { primary: Math.round(799 / 186 * 60 / 5) * 5, lowerSecondary: Math.round(919 / 184 * 60 / 5) * 5, upperSecondary: Math.round(919 / 183 * 60 / 5) * 5 };
export const dayFloor = (grade) => (grade >= 10 ? OECD_DAY.upperSecondary : grade >= 7 ? OECD_DAY.lowerSecondary : OECD_DAY.primary);
export const FLOORS = {
  dayMinutes: 270,                                  // legacy default (4.5 h); the real floor is dayFloor(grade) below, lighter days included
  core: ['math', 'english', 'science', 'world', 'lengua'],   // every school day, never dropped ('lengua' = Spanish
                                                    // language arts, only for a Spanish speaker, who also keeps 'english' as a second language)
  coreMinutes: 30,                                  // per core subject
  checkItems: 4,                                    // questions in each daily mastery check
  lightDaysPer7: 1,                                 // at most one lighter day in any 7 days
};
const FORMATS = ['worked examples', 'video', 'project', 'game', 'debate', 'build', 'story', 'experiment'];
// Share of the day by subject (sums ≈ 1). Spanish only on its 3 days; minutes are redistributed otherwise.
// Time per subject (owner, Dec 11 2026: base it on psychology, not on one state's rules). Learning research does not
// prescribe minutes per subject; it says how the time should be used. What the plan applies from it:
//  - practice testing and distributed practice are the two most effective techniques (Dunlosky et al., 2013): every
//    block starts with spaced retrieval (engine/review.js: questions from about 1 day, 1 week and 1 month ago) and ends
//    with a check, with feedback;
//  - sustained attention on demanding work rarely lasts beyond about 25 minutes: blocks are split into focus rounds
//    of about 25 minutes with a short movement break (engine/review.js);
//  - difficulty matched to skill keeps engagement (flow theory): Go deeper when a check is easy and fast.
// Shares: math and language arts get the most time because they are cumulative and practised daily (about 2 focus
// rounds each); science and world studies about 1½–2 rounds; each language a short daily round (frequent short
// practice suits vocabulary — the spacing effect); AI Studio, money and movement one short round. The length of the day is
// the international (OECD) average school day for the level — see FLOORS above — not a learning-science figure.
// Bible, Art, Music, Health and Computers (owner, Dec 15 2026, same day length): Bible every day and short; Art, Music
// and Health take turns in one daily slot (about one focus round); Computers a short round three days a week
// (content/curriculum/specials.json names the days and each week's lesson).
const SHARE = { math: 0.2, english: 0.2, lengua: 0.2, french: 0.09, science: 0.17, world: 0.17, spanish: 0.07, studio: 0.07, finance: 0.05, movement: 0.07, bible: 0.05, art: 0.09, music: 0.09, health: 0.09, computers: 0.05 };
export const SPECIALS = ['bible', 'art', 'music', 'health', 'computers'];
// a new subject appears in the day only when this week's lesson is written (never an empty "being written" card)
function specialReady(cur, ctx, k, week) {
  const ids = cur.specials?.weeks?.find((w) => w.week === week)?.[k];
  return !!ids?.length && ids.some((id) => !ctx.lessons || ctx.lessons.skills?.[id]);   // a second lesson that is still being written waits; the first is taught
}
const BLOCK_PARTS = [['warmup', 0.12], ['core', 0.38], ['practice', 0.25], ['stretch', 0.13], ['check', 0.12]];

export function newAdaptState() {
  return Object.fromEntries(Object.keys(SHARE).map((s) => [s, { level: 'core', format: 'worked examples', reteach: null, streak90: 0, hookIdx: 0 }]));
}

// school-day counter from the student's schedule (days of week chosen at onboarding)
export function schoolDayIndex(startISO, dateISO, days) {
  const start = new Date(startISO + 'T12:00:00'), end = new Date(dateISO + 'T12:00:00');
  if (end < start) return -1;
  let n = 0;
  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) if (days.includes(d.getDay())) n++;
  return days.includes(end.getDay()) ? n : -1;    // -1 = not a school day
}
export function weekDay(index) { return { week: Math.floor((index - 1) / 5) + 1, day: ((index - 1) % 5) + 1 }; }

// a repair session for today: which of the skill's sessions it is (slot) out of how many (slots), so the repair
// lesson can walk the root chain from the lowest grade up (engine/repair.js pickRepairLesson)
function repairEntry(r, week, day) {
  const slot = (r.slots || []).findIndex((x) => x.week === week && x.day === day);
  return { skill: r.skill, kind: r.kind, root: r.root, fixFirst: r.fixFirst || [], slot: Math.max(0, slot), slots: (r.slots || []).length || 1 };
}
// ctx (optional): { k12: content/k12/skills.json, lessons: content/lessons/index.json }. Without it, a subject taught
// from the K–12 map gets its grade but no skill yet (the app always passes it).
export function buildPlan(rec, cur, dateISO, ctx = {}) {
  const s = rec.settings, prof = rec.profile, st = (rec.adapt ||= newAdaptState());
  const idx = schoolDayIndex(rec.startDate, dateISO, s.schedule.days);
  if (idx < 1) return { date: dateISO, schoolDay: false };
  const { week, day } = weekDay(idx);
  const light = !!rec.lightNext && rec.lightNext === dateISO;
  // a lighter day keeps the full time but swaps the stretch for review (difficulty eases, discipline does not)
  const floor = dayFloor(programGrade(rec));
  let total = Math.max(floor, Math.round(s.schedule.hoursPerDay * 60));
  const plan = { date: dateISO, schoolDay: true, index: idx, week, day, light, minutes: total, blocks: [], choice: null, notes: [] };
  if (light) plan.notes.push('Lighter day: same time, more review and no stretch challenge (see adaptation log).');
  if (s.schedule.hoursPerDay * 60 < floor) plan.notes.push(`Day raised to ${+(floor / 60).toFixed(2)} hours (the international average school day for this level, OECD).`);
  if (week === 1) {
    plan.week1 = cur.week1.find((d) => d.day === day)?.blocks || [];
    plan.repair = (rec.baseline?.repair || []).filter((r) => r.slots?.some((x) => x.week === 1 && x.day === day)).map((r) => repairEntry(r, 1, day));
    return plan;
  }
  const OL = cur.outline?.find((o) => o.week === week);
  // each core subject's grade (engine/grades.js); a subject away from grade 8 is taught from the K–12 map
  const onMap = (k) => PLAN_SUBJECTS.includes(k) && usesMap(rec, k, ctx);
  for (const k of ['math', 'english', 'science', 'world']) { const g = planGrade(rec, k).grade;
    if (g !== PROGRAM_GRADE && !onMap(k)) plan.notes.push(`${k}: placed at grade ${g}; the grade-${g} lessons are not written yet, so the 8th-grade course continues for this subject.`); }
  const young = programGrade(rec) < PROGRAM_GRADE;   // below 8th grade: no 8th-grade weeks, stretch, studio or finance units
  if (young) plan.notes.push('Below 8th grade: lessons come from the K–12 map for each subject\'s grade; the 8th-grade weeks, stretch challenges, AI Studio and money units are not in the daily plan.');
  if (!cur.weeks.find((w) => w.week === week) && !OL && ['math', 'english', 'science', 'world'].some((k) => !onMap(k))) plan.notes.push(`Week ${week}: beyond the written weeks and the outline — no curated lessons yet.`);

  const W = cur.weeks.find((w) => w.week === week);
  const spanishDay = [1, 3, 5].includes(day) && s.languages.spanish?.track;
  const subjects = Object.keys(SHARE).filter((k) => (k !== 'spanish' || spanishDay) && (k !== 'french' || s.languages.french?.track) && (k !== 'finance' || [2, 4].includes(day))
    && (k !== 'lengua' || hasLengua(s)) && (!young || (k !== 'studio' && k !== 'finance'))
    && (!SPECIALS.includes(k) || (!young && (cur.specials?.days?.[k] || []).includes(day) && specialReady(cur, ctx, k, week))));
  const frF0 = s.languages.french?.track && frenchTrack(rec) === 'F0';
  const share = (k) => (k === 'french' && frF0 ? 0.14 : SHARE[k]);   // foundations: about 40 min of French a day instead of 25
  const shareSum = subjects.reduce((a, k) => a + share(k), 0);
  const focus = prof?.focus?.minutes || 25;

  for (const subj of subjects) {
    const mins = Math.max(FLOORS.core.includes(subj) ? FLOORS.coreMinutes : 10, Math.round((share(subj) / shareSum) * total / 5) * 5);
    const a = (st[subj] ||= { level: 'core', format: 'worked examples', reteach: null, streak90: 0, hookIdx: 0 });
    const block = { subject: subj, minutes: mins, level: a.level, format: a.format, parts: [] };
    const src = W && (W[subj === 'studio' ? 'ai' : subj] || null);
    if (SPECIALS.includes(subj)) {   // its curated lesson for this week (content/lessons/<skill>.json); never invented
      block.skills8 = cur.specials.weeks.find((w) => w.week === week)[subj].filter((id) => !ctx.lessons || ctx.lessons.skills?.[id]); block.curated = true;
    } else if (subj === 'movement') { block.parts.push({ part: 'core', minutes: mins, text: W?.health?.routine || OL?.health?.routine || '20 minutes of movement' }); plan.blocks.push(block); continue; }
    if (SPECIALS.includes(subj)) { /* lesson set above */ } else if (subj === 'french' || subj === 'spanish') {
      let lvl = subj === 'french' ? frenchTrack(rec) : spanishTrack(rec), unitWeek = week;
      if (subj === 'french' && lvl === 'F0') {
        const f = f0Unit(rec, cur.languages.french?.F0);
        if (f.done) lvl = 'A1';
        else { unitWeek = f.unit; block.unit = f.unit; block.skills8 = [f0Key(f.unit)]; block.curated = false; if (f.review) block.f0review = true;
          plan.notes.push(`French foundations unit ${f.unit}${f.review ? ' (review while the next unit is written)' : ''}: the unit stays until its check is mastered (90%+ on 3 days).`); }
      }
      if (subj === 'french' && lvl === 'A1' && f0DoneDate(rec)) unitWeek = Math.min(36, 2 + Math.floor(Math.max(0, schoolDayIndex(f0DoneDate(rec), dateISO, s.schedule.days) - 1) / 5));   // A1 starts at its first unit after the foundations
      const L = cur.languages[subj]?.[lvl]?.find?.((x) => x.week === unitWeek);
      block.track = lvl; block.lesson = L ? { theme: L.theme, grammar: L.grammar, vocab: L.vocab, listen: L.listen, speak: L.speak, write: L.write } : { ref: 'learn:fr:lang:lfr' + Math.min(8, week - 1) };
    } else if (onMap(subj)) {
      // K–12 map: today's skill at this subject's grade; curated lesson when written, never an invented one
      block.k12 = ctx.k12 ? mapBlock(rec, ctx.k12, ctx.lessons, subj, idx) : { ...planGrade(rec, subj), skill: null };
      if (block.k12.lesson) { block.curated = true; block.skills8 = [block.k12.lesson]; }
    } else if (src) {
      block.title = src.title; block.skills8 = src.skills8; block.core = src.core;
      const dd = src.days?.find((x) => x.day === day);
      if (dd) { block.focus = dd.focus; block.world = dd.world; }
      if (src.experiment && day === 2) block.experiment = src.experiment;
      if (src.task) block.task = src.task;
      if (src.stretch && !light) { const i = (day - 1 + (a.level === 'advanced' ? 1 : 0)) % src.stretch.length; block.stretch = src.stretch[i]; if (a.level === 'advanced' && src.stretch[i + 1]) block.stretchExtra = src.stretch[(i + 1) % src.stretch.length]; }
    } else if (OL?.[subj === 'studio' ? 'ai' : subj]) {
      block.skills8 = OL[subj === 'studio' ? 'ai' : subj]; block.curated = true;   // lesson text comes from content/lessons/<skill>.json
    }
    // understood lessons are not taught again: the next lesson of the course takes their place (engine/moveon.js)
    const mv = MOVE_SUBJECTS.includes(subj) && !young && !block.k12 && ctx.lessons && block.skills8?.length ? moveOn(rec, cur, ctx.lessons, subj, block.skills8, week, dateISO) : null;
    if (mv) {
      block.skills8 = mv.skills; block.movedOn = mv.from;
      if (mv.ahead) { for (const k of ['title', 'core', 'focus', 'world', 'experiment', 'task', 'stretch', 'stretchExtra']) delete block[k]; block.curated = true; block.lessonDay = lessonDay(rec, mv.skills[0], dateISO); }
    }
    // hook from the Learner Profile (rotates daily)
    const hk = prof?.hooks?.[subj === 'french' || subj === 'spanish' ? 'languages' : subj === 'lengua' ? 'english' : subj];
    if (hk?.length) { block.hook = hk[(a.hookIdx + day) % hk.length]; }
    // reteach and repair
    if (a.reteach) { block.reteach = a.reteach; block.notes = [`Reteach of ${a.reteach.topic} using ${a.format}`]; }
    const rp = (rec.baseline?.repair || []).filter((r) => r.slots?.some((x) => x.week === week && x.day === day) && subjOf(r.skill) === subj);
    if (rp.length) block.repair = rp.map((r) => repairEntry(r, week, day));
    // split into parts, chunked to the focus span
    // a K–12 map block has no stretch challenge: that time goes to practice
    const parts = block.k12 ? BLOCK_PARTS.filter(([p]) => p !== 'stretch').map(([p, f]) => [p, p === 'practice' ? f + 0.13 : f]) : BLOCK_PARTS;
    for (const [p, f] of parts) block.parts.push({ part: p, minutes: Math.max(3, Math.round(mins * f)) });
    // the parts must add up to the block's minutes (rounding used to give 56 for a 55-minute block): adjust the core part
    let drift = block.parts.reduce((a, x) => a + x.minutes, 0) - mins;
    const core = block.parts.find((x) => x.part === 'core') || block.parts[0];
    if (drift < 0) core.minutes -= drift;
    while (drift > 0) { const big = block.parts.reduce((m, x) => (x.minutes > m.minutes ? x : m)); if (big.minutes <= 2) break; big.minutes--; drift--; }
    if (mins > focus) block.breakAfter = focus;
    plan.blocks.push(block);
  }
  // world connection + interest hook guaranteed; one real choice every day
  let order = ['order', 'format', 'stretch', 'topic'][(idx - 1) % 4];
  if (order === 'stretch' && young) order = 'order';   // below 8th grade there is no stretch challenge to pick
  plan.choice = order === 'order' ? { kind: 'order', text: 'Choose the order of your subjects today.' }
    : order === 'format' ? { kind: 'format', subject: plan.blocks[0]?.subject, options: FORMATS.slice(0, 4), text: 'Pick how you want to learn the first lesson.' }
    : order === 'stretch' ? { kind: 'stretch', text: 'Pick any one stretch challenge as your "boss level".' }
    : { kind: 'topic', text: 'Choose the hook topic for today\'s writing or project.' };
  // cadence
  if (day === 5) plan.cadence = ['Friday review quiz', 'Portfolio pick', '10-minute student–parent check-in'];
  if (isLastSchoolDayOfMonth(dateISO, s.schedule.days)) (plan.cadence ||= []).push('Monthly cumulative test (every subject)');
  if (idx % 60 === 0) (plan.cadence ||= []).push('Quarterly re-test + interest, motivation and wellbeing re-check');
  return plan;
}

export function subjOf(skill) {
  const p = skill.split('.')[0];
  return { M7: 'math', M8: 'math', E7: 'english', E8: 'english', S7: 'science', S8: 'science', W7: 'world', W8: 'world', FR: 'french', ES: 'spanish', D7: 'studio', F8: 'finance', AI8: 'studio', H8: 'movement', BI8: 'bible', AR8: 'art', MU8: 'music', HL8: 'health', CS8: 'computers', EF8: 'finance' }[p] || 'math';
}

// Spanish: A1 track until the baseline shows A1 or better, then A2 (Spanish A2 units written Dec 8, 2026).
export function spanishTrack(rec) {
  const c = rec.settings?.languages?.spanish?.confirmed;
  return c && c !== 'pre-A1' ? 'A2' : 'A1';
}
// French level (owner, Dec 11 2026: start from the basics when the student is below beginner, and pay attention):
// the parent's choice (settings.languages.french.level: F0 foundations, A1, A2, B1) wins; otherwise no result or
// pre-A1 → F0 foundations; a student whose last 3 French checks average under 70% goes back to the foundations
// until they are mastered. After the foundations: A1.
export function frenchTrack(rec) {
  const L = rec.settings?.languages?.french || {};
  if (L.level) return L.level;
  const c = L.confirmed;
  if (!c || c === 'pre-A1') return f0DoneDate(rec) ? 'A1' : 'F0';
  if (struggling(rec, 'french') && !f0DoneDate(rec)) return 'F0';
  return c === 'A1' ? 'A2' : 'B1';
}

function isLastSchoolDayOfMonth(iso, days) {
  const d = new Date(iso + 'T12:00:00'), m = d.getMonth();
  for (let n = new Date(d); ; ) { n.setDate(n.getDate() + 1); if (n.getMonth() !== m) return true; if (days.includes(n.getDay())) return false; }
}

// Apply the end-of-day feedback + mastery checks. Returns the list of changes (also appended to rec.adaptLog).
// results: {subject: {check: % or null}}, feedback: {subjects: {subject: {difficulty, interest}}, mood 1–5, confused, more, boring}
export function applyDay(rec, dateISO, results, feedback, nextSchoolDayISO) {
  const st = (rec.adapt ||= newAdaptState()), changes = [];
  const log = (rule, subject, from, to, reason) => { const c = { date: dateISO, rule, subject, from, to, reason }; changes.push(c); rec.adaptLog.push(c); };
  for (const [subj, r] of Object.entries(results || {})) {
    const a = st[subj]; if (!a || typeof r.check !== 'number') continue;   // no check = no change (never guessed)
    if (r.check < 70) {
      const from = a.format, to = nextFormat(a.format, feedback?.subjects?.[subj]?.preferred);
      a.reteach = { topic: r.topic || subj, since: dateISO }; a.format = to; a.streak90 = 0;
      log('RETEACH', subj, from, to, `mastery check ${r.check}% (< 70%) on ${r.topic || subj}`);
    } else {
      if (a.reteach) { log('RETEACH', subj, 'reteach', 'cleared', `reteach passed with ${r.check}%`); a.reteach = null; }
      a.streak90 = r.check > 90 ? a.streak90 + 1 : 0;
      if (a.streak90 >= 2) {
        const from = a.level; a.level = 'advanced'; a.streak90 = 0;
        log('ADVANCE', subj, from, 'advanced', `mastery check over 90% twice in a row (latest ${r.check}%): harder challenge added`);
      }
    }
  }
  for (const [subj, f] of Object.entries(feedback?.subjects || {})) {
    const a = st[subj]; if (!a || typeof f.interest !== 'number') continue;
    if (f.interest < 3) {
      const from = a.format, to = nextFormat(a.format, f.preferred);
      a.format = to; a.hookIdx++;
      log('REFORMAT', subj, `${from} / hook ${a.hookIdx - 1}`, `${to} / hook ${a.hookIdx}`, `interest ${f.interest}/5 (< 3)${feedback.boring ? ` — "boring": ${String(feedback.boring).slice(0, 80)}` : ''}`);
    }
  }
  // mood: last 3 school days with feedback all ≤ 2 → lighter next day + flag
  const moods = rec.days.filter((d) => typeof d.feedback?.mood === 'number').map((d) => d.feedback.mood);
  if (typeof feedback?.mood === 'number') moods.push(feedback.mood);
  if (moods.length >= 3 && moods.slice(-3).every((m) => m <= 2) && nextSchoolDayISO && rec.lightNext !== nextSchoolDayISO) {
    const recent = (rec.lightDays || []).filter((d) => (Date.parse(nextSchoolDayISO) - Date.parse(d)) / 86400000 < 7);
    if (recent.length >= FLOORS.lightDaysPer7) {
      rec.flags.push({ date: dateISO, kind: 'wellbeing', msg: 'Low mood again, but a lighter day was already given this week, so tomorrow stays a normal day (minimum standard). Please talk with him.' });
      log('LIGHT', 'all', 'normal day', 'normal day (kept)', `mood ${moods.slice(-3).join(', ')}, but only ${FLOORS.lightDaysPer7} lighter day per 7 days`);
    } else {
      rec.lightNext = nextSchoolDayISO; (rec.lightDays ||= []).push(nextSchoolDayISO);
      rec.flags.push({ date: dateISO, kind: 'wellbeing', msg: 'Low mood reported 3 school days in a row. Tomorrow is a lighter day (same time, more review, no stretch). Please check in kindly.' });
      log('LIGHT', 'all', 'normal day', 'lighter day (same minutes, review instead of stretch)', `mood ${moods.slice(-3).join(', ')} on the last 3 days`);
    }
  }
  return changes;
}

function nextFormat(cur, preferred) {
  if (preferred && FORMATS.includes(preferred) && preferred !== cur) return preferred;
  return FORMATS[(FORMATS.indexOf(cur) + 1) % FORMATS.length];
}

// Weekly student–parent check-in prompts generated from the week's data.
export function checkinPrompts(rec, week) {
  const days = rec.days.filter((d) => d.plan?.week === week);
  const out = [];
  const best = []; const hard = [];
  for (const d of days) for (const [s, r] of Object.entries(d.results || {})) { if (r.check >= 90) best.push(s); if (r.check < 70) hard.push(s); }
  if (best.length) out.push(`You scored 90%+ in ${[...new Set(best)].join(', ')}. What strategy worked?`);
  if (hard.length) out.push(`${[...new Set(hard)].join(', ')} felt hard this week. What would help next week?`);
  const more = days.map((d) => d.feedback?.more).filter(Boolean);
  if (more.length) out.push(`You asked for more of: "${more[more.length - 1]}". How should we add it?`);
  const changes = rec.adaptLog.filter((c) => days.some((d) => d.date === c.date));
  if (changes.length) out.push(`The plan changed ${changes.length} time(s) this week (see the log). Did the changes help?`);
  out.push('Which piece of work goes in the portfolio this week, and why?');
  return out;
}
