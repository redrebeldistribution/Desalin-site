// Offline: cache the app shell, content and the /learn lessons it uses. Student data lives in IndexedDB (encrypted).
const V = 'academy-v244';
<<<<<<< HEAD
const SHELL = ['./', 'index.html', 'academy.css', 'manifest.json', 'icons/icon-192.png', 'icons/icon-512.png', 'config.js', 'js/app.js', 'js/ptable.js', 'js/music.js', 'js/ui.js', 'js/crypto.js', 'js/store.js', 'js/sync.js', 'js/ai.js', 'js/capture.js',
=======
const SHELL = ['./', 'index.html', 'academy.css', 'manifest.json', 'icons/icon-192.png', 'icons/icon-512.png', 'config.js', 'js/app.js', 'js/ptable.js', 'js/ui.js', 'js/crypto.js', 'js/store.js', 'js/sync.js', 'js/ai.js', 'js/capture.js',
>>>>>>> origin/main
  'js/engine/scoring.js', 'js/engine/settings.js', 'js/engine/profile.js', 'js/engine/adapt.js', 'js/engine/records.js', 'js/engine/curriculum.js', 'js/engine/roots.js', 'js/engine/placement.js', 'js/engine/language.js', 'js/engine/grades.js', 'js/engine/substitute.js', 'js/engine/timeontask.js', 'js/engine/effort.js', 'js/engine/review.js', 'js/engine/repair.js',
  'content/skillmap.json', 'content/ptable.json', 'content/curriculum/specials.json', 'content/onboarding.json', 'content/discovery.json', 'content/hooks.json', 'content/curriculum/weeks.json', 'content/baseline/tests.json', 'content/studio/studio.json', 'content/lessons/index.json', 'content/k12/skills.json', 'content/howto.json', 'content/verbs.json', 'js/engine/verbs.js', 'js/tools.js', 'js/es.js',
  ...['math', 'lang', 'sci', 'world', 'ai', 'biz', 'proj'].flatMap((s) => ['en', 'fr', 'ht'].map((l) => `/learn/data/${l}/${s}.js`))];
self.addEventListener('install', (e) => e.waitUntil(caches.open(V).then((c) => Promise.all(SHELL.map((u) => c.add(new Request(u, { cache: 'reload' })).catch(() => null)))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;     // never cache sync/AI traffic
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then((r) => { const copy = r.clone(); caches.open(V).then((c) => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request)));
});
