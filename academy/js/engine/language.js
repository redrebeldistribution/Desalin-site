// Each student's languages (owner, Dec 6 2026): "know when to switch based on the student's primary language and
// location, and which language you put secondary." Language arts (reading, writing, grammar) is taught and tested
// in the PRIMARY language; English is the second language for a student whose primary language is not English,
// because the Academy follows a US program; other languages the family chose come after.
//
// primary = the language the parent set (settings.primaryLang), else the home language that matches the screen language the student chose, else the home language spoken
// in the country where the student lives, else the first home language, else the screen language.
export const LANG_NAMES = { en: 'English', fr: 'Français', ht: 'Kreyòl', es: 'Español' };
export const COUNTRY_LANGS = {
  US: ['en'], CA: ['en', 'fr'], GB: ['en'], JM: ['en'], BS: ['en'], TT: ['en'],
  HT: ['ht', 'fr'], FR: ['fr'], BE: ['fr'], SN: ['fr'], CI: ['fr'],
  DO: ['es'], MX: ['es'], CU: ['es'], PR: ['es', 'en'], CO: ['es'], VE: ['es'], PE: ['es'], EC: ['es'], BO: ['es'],
  CL: ['es'], AR: ['es'], UY: ['es'], PY: ['es'], GT: ['es'], HN: ['es'], SV: ['es'], NI: ['es'], CR: ['es'], PA: ['es'], ES: ['es'],
};
const KNOWN = ['en', 'fr', 'ht', 'es'];

export function langProfile(settings = {}) {
  const home = (settings.homeLangs || []).filter((l) => KNOWN.includes(l));
  const ui = KNOWN.includes(settings.uiLang) ? settings.uiLang : null;
  const country = settings.country || null, cl = COUNTRY_LANGS[country] || [];
  let primary = (KNOWN.includes(settings.primaryLang) && settings.primaryLang) || (ui && home.includes(ui) && ui) || home.find((l) => cl.includes(l)) || home[0] || ui || cl[0] || 'en';
  // Kreyòl speakers: school language arts in Haiti is taught in French and Kreyòl; the Academy has Kreyòl screens
  // but no Kreyòl reading bank yet, so their language-arts placement uses French when French is also a home language.
  const secondary = [];
  if (primary !== 'en') secondary.push('en');
  for (const l of [...home, ...(settings.learnLangs || [])]) if (KNOWN.includes(l) && l !== primary && !secondary.includes(l)) secondary.push(l);
  return { primary, secondary, country, home, ui };
}

// Language-arts subject for a primary language. 'english' is the existing English language-arts subject.
export const LA_SUBJECT = { en: 'english', es: 'lengua', fr: 'francais', ht: 'kreyol' };
export const laSubject = (settings) => LA_SUBJECT[langProfile(settings).primary] || 'english';
export const englishIsSecond = (settings) => langProfile(settings).primary !== 'en';

// Placement subjects for this student: math, language arts in the primary language (when a bank exists), English
// reading (as a second language when the primary language is not English), science, world studies.
export function placementSubjects(settings, banks = {}) {
  const p = langProfile(settings).primary, out = ['math'];
  if (p === 'es' && banks.esreading) out.push('esreading');
  out.push('reading', 'science', 'world');
  return out.filter((s) => banks[s]);
}
