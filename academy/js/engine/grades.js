// Multi-grade daily plan (build plan item 3, Dec 7 2026). The owner: "build full daily lessons for the grade each
// child is placed in." Each core subject of the daily plan has its own grade:
//   1. the parent's choice for that subject (settings.gradeBySubject), else
//   2. the placement result for that subject (start grade = solid grade + 1), else
//   3. the grade entered at setup, else 8.
// A subject at grade 8 keeps the 8th-grade weekly program (content/curriculum/weeks.json) as before. Any other grade
// is taught from the K–12 skill map (content/k12/skills.json): the grade's skills in teaching order, a curated lesson
// (content/lessons/<id>.json) where one exists, and the skill named, with no lesson invented, where none exists yet.
// Language arts follow the student's PRIMARY language (engine/language.js): a Spanish speaker gets Spanish language
// arts ('lengua': the same K–12 English-arts skills, taught on Spanish texts) and English as a second language
// ('english', at the grade the English-reading placement found) every day.
import { langProfile } from './language.js';
import { parseGrade } from './placement.js';
import { masteryLevel, K12_MASTERY_PCT } from './records.js';

export const PROGRAM_GRADE = 8;                          // the grade the weekly program in weeks.json is written for
export const PLAN_SUBJECTS = ['math', 'english', 'lengua', 'science', 'world'];
const PLACEMENT_OF = { math: 'math', english: 'reading', lengua: 'esreading', science: 'science', world: 'world' };
export const MAP_SUBJECT = { math: 'math', english: 'english', lengua: 'english', science: 'science', world: 'world' };

// Spanish language arts is in the plan only for a student whose primary language is Spanish (the only primary
// language besides English with a language-arts placement bank so far).
export const hasLengua = (settings) => langProfile(settings || {}).primary === 'es';
export const planSubjects = (settings) => PLAN_SUBJECTS.filter((s) => s !== 'lengua' || hasLengua(settings));

// The student's own grade (header, stretch rules): the grade entered at setup, else 8.
export function programGrade(rec) { const g = parseGrade(rec?.settings?.grade); return g == null ? PROGRAM_GRADE : g; }

// Grade used for one plan subject, with where it came from.
export function planGrade(rec, subj) {
  const o = parseGrade(rec?.settings?.gradeBySubject?.[subj]);
  if (o != null) return { grade: o, source: 'parent' };
  const p = rec?.placement?.[PLACEMENT_OF[subj]];
  if (p?.done && Number.isFinite(p.startGrade)) return { grade: Math.max(0, Math.min(12, p.startGrade)), source: 'placement' };
  const g = parseGrade(rec?.settings?.grade);
  if (g != null) return { grade: g, source: 'setup' };
  return { grade: PROGRAM_GRADE, source: 'default' };
}
export const planGrades = (rec) => Object.fromEntries(planSubjects(rec?.settings).map((s) => [s, planGrade(rec, s)]));

// A subject is taught from the K–12 map unless it is at the 8th-grade program grade. Spanish language arts always
// comes from the map (the weekly program is written in English).
// Owner, Dec 9 2026 (Jake saw 'lesson being written' for English and world at grade 12 and science at grade 7): an
// 8th grader whose placement moved a subject to another grade keeps the written 8th-grade course for that subject
// until the K–12 lessons for that grade exist — never an empty day. Students below 8th grade are not affected.
export function mapGradeReady(K, lessons, subj, grade) {
  return gradeSkills(K, MAP_SUBJECT[subj], grade).some((s) => !!lessons?.skills?.[lessonId(subj, s.id)]);
}
export function usesMap(rec, subj, ctx) {
  if (subj === 'lengua') return true;
  const g = planGrade(rec, subj).grade;
  if (g === PROGRAM_GRADE) return false;
  if (programGrade(rec) === PROGRAM_GRADE && ctx?.k12 && ctx?.lessons && !mapGradeReady(ctx.k12, ctx.lessons, subj, g)) return false;
  return true;
}

// Where the evidence for a skill is kept: Spanish language arts separately from English (the same skill in two
// languages is two different things to master).
export const evidenceKey = (subj, skill) => (subj === 'lengua' ? 'es:' + skill : skill);
// Curated lesson id: Spanish language-arts lessons are written separately, on Spanish texts.
export const lessonId = (subj, skill) => (subj === 'lengua' ? skill + '-es' : skill);

// A skill's status for this student: baseline report, then daily mastery, then the root finder (aliases).
// Daily mastery of a K–12 skill uses the 90% rule (records.js K12_MASTERY_PCT): 'mastered' = 90%+ on 3 separate days
// across 6+ different questions; a day at 90%+ without that is 'proficient' (progress, but the lesson goes on).
export function skillStatus(rec, K, id) {
  const rep = rec?.baseline?.report?.skills?.[id]?.status; if (rep) return rep;
  const ev = rec?.mastery?.[id]?.evidence;
  const lv = ev?.length ? masteryLevel(ev, K12_MASTERY_PCT) : rec?.mastery?.[id]?.level; if (lv && lv !== 'not started') return lv;
  const rs = rec?.baseline?.report?.rootSearch;
  for (const [a, sid] of Object.entries(K?.aliases || {})) if (sid === id && rs?.nodes?.[a]) { const st = rs.nodes[a].status; return st === 'solid' ? 'mastered' : st === 'weak' ? 'gap' : st === 'incomplete' ? 'incomplete' : null; }
  return null;
}
// A K–12 lesson stays until its skill is mastered (owner, Dec 8 2026), no longer just one proficient day.
const DONE = ['mastered'];

// The grade's skills for a map subject in teaching order: a skill comes after the same-grade skills it needs;
// otherwise the map's own order.
export function gradeSkills(K, mapSubj, grade) {
  const list = Object.values(K?.skills || {}).filter((s) => s.subject === mapSubj && s.grade === grade), ids = new Set(list.map((s) => s.id));
  const out = [], seen = new Set();
  const visit = (s) => { if (seen.has(s.id)) return; seen.add(s.id); for (const n of s.needs || []) if (ids.has(n)) visit(K.skills[n]); out.push(s); };
  list.forEach(visit);
  return out;
}

// Today's skill for a subject taught from the map. Skills not yet mastered come first; among them, the first one
// with a curated lesson is taught until it is mastered (90%+ on 3 days, 6+ different questions). When no open skill has a lesson yet, the open skills take
// turns by school day so the parent sees the whole grade. When every skill is done, review rotates through them.
export function mapBlock(rec, K, lessons, subj, idx) {
  const { grade, source } = planGrade(rec, subj), mapSubj = MAP_SUBJECT[subj];
  const list = gradeSkills(K, mapSubj, grade);
  if (!list.length) return { grade, source, mapSubject: mapSubj, skill: null, total: 0, done: 0 };
  const has = (s) => !!lessons?.skills?.[lessonId(subj, s.id)];
  const status = (s) => skillStatus(rec, K, evidenceKey(subj, s.id));
  const open = list.filter((s) => !DONE.includes(status(s)));
  const n = Math.max(0, (idx || 6) - 6);              // school day 6 = first lesson day (week 1 is the test week)
  const pick = open.find(has) || (open.length ? open[n % open.length] : list[n % list.length]);
  return { grade, source, mapSubject: mapSubj, skill: pick.id, review: !open.length, lesson: has(pick) ? lessonId(subj, pick.id) : null, total: list.length, done: list.length - open.length };
}
