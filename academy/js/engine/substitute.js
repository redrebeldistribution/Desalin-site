// Substitute day (owner, Dec 9 2026): "so he never has an empty day in any subject; if you are working on something
// at the time, provide him with a substitute challenge." When a block has no lesson yet (a K–12 skill whose lesson is
// still being written, or a week past the written course), the student gets:
//   1. a curated, answer-checked lesson chosen from his own results in that subject — the weakest skill first (a
//      check under 90%), else a lesson not started yet at or just below his grade, else a spaced review of a
//      mastered one; never a lesson above his grade and never more than 2 grades below it; and
//   2. a substitute challenge: a typed task on the missing skill, saved for the parent.
// Nothing here invents questions: the review questions come from curated lessons, the challenge is a fixed template.
import { masteryLevel, K12_MASTERY_PCT } from './records.js';

const LESSON_SUBJECT = { math: 'math', english: 'english', lengua: 'english', science: 'science', world: 'world', studio: 'ai', finance: 'finance' };
export const lessonSubjectOf = (subj) => LESSON_SUBJECT[subj] || null;

const gradeOf = (K, id) => K?.skills?.[id.replace(/-es$/, '')]?.grade ?? 8;
const evKey = (subj, id) => (subj === 'lengua' ? 'es:' + id.replace(/-es$/, '') : id);

// rec: student record; K: K–12 map; lessons: content/lessons/index.json; grade: the block's grade; day: 1–5.
export function pickSubstitute(rec, K, lessons, subj, grade, day = 1) {
  const ls = LESSON_SUBJECT[subj]; if (!ls || !lessons?.skills) return null;
  const es = subj === 'lengua';
  const cands = Object.entries(lessons.skills)
    .filter(([id, v]) => v.subject === ls && id.endsWith('-es') === es)
    .map(([id]) => ({ id, grade: gradeOf(K, id), ev: rec?.mastery?.[evKey(subj, id)]?.evidence || [] }))
    .filter((c) => c.grade <= grade && c.grade >= grade - 2);
  if (!cands.length) return null;
  const last = (c) => c.ev[c.ev.length - 1];
  const mastered = (c) => c.ev.length && masteryLevel(c.ev, K12_MASTERY_PCT) === 'mastered';
  const weak = cands.filter((c) => c.ev.length && !mastered(c)).sort((a, b) => last(a).pct - last(b).pct || b.grade - a.grade);
  const fresh = cands.filter((c) => !c.ev.length).sort((a, b) => b.grade - a.grade || a.id.localeCompare(b.id));
  const done = cands.filter(mastered).sort((a, b) => (last(a).date < last(b).date ? -1 : 1));
  const [pick, reason] = weak.length ? [weak[0], 'weak'] : fresh.length ? [fresh[0], 'new'] : [done[(day - 1) % done.length], 'review'];
  return { lesson: pick.id, skill: evKey(subj, pick.id), grade: pick.grade, reason };
}

// The substitute challenge: a typed task on the skill that has no lesson yet. {s} = the skill's name.
const CH = {
  math: ['Make up 3 problems about “{s}” — one easy, one medium, one hard — and solve each one step by step. Then check them with your parent.',
    'Invente 3 problèmes sur « {s} » — un facile, un moyen, un difficile — et résous chacun étape par étape. Vérifie-les ensuite avec ton parent.',
    'Envante 3 pwoblèm sou « {s} » — youn fasil, youn mwayen, youn difisil — epi rezoud chak etap pa etap. Apre sa verifye yo ak paran ou.',
    'Inventa 3 problemas sobre «{s}» — uno fácil, uno medio y uno difícil — y resuelve cada uno paso a paso. Luego revísalos con tu padre o tu madre.'],
  english: ['Find a page in a book at home that shows “{s}”. Copy one short example, then explain in 4–5 sentences, in your own words, how it works and why the writer used it.',
    'Trouve dans un livre à la maison une page qui montre « {s} ». Recopie un court exemple, puis explique en 4–5 phrases, avec tes mots, comment cela fonctionne et pourquoi l\'auteur l\'a utilisé.',
    'Chèche nan yon liv lakay ou yon paj ki montre « {s} ». Kopye yon ti egzanp, epi esplike nan 4–5 fraz, ak pwòp mo pa w, kijan sa mache ak poukisa otè a sèvi avè l.',
    'Busca en un libro de casa una página que muestre «{s}». Copia un ejemplo corto y explica en 4 o 5 oraciones, con tus palabras, cómo funciona y por qué el autor lo usó.'],
  science: ['Investigate “{s}” with your parent, using a book at home or something you can safely observe. Type: three facts you found, one question you still have, and one place you see it in everyday life.',
    'Étudie « {s} » avec ton parent, à l\'aide d\'un livre ou de quelque chose que tu peux observer sans danger. Écris : trois faits trouvés, une question qui te reste, et un endroit où tu le vois dans la vie de tous les jours.',
    'Fè rechèch sou « {s} » ak paran ou, nan yon liv oswa sou yon bagay ou ka obsève san danje. Ekri: twa fè ou jwenn, yon kesyon ou toujou genyen, ak yon kote ou wè sa nan lavi chak jou.',
    'Investiga «{s}» con tu padre o tu madre, con un libro de casa o algo que puedas observar sin peligro. Escribe: tres datos que encontraste, una pregunta que todavía tienes y un lugar donde lo ves en la vida diaria.'],
  world: ['Explore “{s}” with your parent, using a book or a map at home. Type: who, where and when; two things that changed because of it; and one link to Haiti or to where you live.',
    'Explore « {s} » avec ton parent, à l\'aide d\'un livre ou d\'une carte. Écris : qui, où et quand ; deux choses qui ont changé à cause de cela ; et un lien avec Haïti ou avec l\'endroit où tu vis.',
    'Eksplore « {s} » ak paran ou, nan yon liv oswa yon kat lakay ou. Ekri: kiyès, ki kote ak kilè; de bagay ki chanje akoz sa; ak yon lyen ak Ayiti oswa ak kote w rete a.',
    'Explora «{s}» con tu padre o tu madre, con un libro o un mapa de casa. Escribe: quién, dónde y cuándo; dos cosas que cambiaron por eso; y una relación con Haití o con el lugar donde vives.'],
  ai: ['Plan a small project about “{s}”: the goal, the steps, the tools inside the Academy you would use, and one way to check that the result is honest and correct.',
    'Prépare un petit projet sur « {s} » : le but, les étapes, les outils de l\'Académie que tu utiliserais, et une façon de vérifier que le résultat est honnête et juste.',
    'Planifye yon ti pwojè sou « {s} »: objektif la, etap yo, zouti nan Akademi an ou ta sèvi, ak yon fason pou verifye rezilta a onèt e kòrèk.',
    'Planea un pequeño proyecto sobre «{s}»: el objetivo, los pasos, las herramientas de la Academia que usarías y una forma de comprobar que el resultado es honesto y correcto.'],
  finance: ['Use your family\'s real or a made-up weekly budget to explain “{s}”: list the numbers, show your calculation, and write one decision the numbers help you make.',
    'Avec un budget de la semaine (réel ou inventé), explique « {s} » : liste les nombres, montre ton calcul et écris une décision que ces nombres t\'aident à prendre.',
    'Avèk yon bidjè semèn nan (vre oswa envante), esplike « {s} »: bay chif yo, montre kalkil ou, epi ekri yon desizyon chif yo ede w pran.',
    'Con un presupuesto semanal (real o inventado), explica «{s}»: escribe los números, muestra tu cálculo y una decisión que esos números te ayudan a tomar.'],
};
export function challengeText(subj, skillName, li) {
  const t = CH[LESSON_SUBJECT[subj] || subj] || CH.science;
  return t[li].replace('{s}', skillName || '');
}

// Does this planned block need the substitute? (owner, Dec 9 2026: never an empty day.) True for a K–12 skill whose
// lesson is not written yet, for a block with no lesson source at all, and for an outline week (weeks 6–36) whose
// curated lessons are not written yet — the year is planned ahead of the lessons, which are written in the order the
// student reaches them. Returns the 8th-grade skill ids still waiting for their lesson in `missing8`.
export function needsSubstitute(b, lessons, weekSrc) {
  if (['french', 'spanish', 'movement'].includes(b.subject)) return { need: false, missing8: [] };
  if (b.k12) return { need: !b.curated, missing8: [] };
  if (b.curated && b.skills8?.length) {
    const missing8 = b.skills8.filter((id) => !lessons?.skills?.[id]);
    return { need: missing8.length === b.skills8.length, missing8 };
  }
  return { need: !b.core?.length && !weekSrc, missing8: [] };
}

// "Go deeper" (owner, Dec 11 2026: "when he finishes a lesson way too fast add more challenging material so he can
// learn better and feel challenged"). A block counts as finished too fast when the mastery check is 80%+ and the
// student used less than half of the subject's planned minutes. The extra material is harder, never invented:
// the lesson's own advanced part when written, then a curated lesson ABOVE the current one in the same subject —
// an upcoming lesson of his grade not started yet, or one up to 2 grades higher — never one already mastered.
export const FAST_SHARE = 0.5, FAST_MIN_CHECK = 80;
export function finishedTooFast(minutesUsed, minutesPlanned, check) {
  return check != null && check >= FAST_MIN_CHECK && minutesPlanned > 0 && minutesUsed < minutesPlanned * FAST_SHARE;
}
export function pickChallenge(rec, K, lessons, subj, grade, current = [], day = 1, upcoming = []) {
  const ls = LESSON_SUBJECT[subj]; if (!ls || !lessons?.skills) return null;
  const es = subj === 'lengua', cur = new Set(current);
  const cands = Object.entries(lessons.skills)
    .filter(([id, v]) => v.subject === ls && id.endsWith('-es') === es && !cur.has(id))
    .map(([id]) => ({ id, grade: gradeOf(K, id), ev: rec?.mastery?.[evKey(subj, id)]?.evidence || [] }))
    .filter((c) => c.grade >= grade && c.grade <= grade + 2 && !(c.ev.length && masteryLevel(c.ev, K12_MASTERY_PCT) === 'mastered'));
  if (!cands.length) return null;
  const next = upcoming.map((id) => cands.find((c) => c.id === id && !c.ev.length)).find(Boolean);   // the course's next lesson
  if (next) return { lesson: next.id, skill: evKey(subj, next.id), grade: next.grade, upcoming: true };
  // not started first, then the same grade before higher grades (the next thing he would meet), stable by id
  cands.sort((a, b) => (a.ev.length > 0) - (b.ev.length > 0) || a.grade - b.grade || a.id.localeCompare(b.id));
  const c = cands[(day - 1) % Math.min(cands.length, 3)];
  return { lesson: c.id, skill: evKey(subj, c.id), grade: c.grade };
}
