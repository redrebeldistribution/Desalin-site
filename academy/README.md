# Desalin Academy (`/academy`) — admin & parent guide

A private, adaptive 8th-grade homeschool program on desalin.org. Not indexed (`noindex` on every page), no trackers, no third-party code. It runs on the same free GitHub Pages hosting as the rest of the site.

## How it is built (architecture and data model)

| Piece | What it is |
|---|---|
| Hosting | Static files in this repo → GitHub Pages (free). No build step. |
| App | `academy/index.html` + plain JavaScript modules in `academy/js/`. Works offline after the first visit (service worker). Mobile-first; interface in English, French and Kreyòl (EN / FR / KR buttons; the student's choice is saved). Kreyòl strings live in `js/ht.js` and in the third column of `onboarding.json` / `discovery.json`; have a Kreyòl-speaking teacher review them. Test questions stay in their subject's language. |
| Data | Stored in the browser's IndexedDB, **encrypted** (AES-256). Each student has a random data key, locked by the student's PIN and, separately, by the parent code. The admin never holds it. |
| Records | `reg` = student numbers, status, locked keys (no names, no learning data). `v:<number>` = encrypted learning record. `id:<number>` = encrypted name record, kept apart from learning data. |
| Content | Versioned JSON in `academy/content/`: `skillmap.json` (combined international 7th/8th-grade skill map), `baseline/tests.json` (test with **hashed** answers), `curriculum/weeks.json` (weeks 1–5 in full, 6–9 outlined), `onboarding.json`, `discovery.json`, `hooks.json`, `studio/studio.json`. Lessons reuse `/learn` units. |
| Engines | `js/engine/`: `scoring.js` (Mastered / Shaky / Gap, follow-ups, repair plan), `profile.js` (Learner Profile), `adapt.js` (daily plan + adaptation rules + log), `records.js` (gradebook, mastery, benchmarks, hours, ledger, exports), `settings.js` (onboarding → settings). |
| AI | `js/ai.js`. The default is curated lessons only. A parent can turn on a free provider: Ollama on the family computer, or any OpenAI-compatible free tier. Generated lessons are shown only if they pass the skill-map check. Only the skill and the interest hook are sent, never names or answers. |
| Sync | Free-tier Supabase (project "Desalin Project", connected in `config.js`) (`supabase/schema.sql` + `js/sync.js`). It is off until `config.js` is filled in; then a student, parent or admin can use any device. The server stores only ciphertext and key-locks. Every call goes through locked-down functions; direct table access is refused. Five wrong codes lock a number for 15 minutes. Offline saves are queued and pushed when the device is back online. Edits made on two devices at once are merged, not overwritten. |

## Units

Math and everyday problems use US customary units (inches, feet, miles, pounds, gallons, °F), with regular conversion practice to and from metric. Science uses SI units, as US science classes do.

## Turning on multi-device sync (free, about 10 minutes)

1. Create a free project at supabase.com (the account belongs to the site owner).
2. In its **SQL editor**, paste and run `academy/supabase/schema.sql`.
3. In the project's API settings, copy the **Project URL** and the **publishable key** (`sb_publishable_…`; older projects call it the "anon" key) into `academy/config.js`, then commit. It is public by design. **Never use the secret key** (`sb_secret_…`) in the site.
4. Supabase pauses free projects after about a week with no database activity. During the school year daily use keeps it awake; over long breaks, open the Supabase dashboard once a week, or restore the project from the dashboard when needed (data is kept).
5. Create a one-time **admin setup token** and store only its hash, in the SQL editor: `insert into academy_init_token(token_hash) values (encode(extensions.digest('YOUR-TOKEN', 'sha256'), 'hex'));`
6. Open `/academy/#/admin`, enter the token and choose the admin passphrase. The token works once; without it nobody can claim the admin role.
7. Accounts created *before* sync was turned on stay on their device. Restore their encrypted backup on a synced device, or create new numbers.

Without sync, everything works on one device (the default).

## Admin (site owner)

1. Open `desalin.org/academy/#/admin`. Without sync, use the device the student will use; with sync, any device. Create the admin passphrase (10+ characters) the first time.
2. Click **Create student number**. You get e.g. `DA-0001` plus a one-time setup code. It is shown once, so print it or copy it for the family. You enter nothing else.
3. **Reset PIN**: gives a reset code. The new PIN also needs the parent code. Parents can also set a new PIN themselves under *Settings & AI*.
4. You see numbers, status and last activity only. Profiles, grades and answers are encrypted, and you cannot open them.

## Student (first login)

*Set up* → number + setup code → choose a 6+ digit PIN → write down the **parent code** (shown once) → the onboarding questions fill in every setting → week 1: the 4-day baseline test plus discovery activities.

**Screen sharing while learning.** The first time a student opens a lesson, test, check or activity, a screen explains (in their language) that the page will see their whole screen. The browser then asks permission, and the student chooses "Entire screen". Sharing stays on across all learning pages until they log out. The browser shows its own "sharing" indicator the whole time.
- If the student leaves their learning (another tab or app), pictures of the screen are taken about 1 second after leaving, then every 10 seconds (at most 6) until they return. On return they see a warning.
- Pictures are encrypted with the student's key, shown **only to the parent** (*Attendance & hours*), and deleted after 30 days. The parent can delete any picture earlier.
- The log also records: sharing started, sharing stopped (which asks the student to share again), sharing declined, and "not possible on this device".
- Phones and most tablets cannot share their screen from a web page. There, learning continues without pictures, the time-away log still works, and the parent's log says so.
- The parent can turn the requirement off in *Settings & AI*.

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
- Tests: `BASELINE_SRC=/path/baseline-src.mjs node --test academy/tests/*.mjs` runs the six acceptance checks. With a throwaway PostgreSQL and the `pg` package, `SYNC_TEST_PG=postgres://… node --test academy/tests/sync.integration.test.mjs` runs the multi-device checks.
- The skill-map `src` codes point at each program's framework. Check them against the current published versions before showing them to an outside school.

## Limits (honest list)

- **Sync has been tested against PostgreSQL 16 running the exact schema** (`tests/sync.integration.test.mjs`), with a small stand-in for Supabase's API. It has not yet been run against a live Supabase project; do one test student first after setup.
- **Answer keys are hashed, not secret.** A determined student with browser developer tools could try each multiple-choice option against the hash. Moving scoring to the server (now possible with sync) would close this.
- **PIN strength.** On a stolen device, a 6-digit PIN can be brute-forced offline in hours to days. Use a longer PIN, and keep the device locked.
- Curriculum is written in full for weeks 1–5. Weeks 6–9 are outlined (skills + `/learn` units). Later weeks need writing, or the AI generator with its checks.

## Curated lessons

Weeks without a full written plan (week 6 on) use curated lessons from `content/lessons/<skill>.json`, one per skill,
in English, French and Kreyòl: explanation, worked examples, a focus for each of the 5 days, 10+ practice items,
stretch problems and a task. Practice items feed the daily mastery check, and answer options are shuffled per question.

Before publishing, run `node tools/academy/build-lessons.mjs`. It refuses a lesson if any language is missing, an
option list differs between languages, a math answer does not equal its independent calculation (`calc`), or a
code snippet (`run`) does not print its answer. It then rewrites `content/lessons/index.json`.
