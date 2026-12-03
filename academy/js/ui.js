// Small UI helpers + English/French interface strings. All user text goes through esc().
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
export const today = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
export function download(name, text, type = 'text/plain') { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; document.body.appendChild(a); a.click(); a.remove(); }
export const tag = (status, label) => status ? `<span class="tag ${esc(String(status).split(' ')[0])}">${esc(label || status)}</span>` : '<span class="tag blank">—</span>';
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
export function speak(lang, text) {
  if (!('speechSynthesis' in window)) return alert('Speech is not available in this browser.');
  const u = new SpeechSynthesisUtterance(text); u.lang = lang; u.rate = 0.9; speechSynthesis.cancel(); speechSynthesis.speak(u);
}

const T = {
  en: {
    tagline: 'Private homeschool program · 8th grade', student: 'Student', parent: 'Parent / guardian', admin: 'Admin', firstTime: 'First time? Set up with your number',
    number: 'Student number', pin: 'PIN (6+ digits)', pin2: 'Repeat PIN', setupCode: 'One-time setup code', parentCode: 'Parent code', login: 'Log in', logout: 'Log out', next: 'Next', back: 'Back', save: 'Save', done: 'Done',
    parentCodeShow: 'Give this parent code to your parent or guardian. It is shown only once. It also unlocks your account if you forget your PIN.',
    printed: 'I have written it down', today: 'Today', plan: "Today's plan", week: 'Week', day: 'Day', notSchoolDay: 'No school today in your schedule. Rest well!',
    start: 'Start', finish: 'Finish', check: 'Mastery check', practice: 'Practice', stretch: 'Stretch challenge', warmup: 'Warm-up', core: 'Core lesson', hook: 'Your hook', world: 'World connection', choice: 'Your choice today',
    feedback: 'End-of-day feedback (2 min)', difficulty: 'Difficulty', interest: 'Interest', confused: 'What confused me?', more: 'What do I want more of?', boring: 'What was boring?', feel: 'How did I feel today?',
    streak: 'day streak', progress: 'Progress', studio: 'AI Studio', challenge: 'Choose your challenge', submit: 'Submit', blankWarn: 'unanswered question(s). Blanks stay blank — that is fine, they are never guessed.',
    testDone: 'Test complete! Great effort. Your parent reviews the results first, then you will see them.', minutes: 'min', lighter: 'Lighter day',
  },
  fr: {
    tagline: 'Programme privé d\'école à la maison · 4e (8th grade)', student: 'Élève', parent: 'Parent / tuteur', admin: 'Admin', firstTime: 'Première fois ? Active ton numéro',
    number: 'Numéro d\'élève', pin: 'Code PIN (6 chiffres ou plus)', pin2: 'Répète le PIN', setupCode: 'Code d\'activation (une seule fois)', parentCode: 'Code parent', login: 'Se connecter', logout: 'Se déconnecter', next: 'Suivant', back: 'Retour', save: 'Enregistrer', done: 'Terminé',
    parentCodeShow: 'Donne ce code parent à ton parent ou tuteur. Il n\'est affiché qu\'une fois. Il débloque aussi ton compte si tu oublies ton PIN.',
    printed: 'Je l\'ai noté', today: 'Aujourd\'hui', plan: 'Plan du jour', week: 'Semaine', day: 'Jour', notSchoolDay: 'Pas d\'école aujourd\'hui dans ton emploi du temps. Repose-toi !',
    start: 'Commencer', finish: 'Terminer', check: 'Vérification de maîtrise', practice: 'Entraînement', stretch: 'Défi', warmup: 'Échauffement', core: 'Leçon', hook: 'Ton accroche', world: 'Lien avec le monde', choice: 'Ton choix du jour',
    feedback: 'Bilan de fin de journée (2 min)', difficulty: 'Difficulté', interest: 'Intérêt', confused: 'Qu\'est-ce qui m\'a embrouillé ?', more: 'Je veux plus de…', boring: 'Qu\'est-ce qui était ennuyeux ?', feel: 'Comment je me suis senti(e) ?',
    streak: 'jours d\'affilée', progress: 'Progrès', studio: 'Studio IA', challenge: 'Choisis ton défi', submit: 'Envoyer', blankWarn: 'question(s) sans réponse. Elles restent vides — c\'est normal, on ne devine jamais.',
    testDone: 'Test terminé ! Bravo pour l\'effort. Ton parent voit les résultats d\'abord, puis toi.', minutes: 'min', lighter: 'Journée allégée',
  },
};
let LANG = 'en';
export function setLang(l) { LANG = T[l] ? l : 'en'; document.documentElement.lang = LANG; }
export const lang = () => LANG;
export const t = (k) => T[LANG][k] ?? T.en[k] ?? k;
export const L = (pair) => (Array.isArray(pair) ? (LANG === 'fr' ? pair[1] ?? pair[0] : pair[0]) : pair);
export const SUBJ = { math: ['Math', 'Maths'], english: ['English', 'Anglais'], science: ['Science', 'Sciences'], world: ['World studies', 'Monde'], french: ['French', 'Français'], spanish: ['Spanish', 'Espagnol'], studio: ['AI Studio', 'Studio IA'], finance: ['Money & business', 'Argent & entreprise'], movement: ['Movement', 'Mouvement'], digital: ['Digital & AI', 'Numérique & IA'], languages: ['Languages', 'Langues'] };
export const subjName = (s) => L(SUBJ[s] || [s]);
