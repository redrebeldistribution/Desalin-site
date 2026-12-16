// Effort before the check (owner, Dec 15 2026: "Jake is still going through lessons really fast" — then: "I don't want
// him to just sit looking at the screen if he is done just give him more material, if he understands the subject there
// is no need to spend minimum time if we can give him more challenge and check understanding").
// No waiting anywhere. What is required is work, not minutes:
// 1. The mastery check opens once the student has tried every practice question (feedback with ✓) — practice before
//    testing (Dunlosky et al. 2013) instead of skipping straight to the check. No minimum time.
// 2. Rapid guessing: answers given faster than a question can be read are a known sign of no effort (Wise & Kong 2005,
//    response-time effort). If most check answers come within a few seconds of each other, that check does not count
//    and other questions appear at once. A second rushed attempt counts, marked "rushed" for the parent.
// After the check, engine/timeontask.js keeps giving graded rounds of harder material (or more practice) — more work,
// never an idle wait.
export const RAPID_SEC = 6, RAPID_SHARE = 0.6;

/** What still blocks the check: { practiceLeft, open }. */
export function gate(res, practiceIds) {
  const tried = new Set(res?.tried || []);
  const practiceLeft = res?.practiceOk ? 0 : practiceIds.filter((id) => !tried.has(id)).length;   // met once = met (a retake changes the question set)
  return { practiceLeft, open: practiceLeft === 0 };
}

// Fairness (owner, Dec 16 2026: "Sometimes the app tells student he answered too fast when it's questions being repeated
// or multiple choice answers"): a question the student has seen before is recall, not guessing, so it is never counted;
// and the time allowed depends on how much there is to read (question + options at a fast 6 words a second, between
// 1.5 and 6 seconds), so a short multiple-choice question answered quickly is not "too fast".
export const minSeconds = (words) => Math.min(RAPID_SEC, Math.max(1.5, (words || 0) / 6));
export const wordCount = (...texts) => texts.flat().join(' ').split(/\s+/).filter(Boolean).length;

/** answers: [{ at: ms, words, seen }]. Rushed when at least 3 new (unseen) questions were answered and most of them
 *  came faster than they could be read. */
export function rushed(openedAt, answers) {
  const t = answers.filter((a) => Number.isFinite(a?.at)).sort((a, b) => a.at - b.at);
  let prev = openedAt, fresh = 0, fast = 0;
  for (const a of t) {
    if (!a.seen) { fresh++; if ((a.at - prev) / 1000 < minSeconds(a.words)) fast++; }
    prev = a.at;
  }
  return fresh >= 3 && fast / fresh >= RAPID_SHARE;
}
