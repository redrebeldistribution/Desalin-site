# Desalin Academy — Android app

A Trusted Web Activity: the app opens https://desalin.org/academy/ full screen in Chrome (no address bar), so
everything in the Academy (sync, tests, read-aloud, Claude scoring) works exactly as on the website, and website
updates reach the app at once. The APK only needs rebuilding when this folder changes (icon, name, colors).

- Package: `org.desalin.academy`; signing key `keystore/academy-release.jks` (alias `academy`). The password is the
  GitHub secret `ACADEMY_KEYSTORE_PASSWORD` and is kept in the owner's private project notes. Never change the key:
  installed apps only accept updates signed with the same key.
- Domain proof: `/.well-known/assetlinks.json` on desalin.org holds the key's SHA-256 fingerprint
  `30:93:72:C2:AE:75:25:1F:09:0C:63:0A:4F:01:10:F3:7E:8E:81:C3:97:9D:CF:5A:7A:B5:7C:FB:37:3B:5D:EF`. If it is wrong
  or missing, the app still works but shows a small address bar.
- Build: GitHub Actions workflow `.github/workflows/academy-android.yml` (on changes here, or "Run workflow").
- Download: https://github.com/redrebeldistribution/Desalin-site/releases/latest/download/Desalin-Academy.apk
- Needs Chrome on the device (Android phones and Chromebooks have it).
