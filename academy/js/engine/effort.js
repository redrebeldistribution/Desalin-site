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

/** Seconds between answers (the first from when the check opened); rushed when most are under RAPID_SEC. */
export function rushed(openedAt, answerTimes) {
  const t = [...answerTimes].filter(Number.isFinite).sort((a, b) => a - b);
  if (t.length < 3) return false;
  let prev = openedAt, fast = 0;
  for (const x of t) { if ((x - prev) / 1000 < RAPID_SEC) fast++; prev = x; }
  return fast / t.length >= RAPID_SHARE;
}
