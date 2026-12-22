// Desalin Academy — single-page app (no build step, no third-party code, works offline).
import { Store, IdbKV, ROLES } from './store.js';
import { Remote } from './sync.js';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from '../config.js';
import { esc, $, $$, today, download, tag, bar, scale, bindScales, speak, speakHelp, setLang, lang, t, L, tr, subjName, LANGS, SUBJ_CTX } from './ui.js';
import { langProfile, placementSubjects, englishIsSecond, LANG_NAMES as LANG_FULL } from './engine/language.js';
import { visibleSteps, validateStep, settingsFromAnswers } from './engine/settings.js';
import { scoreBaseline, scoreItems, canonNum, isBlank, subjectSummary, TIMEUP } from './engine/scoring.js';
import { buildProfile, SUBJECT_KEYS } from './engine/profile.js';
import { buildPlan, applyDay, checkinPrompts, schoolDayIndex, FLOORS, frenchTrack, SPECIALS, subjOf } from './engine/adapt.js';
import { planGrade, planSubjects, programGrade, skillStatus, evidenceKey, PROGRAM_GRADE } from './engine/grades.js';
import { pickSubstitute, challengeText, needsSubstitute, pickChallenge, finishedTooFast } from './engine/substitute.js';
import { gate, rushed, wordCount } from './engine/effort.js';
import { needsMore, minutesUsed, minutesTarget, minutesLeft, extraOrder, roundItems, addRound, addActive, ACTIVE_GAP_SEC } from './engine/timeontask.js';
import { spacedLessons, focusRounds, ROUND_MIN, BREAK_MIN } from './engine/review.js';
import { drillItems, checkForm, recordForm, F0_TOTAL } from './engine/verbs.js';
import { pickRepairLesson } from './engine/repair.js';
import { MOVE_SUBJECTS, MOVE_PCT, nextLessons, stageAt, stageItems, spreadIndex, baseId, freshFirst, seenBefore } from './engine/moveon.js';
import { addGrade, subjectGrade, addEvidence, masteryLevel, MASTERY_PCT, benchmarks, logTime, hoursBySubject, addLedger, ledgerTotals, attendanceCSV, ledgerCSV, gradesCSV, CATEGORIES } from './engine/records.js';
import { lessonIndex, parseRef } from './engine/curriculum.js';
import { PROVIDERS, generateLesson, validateLesson, scoreWithClaude } from './ai.js';
import { ScreenWatch, captureSupported, pruneCaptures, isAndroidApp, shrinkPhoto } from './capture.js';
import { graphTool, sheetTool, circuitTool } from './tools.js';
import { ptableView, ptableSummary } from './ptable.js';
import { play as playMusic } from './music.js';
import { initWork, workBoxHtml, labFormHtml, codeItemHtml, writeItemHtml, runPending, saveWritten, essayCardHtml, bindWork, afterRender } from './work.js';
import { PL_SUBJECTS, PL_LABEL, startLevel, step as placeStep, placementFlags, gradeLabel, parseGrade, localItems } from './engine/placement.js';

const app = $('#app');
const S = { store: new Store(new IdbKV(), { remote: SUPABASE_URL ? new Remote(SUPABASE_URL, SUPABASE_ANON_KEY) : null }), session: null, admin: null, rec: null, ident: null, C: {} };
const save = async () => { if (!S.session) return; await S.store.save(S.session, S.rec); if (S.store.takeChanged()) await reloadRecord(); };
// Copy a fresher record into S.rec without replacing its objects, so code holding S.rec.baseline etc. keeps working.
function syncInto(t, src) {
  for (const k of Object.keys(t)) if (!(k in src)) delete t[k];
  for (const [k, v] of Object.entries(src)) {
    if (v && typeof v === 'object' && !Array.isArray(v) && t[k] && typeof t[k] === 'object' && !Array.isArray(t[k])) syncInto(t[k], v); else t[k] = v;
  }
}
async function reloadRecord() { const fresh = await S.store.load(S.session); if (fresh && S.rec) syncInto(S.rec, fresh); }
async function freshen() {            // other devices' edits + new site content, at most every 20 s / 10 min
  const now = Date.now();
  if (S.session && now - (S.pulledAt || 0) > 20000) { S.pulledAt = now; try { await S.store.refresh(S.session); if (S.store.takeChanged()) await reloadRecord(); } catch (e) { console.warn('refresh', e); } }
  if (now - (S.contentAt || now) > 600000) { try { await loadContent(); } catch { /* keep the copy we have */ } }
}
const go = (h) => { location.hash = h; };
const err = (e) => `<div class="err" role="alert">${esc(e.message || e)}</div>`;

async function loadContent() {
  const get = (p) => fetch(p).then((r) => { if (!r.ok) throw new Error(p); return r.json(); });
  const [skillmap, onboarding, discovery, hooks, cur, tests, studio, lessons, howto] = await Promise.all(['content/skillmap.json', 'content/onboarding.json', 'content/discovery.json', 'content/hooks.json', 'content/curriculum/weeks.json', 'content/baseline/tests.json', 'content/studio/studio.json', 'content/lessons/index.json', 'content/howto.json'].map(get));
  cur.specials = await get('content/curriculum/specials.json').catch(() => null);   // Bible, Art, Music, Health, Computers
  const essays = await get('content/essays.json').catch(() => null);   // the weekly essay prompts
  S.C = { skillmap, onboarding, discovery, hooks, cur, tests, studio, lessons, howto, essays, idx: lessonIndex(cur) }; S.contentAt = Date.now();
  // the offline lesson cache is filled by prefetchLessons() (the student's coming and review lessons, once a day) —
  // not every lesson on every start, which cost up to 12 MB of data per launch
}

// ---------- curated lessons (content/lessons/<skill>.json, written and answer-checked ahead of time) ----------
const Lx = (o) => (o == null ? '' : typeof o === 'string' ? o : lang() === 'es' && o.es != null ? o.es : L([o.en, o.fr, o.ht]));
const curatedCache = {};
// Keep the student's lessons on the phone for offline use: the next 10 school days and recent review lessons.
// Runs at most once a day, only online, one file at a time in the background (the service worker stores them).
async function prefetchLessons() {
  try {
    if (!navigator.onLine || !S.rec || !S.C?.lessons?.skills) return;
    const key = 'pf-' + S.session?.num, d0 = today();
    try { if (localStorage.getItem(key) === d0) return; } catch {}
    const ids = new Set();
    for (const day of (S.rec.days || []).slice(-30)) for (const b of day.plan?.blocks || []) (b.skills8 || []).forEach((x) => ids.add(x));
    const ctx = { k12: await k12().catch(() => null), lessons: S.C.lessons };
    let d = new Date(d0 + 'T12:00:00'), n = 0;
    while (n < 10) { const iso = d.toISOString().slice(0, 10); const p = buildPlan(S.rec, S.C.cur, iso, ctx);
      if (p?.blocks?.length) { n++; for (const b of p.blocks) { (b.skills8 || []).forEach((x) => ids.add(x)); if (b.k12?.skill) ids.add(b.k12.skill); } }
      d.setDate(d.getDate() + 1); if (d - new Date(d0) > 40 * 86400000) break; }
    const wk = buildPlan(S.rec, S.C.cur, d0, ctx)?.week || (S.rec.days || []).at(-1)?.plan?.week || 2;
    if (programGrade(S.rec) >= PROGRAM_GRADE) for (const sub of MOVE_SUBJECTS) nextLessons(S.rec, S.C.cur, S.C.lessons, sub, wk, null, [], 5).forEach((x) => ids.add(x));   // the lessons he may move on to
    for (const id of ids) if (S.C.lessons.skills[id]) { await fetch(`content/lessons/${id}.json`).catch(() => null); }
    try { localStorage.setItem(key, d0); } catch {}
  } catch { /* best effort */ }
}
async function curated(id) {
  if (!S.C.lessons?.skills?.[id]) return null;
  return (curatedCache[id] ||= fetch(`content/lessons/${id}.json`).then((r) => (r.ok ? r.json() : null)).catch(() => null));
}
const curatedTitle = (b) => (b.skills8 || []).map((id) => Lx(S.C.lessons?.skills?.[id]?.title)).filter(Boolean).join(' · ');
// Options are shuffled with a seed from the item id: the same order on every visit, but the right answer is not always first.
function seededOrder(n, seed) {
  let h = 2166136261; for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  const idx = [...Array(n).keys()];
  for (let i = n - 1; i > 0; i--) { h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0; const j = h % (i + 1); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  return idx;
}
// round-robin merge of item lists: [a1, b1, a2, b2, …]; a single list comes back unchanged
function interleave(lists) { const out = [], n = Math.max(0, ...lists.map((l) => l.length)); for (let i = 0; i < n; i++) for (const l of lists) if (i < l.length) out.push(l[i]); return out; }
// A1/A2: every lesson task is typed in the app and scored by Claude; science tasks as a CER lab report
function taskBox(les) {
  const id = `task-${les.skill}`, m = { subject: gradeSubject(subjOf(les.skill)), title: `${Lx(les.title)} — task`, prompt: Lx(les.task), kind: 'task',
    minWords: /^E8\./.test(les.skill) ? 350 : /^(W8|BI8|S8)\./.test(les.skill) ? 150 : 60,
    rubric: { 'Does every part of the task': 4, 'Accurate and specific': 4, 'Reasoning and explanation': 4, 'Clear writing': 4 } };
  return /^S\d/.test(les.skill) ? labFormHtml(id, m) : workBoxHtml(id, m);
}
function curatedItems(les) {
  return les.practice.map((p, k) => {
    const id = `les:${les.skill}${les.lang === 'es' ? '-es' : ''}:${k}`, it = { id, type: p.type, q: Lx(p.q), code: p.code, play: p.play, a: p.a, why: Lx(p.why), lang: p.lang, starter: p.starter, tests: p.tests, rubric: p.rubric, minWords: p.minWords };
    if (p.type === 'mc') { const o = Lx(p.o), ord = seededOrder(o.length, id); it.o = ord.map((i) => o[i]); it.a = ord.indexOf(p.a); }
    return it;
  });
}
function curatedHtml(les, day) {
  const D = les.days?.[(day - 1) % (les.days.length || 1)];
  return `<div class="card"><span class="tag ok">${L(['Curated lesson · answers checked', 'Leçon préparée · réponses vérifiées', 'Leson prepare · repons yo verifye'])}</span><h3>📘 ${esc(Lx(les.title))}</h3>
    ${D ? `<p><b>${t('today')}:</b> ${esc(Lx(D.focus))}</p>${D.world ? `<p>🌍 <b>${t('world')}:</b> ${esc(Lx(D.world))}</p>` : ''}` : ''}
    ${les.goals ? `<div class="small"><b>${L(['Goals', 'Objectifs', 'Objektif'])}:</b> ${Lx(les.goals).map(esc).join(' · ')}</div>` : ''}
    ${Lx(les.explain).map((p) => `<p>${esc(p)}</p>`).join('')}
    ${(les.examples || []).map((x) => `<div class="ex"><p><b>${L(['Worked example', 'Exemple corrigé', 'Egzanp rezoud'])}:</b> ${esc(Lx(x.q))}</p>${x.code ? `<pre class="codeblk"><code>${esc(x.code)}</code></pre>` : ''}<ol>${Lx(x.steps).map((st) => `<li>${esc(st)}</li>`).join('')}</ol>${x.answer ? `<p><b>${esc(Lx(x.answer))}</b></p>` : ''}</div>`).join('')}
    ${les.task ? `<div class="notice"><b>${L(['Task', 'Tâche', 'Travay'])}:</b> ${esc(Lx(les.task))}</div>${taskBox(les)}` : ''}</div>`;
}

// ---------- /learn unit loader (reuses desalin.org/learn lesson files) ----------
const learnCache = {}; let learnChain = Promise.resolve();
function loadLearn(lang_, subject) {
  const key = lang_ + ':' + subject;
  if (learnCache[key]) return Promise.resolve(learnCache[key]);
  learnChain = learnChain.then(() => new Promise((res, rej) => {
    window.DATA = window.DATA || {}; delete window.DATA[subject];
    const s = document.createElement('script'); s.src = `/learn/data/${lang_}/${subject}.js`;
    s.onload = () => { learnCache[key] = window.DATA[subject]; s.remove(); res(learnCache[key]); }; s.onerror = () => rej(new Error('lesson file unavailable offline: ' + s.src));
    document.head.appendChild(s);
  }));
  return learnChain;
}
async function learnUnit(ref) { const r = parseRef(ref); if (!r) return null; const d = await loadLearn(r.lang, r.subject); return d?.units.find((u) => u.id === r.id) || null; }

// ---------- header ----------
function header() {
  const who = S.session ? `${esc(S.ident?.display || S.session.num)} · ${S.session.role === 'parent' ? t('parent') : t('student')}` : S.admin ? t('admin') : '';
  const st = S.store.syncState, badge = st === 'device-only' ? '' : `<span class="small" title="sync">${st === 'synced' ? '☁️✓' : st === 'offline' ? '☁️ offline — saved on this device' : '☁️'}</span> `;
  $('#hdr-right').innerHTML = badge + `${who ? `<span class="small">${who}</span> <button class="langbtn" id="lo">${t('logout')}</button> ` : ''}${LANGS.map((l) => `<button class="langbtn" data-lang="${l}" aria-pressed="${lang() === l}" ${lang() === l ? 'style="background:#c8102e;border-color:#c8102e"' : ''}>${{ en: 'EN', fr: 'FR', ht: 'KR', es: 'ES' }[l]}</button>`).join(' ')}`;
  SUBJ_CTX.englishSecond = !!(S.session && S.rec?.settings && englishIsSecond(S.rec.settings));
  const g = S.session ? parseGrade(S.rec?.settings?.grade) : null;
  $('#tagline').textContent = t('tagline') + (g != null ? ` · ${L(['grade', 'classe', 'klas', 'grado'])} ${gradeLabel(g)}` : '');
  const ft = document.querySelector('footer'); if (ft) ft.textContent = L(['desalin.org · Academy — private, not indexed, no trackers. Data is encrypted.', 'desalin.org · Academy — privé, non indexé, sans traceurs. Données chiffrées.', 'desalin.org · Academy — prive, pa endekse, pa gen traseur. Done yo chifre.']) + (isAndroidApp() ? ` · 📱 ${L(['Android app', 'appli Android', 'aplikasyon Android', 'app Android'])} ${(() => { try { return globalThis.DesalinNative.version(); } catch { return ''; } })()}${SW.active ? ` · 🖥 ${L(['screen sharing on', 'partage d\'écran actif', 'pataj ekran aktif', 'pantalla compartida'])}` : ''}` : '');
  // The student's language belongs to the student: a parent switching their own screen language must not change it
// (it also decides the language of Claude's messages to the student).
  $$('[data-lang]').forEach((b) => b.onclick = async () => { setLang(b.dataset.lang);
    if (S.session && S.rec?.settings) { if (S.session.role === 'student') S.rec.settings.uiLang = b.dataset.lang; else (S.rec.parent ||= {}).uiLang = b.dataset.lang; await save(); }
    route(); });
  if ($('#lo')) $('#lo').onclick = () => { SW.stop(); S.session = S.rec = S.ident = S.admin = null; go('#/'); };
}


// ---------- leaving the learning page: warn the student and log it for the parent ----------
// The student is told up front. Browsers cannot see what other apps or tabs show, so we record when and how long.
const Focus = { where: null, leftAt: null };
function watchFocus(where) { Focus.where = where; SW.setLearning(true); }
function stopWatch() { Focus.where = null; Focus.leftAt = null; SW.stopAway(); SW.setLearning(false); }
const SW = new ScreenWatch();
async function addCapture(img, n, at) {
  const list = pruneCaptures(await S.store.loadCaptures(S.session));
  list.push({ id: 'c-' + Date.now().toString(36) + '-' + n, at: at || new Date().toISOString(), where: Focus.where, n, img });
  await S.store.saveCaptures(S.session, pruneCaptures(list));
}
async function onLeave() {
  if (!Focus.where || S.session?.role !== 'student' || Focus.leftAt) return;
  Focus.leftAt = Date.now(); Focus.shots = 0;
  if (SW.active) SW.startAway(async (img, n, at) => { Focus.shots++; await addCapture(img, n, at); });
}
async function onReturn() {
  if (!Focus.where || !Focus.leftAt || !S.rec) return;
  SW.stopAway();
  const seconds = Math.round((Date.now() - Focus.leftAt) / 1000); Focus.leftAt = null;
  if (seconds < 2) return;
  (S.rec.focusLog ||= []).push({ date: today(), at: new Date().toISOString(), seconds, where: Focus.where, captures: Math.max(Focus.shots || 0, SW.collected || 0) }); SW.collected = 0;
  await save();
  const box = document.createElement('div'); box.className = 'err'; box.setAttribute('role', 'alert');
  box.innerHTML = `⚠️ ${L(['You left the learning page for', 'Tu as quitté la page pendant'])} ${seconds} s. ${L(['This is recorded and your parent can see it. Stay on this page until you finish.', 'C\'est enregistré et ton parent peut le voir. Reste sur cette page jusqu\'à la fin.'])}`;
  app.prepend(box); box.scrollIntoView({ block: 'center' });
}
document.addEventListener('visibilitychange', () => (document.hidden ? onLeave() : onReturn()));
addEventListener('blur', onLeave); addEventListener('focus', onReturn);
const watchNotice = () => `<p class="notice small">👁 ${L(['While you work here, leaving this page (another tab or app) is recorded for your parent.', 'Pendant ce travail, quitter cette page (autre onglet ou appli) est enregistré pour ton parent.'])}</p>`;

const LEARN = ['student', 'test', 'block', 'lesson', 'discover', 'feedback', 'studio', 'report'];
// ---------- routes ----------
async function route() {
  header(); stopWatch(); S.stopActive?.();   // the active-time clock runs only on its subject page
  const [path, ...rest] = location.hash.replace(/^#\/?/, '').split('/');
  const arg = decodeURIComponent(rest.join('/'));
  if (!LEARN.includes(path) || S.session?.role !== 'student') SW.stop();
  const needStudent = ['student', 'test', 'discover', 'block', 'lesson', 'feedback', 'studio', 'report', 'onboard'];
  if (needStudent.includes(path) && !S.session) return go('#/');
  if (path === 'parent' && S.session?.role !== 'parent') return go('#/');
  if (path === 'ptable' && !S.session) return go('#/');
  try {
    await freshen();
    const V = { '': home, setup, onboard, student, test, discover, block, lesson, feedback, studio, report, notes, howto, parent, admin, ptable }[path] || home;
    await V(arg);
  } catch (e) { console.error(e); app.innerHTML = err(e); }
  app.focus();
}

// ---------- periodic table (js/ptable.js): explore, a guided tour with real-world examples, and a check ----------
async function ptable(arg) {
  const parentView = S.session.role === 'parent';
  await ptableView({ app, rec: S.rec, save, canSave: !parentView, back: () => go(parentView ? '#/parent/grades' : '#/student') }, ['explore', 'learn', 'check'].includes(arg) ? arg : 'explore');
}
// Science lessons about atoms, elements and chemical change link to it.
const PT_SKILLS = /^S8\.(MAT|RXN)$|^S[6-9]\.(MAT|RXN|CHEM|ATOM)|^S1[0-2]\./;
function ptableLink(b) {
  const sk = [...(b.skills8 || []), b.k12?.skill || ''].join(' ') + ' ' + (b.title || '');
  if (b.subject !== 'science' || !(PT_SKILLS.test((b.skills8 || [])[0] || '') || /atom|element|periodic|chemical/i.test(sk))) return '';
  return `<div class="card c"><p>🧪 ${L(['Use the periodic table for this lesson: tap any element to see what it is and where it is used.', 'Utilise le tableau périodique pour cette leçon : touche un élément pour voir ce que c\'est et à quoi il sert.', 'Sèvi ak tablo peryodik la pou leson sa a: tape nenpòt eleman pou wè sa l ye ak kote yo itilize l.', 'Usa la tabla periódica en esta lección: toca cualquier elemento para ver qué es y para qué se usa.'])}</p><a class="btn sm" href="#/ptable">${L(['Open the periodic table', 'Ouvrir le tableau périodique', 'Louvri tablo peryodik la', 'Abrir la tabla periódica'])}</a></div>`;
}
function ptableStudentCard() {
  const P = ptableSummary(S.rec), g = programGrade(S.rec);
  if (g < 6 && !P) return '';
  const last = P?.last;
  return `<div class="card"><h3>🧪 ${L(['Periodic table', 'Tableau périodique', 'Tablo peryodik', 'Tabla periódica'])}</h3>
    <p class="small">${last ? `${L(['Last check', 'Dernière vérification', 'Dènye verifikasyon', 'Última comprobación'])}: <b>${last.pct}%</b> · ` : ''}${L(['Learn', 'Apprendre', 'Aprann', 'Aprender'])}: ${P?.tourDone || 0}/6 ${L(['steps', 'étapes', 'etap', 'pasos'])}</p>
    <a class="btn sm" href="#/ptable/learn">${L(['Learn the table', 'Apprendre le tableau', 'Aprann tablo a', 'Aprender la tabla'])}</a> <a class="btn ghost sm" href="#/ptable">${L(['Explore', 'Explorer', 'Eksplore', 'Explorar'])}</a> <a class="btn ghost sm" href="#/ptable/check">✅ ${L(['Check', 'Vérifier', 'Verifye', 'Comprobar'])}</a></div>`;
}
function ptableParentCard(R) {
  const P = ptableSummary(R);
  const rows = (R.ptable?.checks || []).slice(-5).reverse().map((c) => `<tr><td>${esc(c.date)}</td><td><b>${c.score}/${c.of}</b> (${c.pct}%)</td><td>${c.minutes} min</td></tr>`).join('');
  return `<div class="card"><h3>🧪 ${L(['Periodic table', 'Tableau périodique', 'Tablo peryodik', 'Tabla periódica'])}</h3>
    ${P ? `<p class="small">${L(['Guided steps done', 'Étapes guidées faites', 'Etap gide fini', 'Pasos guiados hechos'])}: <b>${P.tourDone}/6</b> · ${L(['elements opened', 'éléments ouverts', 'eleman louvri', 'elementos abiertos'])}: ${P.seen}/118${P.best ? ` · ${L(['best check', 'meilleure vérification', 'pi bon verifikasyon', 'mejor comprobación'])}: <b>${P.best}%</b>` : ''}</p>` : `<p class="small mut">${L(['Not opened yet.', 'Pas encore ouvert.', 'Poko louvri.', 'Aún no abierto.'])}</p>`}
    ${rows ? `<table class="small"><tr><th>${L(['Date', 'Date', 'Dat', 'Fecha'])}</th><th>${L(['Check', 'Vérification', 'Verifikasyon', 'Comprobación'])}</th><th>${L(['Time', 'Temps', 'Tan', 'Tiempo'])}</th></tr>${rows}</table>` : `<p class="small mut">${L(['No check taken yet.', 'Aucune vérification pour l\'instant.', 'Poko gen verifikasyon.', 'Aún no ha hecho la comprobación.'])}</p>`}
    <a class="btn ghost sm" href="#/ptable">${L(['Look at the table', 'Voir le tableau', 'Gade tablo a', 'Ver la tabla'])}</a></div>`;
}

// ---------- home / login ----------
// Android: offer the Academy app (a Trusted Web Activity, academy-android/), unless already inside it or installed.
// Download page: academy/app/ (APK link, install steps, app pinning, QR code).
function appOffer() {
  const inApp = matchMedia('(display-mode: standalone)').matches || document.referrer.startsWith('android-app://');
  if (inApp) return '';
  const hash = { en: '#en', fr: '#fr', ht: '#ht', es: '#es' }[lang()] || '';
  return `<p class="small c">📱 <a href="app/${hash}">${L(['Get the Desalin Academy app', 'Télécharger l\'application Desalin Academy', 'Telechaje aplikasyon Desalin Academy', 'Descargar la aplicación Desalin Academy'])}</a></p>`;
}
async function home() {
  app.innerHTML = `<div class="grid">
   <form class="card c" id="fs"><h3>${t('student')}</h3><label for="sn">${t('number')}</label><input id="sn" type="text" autocomplete="username" placeholder="DA-0001"><label for="sp">PIN</label><input id="sp" type="password" inputmode="numeric" autocomplete="current-password"><br><button class="btn red">${t('login')}</button></form>
   <form class="card c" id="fp"><h3>${t('parent')}</h3><label for="pn">${t('number')}</label><input id="pn" type="text" placeholder="DA-0001"><label for="pc">${t('parentCode')}</label><input id="pc" type="password" autocomplete="off"><br><button class="btn">${t('login')}</button></form>
   <div class="card"><h3>${t('firstTime')}</h3><p class="mut">${L(['You need the student number and one-time setup code from the site owner.', 'Il te faut le numéro d\'élève et le code d\'activation donnés par le responsable du site.'])}</p><a class="btn ghost" href="#/setup">${L(['Set up', 'Activer'])}</a><hr><a href="#/admin" class="small">${t('admin')}</a></div>
  </div>${appOffer()}<div id="msg"></div>`;
  $('#fs').onsubmit = (e) => { e.preventDefault(); doLogin($('#sn').value, $('#sp').value, ROLES.STUDENT); };
  $('#fp').onsubmit = (e) => { e.preventDefault(); doLogin($('#pn').value, $('#pc').value, ROLES.PARENT); };
}
async function doLogin(num, secret, role) {
  try {
    $('#msg').innerHTML = '<p class="mut">…</p>';
    S.session = await S.store.login(num, secret, role); await openRecord();
    go(role === ROLES.PARENT ? '#/parent/overview' : S.rec.onboarding.done ? '#/student' : '#/onboard');
  } catch (e) { $('#msg').innerHTML = err(e.message === 'wrong code' ? L(['Number or code not recognised.', 'Numéro ou code non reconnu.']) : e); }
}
async function openRecord() { S.rec = await S.store.load(S.session); S.ident = await S.store.loadIdentity(S.session); const l = S.session.role === 'student' ? S.rec.settings?.uiLang : S.rec.parent?.uiLang || S.rec.settings?.uiLang; if (l) setLang(l); }

async function setup() {
  app.innerHTML = `<form class="card" id="f"><h2>${L(['Set up your Academy account', 'Active ton compte Academy'])}</h2>
   <label for="n">${t('number')}</label><input id="n" type="text" placeholder="DA-0001"><label for="c">${t('setupCode')}</label><input id="c" type="text" autocomplete="off">
   <label for="p1">${t('pin')}</label><input id="p1" type="password" inputmode="numeric"><label for="p2">${t('pin2')}</label><input id="p2" type="password" inputmode="numeric">
   <p class="mut small">${L(['Choose a PIN nobody can guess (not your birthday). Your data is locked with it.', 'Choisis un PIN difficile à deviner (pas ta date de naissance).'])}</p><button class="btn red">${t('next')}</button><div id="msg"></div></form>`;
  $('#f').onsubmit = async (e) => {
    e.preventDefault();
    if ($('#p1').value !== $('#p2').value) return ($('#msg').innerHTML = err(L(['PINs do not match.', 'Les PIN ne correspondent pas.'])));
    try {
      $('#msg').innerHTML = '<p class="mut">…</p>';
      const r = await S.store.activate($('#n').value, $('#c').value, $('#p1').value);
      S.session = r.session; await openRecord();
      app.innerHTML = `<div class="card"><h2>${L(['Your parent code', 'Ton code parent'])}</h2><p>${t('parentCodeShow')}</p><p><span class="code">${esc(r.parentCode)}</span></p><button class="btn ghost no-print" id="pr">Print</button><button class="btn red" id="ok">${t('printed')}</button></div>`;
      $('#pr').onclick = () => print(); $('#ok').onclick = () => go('#/onboard');
    } catch (x) { $('#msg').innerHTML = err(x); }
  };
}

// ---------- Module A: onboarding (student first; parent can redo it through the same questions) ----------
async function onboard() {
  const A = (S.rec.onboarding.answers ||= {});
  let i = 0;
  const draw = () => {
    const steps = visibleSteps(S.C.onboarding.steps, A), st = steps[i];
    if (!st) return finish();
    const v = A[st.key];
    let field = '';
    if (st.type === 'text') field = `<input id="v" type="text" maxlength="${st.max || 60}" value="${esc(v || (st.key === 'display' ? S.ident?.display || '' : ''))}">`;
    else field = `<div class="opts">${st.opts.map(([val, lab]) => { const on = st.type === 'many' ? (v || []).includes(val) : v === val; return `<label class="opt ${on ? 'sel' : ''}"><input type="${st.type === 'many' ? 'checkbox' : 'radio'}" name="o" value="${esc(val)}" ${on ? 'checked' : ''}> ${esc(tr(lab))}</label>`; }).join('')}</div>`;
    app.innerHTML = `<div class="card"><p class="mut small">${L(['Getting to know you', 'Faisons connaissance'])} · ${i + 1}/${steps.length}</p>${bar(((i) / steps.length) * 100)}
      <h2>${esc(L(st.q))}</h2>${st.why ? `<p class="mut">${esc(L(st.why))}</p>` : ''}${field}<div id="msg"></div>
      <p><button class="btn ghost" id="b" ${i ? '' : 'disabled'}>${t('back')}</button><button class="btn red" id="n">${t('next')}</button></p></div>`;
    $$('.opt input').forEach((x) => x.onchange = () => $$('.opt').forEach((o) => o.classList.toggle('sel', $('input', o).checked)));
    $('#b').onclick = () => { i--; draw(); };
    $('#n').onclick = async () => {
      const val = st.type === 'text' ? $('#v').value.trim() : st.type === 'many' ? $$('.opt input:checked').map((x) => x.value) : $('.opt input:checked')?.value;
      if (!validateStep(st, val)) return ($('#msg').innerHTML = err(L(['Please answer to continue.', 'Réponds pour continuer.'])));
      A[st.key] = val; await save(); i++; draw();
    };
  };
  const finish = async () => {
    S.rec.settings = settingsFromAnswers(A); S.rec.onboarding.done = true;
    if (!S.rec.startDate) { const days = S.rec.settings.schedule.days; let d = new Date(today() + 'T12:00:00'); while (!days.includes(d.getDay())) d.setDate(d.getDate() + 1); S.rec.startDate = new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); }
    S.ident.display = A.display; await S.store.saveIdentity(S.session, S.ident); await save(); setLang(S.rec.settings.uiLang);
    go(S.session.role === 'parent' ? '#/parent/overview' : '#/student');
  };
  draw();
}

// ---------- student dashboard ----------
const dayRec = (date = today()) => { let d = S.rec.days.find((x) => x.date === date); if (!d) { d = { date, results: {} }; S.rec.days.push(d); } return d; };
function streak() {
  const done = new Set(S.rec.days.filter((d) => d.feedback).map((d) => d.date)), days = S.rec.settings.schedule.days;
  let n = 0; const d = new Date(today() + 'T12:00:00'); if (!done.has(today())) d.setDate(d.getDate() - 1);
  for (let k = 0; k < 60; k++) { const iso = new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); if (days.includes(d.getDay())) { if (done.has(iso)) n++; else break; } d.setDate(d.getDate() - 1); }
  return n;
}
async function student() {
  // In the Android app the student is asked to share the screen as soon as he opens his day (owner, Dec 14 2026:
  // "The app doesn't ask for permission to take screenshot"), not only when a lesson or test opens.
  if (isAndroidApp() && !(await captureGate())) return;
  const R = S.rec, plan = await todayPlan(), d = dayRec(), K = S.C.k12;
  if (R.baseline.mainDoneAt) { try { await afterSection(); } catch (e) { console.error(e); } }   // picks up new re-check / follow-up sets
  d.plan = plan; await save();
  let body = `<h2>${L(['Hi', 'Salut'])} ${esc(S.ident.display)} 👋</h2>${teacherNotesCard()}
   <div class="grid"><div class="card"><b>🔥 ${streak()}</b> ${t('streak')}</div>
   <div class="card"><b>${t('week')} ${plan.week || '—'} · ${t('day')} ${plan.day || '—'}</b>${plan.light ? ` · <span class="tag warn">${t('lighter')}</span>` : ''}</div>
   <div class="card"><a href="#/studio">🎬 ${t('studio')}</a> · <a href="#/feedback">📝 ${L(['Feedback', 'Bilan'])}</a>${R.baseline.released ? ` · <a href="#/report">📊 ${L(['My baseline', 'Mon bilan'])}</a>` : ''}</div></div>`;
  body += placementCard() + howtoCard() + ptableStudentCard();
  if (!plan.schoolDay) body += `<div class="card">${t('notSchoolDay')}</div>`;
  else if (plan.week === 1) body += retakeCard() + week1(plan);
  else {
    body += retakeCard() + openBaselineCard();
    if (R.baseline.mainDoneAt && !R.baseline.extraDone) body += extrasCard();
    if (plan.choice) body += `<div class="card c"><h3>🎯 ${t('choice')}</h3><p>${esc(tr(plan.choice.text))}</p>${plan.choice.kind === 'format' ? `<div class="opts">${plan.choice.options.map((o) => `<label class="opt"><input type="radio" name="fmt" value="${esc(o)}" ${d.choiceMade === o ? 'checked' : ''}> ${esc(tr(o))}</label>`).join('')}</div>` : ''}</div>`;
    body += `<h2>${t('plan')} · ${plan.minutes} ${t('minutes')}</h2>`;
    { const used = dayMinutes(plan, d), pct = plan.minutes ? Math.min(100, Math.round((used / plan.minutes) * 100)) : 0;
      body += `<div class="card"><p>⏱ ${L(['Today so far', "Aujourd'hui jusqu'ici", 'Jodi a jiskaprezan', 'Hoy hasta ahora'])}: <b>${Math.floor(used / 60)} h ${String(used % 60).padStart(2, '0')}</b> / ${Math.floor(plan.minutes / 60)} h ${String(plan.minutes % 60).padStart(2, '0')}</p><div style="background:#eee;border-radius:6px;height:10px"><div style="width:${pct}%;background:#c62828;height:10px;border-radius:6px"></div></div>
        <p class="small mut">${L(['A subject is finished when its practice time is used; the next one opens then.', 'Une matière est finie quand son temps de pratique est utilisé ; la suivante s\'ouvre alors.', 'Yon matyè fini lè tan pratik li itilize; pwochen an louvri lè sa a.', 'Una materia termina cuando se usa su tiempo de práctica; entonces se abre la siguiente.'])}</p></div>`; }
    for (const b of plan.blocks) {
      const r = d.results[b.subject];
      body += `<div class="card block"><h3>${esc(subjName(b.subject))} · ${b.minutes} ${t('minutes')} ${r?.check != null ? tag(r.check >= MASTERY_PCT ? 'ok' : r.check >= 70 ? 'warn' : 'bad', `✓ ${r.check}%`) : ''} ${b.level === 'advanced' ? '<span class="tag at">⬆ advanced</span>' : ''}</h3>
        ${b.k12 ? `<p class="small">🎓 ${L(['Grade', 'Classe', 'Klas', 'Grado'])} ${gradeLabel(b.k12.grade)}${b.k12.skill && K?.skills[b.k12.skill] ? ` · <b>${esc(k12Name(K.skills[b.k12.skill]))}</b>${b.k12.review ? ` (${L(['review', 'révision', 'revizyon', 'repaso'])})` : ''}` : ''}</p>` : ''}
        ${b.title || b.curated ? `<p><b>${esc(b.title || curatedTitle(b))}</b>${b.focus ? ' — ' + esc(b.focus) : ''}</p>` : ''}${b.lesson?.theme ? `<p><b>${esc(b.lesson.theme)}</b> — ${esc(b.lesson.grammar)}</p>` : ''}
        ${hookFits(b) ? `<p class="small">✨ ${t('hook')}: ${esc(b.hook.text)}</p>` : ''}${b.world ? `<p class="small">🌍 ${esc(b.world)}</p>` : ''}
        ${b.repair?.length ? `<p class="small">🧩 ${L(['Warm-up repair', 'Réparation en échauffement'])}: ${b.repair.map((x) => esc(x.skill)).join(', ')}</p>` : ''}${b.reteach ? `<p class="small">🔁 ${L(['Reteach in a new way', 'Réexpliqué autrement'])}: ${esc(b.format)}</p>` : ''}
        <p class="parts">${(b.parts || []).map((p) => `<span>${esc(t(p.part))} ${p.minutes}′</span>`).join('')}${b.breakAfter ? `<span>☕ ${L(['break after', 'pause après'])} ${b.breakAfter}′</span>` : ''}</p>
        ${needsMore(r, b.minutes, b.subject) ? `<p class="small warn">⏱ ${L([`${minutesLeft(r, b.minutes)} min of practice left — not finished yet`, `encore ${minutesLeft(r, b.minutes)} min de pratique — pas encore fini`, `rete ${minutesLeft(r, b.minutes)} min pratik — poko fini`, `quedan ${minutesLeft(r, b.minutes)} min de práctica — aún no terminado`])}</p>` : ''}
        ${!r?.startedAt && b.subject !== 'movement' && unfinished(plan, d, b.subject) ? `<p class="small mut">🔒 ${L(['Opens when the subject you started is finished', 'S\'ouvre quand la matière commencée est finie', 'Ap louvri lè matyè ou kòmanse a fini', 'Se abre cuando termines la materia empezada'])}</p>` : ''}
        <a class="btn sm${needsMore(r, b.minutes, b.subject) ? ' red' : ''}" href="#/block/${b.subject}">${needsMore(r, b.minutes, b.subject) ? L(['Continue', 'Continuer', 'Kontinye', 'Continuar']) : r?.check != null ? L(['Open', 'Ouvrir', 'Louvri', 'Abrir']) : t('start')}</a></div>`;
    }
    const stretches = await challengeOptions(plan, d);
    if (stretches.length) body += `<div class="card c"><h3>🏔 ${t('challenge')}</h3><div class="opts">${stretches.map((b, i) => `<label class="opt"><input type="radio" name="ch" value="${i}" ${d.challenge?.subject === b.subject ? 'checked' : ''}> <span><b>${esc(subjName(b.subject))}</b>: ${esc(b.stretch)}</span></label>`).join('')}</div>
      ${txtBox(`<textarea id="chw" placeholder="${L(['Your work…', 'Ton travail…'])}">${esc(d.challenge?.text || '')}</textarea>`)}<button class="btn" id="chs">${t('save')}</button></div>`;
    if (plan.cadence) body += `<div class="notice">📅 ${plan.cadence.map(esc).join(' · ')}</div>`;
  }
  body += progressCard(await k12().catch(() => null));
  app.innerHTML = body;
  setTimeout(prefetchLessons, 2500);   // keep the coming lessons on the phone for offline use
  bindSeen();
  $$('input[name=fmt]').forEach((x) => x.onchange = async () => { d.choiceMade = x.value; R.adapt[plan.choice.subject].format = x.value; R.adaptLog.push({ date: today(), rule: 'CHOICE', subject: plan.choice.subject, from: '', to: x.value, reason: 'student chose the format' }); await save(); });
  if ($('#chs')) $('#chs').onclick = async () => {
    const i = $('input[name=ch]:checked')?.value; if (i === undefined) return;
    const b = stretches[i]; d.challenge = { subject: b.subject, prompt: b.stretch, text: $('#chw').value };
    if (d.challenge.text.trim()) upsertWork({ id: `stretch-${today()}`, kind: 'stretch', category: 'daily', subject: b.subject, title: b.stretch, text: d.challenge.text, date: today() });
    await save(); $('#chs').textContent = '✓';
  };
}
// Choose your challenge (owner, Dec 11 2026: "choose your challenge doesn't change daily"): one challenge per core
// subject, never one the student was already offered, until the subject's pool is used up (then the one seen
// longest ago). Pool: the current week's challenges for the subject, then the challenges of the curated lessons in
// today's block (and their advanced project), then earlier weeks'. Chosen once per day and kept for that day.
async function challengeOptions(plan, d) {
  if (d.challengeOptions?.length) return d.challengeOptions;
  const R = S.rec, seen = (R.challengeSeen ||= {}), C = S.C.cur, out = [];
  for (const b of plan.blocks.filter((x) => ['math', 'english', 'lengua', 'science', 'world'].includes(x.subject))) {
    const key = b.subject === 'studio' ? 'ai' : b.subject, pool = [];
    // a K–12 block (any grade below 8, or a K–12 lesson) never gets the 8th-grade week's challenges (rule: no 8th-grade stretch below grade 8)
    if (!b.k12) (C.weeks.find((w) => w.week === plan.week)?.[key]?.stretch || []).forEach((x) => pool.push(x));
    for (const id of [...(b.skills8 || []), ...(b.k12?.lesson ? [b.k12.lesson] : [])]) {
      const les = await curated(id); if (!les) continue;
      (les.stretch || []).forEach((x) => pool.push(Lx(x)));
      if (les.advanced?.project) pool.push(Lx(les.advanced.project));
    }
    if (!b.k12) for (const w of C.weeks.filter((w) => w.week < plan.week).sort((a, c) => c.week - a.week)) (w[key]?.stretch || []).forEach((x) => pool.push(x));
    const uniq = [...new Set(pool.filter(Boolean))]; if (!uniq.length) continue;
    const pick = uniq.find((x) => !seen[x]) || uniq.slice().sort((a, c) => (seen[a] < seen[c] ? -1 : 1))[0];
    seen[pick] = today(); out.push({ subject: b.subject, stretch: pick });
  }
  d.challengeOptions = out; await save();
  return out;
}
// An interest hook is shown only when it is about today's lesson (owner, Dec 11 2026: "lots of mistakes" — e.g.
// 'physics engines: gravity and collisions' shown over a genetics lesson). It fits when it shares a content word
// (5+ letters, compared on the first 5) with the lesson title, the day's focus or the world connection.
function hookFits(b) {
  if (!b?.hook?.text) return false;
  const words = (t) => new Set(String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').match(/[a-z]{5,}/g)?.map((w) => w.slice(0, 5)) || []);
  const h = words(b.hook.text), lesson = words([b.title, b.focus, b.world, b.lesson?.theme, b.lesson?.grammar].join(' '));
  for (const w of h) if (lesson.has(w)) return true;
  return false;
}
function upsertWork(w) { S.rec.work ||= []; const i = S.rec.work.findIndex((x) => x.id === w.id); if (i >= 0) S.rec.work[i] = { ...S.rec.work[i], ...w }; else S.rec.work.push(w); }
setTimeout(() => { initWork({ S, save, upsertWork, gradeSubject, txtBox }); bindWork(); }, 0);
function progressCard(K) {
  const R = S.rec, G = Object.fromEntries(planSubjects(R.settings).map((s) => [s, planGrade(R, s).grade]));
  const allEight = Object.entries(G).every(([s, g]) => s !== 'lengua' && g === PROGRAM_GRADE);
  if (allEight || !K) {          // every subject at 8th grade: the 8th-grade program skills
    const rows = ['math', 'english', 'science', 'world', 'finance', 'ai'].map((s) => {
      const sk = S.C.skillmap.grade8[s]; const n = sk.filter((x) => ['proficient', 'mastered'].includes(S.rec.mastery[x.id]?.level)).length;
      return `<tr><td>${esc(subjName(s === 'ai' ? 'studio' : s))}</td><td style="width:50%">${bar((n / sk.length) * 100)}</td><td class="small">${n}/${sk.length}</td></tr>`;
    }).join('');
    return `<div class="card"><h3>📈 ${t('progress')} (${L(['8th-grade skills', 'compétences de 4e', 'konpetans 8yèm ane', 'habilidades de 8.º grado'])})</h3><table>${rows}</table></div>`;
  }
  // otherwise each subject's own grade (engine/grades.js) in the K–12 map
  const rows = Object.entries(G).map(([s, g]) => {
    const ms = s === 'lengua' ? 'english' : s, sk = Object.values(K.skills).filter((x) => x.subject === ms && x.grade === g);
    const n = sk.filter((x) => k12Status(R, K, evidenceKey(s, x.id)) === 'mastered').length;   // a skill counts once mastered (its lesson ends then)
    return sk.length ? `<tr><td>${esc(subjName(s))} <span class="small mut">${L(['grade', 'classe', 'klas', 'grado'])} ${gradeLabel(g)}</span></td><td style="width:45%">${bar((n / sk.length) * 100)}</td><td class="small">${n}/${sk.length}</td></tr>` : '';
  }).join('');
  return `<div class="card"><h3>📈 ${t('progress')} (${L(['skills for each subject\'s grade', 'compétences de la classe de chaque matière', 'konpetans klas chak matyè', 'habilidades del grado de cada materia'])})</h3><table>${rows}</table></div>`;
}
// Week 1 lists today's items; once they are done the student can start the next days' items early.
function aheadCard(plan, map, done) {
  const langOff = (id) => sectionOff(id);
  const later = (S.C.cur.week1 || []).filter((d) => d.day > plan.day);
  const links = [];
  for (const d of later) for (const b of d.blocks) {
    if (map[b]) for (const id of map[b]) { const s = S.C.tests.sections.find((x) => x.id === id); if (s && !done(id) && !langOff(id)) links.push(`<a class="btn sm" href="#/test/${id}">📝 ${esc(s.title)} <span class="small">~${s.minutes}′</span></a>`); }
    else if (b.startsWith('discovery:')) for (const a of S.C.discovery.activities.filter((x) => x.day === d.day)) if (!discDone(a.id)) links.push(`<a class="btn sm ghost" href="#/discover/${a.id}">🔎 ${esc(L(a.title))}</a>`);
  }
  if (!links.length) return '';
  return `<div class="card c"><h3>⏭ ${L(['Ready for more?', 'Envie de continuer ?', 'Ou vle kontinye?'])}</h3><p class="mut small">${L(['Finished today\'s work? You can start the next ones now — or stop for today. Both are fine.', 'Tu as fini pour aujourd\'hui ? Tu peux commencer la suite maintenant, ou t\'arrêter. Les deux sont bien.', 'Ou fini travay jodi a? Ou ka kòmanse pwochen yo kounye a — oswa kanpe la pou jodi a. Tou de bon.'])}</p><p>${links.join(' ')}</p></div>`;
}
// Which main baseline sections this student takes (owner, Dec 6 2026). The main baseline checks 7th-grade skills
// on the way into 8th grade: a student placed at grade 5 or below takes the placement only. The foreign-language
// sections are skipped for a student whose primary language they are (a Spanish speaker is measured by the Spanish
// reading placement instead), and when the family did not choose that language.
function sectionOff(id, R = S.rec) {
  const st = R.settings || {}, Lg = st.languages || {}, p = langProfile(st).primary, g = parseGrade(st.grade);
  if (!S.C.tests.sections.some((x) => x.id === id)) return false;
  if (g != null && g <= 5) return true;
  if (id === 'french') return !Lg.french?.track || p === 'fr';
  if (id === 'spanish') return !Lg.spanish?.track || p === 'es';
  return false;
}
function week1(plan) {
  const B = S.rec.baseline, secs = S.C.tests.sections;
  const done = (id) => B.sections?.[id]?.submittedAt;
  const map = { 'baseline:math': ['math'], 'baseline:english': ['english'], 'baseline:science': ['science'], 'baseline:world': ['world'], 'baseline:french': ['french'], 'baseline:spanish': ['spanish'], 'baseline:digital': ['digital'] };
  let h = `<div class="notice">${L(['Week 1: we find out what you already know (a challenge, not a punishment) and get to know you. No scores until the whole test is done.', 'Semaine 1 : on découvre ce que tu sais déjà (un défi, pas une punition). Pas de note avant la fin.'])}</div><div class="grid">`;
  const allSecs = secs.map((s) => s.id);
  if (allSecs.every((id) => sectionOff(id))) h += `<div class="card c"><h3>📍 ${L(['Your placement is your starting test', 'Ton placement est ton test de départ', 'Plasman ou se tès depa ou', 'Tu ubicación es tu prueba de inicio'])}</h3><p class="small">${L(['Do the placement sets above. Your lessons start from where you are strong.', 'Fais les séries de placement ci-dessus. Tes leçons partent de là où tu es solide.', 'Fè seri plasman yo anwo a. Leson ou yo ap kòmanse kote ou solid.', 'Haz las series de ubicación de arriba. Tus lecciones empiezan donde eres fuerte.'])}</p></div>`;
  for (const b of plan.week1) {
    if (map[b]) for (const id of map[b]) { const s = secs.find((x) => x.id === id); if (!s) continue; if (sectionOff(id)) continue; h += `<div class="card c"><h3>📝 ${esc(s.title)}</h3><p class="mut small">~${s.minutes} ${t('minutes')}</p>${done(id) ? tag('ok', '✓') : `<a class="btn red" href="#/test/${id}">${t('start')}</a>`}</div>`; }
    else if (b.startsWith('discovery:')) for (const a of S.C.discovery.activities.filter((x) => x.day === plan.day)) h += `<div class="card c"><h3>🔎 ${esc(L(a.title))}</h3><p class="mut small">${esc(L(a.why))}</p>${discDone(a.id) ? tag('ok', '✓') : `<a class="btn" href="#/discover/${a.id}">${t('start')}</a>`}</div>`;
    else if (b === 'baseline:followups+stretch') {
      const ready = allSecs.every((id) => done(id) || sectionOff(id));
      h += ready ? extrasCard() : `<div class="card c"><h3>🧭 ${L(['Follow-up checks', 'Vérifications complémentaires', 'Lòt ti tès'])}</h3><p class="mut">${L(['After all test days.', 'Après tous les tests.'])}</p></div>`;
    } else if (b === 'movement') h += `<div class="card"><h3>🏃 ${subjName('movement')}</h3><p class="small">20 ${t('minutes')}: ${L(['walk, dance or bodyweight circuit — your choice', 'marche, danse ou circuit — à toi de choisir'])}</p></div>`;
    else if (b === 'studio:p1') h += `<div class="card"><h3>🎬 ${t('studio')}</h3><a href="#/studio">${L(['Meet the studio', 'Découvre le studio'])}</a></div>`;
    else if (b === 'tool:flashcards-setup') h += `<div class="card"><h3>🃏 ${L(['Build your flashcard app', 'Construis ton appli de cartes'])}</h3><a href="tools/flashcards/GUIDE.md" target="_blank" rel="noopener">${L(['Guide', 'Guide'])}</a> · <a href="tools/flashcards/starter.html" target="_blank" rel="noopener">Starter</a></div>`;
    else if (b === 'checkin') h += `<div class="card"><h3>👪 ${L(['Friday check-in with your parent', 'Point du vendredi avec ton parent'])}</h3></div>`;
  }
  if (plan.repair?.length) h += `<div class="card">🧩 ${L(['Warm-up repair', 'Réparation'])}: ${plan.repair.map((x) => esc(x.skill)).join(', ')}</div>`;
  h += aheadCard(plan, map, done);
  return h + '</div>';
}

// ---------- Module 1: baseline test runner ----------
function sectionItems(id) {
  const T = S.C.tests; const sec = T.sections.find((s) => s.id === id);
  const pm = /^place-(\w+)-(\d+)$/.exec(id);
  if (pm && T.placement?.[pm[1]]?.[pm[2]]) return { title: `📍 ${L(['Placement', 'Placement', 'Plasman', 'Ubicación'])} · ${subjName(pm[1])} · ${L(['part', 'partie', 'pati', 'parte'])} ${(S.rec.placement?.[pm[1]]?.order?.length || 0) + 1}`, note: L(['A few short questions to find the right level for you. Some will feel easy and some hard: that is how it works. Do your best, no help.', 'Quelques questions pour trouver ton niveau. Certaines seront faciles, d\'autres difficiles : c\'est normal. Fais de ton mieux, sans aide.', 'Kèk kesyon pou jwenn bon nivo pou ou. Gen ladan yo k ap fasil, gen lòt k ap difisil: se konsa sa mache. Fè pi byen ou kapab, san èd.', 'Unas preguntas cortas para encontrar tu nivel. Algunas te parecerán fáciles y otras difíciles: así funciona. Haz tu mejor esfuerzo, sin ayuda.']), items: localItems(T.placement[pm[1]][pm[2]], lang()), minutes: 6, ...(pm[1] === 'reading' && lang() === 'es' ? { note: 'Esta parte mide tu inglés, así que las preguntas y las respuestas están en inglés. La línea 💬 en español solo te dice qué hacer. Haz tu mejor esfuerzo, sin ayuda y sin traductor.' } : {}) };
  if (sec) { const v = S.rec.baseline.form?.[id], alt = v && T.forms?.[id]?.[v]; return alt ? { title: alt.title, note: alt.note, items: alt.items, minutes: alt.minutes } : { title: sec.title, note: sec.note, items: sec.items, minutes: sec.minutes }; }
  if (T.followups[id]) return { title: L(['Follow-up check', 'Vérification']) + ' ' + id, note: L(['A short check to see where to start.', 'Un petit test pour savoir où commencer.']), items: T.followups[id] };
  const rr = /^roots-(\d+)$/.exec(id), round = rr && S.rec.baseline.rootRounds?.[rr[1] - 1];
  if (round) return { title: L(['Root finder', 'Recherche des racines', 'Chèche rasin yo']) + ' · ' + L(['part', 'partie', 'pati']) + ' ' + rr[1], note: L(['Short questions on earlier skills, to find exactly where to start. Some are easy on purpose.', 'Des questions courtes sur des notions plus anciennes, pour savoir exactement où commencer. Certaines sont faciles exprès.', 'Ti kesyon kout sou konpetans ki pi ansyen, pou konnen egzakteman ki kote pou kòmanse. Gen ladan yo ki fasil espre.']), items: round.flatMap((n) => T.roots?.[n] || []) };
  const rc = /^recheck-(\w+)$/.exec(id);
  if (rc && S.rec.baseline.recheck?.[rc[1]]) return { title: L(['Re-check', 'Vérification', 'Re-verifikasyon']) + ' · ' + subjName(rc[1]), note: L(['A few more questions on skills that had only one or two questions in the test, so no result rests on too little evidence. You can stop and continue later — your answers are saved.', 'Quelques questions de plus sur les compétences qui n\'avaient qu\'une ou deux questions dans le test, pour qu\'aucun résultat ne repose sur trop peu de preuves. Tu peux t\'arrêter et reprendre plus tard : tes réponses sont enregistrées.', 'Kèk kesyon anplis sou konpetans ki te gen sèlman youn oswa de kesyon nan tès la, pou okenn rezilta pa chita sou twò piti prèv. Ou ka kanpe epi kontinye pita — repons ou yo anrejistre.']), items: S.rec.baseline.recheck[rc[1]].flatMap((sk) => T.rechecks?.[sk] || []) };
  const m = /^stretch-(\w+)$/.exec(id); if (m && T.stretch[m[1]]) return { title: L(['Stretch: 8th-grade questions', 'Défi : questions de 4e']) + ' · ' + m[1], note: L(['Only because you did so well. Try your best — blanks are fine.', 'Parce que tu as très bien réussi. Les blancs sont permis.']), items: T.stretch[m[1]] };
  return null;
}
async function test(id) {
  const B = S.rec.baseline; B.responses ||= {}; B.sections ||= {}; B.audio ||= {};
  // Phones and tablets may take tests too (owner, Dec 6 2026): no screen sharing there; the test log marks the device and suggests a spoken check.
  let sec = sectionItems(id);
  if (!sec?.items?.length) { await loadContent(); sec = sectionItems(id); }      // the page may hold older content than the record expects
  if (!sec?.items?.length) { app.innerHTML = `<div class="card"><p>${L(['This part is not ready on this device yet. Reload the page; if it still shows this, tell your parent.', 'Cette partie n\'est pas encore prête sur cet appareil. Recharge la page ; si ce message revient, préviens ton parent.', 'Pati sa a poko pare sou aparèy sa a. Rechaje paj la; si mesaj la tounen, di paran w.'])}</p><a class="btn" href="#/student">${t('back')}</a></div>`; return; }
  // No fixed test times (owner, Dec 6 2026): the student starts whenever they have time, after seeing how long it takes.
  if (S.session?.role === 'student' && !B.sections[id] && S.startOk !== id) {
    const n = sec.items.length, est = estMinutes(sec);
    app.innerHTML = `<div class="card"><h2>📝 ${esc(sec.title || sectionTitle(id))}</h2>
      <p style="font-size:1.2em">⏱ ${L(['Takes about', 'Durée : environ', 'Li pran anviwon', 'Dura unos'])} <b>${est} ${L(['minutes', 'minutes', 'minit', 'minutos'])}</b> · ${n} ${L(['questions', 'questions', 'kesyon', 'preguntas'])}</p>
      <p>${L(['Start only if you have that much time now. Each question has its own timer; when it runs out, the test moves on.', 'Commence seulement si tu as ce temps maintenant. Chaque question a son minuteur ; quand il finit, le test passe à la suivante.', 'Kòmanse sèlman si ou gen tan sa a kounye a. Chak kesyon gen pwòp revèy li; lè li fini, tès la pase nan pwochen an.', 'Empieza solo si ahora tienes ese tiempo. Cada pregunta tiene su propio reloj; cuando se acaba, la prueba pasa a la siguiente.'])}</p>
      <p class="small mut">${L(['Be ready: water, a quiet place, device charged.', 'Sois prêt : de l\'eau, un endroit calme, appareil chargé.', 'Pare: dlo, yon kote ki kalm, aparèy chaje.', 'Prepárate: agua, un lugar tranquilo, el aparato cargado.'])}</p>
      <button class="btn red" id="gostart">${L(['Start now', 'Commencer', 'Kòmanse kounye a', 'Empezar ahora'])}</button> <a class="btn ghost" href="#/student">${L(['Later', 'Plus tard', 'Pita', 'Más tarde'])}</a></div>`;
    $('#gostart').onclick = () => { S.startOk = id; test(id); };
    return;
  }
  const form = B.form?.[id] || 'A';
  const meta = (B.sections[id] ||= { startedAt: new Date().toISOString(), form, order: shuffledOrder(sec.items), device: isAndroidApp() ? 'android app' : captureSupported() ? 'computer' : 'phone/tablet' }); if (meta.form && meta.form !== form) { meta.pos = 0; meta.form = form; meta.order = shuffledOrder(sec.items); } await save();
  if (meta.order) { const pos = new Map(meta.order.map((x, k) => [x, k])); sec = { ...sec, items: sec.items.map((it, k) => [it, pos.has(it.id) ? pos.get(it.id) : 1e6 + k]).sort((a, b) => a[1] - b[1]).map((x) => x[0]) }; }
  if (meta.submittedAt) { app.innerHTML = `<div class="card">${tag('ok', '✓')} ${t('testDone')}</div><a class="btn" href="#/student">${t('back')}</a>`; return; }
  const P = S.C.tests.passages, BUD = budgets(sec); meta.spent ||= {}; meta.expired ||= {};
  const open_ = (k) => !meta.expired[sec.items[k]?.id];
  let i = Math.min(Math.max(0, meta.pos || 0), sec.items.length - 1);
  while (i < sec.items.length - 1 && !open_(i)) i++;
  if (!(await captureGate())) return;
  watchFocus('test:' + id);
  const draw = () => {
    const it = sec.items[i], v = B.responses[it.id];
    if (qTimer) { clearInterval(qTimer); qTimer = null; }
    if (!open_(i)) { const nxt = sec.items.findIndex((x, k) => k > i && open_(k)); if (nxt >= 0) { i = nxt; return draw(); } return review(); }
    let input = '';
    if (it.type === 'mc') input = `<div class="opts">${it.o.map((o, k) => `<label class="opt ${String(k) === v ? 'sel' : ''}"><input type="radio" name="a" value="${k}" ${String(k) === v ? 'checked' : ''}> ${esc(o)}</label>`).join('')}</div>`;
    else if (it.type === 'num') input = numBox(`<input id="a" type="text" inputmode="decimal" autocomplete="off" value="${esc(v || '')}" placeholder="${L(['e.g. 1.5 · 3/2 · 1 1/2', 'ex. 1,5 · 3/2 · 1 1/2', 'egz. 1,5 · 3/2 · 1 1/2'])}" style="max-width:240px">`);
    else if (it.type === 'typing') input = typingUI(it);
    else if (it.type === 'speak') input = `<p><button class="btn" id="rec">🎙 ${L(['Record', 'Enregistrer'])}</button><button class="btn ghost" id="stop" disabled>■</button></p>${B.audio[it.id] ? `<audio controls src="${B.audio[it.id]}"></audio>` : ''}`;
    else input = `${it.timed ? `<p class="notice" id="timer"></p>` : ''}${txtBox(`<textarea id="a">${esc(typeof v === 'string' ? v : '')}</textarea>`, id === 'french' ? 'fr' : id === 'spanish' ? 'es' : ['english', 'math', 'science', 'world', 'digital'].includes(id) || id.startsWith('stretch-') || id.startsWith('F6') ? 'none' : null)}`;
    app.innerHTML = `<div class="card"><p class="mut small">${esc(sec.title)} · ${i + 1}/${sec.items.length} ${it.calc ? '· 🧮 ' + L(['calculator allowed', 'calculatrice permise']) : '· ' + L(['no calculator', 'sans calculatrice'])}</p>${bar((i / sec.items.length) * 100)}
      ${BUD[it.id] ? `<p id="qt" class="small" style="font-weight:600">⏱ <span id="qtl"></span> ${L(['for this question', 'pour cette question', 'pou kesyon sa a'])}</p><div id="qtw"></div>` : ''}
      ${i === 0 && sec.note ? `<p class="notice">${esc(sec.note)}</p>` + watchNotice() : ''}
      ${it.passage ? `<details ${['L1', 'L2', 'I1', 'I2', 'WSRC'].includes(it.passage) || true ? 'open' : ''}><summary>${esc(P[it.passage].title)}</summary><div class="passage">${esc(P[it.passage].text)}</div></details>` : ''}
      ${it.tts ? `<p><button class="btn" id="tts">▶ ${L(['Listen', 'Écouter', 'Koute', 'Escuchar'])}</button></p><div id="ttsh"></div>` : ''}
      ${typeof it.help === 'string' ? `<p class="small mut" lang="es">💬 ${esc(it.help)}</p>` : ''}<p class="q"${it.lang ? ` lang="${it.lang}"` : ''}>${esc(it.q)}</p>${input}${howtoInline(it.q)}<div id="msg"></div>
      <p><button class="btn ghost" id="pv" ${i ? '' : 'disabled'}>${t('back')}</button><button class="btn" id="nx">${i < sec.items.length - 1 ? t('next') : L(['Review & finish', 'Vérifier et terminer'])}</button></p></div>`;
    $$('.opt input').forEach((x) => x.onchange = () => $$('.opt').forEach((o) => o.classList.toggle('sel', $('input', o).checked)));
    if (it.tts) {   // 2 plays, as in listening exams — but only plays that really made sound count
      let plays = 0, fails = 0; const b = $('#tts');
      b.onclick = async () => {
        b.disabled = true; const r = await speak(it.tts[0], it.tts[1]);
        if (r === 'ok') { plays++; $('#ttsh').innerHTML = `<p class="small mut">🔊 ${L(['Plays left', 'Écoutes restantes', 'Koute ki rete', 'Escuchas restantes'])}: ${2 - plays}. ${L(['No sound? Turn up the media volume.', 'Pas de son ? Monte le volume multimédia.', 'Pa gen son? Monte volim medya a.', '¿Sin sonido? Sube el volumen multimedia.'])}</p>`; }
        else { fails++; $('#ttsh').innerHTML = speakHelp(r, it.tts[0]) + (fails >= 2 && !B.ttsShown?.[it.id] ? `<p><button class="btn ghost sm" id="ttsw">${L(["Still no sound? Show the words instead", 'Toujours pas de son ? Afficher les mots', 'Toujou pa gen son? Montre mo yo', '¿Sigue sin sonido? Mostrar las palabras'])}</button></p>` : ''); bindW(); }
        b.disabled = plays >= 2;
      };
      const bindW = () => { if ($('#ttsw')) $('#ttsw').onclick = async () => { (B.ttsShown ||= {})[it.id] = true; await save(); showW(); }; };
      const showW = () => { $('#ttsh').innerHTML = `<p class="passage" lang="${esc(it.tts[0])}">${esc(it.tts[1])}</p><p class="small mut">${L(['Shown as text because the phone could not play sound (your parent will see this).', "Affiché en texte car le téléphone n'a pas pu lire le son (ton parent le verra).", 'Nou montre l an tèks paske telefòn nan pa t ka jwe son an (paran ou ap wè sa).', 'Se muestra como texto porque el teléfono no pudo reproducir el sonido (tu padre o madre lo verá).'])}</p>`; };
      if (B.ttsShown?.[it.id]) showW();
    }
    if (it.type === 'speak') recorder(it, draw);
    if (it.type === 'typing') typingBind(it);
    if (it.timed) essayTimer(it, meta);
    const store_ = async () => {
      if (it.type === 'mc') { const c = $('.opt input:checked'); if (c) B.responses[it.id] = c.value; }
      else if (it.type === 'num' || ['text', 'essay', 'task'].includes(it.type)) { const a = $('#a'); if (a && !a.readOnly) B.responses[it.id] = a.value; else if (a) B.responses[it.id] = a.value; }
      meta.pos = i; await save();
    };
    const prevOpen = () => { for (let k = i - 1; k >= 0; k--) if (open_(k)) return k; return -1; };
    if (prevOpen() < 0) $('#pv').disabled = true;
    const leave = () => { if (qTimer) { clearInterval(qTimer); qTimer = null; } if (BUD[it.id] && meta.on?.id === it.id) { meta.spent[it.id] = (meta.spent[it.id] || 0) + (Date.now() - meta.on.since) / 1000; meta.on = null; } };
    $('#pv').onclick = async () => { const k = prevOpen(); if (k < 0) return; leave(); await store_(); i = k; draw(); };
    $('#nx').onclick = async () => { leave(); await store_(); if (i < sec.items.length - 1) { i++; draw(); } else review(); };
    if (BUD[it.id]) {
      // the clock keeps running if he leaves the page or reloads: time since he opened this question counts
      if (meta.on?.id === it.id && meta.on.since) meta.spent[it.id] = (meta.spent[it.id] || 0) + (Date.now() - meta.on.since) / 1000;
      meta.on = { id: it.id, since: Date.now() }; save();
      let warned = 0, lastSave = Date.now();
      const tick = async () => {
        if (!$('#qtl')) { clearInterval(qTimer); qTimer = null; return; }
        const left = BUD[it.id] - (meta.spent[it.id] || 0) - (Date.now() - meta.on.since) / 1000;
        $('#qtl').textContent = mmss(left);
        const quarter = Math.max(15, BUD[it.id] * 0.25);
        if (left <= quarter && warned < 1) { warned = 1; $('#qt').style.color = '#b26a00'; $('#qtw').innerHTML = `<p class="notice">⏳ ${L(['Less than', 'Moins de', 'Mwens pase'])} ${mmss(quarter)} ${L(['left. Finish your answer and press Next.', 'restantes. Termine ta réponse et appuie sur Suivant.', 'ki rete. Fini repons ou epi peze Swivan.'])}</p>`; navigator.vibrate?.(200); }
        if (left <= 10 && warned < 2) { warned = 2; $('#qt').style.color = '#c8102e'; $('#qtw').innerHTML = `<p class="notice" style="border-color:#c8102e">⚠️ ${L(['10 seconds: your answer will be saved and the test moves on.', '10 secondes : ta réponse sera enregistrée et le test continue.', '10 segonn: repons ou ap anrejistre e tès la ap kontinye.'])}</p>`; navigator.vibrate?.([100, 80, 100]); }
        if (Date.now() - lastSave > 15000) { lastSave = Date.now(); meta.spent[it.id] = (meta.spent[it.id] || 0) + (Date.now() - meta.on.since) / 1000; meta.on.since = Date.now(); save(); }
        if (left <= 0) {
          clearInterval(qTimer); qTimer = null;
          await store_();
          if (isBlank(B.responses[it.id]) && !B.audio[it.id]) B.responses[it.id] = TIMEUP;
          meta.expired[it.id] = new Date().toISOString(); meta.spent[it.id] = BUD[it.id]; meta.on = null; await save();
          const nxt = sec.items.findIndex((x, k) => k > i && open_(k));
          if (nxt >= 0) { i = nxt; draw(); } else review();
        }
      };
      tick(); qTimer = setInterval(tick, 1000);
    }
  };
  const review = () => {
    if (qTimer) { clearInterval(qTimer); qTimer = null; }
    const blanks = sec.items.filter((it) => isBlank(B.responses[it.id]) && !B.audio[it.id]).length, ups = Object.keys(meta.expired || {}).length;
    app.innerHTML = `<div class="card"><h2>${esc(sec.title)}</h2>${blanks ? `<p class="notice">${blanks} ${t('blankWarn')}</p>` : ''}${ups ? `<p class="small mut">⏱ ${ups} ${L(['question(s) ran out of time and are closed.', 'question(s) hors temps, fermée(s).', 'kesyon ki pa t gen tan ankò, yo fèmen.'])}</p>` : ''}
      <button class="btn ghost" id="bk">${t('back')}</button><button class="btn red" id="fin">${t('finish')}</button></div>`;
    const lastOpen = sec.items.map((x, k) => k).filter(open_).pop();
    if (lastOpen === undefined) $('#bk').hidden = true;
    $('#bk').onclick = () => { if (lastOpen === undefined) return; i = lastOpen; draw(); };
    $('#fin').onclick = async () => {
      meta.submittedAt = new Date().toISOString();
      const mins = (Date.parse(meta.submittedAt) - Date.parse(meta.startedAt)) / 60000;
      if (sec.minutes && mins < sec.minutes * 0.4) S.rec.flags.push({ date: today(), kind: 'pace', msg: `"${sec.title}" was finished in ${Math.round(mins)} min (planned about ${sec.minutes}). Worth a look.` });
      try { logTime(S.rec, { date: today(), subject: sectionSubject(id), startedAt: meta.startedAt, endedAt: meta.submittedAt }); } catch { /* implausible (e.g. >8h across days): not logged, flagged */ S.rec.flags.push({ date: today(), kind: 'time', msg: `Test section ${id}: duration not logged (spanned days or > 8 h).` }); }
      if (id.startsWith('place-')) await placementAdvance(id);
      await afterSection(); await save(); go('#/student');
    };
  };
  draw();
}

// Screen sharing while learning: asked once, stays on across all learning pages until logout.
// The parent can turn the requirement off in Settings. Phones/tablets cannot share a screen from a web page.
// ---------- placement (any grade) ----------
// Placement subjects follow the student's languages: a Spanish speaker is placed in Spanish reading (primary
// language) and in English reading as a second language (engine/language.js).
const plSubjects = (R = S.rec) => placementSubjects(R?.settings || {}, S.C.tests.placement || {});
// On by default only for a new student: one who already took baseline tests (e.g. Jake, even during a retake) skips it.
function placementOn() { const R = S.rec, B = R.baseline || {}; const tookTests = !!B.mainDoneAt || (B.resets || []).length > 0 || Object.entries(B.sections || {}).some(([id, m]) => m?.submittedAt && !id.startsWith("place-"));
  return !!S.C.tests.placement && (R.parent?.placementRequired === true || (R.parent?.placementRequired !== false && !tookTests)); }
function placeState(subj) { const P = (S.rec.placement ||= {}); return (P[subj] ||= { start: startLevel(S.rec.settings, subj), levels: {}, order: [] }); }
function placeNextId(subj) { const st = placeState(subj); if (st.done) return null; const r = placeStep(st); return r.next != null ? `place-${subj}-${r.next}` : null; }
async function placementAdvance(id) {
  const [, subj, g] = /^place-(\w+)-(\d+)$/.exec(id), items = S.C.tests.placement[subj][g], B = S.rec.baseline;
  const scored = await scoreItems(S.C.tests.salt, items, B.responses || {}, {});
  const st = placeState(subj); st.levels[g] = scored.filter((x) => x.earned === 1).length; st.order.push(+g);
  const r = placeStep(st);
  if (r.done) {
    st.done = new Date().toISOString(); st.solid = r.solid; st.startGrade = Math.min(12, r.solid + 1);
    for (const msg of placementFlags(PL_LABEL[subj] || subj, r.solid, S.rec.settings)) S.rec.flags.push({ date: today(), kind: 'placement', msg });
  }
}
function placementCard() {
  if (!placementOn()) return '';
  const rows = plSubjects().map((subj) => { const st = placeState(subj), nx = placeNextId(subj);
    return `<p>${esc(subjName(subj))} · ${st.done ? `✅ ${L(['done', 'terminé', 'fini', 'terminado'])}` : `<a class="btn sm red" href="#/test/${nx}">${st.order.length ? L(['Continue', 'Continuer', 'Kontinye', 'Continuar']) : L(['Start', 'Commencer', 'Kòmanse', 'Empezar'])}</a> <span class="small mut">${L(['part', 'partie', 'pati', 'parte'])} ${st.order.length + 1}</span>`}</p>`; }).join('');
  if (plSubjects().every((x) => S.rec.placement?.[x]?.done)) return '';
  return `<div class="card" style="border-left:6px solid #6a1b9a"><h3>📍 ${L(['Placement: find your level', 'Placement : trouve ton niveau', 'Plasman: jwenn nivo ou', 'Ubicación: encuentra tu nivel'])}</h3><p class="small">${L(['Short sets of 4 questions. After each set you move up or down a level until we find where you are strong. Do it before the other tests.', 'Des séries de 4 questions. Après chaque série, tu montes ou descends d\'un niveau jusqu\'à trouver où tu es solide. Fais-le avant les autres tests.', 'Ti seri 4 kesyon. Apre chak seri ou monte oswa desann yon nivo jiskaske nou jwenn kote ou solid. Fè l anvan lòt tès yo.', 'Series cortas de 4 preguntas. Después de cada serie subes o bajas un nivel hasta encontrar dónde estás fuerte. Hazlo antes de las otras pruebas.'])}</p>${rows}</div>`;
}
// Parent: the grade each subject's daily lessons use, where it comes from, and an override (build plan item 3).
const GSRC = { parent: ['set by you', 'choisi par vous', 'ou chwazi l', 'elegido por usted'], placement: ['from placement', 'd\'après le placement', 'dapre plasman', 'según la ubicación'], setup: ['grade entered at setup', 'classe indiquée', 'klas yo te bay', 'grado indicado'], default: ['default (8th grade)', 'par défaut (4e)', 'pa defo (8yèm ane)', 'por defecto (8.º grado)'] };
function gradeCard(R) {
  const rows = planSubjects(R.settings).map((s) => { const g = planGrade(R, s), auto = planGrade({ ...R, settings: { ...R.settings, gradeBySubject: {} } }, s);
    return `<tr><td>${esc(subjName(s))}</td><td><select data-sgrade="${s}" style="min-width:120px"><option value="">${L(['automatic', 'automatique', 'otomatik', 'automático'])} (${gradeLabel(auto.grade)})</option>${Array.from({ length: 13 }, (_, k) => `<option value="${k}" ${g.source === 'parent' && g.grade === k ? 'selected' : ''}>${gradeLabel(k)}</option>`).join('')}</select></td><td class="small mut">${L(GSRC[g.source])}${g.grade === PROGRAM_GRADE && s !== 'lengua' ? ' · ' + L(['8th-grade weekly program', 'programme hebdomadaire de 4e', 'pwogram chak semèn 8yèm ane', 'programa semanal de 8.º']) : ' · ' + L(['K–12 map lessons', 'leçons de la carte K–12', 'leson kat K–12 la', 'lecciones del mapa K–12'])}</td></tr>`; }).join('');
  return `<div class="card"><h3>🎓 ${L(['Grade of the daily lessons, by subject', 'Classe des leçons quotidiennes, par matière', 'Klas leson chak jou yo, pa matyè', 'Grado de las lecciones diarias, por materia'])}</h3><p class="small mut">${L(['Automatic = the placement result for that subject, else the grade entered at setup. Change one if you know better; the plan follows from the next page you open.', 'Automatique = résultat du placement dans cette matière, sinon la classe indiquée. Changez-la si vous savez mieux ; le plan suit dès la prochaine page.', 'Otomatik = rezilta plasman nan matyè sa a, sinon klas yo te bay la. Chanje l si ou konnen pi byen; plan an ap swiv depi pwochen paj la.', 'Automático = el resultado de la ubicación en esa materia; si no, el grado indicado. Cámbielo si lo sabe mejor; el plan lo sigue desde la próxima página.'])}</p><table>${rows}</table></div>`;
}
function langCard(R) {
  const st = R.settings || {}, pr = langProfile(st), auto = langProfile({ ...st, primaryLang: null }).primary;
  return `<p class="small">🗣 ${L(['Primary language (reading and writing are taught and tested in it)', 'Langue première (lecture et écriture enseignées et testées dans cette langue)', 'Premye lang (lekti ak ekriti anseye e teste nan lang sa a)', 'Lengua principal (la lectura y la escritura se enseñan y evalúan en ella)'])}: <select id="plprim"><option value="">${L(['automatic', 'automatique', 'otomatik', 'automático'])} (${LANG_FULL[auto]})</option>${Object.entries(LANG_FULL).map(([k, v]) => `<option value="${k}" ${st.primaryLang === k ? 'selected' : ''}>${v}</option>`).join('')}</select>
    · ${L(['second', 'seconde', 'dezyèm', 'segunda'])}: <b>${pr.secondary.map((x) => LANG_FULL[x]).join(', ') || '—'}</b> · ${L(['country', 'pays', 'peyi', 'país'])}: <b>${esc(st.country || '—')}</b></p>
    ${st.languages ? `<p class="small">🇫🇷 ${L(['French level', 'Niveau de français', 'Nivo franse', 'Nivel de francés'])}: <select id="frlvl">${st.languages.french?.track ? '' : `<option value="off" selected>${L(['not learning French', 'pas de français', 'pa aprann franse', 'no aprende francés'])}</option>`}<option value="">${L(['automatic', 'automatique', 'otomatik', 'automático'])} (${esc(frenchTrack({ ...R, settings: { ...st, languages: { ...st.languages, french: { ...st.languages.french, level: undefined } } } }))})</option>${[['F0', L(['Foundations — below beginner', 'Fondations — en dessous de débutant', 'Fondasyon — anba debitan', 'Bases — por debajo de principiante'])], ['A1', 'A1'], ['A2', 'A2'], ['B1', 'B1']].map(([k, v]) => `<option value="${k}" ${st.languages.french?.track && st.languages.french.level === k ? 'selected' : ''}>${v}</option>`).join('')}</select> <span class="mut">${L(['Foundations: verbs, grammar and sounds from zero, one unit at a time until mastered, about 40 min a day.', 'Fondations : verbes, grammaire et sons depuis zéro, une unité à la fois jusqu\'à la maîtrise, environ 40 min par jour.', 'Fondasyon: vèb, gramè ak son depi zewo, yon inite alafwa jiskaske li metrize, anviwon 40 minit pa jou.', 'Bases: verbos, gramática y sonidos desde cero, una unidad a la vez hasta dominarla, unos 40 min al día.'])}</span></p>` : ''}`;
}
// Time per subject (owner, Dec 15 2026): planned vs used minutes today and over the last 7 school days.
function todayTimeCard(R) {
  const rows = (d) => (d?.plan?.blocks || []).filter((b) => b.subject !== 'movement').map((b) => ({ b, r: d.results?.[b.subject] }));
  const d = R.days.find((x) => x.date === today()), list = rows(d);
  const cell = ({ b, r }) => { const u = r ? minutesUsed(r) : 0, pct = b.minutes ? Math.round((u / b.minutes) * 100) : 0;
    return `<tr><td>${esc(subjName(b.subject))}</td><td>${b.minutes}</td><td><b>${r?.check != null ? u : r?.startedAt ? '…' : '—'}</b>${r?.check != null ? ` (${pct}%)` : ''}</td><td>${r?.check != null ? `${r.check}%` : '—'}${r?.rushedOnce ? ' ⚡' : ''}</td><td>${(r?.more?.rounds || []).filter((x) => !x.written).length || ''}</td></tr>`; };
  const week = R.days.filter((x) => x.date <= today()).slice(-7).flatMap(rows).filter(({ r }) => r?.check != null);
  const wu = week.reduce((a, { r }) => a + minutesUsed(r), 0), wp = week.reduce((a, { b }) => a + b.minutes, 0);
  return `<div class="card"><h3>⏱ ${L(['Time on each subject today', 'Temps par matière aujourd\'hui', 'Tan sou chak matyè jodi a', 'Tiempo por materia hoy'])}</h3>
    ${list.length ? `<table class="small"><tr><th>${L(['Subject', 'Matière', 'Matyè', 'Materia'])}</th><th>${L(['Planned', 'Prévu', 'Prevwa', 'Previsto'])}</th><th>${L(['Used (min)', 'Utilisé (min)', 'Itilize (min)', 'Usado (min)'])}</th><th>${L(['Check', 'Vérif.', 'Verif.', 'Comprob.'])}</th><th>${L(['Extra rounds', 'Séries en plus', 'Wonn anplis', 'Rondas extra'])}</th></tr>${list.map(cell).join('')}</table>` : `<p class="small mut">${L(['No lessons today yet.', 'Pas encore de leçon aujourd\'hui.', 'Poko gen leson jodi a.', 'Aún no hay lecciones hoy.'])}</p>`}
    ${wp ? `<p class="small">${L(['Last 7 school days', '7 derniers jours d\'école', '7 dènye jou lekòl', 'Últimos 7 días de clase'])}: <b>${wu}</b> / ${wp} min (${Math.round((wu / wp) * 100)}%)</p>` : ''}
    <p class="small mut">⚡ = ${L(['a check answered too fast to have been read (not counted, new questions given at once)', 'vérification répondue trop vite pour avoir été lue (non comptée, nouvelles questions aussitôt)', 'verifikasyon reponn twò vit pou l te li (pa konte, nouvo kesyon touswit)', 'comprobación respondida demasiado rápido para haberla leído (no contó, nuevas preguntas al instante)'])}. ${L(['A subject counts as finished at about 85% of its planned time.', 'Une matière compte comme finie à environ 85 % du temps prévu.', 'Yon matyè konte kòm fini lè l rive apeprè 85% tan ki prevwa a.', 'Una materia cuenta como terminada al 85 % aprox. del tiempo previsto.'])}</p></div>`;
}
function ttsNote(R) {   // listening questions the phone could not play, shown to the student as text instead
  const ids = Object.keys(R.baseline?.ttsShown || {}); if (!ids.length) return '';
  return `<p class="notice small">🔇 ${L(['Listening questions shown as text because the phone played no sound', "Questions d'écoute affichées en texte car le téléphone n'a pas joué de son", 'Kesyon pou koute ki te montre an tèks paske telefòn nan pa t jwe son', 'Preguntas de escucha mostradas como texto porque el teléfono no reprodujo sonido'])}: <b>${ids.length}</b> (${ids.map(esc).join(', ')}). ${L(['These measured reading, not listening.', "Elles ont mesuré la lecture, pas l'écoute.", 'Yo mezire lekti, pa koute.', 'Midieron la lectura, no la escucha.'])}</p>`;
}
// Listening questions: the parent can void one that could not be heard (owner, Dec 14 2026: "Void that question if
// possible I had him move on"). A voided question counts neither for nor against; it can be restored.
function voidCard(R) {
  const B = R.baseline || {}, rows = [];
  for (const sec of S.C.tests.sections) {
    const started = B.sections?.[sec.id] || sec.items.some((it) => !isBlank(B.responses?.[it.id]));
    if (!started) continue;
    for (const it of sec.items) if (it.tts) rows.push({ sec, it });
  }
  if (!rows.length) return '';
  const st = (it) => B.voided?.[it.id] ? tag('warn', L(['voided', 'annulée', 'anile', 'anulada'])) : isBlank(B.responses?.[it.id]) ? tag('warn', L(['no answer', 'sans réponse', 'pa gen repons', 'sin respuesta'])) : tag('ok', L(['answered', 'répondu', 'reponn', 'respondida']));
  return `<div class="card"><h3>🎧 ${L(['Listening questions', "Questions d'écoute", 'Kesyon pou koute', 'Preguntas de escucha'])}</h3>
    <p class="small mut">${L(['If a question could not be heard (no sound on the phone), void it: it then counts neither for nor against your child. You can restore it.', "Si une question n'a pas pu être entendue (pas de son sur le téléphone), annulez-la : elle ne compte alors ni pour ni contre votre enfant. Vous pouvez la rétablir.", 'Si yon kesyon pa t ka tande (pa t gen son sou telefòn nan), anile l: li p ap konte ni pou ni kont pitit ou. Ou ka remete l.', 'Si una pregunta no se pudo oír (sin sonido en el teléfono), anúlela: no contará ni a favor ni en contra de su hijo. Puede restaurarla.'])}</p>
    <table class="small">${rows.map(({ sec, it }) => `<tr><td>${esc(sec.title)} · ${sec.items.indexOf(it) + 1}</td><td>${esc(it.q)}${B.ttsShown?.[it.id] ? ' 🔇' : ''}</td><td>${st(it)}</td><td><button class="btn ${B.voided?.[it.id] ? 'ghost' : ''} sm" data-void="${esc(it.id)}">${B.voided?.[it.id] ? L(['Restore', 'Rétablir', 'Remete', 'Restaurar']) : L(['Void', 'Annuler', 'Anile', 'Anular'])}</button></td></tr>`).join('')}</table>
    ${rows.length > 1 ? `<p><button class="btn ghost sm" id="voidall">${L(['Void all listening questions (no sound on this phone)', "Annuler toutes les questions d'écoute (pas de son sur ce téléphone)", 'Anile tout kesyon pou koute yo (pa gen son sou telefòn sa a)', 'Anular todas las preguntas de escucha (sin sonido en este teléfono)'])}</button></p>` : ''}</div>`;
}
function voidBind(R) {
  const B = R.baseline || {};
  const apply = async (ids, on) => {
    B.voided ||= {};
    for (const id of ids) { if (on) B.voided[id] = { date: today(), by: 'parent', why: 'no sound' }; else delete B.voided[id]; }
    R.flags.push({ date: today(), kind: 'void', msg: `${on ? 'Voided' : 'Restored'} by parent: ${ids.join(', ')}${on ? ' (listening question could not be heard)' : ''}` });
    if (B.report && $('#comp')) { $('#comp').click(); return; }   // recompute the report without them (saves and redraws)
    await save(); parent('baseline');
  };
  $$('[data-void]').forEach((b) => b.onclick = () => apply([b.dataset.void], !B.voided?.[b.dataset.void]));
  if ($('#voidall')) $('#voidall').onclick = () => apply($$('[data-void]').map((b) => b.dataset.void).filter((id) => !B.voided?.[id]), true);
}
function levelsCard(R) {
  if (!R.settings) return '';
  return `<div class="card" style="border-left:6px solid #6a1b9a"><h3>🗣 ${L(['Languages and levels', 'Langues et niveaux', 'Lang ak nivo', 'Idiomas y niveles'])}</h3>${langCard(R)}</div>`;
}
function placementResults(R) {
  const rows = plSubjects(R).map((subj) => { const st = R.placement?.[subj]; if (!st) return `<tr><td>${esc(subjName(subj))}</td><td colspan="3" class="mut small">${L(['not started', 'pas commencé', 'poko kòmanse', 'sin empezar'])}</td></tr>`;
    const path = (st.order || []).map((g) => `${gradeLabel(g)}: ${st.levels[g]}/4`).join(' → ');
    return `<tr><td>${esc(subjName(subj))}</td><td>${st.done ? `<b>${L(['solid at grade', 'solide en', 'solid nan klas', 'sólido en grado'])} ${gradeLabel(st.solid)}</b>` : L(['in progress', 'en cours', 'ap fèt', 'en curso'])}</td><td>${st.done ? `${L(['start grade', 'commencer en', 'kòmanse nan klas', 'empezar en grado'])} <b>${gradeLabel(st.startGrade)}</b>` : ''}</td><td class="small">${esc(path)}</td></tr>`; }).join('');
  return `<div class="card"><h3>📍 ${L(['Placement', 'Placement', 'Plasman', 'Ubicación'])}</h3><p class="small mut">${L(['Grade entered at setup', 'Classe indiquée', 'Klas yo te bay', 'Grado indicado'])}: <select id="plgrade">${Array.from({ length: 13 }, (_, g) => `<option value="${g}" ${parseGrade(R.settings?.grade) === g ? 'selected' : ''}>${gradeLabel(g)}</option>`).join('')}</select> · ${L(['age', 'âge', 'laj', 'edad'])}: <b>${esc(R.settings?.ageRange || '—')}</b>. ${L(['Each part is 4 questions at one grade; 3 or 4 right = solid, then one grade up; otherwise one grade down.', 'Chaque partie = 4 questions d\'une classe ; 3 ou 4 justes = solide, puis une classe au-dessus ; sinon une classe en dessous.', 'Chak pati = 4 kesyon nan yon klas; 3 oswa 4 bon = solid, apre sa yon klas pi wo; sinon yon klas pi ba.', 'Cada parte = 4 preguntas de un grado; 3 o 4 bien = sólido y sube un grado; si no, baja un grado.'])}</p><table>${rows}</table>
    <p><label class="opt" style="max-width:560px"><input type="checkbox" id="plreq" ${placementOn() ? 'checked' : ''}> ${L(['Ask for placement (on by default for a new student)', 'Demander le placement (activé par défaut pour un nouvel élève)', 'Mande plasman (aktive pou yon nouvo elèv)', 'Pedir la ubicación (activada por defecto para un alumno nuevo)'])}</label></p></div>`;
}

// ---------- test schedule (set by the parent) ----------
// A test opens 10 minutes before its time and can be started until 2 hours after; once started it can be finished.
const OPEN_BEFORE = 10 * 60000, OPEN_AFTER = 2 * 3600000;
function openTests() {
  const B = S.rec.baseline || {}, T = S.C.tests, sub = (id) => B.sections?.[id]?.submittedAt;
  const place = placementOn() ? plSubjects().filter((x) => !S.rec.placement?.[x]?.done).map((x) => 'place-' + x) : [];
  return place.concat(T.sections.map((s) => s.id).concat(B.extra || []).filter((id, k, a) => a.indexOf(id) === k && !sub(id) && !sectionOff(id) && sectionItems(id)?.items?.length));
}
function testWindow(id) {
  const at = S.rec.parent?.testSchedule?.[id]; if (!at) return { state: 'none' };
  const t0 = new Date(at).getTime(), now = Date.now();
  return { at: t0, state: now < t0 - OPEN_BEFORE ? 'early' : now > t0 + OPEN_AFTER ? 'missed' : 'open' };
}
const whenTxt = (ms) => new Date(ms).toLocaleString([], { weekday: 'long', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
function scheduleGate(id) {          // returns HTML to show instead of the test, or '' when the test may start
  if (S.session?.role !== 'student' || S.rec.parent?.scheduleRequired === false) return '';
  const pk = /^place-(\w+)-\d+$/.exec(id); if (pk) { if (S.rec.placement?.[pk[1]]?.order?.length) return ''; id = 'place-' + pk[1]; }
  const m = S.rec.baseline.sections?.[id]; if (m?.startedAt || m?.submittedAt) return '';
  const w = testWindow(id), back = `<a class="btn" href="#/student">${t('back')}</a>`;
  if (w.state === 'open') return '';
  if (w.state === 'none') return `<div class="card"><h2>📅 ${esc(sectionTitle(id))}</h2><p>${L(['This test has no time yet. Your parent sets when each test is taken.', 'Ce test n\'a pas encore d\'horaire. Ton parent fixe quand chaque test se passe.', 'Tès sa a poko gen lè. Se paran w ki fikse kilè chak tès fèt.'])}</p>${back}</div>`;
  if (w.state === 'early') return `<div class="card"><h2>📅 ${esc(sectionTitle(id))}</h2><p>${L(['Scheduled for', 'Prévu le', 'Pwograme pou'])} <b>${esc(whenTxt(w.at))}</b>. ${L(['It opens 10 minutes before. Be ready: water, scrap paper, device charged, quiet place.', 'Il ouvre 10 minutes avant. Sois prêt : de l\'eau, du papier brouillon, appareil chargé, endroit calme.', 'Li louvri 10 minit anvan. Pare: dlo, papye bouyon, aparèy chaje, yon kote ki kalm.'])}</p>${back}</div>`;
  if (!S.rec.flags.some((f) => f.kind === 'missed' && f.ref === id + w.at)) { S.rec.flags.push({ date: today(), kind: 'missed', ref: id + w.at, msg: `Missed the scheduled test "${sectionTitle(id)}" (${whenTxt(w.at)}). Set a new time in Baseline → Test schedule.` }); save(); }
  return `<div class="card"><h2>📅 ${esc(sectionTitle(id))}</h2><p>${L(['The time for this test has passed', 'L\'heure de ce test est passée', 'Lè tès sa a pase'])} (${esc(whenTxt(w.at))}). ${L(['Your parent has been told and will set a new time.', 'Ton parent est prévenu et fixera une nouvelle heure.', 'Paran w konnen e l ap fikse yon nouvo lè.'])}</p>${back}</div>`;
}
function scheduleCard() {
  if (S.rec.parent?.scheduleRequired === false) return '';
  const rows = openTests().map((id) => ({ id, w: testWindow(id) })).filter((x) => x.w.state === 'open' || x.w.state === 'early').sort((a, b) => a.w.at - b.w.at);
  if (!rows.length) return '';
  return `<div class="card" style="border-left:4px solid #6a1b9a"><h3>📅 ${L(['My test schedule', 'Mes tests prévus', 'Orè tès mwen'])}</h3>${rows.map(({ id, w }) => `<p>${esc(sectionTitle(id))} · <b>${esc(whenTxt(w.at))}</b> ${w.state === 'open' ? `<a class="btn sm red" href="#/test/${esc(/^place-\w+$/.test(id) ? placeNextId(id.slice(6)) || id : id)}">${L(['Start now', 'Commencer', 'Kòmanse kounye a'])}</a>` : ''}</p>`).join('')}</div>`;
}
function scheduleEditor(R) {
  const ids = openTests(); if (!ids.length) return '';
  const val = (id) => R.parent.testSchedule?.[id] || '';
  return `<div class="card"><h3>📅 ${L(['Test schedule', 'Calendrier des tests', 'Orè tès yo'])}</h3><p class="small mut">${L(['Pick a day and time for each test. It opens 10 minutes before and can be started up to 2 hours after; a missed test is flagged for you. Every question has its own timer.', 'Choisissez un jour et une heure pour chaque test. Il ouvre 10 minutes avant et peut commencer jusqu\'à 2 heures après ; un test manqué vous est signalé. Chaque question a son minuteur.', 'Chwazi yon jou ak yon lè pou chak tès. Li louvri 10 minit anvan e li ka kòmanse jiska 2 èdtan apre; yo siyale w yon tès ki rate. Chak kesyon gen pwòp revèy li.'])}</p>
    ${ids.map((id) => { const w = testWindow(id); return `<p><label style="display:inline-block;min-width:220px">${esc(sectionTitle(id))}</label><input type="datetime-local" data-sched="${esc(id)}" value="${esc(val(id))}" style="max-width:240px"> ${w.state === 'missed' ? tag('warn', L(['missed', 'manqué', 'rate'])) : w.state === 'open' ? tag('ok', L(['open now', 'ouvert', 'louvri'])) : ''}</p>`; }).join('')}
    <button class="btn" id="schsave">${t('save')}</button></div>`;
}

// ---------- time per question ----------
// Planned section time is shared out: long tasks get the minutes their text states (or 12), essays keep their own timer,
// a spoken answer gets 3 minutes; the rest is split so a number question gets 1.6× a multiple-choice one (clamped),
// and the first question on a reading passage adds reading time.
let qTimer = null;
function budgets(sec) {
  const P = S.C.tests.passages || {}, out = {}, mins = (it) => +((it.q || '').match(/(\d+)\s*(?:minutes|min)\b/i)?.[1] || 0);
  let fixed = 0, units = 0;
  for (const it of sec.items) {
    if (it.type === 'typing' || it.timed) continue;
    if (it.type === 'task') { out[it.id] = (mins(it) || 12) * 60; fixed += out[it.id]; }
    else if (it.type === 'speak') { out[it.id] = 180; fixed += 180; }
    else units += it.type === 'mc' ? 1 : it.type === 'num' ? 1.6 : 4;
  }
  const per = Math.max(45, ((sec.minutes || 30) * 60 - fixed) / Math.max(1, units));
  const seen = new Set();
  for (const it of sec.items) {
    if (it.type === 'typing' || it.timed || out[it.id]) continue;
    const base = it.type === 'mc' ? Math.min(150, Math.max(45, per)) : it.type === 'num' ? Math.min(240, Math.max(60, per * 1.6)) : Math.min(600, Math.max(180, per * 4));
    let read = 0;
    if (it.passage && !seen.has(it.passage)) { seen.add(it.passage); read = Math.round(((P[it.passage]?.text || '').split(/\s+/).length / 120) * 60); }
    out[it.id] = Math.round(base + read);
  }
  return out;
}
function estMinutes(sec) {     // what the student should plan for: every question's timer added up
  const b = budgets(sec); let secs = Object.values(b).reduce((a, x) => a + x, 0);
  for (const it of sec.items) secs += it.timed ? it.timed * 60 : it.type === 'typing' ? 300 : 0;
  return Math.max(1, Math.round(secs / 60));
}
const mmss = (s) => `${Math.floor(Math.max(0, s) / 60)}:${String(Math.max(0, Math.ceil(s)) % 60).padStart(2, '0')}`;

// A fresh question order for every attempt. Questions on the same reading passage stay together, in their order.
function shuffledOrder(items) {
  const units = [];
  for (const it of items) { const last = units[units.length - 1]; if (it.passage && last && last[0].passage === it.passage) last.push(it); else units.push([it]); }
  const r = new Uint32Array(units.length); crypto.getRandomValues(r);
  for (let k = units.length - 1; k > 0; k--) { const j = r[k] % (k + 1); [units[k], units[j]] = [units[j], units[k]]; }
  return units.flat().map((it) => it.id);
}
async function captureGate() {
  if (S.session?.role !== 'student' || S.rec.parent.captureRequired === false || SW.active) return true;
  const log = async (event) => { (S.rec.focusLog ||= []).push({ date: today(), at: new Date().toISOString(), seconds: 0, where: location.hash.slice(2), event }); await save(); };
  if (!captureSupported()) {
    if (S.rec.captureNoteDate !== today()) { S.rec.captureNoteDate = today(); await log('screen capture not possible on this device (phone/tablet browser)'); }
    return true;
  }
  SW.onEnded = async () => { await log('screen sharing stopped'); route(); };
  return new Promise((resolve) => {
    const draw = (msg) => {
      app.innerHTML = `<div class="card"><h2>🖥 ${L(['Before you start: share your screen', 'Avant de commencer : partage ton écran', 'Anvan ou kòmanse : pataje ekran ou'])}</h2>
        <p>${L(['While you learn here, this page can see your whole screen. If you leave your learning (another tab or app), pictures of your screen are taken every few seconds until you come back. Only your parent can see them, and they are deleted after 30 days.', 'Pendant que tu apprends ici, cette page voit tout ton écran. Si tu quittes ton travail (autre onglet ou appli), des photos de ton écran sont prises toutes les quelques secondes jusqu\'à ton retour. Seul ton parent peut les voir ; elles sont effacées après 30 jours.', 'Pandan w ap aprann isit la, paj sa a ka wè tout ekran ou. Si ou kite travay ou (yon lòt onglè oswa yon lòt aplikasyon), y ap pran foto ekran ou chak kèk segonn jiskaske ou tounen. Se paran ou sèlman ki ka wè yo, epi y ap efase apre 30 jou.'])}</p>
        <p class="notice">${isAndroidApp() ? L(['Close private messages and anything you don\'t want seen first. Android will ask to start recording or casting: tap "Start now" (choose "Entire screen" if it asks). While sharing is on you see Android\'s recording icon and a Desalin notification. Sharing stops when you log out or close the app.', 'Ferme d\'abord tes messages privés. Android va demander de commencer l\'enregistrement ou la diffusion : touche « Commencer » (choisis « Écran entier » s\'il le demande). Pendant le partage, tu vois l\'icône d\'enregistrement d\'Android et une notification Desalin. Le partage s\'arrête à la déconnexion ou à la fermeture de l\'appli.', 'Fèmen mesaj prive ou yo anvan. Android ap mande pou kòmanse anrejistreman an: tape « Start now » (chwazi « Tout ekran an » si li mande). Pandan pataj la aktif, w ap wè ikòn anrejistreman Android ak yon notifikasyon Desalin. Pataj la kanpe lè ou dekonekte oswa fèmen aplikasyon an.', 'Cierra primero tus mensajes privados. Android pedirá empezar a grabar o transmitir: toca «Empezar ahora» (elige «Pantalla completa» si lo pide). Mientras se comparte, verás el icono de grabación de Android y una notificación de Desalin. Se detiene al cerrar sesión o cerrar la app.']) : L(['Close private messages and anything you don\'t want seen first. In the browser window, choose "Entire screen". Sharing stays on until you log out.', 'Ferme d\'abord tes messages privés. Dans la fenêtre du navigateur, choisis « Écran entier ». Le partage reste actif jusqu\'à la déconnexion.', 'Fèmen mesaj prive ou yo anvan. Nan fenèt navigatè a, chwazi « Tout ekran an ». Pataj la rete aktif jiskaske ou dekonekte.'])}</p>
        ${msg ? err(msg) : ''}<button class="btn red" id="share">${L(['Share my screen and start', 'Partager mon écran et commencer', 'Pataje ekran mwen epi kòmanse'])}</button> <a class="btn ghost" href="#/student">${t('back')}</a></div>`;
      $('#share').onclick = async () => {
        const r = await SW.start();
        if (r.ok) { await log('screen sharing started'); resolve(true); return; }
        if (r.reason === 'declined') { await log('student declined screen sharing'); draw(L(['Sharing was not allowed. Learning pages need screen sharing — talk to your parent if there is a problem.', 'Partage refusé. Les pages d\'apprentissage demandent le partage d\'écran — parle à ton parent en cas de problème.', 'Ou pa t pèmèt pataj la. Paj aprantisaj yo bezwen pataj ekran — pale ak paran ou si gen yon pwoblèm.'])); }
        else if (r.reason === 'not-entire-screen') draw(L(['Please choose "Entire screen", not a window or a tab.', 'Choisis « Écran entier », pas une fenêtre ni un onglet.', 'Tanpri chwazi « Tout ekran an », pa yon fenèt ni yon onglè.']));
        else draw(isAndroidApp() ? L(['Android did not start screen sharing. Close the app completely (swipe it away from Recent apps), open it again and tap the button.', "Android n'a pas démarré le partage d'écran. Ferme complètement l'appli (balaie-la depuis les applis récentes), rouvre-la et touche le bouton.", 'Android pa t kòmanse pataj ekran an. Fèmen aplikasyon an nèt (glise l soti nan aplikasyon resan yo), louvri l ankò epi touche bouton an.', 'Android no inició la pantalla compartida. Cierra la app por completo (deslízala desde Recientes), ábrela de nuevo y toca el botón.']) : (r.detail || 'error'));
      };
    };
    draw();
  });
}

const sectionSubject = (id) => (S.C.tests.sections.find((s) => s.id === id)?.subject) || (id.startsWith('stretch-') ? id.slice(8) : id.startsWith('recheck-') ? id.slice(8) : id.startsWith('roots-') ? 'math' : 'baseline');
const nodeName = (id) => { const n = S.C.tests.rootmap?.nodes?.[id]; return n ? `${L([n.name.en, n.name.fr, n.name.ht])} (${L(['grade', 'niveau', 'klas'])} ${n.grade})` : id; };
const extraLabel = (x) => x.startsWith('roots-') ? '🌱 ' + L(['Root finder', 'Recherche des racines', 'Chèche rasin yo']) + ' · ' + x.slice(6) : x.startsWith('recheck-') ? '🔁 ' + L(['Re-check', 'Vérification', 'Re-verifikasyon']) + ' · ' + subjName(x.slice(8)) : x.startsWith('stretch-') ? '🏔 ' + L(['Stretch', 'Défi', 'Defi']) + ' · ' + subjName(x.slice(8)) : '🧭 ' + x;
function extrasCard() {
  const B = S.rec.baseline, done = (id) => B.sections?.[id]?.submittedAt;
  return `<div class="card c"><h3>🧭 ${L(['Follow-up checks', 'Vérifications complémentaires', 'Lòt ti tès'])}</h3>${B.extra?.length ? B.extra.map((x) => done(x) ? `<span class="btn sm ghost" aria-disabled="true">${esc(extraLabel(x))} ✓</span>` : `<a class="btn sm" href="#/test/${x}">${esc(extraLabel(x))}</a>`).join('') + (B.extraDone ? tag('ok', '✓') : '') : `<p class="mut">${L(['Nothing extra needed.', 'Rien de plus à faire.'])}</p>`}</div>`;
}
async function afterSection() {
  const B = S.rec.baseline, need = S.C.tests.sections.filter((s) => !sectionOff(s.id));
  if (!need.length || !need.every((s) => B.sections[s.id]?.submittedAt)) return;
  // all main sections done: compute which follow-ups / stretch sections to offer (scores stay hidden from the student)
  const r = await scoreBaseline(S.C.tests, B.responses, B.rubrics || {}, S.C.skillmap, S.C.idx, { sections: B.sections, voided: B.voided });
  // re-checks first (a 1-of-2 skill gets 4 more questions); a started re-check keeps its skill list
  B.recheck ||= {};
  for (const [subj, list] of Object.entries(r.recheckNeed || {})) if (!B.sections['recheck-' + subj]) B.recheck[subj] = list;
  const extra = Object.keys(B.recheck).filter((subj) => B.recheck[subj].length).map((subj) => 'recheck-' + subj);
  // root finder: after the re-checks, short rounds that step down under each confirmed math gap
  B.rootRounds ||= [];
  if (r.rootSearch && extra.every((x) => B.sections[x]?.submittedAt)) {
    const open = B.rootRounds.length && !B.sections['roots-' + B.rootRounds.length]?.submittedAt;
    if (!open && r.rootSearch.next.length && B.rootRounds.length < 8) B.rootRounds.push(r.rootSearch.next);
  }
  B.rootRounds.forEach((_, i) => extra.push('roots-' + (i + 1)));
  extra.push(...Object.keys(r.followupNeed));
  // 8th-grade stretch questions only for a student in 8th grade or above (build plan item 3)
  if (programGrade(S.rec) >= PROGRAM_GRADE) for (const [subj, s] of Object.entries(r.subjects)) if (s.summary.stretchEligible && S.C.tests.stretch[subj]) extra.push('stretch-' + subj);
  B.extra = extra; B.mainDoneAt ||= new Date().toISOString();
  B.extraDone = extra.every((x) => B.sections[x]?.submittedAt);
  B.done = B.extraDone;
}
function typingUI(it) { return `<div class="passage" id="tp">${esc(S.C.tests.typingPassage)}</div><p class="mut small">${L(['Timer starts at your first key. 60 seconds.', 'Le chrono démarre à la première touche. 60 secondes.'])}</p><textarea id="ty" autocomplete="off" spellcheck="false"></textarea><p id="tr"></p>`; }
function typingBind(it) {
  const ta = $('#ty'), target = S.C.tests.typingPassage; let t0 = null, timer;
  const prev = S.rec.baseline.responses[it.id]; if (prev?.wpm) { ta.disabled = true; $('#tr').textContent = `✓ ${L(['Recorded', 'Enregistré'])}`; return; }
  ta.addEventListener('input', () => {
    if (!t0) { t0 = Date.now(); timer = setTimeout(async () => {
      ta.disabled = true; const typed = ta.value; let ok = 0; for (let k = 0; k < typed.length; k++) if (typed[k] === target[k]) ok++;
      const res = { wpm: Math.round(ok / 5), acc: typed.length ? Math.round((ok / typed.length) * 100) : 0, measuredAt: new Date().toISOString() };
      if (typed.length) { S.rec.baseline.responses[it.id] = res; await save(); }
      $('#tr').textContent = `✓ ${L(['Recorded', 'Enregistré'])}`;
    }, 60000); }
  });
}
function recorder(it, redraw) {
  if (!navigator.mediaDevices?.getUserMedia) { $('#rec').disabled = true; $('#msg').innerHTML = err(L(['Recording not available here — the parent can mark this item for a live speaking check.', 'Enregistrement indisponible ici.'])); return; }
  let mr, chunks = [];
  $('#rec').onclick = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    mr = new MediaRecorder(stream); chunks = [];
    mr.ondataavailable = (e) => chunks.push(e.data);
    mr.onstop = () => { stream.getTracks().forEach((x) => x.stop()); const fr = new FileReader(); fr.onload = async () => { S.rec.baseline.audio[it.id] = fr.result; S.rec.baseline.responses[it.id] = { audio: true }; await save(); redraw(); }; fr.readAsDataURL(new Blob(chunks, { type: mr.mimeType })); };
    mr.start(); $('#rec').disabled = true; $('#stop').disabled = false; setTimeout(() => mr.state === 'recording' && mr.stop(), 120000);
  };
  $('#stop').onclick = () => mr?.state === 'recording' && mr.stop();
}
function essayTimer(it, meta) {
  meta.timers ||= {}; meta.timers[it.id] ||= Date.now(); save();
  const end = meta.timers[it.id] + it.timed * 60000, ta = $('#a');
  const tick = () => { const left = end - Date.now(); if (!$('#timer')) return; if (left <= 0) { $('#timer').textContent = L(['Time is up — your essay is saved.', 'Temps écoulé — ton texte est enregistré.']); ta.readOnly = true; S.rec.baseline.responses[it.id] = ta.value; save(); return; } $('#timer').textContent = `⏱ ${Math.floor(left / 60000)}:${String(Math.floor((left % 60000) / 1000)).padStart(2, '0')}`; setTimeout(tick, 1000); };
  tick();
}

// ---------- Module 0: discovery activities ----------
const pick = (en, fr, ht) => (lang() === 'fr' ? fr : lang() === 'ht' ? ht ?? fr : lang() === 'es' ? tr(en) : en);
async function discover(id) {
  const a = S.C.discovery.activities.find((x) => x.id === id); if (!a) throw new Error('unknown activity');
  if (!(await captureGate())) return;
  watchFocus('discover:' + id);
  const D = (S.rec.discovery[id] ||= {}); const started = Date.now();
  let h = `<div class="card"><h2>${esc(L(a.title))}</h2><p class="notice">${esc(L(a.why))}</p>`;
  const scaleItems = (items, key) => items.map((it, k) => `<p>${esc(pick(it[2], it[3], it[4]))}</p>${scale(`${key}:${k}`, D[key]?.[k], 5)}`).join('');
  if (id === 'interview') h += a.prompts.map(([k, en, fr, ht]) => `<label for="i-${k}">${esc(pick(en, fr, ht))}</label>${txtBox(`<textarea id="i-${k}" data-k="${k}" style="min-height:70px">${esc(D.answers?.[k] || '')}</textarea>`)}`).join('');
  if (id === 'interests') {
    h += `<h3>${L(['Rate each topic (1 = not for me, 5 = love it)', 'Note chaque sujet (1 = pas pour moi, 5 = j\'adore)'])}</h3>` + Object.entries(S.C.hooks.interests).map(([k, v]) => `<p>${esc(tr(v.label))}</p>${scale('rate:' + k, D.ratings?.[k], 5)}`).join('');
    h += `<h3>${L(['How much would you like to…', 'Aimerais-tu…'])}</h3>` + a.riasec.map((it, k) => `<p>${esc(pick(it[1], it[2], it[3]))}</p>${scale('riasec:' + k, D.riasec?.[k], 5)}`).join('') + `<p class="mut small">${esc(L(a.riasecNote))}</p>`;
  }
  if (id === 'strengths') h += `<p>${esc(L(a.via.note))} <span class="small mut">(${L(['your parent can take the free VIA survey with you at viacharacter.org', 'ton parent peut faire avec toi le questionnaire gratuit VIA sur viacharacter.org', 'paran w ka fè kesyonè VIA gratis la avè w sou viacharacter.org'])})</span></p><div class="opts">${a.via.list.map((s) => `<label class="opt"><input type="checkbox" value="${esc(s)}" ${(D.top5 || []).includes(s) ? 'checked' : ''}> ${esc(tr(s))}</label>`).join('')}</div>`;
  if (id === 'motivation' || id === 'habits' || id === 'wellbeing') h += scaleItems(a.items, 'answers');
  if (id === 'habits') h += `<label>${esc(L(a.focusMinutes.q))}</label><select id="fm"><option value=""></option>${a.focusMinutes.opts.map((m) => `<option ${D.focusMinutes === m ? 'selected' : ''}>${m}</option>`).join('')}</select>`;
  if (id === 'wellbeing') h += `<label>${esc(L(a.sleep.q))}</label><select id="sl"><option value=""></option>${a.sleep.opts.map((m) => `<option ${D.sleep === m ? 'selected' : ''}>${m}</option>`).join('')}</select>`;
  if (id === 'mindset') {
    h += scaleItems(a.items, 'answers') + `<label>${esc(L(a.talk))}</label>${txtBox(`<textarea id="talk" style="min-height:60px">${esc(D.talk || '')}</textarea>`)}`;
    h += a.subjects.map((s) => `<h3>${esc(subjName(s))}</h3>` + a.ev.map(([k, en, fr, ht]) => `<p>${esc(pick(en, fr, ht).replace('{s}', subjName(s)))}</p>${scale(`ev:${s}:${k}`, D.ev?.[s]?.[k], 5)}`).join('')).join('');
  }
  if (id === 'choice') h += `<div class="opts">${a.tasks.map(([k, en, fr, den, dfr, ht, dht]) => `<div class="opt" style="display:block"><b>${esc(pick(en, fr, ht))}</b> — ${esc(pick(den, dfr, dht))}<br><button class="btn sm" data-task="${k}">${(D.running === k) ? '⏹ ' + L(['Stop timer', 'Arrêter']) : '▶ ' + L(['Start', 'Commencer'])}</button> ${(D.done || []).filter((x) => x.id === k).map((x) => `<span class="tag ok">${x.minutes}′ · ${x.rating}/5</span>`).join('')}</div>`).join('')}</div><div id="rate"></div>`;
  h += `<p><button class="btn red" id="sv">${t('done')}</button></p></div>`;
  app.innerHTML = h;
  bindScales(app, (name, v) => {
    const [kind, a1, a2] = name.split(':');
    if (kind === 'rate') (D.ratings ||= {})[a1] = v; else if (kind === 'riasec') (D.riasec ||= [])[+a1] = v;
    else if (kind === 'answers') (D.answers ||= [])[+a1] = v; else if (kind === 'ev') ((D.ev ||= {})[a1] ||= {})[a2] = v;
  });
  $$('[data-task]').forEach((b) => b.onclick = async () => {
    const k = b.dataset.task;
    if (D.running === k) {
      const minutes = Math.round((Date.now() - D.runStart) / 60000); D.running = null;
      $('#rate').innerHTML = `<div class="card"><p>${L(['How much did you enjoy it?', 'Tu as aimé ?'])}</p>${scale('task', null, 5)}</div>`;
      bindScales($('#rate'), async (_, v) => { (D.done ||= []).push({ id: k, minutes, rating: v, at: new Date().toISOString() }); await save(); discover(id); });
    } else { D.running = k; D.runStart = Date.now(); await save(); discover(id); }
  });
  $('#sv').onclick = async () => {
    if (id === 'interview') { D.answers = {}; $$('textarea[data-k]').forEach((x) => (D.answers[x.dataset.k] = x.value.trim())); }
    if (id === 'strengths') { const c = $$('.opt input:checked').map((x) => x.value); if (c.length && c.length !== 5) return alert(L(['Choose exactly 5 (or none for now).', 'Choisis exactement 5.'])); D.top5 = c; }
    if (id === 'habits') D.focusMinutes = Number($('#fm').value) || null;
    if (id === 'wellbeing') D.sleep = Number($('#sl').value) || null;
    if (id === 'mindset') D.talk = $('#talk').value;
    D.done = id === 'choice' ? D.done : true; if (id === 'choice') D.finished = true;
    S.rec.discovery[id] = D;      // (for 'choice', done is the list of tasks he did; finished marks it complete)
    const mins = Math.round((Date.now() - started) / 60000); if (mins >= 1) try { logTime(S.rec, { date: today(), subject: 'profile', startedAt: new Date(started).toISOString(), endedAt: new Date().toISOString() }); } catch {}
    rebuildProfile(); await save(); go('#/student');
  };
}
const discDone = (id) => { const x = S.rec.discovery?.[id]; return !!(x?.finished || x?.done === true); };
function rebuildProfile() {
  const d = { ...S.rec.discovery, _settings: S.rec.settings, _v: S.rec.profile?.version || 0, choice: S.rec.discovery.choice, observed: S.rec.observed };
  S.rec.profile = buildProfile(d, S.C.discovery, S.C.hooks, S.rec.baseline.report);
}

// Extra keys. Phone number keypads have no "/", space, brackets, powers, roots or π; US keyboards have no
// French / Spanish / Kreyòl accents. The scorer (canonNum) understands every math key offered here.
const MATH_KEYS = [['/', '/'], ['−', '-'], ['.', '.'], ['␣', ' ', ['space (mixed number: 1 1/2)', 'espace (nombre mixte : 1 1/2)', 'espas (nonm melanje : 1 1/2)']], ['(', '('], [')', ')'], ['^', '^', ['power', 'puissance', 'pisans']], ['√', '√', ['square root', 'racine carrée', 'rasin kare']], ['π', 'π'], ['²', '²', ['squared', 'au carré', 'o kare']], ['×', '×', ['times', 'fois', 'fwa']], ['°', '°', ['degrees', 'degrés', 'degre']]];
const ACCENTS = {
  fr: ['é', 'è', 'ê', 'ë', 'à', 'â', 'ç', 'î', 'ï', 'ô', 'ù', 'û', 'ü', 'œ', 'É', 'À', '«', '»'],
  es: ['á', 'é', 'í', 'ó', 'ú', 'ñ', 'ü', 'Á', 'É', 'Ñ', '¿', '¡'],
  ht: ['è', 'ò', 'à', 'È', 'Ò'],
};
const keyBtn = ([label, ch, name]) => `<button type="button" class="key" data-ins="${esc(ch)}" aria-label="${esc(name ? L(name) : L(['Type', 'Taper', 'Tape']) + ' ' + label)}" title="${esc(name ? L(name) : label)}">${esc(label)}</button>`;
const numBox = (inputHtml) => `<span class="numbox">${inputHtml}<span class="keys">${MATH_KEYS.map(keyBtn).join('')}</span></span>`;
// accent row for a text box: explicit set ('fr' | 'es' | 'ht'), else the interface language (none for English)
const accentSet = (set) => set || (lang() === 'fr' ? 'fr' : lang() === 'ht' ? 'ht' : lang() === 'es' ? 'es' : null);
// math symbols for typed working, long problems and lab reports (owner, Dec 9 2026: "we are missing the pi symbol")
const TXT_SYMBOLS = ['π', '√', '²', '³', '×', '÷', '−', '±', '≤', '≥', '≠', '≈', '°', '½', '¼', '→', '∠', 'Δ', 'Ω'];
const txtBox = (textareaHtml, set) => { const k = ACCENTS[accentSet(set)]; return `<div class="txtbox">${textareaHtml}${k ? `<div class="keys" role="group" aria-label="${L(['Accents', 'Accents', 'Aksan', 'Acentos'])}">${k.map((c) => keyBtn([c, c])).join('')}</div>` : ''}<div class="keys" role="group" aria-label="${L(['Math symbols', 'Symboles de maths', 'Senbòl matematik', 'Símbolos de matemáticas'])}">${TXT_SYMBOLS.map((c) => keyBtn([c, c])).join('')}</div></div>`; };
document.addEventListener('mousedown', (e) => { if (e.target.closest('[data-ins]')) e.preventDefault(); });   // keep the cursor in the box
document.addEventListener('click', (e) => {
  const k = e.target.closest('[data-ins]'); if (!k) return;
  e.preventDefault();
  const inp = k.closest('.numbox, .txtbox')?.querySelector('input, textarea'); if (!inp || inp.readOnly || inp.disabled) return;
  const a = inp.selectionStart ?? inp.value.length, b = inp.selectionEnd ?? a, ch = k.dataset.ins;
  inp.value = inp.value.slice(0, a) + ch + inp.value.slice(b);
  inp.focus(); inp.setSelectionRange(a + ch.length, a + ch.length);
  inp.dispatchEvent(new Event('input', { bubbles: true }));
});
// ---------- a subject block: lesson, practice, stretch, mastery check ----------
// The written and spoken task of a French or Spanish unit (weeks.json writeTask / speakTask, made by
// tools/academy/languages/make-tasks.mjs): 'write' items, so they are scored by Claude and never in the auto check.
// The spoken one (mode 'speak') is said aloud — recorded for the parent if the phone allows — and typed as a transcript.
function langTasks(subject, track, n, U) {
  const tl = subject === 'spanish' ? 'es' : 'fr', name = subject === 'spanish' ? ['Spanish', 'espagnol', 'panyòl', 'español'] : ['French', 'français', 'franse', 'francés'];
  const mk = (x, mode) => x && { id: `${subject}-${track}-u${n}-${mode}`, type: 'write', mode: mode === 'speak' ? 'speak' : undefined, lang: tl, q: x.q, minWords: x.minWords, rubric: x.rubric,
    help: mode === 'speak' ? L([`🗣 Say it out loud in ${name[0]} (record yourself if you can), then type exactly what you said.`, `🗣 Dis-le à voix haute en ${name[1]} (enregistre-toi si tu peux), puis écris exactement ce que tu as dit.`, `🗣 Di l fò an ${name[2]} (anrejistre tèt ou si ou kapab), apre sa ekri egzakteman sa ou te di.`, `🗣 Dilo en voz alta en ${name[3]} (grábate si puedes) y luego escribe exactamente lo que dijiste.`])
      : L([`✍️ Write it in ${name[0]}, using this unit's grammar.`, `✍️ Écris-le en ${name[1]}, avec la grammaire de l'unité.`, `✍️ Ekri l an ${name[2]}, ak gramè inite a.`, `✍️ Escríbelo en ${name[3]}, con la gramática de la unidad.`]),
    prompt: `${mode === 'speak' ? 'SPOKEN ANSWER (the student said it aloud and typed this transcript; judge what was said — content, grammar and vocabulary — not spelling)' : 'WRITTEN ANSWER'} in ${name[0]} (${track} unit ${n}${U.theme ? ': ' + U.theme : ''}). Task: ${x.q} Grammar of the unit: ${U.grammar || '—'}` };
  return [mk(U.writeTask, 'write'), mk(U.speakTask, 'speak')].filter(Boolean);
}
function normItem(p, k) { // weeks.json practice: ["num", q, "ans"] | ["mc", q, [opts], idx]; language checks: [q, [opts], idx]
  if (p[0] === 'num') return { id: k, type: 'num', q: p[1], a: p[2] };
  if (p[0] === 'mc') return { id: k, type: 'mc', q: p[1], o: p[2], a: p[3] };
  // language units are written right-answer-first: show the options in a seeded order (same order on every visit)
  if (Array.isArray(p[1]) && typeof p[2] === 'number') { const ord = seededOrder(p[1].length, k); return { id: k, type: 'mc', q: p[0], o: ord.map((i) => p[1][i]), a: ord.indexOf(p[2]), why: Lx(p[3]) }; }   // why: a string, or {en,fr,ht,es} (F0 units 5+)
  return null;
}
// Review items for the warm-up: last week's practice and check in the same subject (language units, written weeks
// and their /learn unit quiz; for an outline week, the curated lessons of its skills). Returns [] when there is no
// earlier week, and for a K–12 map block (a subject taught below or above grade 8 must not get 8th-grade questions).
async function reviewItems(subject, plan, b) {
  const prev = b.track === 'F0' ? (b.unit || 1) - 1 : plan.week - 1, C = S.C.cur, out = [];
  if (b.k12) return [];
  if (SPECIALS.includes(subject)) {   // Bible, Art, Music, Health, Computers: last week's lesson of the same subject (outline[].health is the movement routine, not a lesson list)
    for (const id of C.specials?.weeks?.find((w) => w.week === prev)?.[subject] || []) { const les = await curated(id); if (les) out.push(...curatedItems(les)); }
  } else if (subject === 'french' || subject === 'spanish') {
    const U = C.languages[subject]?.[b.track]?.find((x) => x.week === prev);
    if (U) [...(U.check || []), ...(U.practice || [])].forEach((p, k) => out.push(normItem(p, `${subject}-w${prev}-r${k}`)));
  } else {
    const key = subject === 'studio' ? 'ai' : subject, W = C.weeks.find((w) => w.week === prev)?.[key];
    (W?.practice || []).forEach((p, k) => out.push(normItem(p, `${subject}-w${prev}-r${k}`)));
    if (!W) for (const id of C.outline?.find((o) => o.week === prev)?.[key] || []) { const les = await curated(id); if (les) out.push(...curatedItems(les)); }
  }
  return out.filter(Boolean);
}
// Finish in order (owner, Dec 20 2026: "Student is still spending less than two hours to complete all lessons"):
// a new subject opens only when every subject already started has used its practice time (more rounds of new
// questions — never idle waiting). Movement is never blocked and never blocks.
function unfinished(plan, d, except) {
  return (plan.blocks || []).find((x) => x.subject !== except && x.subject !== 'movement' && needsMore(d.results?.[x.subject], x.minutes, x.subject));
}
function dayMinutes(plan, d) {
  return (plan.blocks || []).reduce((a, x) => a + (d.results?.[x.subject]?.check != null ? minutesUsed(d.results[x.subject]) : 0), 0);
}
// After each round: what was wrong, the right answer and why (owner, Dec 20 2026: "more detailed materials to help him").
function roundFeedback() {
  const R = S.lastRound; S.lastRound = null; if (!R?.fb?.length) return '';
  const wrong = R.fb.filter((x) => !x.ok);
  return `<div class="card" style="border-left:6px solid ${wrong.length ? '#ef6c00' : '#2e7d32'}"><h4>${wrong.length ? `📝 ${L(['Check your mistakes before the next round', 'Revois tes erreurs avant la série suivante', 'Gade erè ou yo anvan pwochen wonn nan', 'Revisa tus errores antes de la siguiente ronda'])}` : `✅ ${L(['All right — well done', 'Tout juste — bravo', 'Tout bon — bravo', 'Todo bien — bien hecho'])}`}</h4>
    ${wrong.map((x) => `<div class="small" style="margin:8px 0"><p><b>${esc(x.q)}</b></p><p>✗ ${L(['Your answer', 'Ta réponse', 'Repons ou', 'Tu respuesta'])}: ${esc(x.v || '—')}</p><p>✓ ${L(['Right answer', 'Bonne réponse', 'Bon repons', 'Respuesta correcta'])}: <b>${esc(String(x.a ?? ''))}</b></p>${x.why ? `<p>💡 ${esc(x.why)}</p>` : ''}</div>`).join('')}</div>`;
}
// Questions taken from another lesson (review or ahead) come with that lesson's explanation and worked examples.
async function roundLessons(items, todays) {
  const ids = [...new Set(items.map((it) => (/les:([A-Za-z0-9.]+?)(?:-es)?:\d+$/.exec(it.id) || /adv:([A-Za-z0-9.]+?):\d+$/.exec(it.id) || [])[1]).filter((x) => x && !todays.includes(x)))];
  let h = '';
  for (const id of ids) {
    const les = await curated(id); if (!les) continue;
    const ex = (les.examples || []).slice(0, 2);
    h += `<details class="card" open><summary>📘 ${L(['Read first', "Lis d'abord", 'Li anvan', 'Lee primero'])}: <b>${esc(Lx(les.title))}</b></summary>${(Lx(les.explain) || []).map((p) => `<p>${esc(p)}</p>`).join('')}
      ${ex.map((e) => `<div class="small" style="background:#f6f6f6;border-radius:6px;padding:8px;margin:6px 0"><p><b>${L(['Worked example', 'Exemple résolu', 'Egzanp rezoud', 'Ejemplo resuelto'])}:</b> ${esc(Lx(e.q))}</p>${(Lx(e.steps) || []).map((x) => `<p>→ ${esc(x)}</p>`).join('')}${e.answer ? `<p>✓ <b>${esc(Lx(e.answer))}</b></p>` : ''}</div>`).join('')}</details>`;
  }
  return h;
}
async function block(subject) {
  const d = dayRec(), plan = d.plan || await todayPlan(); let b = plan.blocks?.find((x) => x.subject === subject);
  if (!b) return go('#/student');
  const busy = !d.results[subject]?.startedAt && subject !== 'movement' && unfinished(plan, d, subject);
  if (busy) {
    app.innerHTML = `<p><a href="#/student">← ${L(['Back', 'Retour', 'Retounen', 'Volver'])}</a></p><div class="card c"><h3>🔒 ${L(['Finish one subject first', "Termine d'abord une matière", 'Fini yon matyè anvan', 'Termina primero una materia'])}</h3>
      <p>${L([`${subjName(busy.subject)} still has ${minutesLeft(d.results[busy.subject], busy.minutes)} min of practice. Finish it, then this subject opens.`, `${subjName(busy.subject)} a encore ${minutesLeft(d.results[busy.subject], busy.minutes)} min de pratique. Termine-la, puis cette matière s'ouvrira.`, `${subjName(busy.subject)} rete ${minutesLeft(d.results[busy.subject], busy.minutes)} min pratik. Fini l, apre sa matyè sa a ap louvri.`, `A ${subjName(busy.subject)} le quedan ${minutesLeft(d.results[busy.subject], busy.minutes)} min de práctica. Termínala y esta materia se abrirá.`])}</p>
      <a class="btn red" href="#/block/${busy.subject}">${L(['Continue', 'Continuer', 'Kontinye', 'Continuar'])} ${esc(subjName(busy.subject))}</a></div>`;
    return;
  }
  const res = (d.results[subject] ||= { topic: b.title || b.lesson?.theme || subject });
  if (!(await captureGate())) return;
  res.startedAt ||= new Date().toISOString(); await save(); watchFocus('block:' + subject);
  // active-time clock (engine/timeontask.js): only time with the student's actions counts; shown as a live countdown
  if (subject !== 'movement' && !Number.isFinite(res.active)) res.active = minutesUsed(res) * 60;   // a block begun before Dec 20 keeps what it had
  S.stopActive?.();
  if (subject !== 'movement') {
    let last = Date.now();
    const tick = () => { last = addActive(res, last); };
    const evs = ['pointerdown', 'keydown', 'input', 'change'];
    evs.forEach((ev) => document.addEventListener(ev, tick, true)); window.addEventListener('scroll', tick, { passive: true });
    const draw = () => {
      const el = document.getElementById('cdbar'); if (!el) return S.stopActive?.();
      const target = minutesTarget(b.minutes) * 60, left = Math.max(0, Math.round(target - (res.active || 0))), idle = (Date.now() - last) / 1000 > ACTIVE_GAP_SEC;
      el.className = 'cdbar' + (idle && left ? ' idle' : '') + (left ? '' : ' done');
      el.innerHTML = left ? `⏱ <b>${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}</b> ${L(['of practice left', 'de pratique restantes', 'pratik ki rete', 'de práctica restantes'])}${idle ? ` · ⏸ ${L(['paused — the clock only runs while you work', 'en pause — le temps compte seulement quand tu travailles', 'an poz — tan an konte sèlman lè w ap travay', 'en pausa — el reloj solo corre mientras trabajas'])}` : ''}` : `✅ ${L(['Practice time done for this subject', 'Temps de pratique atteint pour cette matière', 'Tan pratik fini pou matyè sa a', 'Tiempo de práctica cumplido en esta materia'])}`;
    };
    const t1 = setInterval(draw, 1000), t2 = setInterval(() => save(), 20000);
    S.stopActive = () => { evs.forEach((ev) => document.removeEventListener(ev, tick, true)); window.removeEventListener('scroll', tick); clearInterval(t1); clearInterval(t2); S.stopActive = null; save(); };
    setTimeout(draw, 50);
  }
  const W = S.C.cur.weeks.find((w) => w.week === plan.week);
  const src = W?.[subject === 'studio' ? 'ai' : subject];
  const moving = MOVE_SUBJECTS.includes(subject) && !b.k12 && programGrade(S.rec) >= PROGRAM_GRADE;   // engine/moveon.js
  let pool = [], lessonsHtml = '', subHtml = '';
  // Never an empty day (owner, Dec 9 2026): a block with no lesson yet gets a substitute — a curated lesson picked
  // from the student's own results (engine/substitute.js) and a typed substitute challenge on the missing skill.
  // (an outline week, 6–36, whose lessons are not written yet counts too: the year is planned ahead of its lessons)
  const { need: noLesson, missing8 } = needsSubstitute(b, S.C.lessons, src);
  if (noLesson) {
    const K = await k12().catch(() => null), miss = b.k12?.skill ? K?.skills?.[b.k12.skill] : null;
    const sub = pickSubstitute(S.rec, K, S.C.lessons, subject, b.k12?.grade ?? programGrade(S.rec), plan.day);
    const name = miss ? k12Name(miss) : missing8.length ? missing8.map(skillName).join(' · ') : sub ? Lx(S.C.lessons.skills[sub.lesson]?.title) : (b.title || subjName(subject)), li = Math.max(0, ['en', 'fr', 'ht', 'es'].indexOf(lang()));
    const why = sub && { weak: L(['your lowest recent check in this subject', 'ton contrôle le plus faible dans cette matière', 'tès ki pi fèb ou nan matyè sa a', 'tu prueba más baja en esta materia']), new: L(['a lesson at your level you have not done yet', 'une leçon de ton niveau pas encore faite', 'yon leson nan nivo w ou poko fè', 'una lección de tu nivel que aún no has hecho']), review: L(['a review of a skill you mastered', 'une révision d\'une compétence maîtrisée', 'yon revizyon sou yon konpetans ou metrize', 'un repaso de una habilidad que ya dominas']) }[sub.reason];
    const prev = (S.rec.work || []).find((w) => w.id === `sub-${today()}-${subject}`)?.text || '';
    subHtml = `<div class="card c"><h3>🧩 ${L(['Substitute challenge', 'Défi de remplacement', 'Defi ranplasman', 'Desafío de reemplazo'])}</h3>
      <p class="small mut">${miss ? `${L(['Grade', 'Classe', 'Klas', 'Grado'])} ${gradeLabel(b.k12.grade)} · <b>${esc(name)}</b> — ` : missing8.length ? `<b>${esc(name)}</b> — ` : ''}${L(['the lesson for this is still being written and checked. Today you get a substitute so your day is never empty.', 'la leçon est encore en cours d\'écriture et de vérification. Aujourd\'hui tu as un remplacement pour que ta journée ne soit jamais vide.', 'leson an poko fin ekri ak verifye. Jodi a ou gen yon ranplasman pou jounen w pa janm vid.', 'la lección todavía se está escribiendo y revisando. Hoy tienes un reemplazo para que tu día nunca quede vacío.'])}</p>
      ${sub ? `<p>📘 ${L(['Review lesson below, chosen from', 'Leçon de révision ci-dessous, choisie d\'après', 'Leson revizyon anba a, chwazi dapre', 'Lección de repaso abajo, elegida según'])} ${esc(why)}.</p>` : ''}
      <p>✍️ ${esc(challengeText(subject, name, li))}</p>
      <label for="subch" class="small">${L(['Your answer (your parent will read it)', 'Ta réponse (ton parent la lira)', 'Repons ou (paran ou ap li l)', 'Tu respuesta (tu padre o tu madre la leerá)'])}</label>${txtBox(`<textarea id="subch">${esc(prev)}</textarea>`)}<button class="btn" id="subsave">${t('save')}</button></div>`;
    if (sub) b = { ...b, curated: true, skills8: [sub.lesson], substitute: { ...sub, missing: b.k12?.skill || missing8[0] || null, name } };
  }
  if (subject === 'french' || subject === 'spanish') {
    const Ls = S.C.cur.languages[subject]?.[b.track]?.find((x) => x.week === (b.track === 'F0' ? b.unit : plan.week));
    if (Ls) {
      const sl = subject === 'spanish' ? 'es-ES' : 'fr-FR', say = (w, cls = 'btn sm ghost') => `<button type="button" class="${cls}" data-say="${esc(w)}" data-sayl="${sl}" style="margin:2px">${esc(w)}</button>`;
      pool = Ls.check.map((p, k) => normItem(p, `${subject}-w${plan.week}-${k}`)).concat((Ls.practice || []).map((p, k) => normItem(p, `${subject}-w${plan.week}-p${k}`)));
      // speaking and writing checks (Dec 21 2026): one written and one spoken answer per unit, scored by Claude, every
      // session until saved (a saved answer counts as done; the same box keeps it)
      pool = pool.concat(langTasks(subject, b.track, b.track === 'F0' ? b.unit : plan.week, Ls));
      if (Ls.stretch && !b.stretch) b = { ...b, stretch: Ls.stretch };
      if (!b.title && Ls.theme) b = { ...b, title: Ls.theme };   // the page title names the unit, not just the language
      if (Ls.days?.[plan.day - 1] && !b.focus) b = { ...b, focus: Ls.days[plan.day - 1] };
      lessonsHtml = `<div class="card"><h3>${esc(Ls.theme)}</h3><p><b>${L(['Grammar', 'Grammaire', 'Gramè', 'Gramática'])}:</b> ${esc(Ls.grammar)}</p>
        ${Ls.teach ? `<p>📘 ${esc(Lx(Ls.teach))}</p>` : ''}
        ${Ls.table ? `<table>${Ls.table.map(([k, v]) => `<tr><td><b>${esc(k)}</b></td><td>${esc(v)}</td></tr>`).join('')}</table>` : ''}
        ${Ls.examples ? `<p><b>${L(['Examples — tap to hear', 'Exemples — touche pour écouter', 'Egzanp — touche pou tande', 'Ejemplos — toca para escuchar'])}:</b></p><div>${Ls.examples.map((x) => say(x, 'btn sm ghost')).join('<br>')}</div>` : ''}
        <p><b>${L(['Words', 'Mots', 'Mo', 'Palabras'])}:</b> ${Ls.vocab.map((w) => say(w)).join(' ')}</p>
        ${Ls.listenText ? `<p>🎧 ${esc(Ls.listen || L(['Listen', 'Écoute', 'Koute', 'Escucha']))} <button type="button" class="btn sm" data-say="${esc(Ls.listenText)}" data-sayl="${sl}">▶ ${L(['Listen', 'Écouter', 'Koute', 'Escuchar'])}</button> <button type="button" class="btn sm ghost" data-say="${esc(Ls.listenText)}" data-sayl="${sl}" data-slow="1">🐢 ${L(['Slower', 'Plus lent', 'Pi dousman', 'Más lento'])}</button></p><details class="small"><summary>${L(['Show the text (after listening twice)', 'Voir le texte (après deux écoutes)', 'Montre tèks la (apre w fin koute de fwa)', 'Ver el texto (después de escuchar dos veces)'])}</summary><p>${esc(Ls.listenText)}</p></details>` : ''}
        <p>🗣 ${esc(Ls.speak)}</p>${Ls.write ? `<p>✍️ ${esc(Ls.write)}</p>` : ''}<p class="small">${L(['Tap a word or a sentence to hear it, then say it out loud.', 'Touche un mot ou une phrase pour l\'entendre, puis répète-le à voix haute.', 'Touche yon mo oswa yon fraz pou tande l, apre sa repete l fò.', 'Toca una palabra o una frase para escucharla y repítela en voz alta.'])}</p></div>`;
    }
    else if (b.lesson?.ref) lessonsHtml = await unitHtml(b.lesson.ref, b);
  } else if (b.k12 && !b.curated) {
    // a K–12 skill whose curated lesson is not written yet: name it, never invent a lesson
    const K = await k12().catch(() => null), sk = K?.skills?.[b.k12.skill];
    if (sk) b = { ...b, title: k12Name(sk) };
    if (!subHtml) lessonsHtml = `<div class="card"><p>🎓 ${L(['Grade', 'Classe', 'Klas', 'Grado'])} ${gradeLabel(b.k12.grade)}${sk ? ` · <b>${esc(k12Name(sk))}</b>` : ''}</p><p class="mut">${L(['The lesson for this skill is being written and checked. Until it is ready, work on it with your parent, then press Finish.', 'La leçon de cette compétence est en cours d\'écriture et de vérification. En attendant, travaille-la avec ton parent, puis appuie sur Terminer.', 'Leson pou konpetans sa a ap ekri e verifye. Pandan l poko pare, travay li ak paran ou, apre sa peze Fini.', 'La lección de esta habilidad se está escribiendo y revisando. Mientras tanto, trabájala con tu padre o tu madre y luego pulsa Terminar.'])}</p></div>`;
  } else if (b.curated && b.skills8?.length) {
    const lists = [], withStretch = [];
    for (const id of b.skills8) {
      const les = await curated(id); if (!les) continue;
      lessonsHtml += curatedHtml(les, b.lessonDay || plan.day); lists.push(curatedItems(les)); if (les.stretch?.length) withStretch.push(les);
    }
    // the stretch comes from one lesson a day, taking turns when the block has several (one lesson: as before)
    const sl = withStretch[(plan.day - 1) % (withStretch.length || 1)];
    if (!b.stretch && sl) { const i = (plan.day - 1 + (b.level === 'advanced' ? 1 : 0)) % sl.stretch.length; b = { ...b, stretch: Lx(sl.stretch[i]), stretchExtra: b.level === 'advanced' ? Lx(sl.stretch[(i + 1) % sl.stretch.length]) : undefined }; }
    // two or more lessons in one block (e.g. week 8 English: E8.LIT + E8.CRAFT): interleave their questions so the
    // practice and the rotating daily check draw from every lesson, not only the first one
    pool = pool.concat(interleave(lists));
    if (!b.title) b = { ...b, title: curatedTitle(b) };
    if (!lessonsHtml && (b.skills8 || []).some((id) => S.C.lessons?.skills?.[id])) lessonsHtml = `<div class="card"><p class="notice">📶 ${L(["You are offline and this lesson is not saved on this phone yet. Connect to Wi-Fi or mobile data once, open the Academy, and your lessons for the next two weeks will download so they work offline.", "Tu es hors ligne et cette leçon n'est pas encore enregistrée sur ce téléphone. Connecte-toi une fois au Wi-Fi ou aux données, ouvre l'Académie, et tes leçons des deux prochaines semaines seront téléchargées pour marcher hors ligne.", 'Ou pa sou entènèt e leson sa a poko sere sou telefòn sa a. Konekte yon fwa sou Wi-Fi oswa done, louvri Akademi an, epi leson ou pou de pwochen semèn yo ap telechaje pou yo mache san entènèt.', 'Estás sin conexión y esta lección aún no está guardada en este teléfono. Conéctate una vez al Wi-Fi o a datos, abre la Academia, y tus lecciones de las próximas dos semanas se descargarán para funcionar sin conexión.'])}</p></div>`;
    if (!lessonsHtml) lessonsHtml = `<div class="card"><p class="mut">${L(['This lesson is not written yet. Use your /learn units and the stretch list, or ask your parent.', 'Cette leçon n\'est pas encore écrite.', 'Leson sa a poko ekri.', 'Esta lección todavía no está escrita.'])}</p></div>`;
  } else if (b.core) {
    for (const ref of b.core) if (ref.startsWith('learn:')) lessonsHtml += await unitHtml(ref, b);
    if (src?.practice) pool = src.practice.map((p, k) => normItem(p, `${subject}-w${plan.week}-p${k}`));
    const u = b.core.find((r) => r.startsWith('learn:')); const unit = u && await learnUnit(u);
    if (unit) pool = pool.concat(unit.quiz.map((q, k) => ({ id: `${u}-q${k}`, type: 'mc', q: q[0], o: q[1], a: q[2], why: q[3] })));
    // weeks 2–5 used to teach only the short /learn unit: the full lesson of the same skill is taught too (Dec 22 2026)
    if (moving) for (const id of b.skills8 || []) { const les = await curated(id); if (!les) continue; lessonsHtml += curatedHtml(b.task ? { ...les, task: null } : les, plan.day); pool = pool.concat(curatedItems(les)); }
    // a written week with few questions (AI Studio had only its 5 check questions and no practice): add the
    // answer-checked practice of the week's curated lessons for the same skills
    if (pool.length < 12) for (const id of b.skills8 || []) { const les = await curated(id); if (les) pool = pool.concat(curatedItems(les).slice(0, 8)); if (pool.length >= 16) break; }
  }
  // Verb trainer (engine/verbs.js): typed conjugation recall at the student's level, missed forms first
  let verbHtml = '', verbItems = [];
  if (subject === 'french' || subject === 'spanish') {
    S.C.verbs ||= await fetch('content/verbs.json').then((r) => r.json()).catch(() => null);
    verbItems = drillItems(S.C.verbs, subject, { track: b.track, unit: b.unit }, S.rec.verbs || {}, today() + subject, b.track === 'F0' ? 10 : 8);
    if (verbItems.length) verbHtml = `<div class="card c" id="verbs"><h3>🔤 ${L(['Verb trainer', 'Entraîneur de verbes', 'Antrenè vèb', 'Entrenador de verbos'])} (${verbItems.length})</h3><p class="small mut">${L(['Type the right form of the verb, then ✓. Forms you miss come back tomorrow.', 'Écris la bonne forme du verbe, puis ✓. Les formes ratées reviennent demain.', 'Ekri bon fòm vèb la, apre sa ✓. Fòm ou rate yo ap tounen demen.', 'Escribe la forma correcta del verbo y pulsa ✓. Las formas que falles vuelven mañana.'])}</p>
      <details class="small"><summary>📋 ${L(['See the forms (learn them, then hide them and answer from memory)', 'Voir les formes (apprends-les, puis cache-les et réponds de mémoire)', 'Gade fòm yo (aprann yo, apre sa kache yo epi reponn pa kè)', 'Ver las formas (apréndelas, luego escóndelas y responde de memoria)'])}</summary>${[...new Set(verbItems.map((it) => it.inf + '|' + it.tense))].map((k) => { const [inf, tense] = k.split('|'), v = S.C.verbs[subject].verbs.find((x) => (x.verb || x.inf) === inf && x.tense === tense); return v ? `<p><b>${esc(inf)}</b> (${esc(tense)}): ${v.forms.map((f, i) => esc(S.C.verbs[subject].pronouns[i] + ' ' + f)).join(' · ')}</p>` : ''; }).join('')}</details>
      ${verbItems.map((it, k) => `<div class="card" data-verb="${k}"><p class="q"><b>${esc(it.pronoun)}</b> ___ <span class="mut">(${esc(it.inf)} — ${esc(it.tense)}${it.en ? ', ' + esc(it.en) : ''})</span></p>${txtBox(`<input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" style="max-width:240px">`, subject === 'french' ? 'fr' : 'es')}<button class="btn sm ghost" data-vchk>✓</button><span class="fb"></span></div>`).join('')}</div>`;
  }
  if (b.track === 'F0') lessonsHtml = `<p class="notice">🧱 ${L([`French foundations — unit ${b.unit} of ${F0_TOTAL}. You stay on this unit until you know it (90%+ on 3 days), then the next one opens.`, `Fondations du français — unité ${b.unit} sur ${F0_TOTAL}. Tu restes sur cette unité jusqu'à la maîtriser (90 % ou plus sur 3 jours), puis la suivante s'ouvre.`, `Fondasyon franse — inite ${b.unit} sou ${F0_TOTAL}. Ou rete sou inite sa a jiskaske ou konnen l (90% oswa plis sou 3 jou), apre sa pwochen an louvri.`, `Bases del francés — unidad ${b.unit} de ${F0_TOTAL}. Te quedas en esta unidad hasta dominarla (90 % o más en 3 días); luego se abre la siguiente.`])}</p>` + lessonsHtml;
  if (b.curated && b.title && res.topic === subject) res.topic = b.title;
  pool = pool.filter(Boolean);
  if (moving) pool = freshFirst(pool, seenBefore(S.rec, today()));   // a second day on a lesson asks other questions first
  lastPool = pool;
  // 5 check items rotating through the pool by day; the rest are practice
  // written answers are never in the auto-scored check; every day's practice adds one written answer and up to two
  // code questions when the lessons have them (owner, Dec 20 2026: challenge him — typed work, not only multiple choice)
  const autoPool = pool.filter((x) => x.type !== 'write');
  const start = ((moving ? 0 : (plan.day - 1) * 3) + (res.rotation || 0) * 5) % Math.max(1, autoPool.length), check = Array.from({ length: Math.min(Math.max(5, FLOORS.checkItems), autoPool.length) }, (_, k) => autoPool[(moving ? spreadIndex(k, autoPool.length, start, b.skills8?.length) : start + k) % autoPool.length]);
  const daily = (type, n) => { const xs = pool.filter((x) => x.type === type && !x.mode && !check.includes(x)); return Array.from({ length: Math.min(n, xs.length) }, (_, k) => xs[(plan.day - 1 + k) % xs.length]); };
  const practice = pool.filter((x) => !check.includes(x) && x.type !== 'write' && x.type !== 'code').slice(0, 6).concat(daily('write', 1), daily('code', 2), pool.filter((x) => x.mode === 'speak'));
  // Warm-up (every block): 3 quick review questions from last week's lesson in this subject, else from today's
  // questions that are not in the practice or the check. Instant feedback, not graded.
  // Repair (build plan item 10): on a repair day the warm-up becomes a repair session — the curated lesson of the
  // weakest earlier skill the root finder found (lowest grade first, engine/repair.js), with 5 of its questions.
  let repairHtml = '', repairQs = [];
  for (const r of b.repair || []) {
    const pick = pickRepairLesson(r, S.C.lessons); if (!pick || repairQs.some((x) => x.id.startsWith(`les:${pick.lesson}:`))) continue;
    const les = await curated(pick.lesson); if (!les) continue;
    const g = S.C.tests.rootmap?.nodes?.[pick.node]?.grade;
    repairHtml += `<div class="card c"><h3>🧩 ${L(['Repair lesson', 'Leçon de réparation', 'Leson reparasyon', 'Lección de repaso'])}${g ? ` · ${L(['grade', 'niveau', 'klas', 'grado'])} ${g}` : ''}</h3><p class="small mut">${L(['Your test showed this earlier skill needs fixing before', 'Ton test a montré que cette notion plus ancienne doit être réparée avant', 'Tès ou a montre fò n ranje konpetans pi ansyen sa a anvan', 'Tu prueba mostró que hay que reforzar esta habilidad anterior antes de'])} <b>${esc(r.skill)} — ${esc(skillName(r.skill))}</b>. ${L(['Read it, then answer the warm-up questions.', 'Lis-la, puis réponds aux questions d\'échauffement.', 'Li l, apre sa reponn kesyon pou chofe yo.', 'Léela y luego responde las preguntas de calentamiento.'])}</p></div>${curatedHtml(les, Math.min(5, r.slot + 1))}`;
    const qs = curatedItems(les), off = (r.slot || 0) * 5;
    repairQs.push(...Array.from({ length: Math.min(5, qs.length) }, (_, k) => qs[(off + k) % qs.length]));
  }
  let rev = repairQs.length ? repairQs : await reviewItems(subject, plan, b), revToday = false; if (!rev.length) { rev = pool.filter((x) => !check.includes(x) && !practice.includes(x)); revToday = true; }
  const nWarm = repairQs.length ? repairQs.length : 3;
  let warm = rev.length ? Array.from({ length: Math.min(nWarm, rev.length) }, (_, k) => ({ ...rev[(repairQs.length ? k : (plan.day - 1) * 3 + k) % rev.length], id: 'w-' + rev[(repairQs.length ? k : (plan.day - 1) * 3 + k) % rev.length].id })) : [];
  // spaced retrieval (engine/review.js): one question each from lessons done about a day, a week and a month ago
  if (!repairQs.length && !['french', 'spanish', 'movement'].includes(subject)) {
    const spaced = [];
    for (const sp of spacedLessons(S.rec, S.C.lessons, subject, today(), b.skills8 || [])) {
      const les = await curated(sp.lesson); const its = les ? curatedItems(les) : []; if (!its.length) continue;
      const it = its[(plan.day * 7 + sp.gap) % its.length]; spaced.push({ ...it, id: 'sr-' + it.id, tier: sp.tier });
    }
    if (spaced.length) warm = spaced.concat(warm.filter((w) => !spaced.some((x) => x.id.slice(3) === w.id.slice(2)))).slice(0, Math.max(3, spaced.length + 1));
  }
  lastPool = pool.concat(warm);
  // Time on task (owner, Dec 11 and Dec 15 2026, engine/timeontask.js): after the check, a subject is not finished
  // until about its planned minutes are used. Extra work comes in graded rounds — harder material after a strong
  // check (the lesson's advanced part, then the next or a harder curated lesson), more practice after a weak one.
  let deepHtml = '', moreItems = [], moreRound = [], nextStage = null;
  const usedMin = res.startedAt && res.endedAt ? Math.round((new Date(res.endedAt) - new Date(res.startedAt)) / 60000) : null;
  if (usedMin != null && finishedTooFast(usedMin, b.minutes, res.check) && !res.fast) { res.fast = { usedMin, planned: b.minutes }; await save(); }   // shown to the parent
  if (res.check != null && (needsMore(res, b.minutes, subject) || res.more)) {
    const K = await k12().catch(() => null), harder = [];
    const strong = res.check >= (moving ? MOVE_PCT : 80) || (moving && !!res.more?.passed);
    let inner = '';
    for (const id of b.skills8 || []) {
      const les = await curated(id), A = les?.advanced; if (!A) continue;
      inner += `<h4>📘 ${L(['Advanced', 'Avancé', 'Avanse', 'Avanzado'])}: ${esc(Lx(les.title))}</h4>${Lx(A.explain).map((x) => `<p>${esc(x)}</p>`).join('')}`;
      // each advanced item is shuffled with its own seed (adv:<lesson>:<k>), so the right option is not in the same place every time
      A.practice.forEach((p0, k) => {
        const aid = `adv:${id}:${k}`, it = curatedItems({ ...les, practice: [p0] })[0];
        if (p0.type === 'mc') { const o = Lx(p0.o), ord = seededOrder(o.length, aid); it.o = ord.map((i) => o[i]); it.a = ord.indexOf(p0.a); }
        harder.push({ ...it, id: aid });
      });
      if (A.project) inner += `<p class="notice">🛠 ${esc(Lx(A.project))}</p>`;
    }
    const upcoming = (S.C.cur.outline || []).filter((o) => o.week > plan.week).flatMap((o) => o[subject === 'studio' ? 'ai' : subject] || []);
    const ch = !['french', 'spanish', 'movement'].includes(subject) && pickChallenge(S.rec, K, S.C.lessons, subject, b.k12?.grade ?? programGrade(S.rec), b.skills8 || [], plan.day, upcoming);
    const chLes = ch && await curated(ch.lesson);
    if (chLes) {
      inner += `<h4>⬆ ${ch.upcoming ? L(['Get ahead: your next lesson in this subject', 'Prends de l\'avance : ta prochaine leçon', 'Pran devan: pwochen leson ou', 'Adelántate: tu próxima lección']) : L(['A harder lesson', 'Une leçon plus difficile', 'Yon leson ki pi difisil', 'Una lección más difícil'])} — ${esc(Lx(chLes.title))}</h4>${curatedHtml(chLes, plan.day)}`;
      curatedItems(chLes).forEach((it) => harder.push({ ...it, id: 'deep-' + it.id }));
    }
    // more of the same: today's questions not yet used, then the practice and check again, then review
    const same = pool.filter((x) => !check.includes(x) && !practice.includes(x)).concat(strong && programGrade(S.rec) >= PROGRAM_GRADE && !['french', 'spanish'].includes(subject) ? [] : practice.concat(check), rev.filter((x) => !pool.includes(x))).filter((x) => !x.mode);   // a spoken answer is given once, not again in each extra round
    // so the material never runs out before the planned time (owner, Dec 16 2026: "Student is still going through
    // material faster than expected"): then his earlier lessons in this subject (spaced review, advanced parts too),
    // then the lessons ahead — curated, answer-checked items only
    const typedFirst = (xs) => xs.filter((x) => x.type !== 'mc').concat(xs.filter((x) => x.type === 'mc'));
    const earlierSkills = [...new Set((S.rec.days || []).filter((d) => d.date < today()).reverse()
      .flatMap((d) => (d.plan?.blocks || []).filter((x) => x.subject === subject).flatMap((x) => x.skills8 || [])))].filter((id) => !(b.skills8 || []).includes(id)).slice(0, 6);
    const aheadSkills = [...new Set((SPECIALS.includes(subject) ? (S.C.cur.specials?.weeks || []).filter((w) => w.week > plan.week).flatMap((w) => w[subject] || []) : upcoming))].filter((id) => !(b.skills8 || []).includes(id) && id !== ch?.lesson).slice(0, 2);
    const fromLessons = async (ids, tag) => { const out = [];
      for (const id of ids) { const les = await curated(id); if (!les) continue;
        curatedItems(les).forEach((it) => out.push({ ...it, id: `${tag}-${it.id}` }));
        (les.advanced?.practice || []).forEach((p0, k) => { const it = curatedItems({ ...les, practice: [p0] })[0]; if (it) out.push({ ...it, id: `${tag}-adv:${id}:${k}` }); }); }
      return typedFirst(out); };
    const review = await fromLessons(earlierSkills, 'rv'), ahead = await fromLessons(aheadSkills, 'ah');
    moreItems = extraOrder(moving ? (strong ? 100 : 0) : res.check, typedFirst(harder), typedFirst(same)).concat(review, ahead).filter((x, i, a) => a.findIndex((y) => y.id === x.id) === i).slice(0, 240);
    const done = (res.more?.rounds || []).filter((r) => !r.written), k = done.length;
    // understood: the time left goes to the next lessons, taught in full, a few questions each (engine/moveon.js)
    const nextIds = moving && strong ? nextLessons(S.rec, S.C.cur, S.C.lessons, subject, plan.week, today(), b.skills8 || [], 6) : [], at = stageAt(done);
    const nextLes = nextIds[at.stage] ? await curated(nextIds[at.stage]) : null;
    let fresh = nextLes ? stageItems(curatedItems(nextLes), at.tries).map((it) => ({ ...it, id: 'nx-' + it.id })) : roundItems(moreItems, done.filter((r) => r.stage == null).length);
    if (nextLes) nextStage = { stage: at.stage, skill: nextIds[at.stage] };
    // when the new material is used up, the questions answered wrong come back until they are right
    if (!fresh.length && res.more?.wrong?.length) fresh = moreItems.filter((it) => res.more.wrong.includes(it.id)).slice(0, 6);
    moreRound = needsMore(res, b.minutes, subject) ? fresh.map((it) => ({ ...it, id: `m${k}-${it.id}` })) : [];
    const used = minutesUsed(res), target = minutesTarget(b.minutes), left = minutesLeft(res, b.minutes);
    const hist = done.length ? `<p class="small">${done.length > 5 ? '… ' : ''}${done.map((r, i) => `${L(['Round', 'Série', 'Wonn', 'Ronda'])} ${i + 1}: <b>${r.right}/${r.of}</b>`).slice(-5).join(' · ')}</p>` : '';
    if (!needsMore(res, b.minutes, subject)) {
      deepHtml = `<div class="card c" id="deep"><h3>✅ ${L(['Practice time done', 'Temps de pratique atteint', 'Tan pratik la fini', 'Tiempo de práctica cumplido'])}</h3><p class="small">${used} / ${b.minutes} min</p>${hist}</div>`;
    } else if (moreRound.length && nextLes) {
      deepHtml = `<div class="card c" id="deep"><h3>➡️ ${L(['Next lesson', 'Leçon suivante', 'Pwochen leson', 'Siguiente lección'])}: ${esc(Lx(nextLes.title))} · ⏱ ${left} min</h3>
        <p>${at.tries ? L(['Look at your mistakes, read the part you missed again, then try these other questions.', 'Regarde tes erreurs, relis la partie manquée, puis essaie ces autres questions.', 'Gade erè ou yo, reli pati ou rate a, apre sa eseye lòt kesyon sa yo.', 'Mira tus errores, relee la parte que fallaste y prueba estas otras preguntas.'])
          : L(['You understood today\'s lesson, so you move on. Read this new lesson, then answer a few questions.', 'Tu as compris la leçon du jour, alors tu avances. Lis cette nouvelle leçon, puis réponds à quelques questions.', 'Ou konprann leson jodi a, kidonk ou avanse. Li nouvo leson sa a, apre sa reponn kèk kesyon.', 'Entendiste la lección de hoy, así que avanzas. Lee esta nueva lección y luego responde unas preguntas.'])}</p>
        ${hist}${roundFeedback()}${at.tries ? `<details><summary>📘 ${L(['Read the lesson again', 'Relire la leçon', 'Reli leson an', 'Volver a leer la lección'])}</summary>${curatedHtml({ ...nextLes, task: null }, 1)}</details>` : curatedHtml(nextLes, 1)}
        ${moreRound.map((it) => itemHtml(it, 'm')).join('')}
        <button class="btn red" id="mrgo">${L(['Check my answers', 'Corriger mes réponses', 'Korije repons mwen yo', 'Corregir mis respuestas'])}</button></div>`;
    } else if (moreRound.length) {
      deepHtml = `<div class="card c" id="deep"><h3>${strong ? '🚀 ' + L(['Go deeper', 'Va plus loin', 'Ale pi fon', 'Profundiza']) : '🔁 ' + L(['More practice', 'Plus de pratique', 'Plis pratik', 'Más práctica'])} · ⏱ ${left} min ${L(['left', 'restantes', 'ki rete', 'restantes'])}</h3>
        <p>${strong ? L([`You finished fast and well. This subject is planned for ${b.minutes} min, so keep going with harder work — round ${k + 1}:`, `Tu as fini vite et bien. Cette matière est prévue pour ${b.minutes} min : continue avec un travail plus difficile — série ${k + 1} :`, `Ou fini vit e byen. Matyè sa a prevwa pou ${b.minutes} min, kidonk kontinye ak travay ki pi difisil — wonn ${k + 1}:`, `Terminaste rápido y bien. Esta materia está prevista para ${b.minutes} min: sigue con trabajo más difícil — ronda ${k + 1}:`])
          : moving ? L([`Read the parts you missed again, then try these questions. At ${MOVE_PCT}% the next lesson opens.`, `Relis les parties manquées, puis essaie ces questions. À ${MOVE_PCT} %, la leçon suivante s'ouvre.`, `Reli pati ou rate yo, apre sa eseye kesyon sa yo. A ${MOVE_PCT}%, pwochen leson an louvri.`, `Relee las partes que fallaste y prueba estas preguntas. Con ${MOVE_PCT} % se abre la siguiente lección.`])
          : L([`This subject is planned for ${b.minutes} min and you have used ${used}. Practice more until the time is used — round ${k + 1}:`, `Cette matière est prévue pour ${b.minutes} min et tu en as utilisé ${used}. Pratique encore jusqu'à la fin du temps — série ${k + 1} :`, `Matyè sa a prevwa pou ${b.minutes} min e ou itilize ${used}. Pratike plis jiskaske tan an fini — wonn ${k + 1}:`, `Esta materia está prevista para ${b.minutes} min y has usado ${used}. Practica más hasta completar el tiempo — ronda ${k + 1}:`])}</p>
        ${hist}${roundFeedback()}${strong && k === 0 ? inner : ''}${await roundLessons(moreRound, b.skills8 || [])}${moreRound.map((it) => itemHtml(it, 'm')).join('')}
        <button class="btn red" id="mrgo">${L(['Check this round', 'Corriger cette série', 'Korije wonn sa a', 'Corregir esta ronda'])}</button></div>`;
    } else {
      const prevDeep = (S.rec.work || []).find((w) => w.id === `deep-${today()}-${subject}`)?.text || '';
      deepHtml = `<div class="card c" id="deep"><h3>✍️ ${L(['Last task', 'Dernière tâche', 'Dènye travay', 'Última tarea'])} · ⏱ ${left} min ${L(['left', 'restantes', 'ki rete', 'restantes'])}</h3>${hist}
        <p>${L(['Explain the hardest question you did today as if you were teaching it to someone, step by step, and make up one harder question of your own with its answer.', 'Explique la question la plus difficile d\'aujourd\'hui comme si tu l\'enseignais, étape par étape, et invente une question plus difficile avec sa réponse.', 'Eksplike kesyon ki te pi difisil jodi a tankou w ap anseye l, etap pa etap, epi envante yon kesyon ki pi difisil ak repons li.', 'Explica la pregunta más difícil de hoy como si la enseñaras, paso a paso, e inventa una pregunta más difícil con su respuesta.'])}</p>
        ${txtBox(`<textarea id="deepw">${esc(prevDeep)}</textarea>`)}<button class="btn" id="deepsave">${t('save')}</button></div>`;
    }
    lastPool = lastPool.concat(moreRound);
  }
  let h = `<a href="#/student">← ${t('back')}</a><h2>${esc(subjName(subject))}${b.title ? ' — ' + esc(b.title) : ''}</h2>
    ${hookFits(b) ? `<p class="notice">✨ ${t('hook')}: ${esc(b.hook.text)}</p>` : ''}${b.world ? `<p>🌍 <b>${t('world')}:</b> ${esc(b.world)}</p>` : ''}
    ${b.movedOn?.length ? `<p class="notice">✅ ${L(['You understood', 'Tu as compris', 'Ou konprann', 'Entendiste'])}: <b>${esc(curatedTitle({ skills8: b.movedOn }))}</b>. ${L(['Today you move on.', "Aujourd'hui tu avances.", 'Jodi a ou avanse.', 'Hoy avanzas.'])}</p>` : ''}
    ${b.focus ? `<p><b>${t('today')}:</b> ${esc(b.focus)}</p>` : ''}${b.reteach ? `<p class="notice">🔁 ${L(['Reteach — this time as', 'Nouvelle explication — cette fois en'])} <b>${esc(b.format)}</b>.</p>` : ''}
    ${b.repair?.length ? `<div class="card"><h3>🧩 ${t('warmup')}: ${L(['repair', 'réparation'])}</h3>${b.repair.map((r) => `<p>${esc(r.skill)} — ${esc(skillName(r.skill))}${r.root && /grade [4-6]/.test(r.root) ? ` <span class="tag warn">${L(['starts at', 'commence en', 'kòmanse nan'])} ${esc(r.root)}</span>` : ''}${r.fixFirst?.length ? `<br><span class="small">🌱 ${L(['start with', 'commence par', 'kòmanse ak'])}: ${r.fixFirst.map((n) => esc(nodeName(n))).join(' → ')}</span>` : ''}</p>`).join('')}</div>` : ''}
    ${subject === 'movement' ? `<div class="card"><p>${esc(b.parts[0].text)}</p></div>` : ''}${b.experiment ? experimentHtml(b.experiment) : ''}${b.task ? `<div class="card"><h3>${L(['Task', 'Tâche'])}</h3><p>${esc(b.task)}</p>${howtoInline(b.task)}${(subject === 'science' ? labFormHtml : workBoxHtml)(`task-W${plan.week}-${subject}`, { subject: gradeSubject(subject), title: `${subjName(subject)} W${plan.week} — task`, prompt: b.task, kind: 'task', minWords: subject === 'english' ? 350 : 60, rubric: { 'Does every part of the task': 4, 'Accurate and specific': 4, 'Reasoning and explanation': 4, 'Clear writing': 4 } })}</div>` : ''}
    ${repairHtml}${warm.length ? `<div class="card"><h3>🔥 ${t('warmup')} (${warm.length})</h3><p class="small mut">${repairQs.length ? L(['Questions from your repair lesson above. Check each answer with ✓.', 'Questions de ta leçon de réparation ci-dessus. Vérifie chaque réponse avec ✓.', 'Kesyon sou leson reparasyon ki anwo a. Verifye chak repons ak ✓.', 'Preguntas de tu lección de repaso de arriba. Comprueba cada respuesta con ✓.']) : (revToday && !warm.some((it) => it.tier) ? L(['Quick start: questions from today\'s lesson. Check each answer with ✓.', 'Pour commencer : questions de la leçon du jour. Vérifie chaque réponse avec ✓.', 'Pou kòmanse: kesyon sou leson jodi a. Verifye chak repons ak ✓.', 'Para empezar: preguntas de la lección de hoy. Comprueba cada respuesta con ✓.']) : L(['Quick review from your last lessons. Check each answer with ✓.', 'Révision rapide de tes dernières leçons. Vérifie chaque réponse avec ✓.', 'Revizyon rapid sou dènye leson ou yo. Verifye chak repons ak ✓.', 'Repaso rápido de tus últimas lecciones. Comprueba cada respuesta con ✓.']))}</p>${warm.some((it) => it.tier) ? `<p class="small">🧠 ${L(['Remembering is what makes learning last: these questions come from lessons you did about a day, a week and a month ago.', 'Se rappeler, c\'est ce qui fait durer l\'apprentissage : ces questions viennent de leçons faites il y a environ un jour, une semaine et un mois.', 'Sonje se sa ki fè sa w aprann rete: kesyon sa yo soti nan leson ou te fè gen anviwon yon jou, yon semèn ak yon mwa.', 'Recordar es lo que hace que lo aprendido dure: estas preguntas vienen de lecciones de hace un día, una semana y un mes.'])}</p>` : ''}${warm.map((it) => (it.tier ? `<p class="small mut">↺ ${{ day: L(['from about a day ago', 'd\'il y a environ un jour', 'sa gen anviwon yon jou', 'de hace un día']), week: L(['from about a week ago', 'd\'il y a environ une semaine', 'sa gen anviwon yon semèn', 'de hace una semana']), month: L(['from about a month ago', 'd\'il y a environ un mois', 'sa gen anviwon yon mwa', 'de hace un mes']) }[it.tier]}</p>` : '') + itemHtml(it, 'p')).join('')}</div>` : ''}
    ${b.minutes && subject !== 'movement' ? `<p class="small mut">⏱ ${L(['Planned time for this subject', 'Temps prévu pour cette matière', 'Tan ki prevwa pou matyè sa a', 'Tiempo previsto para esta materia'])}: <b>${b.minutes} min</b>${focusRounds(b.minutes) > 1 ? ` · ${L([`${focusRounds(b.minutes)} focus rounds of about ${ROUND_MIN} min, with a ${BREAK_MIN}-min stretch break between them`, `${focusRounds(b.minutes)} séances de concentration d'environ ${ROUND_MIN} min, avec ${BREAK_MIN} min de pause entre elles`, `${focusRounds(b.minutes)} wonn konsantrasyon anviwon ${ROUND_MIN} minit, ak ${BREAK_MIN} minit poz ant yo`, `${focusRounds(b.minutes)} rondas de concentración de unos ${ROUND_MIN} min, con ${BREAK_MIN} min de pausa entre ellas`])}` : ''}</p><div id="brk" class="notice" hidden></div>` : ''}
    ${subject !== 'movement' && b.minutes ? '<div id="cdbar" class="cdbar"></div>' : ''}
    ${watchNotice()}${subHtml}${ptableLink(b)}${lessonsHtml}${verbHtml}${aiLessonSlot(b)}`;
  if (practice.length) h += `<div class="card"><h3>${t('practice')}</h3>${practice.map((it) => itemHtml(it, 'p')).join('')}</div>`;
  // A1/A2: a block with no lesson task still gets written work: science a CER lab report on the week's topic,
  // English / world a written response; scored by Claude (owner, Dec 20 2026: "we really need to challenge this student")
  if (!/data-work=|data-labid=/.test(h) && ['science', 'english', 'world'].includes(subject)) {
    const topic = b.title || b.focus || subjName(subject), id = `task-W${plan.week}-${subject}`;
    const m = { subject: gradeSubject(subject), title: `${subjName(subject)} W${plan.week} — ${topic}`, kind: 'task', rubric: { 'Does every part of the task': 4, 'Accurate and specific': 4, 'Reasoning and explanation': 4, 'Clear writing': 4 } };
    h += subject === 'science'
      ? `<div class="card"><h3>🧪 ${L(['Investigation of the week', 'Investigation de la semaine', 'Envestigasyon semèn nan', 'Investigación de la semana'])}</h3><p>${L([`Plan and run a small, safe investigation at home about this week’s topic (${esc(topic)}): change one thing, measure another, three trials each. Then write it up below.`, `Prépare et réalise une petite expérience sans danger sur le thème de la semaine (${esc(topic)}) : change une chose, mesure-en une autre, trois essais. Puis rédige ci-dessous.`, `Planifye epi fè yon ti eksperyans san danje sou tèm semèn nan (${esc(topic)}): chanje yon bagay, mezire yon lòt, twa esè. Apre ekri l anba a.`, `Planea y realiza una pequeña investigación segura sobre el tema de la semana (${esc(topic)}): cambia una cosa, mide otra, tres ensayos. Luego escríbelo abajo.`])}</p>${labFormHtml(id, { ...m, prompt: `Investigation on ${topic}` })}</div>`
      : `<div class="card"><h3>✍️ ${L(['Written response of the week', 'Réponse écrite de la semaine', 'Repons ekri semèn nan', 'Respuesta escrita de la semana'])}</h3><p>${subject === 'world'
        ? L([`Source analysis on ${esc(topic)}: pick one source from this week (a document, map, chart or account). Who made it, when and why? What does it show, what does it leave out, and how far can you trust it? 150+ words.`, `Analyse de source sur ${esc(topic)} : choisis une source de la semaine. Qui l’a faite, quand et pourquoi ? Que montre-t-elle, qu’omet-elle, quelle confiance lui accorder ? 150+ mots.`, `Analiz sous sou ${esc(topic)}: chwazi yon sous semèn nan. Kiyès ki fè l, kilè, poukisa? Kisa li montre, kisa li kite deyò, konbyen ou ka fè l konfyans? 150+ mo.`, `Análisis de fuente sobre ${esc(topic)}: elige una fuente de la semana. ¿Quién la hizo, cuándo y por qué? ¿Qué muestra, qué omite y cuánto puedes confiar en ella? 150+ palabras.`])
        : L([`Write a paragraph on ${esc(topic)}: make a clear point, support it with two pieces of evidence from what you read this week, and explain how the evidence proves your point. 150+ words.`, `Écris un paragraphe sur ${esc(topic)} : une idée claire, deux preuves tirées de tes lectures de la semaine, et explique comment elles prouvent ton idée. 150+ mots.`, `Ekri yon paragraf sou ${esc(topic)}: yon pwen klè, de prèv nan sa ou li semèn sa a, epi eksplike kijan prèv yo pwouve pwen ou. 150+ mo.`, `Escribe un párrafo sobre ${esc(topic)}: una idea clara, dos evidencias de tus lecturas de la semana y explica cómo la prueban. 150+ palabras.`])}</p>
        ${workBoxHtml(id, { ...m, prompt: subject === 'world' ? `Source analysis on ${topic}` : `Evidence paragraph on ${topic}`, minWords: 150 })}</div>`;
  }
  if (b.stretch) h += `<div class="card c"><h3>🏔 ${t('stretch')}</h3><p>${esc(b.stretch)}</p>${b.stretchExtra ? `<p>⬆ ${esc(b.stretchExtra)}</p>` : ''}${howtoInline(b.stretch + ' ' + (b.stretchExtra || ''))}</div>`;
  if (check.length) h += `<div class="card c" id="ck"><h3>✅ ${t('check')} (${check.length})</h3>${res.check != null ? `<p>${tag(res.check >= MASTERY_PCT ? 'ok' : 'warn', res.check + '%')}</p>${res.rushedCheck ? `<p class="small warn">⚡ ${L(['answered very fast', 'répondu très vite', 'reponn twò vit', 'respondido muy rápido'])}</p>` : ''}` : `<div id="cklock"></div><div id="ckbody" hidden>${check.map((it) => itemHtml(it, 'c')).join('')}<button class="btn red" id="ckgo">${t('submit')}</button></div>`}</div>`;
  else h += `<button class="btn red" id="fin">${t('finish')}</button>`;
  if (subject === 'english' && S.C.essays) h += essayCardHtml(S.C.essays, plan.week, plan.day);   // a full scored essay every week
  if (subject === 'art') h += `<div class="card c" id="artcard"><h3>🎨 ${L(['Your artwork today', "Ton œuvre d'aujourd'hui", 'Travay atizay ou jodi a', 'Tu obra de hoy'])}</h3>
    <p class="small">${L(['Make today\'s piece on paper (pencil, pen, crayons, paint, collage — whatever you have). Then take a clear photo of it in good light and say what you did.', "Fais l'œuvre du jour sur papier (crayon, stylo, crayons de couleur, peinture, collage — ce que tu as). Puis prends-la en photo, bien éclairée, et explique ce que tu as fait.", 'Fè travay jodi a sou papye (kreyon, plim, kreyon koulè, penti, kolaj — sa ou genyen). Apre sa pran yon bon foto li nan bon limyè epi di sa ou fè.', 'Haz la obra de hoy en papel (lápiz, bolígrafo, colores, pintura, collage: lo que tengas). Luego hazle una foto clara con buena luz y explica lo que hiciste.'])}</p>
    <input type="file" id="artfile" accept="image/*" capture="environment"><div id="artprev"></div>
    <label class="small">${L(['What did you make? Which elements and techniques did you use? What would you change next time?', "Qu'as-tu fait ? Quels éléments et techniques as-tu utilisés ? Que changerais-tu la prochaine fois ?", 'Kisa ou fè? Ki eleman ak teknik ou itilize? Kisa ou ta chanje pwochen fwa?', '¿Qué hiciste? ¿Qué elementos y técnicas usaste? ¿Qué cambiarías la próxima vez?'])}</label>
    ${txtBox(`<textarea id="arttext">${esc((S.rec.work || []).find((w) => w.id === `art-${today()}`)?.text || '')}</textarea>`)}
    <button class="btn red" id="artsave">${L(['Save my artwork', 'Enregistrer mon œuvre', 'Sere travay mwen', 'Guardar mi obra'])}</button> <span id="artmsg"></span></div>`;
  h += deepHtml;
  app.innerHTML = h; afterRender();
  if ($('#artsave')) {
    let photo = null;
    $('#artfile').onchange = async () => { const f = $('#artfile').files[0]; if (!f) return; try { photo = await shrinkPhoto(f); $('#artprev').innerHTML = `<img src="${photo}" alt="" style="max-width:100%;border-radius:8px;margin:8px 0">`; } catch { $('#artprev').innerHTML = `<p class="fb no">${L(['That file is not a photo.', "Ce fichier n'est pas une photo.", 'Fichye sa a se pa yon foto.', 'Ese archivo no es una foto.'])}</p>`; } };
    $('#artsave').onclick = async () => {
      const tx = $('#arttext').value.trim();
      if (!photo || !tx) return ($('#artmsg').innerHTML = `<span class="fb no">${L(['Add a photo and a few sentences first.', "Ajoute d'abord une photo et quelques phrases.", 'Mete yon foto ak kèk fraz anvan.', 'Primero añade una foto y unas frases.'])}</span>`);
      const id = 'art-' + today() + '-' + Date.now().toString(36);
      const list = pruneCaptures(await S.store.loadCaptures(S.session));
      list.push({ id, kind: 'art', at: new Date().toISOString(), where: 'art:' + (b.skills8 || []).join(','), img: photo, note: tx.slice(0, 500) });
      await S.store.saveCaptures(S.session, pruneCaptures(list));
      upsertWork({ id: `art-${today()}`, kind: 'artwork', category: 'project', subject: 'art', title: (b.title || 'Art') + ' — artwork', text: tx, photo: id, date: today() });
      await save(); $('#artmsg').innerHTML = `<span class="fb ok">✓ ${L(['Saved for your parent', 'Enregistré pour ton parent', 'Sere pou paran ou', 'Guardado para tu padre o madre'])}</span>`; photo = null; $('#artfile').value = '';
    };
  }
  bindPractice();
  // Effort gate (engine/effort.js): the check opens once every practice question is tried — no minimum time, no waiting
  const pIds = practice.map((x) => x.id), ansAt = {};
  // questions already met (earlier checks, practice tried, today's warm-up and practice) are recall, never "too fast"
  const seen = new Set([...pIds, ...rev.map((x) => x.id)]);
  for (const day of S.rec.days || []) for (const r of Object.values(day.results || {})) [...(r.items || []), ...(r.tried || [])].forEach((id) => seen.add(id));
  const ansList = () => check.filter((it) => ansAt[it.id]).map((it) => ({ at: ansAt[it.id], words: wordCount(it.q || '', it.o || []), seen: seen.has(it.id) }));
  let ckOpenedAt = Date.now();
  const updateGate = () => {
    if (!$('#cklock')) return;
    const g = gate(res, pIds);
    if (!g.practiceLeft && !res.practiceOk) { res.practiceOk = true; save(); }
    const redo = res.rushedOnce && res.check == null ? `<p class="notice">⚡ ${L(['Your last check was answered too fast to have read the questions, so it did not count. Here are other questions — read each one before answering.', "Ta dernière vérification a été répondue trop vite pour avoir lu les questions : elle ne compte pas. Voici d'autres questions — lis chacune avant de répondre.", 'Dènye verifikasyon ou te reponn twò vit pou w te li kesyon yo, kidonk li pa konte. Men lòt kesyon — li chak kesyon anvan ou reponn.', 'Tu última comprobación se respondió demasiado rápido para haber leído las preguntas, así que no contó. Aquí tienes otras preguntas: lee cada una antes de responder.'])}</p>` : '';
    if (g.open) { if ($('#ckbody').hidden) { $('#ckbody').hidden = false; ckOpenedAt = Date.now(); } $('#cklock').innerHTML = redo; return; }
    $('#cklock').innerHTML = `<p class="notice">🔒 ${L(['The check opens when you have tried every practice question above with ✓', "La vérification s'ouvre quand tu as essayé chaque question d'entraînement ci-dessus avec ✓", 'Verifikasyon an ap louvri lè ou fin eseye chak kesyon pratik ki anwo yo ak ✓', 'La comprobación se abre cuando hayas intentado cada pregunta de práctica de arriba con ✓'])} (${pIds.length - g.practiceLeft}/${pIds.length}).</p>${moving ? `<button class="btn" id="iknow">✅ ${L(['I understand this — take me to the check', 'J\'ai compris — aller à la vérification', 'Mwen konprann — mennen m nan verifikasyon an', 'Ya lo entiendo — ir a la comprobación'])}</button>` : ''}`;
    if ($('#iknow')) $('#iknow').onclick = async () => { res.practiceOk = true; res.skippedPractice = true; await save(); updateGate(); };
  };
  S.onTried = async (id) => { if (!pIds.includes(id) || (res.tried ||= []).includes(id)) return; res.tried.push(id); updateGate(); await save(); };
  // a written or spoken answer already saved (an earlier session of the same unit) counts as tried
  for (const it of practice) if (it.type === 'write' && wordCount((S.rec.work || []).find((w) => w.id === 'wr-' + it.id)?.text || '') >= 10) S.onTried(it.id);
  updateGate();
  if ($('#ckbody')) ['change', 'input'].forEach((ev) => $('#ckbody').addEventListener(ev, (e) => { const id = e.target.closest('[data-item]')?.dataset.item; if (id && !ansAt[id]) ansAt[id] = Date.now(); }));
  if ($('#ckgo')) $('#ckgo').onclick = async () => {
    // rapid guessing: most answers within a few seconds of each other → this check does not count (once)
    if (rushed(ckOpenedAt, ansList()) && !res.rushedOnce) {
      res.rushedOnce = true; res.rotation = (res.rotation || 0) + 1;   // other questions at once, no waiting
      S.rec.flags.push({ date: today(), kind: 'rushed', msg: `${subjName(subject)}: check answered too fast to have been read (rapid guessing) — not counted; new questions given` });
      await save(); block(subject); return;
    }
    await runPending(app, check); await saveWritten(app, check.concat(practice), gradeSubject(subject), res.topic || subjName(subject));
    let right = 0, answered = 0; const ac = auto(check);
    for (const it of ac) { const v = answerOf(it, 'c'); if (!isBlank(v)) { answered++; if (isRight(it, v)) right++; } }
    if (answered < ac.length && !confirm(L([`${ac.length - answered} blank — submit anyway? Blanks count as not correct for today's check.`, `${check.length - answered} vide(s) — envoyer quand même ?`]))) return;
    res.check = ac.length ? Math.round((right / ac.length) * 100) : 100; res.items = check.map((x) => x.id); res.endedAt = new Date().toISOString();
    if (rushed(ckOpenedAt, ansList())) { res.rushedCheck = true; S.rec.flags.push({ date: today(), kind: 'rushed', msg: `${subjName(subject)}: check retaken and again answered very fast (${res.check}%)` }); }
    try { logTime(S.rec, { date: today(), subject, startedAt: res.startedAt, endedAt: res.endedAt }); } catch {}
    addGrade(S.rec, { date: today(), subject: gradeSubject(subject), category: plan.day === 5 ? 'test' : 'daily', title: `${plan.day === 5 ? 'Friday review' : 'Mastery check'} W${plan.week}D${plan.day}: ${res.topic}`, score: right, max: check.length, source: { kind: 'check', ref: { date: today(), subject } } });
    for (const sk of b.substitute ? [b.substitute.skill] : b.k12?.skill ? [evidenceKey(subject, b.k12.skill)] : b.skills8 || []) addEvidence(S.rec, sk, today(), res.check, `check ${today()}`, check.map((x) => x.id));
    await save(); block(subject);
  };
  if ($('#fin')) $('#fin').onclick = async () => { res.endedAt = new Date().toISOString(); try { logTime(S.rec, { date: today(), subject, startedAt: res.startedAt, endedAt: res.endedAt }); } catch {} await save(); go('#/student'); };
  // break reminder between focus rounds (engine/review.js)
  clearInterval(S.brkTimer);
  if ($('#brk') && res.startedAt && res.check == null && focusRounds(b.minutes) > 1) {
    const tick = () => { if (!document.body.contains($('#brk'))) return clearInterval(S.brkTimer);
      const min = (Date.now() - new Date(res.startedAt)) / 60000, k = Math.floor(min / (ROUND_MIN + BREAK_MIN)), inBreak = min - k * (ROUND_MIN + BREAK_MIN) >= ROUND_MIN && k < focusRounds(b.minutes) - 1;
      $('#brk').hidden = !inBreak; if (inBreak) $('#brk').textContent = '⏸ ' + L([`Break time (${BREAK_MIN} min): stand up, stretch, drink some water, then come back for the next round.`, `Pause (${BREAK_MIN} min) : lève-toi, étire-toi, bois de l'eau, puis reviens pour la séance suivante.`, `Poz (${BREAK_MIN} minit): kanpe, detire kò w, bwè yon ti dlo, apre sa tounen pou pwochen wonn nan.`, `Pausa (${BREAK_MIN} min): levántate, estírate, bebe agua y vuelve para la siguiente ronda.`]); };
    tick(); S.brkTimer = setInterval(tick, 30000);
  }
  $$('[data-vchk]').forEach((btn) => btn.onclick = async () => {
    const card = btn.closest('[data-verb]'), it = verbItems[+card.dataset.verb], v = $('input', card).value, fb = $('.fb', card);
    const r = checkForm(v, it.answer); if (r === 'blank') return;
    fb.className = 'fb ' + (r === 'wrong' ? 'no' : 'ok');
    fb.textContent = r === 'right' ? ' ✓' : r === 'accent' ? ` ✓ ${L(['— check the accent:', '— attention à l\'accent :', '— gade aksan an:', '— revisa el acento:'])} ${it.answer}` : ` ✗ ${it.pronoun} ${it.answer}`;
    S.rec.verbs ||= {}; recordForm(S.rec.verbs, it.id, r, today()); await save();
  });
  if ($('#mrgo')) $('#mrgo').onclick = async () => {
    await runPending(app, moreRound); await saveWritten(app, moreRound, gradeSubject(subject), res.topic || subjName(subject));
    let right = 0, answered = 0; const fb = [];
    for (const it of moreRound) { if (it.type === 'write') { if (answerOf(it, 'm')?.trim()) answered++; continue; } const v = answerOf(it, 'm'), ok = !isBlank(v) && isRight(it, v); if (!isBlank(v)) { answered++; if (ok) right++; } fb.push({ q: it.q, v: isBlank(v) ? '' : String(it.type === 'mc' ? it.o?.[Number(v)] ?? v : v), ok, a: it.type === 'mc' ? it.o?.[it.a] : Array.isArray(it.a) ? it.a[0] : it.a, why: it.why }); }
    S.lastRound = { subject, fb };   // shown above the next round: every wrong answer with the right one and why
    { const m = (res.more ||= { rounds: [] }), w = new Set(m.wrong || []);
      moreRound.forEach((it, i) => { const base = it.id.replace(/^m\d+-/, ''); if (fb[i].ok) w.delete(base); else w.add(base); });
      m.wrong = [...w]; }
    if (!answered) return alert(L(['Answer the questions first.', 'Réponds d\'abord aux questions.', 'Reponn kesyon yo anvan.', 'Responde primero las preguntas.']));
    const r = addRound(res, b.minutes, { right, of: auto(moreRound).length });
    (res.more.seen ||= []).push(...moreRound.map((x) => baseId(x.id)));
    if (moving && auto(moreRound).length) {   // moving on counts as a real check of that lesson
      const pct = Math.round(right / auto(moreRound).length * 100), ids = moreRound.map((x) => baseId(x.id));
      if (nextStage) { res.more.rounds.at(-1).stage = nextStage.stage; res.more.rounds.at(-1).lesson = nextStage.skill; addEvidence(S.rec, nextStage.skill, today(), pct, `check ${today()} (moved on)`, ids); }
      else if (res.check < MOVE_PCT && !res.more.passed && pct >= MOVE_PCT && ids.every((id) => pool.some((x) => x.id === id))) {
        res.more.passed = true; for (const sk of b.substitute ? [] : b.skills8 || []) addEvidence(S.rec, sk, today(), pct, `check ${today()} (retry)`, ids); }
    }
    try { logTime(S.rec, { date: today(), subject, startedAt: new Date(new Date(r.to) - r.min * 60000).toISOString(), endedAt: r.to }); } catch {}
    await save(); block(subject);
  };
  if ($('#deepsave')) $('#deepsave').addEventListener('click', async () => { if (!$('#deepw').value.trim() || !res.more || res.more.done) return; const r = addRound(res, b.minutes, { written: true, left: 0 }); try { logTime(S.rec, { date: today(), subject, startedAt: new Date(new Date(r.to) - r.min * 60000).toISOString(), endedAt: r.to }); } catch {} await save(); setTimeout(() => block(subject), 400); });
  if ($('#deepsave')) $('#deepsave').onclick = async () => { const tx = $('#deepw').value; if (!tx.trim()) return; upsertWork({ id: `deep-${today()}-${subject}`, kind: 'go deeper', category: 'daily', subject: gradeSubject(subject), title: (b.title || subject) + ' — ' + L(['go deeper', 'aller plus loin', 'ale pi fon', 'profundizar']), text: tx, date: today() }); await save(); $('#deepsave').textContent = '✓'; };
  if ($('#subsave')) $('#subsave').onclick = async () => { const tx = $('#subch').value; if (!tx.trim()) return; upsertWork({ id: `sub-${today()}-${subject}`, kind: 'substitute challenge', category: 'daily', subject: gradeSubject(subject), title: b.substitute?.name || b.title || subject, text: tx, date: today() }); await save(); $('#subsave').textContent = '✓'; };
  if ($('#labsave')) $('#labsave').onclick = async () => { upsertWork({ id: `lab-${today()}-${subject}`, kind: 'lab report', category: 'project', subject: gradeSubject(subject), title: b.experiment.title, text: $('#lab').value, date: today() }); await save(); $('#labsave').textContent = '✓'; };
  if ($('#aigo')) $('#aigo').onclick = () => aiLesson(b);
}
const gradeSubject = (s) => (s === 'studio' ? 'ai' : s);
const skillName = (id) => Object.values(S.C.skillmap.grade7).flat().concat(Object.values(S.C.skillmap.grade8).flat()).find((x) => x.id === id)?.name || id;
function experimentHtml(x) { return `<div class="card c"><h3>🧪 ${esc(x.title)}</h3><p><b>${esc(x.question)}</b></p><p class="small">${L(['Materials', 'Matériel'])}: ${x.materials.map(esc).join(', ')}</p><p class="notice">⚠️ ${esc(x.safety)}</p><ol>${x.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol><details><summary>${L(['After the experiment: what to expect', 'Après : ce qu\'on attend'])}</summary><p>${esc(x.expected)}</p></details><label for="lab">${L(['Lab report (table, graph description, conclusion, one source of error)', 'Compte rendu'])}</label>${txtBox(`<textarea id="lab"></textarea>`)}<button class="btn" id="labsave">${t('save')}</button></div>`; }
async function unitHtml(ref, b) {
  const u = await learnUnit(ref); if (!u) return '';
  return `<div class="card"><h3>📘 ${esc(u.t)}</h3><p class="mut">${esc(u.s)}</p><div class="small"><b>Goals:</b> ${u.goals.map(esc).join(' · ')}</div><div class="body">${u.body}</div><p class="small">💬 ${esc(u.explain)}</p></div>`;   // first-party lesson HTML from /learn (validated by tools/check.js)
}
function itemHtml(it, p) {
  if (it.type === 'code') { (S.codeItems ||= {})[it.id] = it; return codeItemHtml(it, p); }
  if (it.type === 'write') return writeItemHtml(it, p);
  return `<div class="card" data-item="${esc(it.id)}" data-p="${p}"><p class="q">${esc(it.q)}</p>${it.code ? `<pre class="codeblk"><code>${esc(it.code)}</code></pre>` : ''}${it.play ? `<p><button type="button" class="btn sm" data-play="${esc(it.play)}">▶ ${L(['Play', 'Écouter', 'Jwe', 'Escuchar'])}</button></p>` : ''}${it.type === 'mc' ? `<div class="opts">${it.o.map((o, k) => `<label class="opt"><input type="radio" name="${p}-${esc(it.id)}" value="${k}"> ${esc(o)}</label>`).join('')}</div>` : numBox(`<input type="text" inputmode="decimal" autocomplete="off" name="${p}-${esc(it.id)}" style="max-width:220px">`)}${p === 'p' ? `<button class="btn sm ghost" data-chk>✓</button><span class="fb"></span>` : ''}</div>`;
}
const answerOf = (it, p) => it.type === 'code' ? $(`[data-item="${CSS.escape(it.id)}"][data-p="${p}"]`)?.dataset.pass : it.type === 'write' ? $(`[data-item="${CSS.escape(it.id)}"][data-p="${p}"] textarea`)?.value : it.type === 'mc' ? $(`input[name="${p}-${CSS.escape(it.id)}"]:checked`)?.value : $(`input[name="${p}-${CSS.escape(it.id)}"]`)?.value;
const isRight = (it, v) => it.type === 'code' ? v === 'pass' : it.type === 'write' ? false : (it.type === 'mc' ? Number(v) === it.a : canonNum(v) !== null && canonNum(v) === canonNum(it.a));
const auto = (xs) => xs.filter((x) => x.type !== 'write');   // written answers are scored by Claude, not counted in the auto score
function bindPractice() {
  $$('[data-chk]').forEach((btn) => btn.onclick = () => {
    const card = btn.closest('[data-item]'), it = { id: card.dataset.item };
    const inp = $('input:checked', card) || $('input[type=text]', card); const fb = $('.fb', card);
    const mc = !!$('input[type=radio]', card);
    const src = practiceLookup[card.dataset.item]; if (!src || !inp?.value) return;
    const ok = isRight(src, inp.value); fb.className = 'fb ' + (ok ? 'ok' : 'no'); fb.textContent = ok ? ' ✓' : ` ✗ ${src.why ? '— ' + src.why : ''}`;
    S.onTried?.(card.dataset.item);
  });
}
const practiceLookup = new Proxy({}, { get: (_, id) => lastPool.find((x) => x.id === id) });
let lastPool = [];
// The parent's AI connection is shared by all their students (owner, Dec 6 2026). Each student's record is encrypted
// with that student's own codes, so the family copy lives on the parent's device and is copied into each record they open.
const FAMILY_AI = 'desalin.academy.aiCfg';
function familyAi() { try { const c = JSON.parse(localStorage.getItem(FAMILY_AI) || 'null'); return c?.provider ? c : null; } catch { return null; } }
function setFamilyAi(c) { try { localStorage.setItem(FAMILY_AI, JSON.stringify(c)); } catch { /* storage blocked: record copy still works */ } }
const usable = (c) => !!(c?.provider && c.provider !== 'curated');
function aiCfg() { const own = S.rec?.aiCfg; return usable(own) ? own : familyAi() || own || null; }
function aiLessonSlot(b) { const cfg = aiCfg(); return cfg && cfg.provider !== 'curated' && b.skills8?.length ? `<p><button class="btn ghost sm" id="aigo">✨ ${L(['Extra lesson from AI', 'Leçon IA supplémentaire', 'Leson siplemantè IA'])}</button></p><div id="ai"></div>` : ''; }
async function aiLesson(b) {
  const req = { skill: b.skills8[0], skillName: skillName(b.skills8[0]), subject: b.subject, hook: b.hook?.text || '', level: b.level, format: b.format };
  $('#ai').innerHTML = `<p class="mut">⏳ ${L(['Writing your lesson… on a computer without a graphics card this can take 1–3 minutes. You can keep working below.', 'Écriture de ta leçon… sans carte graphique, cela peut prendre 1 à 3 minutes. Tu peux continuer en dessous.', 'N ap ekri leson ou… san kat grafik sa ka pran 1 a 3 minit. Ou ka kontinye travay anba a.'])}</p>`; if ($('#aigo')) $('#aigo').disabled = true;
  try {
    const les = await generateLesson(aiCfg(), req); const v = validateLesson(les, req, S.C.skillmap);
    if (!v.ok) { S.rec.flags.push({ date: today(), kind: 'ai', msg: 'AI lesson rejected: ' + v.errors.join('; ') }); await save(); $('#ai').innerHTML = err(L(['The AI lesson did not pass the checks, so it is not shown.', 'La leçon IA n\'a pas passé les contrôles.'])); return; }
    $('#ai').innerHTML = `<div class="card"><span class="tag at">${L(['AI-generated · not checked by a teacher', 'Écrit par l\'IA · non vérifié par un enseignant', 'IA ekri l · pwofesè pa verifye l'])}</span><p class="small mut">${L(['AI can make mistakes, especially in math. If something looks wrong, tell your parent.', 'L\'IA peut se tromper, surtout en maths. Si quelque chose semble faux, dis-le à ton parent.', 'IA ka fè erè, sitou nan matematik. Si yon bagay sanble pa bon, di paran ou.'])}</p><h3>${esc(les.title)}</h3><p>${esc(les.explain)}</p><div class="ex">${esc(les.example)}</div><p>🏔 ${esc(les.stretch)}</p></div>`;
  } catch (e) { $('#ai').innerHTML = err(e); }
}


// ---------- a /learn unit on its own (with its quiz as practice) ----------
async function lesson(ref) {
  const u = await learnUnit(ref); if (!u) throw new Error('lesson not found: ' + ref);
  lastPool = u.quiz.map((q, k) => ({ id: `${ref}-q${k}`, type: 'mc', q: q[0], o: q[1], a: q[2], why: q[3] }));
  if (!(await captureGate())) return;
  watchFocus('lesson:' + ref);
  app.innerHTML = `<a href="#/student">← ${t('back')}</a>${watchNotice()}${await unitHtml(ref)}<div class="card"><h3>${t('practice')}</h3>${lastPool.map((it) => itemHtml(it, 'p')).join('')}</div>`;
  bindPractice();
}

// ---------- end-of-day feedback ----------
async function feedback() {
  const d = dayRec(), plan = d.plan || await todayPlan();
  const subs = (plan.blocks || []).map((b) => b.subject).filter((s) => s !== 'movement');
  const F = d.feedback || { subjects: {} };
  app.innerHTML = `<div class="card"><h2>${t('feedback')}</h2>${subs.map((s) => `<h3>${esc(subjName(s))}</h3><p class="small">${t('difficulty')}</p>${scale(`d:${s}`, F.subjects[s]?.difficulty)}<p class="small">${t('interest')}</p>${scale(`i:${s}`, F.subjects[s]?.interest)}`).join('')}
    <label for="cf">${t('confused')}</label>${txtBox(`<textarea id="cf" style="min-height:60px">${esc(F.confused || '')}</textarea>`)}<label for="mo">${t('more')}</label>${txtBox(`<textarea id="mo" style="min-height:60px">${esc(F.more || '')}</textarea>`)}<label for="bo">${t('boring')}</label>${txtBox(`<textarea id="bo" style="min-height:60px">${esc(F.boring || '')}</textarea>`)}
    <p><b>${t('feel')}</b></p><div class="emoji">${scale('mood', F.mood, 5, ['😢', '🙁', '😐', '🙂', '😄'])}</div><p><button class="btn red" id="go">${t('submit')}</button></p><div id="msg"></div></div>`;
  bindScales(app, (n, v) => { const [k, s] = n.split(':'); if (k === 'mood') F.mood = v; else ((F.subjects[s] ||= {})[k === 'd' ? 'difficulty' : 'interest'] = v); });
  $('#go').onclick = async () => {
    if (typeof F.mood !== 'number') return ($('#msg').innerHTML = err(L(['Pick how you felt.', 'Choisis comment tu t\'es senti(e).'])));
    Object.assign(F, { confused: $('#cf').value, more: $('#mo').value, boring: $('#bo').value, at: new Date().toISOString() });
    const first = !d.feedback; d.feedback = F;
    const days = S.rec.settings.schedule.days; const n = new Date(today() + 'T12:00:00'); do n.setDate(n.getDate() + 1); while (!days.includes(n.getDay()));
    const changes = applyDay(S.rec, today(), d.results, F, new Date(n.getTime() - n.getTimezoneOffset() * 60000).toISOString().slice(0, 10));
    if (first) addGrade(S.rec, { date: today(), subject: 'participation', category: 'participation', title: 'Daily feedback', score: 1, max: 1, source: { kind: 'feedback', ref: today() } });
    await save();
    app.innerHTML = `<div class="card"><h2>🙏 ${L(['Thanks!', 'Merci !'])}</h2>${changes.length ? `<p>${L(['Tomorrow\'s plan changed:', 'Le plan de demain change :'])}</p><ul>${changes.map((c) => `<li>${esc(subjName(c.subject))}: ${esc(c.reason)}</li>`).join('')}</ul>` : ''}<a class="btn" href="#/student">${t('back')}</a></div>`;
  };
}

// ---------- AI Studio ----------
async function studio() {
  const St = S.C.studio, tier = S.rec.settings.hardware.tier, board = S.rec.studio.board;
  const cols = St.board;
  app.innerHTML = `<a href="#/student">← ${t('back')}</a><h2>🎬 ${t('studio')}</h2>
   <div class="card"><h3>${L(['Safety rules', 'Règles de sécurité'])}</h3><ul>${St.safety.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></div>
   ${St.phases.map((p) => `<div class="card c"><h3>${L(['Phase', 'Phase'])} ${p.phase}: ${esc(p.title)} <span class="mut small">(${L(['weeks', 'semaines'])} ${esc(p.weeks)})</span></h3><ul>${p.goals.map((g) => `<li>${esc(g)}</li>`).join('')}</ul><p class="small">${L(['Deliverables', 'À produire'])}: ${p.deliverables.map(esc).join(' · ')}</p></div>`).join('')}
   <div class="card"><h3>${L(['Your toolkit', 'Tes outils'])} <span class="tag at">${esc(tier)}</span></h3><p class="small mut">${esc(S.rec.settings.hardware.reason)}. ${esc(St.toolkit.note)}</p>${S.session?.role === 'parent' ? `<table><tr><th>Job</th><th>Tools</th></tr>${St.toolkit.rows.map((r) => `<tr><td>${esc(r.job)}</td><td>${r.tiers.includes(tier) ? esc(r.tools) : `<span class="mut">${esc(r.fallback || L(['not on this hardware yet', 'pas sur ce matériel']))}</span>`}</td></tr>`).join('')}</table>` : `<p>${L(['Use only the tools your parent has set up for you on the family computer or phone, and the Academy\'s own tools (🧰 How to show your work). Never install an app, open an outside site or create an account yourself.', 'Utilise seulement les outils que ton parent a installés pour toi et les outils de l\'Académie (🧰). N\'installe jamais une application, n\'ouvre pas de site extérieur et ne crée pas de compte toi-même.', 'Sèvi sèlman ak zouti paran ou enstale pou ou ak zouti Akademi an (🧰). Pa janm enstale yon aplikasyon, louvri yon sit deyò oswa kreye yon kont poukont ou.', 'Usa solo las herramientas que tu padre o tu madre haya preparado y las de la Academia (🧰). Nunca instales una aplicación, abras un sitio externo ni crees una cuenta tú solo.'])}</p>`}</div>
   <div class="card"><h3>🛠 ${L(['Build your own tools', 'Construis tes outils'])}</h3>${Object.entries(St.tools).map(([k, x]) => `<p><b>${esc(x.title)}</b> (${esc(x.language)}) — <a href="${esc(x.guide)}" target="_blank" rel="noopener">guide</a> · <a href="${esc(x.starter)}" target="_blank" rel="noopener">starter</a></p>`).join('')}</div>
   <div class="card"><h3>📋 ${L(['Project board', 'Tableau de projet'])}</h3><form id="nw"><input id="ttl" type="text" placeholder="${L(['New video idea…', 'Nouvelle idée…'])}" style="max-width:360px"> <button class="btn sm">+</button></form>
   <div class="kan">${cols.map((c, ci) => `<div><b class="small">${esc(c)}</b>${board.filter((x) => x.col === ci).map((x) => `<div class="it">${esc(x.title)}${ci < 4 ? ` <button class="btn sm ghost" data-mv="${x.id}">→</button>` : ''}</div>`).join('')}</div>`).join('')}</div>
   <p class="small mut">${L(['"Parent review" → "Approved" → "Published" can only be moved by your parent.', 'Seul ton parent peut approuver et publier.'])}</p></div>`;
  $('#nw').onsubmit = async (e) => { e.preventDefault(); const v = $('#ttl').value.trim(); if (!v) return; board.push({ id: 'v' + Date.now(), title: v, col: 0, created: today() }); await save(); studio(); };
  $$('[data-mv]').forEach((b) => b.onclick = async () => { const x = board.find((y) => y.id === b.dataset.mv); x.col++; if (x.col === 4) S.rec.approvals.push({ kind: 'video', id: x.id, title: x.title, at: new Date().toISOString() }); await save(); studio(); });
}

// ---------- baseline report (student sees it only after the parent releases it) ----------
// ---------- How to show your work on a phone (content/howto.json) ----------
const TOOLS = { graph: [graphTool, ['🛠 Open the grapher', '🛠 Ouvrir le grapheur', '🛠 Louvri grafè a']], sheet: [sheetTool, ['🛠 Open the sheet', '🛠 Ouvrir le tableur', '🛠 Louvri fèy kalkil la']], circuit: [circuitTool, ['🛠 Open the circuit tester', '🛠 Ouvrir le testeur de circuits', '🛠 Louvri tèstè sikui a']] };
const toolBtn = (sec) => sec.tool && TOOLS[sec.tool] ? `<p><button type="button" class="btn sm" data-tool="${sec.tool}">${L(TOOLS[sec.tool][1])}</button></p><div class="toolbox"></div>` : '';
// One listener for every tool button: the tool opens in place; "Put in my answer" adds to the answer box on the same card.
document.addEventListener('click', (e) => {
  const pb = e.target.closest?.('[data-play]');
  if (pb) { if (!playMusic(pb.dataset.play)) pb.insertAdjacentHTML('afterend', `<span class="small warn"> ${L(['Sound is not available on this device.', 'Le son n\'est pas disponible sur cet appareil.', 'Son pa disponib sou aparèy sa a.', 'El sonido no está disponible en este dispositivo.'])}</span>`); return; }
  const sb = e.target.closest?.('[data-say]');
  if (sb) { const l = sb.dataset.sayl || 'fr-FR'; speak(l, sb.dataset.say, sb.dataset.slow ? 0.7 : 0.9).then((r) => { const old = sb.parentElement.querySelector('.sayhelp'); if (old) old.remove(); if (r !== 'ok') sb.insertAdjacentHTML('afterend', `<span class="sayhelp">${speakHelp(r, l)}</span>`); }); return; }
  const b = e.target.closest?.('[data-tool]'); if (!b) return;
  const box = b.parentElement.nextElementSibling; if (!box?.classList.contains('toolbox')) return;
  if (box.dataset.open) { box.innerHTML = ''; delete box.dataset.open; return; }
  box.dataset.open = '1';
  TOOLS[b.dataset.tool][0](box, (text) => {
    const ta = b.closest('.card')?.querySelector('textarea:not([readonly])');
    if (ta) { ta.value = (ta.value.trim() ? ta.value.trimEnd() + '\n' : '') + text; ta.dispatchEvent(new Event('input')); ta.focus(); }
    else { navigator.clipboard?.writeText(text); }
    box.insertAdjacentHTML('beforeend', `<p class="small">✓ ${L(['Added to your answer.', 'Ajouté à ta réponse.', 'Li ajoute nan repons ou.'])}</p>`);
  });
});
const howtoSteps = (sec) => `<ol class="small">${Lx(sec.steps).map((x) => `<li style="white-space:pre-line;margin-bottom:6px">${esc(x)}</li>`).join('')}</ol>`;
// Help that opens inside a question or task that needs one of the tools, so the student never has to leave the page.
function howtoInline(text) {
  const H = S.C.howto; if (!H || !text) return '';
  return H.sections.filter((sec) => sec.id !== 'symbols' && new RegExp(sec.match, 'i').test(text)).map((sec) => `<details class="ex small"><summary>🧰 ${L(['How to do this on your phone', 'Comment faire sur ton téléphone', 'Kijan pou fè sa sou telefòn ou'])}: ${esc(Lx(sec.title))}</summary>${howtoSteps(sec)}</details>${toolBtn(sec)}`).join('');
}
function howtoCard() {
  const H = S.C.howto; if (!H) return '';
  const done = H.sections.filter((sec) => S.rec.howto?.[sec.id]).length;
  if (done === H.sections.length) return '';
  return `<div class="card" style="border-left:4px solid #1565c0"><h3>🧰 ${esc(Lx(H.title))}</h3><p class="small">${L(['Learn these first: they show you how to type models, graphs, tables and circuits on your phone.', 'Apprends ceci d\'abord : comment taper modèles, graphiques, tableaux et circuits sur ton téléphone.', 'Aprann sa yo anvan: kijan pou tape modèl, graf, tablo ak sikui sou telefòn ou.'])} <b>${done}/${H.sections.length}</b></p><a class="btn" href="#/howto">${L(['Start', 'Commencer', 'Kòmanse'])}</a></div>`;
}
async function howto() {
  const H = S.C.howto, back = S.session?.role === 'parent' ? 'parent/overview' : 'student';
  app.innerHTML = `<a href="#/${back}">← ${t('back')}</a><div class="card"><h2>🧰 ${esc(Lx(H.title))}</h2><p>${esc(Lx(H.intro))}</p></div>` + H.sections.map((sec) => {
    const ok = S.rec.howto?.[sec.id];
    return `<div class="card" id="h-${sec.id}"><h3>${sec.icon} ${esc(Lx(sec.title))} ${ok ? tag('ok', '✓') : ''}</h3>${howtoSteps(sec)}${toolBtn(sec)}
      <div class="ex"><p><b>${L(['Quick check', 'Petite vérification', 'Ti tès rapid'])}:</b> ${esc(Lx(sec.check.q))}</p><div class="opts">${sec.check.o.map((o, k) => [o, k]).sort(() => Math.random() - 0.5).map(([o, k]) => `<button class="btn ghost sm" data-hc="${sec.id}" data-k="${k}" style="display:block;margin:4px 0;text-align:left">${esc(Lx(o))}</button>`).join('')}</div><p class="small" id="hr-${sec.id}"></p></div></div>`;
  }).join('');
  $$('[data-hc]').forEach((b) => b.onclick = async () => {
    const sec = H.sections.find((x) => x.id === b.dataset.hc), right = +b.dataset.k === sec.check.a, out = $(`#hr-${sec.id}`);
    out.innerHTML = (right ? '✅ ' : '❌ ' + L(['Not quite. ', 'Pas tout à fait. ', 'Pa tout afè. '])) + esc(Lx(sec.check.why));
    if (right && S.session?.role === 'student' && !S.rec.howto?.[sec.id]) { (S.rec.howto ||= {})[sec.id] = new Date().toISOString(); await save(); $(`#h-${sec.id} h3`).insertAdjacentHTML('beforeend', ' ' + tag('ok', '✓')); }
  });
}

// ---------- feedback from the teacher (written by Claude after scoring, checked by the parent) ----------
function teacherNotes() {
  const R = S.rec, B = R.baseline || {}, out = [];
  const items = Object.fromEntries(writtenItems(R).map((it) => [it.id, it]));
  for (const [id, f] of Object.entries(B.feedback || {})) out.push({ key: 'b:' + id, title: items[id]?.q || id, text: f.text, at: f.at, seen: f.seenAt, read: f.readAt });   // written-work notes show whether or not the report is released
  for (const w of R.work || []) if (w.feedback?.text) out.push({ key: 'w:' + w.id, title: w.title, text: w.feedback.text, at: w.feedback.at, seen: w.feedback.seenAt, read: w.feedback.readAt });
  return out.sort((a, b) => (b.at || '').localeCompare(a.at || ''));
}
function teacherNotesCard() {
  const all = teacherNotes(), fresh = all.filter((n) => !n.seen);
  if (!all.length) return '';
  return `<div class="card" style="border-left:6px solid #2e7d32"><h3>💬 ${L(['From your teacher', 'De ton professeur', 'Men sa pwofesè w di'])}${fresh.length ? ` <span class="tag ok">${fresh.length} ${L(['to read', 'à lire', 'pou li'])}</span>` : ''}</h3>
    ${fresh.length ? `<p class="small">${L(['Open each note, read it carefully, then tap "I understood". The notes stay here until you do.', 'Ouvre chaque message, lis-le bien, puis touche « J\'ai compris ». Les messages restent ici jusque-là.', 'Louvri chak mesaj, li l byen, epi touche "M konprann". Mesaj yo rete la jiskaske ou fè sa.'])}</p>${fresh.map(noteHtml).join('')}` : `<p class="small mut">✓ ${L(['You have read and understood every note.', 'Tu as lu et compris tous les messages.', 'Ou li e ou konprann tout mesaj yo.'])}</p>`}
    <a class="btn sm ghost" href="#/notes">${L(['All notes', 'Tous les messages', 'Tout mesaj yo'])} (${all.length})</a></div>`;
}
const noteHtml = (n) => {
  const title = `${esc(String(n.title).slice(0, 110))}${String(n.title).length > 110 ? '…' : ''}`;
  if (n.seen) return `<div class="ex"><p class="small mut" style="margin:0">${title}</p><p style="margin:6px 0">${esc(n.text)}</p><p class="small mut">✅ ${L(['Understood', 'Compris', 'Konprann'])} · ${esc(new Date(n.seen).toLocaleDateString())}</p></div>`;
  return `<div class="ex" data-note="${esc(n.key)}"><p class="small mut" style="margin:0">${title}</p>
    <div data-body hidden><p style="margin:6px 0;font-size:1.05em">${esc(n.text)}</p><button class="btn sm red" data-seen="${esc(n.key)}">✅ ${L(['I understood', 'J\'ai compris', 'M konprann'])}</button></div>
    <button class="btn sm" data-open="${esc(n.key)}">📖 ${L(['Open and read', 'Ouvrir et lire', 'Louvri epi li'])}</button></div>`;
};
async function notes() {
  if (S.session?.role !== 'student') return go('#/');
  const all = teacherNotes();
  app.innerHTML = `<a href="#/student">← ${t('back')}</a><div class="card"><h2>💬 ${L(['From your teacher', 'De ton professeur', 'Men sa pwofesè w di'])}</h2>${all.map(noteHtml).join('') || '<p class="mut">—</p>'}</div>`;
  bindSeen();
}
const noteRef = (key) => { const kind = key.slice(0, 1), id = key.slice(2); return kind === 'b' ? S.rec.baseline.feedback?.[id] : (S.rec.work || []).find((x) => x.id === id)?.feedback; };
function bindSeen() {
  $$('[data-open]').forEach((b) => b.onclick = async () => {
    const box = b.closest('[data-note]'); $('[data-body]', box).hidden = false; b.remove();
    const f = noteRef(box.dataset.note); if (f && !f.readAt) { f.readAt = new Date().toISOString(); await save(); }
  });
  $$('[data-seen]').forEach((b) => b.onclick = async () => {
    const [kind, id] = [b.dataset.seen.slice(0, 1), b.dataset.seen.slice(2)], at = new Date().toISOString();
    if (kind === 'b') { const f = S.rec.baseline.feedback?.[id]; if (f) f.seenAt = at; } else { const w = (S.rec.work || []).find((x) => x.id === id); if (w?.feedback) w.feedback.seenAt = at; }
    await save(); b.replaceWith(Object.assign(document.createElement('span'), { className: 'small', textContent: '✅ ' + L(['Thank you!', 'Merci !', 'Mèsi!']) }));
  });
}
async function report() {
  const R = S.rec.baseline.report;
  if (!R || (S.session.role === 'student' && !S.rec.baseline.released)) { app.innerHTML = `<div class="card">${t('testDone')}</div>`; return; }
  app.innerHTML = `<a href="#/${S.session.role === 'parent' ? 'parent/baseline' : 'student'}">← ${t('back')}</a>` + reportHtml(R, S.session.role === 'parent');
}
function reportHtml(R, full) {
  if (!full) {      // the student sees only his percentage per subject
    return `<div class="card"><h2>${L(['My baseline', 'Mon bilan', 'Rezilta tès depa mwen'])}</h2><table>${Object.entries(R.subjects).map(([s, x]) => `<tr><td>${esc(subjName(s))}</td><td style="width:45%">${x.summary.pct != null ? bar(x.summary.pct) : ''}</td><td><b>${x.summary.pct ?? '—'}${x.summary.pct != null ? '%' : ''}</b></td></tr>`).join('')}</table></div>`;
  }
  let h = `<div class="card"><h2>${L(['Baseline report', 'Bilan de départ'])}</h2><p class="mut small">${esc(R.at.slice(0, 10))}</p><table><tr><th>${L(['Subject', 'Matière'])}</th><th>%</th><th>${L(['Mastered', 'Maîtrisé', 'Metrize'])}</th><th>${L(['Shaky', 'Fragile', 'Fragil'])}</th><th>${L(['Gap', 'Lacune', 'Twou'])}</th><th>${L(['Looks solid', 'Semble acquis', 'Sanble solid'])}</th><th>${L(['Needs a check', 'À vérifier', 'Pou verifye'])}</th><th>${L(['Not yet scored', 'Pas encore noté'])}</th></tr>`;
  for (const [s, x] of Object.entries(R.subjects)) h += `<tr><td>${esc(subjName(s))}</td><td>${x.summary.pct ?? '—'}</td><td>${x.summary.mastered}</td><td>${x.summary.shaky}</td><td>${x.summary.gap}</td><td>${x.summary.likely || ''}</td><td>${x.summary.check || ''}</td><td>${x.summary.incomplete + x.summary.pending || ''}</td></tr>`;
  h += `</table></div><div class="card"><h3>${L(['Skill map', 'Carte des compétences'])}</h3><table>${Object.values(R.skills).map((k) => `<tr><td class="small">${esc(k.skill)}</td><td>${esc(skillName(k.skill))}</td><td>${tag(k.status)}</td><td class="small">${k.typing ? `${k.typing.wpm} wpm · ${k.typing.acc}%` : k.pct ?? ''}${R.roots[k.skill] ? ` · root: ${esc(R.roots[k.skill].startsAt)}` : ''}</td></tr>`).join('')}</table></div>`;
  if (full) {
    h += `<div class="card"><h3>${L(['Repair plan (weeks 1–9)', 'Plan de réparation'])}</h3><table><tr><th>Skill</th><th></th><th>${L(['Before', 'Avant'])}</th><th>${L(['Sessions', 'Séances'])}</th></tr>${R.repair.map((r) => `<tr><td>${esc(r.skill)}</td><td>${tag(r.status)}</td><td>${esc(r.beforeLesson || r.note)}${r.fixFirst?.length ? `<br><span class="small">🌱 ${L(['first', 'd\'abord', 'anvan'])}: ${r.fixFirst.map((n) => esc(nodeName(n))).join(' → ')}</span>` : ''}</td><td>${r.slots ? r.slots.map((s) => `W${s.week}D${s.day}`).join(', ') : r.sessions}</td></tr>`).join('')}</table></div>`;
    if (R.rootSearch && Object.keys(R.rootSearch.perSkill).length) h += rootMapHtml(R.rootSearch);
    h += `<div class="card"><h3>${L(['Strengths', 'Points forts'])}</h3><p>${R.strengths.map((s) => esc(skillName(s))).join(' · ') || '—'}</p><h3>${L(['Stretch (8th grade)', 'Défi (4e)'])}</h3><p>${Object.entries(R.stretch).map(([s, x]) => `${esc(subjName(s))}: ${x.taken ? `${x.correct}/${x.total}` : L(['offered, not taken', 'proposé, non fait'])}`).join(' · ') || '—'}</p>${R.flags.length ? `<h3>${L(['Flags', 'Signalements'])}</h3><ul>${R.flags.map((f) => `<li>${esc(f.skill)}: ${esc(f.msg)}</li>`).join('')}</ul>` : ''}</div>`;
  }
  return h;
}

function rootMapHtml(RS) {
  const st = (id) => RS.nodes[id]?.status, mist = (id) => [...new Set((RS.nodes[id]?.mistakes || []).map((m) => m.label).filter(Boolean))];
  const rows = Object.entries(RS.perSkill).map(([sk, p]) => {
    const chain = p.weak.length ? p.weak.map((n) => `<li>${RS.roots.includes(n) ? '🌱 <b>' : ''}${esc(nodeName(n))}${RS.roots.includes(n) ? '</b> — ' + L(['start here', 'commencer ici', 'kòmanse la']) : ''} · ${RS.nodes[n].right}/${RS.nodes[n].total}${mist(n).length ? `<br><span class="small mut">${L(['Mistake seen', 'Erreur repérée', 'Erè nou wè'])}: ${mist(n).map(esc).join('; ')}</span>` : ''}</li>`).join('') : `<li class="mut">${p.pending ? L(['Root finder not finished yet.', 'Recherche pas encore terminée.']) : L(['Earlier skills are solid: the gap is in this 7th-grade skill itself.', 'Les bases sont solides : la lacune est dans la compétence de 5e elle-même.'])}</li>`;
    const inc = p.incomplete.length ? `<p class="small">⚠️ ${L(['Not fully answered (not guessed)', 'Pas entièrement répondu (rien n\'est deviné)'])}: ${p.incomplete.map((n) => esc(nodeName(n))).join(', ')}</p>` : '';
    return `<div class="ex"><p><b>${esc(sk)}</b> — ${esc(skillName(sk))} · ${tag(p.pending ? 'pending' : 'gap', p.startsAt)}</p><ol>${chain}</ol>${inc}</div>`;
  }).join('');
  return `<div class="card"><h3>🌱 ${L(['Where the gaps start', 'D\'où viennent les lacunes', 'Ki kote twou yo kòmanse'])}</h3><p class="small mut">${L(['For each math gap, the earlier skills that are also weak, lowest grade first. Repair starts with the 🌱 root.', 'Pour chaque lacune, les notions plus anciennes aussi fragiles, de la plus ancienne à la plus récente. La réparation commence par la racine 🌱.'])}</p>${rows}${RS.next.length ? `<p class="small">${L(['Still to test', 'Reste à tester'])}: ${RS.next.map((n) => esc(nodeName(n))).join(', ')}</p>` : ''}</div>`;
}

// ---------- baseline integrity: test log, reset with an honest record, retake with a new version ----------
// Test said "mastered" or "looks solid", daily work says weak: the clearest sign of copying.
function mismatches(R) {
  const out = [], rep = R.baseline?.report; if (!rep) return out;
  for (const k of Object.values(rep.skills || {})) {
    if (!['mastered', 'likely'].includes(k.status)) continue;
    const daily = (R.mastery?.[k.skill]?.evidence || []).filter((e) => !String(e.source).startsWith('baseline') && e.pct != null);
    if (daily.length < 2) continue;
    const avg = Math.round(daily.reduce((a, e) => a + e.pct, 0) / daily.length);
    if (avg < 60) out.push({ skill: k.skill, test: k.pct, daily: avg, n: daily.length, section: skillSection(k.skill) });
  }
  return out;
}
function skillSection(sk) {
  const T = S.C.tests;
  return T.sections.find((s) => s.items.some((it) => it.skill === sk) || Object.values(T.forms?.[s.id] || {}).some((f) => f.items.some((it) => it.skill === sk)))?.id || null;
}
function mismatchCard(R) {
  const mm = mismatches(R); if (!mm.length) return '';
  return `<div class="card" style="border-left:4px solid #c8102e"><h3>⚠ ${L(['Doesn\'t add up', 'Ça ne colle pas', 'Sa pa koresponn'])}</h3><p class="small">${L(['These skills scored high on the test but low in daily lessons. That often means the test answers were looked up or helped. Use the spoken check on that section in the Test log.', 'Ces compétences ont eu un bon score au test mais des résultats faibles dans les leçons du jour : souvent signe que les réponses du test ont été cherchées ou soufflées. Faites la vérification orale de cette section dans le journal des tests.', 'Konpetans sa yo te bay bon nòt nan tès la men nòt ki ba nan leson chak jou yo. Sa souvan vle di yo te chèche oswa yo te ede l pou repons tès la. Fè verifikasyon oral la pou seksyon sa a nan jounal tès yo.'])}</p><table><tr><th></th><th>${L(['Test', 'Test', 'Tès'])}</th><th>${L(['Daily', 'Quotidien', 'Chak jou'])}</th><th></th></tr>${mm.map((m) => `<tr><td>${esc(skillName(m.skill))} <span class="small mut">${esc(m.skill)}</span></td><td>${m.test ?? '—'}%</td><td><b>${m.daily}%</b> <span class="small mut">(${m.n})</span></td><td class="small">${m.section ? esc(sectionTitle(m.section)) : ''}</td></tr>`).join('')}</table></div>`;
}

// Spoken check: 3 questions he got right; he explains each out loud. Needs no answer key: his own (correct) answer is shown.
async function oralPick(R, id) {
  const B = R.baseline, items = sectionItems(id).items.filter((it) => ['mc', 'num', 'short'].includes(it.type) && !isBlank(B.responses?.[it.id]));
  const scored = await scoreItems(S.C.tests.salt, items, B.responses || {}, B.rubrics || {});
  const right = items.filter((it, k) => scored[k].max > 0 && scored[k].earned === scored[k].max);
  const weak = new Set(mismatches(R).map((m) => m.skill)), picked = [], seen = new Set();
  const pool = [...right].sort(() => Math.random() - 0.5).sort((a, b) => (weak.has(b.skill) ? 1 : 0) - (weak.has(a.skill) ? 1 : 0));
  for (const it of pool) if (picked.length < 3 && !seen.has(it.skill)) { picked.push(it); seen.add(it.skill); }
  for (const it of pool) if (picked.length < 3 && !picked.includes(it)) picked.push(it);
  return picked;
}
function oralHtml(R, id, picked) {
  const B = R.baseline, P = S.C.tests.passages || {};
  if (!picked.length) return `<p class="small">${L(['No correct answers to check in this section.', 'Aucune bonne réponse à vérifier dans cette section.', 'Pa gen bon repons pou verifye nan seksyon sa a.'])}</p>`;
  const ans = (it) => { const r = B.responses[it.id]; return it.type === 'mc' && it.o ? it.o[+r] ?? r : r; };
  return `<p class="small">${L(['Ask him each question with the page away from him. He answered it correctly on the test; now he explains how he got the answer, in his own words. Mark what you hear.', 'Posez-lui chaque question sans qu\'il voie l\'écran. Il y a bien répondu au test ; il doit maintenant expliquer comment il a trouvé, avec ses mots. Notez ce que vous entendez.', 'Poze l chak kesyon san li pa wè ekran an. Li te reponn li byen nan tès la; kounye a li eksplike kijan li jwenn repons lan, ak pwòp mo pa l. Make sa w tande.'])}</p>` +
    picked.map((it, k) => `<div class="ex" data-oq="${esc(it.id)}"><p style="margin:0"><b>${k + 1}.</b> ${it.passage && P[it.passage] ? `<span class="small mut">(${esc(P[it.passage].title || '')}) </span>` : ''}${esc(it.q)}</p><p class="small" style="margin:4px 0">${L(['His answer', 'Sa réponse', 'Repons li'])}: <b>${esc(String(ans(it)))}</b> · ${L(['Ask: "How did you get that? Why is it right?"', 'Demandez : « Comment as-tu trouvé ? Pourquoi c\'est juste ? »', 'Mande: "Kijan ou jwenn sa? Poukisa li bon?"'])}</p><button class="btn sm" data-ok="1">✓ ${L(['Explained it', 'A su expliquer', 'Li eksplike l'])}</button> <button class="btn sm ghost" data-ok="0">✗ ${L(['Couldn\'t', 'N\'a pas su', 'Li pa t kapab'])}</button></div>`).join('');
}
function oralResult(o) {
  if (!o) return '';
  const bad = o.items.filter((x) => !x.ok).length;
  return `<span class="small"> · 🗣 ${esc(o.at.slice(0, 10))}: ${o.items.length - bad}/${o.items.length} ${L(['explained', 'expliquées', 'eksplike'])}${bad >= 2 ? ` — <b style="color:#c8102e">${L(['consider a reset', 'envisagez une réinitialisation', 'konsidere yon rekòmansman'])}</b>` : ''}</span>`;
}
// ---------- Scoring written work with Claude: the parent exports, sends the file to Claude, imports the scores ----------
function writtenItems(R) {
  const B = R.baseline || {}, T = S.C.tests;
  const all = T.sections.flatMap((s) => s.items).concat(Object.values(T.forms || {}).flatMap((f) => Object.values(f).flatMap((x) => x.items)), Object.values(T.followups || {}).flat(), Object.values(T.rechecks || {}).flat());
  const seen = new Set();
  return all.filter((it) => it.rubric && !seen.has(it.id) && seen.add(it.id) && (!isBlank(B.responses?.[it.id]) || B.audio?.[it.id]));
}
function writtenExport(R) {
  const B = R.baseline || {}, P = S.C.tests.passages || {};
  return {
    format: 'desalin-written-work/1', student: R.num, grade: R.settings?.grade || null, exportedAt: new Date().toISOString(),
    studentLanguage: ({ en: 'English', fr: 'French', ht: 'Haitian Creole (Kreyòl)', es: 'Spanish' })[R.settings?.uiLang] || 'English',
    instructions: 'Score each baseline answer on every rubric criterion (whole numbers from 0 to the max) and each work item from 0 to 4 (when a work item has a prompt and rubric, judge it against them: 4 = meets every criterion at an advanced level, 3 = solid, 2 = partly, 1 = attempted, 0 = missing or off task; essays are held to a 9th–10th-grade standard; a "spoken answer" is the student\'s own typed transcript of what they said aloud in French or Spanish: judge content, grammar and vocabulary against the unit, not spelling; minWords, when given, is the length asked). Write a parent note and a feedback message to the student (in studentLanguage, as a kind, honest human teacher, words a child of the student\'s age surely understands) for every item. Reply with desalin-scores/1 JSON: {"format":"desalin-scores/1","baseline":{"<id>":{"<criterion>":n}},"work":{"<id>":n},"notes":{"<id>":"for the parent"},"feedback":{"<id>":"to the student"}}.',
    baseline: writtenItems(R).map((it) => ({ id: it.id, skill: it.skill, skillName: skillName(it.skill), question: it.q, passage: it.passage ? P[it.passage]?.text || null : null, rubric: Object.fromEntries(it.rubric), answer: B.audio?.[it.id] ? null : B.responses[it.id], spoken: !!B.audio?.[it.id], current: B.rubrics?.[it.id] || {} })),
    work: (R.work || []).map((w) => ({ id: w.id, date: w.date, subject: w.subject, kind: w.kind, title: w.title, prompt: w.prompt || null, rubric: w.rubric || null, ...(w.minWords ? { minWords: w.minWords } : {}), text: w.text, scale: '0-4', current: w.score ?? null, scoredBy: w.scoredBy || null })),
  };
}
function checkScores(R, d) {
  const B = R.baseline || {}, items = Object.fromEntries(writtenItems(R).map((it) => [it.id, it])), probs = [], ok = { baseline: {}, work: {} };
  if (!d || d.format !== 'desalin-scores/1') return { probs: [L(['This is not a Desalin scores file.', 'Ce n\'est pas un fichier de notes Desalin.', 'Se pa yon fichye nòt Desalin.'])], ok };
  if (String(d.student || R.num) !== String(R.num)) probs.push(L(['This file is for another student.', 'Ce fichier est pour un autre élève.', 'Fichye sa a se pou yon lòt elèv.']));
  for (const [id, crit] of Object.entries(d.baseline || {})) {
    const it = items[id]; if (!it) { probs.push(`${id}: ${L(['not in this record', 'absent du dossier', 'pa nan dosye a'])}`); continue; }
    const max = Object.fromEntries(it.rubric), o = {};
    for (const [c, v] of Object.entries(crit || {})) { if (!(c in max)) probs.push(`${id}: ${c}?`); else if (!Number.isInteger(v) || v < 0 || v > max[c]) probs.push(`${id} · ${c}: ${v} (0–${max[c]})`); else o[c] = v; }
    if (Object.keys(o).length) ok.baseline[id] = o;
  }
  for (const [id, v] of Object.entries(d.work || {})) {
    const w = (R.work || []).find((x) => x.id === id); if (!w) { probs.push(`${id}: ${L(['not in this record', 'absent du dossier', 'pa nan dosye a'])}`); continue; }
    if (!Number.isInteger(v) || v < 0 || v > 4) probs.push(`${id}: ${v} (0–4)`); else ok.work[id] = v;
  }
  const feedback = {};
  for (const [id, f] of Object.entries(d.feedback || {})) if ((id in ok.baseline || id in ok.work) && typeof f === 'string' && f.trim()) feedback[id] = f.replace(/<[^>]*>/g, '').trim().slice(0, 900);
  return { probs, ok, notes: d.notes || {}, feedback };
}
const LANG_NAMES = { en: 'English', fr: 'Français', ht: 'Kreyòl', es: 'Español' };
// Only work nobody has scored yet goes to Claude, unless the parent asks to score everything again.
const isScoredB = (R, id) => { const it = writtenItems(R).find((x) => x.id === id), r = R.baseline?.rubrics?.[id] || {};
  return !!it && it.rubric.every(([c]) => Number.isFinite(r[c])); };   // scored = every criterion has a number
function pendingExport(R, all = false) {
  const x = writtenExport(R);
  if (all) return x;
  return { ...x, baseline: x.baseline.filter((it) => !it.spoken && !isScoredB(R, it.id)), work: x.work.filter((w) => !w.scoredBy && String(w.text || '').trim()) };
}
function claudeCard() {
  const R = S.rec, pend = pendingExport(R), nNew = pend.baseline.length + pend.work.length;
  const sl = S.rec.settings?.uiLang || 'en';
  const langPick = `<p class="small">💬 ${L(['Messages to the student are written in', 'Les messages à l\'élève sont écrits en', 'Mesaj pou elèv la ekri an', 'Los mensajes al alumno se escriben en'])} <select id="cslang">${Object.entries(LANG_NAMES).map(([k, v]) => `<option value="${k}" ${k === sl ? 'selected' : ''}>${v}</option>`).join('')}</select> <span class="mut">${L(['(the student\'s own screen language)', '(langue d\'écran de l\'élève)', '(lang ekran elèv la)', '(idioma de pantalla del alumno)'])}</span></p>`;
  return `<div class="card"><h3>🤖 ${L(['Score written work with Claude', 'Noter les productions avec Claude', 'Nòt travay ekri ak Claude'])}</h3>
    <p class="small">${L(['1. Download the written answers. 2. Send the file to Claude in your chat. 3. Claude sends back a scores file with a reason for every score. 4. Open it here, check the scores, then apply. Nothing is saved until you click Apply.', '1. Téléchargez les réponses écrites. 2. Envoyez le fichier à Claude dans votre conversation. 3. Claude renvoie un fichier de notes avec une raison pour chaque note. 4. Ouvrez-le ici, vérifiez, puis appliquez. Rien n\'est enregistré avant « Appliquer ».', '1. Telechaje repons ekri yo. 2. Voye fichye a bay Claude nan konvèsasyon an. 3. Claude voye yon fichye nòt ak yon rezon pou chak nòt. 4. Louvri l isit la, verifye, epi aplike. Anyen pa anrejistre anvan ou klike Aplike.'])}</p>
    ${langPick}
    ${aiCfg()?.provider === 'claude' && aiCfg()?.key ? `<p class="small">📝 ${nNew ? `<b>${nNew}</b> ${L(['new pieces of written work not scored yet', 'nouveaux travaux écrits pas encore notés', 'nouvo travay ekri ki poko gen nòt', 'trabajos escritos nuevos sin calificar'])}` : L(['Everything written so far is already scored. New work appears here when the student writes a Go deeper answer, a challenge, a lab report or a project.', 'Tout ce qui a été écrit est déjà noté. Les nouveaux travaux apparaissent ici quand l\'élève écrit une réponse « Approfondir », un défi, un compte rendu de labo ou un projet.', 'Tout sa ki ekri deja gen nòt. Nouvo travay parèt isit lè elèv la ekri yon repons « Ale pi fon », yon defi, yon rapò laboratwa oswa yon pwojè.', 'Todo lo escrito ya está calificado. El trabajo nuevo aparece aquí cuando el alumno escribe una respuesta de «Profundizar», un desafío, un informe de laboratorio o un proyecto.'])}</p>
    <button class="btn red" id="cnow" ${nNew ? '' : 'disabled'}>✨ ${L(['Score the new work with Claude', 'Noter les nouveaux travaux avec Claude', 'Fè Claude bay nòt nouvo travay yo', 'Calificar el trabajo nuevo con Claude'])}${nNew ? ` (${nNew})` : ''}</button>
    <label class="small" style="display:block;margin:6px 0"><input type="checkbox" id="call"> ${L(['Score everything again (also work already scored)', 'Tout renoter (aussi les travaux déjà notés)', 'Bay nòt pou tout ankò (menm sa ki deja gen nòt)', 'Calificar todo de nuevo (también lo ya calificado)'])}</label> ` : `<p class="small mut">${L(['Or connect Claude in Settings & AI to score with one click.', 'Ou connectez Claude dans Réglages & IA pour noter en un clic.', 'Oswa konekte Claude nan Paramèt & IA pou bay nòt ak yon sèl klik.'])}</p>`}
    <button class="btn" id="cexp">📤 ${L(['Download written answers', 'Télécharger les réponses écrites', 'Telechaje repons ekri yo'])}</button>
    <label class="btn ghost" style="cursor:pointer">📥 ${L(['Open scores from Claude', 'Ouvrir les notes de Claude', 'Louvri nòt Claude yo'])}<input type="file" id="cimp" accept=".json,application/json" hidden></label>
    <div id="cprev"></div>${notesStatus()}</div>`;
}
function notesStatus() {
  const all = teacherNotes(); if (!all.length) return `<p class="small mut">💬 ${L(['No feedback for the student yet. Tap ✨ Score the new work with Claude; when Claude is done, a green bar with an Apply button appears — tap Apply to send the messages to the student.', 'Pas encore de message pour l\'élève : il est créé quand vous appliquez les notes de Claude.', 'Poko gen mesaj pou elèv la: li kreye lè ou aplike nòt Claude yo.'])}</p>`;
  const done = all.filter((n) => n.seen).length, read = all.filter((n) => n.read && !n.seen).length;
  return `<p class="small">💬 ${L(['Feedback for the student', 'Messages pour l\'élève', 'Mesaj pou elèv la'])}: <b>${all.length}</b> · ✅ ${done} ${L(['understood', 'compris', 'konprann'])} · 📖 ${read} ${L(['opened, not yet confirmed', 'ouverts, pas encore confirmés', 'louvri, poko konfime'])} · ⏳ ${all.length - done - read} ${L(['not opened', 'pas ouverts', 'pa louvri'])}</p>`;
}
function claudeBind(R) {
  if (!$('#cexp')) return;
  $('#cexp').onclick = () => download(`desalin-written-${R.num}-${today()}.json`, JSON.stringify(writtenExport(R), null, 2), 'application/json');
  $('#cimp').onchange = async (e) => {
    const f = e.target.files[0]; if (!f) return;
    let d; try { d = JSON.parse(await f.text()); } catch { d = null; }
    showScores(d);
  };
  if ($('#cslang')) $('#cslang').onchange = async () => { R.settings ||= {}; R.settings.uiLang = $('#cslang').value; await save(); };
  if ($('#call')) $('#call').onchange = () => { const n = pendingExport(R, $('#call').checked); $('#cnow').disabled = !(n.baseline.filter((x) => !x.spoken).length + n.work.length); };
  if ($('#cnow')) $('#cnow').onclick = async () => {
    const b = $('#cnow'), label = b.textContent; b.disabled = true; b.textContent = L(['Claude is reading the work… (up to 2 minutes)', 'Claude lit les travaux… (jusqu\'à 2 minutes)', 'Claude ap li travay yo… (jiska 2 minit)']);
    try { showScores(await scoreWithClaude(aiCfg(), pendingExport(R, !!$('#call')?.checked), (i, n) => { b.textContent = `${L(['Claude is reading the work', 'Claude lit les travaux', 'Claude ap li travay yo', 'Claude está leyendo el trabajo'])}… ${i}/${n}`; })); }
    catch (e) { $('#cprev').innerHTML = err(e); }
    finally { b.disabled = false; b.textContent = label; }
  };
  function showScores(d) {
    const { probs, ok, notes = {}, feedback = {} } = checkScores(R, d), items = Object.fromEntries(writtenItems(R).map((it) => [it.id, it]));
    const already = Object.keys(ok.baseline).some((id) => Object.keys(R.baseline.rubrics?.[id] || {}).length) || Object.keys(ok.work).some((id) => R.work.find((x) => x.id === id)?.scoredBy);
    const fbRow = (id) => `<tr><td colspan="3"><label class="small">💬 ${L(['Message to the student (you can edit it)', 'Message à l\'élève (modifiable)', 'Mesaj pou elèv la (ou ka chanje l)'])}</label><textarea data-fb="${esc(id)}" style="min-height:70px">${esc(feedback[id] || '')}</textarea></td></tr>`;
    const rows = Object.entries(ok.baseline).map(([id, o]) => `<tr><td class="small">${esc(id)}<br><span class="mut">${esc(skillName(items[id].skill))}</span></td><td class="small">${Object.entries(o).map(([c, v]) => `${esc(c)} <b>${v}</b>/${Object.fromEntries(items[id].rubric)[c]}`).join('<br>')}</td><td class="small">${esc(notes[id] || '')}</td></tr>${fbRow(id)}`)
      .concat(Object.entries(ok.work).map(([id, v]) => { const w = R.work.find((x) => x.id === id); return `<tr><td class="small">${esc(w.title)}<br><span class="mut">${esc(w.date)} · ${esc(w.subject)}</span></td><td class="small"><b>${v}</b>/4</td><td class="small">${esc(notes[id] || '')}</td></tr>${fbRow(id)}`; }));
    const nItems = Object.keys(ok.baseline).length + Object.keys(ok.work).length, nFb = Object.keys(feedback).length;
    if (nItems && nFb < nItems) probs.push(L([`Claude wrote ${nFb} student messages for ${nItems} items. Missing ones: type a message in the box, or run it again.`, `Claude a écrit ${nFb} messages pour ${nItems} éléments. Pour ceux qui manquent : écrivez un message dans la case, ou relancez.`, `Claude ekri ${nFb} mesaj pou ${nItems} travay. Pou sa ki manke yo: ekri yon mesaj nan bwat la, oswa rekòmanse.`, `Claude escribió ${nFb} mensajes para ${nItems} elementos. Para los que faltan: escribe un mensaje en la casilla o vuelve a intentarlo.`]));
    const applyTop = rows.length ? `<div class="notice" style="position:sticky;top:0;z-index:5">✅ ${L([`Claude scored ${nItems} items and wrote ${nFb} messages for the student. Read them below (you can edit any message), then tap Apply.`, `Claude a noté ${nItems} éléments et écrit ${nFb} messages. Lisez-les ci-dessous (modifiables), puis touchez Appliquer.`, `Claude bay nòt pou ${nItems} travay e li ekri ${nFb} mesaj. Li yo anba a (ou ka chanje yo), epi touche Aplike.`, `Claude calificó ${nItems} elementos y escribió ${nFb} mensajes. Léelos abajo (puedes editarlos) y toca Aplicar.`])} <button class="btn red sm" data-apply="1">✓ ${L(['Apply', 'Appliquer', 'Aplike', 'Aplicar'])}</button></div>` : '';
    $('#cprev').innerHTML = applyTop + (probs.length ? `<div class="err">${probs.map(esc).join('<br>')}</div>` : '') + (rows.length ? `<table><tr><th></th><th>${L(['Score', 'Note', 'Nòt'])}</th><th>${L(['Why', 'Pourquoi', 'Poukisa'])}</th></tr>${rows.join('')}</table>${already ? `<label class="opt" style="max-width:560px"><input type="checkbox" id="ckeep" checked> ${L(['Keep the scores I already saved; only add the messages for the student', 'Garder les notes déjà enregistrées ; ajouter seulement les messages pour l\'élève', 'Kenbe nòt mwen te deja anrejistre yo; ajoute sèlman mesaj pou elèv la'])}</label>` : ''}<button class="btn red" id="capply">✓ ${L(['Apply', 'Appliquer', 'Aplike', 'Aplicar'])}</button>` : '');
    $('#cprev').scrollIntoView({ behavior: 'smooth', block: 'start' });
    $$('[data-apply]').forEach((x) => x.onclick = () => $('#capply')?.click());
    if ($('#capply')) $('#capply').onclick = async () => {
      const B = R.baseline; B.rubrics ||= {}; B.rubricNotes ||= {}; B.feedback ||= {};
      const keep = !!$('#ckeep')?.checked;
      const fb = Object.fromEntries($$('[data-fb]').map((t) => [t.dataset.fb, t.value.trim()]).filter(([, v]) => v)), at = new Date().toISOString();
      for (const [id, text] of Object.entries(fb)) { if (id in ok.baseline) B.feedback[id] = { text, at }; else { const w = R.work.find((x) => x.id === id); if (w) w.feedback = { text, at }; } }
      if (keep) { await save(); await parent(location.hash.includes('work') ? 'work' : 'baseline'); return; }   // messages only
      for (const [id, o] of Object.entries(ok.baseline)) { B.rubrics[id] = { ...(B.rubrics[id] || {}), ...o }; B.rubricBy = { ...(B.rubricBy || {}), [id]: 'Claude, approved by parent' }; if (notes[id]) B.rubricNotes[id] = notes[id]; }
      for (const [id, v] of Object.entries(ok.work)) {
        const w = R.work.find((x) => x.id === id), had = w.scoredBy; w.score = v; w.scoredBy = 'Claude, approved by parent'; if (notes[id]) w.note = notes[id];
        if (!had) try { addGrade(R, { date: w.date, subject: w.subject, category: w.category, title: String(w.title || w.kind || id).slice(0, 80), score: v, max: 4, source: { kind: 'parent-rubric', ref: w.id } }); } catch (e) { R.flags.push({ date: today(), msg: `Score saved for "${String(w.title || id).slice(0, 60)}" but not added to the gradebook: ${e.message}` }); }   // never lose the scores and messages over one grade
      }
      await save(); await parent(location.hash.includes('work') ? 'work' : 'baseline');
      if (Object.keys(ok.baseline).length && $('#comp')) $('#comp').click();     // recompute the report with the new scores
    };
  }
}
function testLogHtml(R) {
  const B = R.baseline, T = S.C.tests, MM = mismatches(R);
  const ids = T.sections.map((s) => s.id).concat((B.extra || []).filter((x) => !T.sections.some((s) => s.id === x)));
  const rows = ids.map((id) => {
    const m = B.sections?.[id], info = sectionItems(id), planned = info.minutes;
    const mins = m?.startedAt && m?.submittedAt ? Math.round((Date.parse(m.submittedAt) - Date.parse(m.startedAt)) / 60000) : null;
    const away = m?.startedAt ? (R.focusLog || []).filter((f) => f.where?.includes('test/' + id) && f.at >= m.startedAt && (!m.submittedAt || f.at <= m.submittedAt)).length : 0;
    const fast = mins != null && planned && mins < planned * 0.4;
    const main = T.sections.some((s) => s.id === id);
    const phone = m?.startedAt && (R.focusLog || []).some((f) => String(f.event || '').startsWith('screen capture not possible') && f.at >= m.startedAt.slice(0, 10) && (!m.submittedAt || f.at <= m.submittedAt));
    const flagged = fast || away >= 2 || phone || MM.some((x) => x.section === id);
    const oral = main && m?.submittedAt ? `<button class="btn sm ${flagged ? 'red' : 'ghost'}" data-oral="${esc(id)}">🗣 ${L(['Spoken check', 'Vérification orale', 'Verifikasyon oral'])}</button>${oralResult(B.oral?.[id])}<div id="oral-${esc(id)}" hidden class="ex"></div> ` : '';
    const when = (x) => x ? esc(new Date(x).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })) : '—';
    return `<div class="ex" style="margin:8px 0"><p style="margin:0"><b>${esc(info.title)}</b>${B.form?.[id] && !info.title.includes(B.form[id] + ')') ? ` <span class="small">(${L(['version', 'version', 'vèsyon'])} ${esc(B.form[id])})</span>` : ''}${fast ? ` <span class="tag gap">${L(['very fast', 'très rapide', 'twò vit'])}</span>` : ''}${m?.device === 'phone/tablet' || phone ? ` <span class="tag">📱 ${L(['phone/tablet, no screen sharing', 'téléphone/tablette, sans partage d\'écran', 'telefòn/tablèt, san pataj ekran', 'teléfono/tableta, sin compartir pantalla'])}</span>` : ''}</p>
      <p class="small" style="margin:4px 0">${m?.submittedAt ? `${when(m.startedAt)} → ${when(m.submittedAt)} · <b>${mins ?? '—'}</b>${planned ? ` / ${planned}` : ''} min${away ? ` · ${L(['left the page', 'a quitté la page', 'kite paj la'])} ${away}×` : ''}` : m?.startedAt ? L(['Started, not finished', 'Commencé, pas terminé', 'Kòmanse, poko fini']) + ' · ' + when(m.startedAt) : L(['Not taken yet', 'Pas encore passé', 'Poko fèt'])}</p>
      <div>${oral}${main && (m?.startedAt || m?.submittedAt || info.items.some((it) => it.id in (B.responses || {}))) ? `<button class="btn sm ghost" data-reset="${esc(id)}">${L(['Reset…', 'Réinitialiser…', 'Rekòmanse…'])}</button><div id="rs-${esc(id)}" hidden class="ex"><label>${L(['Reason', 'Raison', 'Rezon'])}</label><select id="rr-${esc(id)}"><option value="integrity">${L(['Not the student\'s own work (looked up / helped)', 'Pas le travail de l\'élève (recherches / aide)', 'Se pa travay elèv la (chèche / èd)'])}</option><option value="technical">${L(['Technical problem', 'Problème technique', 'Pwoblèm teknik'])}</option><option value="other">${L(['Other', 'Autre', 'Lòt'])}</option></select><input id="rn-${esc(id)}" placeholder="${L(['Note (optional)', 'Note (facultatif)', 'Nòt (si ou vle)'])}"><p class="small">${L(['His answers are moved to the record (not deleted), the section\'s baseline results are withdrawn, and he retakes it', 'Ses réponses sont archivées (pas effacées), les résultats sont retirés et il repasse la section', 'Repons li yo ale nan dosye a (yo pa efase), rezilta yo retire, epi l ap refè seksyon an'])}${T.forms?.[id] ? L([' with new questions.', ' avec de nouvelles questions.', ' ak nouvo kesyon.']) : '.'}</p><button class="btn red sm" data-reset-go="${esc(id)}">${L(['Confirm reset', 'Confirmer', 'Konfime'])}</button></div>` : ''}</div></div>`;
  }).join('');
  const hist = (B.resets || []).map((r) => `<li class="small">${esc(r.at.slice(0, 10))} · ${esc(sectionTitle(r.section))} (${L(['version', 'version', 'vèsyon'])} ${esc(r.form)}) · ${esc(r.reason)}${r.note ? ' — ' + esc(r.note) : ''} · ${Object.keys(r.responses || {}).length} ${L(['answers kept in the record', 'réponses conservées', 'repons kenbe nan dosye a'])}</li>`).join('');
  return `<div class="card"><h3>🧾 ${L(['Test log', 'Journal des tests', 'Jounal tès yo'])}</h3><p class="small mut">${L(['When each section was started and finished, minutes taken against the planned time, and how many times the student left the test page. "Very fast" means under 40% of the planned time.', 'Début et fin de chaque section, minutes prises par rapport au temps prévu, et nombre de sorties de la page. « Très rapide » = moins de 40 % du temps prévu.', 'Kilè chak seksyon te kòmanse ak fini, konbyen minit sa pran konpare ak tan ki te prevwa, ak konbyen fwa elèv la te kite paj tès la. « Twò vit » vle di mwens pase 40% tan ki te prevwa.'])}</p>
    ${rows}
    ${hist ? `<h3>${L(['Resets', 'Réinitialisations', 'Rekòmansman'])}</h3><ul>${hist}</ul>` : ''}</div>`;
}
const sectionTitle = (id) => /^place-\w+$/.test(id) ? `📍 ${L(['Placement', 'Placement', 'Plasman', 'Ubicación'])} · ${subjName(id.slice(6))}` : S.C.tests.sections.find((s) => s.id === id)?.title || (typeof extraLabel === 'function' && !S.C.tests.sections.some((s) => s.id === id) ? extraLabel(id) : id);
async function resetSection(id, reason, note) {
  const R = S.rec, B = R.baseline, T = S.C.tests, meta = B.sections?.[id] || {}, items = sectionItems(id).items;
  const form = B.form?.[id] || 'A', used = (B.resets || []).filter((r) => r.section === id).map((r) => r.form).concat([form]);
  const next = ['A', ...Object.keys(T.forms?.[id] || {})].find((v) => !used.includes(v)) || 'A';
  const responses = {}, rubrics = {};
  for (const it of items) {
    if (it.id in (B.responses || {})) { responses[it.id] = B.responses[it.id]; delete B.responses[it.id]; }
    if (B.rubrics?.[it.id]) { rubrics[it.id] = B.rubrics[it.id]; delete B.rubrics[it.id]; }
    if (B.audio?.[it.id]) delete B.audio[it.id];
  }
  for (const sk of new Set(items.map((it) => it.skill))) { const m = R.mastery?.[sk]; if (m) { m.evidence = m.evidence.filter((e) => !String(e.source).startsWith('baseline')); m.level = masteryLevel(m.evidence); } }
  (B.resets ||= []).push({ section: id, form, at: new Date().toISOString(), by: 'parent', reason, note: note || '', startedAt: meta.startedAt || null, submittedAt: meta.submittedAt || null, responses, rubrics, next, skills: [...new Set(items.map((it) => it.skill))] });
  delete B.sections[id]; (B.form ||= {})[id] = next;
  delete B.mainDoneAt; B.extraDone = false; B.done = false;
  if (B.report) { B.report = await scoreBaseline(T, B.responses || {}, B.rubrics || {}, S.C.skillmap, S.C.idx, { sections: B.sections, voided: B.voided }); B.repair = B.report.repair; }
  R.flags.push({ date: today(), kind: 'reset', msg: `Baseline "${sectionTitle(id)}" reset by parent (${reason}${note ? ': ' + note : ''}). Earlier answers kept in the record; results withdrawn; retake uses version ${next}.` });
  await save();
}
// ---------- start the course early (owner, Dec 6 2026: "start the course, you have the baseline already") ----------
// Moves the program start so that the next school day is Week 2, Day 1. Baseline sections not finished stay open
// next to the lessons; nothing already answered is lost.
function nextSchoolDay(days, from = today()) {
  const d = new Date(from + 'T12:00:00'), now = new Date();
  const todayOk = days.includes(d.getDay()) && now.getHours() < 12;     // morning of a school day: start today
  if (!todayOk) do d.setDate(d.getDate() + 1); while (!days.includes(d.getDay()));
  return d.toISOString().slice(0, 10);
}
function startForWeek2(days, firstDay) {      // the start date that makes firstDay school day number 6
  const d = new Date(firstDay + 'T12:00:00'); let n = 1;
  while (n < 6) { d.setDate(d.getDate() - 1); if (days.includes(d.getDay())) n++; }
  return d.toISOString().slice(0, 10);
}
const openMainSections = (R) => S.C.tests.sections.filter((x) => !sectionOff(x.id, R) && !R.baseline?.sections?.[x.id]?.submittedAt).map((x) => x.id);
function courseCard(R) {
  const days = R.settings?.schedule?.days || [1, 2, 3, 4, 5], idx = schoolDayIndex(R.startDate || today(), today(), days);
  if (R.courseStart) return `<div class="card"><p class="small">🚀 ${L(['Course started on', 'Cours commencé le', 'Kou a kòmanse', 'Curso empezado el'])} <b>${esc(R.courseStart.first)}</b> (${L(['Week 2', 'Semaine 2', 'Semèn 2', 'Semana 2'])}).${R.courseStart.open?.length ? ' ' + L(['Baseline sections left open:', 'Sections du bilan encore ouvertes :', 'Seksyon bilan ki rete ouvè:', 'Secciones de la evaluación aún abiertas:']) + ' ' + R.courseStart.open.map((id) => esc(sectionTitle(id))).join(', ') : ''}</p></div>`;
  if (idx > 5 || !R.baseline?.report) return '';
  const first = nextSchoolDay(days), open = openMainSections(R);
  return `<div class="card" style="border-left:6px solid var(--red)"><h3>🚀 ${L(['Start the course', 'Commencer le cours', 'Kòmanse kou a', 'Empezar el curso'])}</h3>
    <p class="small">${L(['The baseline report is ready. Start the daily lessons (Week 2) on', 'Le bilan est prêt. Commencer les leçons (semaine 2) le', 'Bilan an pare. Kòmanse leson yo (semèn 2)', 'La evaluación está lista. Empezar las lecciones diarias (semana 2) el'])} <b>${first}</b>.
    ${open.length ? L(['These baseline sections are not finished; they stay open next to the lessons:', 'Ces sections du bilan ne sont pas terminées ; elles restent ouvertes à côté des leçons :', 'Seksyon bilan sa yo poko fini; yo rete ouvè akote leson yo:', 'Estas secciones no están terminadas; siguen abiertas junto a las lecciones:']) + ' <b>' + open.map((id) => esc(sectionTitle(id))).join(', ') + '</b>.' : ''}</p>
    <button class="btn red" id="cstart">${L(['Start the course', 'Commencer le cours', 'Kòmanse kou a', 'Empezar el curso'])}</button></div>`;
}
function openBaselineCard() {
  const open = openMainSections(S.rec).filter((id) => !(S.rec.baseline.form || {})[id]);
  if (!open.length) return '';
  return `<div class="card c"><h3>📝 ${L(['Finish your starting tests', 'Termine tes tests de départ', 'Fini tès depa ou yo', 'Termina tus pruebas de inicio'])}</h3><p class="small mut">${L(['Do them when you have time, next to your lessons.', 'Fais-les quand tu as le temps, à côté de tes leçons.', 'Fè yo lè ou gen tan, akote leson ou yo.', 'Hazlas cuando tengas tiempo, junto a tus lecciones.'])}</p>${open.map((id) => `<a class="btn sm" href="#/test/${id}">📝 ${esc(sectionTitle(id))}</a>`).join(' ')}</div>`;
}
function retakeCard() {
  const B = S.rec.baseline, open = Object.keys(B.form || {}).filter((id) => !B.sections?.[id]?.submittedAt);
  if (!open.length) return '';
  return `<div class="card c"><h3>🔁 ${L(['Retake', 'À refaire', 'Pou refè'])}</h3><p class="small mut">${L(['Your parent asked you to take this section again. Closed book: no phone or other device nearby.', 'Ton parent t\'a demandé de refaire cette section. Sans aide : pas de téléphone ni d\'autre appareil à côté.', 'Paran w mande w refè seksyon sa a. San èd: pa gen telefòn ni lòt aparèy bò kote w.'])}</p>${open.map((id) => `<a class="btn" href="#/test/${id}">📝 ${esc(sectionItems(id).title)}</a>`).join(' ')}</div>`;
}

// ---------- K–12 skill map (parent): every skill, what it needs, what it leads to, and this child's status ----------
let mapSubject = 'math';
async function k12() { return (S.C.k12 ||= await fetch('content/k12/skills.json').then((r) => r.json())); }
const k12Status = (R, K, id) => skillStatus(R, K, id);   // engine/grades.js
// A K–12 skill's name in the student's language (Spanish where written, else English).
const k12Name = (sk) => (!sk ? '' : lang() === 'es' && sk.name.es ? sk.name.es : L([sk.name.en, sk.name.fr, sk.name.ht]));
// The daily plan with each subject's grade (needs the K–12 map and the lesson index).
async function todayPlan() { const K = await k12().catch(() => null); return buildPlan(S.rec, S.C.cur, today(), { k12: K, lessons: S.C.lessons }); }
async function k12MapHtml(R) {
  const K = await k12(), subj = mapSubject, nm = (s) => L([s.name.en, s.name.fr, s.name.ht]);
  const list = Object.values(K.skills).filter((s) => s.subject === subj);
  let h = `<div class="card"><h2>${L(['K–12 skill map', 'Carte des compétences K–12', 'Kat konpetans K–12'])}</h2>
    <p class="small mut">${L(['Every skill from kindergarten to 12th grade, linked to what it needs and what it leads to. Colours show this child\'s results where the Academy has evidence; blank means not measured yet (never guessed). Tap a skill to see both directions.', 'Toutes les compétences de la maternelle à la terminale, reliées à leurs prérequis et à leurs suites. Les couleurs montrent les résultats de l\'enfant quand il y a des preuves ; vide = pas encore mesuré (jamais deviné). Touchez une compétence pour voir les deux sens.', 'Tout konpetans depi kindègadenn rive 12yèm ane, ak sa yo bezwen ak sa yo mennen. Koulè yo montre rezilta pitit la kote Akademi an gen prèv; vid vle di poko mezire (nou pa janm devine). Peze yon konpetans pou wè de bò yo.'])}</p>
    <p class="no-print">${K.subjects.map((x) => `<button class="btn sm ${x === subj ? '' : 'ghost'}" data-msub="${x}">${esc(subjName(x))}</button>`).join(' ')}</p><div id="mpick"></div></div>`;
  for (let g = 12; g >= 0; g--) {
    const row = list.filter((s) => s.grade === g); if (!row.length) continue;
    const st = row.map((s) => k12Status(R, K, s.id)), done = st.filter((x) => x === 'mastered').length, gaps = st.filter((x) => x === 'gap').length;
    h += `<div class="card"><h3>${L(['Grade', 'Niveau', 'Klas'])} ${gradeLabel(g)} <span class="small mut">· ${row.length} ${L(['skills', 'compétences', 'konpetans'])}${done || gaps ? ` · ✓ ${done} · ✗ ${gaps}` : ''}</span></h3>${row.map((s, i) => `<p class="small" style="margin:4px 0"><button class="btn sm ghost" data-mskill="${esc(s.id)}">${esc(s.id)}</button> ${esc(nm(s))} ${st[i] ? tag(st[i]) : ''}</p>`).join('')}</div>`;
  }
  return h;
}
function k12MapBind(R) {
  $$('[data-msub]').forEach((b) => b.onclick = () => { mapSubject = b.dataset.msub; parent('map'); });
  const show = async (id) => {
    const K = await k12(), s = K.skills[id], nm = (x) => L([x.name.en, x.name.fr, x.name.ht]);
    const chip = (x) => { const k = K.skills[x], st = k12Status(R, K, x); return `<li><button class="btn sm ghost" data-mskill="${esc(x)}">${esc(x)}</button> ${esc(nm(k))} <span class="small mut">(${L(['grade', 'niveau', 'klas'])} ${gradeLabel(k.grade)})</span> ${st ? tag(st) : ''}</li>`; };
    const own = k12Status(R, K, id);
    $('#mpick').innerHTML = `<div class="ex"><p><b>${esc(id)}</b> — ${esc(nm(s))} · ${L(['grade', 'niveau', 'klas'])} ${gradeLabel(s.grade)} ${own ? tag(own) : ''}</p>
      <p class="small"><b>⬇ ${L(['Needs first', 'Prérequis', 'Bezwen anvan'])}</b></p><ul>${s.needs.map(chip).join('') || '<li class="mut">—</li>'}</ul>
      <p class="small"><b>⬆ ${L(['Leads to', 'Mène à', 'Mennen nan'])}</b></p><ul>${s.leadsTo.map(chip).join('') || '<li class="mut">—</li>'}</ul></div>`;
    $('#mpick').scrollIntoView({ block: 'nearest' });
    $$('#mpick [data-mskill]').forEach((b) => b.onclick = () => show(b.dataset.mskill));
  };
  $$('[data-mskill]').forEach((b) => b.onclick = () => show(b.dataset.mskill));
}

// ---------- parent dashboard ----------
const PTABS = ['overview', 'baseline', 'map', 'profile', 'grades', 'log', 'benchmarks', 'records', 'ledger', 'work', 'exports', 'settings'];
async function parent(tab = 'overview') {
  const R = S.rec;
  if (!usable(R.aiCfg) && familyAi()) { R.aiCfg = familyAi(); await save(); }      // a student added later gets the family connection
  else if (usable(R.aiCfg) && !familyAi()) setFamilyAi(R.aiCfg);                   // a connection saved before this change becomes the family one
  const labels = { overview: ['Approvals', 'Approbations', 'Apwobasyon'], baseline: ['Baseline', 'Bilan', 'Bilan depa'], map: ['K–12 map', 'Carte K–12', 'Kat K–12'], profile: ['Learner Profile', 'Profil', 'Pwofil'], grades: ['Gradebook', 'Notes', 'Nòt'], log: ['Adaptation log', 'Journal', 'Jounal'], benchmarks: ['Benchmarks', 'Repères', 'Referans'], records: ['Attendance & hours', 'Présence & heures', 'Prezans ak èdtan'], ledger: ['Revenue ledger', 'Registre', 'Rejis'], work: ['Work to score', 'À noter', 'Pou bay nòt'], exports: ['Exports', 'Exports', 'Ekspòtasyon'], settings: ['Settings & AI', 'Réglages & IA', 'Paramèt ak IA'] };
  let h = `<div class="tabs no-print" role="tablist">${PTABS.map((k) => `<button role="tab" class="${k === tab ? 'on' : ''}" data-t="${k}">${esc(L(labels[k]))}</button>`).join('')}</div>`;
  const wk = Math.max(1, Math.ceil(Math.max(1, schoolDayIndex(R.startDate || today(), today(), R.settings?.schedule.days || [1, 2, 3, 4, 5])) / 5));
  if (tab === 'overview') {
    h += `<div class="card"><h2>${esc(S.ident.display || R.num)} · ${esc(R.num)}</h2>${R.parent.linked ? tag('ok', L(['details confirmed', 'détails confirmés'])) : `<p>${L(['Please confirm the details your child entered.', 'Confirmez les informations saisies.'])}</p>`}
      <table>${R.settings ? Object.entries({ grade: R.settings.grade, age: R.settings.ageRange, country: R.settings.country, 'home languages': R.settings.homeLangs.join(', '), days: R.settings.schedule.days.join(', '), 'hours/day': R.settings.schedule.hoursPerDay, 'best time': R.settings.schedule.bestTime, devices: R.settings.devices.join(', '), internet: R.settings.internet, 'AI tool tier': R.settings.hardware.tier, French: R.settings.languages.french.track ? (R.settings.languages.french.confirmed || R.settings.languages.french.self) : '—', Spanish: R.settings.languages.spanish.track ? (R.settings.languages.spanish.confirmed || R.settings.languages.spanish.self) : '—' }).map(([k, v]) => `<tr><td>${esc(k)}</td><td>${esc(v)}</td></tr>`).join('') : `<tr><td>${L(['Onboarding not done yet.', 'Pas encore fait.'])}</td></tr>`}</table>
      <button class="btn" id="conf">${L(['Confirm details', 'Confirmer'])}</button><a class="btn ghost" href="#/onboard">${L(['Change answers (same questions)', 'Modifier (mêmes questions)'])}</a></div>`;
    h += `<div class="card"><h3>${L(['Approvals waiting', 'En attente'])}</h3>${R.approvals.length ? R.approvals.map((a, k) => `<p>🎬 ${esc(a.title)} <button class="btn sm" data-ap="${k}">${L(['Approve', 'Approuver'])}</button><button class="btn sm ghost" data-rj="${k}">${L(['Send back', 'Renvoyer'])}</button></p>`).join('') : '<p class="mut">—</p>'}</div>`;
    h += todayTimeCard(R);
    h += mismatchCard(R);
    h += `<div class="card"><h3>${L(['Flags for you', 'Signalements'])}</h3>${R.flags.slice(-10).reverse().map((f) => `<p class="small">${esc(f.date || '')} · ${esc(f.msg)}</p>`).join('') || '<p class="mut">—</p>'}</div>`;
    h += `<div class="card"><h3>${L(['Weekly check-in prompts', 'Questions du point hebdo'])}</h3><ul>${checkinPrompts(R, wk).map((p) => `<li>${esc(p)}</li>`).join('')}</ul></div>`;
  }
  if (tab === 'baseline') {
    const B = R.baseline, rub = writtenItems(R);
    h += courseCard(R) + claudeCard();
    h += `<div class="card"><h2>${L(['Score the written and spoken work', 'Noter les productions'])}</h2><p class="mut">${L(['Use the private answer key (sent to you separately). Leave a criterion empty if you have not scored it yet — it stays "pending", never zero.', 'Utilisez le corrigé privé.'])}</p>
      ${rub.map((it) => `<div class="card" data-rub="${it.id}"><p class="small mut">${esc(it.id)} · ${esc(it.skill)}</p><p><b>${esc(it.q)}</b></p>${B.audio?.[it.id] ? `<audio controls src="${B.audio[it.id]}"></audio>` : `<div class="passage" style="font-family:inherit;font-size:15px">${esc(typeof B.responses[it.id] === 'string' ? B.responses[it.id] : '')}</div>`}
      ${B.rubricNotes?.[it.id] ? `<p class="small">🤖 ${esc(B.rubricNotes[it.id])}</p>` : ''}${it.rubric.map(([c, m]) => `<label>${esc(c)} (0–${m})</label><input type="number" min="0" max="${m}" step="1" data-c="${esc(c)}" value="${B.rubrics?.[it.id]?.[c] ?? ''}" style="max-width:100px">`).join('')}</div>`).join('') || '<p class="mut">—</p>'}
      <button class="btn red" id="comp">${L(['Save scores & compute the report', 'Enregistrer et calculer'])}</button> ${B.report ? `<a class="btn ghost" href="#/report">${L(['View report', 'Voir le bilan'])}</a> <button class="btn" id="rel">${B.released ? L(['Hide from student', 'Cacher à l\'élève', 'Kache l pou elèv la']) : L(['Release to student', 'Montrer à l\'élève', 'Montre elèv la'])}</button>${B.released ? ` <span class="small mut">✓ ${L(['Student can see it', 'L\'élève peut le voir', 'Elèv la ka wè l'])}${B.releasedAt ? ' · ' + esc(new Date(B.releasedAt).toLocaleString()) : ''}</span>` : ''}` : ''}</div>`;
    h += ttsNote(R) + voidCard(R) + levelsCard(R) + placementResults(R) + gradeCard(R) + mismatchCard(R) + testLogHtml(R);
    if (B.report) h += reportHtml(B.report, true);
  }
  if (tab === 'profile') {
    const P = R.profile;
    h += P ? `<div class="card"><h2>${L(['Learner Profile', 'Profil d\'apprentissage'])} <span class="mut small">v${P.version} · ${esc(P.at.slice(0, 10))}</span></h2>${P.missing.length ? `<p class="notice">${L(['Still to complete', 'À compléter'])}: ${P.missing.map(esc).join(', ')}</p>` : ''}
      <p><b>${L(['Top interests', 'Intérêts'])}:</b> ${P.interests.slice(0, 5).map((i) => `${esc(i.label)} <span class="small mut">(${esc(i.evidence.join('; '))})</span>`).join(' · ')}</p>
      <p><b>RIASEC:</b> ${esc(P.riasec?.code || '—')} · <b>VIA top 5:</b> ${esc((P.strengths || []).join(', ') || '—')}</p>
      <p><b>${L(['Weakest need', 'Besoin le plus faible'])}:</b> ${esc(P.weakestNeed?.need || '—')} — ${esc(P.weakestNeed?.strategy || '')}</p>
      <p><b>${L(['Motivates', 'Motive'])}:</b> ${P.motivators.map(esc).join(' · ') || '—'}<br><b>${L(['Drains', 'Épuise'])}:</b> ${P.drains.map(esc).join(' · ') || '—'}</p>
      <p><b>Focus:</b> ${P.focus ? `${P.focus.minutes} min (${esc(P.focus.source)})` : '—'} · <b>${L(['Best time', 'Meilleur moment'])}:</b> ${esc(P.bestTime || '—')}</p>
      <table><tr><th></th><th>${L(['Can I do it?', 'Je peux ?'])}</th><th>${L(['Worth it?', 'Utile ?'])}</th><th>${L(['Baseline %', 'Bilan %'])}</th><th></th></tr>${Object.entries(P.confidence).map(([s, c]) => `<tr><td>${esc(subjName(s))}</td><td>${c.can ?? '—'}</td><td>${c.worth ?? '—'}</td><td>${c.actualPct ?? '—'}</td><td class="small">${esc(c.note || '')}</td></tr>`).join('')}</table>
      <h3>${L(['Hooks', 'Accroches'])}</h3>${SUBJECT_KEYS.map((s) => `<p class="small"><b>${esc(subjName(s))}:</b> ${P.hooks[s].map((x) => esc(x.text)).join(' · ')}</p>`).join('')}
      <h3>${L(['Support strategies', 'Stratégies'])}</h3><ul>${P.supports.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      <h3>${L(['Notes for you (patterns, never labels)', 'Notes (tendances, jamais d\'étiquettes)'])}</h3>${P.parentNotes.length ? `<ul>${P.parentNotes.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : '<p class="mut">—</p>'}
      <button class="btn" id="rb">${L(['Rebuild from latest data', 'Mettre à jour'])}</button></div>` : `<div class="card"><p>${L(['The profile appears as discovery activities are completed in week 1.', 'Le profil apparaît pendant la semaine 1.'])}</p></div>`;
  }
  if (tab === 'grades') {
    const subs = ['math', 'english', 'science', 'world', 'french', 'spanish', 'ai', 'finance', 'participation'];
    h += `<div class="card"><h2>${L(['Gradebook', 'Notes'])}</h2><p class="small mut">${L(['Weights (edit):', 'Pondérations :'])} ${CATEGORIES.map((c) => `${c} <input type="number" min="0" max="100" data-w="${c}" value="${R.parent.weights[c]}" style="width:70px">`).join(' ')} <button class="btn sm" id="ws">${t('save')}</button></p>
      <table><tr><th></th><th>%</th><th></th><th>${L(['By category', 'Par catégorie'])}</th><th></th></tr>${subs.map((s) => { const g = subjectGrade(R, s); return `<tr><td>${esc(subjName(s === 'ai' ? 'studio' : s) || s)}</td><td>${g.pct ?? ''}</td><td>${g.letter}</td><td class="small">${Object.entries(g.categories).map(([c, x]) => `${c}: ${x.pct}% (${x.n})`).join(' · ')}</td><td class="small mut">${esc(g.flag || '')}</td></tr>`; }).join('')}</table>
      <h3>${L(['All entries', 'Toutes les notes'])}</h3><table><tr><th>Date</th><th></th><th></th><th></th><th>Score</th><th>Source</th></tr>${R.grades.slice().reverse().map((g) => `<tr><td>${esc(g.date)}</td><td>${esc(g.subject)}</td><td>${esc(g.category)}</td><td class="small">${esc(g.title)}</td><td>${g.score}/${g.max}</td><td class="small mut">${esc(g.source.kind)}</td></tr>`).join('')}</table></div>`;
    h += `<div class="card"><h3>${L(['Mastery by skill', 'Maîtrise par compétence'])}</h3><table>${Object.entries(R.mastery).map(([k, m]) => `<tr><td class="small">${esc(k)}</td><td>${esc(skillName(k))}</td><td>${tag(m.level)}</td><td class="small mut">${m.evidence.length} ${L(['entries', 'preuves'])}</td></tr>`).join('') || '<tr><td class="mut">—</td></tr>'}</table></div>`;
  }
  if (tab === 'grades') h += ptableParentCard(R);
  if (tab === 'grades') h += `<div class="card"><h3>🎨 ${L(['Art portfolio', 'Portfolio d\'art', 'Pòtfolyo atizay', 'Portafolio de arte'])}</h3><div id="artport" class="small mut">…</div></div>`;
  if (tab === 'log') h += `<div class="card"><h2>${L(['Adaptation log', 'Journal des adaptations'])}</h2><table><tr><th>Date</th><th>Rule</th><th></th><th>${L(['Change', 'Changement'])}</th><th>${L(['Reason', 'Raison'])}</th></tr>${R.adaptLog.slice().reverse().map((c) => `<tr><td>${esc(c.date)}</td><td>${esc(c.rule)}</td><td>${esc(c.subject)}</td><td class="small">${esc(c.from)} → ${esc(c.to)}</td><td class="small">${esc(c.reason)}</td></tr>`).join('') || '<tr><td class="mut">—</td></tr>'}</table></div>`;
  if (tab === 'map') h += await k12MapHtml(R);
  if (tab === 'benchmarks') h += `<div class="card"><h2>${L(['World benchmarks', 'Repères internationaux'])}</h2><p class="small mut">${L(['Share of each program\'s 8th-grade skills at proficient or mastered, against the share expected by week', 'Part des compétences acquises vs attendu en semaine'])} ${wk}/36. ${L(['Blank = no evidence yet (never estimated).', 'Vide = pas encore de preuve.'])}</p><table>${benchmarks(R, S.C.skillmap, wk).map((b) => `<tr><td>${esc(b.name)}</td><td>${b.status ? tag(b.status === 'at level' ? 'at' : b.status, b.status) : tag(null)}</td><td class="small">${b.donePct != null ? `${b.donePct}% / ${b.expectedPct}%` : b.level || ''}</td><td class="small">${esc(b.plan)}</td></tr>`).join('')}</table></div>`;
  if (tab === 'records') {
    const hrs = hoursBySubject(R), tot = Object.values(hrs).reduce((a, x) => a + x, 0);
    h += `<div class="card"><h2>${L(['Attendance & hours', 'Présence & heures'])}</h2><p>${L(['School days with logged work', 'Jours avec travail enregistré'])}: <b>${R.attendance.length}</b> · ${L(['Total hours', 'Heures totales'])}: <b>${Math.round(tot * 10) / 10}</b></p><table>${Object.entries(hrs).map(([s, x]) => `<tr><td>${esc(s)}</td><td>${x} h</td></tr>`).join('')}</table>
      <h3>${L(['Time away from learning pages', 'Temps hors des pages'])}</h3>${(R.focusLog || []).length ? `<table><tr><th>Date</th><th>${L(['Where', 'Où'])}</th><th>${L(['Seconds away', 'Secondes'])}</th></tr>${R.focusLog.slice(-50).reverse().map((f) => `<tr><td class="small">${esc(new Date(f.at).toLocaleString())}</td><td>${esc(f.where)}${f.event ? ' · ' + esc(f.event) : ''}</td><td>${f.event ? '' : f.seconds}${f.captures ? ` · 📷 ${f.captures}` : ''}</td></tr>`).join('')}</table>` : '<p class="mut">—</p>'}
      <h3>📷 ${L(['Screen captures (taken only while the student was away from learning; deleted after 30 days)', 'Captures d\'écran (seulement quand l\'élève a quitté son travail ; effacées après 30 jours)', 'Kaptir ekran (sèlman lè elèv la te kite travay li ; efase apre 30 jou)'])}</h3><div id="caps" class="grid"><p class="mut">…</p></div>
      <h3>🎙 ${L(['Spoken answers in French and Spanish (recordings; deleted after 30 days)', 'Réponses orales en français et en espagnol (enregistrements ; effacés après 30 jours)', 'Repons oral an franse ak panyòl (anrejistreman; efase apre 30 jou)', 'Respuestas orales en francés y español (grabaciones; se borran a los 30 días)'])}</h3><div id="voices"><p class="mut">…</p></div>
      <h3>${L(['Add offline work (parent-attested)', 'Ajouter un travail hors ligne (attesté)'])}</h3><input type="date" id="od" value="${today()}" style="max-width:180px"> <select id="os" style="max-width:180px">${['math', 'english', 'science', 'world', 'french', 'spanish', 'ai', 'finance', 'movement'].map((s) => `<option>${s}</option>`).join('')}</select> <input type="number" id="om" placeholder="min" style="max-width:100px"><input type="text" id="odesc" placeholder="${L(['What was done (required)', 'Ce qui a été fait (obligatoire)'])}"><br><button class="btn sm" id="oadd">+</button><div id="msg"></div></div>`;
  }
  if (tab === 'ledger') {
    const tt = ledgerTotals(R);
    h += `<div class="card"><h2>${L(['AI Studio revenue ledger', 'Registre des revenus'])}</h2><p class="mut small">${L(['Only real, documented money. You are the account holder; every entry needs a payout statement, invoice or receipt number.', 'Seulement de l\'argent réel et documenté.'])}</p>
      <p>${Object.entries(tt).map(([c, x]) => `<b>${esc(c)}</b>: income ${x.income} · costs ${x.cost} · profit ${x.profit}`).join('<br>') || L(['No entries yet — the ledger stays empty until there is real money.', 'Vide tant qu\'il n\'y a pas d\'argent réel.'])}</p>
      <table>${R.ledger.map((e) => `<tr><td>${esc(e.date)}</td><td>${esc(e.type)}</td><td>${e.amount} ${esc(e.currency)}</td><td class="small">${esc(e.desc)}</td><td class="small">${esc(e.document)}</td></tr>`).join('')}</table>
      <input type="date" id="ld" value="${today()}" style="max-width:180px"> <select id="lt" style="max-width:120px"><option>income</option><option>cost</option></select> <input type="number" id="la" step="0.01" placeholder="amount" style="max-width:120px"> <input type="text" id="lc" placeholder="USD / HTD / EUR" style="max-width:120px"><input type="text" id="ldoc" placeholder="${L(['Document (statement/invoice/receipt no.)', 'Pièce justificative'])}"><input type="text" id="lde" placeholder="${L(['Description', 'Description'])}"><br><button class="btn sm" id="ladd">+</button><div id="msg"></div></div>`;
  }
  if (tab === 'work') {
    h += claudeCard();
    const W = (R.work || []).filter((w) => !w.scoredBy);
    h += `<div class="card"><h2>${L(['Work to score', 'Travaux à noter'])}</h2>${W.map((w) => `<div class="card" data-w="${esc(w.id)}"><p class="small mut">${esc(w.date)} · ${esc(w.subject)} · ${esc(w.kind)} → ${esc(w.category)}</p><p><b>${esc(w.title)}</b></p><div class="passage" style="font-family:inherit;font-size:15px">${esc(w.text)}</div><label>Score (0–4)</label><input type="number" min="0" max="4" class="ws" style="max-width:90px"> <button class="btn sm" data-sc>${t('save')}</button></div>`).join('') || '<p class="mut">—</p>'}</div>`;
  }
  if (tab === 'exports') {
    h += `<div class="card"><h2>${L(['Exports', 'Exports'])}</h2><p>
      <button class="btn" id="x-tr">${L(['Transcript (print → PDF)', 'Relevé (imprimer → PDF)'])}</button><button class="btn" id="x-ap">${L(['Annual progress report', 'Rapport annuel'])}</button><button class="btn" id="x-rc">${L(['Quarterly report card', 'Bulletin trimestriel'])}</button></p><p>
      <button class="btn ghost" id="x-g">grades.csv</button><button class="btn ghost" id="x-a">attendance.csv</button><button class="btn ghost" id="x-l">ledger.csv</button></p>
      <h3>${L(['Backup', 'Sauvegarde'])}</h3><p class="small mut">${L(['The backup file is encrypted — it can only be opened with the PIN or parent code. Keep a copy somewhere safe (USB key, family cloud drive). Do this weekly.', 'Fichier chiffré. Faites-le chaque semaine.'])}</p><button class="btn red" id="x-b">${L(['Download encrypted backup', 'Télécharger la sauvegarde'])}</button>
      <label>${L(['Legal name for transcripts (optional, parent only)', 'Nom légal pour les relevés (facultatif)'])}</label><input type="text" id="legal" value="${esc(S.ident.legal || '')}"> <button class="btn sm" id="lsave">${t('save')}</button></div>
      <div class="card"><h3>${L(['Annual report: your assessment per subject', 'Rapport annuel : votre appréciation'])}</h3>${['math', 'english', 'science', 'world', 'french', 'spanish', 'ai', 'finance'].map((s) => `<label>${esc(subjName(s === 'ai' ? 'studio' : s))}</label><textarea data-nar="${s}" style="min-height:70px">${esc(R.parent.narrative?.[s] || '')}</textarea>`).join('')}<button class="btn" id="nsave">${t('save')}</button></div>`;
  }
  if (tab === 'settings') {
    const cfg = aiCfg() || { provider: 'curated' };
    h += levelsCard(R);
    h += `<div class="card"><h2>${L(['New PIN for your child', 'Nouveau PIN'])}</h2><input type="password" id="np" inputmode="numeric" placeholder="6+ digits" style="max-width:200px"> <button class="btn sm" id="nps">${t('save')}</button><div id="msg"></div></div>
     <div class="card"><h2>🖥 ${L(['Screen sharing while learning', 'Partage d\'écran pendant l\'apprentissage', 'Pataj ekran pandan aprantisaj'])}</h2><label class="opt" style="max-width:520px"><input type="checkbox" id="capreq" ${R.parent.captureRequired === false ? '' : 'checked'}> ${L(['Required on computers and in the Desalin Academy Android app (a phone or tablet browser cannot share its screen)', 'Obligatoire sur ordinateur et dans l\'appli Android Desalin Academy (le navigateur d\'un téléphone ou d\'une tablette ne peut pas partager l\'écran)', 'Obligatwa sou òdinatè ak nan aplikasyon Android Desalin Academy (navigatè yon telefòn oswa tablèt pa ka pataje ekran)', 'Obligatorio en computadoras y en la app Android Desalin Academy (el navegador de un teléfono o tableta no puede compartir la pantalla)'])}</label><p class="small mut">${L(['In the Android app, Android asks your child to allow screen recording each time sharing starts and shows its recording icon; pictures are taken only while your child is away from the Academy during a lesson or test.', 'Dans l\'appli Android, Android demande à votre enfant d\'autoriser l\'enregistrement de l\'écran à chaque début de partage et affiche son icône ; les photos ne sont prises que si votre enfant quitte l\'Académie pendant une leçon ou un test.', 'Nan aplikasyon Android lan, Android mande pitit ou pou l pèmèt anrejistreman ekran chak fwa pataj la kòmanse epi li montre ikòn anrejistreman an; foto yo pran sèlman lè pitit ou kite Akademi an pandan yon leson oswa yon tès.', 'En la app Android, Android pide a su hijo permitir la grabación de pantalla cada vez que empieza y muestra su icono; las fotos solo se toman si su hijo sale de la Academia durante una lección o prueba.'])}</p></div>
     <div class="card"><h2>${L(['AI lesson provider', 'Fournisseur IA'])}</h2><p class="small mut">${L(['Default: curated lessons only. For lessons, only the skill and interest hook are sent, never names or answers; generated lessons are shown only after they pass the skill-map check. Written-work scoring sends the questions and his written answers (no name) only when you click "Score the new work with Claude".', 'Par défaut : leçons vérifiées seulement. Pour les leçons, seuls la compétence et le centre d\'intérêt sont envoyés. La notation envoie les questions et ses réponses écrites (sans nom) seulement quand vous cliquez « Noter avec Claude ».', 'Pa defo: sèlman leson ki verifye. Pou leson yo, se sèlman konpetans lan ak enterè a ki voye. Pou nòt, kesyon yo ak repons ekri l yo (san non) voye sèlman lè ou klike « Fè Claude bay nòt ».'])}</p>
     <details class="small" ${cfg.provider === 'claude' ? 'open' : ''}><summary>${L(['Connecting Claude', 'Connecter Claude', 'Konekte Claude'])}</summary><ol>
       <li>${L(['Sign in at console.anthropic.com (separate from a Claude chat subscription; billed per use).', 'Connectez-vous sur console.anthropic.com (séparé d\'un abonnement Claude ; facturé à l\'usage).', 'Konekte sou console.anthropic.com (separe ak abònman Claude; ou peye pou sa ou itilize).'])}</li>
       <li>${L(['Settings → Limits: set a monthly spend limit you are comfortable with.', 'Settings → Limits : fixez une limite mensuelle.', 'Settings → Limits: mete yon limit chak mwa.'])}</li>
       <li>${L(['API keys → Create key, copy it, paste it below, choose "Claude", Save.', 'API keys → Create key, copiez-la ici, choisissez « Claude », Enregistrer.', 'API keys → Create key, kopye l anba a, chwazi « Claude », Anrejistre.'])}</li>
       <li>${L(['Model: leave empty for claude-sonnet-5-5, or type claude-opus-5-5 for the strongest (costs more).', 'Modèle : vide = claude-sonnet-5-5, ou claude-opus-5-5 (plus fort, plus cher).', 'Modèl: kite l vid pou claude-sonnet-5-5, oswa ekri claude-opus-5-5 (pi fò, pi chè).'])}</li></ol>
       <p>${L(['The key is stored encrypted in this record. Anyone who can log in to this record (including the student) could technically read it, so keep the spend limit low.', 'La clé est chiffrée dans ce dossier, mais quiconque peut s\'y connecter (y compris l\'élève) pourrait la lire : gardez une limite basse.', 'Kle a chifre nan dosye sa a, men nenpòt moun ki ka konekte (menm elèv la) ta ka li l: kenbe limit la ba.'])}</p></details>
     <select id="ap" style="max-width:420px">${Object.entries(PROVIDERS).map(([k, p]) => `<option value="${k}" ${cfg.provider === k ? 'selected' : ''}>${esc(p.label)}</option>`).join('')}</select><input type="text" id="au" placeholder="Endpoint URL (OpenAI-compatible)" value="${esc(cfg.url || '')}"><input type="text" id="am" placeholder="Model" value="${esc(cfg.model || '')}"><input type="password" id="ak" placeholder="API key (stored encrypted in this record)" value="${esc(cfg.key || '')}"><br><button class="btn sm" id="asave">${t('save')}</button>
     <details class="small" style="margin-top:10px" ${usable(cfg) ? 'open' : ''}><summary><b>${L(['Use this connection for my other students', 'Utiliser cette connexion pour mes autres élèves', 'Sèvi ak koneksyon sa a pou lòt elèv mwen yo', 'Usar esta conexión para mis otros alumnos'])}</b></summary>
       <p class="mut">${L(['Each student\'s data is locked with that student\'s parent code, so enter each number with its parent code once. The connection is copied into each student; the codes are not kept.', 'Les données de chaque élève sont verrouillées par son code parent : entrez chaque numéro avec son code parent une fois. Les codes ne sont pas gardés.', 'Done chak elèv fèmen ak kòd paran pa l: antre chak nimewo ak kòd paran l yon fwa. Kòd yo pa kenbe.', 'Los datos de cada alumno están cerrados con su código de padre: escribe cada número con su código una vez. Los códigos no se guardan.'])}</p>
       ${[0, 1, 2, 3].map((i) => `<p><input data-shnum="${i}" placeholder="DA-000${i + 2}" style="max-width:140px"> <input data-shcode="${i}" type="password" autocomplete="off" placeholder="${L(['parent code', 'code parent', 'kòd paran', 'código de padre'])}" style="max-width:200px"></p>`).join('')}
       <button class="btn" id="ashare">${L(['Copy to these students', 'Copier vers ces élèves', 'Kopye pou elèv sa yo', 'Copiar a estos alumnos'])}</button> <span id="ashres"></span></details></div>`;
  }
  app.innerHTML = h;
  $$('[data-t]').forEach((b) => b.onclick = () => go('#/parent/' + b.dataset.t));
  if (tab === 'map') k12MapBind(R);
  if (tab === 'baseline') voidBind(R);
  claudeBind(R);
  const on = (id, fn) => $(id) && ($(id).onclick = async () => { try { await fn(); } catch (e) { ($('#msg') || app).insertAdjacentHTML('beforeend', err(e)); } });
  on('#conf', async () => { R.parent.linked = true; R.parent.confirmedAt = new Date().toISOString(); await save(); parent('overview'); });
  $$('[data-ap]').forEach((b) => b.onclick = async () => { const a = R.approvals.splice(+b.dataset.ap, 1)[0]; const x = R.studio.board.find((y) => y.id === a.id); if (x) x.col = 5; await save(); parent('overview'); });
  $$('[data-rj]').forEach((b) => b.onclick = async () => { const a = R.approvals.splice(+b.dataset.rj, 1)[0]; const x = R.studio.board.find((y) => y.id === a.id); if (x) x.col = 3; await save(); parent('overview'); });
  on('#cstart', async () => {
    const days = R.settings?.schedule?.days || [1, 2, 3, 4, 5], first = nextSchoolDay(days), open = openMainSections(R);
    R.startDate = startForWeek2(days, first);
    R.courseStart = { at: new Date().toISOString(), first, open, by: 'parent' };
    R.flags.push({ date: today(), kind: 'course', msg: `Course started by the parent: Week 2 begins ${first}.` + (open.length ? ` Baseline sections still open: ${open.join(', ')}.` : '') });
    await save(); parent('baseline');
  });
  on('#comp', async () => {
    const btn = $('#comp'), note = (html) => { $('#compmsg')?.remove(); $('#comp')?.insertAdjacentHTML('afterend', `<div id="compmsg" role="status" style="margin-top:8px">${html}</div>`); };
    btn.disabled = true; btn.textContent = L(['Computing…', 'Calcul en cours…', 'N ap kalkile…']); note('');
    try { await computeReport(); } catch (e) { btn.disabled = false; btn.textContent = L(['Save scores & compute the report', 'Enregistrer et calculer le rapport', 'Anrejistre nòt yo epi kalkile rapò a']); note(err(e)); return; }
    await parent('baseline');
    note(`<div class="card" style="border-left:4px solid #2e7d32"><b>✓ ${L(['Scores saved and report updated', 'Notes enregistrées et rapport mis à jour', 'Nòt yo anrejistre e rapò a ajou'])}</b> · ${esc(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }))}</div>`);
    $('#compmsg')?.scrollIntoView({ block: 'center' });
  });
  async function computeReport() {
    const B = R.baseline; B.rubrics ||= {};
    $$('[data-rub]').forEach((c) => { const id = c.dataset.rub, o = {}; $$('input[data-c]', c).forEach((i) => { if (i.value !== '') o[i.dataset.c] = Number(i.value); }); B.rubrics[id] = o; });
    B.report = await scoreBaseline(S.C.tests, B.responses || {}, B.rubrics, S.C.skillmap, S.C.idx, { sections: B.sections, voided: B.voided }); B.repair = B.report.repair;
    // baseline evidence is rebuilt from this report each time (never piled up, never kept from withdrawn or unfinished work)
    for (const m of Object.values(R.mastery || {})) { m.evidence = m.evidence.filter((e) => !String(e.source).startsWith('baseline')); m.level = masteryLevel(m.evidence); }
    for (const k of Object.values(B.report.skills)) if (['mastered', 'likely', 'shaky', 'gap'].includes(k.status)) addEvidence(R, k.skill, B.mainDoneAt?.slice(0, 10) || today(), k.pct ?? (k.status === 'mastered' ? 85 : k.status === 'shaky' ? 70 : 40), 'baseline', k.items);
    for (const st of Object.values(B.report.stretch)) for (const k of Object.values(st.skills8 || {})) if (k.pct != null) addEvidence(R, k.skill, today(), k.pct, 'baseline stretch');
    const cefr = (ids) => ids.filter((i) => B.report.skills[i]?.status === 'mastered').length;
    if (R.settings.languages.french.track && B.sections.french?.submittedAt) R.settings.languages.french.confirmed = cefr(['FR.R1', 'FR.L1', 'FR.G1', 'FR.V1']) >= 3 ? (cefr(['FR.R2', 'FR.L2', 'FR.G2', 'FR.V2']) >= 3 ? 'A2' : 'A1') : 'pre-A1';
    if (R.settings.languages.spanish.track && B.sections.spanish?.submittedAt) R.settings.languages.spanish.confirmed = cefr(['ES.R1', 'ES.L1', 'ES.G1', 'ES.V1']) >= 3 ? 'A1' : 'pre-A1';
    rebuildProfile(); await save();
  }
  if ($('#frlvl')) $('#frlvl').onchange = async () => {
    const v = $('#frlvl').value, fr = (R.settings.languages.french ||= { track: false });
    if (v === 'off') { fr.track = false; delete fr.level; } else { if (!fr.track) Object.assign(fr, { track: true, self: fr.self || 'pre-A1', confirmed: fr.confirmed ?? null }); if (v) fr.level = v; else delete fr.level; }
    const d = R.days.find((y) => y.date === today()); if (d && !Object.keys(d.results || {}).length) delete d.plan;   // today's plan not started: rebuild with the new level
    await save(); parent($('.tabs .on')?.dataset.t || 'baseline');
  };
  if ($('#plprim')) $('#plprim').onchange = async () => {
    R.settings ||= {}; if ($('#plprim').value) R.settings.primaryLang = $('#plprim').value; else delete R.settings.primaryLang;
    await save(); parent('baseline');
  };
  if ($('#plgrade')) $('#plgrade').onchange = async () => {
    R.settings = R.settings || {}; R.settings.grade = $('#plgrade').value;
    for (const x of Object.keys(R.placement || {})) if (!R.placement[x].order?.length) delete R.placement[x];   // not started yet: start from the new grade
    await save(); parent('baseline');
  };
  $$('[data-sgrade]').forEach((x) => x.onchange = async () => {
    R.settings ||= {}; const m = (R.settings.gradeBySubject ||= {});
    if (x.value === '') delete m[x.dataset.sgrade]; else m[x.dataset.sgrade] = x.value;
    const d = R.days.find((y) => y.date === today()); if (d && !Object.keys(d.results || {}).length) delete d.plan;   // today's plan not started: rebuild it
    await save(); parent('baseline');
  });
  if ($('#plreq')) $('#plreq').onchange = async () => { R.parent.placementRequired = $('#plreq').checked; await save(); parent('baseline'); };
  if ($('#schsave')) $('#schsave').onclick = async () => { R.parent.testSchedule ||= {}; $$('[data-sched]').forEach((x) => { if (x.value) R.parent.testSchedule[x.dataset.sched] = x.value; else delete R.parent.testSchedule[x.dataset.sched]; }); await save(); await parent('baseline'); $('#schsave').textContent = '✓ ' + t('save'); };
  $$('[data-reset]').forEach((b) => b.onclick = () => { const box = $(`#rs-${b.dataset.reset}`); box.hidden = !box.hidden; });
  $$('[data-oral]').forEach((b) => b.onclick = async () => {
    const id = b.dataset.oral, box = $(`#oral-${id}`); if (!box.hidden) { box.hidden = true; return; }
    const picked = await oralPick(R, id); box.innerHTML = oralHtml(R, id, picked); box.hidden = false;
    const marks = {};
    $$('[data-oq] button', box).forEach((x) => x.onclick = async () => {
      const q = x.closest('[data-oq]'); marks[q.dataset.oq] = x.dataset.ok === '1';
      $$('button', q).forEach((y) => y.disabled = true); x.classList.remove('ghost');
      if (Object.keys(marks).length === picked.length) { (R.baseline.oral ||= {})[id] = { at: new Date().toISOString(), items: picked.map((it) => ({ id: it.id, skill: it.skill, ok: marks[it.id] })) }; await save(); parent('baseline'); }
    });
  });
  $$('[data-reset-go]').forEach((b) => b.onclick = async () => { const id = b.dataset.resetGo; await resetSection(id, $(`#rr-${id}`).value, $(`#rn-${id}`).value.trim()); parent('baseline'); });
  on('#rel', async () => { const B = R.baseline; B.released = !B.released; if (B.released) B.releasedAt = new Date().toISOString(); else delete B.releasedAt; await save(); parent('baseline'); });
  on('#rb', async () => { rebuildProfile(); await save(); parent('profile'); });
  on('#ws', async () => { const w = {}; $$('[data-w]').forEach((i) => (w[i.dataset.w] = Number(i.value))); if (Object.values(w).reduce((a, x) => a + x, 0) !== 100) throw new Error(L(['Weights must add up to 100.', 'Le total doit faire 100.'])); R.parent.weights = w; await save(); parent('grades'); });
  if ($('#artport')) (async () => {
    const art = pruneCaptures(await S.store.loadCaptures(S.session)).filter((c) => c.kind === 'art').reverse();
    $('#artport').innerHTML = art.length ? `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px">${art.map((c) => `<figure class="card" style="margin:0"><img src="${c.img}" alt="artwork" style="width:100%;border-radius:6px"><figcaption>${esc(new Date(c.at).toLocaleDateString())}<br>${esc(c.note || '')}</figcaption></figure>`).join('')}</div>` : L(['No artwork photos yet.', "Pas encore de photo d'œuvre.", 'Poko gen foto travay atizay.', 'Aún no hay fotos de obras.']);
  })();
  if ($('#caps')) (async () => {
    const all = pruneCaptures(await S.store.loadCaptures(S.session)), list = all.filter((c) => c.kind !== 'art' && c.kind !== 'voice'), voices = all.filter((c) => c.kind === 'voice').reverse();
    if ($('#voices')) $('#voices').innerHTML = voices.length ? voices.map((c) => `<div class="card"><p class="small">${esc(new Date(c.at).toLocaleString())} · ${esc(c.note || c.where)}</p><audio controls src="${c.audio}"></audio></div>`).join('') : '<p class="mut">—</p>';
    $('#caps').innerHTML = list.length ? list.slice().reverse().map((c) => `<figure class="card" style="margin:0"><img src="${c.img}" alt="screen capture" style="width:100%;border-radius:8px"><figcaption class="small">${esc(new Date(c.at).toLocaleString())} · ${esc(c.where)} <button class="btn sm ghost" data-del="${esc(c.id)}" aria-label="delete">🗑</button></figcaption></figure>`).join('') : '<p class="mut">—</p>';
    $$('[data-del]').forEach((b) => b.onclick = async () => { await S.store.saveCaptures(S.session, all.filter((c) => c.id !== b.dataset.del)); parent('records'); });
  })();
  on('#oadd', async () => { logTime(R, { date: $('#od').value, subject: $('#os').value, minutes: Number($('#om').value), description: $('#odesc').value.trim(), attestedBy: 'parent' }); await save(); parent('records'); });
  on('#ladd', async () => { addLedger(R, { date: $('#ld').value, type: $('#lt').value, amount: Number($('#la').value), currency: $('#lc').value.trim().toUpperCase(), document: $('#ldoc').value.trim(), desc: $('#lde').value.trim() }, S.session); await save(); parent('ledger'); });
  $$('[data-sc]').forEach((b) => b.onclick = async () => { const c = b.closest('[data-w]'), w = R.work.find((x) => x.id === c.dataset.w), v = Number($('.ws', c).value); if (!(v >= 0 && v <= 4) || $('.ws', c).value === '') return; w.scoredBy = 'parent'; w.score = v; addGrade(R, { date: w.date, subject: w.subject, category: w.category, title: w.title.slice(0, 80), score: v, max: 4, source: { kind: 'parent-rubric', ref: w.id } }); await save(); parent('work'); });
  on('#x-g', () => download('grades.csv', gradesCSV(R), 'text/csv')); on('#x-a', () => download('attendance.csv', attendanceCSV(R), 'text/csv')); on('#x-l', () => download('ledger.csv', ledgerCSV(R), 'text/csv'));
  on('#x-b', async () => download(`desalin-academy-${R.num}-${today()}.json`, JSON.stringify(await S.store.exportBackup(S.session)), 'application/json'));
  on('#lsave', async () => { S.ident.legal = $('#legal').value.trim() || null; await S.store.saveIdentity(S.session, S.ident); });
  on('#nsave', async () => { R.parent.narrative ||= {}; $$('[data-nar]').forEach((x) => (R.parent.narrative[x.dataset.nar] = x.value)); await save(); });
  on('#x-tr', () => printDoc('transcript')); on('#x-ap', () => printDoc('annual')); on('#x-rc', () => printDoc('card'));
  on('#nps', async () => { await S.store.parentSetPin(S.session, $('#np').value); $('#msg').innerHTML = '<p class="fb ok">✓</p>'; });
  if ($('#capreq')) $('#capreq').onchange = async () => { R.parent.captureRequired = $('#capreq').checked; await save(); };
  if ($('#schreq')) $('#schreq').onchange = async () => { R.parent.scheduleRequired = $('#schreq').checked; await save(); };
  on('#ashare', async () => {
    const cfg = aiCfg(); if (!usable(cfg)) { $('#ashres').textContent = L(['Save a connection first.', 'Enregistrez d\'abord une connexion.', 'Anrejistre yon koneksyon anvan.', 'Guarda primero una conexión.']); return; }
    const out = [], state = S.store.syncState;
    for (const i of [0, 1, 2, 3]) {
      const num = $(`[data-shnum="${i}"]`).value.trim().toUpperCase(), code = $(`[data-shcode="${i}"]`).value.trim(); if (!num || !code) continue;
      if (num === R.num) { out.push(`${num} ✓`); continue; }
      try { const ses = await S.store.login(num, code, 'parent'); const rec = await S.store.load(ses); if (!rec) throw new Error('no record yet'); rec.aiCfg = { ...cfg }; await S.store.save(ses, rec); out.push(`${num} ✓`); }
      catch (e) { out.push(`${num} ✗ ${e.message}`); }
      $(`[data-shcode="${i}"]`).value = '';
    }
    S.store.syncState = state; $('#ashres').textContent = out.join(' · ') || '—';
  });
  on('#asave', async () => { R.aiCfg = { provider: $('#ap').value, url: $('#au').value.trim() || undefined, model: $('#am').value.trim() || undefined, key: $('#ak').value.trim() || undefined }; setFamilyAi(R.aiCfg); await save(); $('#asave').textContent = '✓ ' + t('save'); });
}
function printDoc(kind) {
  const R = S.rec, subs = ['math', 'english', 'science', 'world', 'french', 'spanish', 'ai', 'finance'], hrs = hoursBySubject(R);
  const name = esc(S.ident.legal || S.ident.display), nar = R.parent.narrative || {};
  const rows = subs.map((s) => { const g = subjectGrade(R, s); return `<tr><td>${esc(subjName(s === 'ai' ? 'studio' : s))}</td><td>${g.pct ?? ''}</td><td>${g.letter}</td><td>${hrs[s] ?? ''}</td>${kind === 'annual' ? `<td class="small">${esc(nar[s] || '[parent assessment not written yet]')}</td>` : ''}</tr>`; }).join('');
  const base = R.baseline.report ? Object.entries(R.baseline.report.subjects).map(([s, x]) => `${esc(subjName(s))}: ${x.summary.pct ?? '—'}%`).join(' · ') : 'not completed';
  const title = { transcript: 'Academic transcript', annual: 'Annual progress report', card: 'Quarterly report card' }[kind];
  app.innerHTML = `<div class="card"><button class="btn no-print" id="p">Print / Save as PDF</button><a class="btn ghost no-print" href="#/parent/exports">${t('back')}</a>
   <h2>Desalin Academy — ${title}</h2><p>Student: <b>${name}</b> · Number: ${esc(R.num)} · Grade: ${esc(R.settings.grade)} · Program start: ${esc(R.startDate || '')} · Generated: ${today()}</p>
   <p class="small">Grades are weighted (tests ${R.parent.weights.test}%, projects ${R.parent.weights.project}%, daily work ${R.parent.weights.daily}%, participation ${R.parent.weights.participation}%) and computed only from recorded work; blank cells mean no recorded work yet. Hours come from timed sessions and parent-attested entries.</p>
   <table><tr><th>Subject</th><th>%</th><th>Grade</th><th>Hours</th>${kind === 'annual' ? '<th>Instructor\'s assessment</th>' : ''}</tr>${rows}</table>
   <p>Days with logged school work: <b>${R.attendance.length}</b> · Total hours: <b>${Math.round(Object.values(hrs).reduce((a, x) => a + x, 0) * 10) / 10}</b></p>
   <p>Baseline (7th-grade skills, ${esc(R.baseline.report?.at?.slice(0, 10) || '')}): ${base}</p>
   <h3>8th-grade skills mastered</h3><p class="small">${Object.entries(R.mastery).filter(([k, m]) => m.level === 'mastered' && /^(M8|E8|S8|W8|F8|AI8)/.test(k)).map(([k]) => esc(skillName(k))).join(' · ') || '—'}</p>
   <h3>Languages (CEFR)</h3><p>French: ${esc(R.settings.languages.french.confirmed || '—')} · Spanish: ${esc(R.settings.languages.spanish.confirmed || '—')}</p>
   <h3>Benchmarks</h3><p class="small">${benchmarks(R, S.C.skillmap, 36).map((b) => `${esc(b.name)}: ${esc(b.status || 'no evidence yet')}`).join(' · ')}</p>
   <p class="small" style="margin-top:30px">Parent/guardian signature: ______________________ Date: __________</p></div>`;
  $('#p').onclick = () => print();
}

// ---------- admin ----------
async function admin() {
  if (!(await S.store.adminExists())) {
    app.innerHTML = `<form class="card" id="f"><h2>${L(['Create the admin passphrase (this device)', 'Créer la phrase de passe admin'])}</h2>${S.store.remote ? `<label for="tk">${L(['One-time setup token', 'Jeton de configuration (une fois)', 'Jeton konfigirasyon (yon sèl fwa)'])}</label><input type="password" id="tk" autocomplete="off">` : ''}<label for="p">${L(['Passphrase (10+ characters)', 'Phrase de passe (10+ caractères)', 'Fraz sekrè (10 karaktè oswa plis)'])}</label><input type="password" id="p"><button class="btn red">${t('save')}</button><div id="msg"></div></form>`;
    $('#f').onsubmit = async (e) => { e.preventDefault(); try { await S.store.adminSetup($('#p').value, $('#tk')?.value || ''); S.admin = await S.store.adminLogin($('#p').value); admin(); } catch (x) { $('#msg').innerHTML = err(x); } };
    return;
  }
  if (!S.admin) {
    app.innerHTML = `<form class="card" id="f"><h2>${t('admin')}</h2><input type="password" id="p" autocomplete="current-password"><button class="btn">${t('login')}</button><div id="msg"></div></form>`;
    $('#f').onsubmit = async (e) => { e.preventDefault(); try { S.admin = await S.store.adminLogin($('#p').value); header(); admin(); } catch (x) { $('#msg').innerHTML = err(x); } };
    return;
  }
  header(); const list = await S.store.listStudents(S.admin);
  app.innerHTML = `<div class="card"><h2>${L(['Students', 'Élèves'])}</h2><button class="btn red" id="new">+ ${L(['Create student number', 'Créer un numéro'])}</button><div id="out"></div>
    <table><tr><th>${t('number')}</th><th>Status</th><th>${L(['Last active', 'Dernière activité'])}</th><th>${t('parent')}</th><th></th></tr>${list.map((s) => `<tr><td>${esc(s.num)}</td><td>${tag(s.status === 'active' ? 'ok' : 'pending', s.status)}</td><td class="small">${esc(s.lastActive?.slice(0, 16).replace('T', ' ') || '—')}</td><td>${s.parentLinked ? '✓' : '—'}</td><td>${s.status === 'active' ? `<button class="btn sm ghost" data-r="${esc(s.num)}">${L(['Reset PIN', 'Réinitialiser PIN'])}</button>` : ''}</td></tr>`).join('')}</table>
    <p class="small mut">${L(['Admins see numbers and activity only. Learner Profiles and grades are encrypted with the student\'s and parent\'s codes.', 'L\'admin ne voit que les numéros et l\'activité.'])}</p></div>`;
  $('#new').onclick = async () => { const r = await S.store.createStudent(S.admin); $('#out').innerHTML = `<div class="card"><p>${L(['Shown once — print or copy it for the family:', 'Affiché une seule fois :'])}</p><p>${t('number')}: <span class="code">${esc(r.num)}</span></p><p>${t('setupCode')}: <span class="code">${esc(r.setupCode)}</span></p><p class="small">desalin.org/academy → ${esc(L(['Set up', 'Activer']))}</p><button class="btn ghost no-print" id="pr">Print</button></div>`; $('#pr').onclick = () => print(); };
  $$('[data-r]').forEach((b) => b.onclick = async () => { const r = await S.store.adminResetPin(S.admin, b.dataset.r); $('#out').innerHTML = `<div class="card"><p>${L(['Reset code (the new PIN also needs the parent code — or the parent can set a PIN from their dashboard):', 'Code de réinitialisation (il faut aussi le code parent) :'])}</p><span class="code">${esc(r.resetCode)}</span></div>`; });
}

// ---------- boot ----------
(async () => {
  try { await loadContent(); } catch (e) { app.innerHTML = err('Content could not load (offline before first visit?). ' + e.message); return; }
  setLang((navigator.language || 'en').startsWith('fr') ? 'fr' : 'en');
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  addEventListener('hashchange', route); route();
  addEventListener('online', async () => { if (S.session) { try { await S.store.flush(S.session); } catch {} header(); } });
})();
