# Desalin Academy (`/academy`) — admin & parent guide

A private, adaptive 8th-grade homeschool program on desalin.org. Not indexed (`noindex` on every page), no trackers, no third-party code. It runs on the same free GitHub Pages hosting as the rest of the site.

## How it is built (architecture and data model)

| Piece | What it is |
|---|---|
| Hosting | Static files in this repo → GitHub Pages (free). No build step. |
| App | `academy/index.html` + plain JavaScript modules in `academy/js/`. Works offline after the first visit (service worker). Mobile-first, English/French interface. |
| Data | Stored in the browser's IndexedDB, **encrypted** (AES-256). Each student has a random data key, locked by the student's PIN and, separately, by the parent code. The admin never holds it. |
| Records | `reg` = student numbers, status, locked keys (no names, no learning data). `v:<number>` = encrypted learning record. `id:<number>` = encrypted name record, kept apart from learning data. |
| Content | Versioned JSON in `academy/content/`: `skillmap.json` (combined international 7th/8th-grade skill map), `baseline/tests.json` (test with **hashed** answers), `curriculum/weeks.json` (weeks 1–5 in full, 6–9 outlined), `onboarding.json`, `discovery.json`, `hooks.json`, `studio/studio.json`. Lessons reuse `/learn` units. |
| Engines | `js/engine/`: `scoring.js` (Mastered / Shaky / Gap, follow-ups, repair plan), `profile.js` (Learner Profile), `adapt.js` (daily plan + adaptation rules + log), `records.js` (gradebook, mastery, benchmarks, hours, ledger, exports), `settings.js` (onboarding → settings). |
| AI | `js/ai.js`. The default is curated lessons only. A parent can turn on a free provider: Ollama on the family computer, or any OpenAI-compatible free tier. Generated lessons are shown only if they pass the skill-map check. Only the skill and the interest hook are sent, never names or answers. |
| Sync | `supabase/schema.sql` + `js/sync.js` prepare free-tier Supabase sync. The server would only ever store ciphertext. **This is not yet wired into login**, so today every account lives on the device where it was set up (see "Limits"). |

## Units

Math and everyday problems use US customary units (inches, feet, miles, pounds, gallons, °F), with regular conversion practice to and from metric. Science uses SI units, as US science classes do.

## Admin (site owner)

1. Open `desalin.org/academy/#/admin` **on the device the student will use**. Create the admin passphrase (10+ characters) the first time.
2. Click **Create student number**. You get e.g. `DA-0001` plus a one-time setup code. It is shown once, so print it or copy it for the family. You enter nothing else.
3. **Reset PIN**: gives a reset code. The new PIN also needs the parent code. Parents can also set a new PIN themselves under *Settings & AI*.
4. You see numbers, status and last activity only. Profiles, grades and answers are encrypted, and you cannot open them.

## Student (first login)

*Set up* → number + setup code → choose a 6+ digit PIN → write down the **parent code** (shown once) → the onboarding questions fill in every setting → week 1: the 4-day baseline test plus discovery activities.

While a test, lesson or check is open, leaving the page (another tab or app) shows a warning on return and is logged for the parent. The student is told this on screen. Browsers cannot see what other tabs or apps show, so the log records **when and for how long**, not content.

## Parent / guardian

Log in with the student number + parent code.

- **Approvals**: confirm the details (or change them through the same questions), approve AI Studio videos, read flags (low mood, rejected AI lessons, missing data) and the weekly check-in prompts.
- **Baseline**: score the essay, tasks and the French speaking recording with the **private answer key** (sent to you separately, not in this public repo). An unscored criterion stays *pending*, never zero. Click *compute the report*, then *Release to student*.
- **Learner Profile**: interests, RIASEC, VIA strengths, motivation, confidence vs results, hooks, supports, and patterns noted (never labels).
- **Gradebook**: edit the weights (they must total 100). Every grade links to a real source. Blank means no recorded work yet.
- **Adaptation log**: every plan change, with its rule and reason.
- **Benchmarks**: ahead / at level / behind for Singapore, Cambridge, IB, France, the US and CEFR. Blank until there is evidence.
- **Attendance & hours**: timed sessions, time away from learning pages, and parent-attested offline work (description required).
- **Revenue ledger**: only you can add entries, and each needs a document (payout statement, invoice or receipt number).
- **Work to score**: lab reports and stretch work (0–4).
- **Exports**: transcript, annual progress report (add your written assessment per subject) and quarterly report card. Print → *Save as PDF*. Also grades, attendance and ledger CSVs.

## Back up (weekly)

*Exports → Download encrypted backup.* The file can only be opened with the PIN or the parent code. Keep copies off the device (USB key, family cloud drive). If the browser data is cleared or the device is lost, this file is the only way to restore. **If both the PIN and the parent code are lost, the data cannot be recovered**; that is the price of real privacy.

## Maintaining content

- Edit the JSON files in `academy/content/` and commit. Each has a `version`.
- Baseline test: the plaintext source with answers lives **outside the repo** (`baseline-src.mjs`). Rebuild with `node tools/academy/build-baseline.mjs /path/baseline-src.mjs /path/answer-key.md`. It fails if any 7th-grade skill has fewer than 2 items.
- Tests: `BASELINE_SRC=/path/baseline-src.mjs node --test academy/tests/*.mjs` runs the six acceptance checks.
- The skill-map `src` codes point at each program's framework. Check them against the current published versions before showing them to an outside school.

## Limits (honest list)

- **One device per account until sync is wired.** The schema and client are written, but login does not yet pull from Supabase. Next step: connect `academy_pull` and `academy_push` in the login and activation flows, then test against a real free Supabase project.
- **Answer keys are hashed, not secret.** A determined student with browser developer tools could try each multiple-choice option against the hash. Server-side scoring is only possible once sync exists.
- **PIN strength.** On a stolen device, a 6-digit PIN can be brute-forced offline in hours to days. Use a longer PIN, and keep the device locked.
- Curriculum is written in full for weeks 1–5. Weeks 6–9 are outlined (skills + `/learn` units). Later weeks need writing, or the AI generator with its checks.
