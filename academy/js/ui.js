// Small UI helpers + English / French / Kreyòl interface strings. All user text goes through esc().
import { HT } from './ht.js';
import { ES } from './es.js';
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
export const today = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
// In the Android app a page cannot download a file itself: the app saves it in Downloads/Desalin Academy.
const app = () => { try { return globalThis.DesalinNative?.isApp?.() ? globalThis.DesalinNative : null; } catch { return null; } };
export function download(name, text, type = 'text/plain') {
  if (app()) return app().saveFile(name, type, String(text));
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; document.body.appendChild(a); a.click(); a.remove();
}
if (app()) {   // printing and "open voice settings" go through the app
  globalThis.print = () => app().print();
  document.addEventListener('click', (e) => { if (e.target.closest?.('[data-voiceset]')) app().openVoiceSettings(); });
}
const STATUS = { mastered: ['mastered', 'maîtrisé', 'metrize'], shaky: ['shaky', 'fragile', 'fragil'], gap: ['gap', 'lacune', 'twou'], check: ['needs a check', 'à vérifier', 'pou verifye'], likely: ['looks solid — confirming', 'semble acquis — à confirmer', 'sanble solid — n ap konfime'], incomplete: ['incomplete', 'incomplet', 'pa fini'], pending: ['pending', 'en attente', 'an atant'], proficient: ['proficient', 'compétent', 'konpetan'], learning: ['learning', 'en cours', 'ap aprann'], 'not started': ['not started', 'pas commencé', 'poko kòmanse'], ahead: ['ahead', 'en avance', 'an avans'], behind: ['behind', 'en retard', 'an reta'], 'at level': ['at level', 'au niveau', 'nan nivo a'], active: ['active', 'actif', 'aktif'], new: ['new', 'nouveau', 'nouvo'] };
export const tag = (status, label) => status ? `<span class="tag ${esc(String(status).split(' ')[0])}">${esc(label || (STATUS[status] ? L(STATUS[status]) : status))}</span>` : '<span class="tag blank">—</span>';
export const bar = (pct) => `<div class="pb" role="progressbar" aria-valuenow="${pct ?? 0}" aria-valuemin="0" aria-valuemax="100"><i style="width:${Math.max(0, Math.min(100, pct ?? 0))}%"></i></div>`;
export function scale(name, val, n = 5, labels) {
  return `<div class="scale" role="radiogroup" data-scale="${esc(name)}">${Array.from({ length: n }, (_, i) => i + 1).map((v) => `<button type="button" role="radio" aria-checked="${val === v}" class="${val === v ? 'on' : ''}" data-v="${v}">${labels ? labels[v - 1] : v}</button>`).join('')}</div>`;
}
export function bindScales(root, onPick) {
  $$('[data-scale]', root).forEach((g) => g.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    $$('button', g).forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b); });
    onPick(g.dataset.scale, Number(b.dataset.v));
  }));
}
// Read aloud with the device's own voices. Resolves 'ok' when speech really starts, 'novoice' when the device
// has no voice for that language, 'fail' when nothing started (no speech engine, blocked, or silent failure).
// Callers only count a play when it is 'ok' (owner, Dec 14 2026: "There is no sound to listen to").
const voicesReady = () => new Promise((res) => {
  const v = speechSynthesis.getVoices(); if (v.length) return res(v);
  const t = setTimeout(() => res(speechSynthesis.getVoices()), 1500);
  speechSynthesis.addEventListener('voiceschanged', () => { clearTimeout(t); res(speechSynthesis.getVoices()); }, { once: true });
});
const ttsWait = {};
(globalThis.__desalinNative ||= {}).tts = (id, r) => { const f = ttsWait[id]; delete ttsWait[id]; if (f) f(r); };
export async function speak(lang, text, rate = 0.9) {
  if (app()) {   // the Android app reads aloud with the phone's own voices (a WebView has no speechSynthesis)
    const id = 't' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    return new Promise((res) => { ttsWait[id] = res; setTimeout(() => { if (ttsWait[id]) { delete ttsWait[id]; res('fail'); } }, 6000); app().speak(id, lang, text, rate); });
  }
  if (!('speechSynthesis' in window)) return 'fail';
  const voices = await voicesReady(), want = String(lang).toLowerCase().replace('_', '-'), base = want.split('-')[0];
  const norm = (v) => v.lang.toLowerCase().replace('_', '-');
  const voice = voices.find((v) => norm(v) === want) || voices.find((v) => norm(v).startsWith(base + '-') || norm(v) === base);
  if (voices.length && !voice) return 'novoice';
  return new Promise((res) => {
    const u = new SpeechSynthesisUtterance(text); u.lang = voice?.lang || lang; if (voice) u.voice = voice; u.rate = rate; u.volume = 1;
    let done = false; const end = (r) => { if (!done) { done = true; clearTimeout(t); res(r); } };
    u.onstart = () => end('ok'); u.onerror = (e) => end(e.error === 'interrupted' || e.error === 'canceled' ? 'ok' : 'fail');
    const t = setTimeout(() => end(speechSynthesis.speaking ? 'ok' : 'fail'), 4000);
    speechSynthesis.cancel(); speechSynthesis.resume(); speechSynthesis.speak(u);
  });
}
// What to tell the student when no sound came out.
export function speakHelp(r, lang) {
  const name = { es: ['Spanish', 'espagnol', 'panyòl', 'español'], fr: ['French', 'français', 'franse', 'francés'], en: ['English', 'anglais', 'angle', 'inglés'], ht: ['Haitian Creole', 'créole haïtien', 'kreyòl', 'criollo haitiano'] }[String(lang).slice(0, 2)] || [lang, lang, lang, lang];
  const vol = L(['🔊 Turn up the MEDIA volume: press the volume-up button while this screen is open (silent mode does not matter, the media volume does).', "🔊 Monte le volume MULTIMÉDIA : appuie sur la touche volume + pendant que cet écran est ouvert (le mode silencieux ne compte pas, c'est le volume multimédia).", '🔊 Monte volim MEDYA a: peze bouton volim + pandan ekran sa a ouvè (mòd silans lan pa konte, se volim medya a ki konte).', '🔊 Sube el volumen MULTIMEDIA: pulsa el botón de subir volumen con esta pantalla abierta (el modo silencio no importa, importa el volumen multimedia).']);
  const install = L([`📥 Your phone needs a ${name[0]} voice: phone Settings → search "Text-to-speech" → Preferred engine: Speech Services by Google → ⚙ → Install voice data → ${name[0]}. Then tap Listen again.`, `📥 Ton téléphone a besoin d'une voix ${name[1]} : Paramètres → cherche « Synthèse vocale » → Moteur préféré : Services de reconnaissance vocale de Google → ⚙ → Installer les données vocales → ${name[1]}. Puis touche Écouter à nouveau.`, `📥 Telefòn ou bezwen yon vwa ${name[2]}: Paramèt telefòn → chèche "Text-to-speech" (Synthèse vocale) → motè: Speech Services by Google → ⚙ → Install voice data → ${name[2]}. Apre sa tape Koute ankò.`, `📥 Tu teléfono necesita una voz en ${name[3]}: Ajustes → busca «Texto a voz» → Motor preferido: Servicios de voz de Google → ⚙ → Instalar datos de voz → ${name[3]}. Luego vuelve a tocar Escuchar.`]);
  const btn = app() ? `<br><button class="btn ghost sm" data-voiceset>⚙ ${L(['Open voice settings', 'Ouvrir les réglages de voix', 'Louvri paramèt vwa', 'Abrir ajustes de voz'])}</button>` : '';
  return r === 'novoice' ? `<p class="notice small">${L(['No sound: this phone has no voice for this language yet.', "Pas de son : ce téléphone n'a pas encore de voix pour cette langue.", 'Pa gen son: telefòn sa a poko gen vwa pou lang sa a.', 'Sin sonido: este teléfono aún no tiene voz para este idioma.'])}<br>${install}${btn}</p>`
    : `<p class="notice small">${L(['No sound came out.', "Aucun son n'est sorti.", 'Pa gen son ki soti.', 'No salió ningún sonido.'])}<br>${vol}<br>${install}${btn}</p>`;
}

const T = {
  en: {
    tagline: 'Private homeschool program · K–12', student: 'Student', parent: 'Parent / guardian', admin: 'Admin', firstTime: 'First time? Set up with your number',
    number: 'Student number', pin: 'PIN (6+ digits)', pin2: 'Repeat PIN', setupCode: 'One-time setup code', parentCode: 'Parent code', login: 'Log in', logout: 'Log out', next: 'Next', back: 'Back', save: 'Save', done: 'Done',
    parentCodeShow: 'Give this parent code to your parent or guardian. It is shown only once. It also unlocks your account if you forget your PIN.',
    printed: 'I have written it down', today: 'Today', plan: "Today's plan", week: 'Week', day: 'Day', notSchoolDay: 'No school today in your schedule. Rest well!',
    start: 'Start', finish: 'Finish', check: 'Mastery check', practice: 'Practice', stretch: 'Stretch challenge', warmup: 'Warm-up', core: 'Core lesson', hook: 'Your hook', world: 'World connection', choice: 'Your choice today',
    feedback: 'End-of-day feedback (2 min)', difficulty: 'Difficulty', interest: 'Interest', confused: 'What confused me?', more: 'What do I want more of?', boring: 'What was boring?', feel: 'How did I feel today?',
    streak: 'day streak', progress: 'Progress', studio: 'AI Studio', challenge: 'Choose your challenge', submit: 'Submit', blankWarn: 'unanswered question(s). Blanks stay blank — that is fine, they are never guessed.',
    testDone: 'Test complete! Great effort. Your parent reviews the results first, then you will see them.', minutes: 'min', lighter: 'Lighter day',
  },
  fr: {
    tagline: 'Programme privé d\'école à la maison · maternelle à terminale', student: 'Élève', parent: 'Parent / tuteur', admin: 'Admin', firstTime: 'Première fois ? Active ton numéro',
    number: 'Numéro d\'élève', pin: 'Code PIN (6 chiffres ou plus)', pin2: 'Répète le PIN', setupCode: 'Code d\'activation (une seule fois)', parentCode: 'Code parent', login: 'Se connecter', logout: 'Se déconnecter', next: 'Suivant', back: 'Retour', save: 'Enregistrer', done: 'Terminé',
    parentCodeShow: 'Donne ce code parent à ton parent ou tuteur. Il n\'est affiché qu\'une fois. Il débloque aussi ton compte si tu oublies ton PIN.',
    printed: 'Je l\'ai noté', today: 'Aujourd\'hui', plan: 'Plan du jour', week: 'Semaine', day: 'Jour', notSchoolDay: 'Pas d\'école aujourd\'hui dans ton emploi du temps. Repose-toi !',
    start: 'Commencer', finish: 'Terminer', check: 'Vérification de maîtrise', practice: 'Entraînement', stretch: 'Défi', warmup: 'Échauffement', core: 'Leçon', hook: 'Ton accroche', world: 'Lien avec le monde', choice: 'Ton choix du jour',
    feedback: 'Bilan de fin de journée (2 min)', difficulty: 'Difficulté', interest: 'Intérêt', confused: 'Qu\'est-ce qui m\'a embrouillé ?', more: 'Je veux plus de…', boring: 'Qu\'est-ce qui était ennuyeux ?', feel: 'Comment je me suis senti(e) ?',
    streak: 'jours d\'affilée', progress: 'Progrès', studio: 'Studio IA', challenge: 'Choisis ton défi', submit: 'Envoyer', blankWarn: 'question(s) sans réponse. Elles restent vides — c\'est normal, on ne devine jamais.',
    testDone: 'Test terminé ! Bravo pour l\'effort. Ton parent voit les résultats d\'abord, puis toi.', minutes: 'min', lighter: 'Journée allégée',
  },
  ht: {
    tagline: 'Pwogram lekòl lakay prive · K–12', student: 'Elèv', parent: 'Paran / responsab', admin: 'Admin', firstTime: 'Premye fwa ? Aktive nimewo ou',
    number: 'Nimewo elèv', pin: 'PIN (6 chif oswa plis)', pin2: 'Repete PIN nan', setupCode: 'Kòd aktivasyon (yon sèl fwa)', parentCode: 'Kòd paran', login: 'Konekte', logout: 'Dekonekte', next: 'Swivan', back: 'Retounen', save: 'Anrejistre', done: 'Fini',
    parentCodeShow: 'Bay paran ou oswa responsab ou kòd paran sa a. Li parèt yon sèl fwa. Li ka debloke kont ou tou si ou bliye PIN ou.',
    printed: 'Mwen ekri l', today: 'Jodi a', plan: 'Plan jodi a', week: 'Semèn', day: 'Jou', notSchoolDay: 'Pa gen lekòl jodi a nan orè ou. Repoze ou byen !',
    start: 'Kòmanse', finish: 'Fini', check: 'Tès metriz', practice: 'Egzèsis', stretch: 'Defi', warmup: 'Chofe', core: 'Leson', hook: 'Sa k ap enterese w', world: 'Koneksyon ak mond lan', choice: 'Chwa ou jodi a',
    feedback: 'Bilan fen jounen an (2 min)', difficulty: 'Difikilte', interest: 'Enterè', confused: 'Kisa ki te mele m ?', more: 'Kisa m ta renmen plis ?', boring: 'Kisa ki te raz ?', feel: 'Kijan m te santi m jodi a ?',
    streak: 'jou youn dèyè lòt', progress: 'Pwogrè', studio: 'Estidyo IA', challenge: 'Chwazi defi ou', submit: 'Voye', blankWarn: 'kesyon san repons. Yo rete vid — pa gen pwoblèm, nou pa janm devine.',
    testDone: 'Tès la fini ! Bravo pou efò a. Paran ou ap wè rezilta yo anvan, apre sa ou menm.', minutes: 'min', lighter: 'Jounen pi lejè',
  },
  es: {
    tagline: 'Programa privado de educación en casa · K–12', student: 'Alumno', parent: 'Padre / madre / tutor', admin: 'Admin', firstTime: '¿Primera vez? Activa tu número',
    number: 'Número de alumno', pin: 'PIN (6 dígitos o más)', pin2: 'Repite el PIN', setupCode: 'Código de activación (un solo uso)', parentCode: 'Código de padre/madre', login: 'Entrar', logout: 'Salir', next: 'Siguiente', back: 'Atrás', save: 'Guardar', done: 'Listo',
    parentCodeShow: 'Da este código a tu padre, madre o tutor. Se muestra una sola vez. También desbloquea tu cuenta si olvidas tu PIN.',
    printed: 'Ya lo anoté', today: 'Hoy', plan: 'Plan de hoy', week: 'Semana', day: 'Día', notSchoolDay: 'Hoy no hay clase en tu horario. ¡Descansa bien!',
    start: 'Empezar', finish: 'Terminar', check: 'Prueba de dominio', practice: 'Práctica', stretch: 'Reto', warmup: 'Calentamiento', core: 'Lección', hook: 'Lo que te interesa', world: 'Conexión con el mundo', choice: 'Tu elección de hoy',
    feedback: 'Balance del día (2 min)', difficulty: 'Dificultad', interest: 'Interés', confused: '¿Qué me confundió?', more: '¿De qué quiero más?', boring: '¿Qué fue aburrido?', feel: '¿Cómo me sentí hoy?',
    streak: 'días seguidos', progress: 'Progreso', studio: 'Estudio IA', challenge: 'Elige tu reto', submit: 'Enviar', blankWarn: 'pregunta(s) sin responder. Se quedan en blanco: está bien, nunca se adivinan.',
    testDone: '¡Prueba terminada! Buen esfuerzo. Tu padre o madre ve los resultados primero y luego tú.', minutes: 'min', lighter: 'Día más ligero',
  },
};
let LANG = 'en';
export const LANGS = ['en', 'fr', 'ht', 'es'];
export function setLang(l) { LANG = T[l] ? l : 'en'; if (globalThis.document) document.documentElement.lang = LANG; }
export const lang = () => LANG;
export const t = (k) => T[LANG][k] ?? T.en[k] ?? k;
// [en, fr, ht?] — Kreyòl uses the 3rd entry, else the Kreyòl dictionary, else French.
// Español uses the 4th entry, else the Spanish dictionary, else English.
export const L = (pair) => (!Array.isArray(pair) ? pair : LANG === 'fr' ? pair[1] ?? pair[0] : LANG === 'ht' ? pair[2] ?? HT[pair[0]] ?? pair[1] ?? pair[0] : LANG === 'es' ? pair[3] ?? ES[pair[0]] ?? pair[0] : pair[0]);
export const tr = (en) => (LANG === 'es' ? ES[en] ?? en : en);   // a single English string from content (e.g. a strength name)
export const SUBJ = { math: ['Math', 'Maths', 'Matematik'], english: ['English', 'Anglais', 'Angle'], science: ['Science', 'Sciences', 'Syans'], world: ['World studies', 'Monde', 'Etid sou mond lan'], french: ['French', 'Français', 'Franse'], spanish: ['Spanish', 'Espagnol', 'Panyòl'], studio: ['AI Studio', 'Studio IA', 'Estidyo IA'], finance: ['Money & business', 'Argent & entreprise', 'Lajan ak biznis'], movement: ['Movement', 'Mouvement', 'Mouvman'], digital: ['Digital & AI', 'Numérique & IA', 'Nimerik ak IA'], languages: ['Languages', 'Langues', 'Lang'], participation: ['Participation', 'Participation', 'Patisipasyon'], ai: ['AI Studio', 'Studio IA', 'Estidyo IA'] };
Object.assign(SUBJ, { bible: ['Bible', 'Bible', 'Bib', 'Biblia'], art: ['Art', 'Arts plastiques', 'Atizay', 'Arte'], music: ['Music', 'Musique', 'Mizik', 'Música'], health: ['Health', 'Santé', 'Sante', 'Salud'], computers: ['Computers', 'Informatique', 'Enfòmatik', 'Informática'] });
SUBJ.lengua = ['Spanish language arts', 'Espagnol (langue première)', 'Panyòl (premye lang)', 'Lengua y lectura (español)'];
SUBJ.esreading = SUBJ.lengua; SUBJ.reading = SUBJ.english;
// The student's languages decide how English is named: for a student whose primary language is not English,
// English is the second language (engine/language.js). app.js sets this when a record is opened.
export const SUBJ_CTX = { englishSecond: false };
const EN2 = ['English (second language)', 'Anglais (langue seconde)', 'Angle (dezyèm lang)', 'Inglés (segunda lengua)'];
export const subjName = (s) => L(((s === 'english' || s === 'reading') && SUBJ_CTX.englishSecond ? EN2 : SUBJ[s]) || [s]);
