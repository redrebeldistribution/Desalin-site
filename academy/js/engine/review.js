// Spaced retrieval (owner, Dec 11 2026: "You are using georgia instead of psychology"). The two learning techniques
// with the strongest evidence are practice testing (retrieving from memory, with feedback) and distributed practice
// (spreading reviews of the same material over time) — Dunlosky et al., 2013, Psychological Science in the Public
// Interest. The best gap before a review grows with how long the learning must last (Cepeda et al., 2008: about
// 20–40% of the retention interval for one week, 5–10% for one year). So each warm-up asks a few questions from
// lessons the student worked on about 1 day, about 1 week and about 1 month ago — three spaced reviews — before
// falling back to last week's practice.
import { lessonSubjectOf } from './substitute.js';

export const SPACING = [{ name: 'day', min: 1, max: 3 }, { name: 'week', min: 6, max: 10 }, { name: 'month', min: 25, max: 40 }];
const daysBetween = (a, b) => Math.round((new Date(b + 'T12:00:00') - new Date(a + 'T12:00:00')) / 86400000);

// For a plan subject, the curated lessons to review today: at most one per spacing tier, each chosen from the lessons
// whose skill had a check in that tier's window (the most recent check counts), skipping today's own lessons.
export function spacedLessons(rec, lessons, subj, todayISO, exclude = []) {
  const ls = lessonSubjectOf(subj); if (!ls || !lessons?.skills) return [];
  const es = subj === 'lengua', skip = new Set(exclude), out = [];
  const ids = Object.entries(lessons.skills).filter(([id, v]) => v.subject === ls && id.endsWith('-es') === es && !skip.has(id)).map(([id]) => id);
  for (const tier of SPACING) {
    const hit = ids.map((id) => {
      const key = es ? 'es:' + id.replace(/-es$/, '') : id, ev = rec?.mastery?.[key]?.evidence || [];
      const gaps = ev.map((e) => daysBetween(e.date, todayISO)).filter((g) => g >= tier.min && g <= tier.max);
      return gaps.length ? { id, gap: Math.min(...gaps) } : null;
    }).filter((x) => x && !out.some((o) => o.lesson === x.id)).sort((a, b) => a.gap - b.gap || a.id.localeCompare(b.id))[0];
    if (hit) out.push({ lesson: hit.id, tier: tier.name, gap: hit.gap });
  }
  return out;
}

// Focus rounds: sustained attention on demanding work is usually measured in minutes, rarely more than about 25
// (reviews of vigilance research; Risko et al., 2012 and later classroom studies of micro-breaks). A subject block
// is split into rounds of about 25 minutes with a 3–5 minute movement break between them.
export const ROUND_MIN = 25, BREAK_MIN = 4;
export const focusRounds = (minutes) => Math.max(1, Math.ceil((minutes || 0) / (ROUND_MIN + 5)));
