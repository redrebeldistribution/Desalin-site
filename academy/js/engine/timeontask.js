// Time on task (owner, Dec 15 2026: "When student is finishing work too early give him more work so he can spend
// the needed time to practice"). A subject is finished for the day when the student has used about its planned
// minutes (adapt.js: OECD day split by subject), not merely when the 5-question check is submitted.
// After the check, if time is left, the block keeps going in graded rounds of extra work:
//   check 80%+  → harder work first (the lesson's advanced part, then the next/harder curated lesson), then more practice;
//   check < 80% → more practice of today's lesson first (unused questions), then review, then harder work.
// Each round's time counts (capped, so a phone left open does not count as practice). When nothing is left to do,
// a written explanation task closes the block. Extra work is always curated, answer-checked material — never invented.
export const TIME_SHARE = 0.85;   // finishing at 85% of the planned minutes counts as on time
export const ROUND_SIZE = 6, ROUND_CAP_MIN = 20, WRITE_CAP_MIN = 15;

const mins = (a, b) => Math.max(0, (new Date(b) - new Date(a)) / 60000);

// Active time only (owner, Dec 20 2026: "I don't want him to spend time on an open screen without moving forward
// just passing time"): the page adds the seconds between the student's actions (tap, typing, scrolling); a pause
// longer than ACTIVE_GAP_SEC adds nothing, so an open screen with nobody working does not count.
export const ACTIVE_GAP_SEC = 90;
export function addActive(res, last, now = Date.now()) {
  const gap = (now - last) / 1000;
  if (gap > 0 && gap <= ACTIVE_GAP_SEC) res.active = (res.active || 0) + gap;
  return now;
}

/** Minutes used on a block today: active time when the page measured it (from Dec 20 2026), else lesson + check + rounds. */
export function minutesUsed(res) {
  if (Number.isFinite(res?.active)) return Math.floor(res.active / 60);
  if (!res?.startedAt || !res?.endedAt) return 0;
  const base = mins(res.startedAt, res.endedAt);
  return Math.round(base + (res.more?.rounds || []).reduce((a, r) => a + (r.min || 0), 0));
}
export const minutesTarget = (planned) => Math.round((planned || 0) * TIME_SHARE);
export function minutesLeft(res, planned) { return Math.max(0, minutesTarget(planned) - minutesUsed(res)); }

/** True while the check is done but the planned time is not used and the extra work is not finished. */
export function needsMore(res, planned, subject) {
  if (!res || res.check == null || !planned || subject === 'movement') return false;
  if (res.more?.done) return false;
  return minutesUsed(res) < minutesTarget(planned);
}

/** Order the extra material: harder first after a strong check, more of the same first after a weak one. */
export function extraOrder(check, harder, same) {
  const seen = new Set(), out = [];
  for (const it of check >= 80 ? harder.concat(same) : same.concat(harder)) if (it && !seen.has(it.id)) { seen.add(it.id); out.push(it); }
  return out;
}

/** The items of round k (0-based); empty when the material is used up. */
export const roundItems = (all, k) => all.slice(k * ROUND_SIZE, (k + 1) * ROUND_SIZE);

/** Record a finished round (or the written task) and close the block when the time is reached or nothing is left. */
export function addRound(res, planned, { right = 0, of = 0, written = false, now = new Date().toISOString(), left = 1 } = {}) {
  const m = (res.more ||= { rounds: [] });
  const from = m.rounds.at(-1)?.at || res.endedAt;
  const min = Math.min(written ? WRITE_CAP_MIN : ROUND_CAP_MIN, mins(from, now));
  m.rounds.push({ at: now, from, min: Math.round(min * 10) / 10, right, of, written });
  if (minutesUsed(res) >= minutesTarget(planned) || (written && left <= 0)) m.done = true;
  return { from, to: now, min };
}

// Language extra work (owner, Dec 29 2026: "sometimes student is done with nothing to do and time available sometimes
// it's stuck, last that happen in French module"): a French or Spanish unit has only 13 questions, so after the check
// the extra rounds ran out within minutes and the block closed with time left. Extra time now also draws on the
// earlier units of the same track (newest first; the unit just before is already the warm-up review) and teaches the
// next two units ahead. All curated, answer-checked unit questions.
export function langExtraUnits(units = [], n, { back = 6, forward = 2 } = {}) {
  const sorted = [...units].filter((u) => Number.isFinite(u?.week)).sort((a, b) => a.week - b.week);
  const review = sorted.filter((u) => u.week < n - 1).reverse().slice(0, back);
  const ahead = sorted.filter((u) => u.week > n).slice(0, forward);
  return { review, ahead };
}
/** Written and spoken language tasks (scored by Claude) stay on the page but never lock the check: a beginner who
 *  cannot yet write 10 words of French must not be stuck in front of a closed check. */
export const locksCheck = (it) => !(it?.type === 'write' && it.lang);
