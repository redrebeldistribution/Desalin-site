# Desalin Academy — Android app

A native Android app (since build 2, Dec 2026; before that a Trusted Web Activity). It shows
https://desalin.org/academy/ in Android's WebView, so every website update reaches the app at once, and adds what a
phone browser cannot do (app/src/main/java/org/desalin/academy/):

- **Screen capture while learning** (`CaptureService`): when a lesson or test needs screen sharing (parent setting
  "Screen sharing while learning"), Android asks the student to allow recording (whole screen only on Android 14+),
  shows its recording icon, and the app shows a notification. Pictures are taken only while the student is away from
  the Academy during a learning page — after 1 s, then every 10 s, at most 6 — kept in memory only, and handed to the
  page (`takeShots`), which encrypts them with the student's key for the parent (deleted after 30 days). Same rules as
  on a computer (`academy/js/capture.js`).
- **Read-aloud** with the phone's TextToSpeech (a WebView has no speechSynthesis); "Open voice settings" button.
- **Downloads** (exports go to Downloads/Desalin Academy), **printing**, **file chooser**, **microphone** for spoken
  answers (asked only when needed).
- Links to other sites open in the phone's browser.

The page talks to the app through `window.DesalinNative` (academy/js/capture.js, academy/js/ui.js); the app answers
through `window.__desalinNative`.

- Package: `org.desalin.academy`; signing key `keystore/academy-release.jks` (alias `academy`). The password is the
  GitHub secret `ACADEMY_KEYSTORE_PASSWORD` and is kept in the owner's private project notes. Never change the key:
  installed apps only accept updates signed with the same key (this is what lets the native app install over the
  old one).
- The app keeps its own storage (not Chrome's): after updating, sign in again; records come back from the sync.
- Build: GitHub Actions workflow `.github/workflows/academy-android.yml` (on changes here, or "Run workflow").
  A run on a branch is a test build (workflow artifact); only main publishes a release.
- Download: https://github.com/redrebeldistribution/Desalin-site/releases/latest/download/Desalin-Academy.apk
- Android 7 or newer; no Chrome needed.
