// Effort before the check (owner, Dec 15 2026: "Jake is still going through lessons really fast, faster than I think a
// student need to be really learning").
// 1. The mastery check opens only after the student has tried every practice question (feedback with ✓) and spent a
//    minimum time on the lesson — practice before testing (Dunlosky et al. 2013) instead of skipping to the check.
// 2. Rapid guessing: answers given faster than a question can be read are a known sign of no effort (Wise & Kong 2005,
//    response-time effort). If most check answers come within a few seconds of each other, the check does not count;
//    after a short wait it is retaken with other questions. A second rushed attempt counts, marked "rushed" for the parent.
export const RAPID_SEC = 6, RAPID_SHARE = 0.6, RETAKE_WAIT_MIN = 3;
export const minLessonMin = (planned) => Math.min(15, Math.round((planned || 0) * 0.25));

/** What still blocks the check: { practiceLeft, minutesLeft, open }. */
export function gate(res, practiceIds, planned, now = Date.now()) {
  const tried = new Set(res?.tried || []);
  const practiceLeft = res?.practiceOk ? 0 : practiceIds.filter((id) => !tried.has(id)).length;   // met once = met (a retake changes the question set)
  const spent = res?.startedAt ? (now - new Date(res.startedAt)) / 60000 : 0;
  const waitRetake = res?.retakeAt ? Math.max(0, (new Date(res.retakeAt) - now) / 60000) : 0;
  const minutesLeft = Math.max(Math.ceil(minLessonMin(planned) - spent), Math.ceil(waitRetake), 0);
  return { practiceLeft, minutesLeft, open: practiceLeft === 0 && minutesLeft === 0 };
}

/** Seconds between answers (the first from when the check opened); rushed when most are under RAPID_SEC. */
export function rushed(openedAt, answerTimes) {
  const t = [...answerTimes].filter(Number.isFinite).sort((a, b) => a - b);
  if (t.length < 3) return false;
  let prev = openedAt, fast = 0;
  for (const x of t) { if ((x - prev) / 1000 < RAPID_SEC) fast++; prev = x; }
  return fast / t.length >= RAPID_SHARE;
}
