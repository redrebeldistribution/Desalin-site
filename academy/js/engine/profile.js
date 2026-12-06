// Learner Profile (Module 0). Understand, don't label: behaviour (what the student chooses and sticks with)
// counts more than self-report; no learning styles, no types, no diagnoses. Patterns are noted for the parent.
const mean = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : null);
const choiceDone = (d) => (Array.isArray(d.choice?.done) ? d.choice.done : []);   // older records hold `true` here
const median = (a) => { if (!a.length) return null; const s = [...a].sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
const rev = (v, sign) => (sign < 0 ? 6 - v : v);

export const SUBJECT_KEYS = ['math', 'english', 'science', 'world', 'languages', 'studio', 'finance'];

function scale(items, answers) {           // items: [key, sign, en, fr]; answers indexed by item index
  const by = {};
  items.forEach(([k, sign], i) => { const v = answers?.[i]; if (typeof v === 'number') (by[k] ||= []).push(rev(v, sign)); });
  return Object.fromEntries(Object.entries(by).map(([k, v]) => [k, +mean(v).toFixed(2)]));
}

// Interest ranking: ratings (self-report) + mentions in the interview + choice-task behaviour (weighted highest).
export function rankInterests(d, hooks) {
  const score = {}, why = {};
  const add = (k, v, r) => { if (!hooks.interests[k]) return; score[k] = (score[k] || 0) + v; (why[k] ||= []).push(r); };
  for (const [k, v] of Object.entries(d.interests?.ratings || {})) add(k, v, `rated ${v}/5`);
  const text = Object.values(d.interview?.answers || {}).join(' ').toLowerCase();
  const words = { space: /space|planet|star|nasa|rocket/, cars: /car|engine|motor|truck/, music: /music|song|kompa|rap|sing|guitar|drum/, business: /business|sell|money|shop|entrepreneur/, animals: /animal|dog|cat|horse|goat|bird/, sports: /sport|football|soccer|basket|run|athlet/, fashion: /fashion|clothes|design|style/, games: /game|minecraft|roblox|fortnite|fifa|play/, history: /history|dessalines|revolution|ancient|king|empire/, tech: /code|coding|computer|tech|robot|program|app/, art: /draw|paint|art|sketch/, cooking: /cook|food|recipe|bake/, nature: /nature|tree|garden|ocean|environment|climate/, film: /video|youtube|film|movie|tiktok|channel/ };
  for (const [k, re] of Object.entries(words)) { const n = (text.match(new RegExp(re.source, 'g')) || []).length; if (n) add(k, Math.min(3, n) * 1.5, `mentioned ${n}× in interview`); }
  const taskToInterest = { build: 'tech', write: 'film', puzzle: 'games', video: 'film', experiment: 'nature' };
  for (const t of choiceDone(d)) { const k = t.interest || taskToInterest[t.id]; if (k) add(k, (t.minutes >= 15 ? 3 : 1) + (t.rating >= 4 ? 2 : 0), `chose "${t.id}" task, ${t.minutes} min, rated ${t.rating}/5`); }
  return Object.entries(score).sort((a, b) => b[1] - a[1]).map(([k, s]) => ({ id: k, label: hooks.interests[k].label, score: +s.toFixed(1), evidence: why[k] }));
}

export function riasecCode(answers, items) {
  const by = {};
  items.forEach(([L], i) => { const v = answers?.[i]; if (typeof v === 'number') by[L] = (by[L] || 0) + v; });
  const ranked = Object.entries(by).sort((a, b) => b[1] - a[1]);
  return ranked.length >= 3 ? { code: ranked.slice(0, 3).map(([L]) => L).join(''), scores: by } : null;
}

const SDT_STRATEGY = {
  autonomy: 'Give a real choice every day (topic, format, order or challenge level) and explain the "why" of each task.',
  competence: 'Small visible wins: shorter mastery checks, worked examples first, specific feedback on strategy and effort, progress bars.',
  relatedness: 'Connect work to family, culture and real audiences: weekly show-and-tell, AI Studio videos for younger kids, parent check-ins.',
};

export function buildProfile(d, disc, hooks, baseline) {
  const prof = { at: new Date().toISOString(), version: (d._v || 0) + 1, missing: [] };
  const miss = (k) => prof.missing.push(k);

  prof.interests = rankInterests(d, hooks); if (!prof.interests.length) miss('interests');
  const ri = disc.activities.find((a) => a.id === 'interests').riasec;
  prof.riasec = d.interests?.onet || riasecCode(d.interests?.riasec, ri); if (!prof.riasec) miss('riasec');
  prof.strengths = d.strengths?.top5?.length === 5 ? d.strengths.top5 : null; if (!prof.strengths) miss('VIA top 5');

  const mot = disc.activities.find((a) => a.id === 'motivation');
  prof.sdt = scale(mot.items, d.motivation?.answers);
  if (Object.keys(prof.sdt).length === 3) {
    const weakest = Object.entries(prof.sdt).sort((a, b) => a[1] - b[1])[0][0];
    prof.weakestNeed = { need: weakest, strategy: SDT_STRATEGY[weakest] };
  } else miss('motivation');

  const ms = disc.activities.find((a) => a.id === 'mindset');
  prof.mindset = scale(ms.items, d.mindset?.answers).grow ?? null;
  prof.mistakeTalk = d.mindset?.talk || null;

  // confidence vs actual baseline result, per subject
  prof.confidence = {};
  for (const s of ms.subjects) {
    const ev = d.mindset?.ev?.[s] || {};
    const actual = baseline?.subjects?.[s]?.summary?.pct ?? null;
    let note = null;
    if (typeof ev.can === 'number' && actual !== null) {
      if (ev.can <= 2 && actual >= 80) note = 'Low confidence, strong skill — needs encouragement and evidence of success.';
      else if (ev.can >= 4 && actual < 60) note = 'High confidence, skills still developing — gentle reality checks with clear feedback.';
    }
    prof.confidence[s] = { can: ev.can ?? null, worth: ev.worth ?? null, actualPct: actual, note };
  }

  const hb = disc.activities.find((a) => a.id === 'habits');
  prof.habits = scale(hb.items, d.habits?.answers);
  // focus span: observed sustained minutes beat self-report
  const observed = choiceDone(d).map((t) => t.minutes).filter((m) => m > 0).concat(d.observed?.focusMinutes || []);
  prof.focus = observed.length >= 2 ? { minutes: Math.max(10, Math.min(45, Math.round(median(observed)))), source: `observed median of ${observed.length} sessions` }
    : d.habits?.focusMinutes ? { minutes: d.habits.focusMinutes, source: 'self-reported (will be replaced by observed data)' } : null;
  if (!prof.focus) miss('focus span');
  prof.bestTime = d._settings?.schedule?.bestTime || null;

  const wb = disc.activities.find((a) => a.id === 'wellbeing');
  prof.wellbeing = { ...scale(wb.items, d.wellbeing?.answers), sleepHours: d.wellbeing?.sleep ?? null };

  // motivators / drains from behaviour first, then words
  const done = choiceDone(d);
  prof.motivators = [
    ...done.filter((t) => t.rating >= 4).map((t) => `"${t.id}" challenges (stayed ${t.minutes} min, rated ${t.rating}/5)`),
    ...(d.interview?.answers?.flow ? [`in their words: "${d.interview.answers.flow.slice(0, 120)}"`] : []),
  ];
  prof.drains = [
    ...done.filter((t) => t.rating <= 2).map((t) => `"${t.id}" challenges (rated ${t.rating}/5)`),
    ...(d.interview?.answers?.dislike ? [`in their words: "${d.interview.answers.dislike.slice(0, 120)}"`] : []),
  ];

  // hooks: 3 per subject from the top 3 interests
  const top = prof.interests.slice(0, 3);
  prof.hooks = Object.fromEntries(SUBJECT_KEYS.map((s) => [s, top.map((i) => ({ interest: i.id, text: hooks.interests[i.id][s] }))]));

  prof.supports = [];
  if (prof.focus && prof.focus.minutes <= 15) prof.supports.push(`Work in ${prof.focus.minutes}-minute chunks with short movement breaks.`);
  if ((prof.habits.start ?? 5) <= 2) prof.supports.push('Start each block with a 2-minute "first step" written on screen.');
  if ((prof.habits.plan ?? 5) <= 2) prof.supports.push('Show the day plan as a checklist; tick each block.');
  if ((prof.habits.frustration ?? 5) <= 2) prof.supports.push('Offer a hint ladder before showing answers; praise strategy, not speed.');
  if (prof.weakestNeed) prof.supports.push(prof.weakestNeed.strategy);

  prof.parentNotes = patterns(d, baseline, prof);
  return prof;
}

// Patterns worth a conversation — described, never labelled. Suggest a professional evaluation only if they persist.
export function patterns(d, baseline, prof) {
  const out = [];
  const sk = baseline?.skills || {};
  const pct = (ids) => { const v = ids.map((i) => sk[i]?.pct).filter((x) => typeof x === 'number'); return v.length ? mean(v) : null; };
  const reading = pct(['E7.RL1', 'E7.RL2', 'E7.RI1', 'E7.RI2', 'E7.RI3']), mathCalc = pct(['M7.NS1', 'M7.NS2', 'M7.EE2']), wordProb = pct(['M7.PS', 'M7.RP3']);
  if (reading !== null && mathCalc !== null && reading < 50 && mathCalc >= 80)
    out.push('Reading comprehension was much lower than calculation skills. Worth watching: if reading stays effortful over the next weeks, consider discussing a reading assessment with a qualified professional.');
  if (mathCalc !== null && mathCalc < 50 && reading !== null && reading >= 80)
    out.push('Number calculations were much lower than reading. If number facts stay unusually hard despite practice, a professional maths-learning assessment could help.');
  const blanksLate = d.observed?.blankRunAtEnd || 0;
  if (prof.focus && prof.focus.minutes <= 10 && (prof.habits.focus ?? 5) <= 2 && blanksLate >= 5)
    out.push('Short focus in observed work plus several unanswered questions at the end of long sections. Try shorter blocks first; if attention stays a struggle in many settings, discuss it with a doctor or psychologist.');
  if ((prof.wellbeing.stress ?? 5) <= 2 && (prof.mindset ?? 5) <= 2)
    out.push('Reported stress was high and talk about mistakes was harsh. Keep the first weeks encouraging; if worry seems persistent, talk with a trusted professional.');
  if (wordProb !== null && mathCalc !== null && wordProb < 50 && mathCalc >= 80 && reading !== null && reading < 60)
    out.push('Word problems were much harder than pure calculations, alongside lower reading — likely a reading load issue rather than maths; bar models and read-aloud can help.');
  return out;
}
