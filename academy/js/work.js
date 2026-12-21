// Written work, lab reports, code and the weekly essay (owner, Dec 20 2026, after the curriculum audit: "Do a1-a4 …
// give a full scored essay once a week … we really need to challenge this student so he doesn't get bored").
//  A1 every lesson task gets a typed box → saved as work → scored by Claude (parent: Baseline tab, Score with Claude).
//  A2 science tasks use a CER lab report form (variables, data table with means, a graph drawn from the numbers).
//  A3 'code' questions: JavaScript or HTML written and run on the phone in a sandbox, checked by tests.
//  A4 'write' questions: a written answer scored by Claude against a rubric (not auto-scored).
// Everything is typed on the phone; nothing to install, no outside sites.
import { esc, L, $, $$, today } from './ui.js';
import { pruneCaptures } from './capture.js';

let API = null;   // { S, save, upsertWork, gradeSubject, txtBox }
export function initWork(api) { API = api; }
const words = (t) => String(t || '').trim().split(/\s+/).filter(Boolean).length;
const work = (id) => (API.S.rec.work || []).find((w) => w.id === id);

// ---------- A1: a box under a task ----------
const META = {};   // id → { kind, subject, title, prompt, rubric, category, minWords }
export function workBoxHtml(id, m) {
  META[id] = m;
  const w = work(id);
  return `<div class="workbox" data-work="${esc(id)}">
    <label class="small"><b>✍️ ${L(['Your work', 'Ton travail', 'Travay ou', 'Tu trabajo'])}</b>${m.minWords ? ` · ${L(['at least', 'au moins', 'omwen', 'al menos'])} ${m.minWords} ${L(['words', 'mots', 'mo', 'palabras'])}` : ''}</label>
    ${API.txtBox(`<textarea data-wtext="${esc(id)}" rows="8">${esc(w?.text || '')}</textarea>`)}
    <p class="small mut" data-wcount="${esc(id)}">${words(w?.text)} ${L(['words', 'mots', 'mo', 'palabras'])}</p>
    <button class="btn sm" data-wsave="${esc(id)}">${L(['Save — Claude will score it', 'Enregistrer — Claude le notera', 'Sere — Claude ap bay nòt', 'Guardar — Claude lo calificará'])}</button> <span data-wmsg="${esc(id)}">${status(w)}</span></div>`;
}
function status(w) {
  if (!w) return '';
  if (w.score != null) return `<span class="fb ok">✓ ${L(['Scored', 'Noté', 'Gen nòt', 'Calificado'])}: <b>${w.score}/4</b></span>${w.feedback?.text ? `<p class="small">💬 ${esc(w.feedback.text)}</p>` : ''}`;
  return `<span class="small mut">✓ ${L(['Saved — waiting for scoring', 'Enregistré — en attente de note', 'Sere — ap tann nòt', 'Guardado — esperando calificación'])}</span>`;
}
async function saveWork(id, text) {
  const m = META[id] || {}, old = work(id);
  if (m.minWords && words(text) < m.minWords) return `<span class="fb no">${L([`Write at least ${m.minWords} words (now ${words(text)}).`, `Écris au moins ${m.minWords} mots (maintenant ${words(text)}).`, `Ekri omwen ${m.minWords} mo (kounye a ${words(text)}).`, `Escribe al menos ${m.minWords} palabras (ahora ${words(text)}).`])}</span>`;
  const changed = !old || old.text !== text;
  API.upsertWork({ id, kind: m.kind || 'task', category: m.category || 'project', subject: m.subject, title: m.title, prompt: m.prompt, rubric: m.rubric, text, date: old?.date || today(), updatedAt: new Date().toISOString(),
    ...(changed && old?.score != null ? { score: null, scoredBy: null, prev: { score: old.score, feedback: old.feedback?.text || null } } : {}) });   // a changed answer is scored again
  await API.save();
  return status(work(id));
}

// ---------- A2: CER lab report ----------
export function labFormHtml(id, m) {
  META[id] = { ...m, kind: 'lab report' };
  const w = work(id), d = w?.lab || {}, rows = d.rows?.length ? d.rows : [['', '', '', ''], ['', '', '', ''], ['', '', '', ''], ['', '', '', ''], ['', '', '', '']];
  const f = (k, label, ph = '') => `<label class="small"><b>${label}</b></label>${API.txtBox(`<textarea data-lab="${k}" rows="2" placeholder="${esc(ph)}">${esc(d[k] || '')}</textarea>`)}`;
  return `<div class="workbox lab" data-labid="${esc(id)}"><h4>🧪 ${L(['Lab report (CER)', 'Compte rendu de labo (AÉR)', 'Rapò laboratwa (RPR)', 'Informe de laboratorio (AER)'])}</h4>
    ${f('question', L(['Question you investigated', 'Question étudiée', 'Kesyon ou etidye', 'Pregunta investigada']))}
    ${f('hypothesis', L(['Hypothesis (If … then … because …)', 'Hypothèse (Si … alors … parce que …)', 'Ipotèz (Si … lè sa a … paske …)', 'Hipótesis (Si … entonces … porque …)']))}
    ${f('iv', L(['Independent variable (what you changed) and its unit', 'Variable indépendante (ce que tu changes) et unité', 'Varyab endepandan (sa ou chanje) ak inite', 'Variable independiente (lo que cambias) y unidad']))}
    ${f('dv', L(['Dependent variable (what you measured) and its unit', 'Variable dépendante (ce que tu mesures) et unité', 'Varyab depandan (sa ou mezire) ak inite', 'Variable dependiente (lo que mides) y unidad']))}
    ${f('cv', L(['Controlled variables (kept the same)', 'Variables contrôlées (gardées identiques)', 'Varyab kontwole (rete menm)', 'Variables controladas (iguales)']))}
    <p class="small"><b>${L(['Data: one row per value you tested, three trials each', 'Données : une ligne par valeur testée, trois essais', 'Done: yon liy pou chak valè, twa esè', 'Datos: una fila por valor probado, tres ensayos'])}</b></p>
    <table class="small labtbl"><tr><th>${L(['Changed', 'Changé', 'Chanje', 'Cambiado'])}</th><th>1</th><th>2</th><th>3</th><th>${L(['Mean', 'Moyenne', 'Mwayèn', 'Media'])}</th></tr>
      ${rows.map((r, i) => `<tr>${r.map((v, j) => `<td><input data-cell="${i},${j}" inputmode="decimal" value="${esc(v)}" style="width:4.2em"></td>`).join('')}<td data-mean="${i}"></td></tr>`).join('')}</table>
    <button class="btn ghost sm" type="button" data-addrow>+ ${L(['row', 'ligne', 'liy', 'fila'])}</button>
    <div data-graph></div>
    ${f('claim', L(['Claim: your answer to the question', 'Affirmation : ta réponse à la question', 'Afimasyon: repons ou', 'Afirmación: tu respuesta']))}
    ${f('evidence', L(['Evidence: the numbers from your table that support it', 'Preuves : les nombres du tableau qui la soutiennent', 'Prèv: chif nan tablo a ki sipòte l', 'Evidencia: los números de tu tabla que la apoyan']))}
    ${f('reasoning', L(['Reasoning: the science that explains why', 'Raisonnement : la science qui explique pourquoi', 'Rezònman: syans ki eksplike poukisa', 'Razonamiento: la ciencia que explica por qué']))}
    ${f('errors', L(['Errors and improvements', 'Erreurs et améliorations', 'Erè ak amelyorasyon', 'Errores y mejoras']))}
    <button class="btn sm" data-labsave>${L(['Save lab report — Claude will score it', 'Enregistrer — Claude le notera', 'Sere rapò a — Claude ap bay nòt', 'Guardar informe — Claude lo calificará'])}</button> <span data-labmsg>${status(w)}</span></div>`;
}
const num = (v) => { const x = Number(String(v).replace(',', '.')); return Number.isFinite(x) && String(v).trim() !== '' ? x : null; };
function labData(box) {
  const rows = []; $$('tr', box).forEach((tr) => { const cells = $$('input[data-cell]', tr); if (cells.length) rows.push(cells.map((c) => c.value.trim())); });
  return rows;
}
function drawLab(box) {
  const rows = labData(box), pts = [];
  rows.forEach((r, i) => { const t = r.slice(1).map(num).filter((x) => x != null), m = t.length ? t.reduce((a, b) => a + b, 0) / t.length : null;
    const cell = $(`[data-mean="${i}"]`, box); if (cell) cell.textContent = m == null ? '' : String(Math.round(m * 100) / 100);
    if (num(r[0]) != null && m != null) pts.push([num(r[0]), m]); });
  const g = $('[data-graph]', box); if (!g) return;
  if (pts.length < 2) { g.innerHTML = `<p class="small mut">📈 ${L(['The graph appears when two rows have numbers.', 'Le graphique apparaît avec deux lignes remplies.', 'Graf la parèt lè de liy gen chif.', 'La gráfica aparece con dos filas llenas.'])}</p>`; return; }
  pts.sort((a, b) => a[0] - b[0]);
  const W = 300, H = 180, P = 32, xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(0, ...ys), y1 = Math.max(...ys) || 1;
  const X = (x) => P + ((x - x0) / ((x1 - x0) || 1)) * (W - P - 10), Y = (y) => H - P + 4 - ((y - y0) / ((y1 - y0) || 1)) * (H - P - 14);
  g.innerHTML = `<svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:420px;background:#fafafa;border-radius:6px" role="img" aria-label="graph">
    <line x1="${P}" y1="${H - P + 4}" x2="${W - 6}" y2="${H - P + 4}" stroke="#555"/><line x1="${P}" y1="8" x2="${P}" y2="${H - P + 4}" stroke="#555"/>
    <polyline fill="none" stroke="#c62828" stroke-width="2" points="${pts.map((p) => `${X(p[0])},${Y(p[1])}`).join(' ')}"/>
    ${pts.map((p) => `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="4" fill="#c62828"/><text x="${X(p[0])}" y="${H - P + 18}" font-size="10" text-anchor="middle">${p[0]}</text>`).join('')}
    <text x="4" y="${Y(y1) + 4}" font-size="10">${Math.round(y1 * 10) / 10}</text><text x="4" y="${Y(y0) + 4}" font-size="10">${Math.round(y0 * 10) / 10}</text></svg>`;
}
async function saveLab(box) {
  const id = box.dataset.labid, m = META[id] || {}, d = {};
  $$('[data-lab]', box).forEach((t) => { d[t.dataset.lab] = t.value.trim(); }); d.rows = labData(box);
  const missing = ['question', 'hypothesis', 'iv', 'dv', 'claim', 'evidence', 'reasoning'].filter((k) => !d[k]);
  if (missing.length || d.rows.filter((r) => num(r[0]) != null && r.slice(1).some((v) => num(v) != null)).length < 3)
    return `<span class="fb no">${L(['Fill in every part and at least 3 rows of data.', 'Remplis chaque partie et au moins 3 lignes de données.', 'Ranpli chak pati ak omwen 3 liy done.', 'Completa cada parte y al menos 3 filas de datos.'])}</span>`;
  const table = d.rows.filter((r) => r.some((v) => v)).map((r) => `| ${r.join(' | ')} |`).join('\n');
  const text = `QUESTION: ${d.question}\nHYPOTHESIS: ${d.hypothesis}\nINDEPENDENT: ${d.iv}\nDEPENDENT: ${d.dv}\nCONTROLLED: ${d.cv}\nDATA (changed | trial 1 | 2 | 3):\n${table}\nCLAIM: ${d.claim}\nEVIDENCE: ${d.evidence}\nREASONING: ${d.reasoning}\nERRORS/IMPROVEMENTS: ${d.errors}`;
  META[id] = { ...m, rubric: { 'Question, hypothesis and variables': 4, 'Data: complete, repeated, means': 4, 'Claim answers the question': 4, 'Evidence uses the data': 4, 'Reasoning uses science': 4, 'Errors and improvements': 4 } };
  const old = work(id);
  API.upsertWork({ id, kind: 'lab report', category: 'project', subject: m.subject, title: m.title, prompt: m.prompt, rubric: META[id].rubric, text, lab: d, date: old?.date || today(), updatedAt: new Date().toISOString(), ...(old && old.text !== text && old.score != null ? { score: null, scoredBy: null } : {}) });
  await API.save(); return status(work(id));
}

// ---------- A3: code questions (JavaScript / HTML), run in a sandbox ----------
// item: { type: 'code', lang: 'js' | 'html', q, starter, tests, why }
//   js tests:   [{ expr: 'add(2, 3)', expect: 5 }]   — evaluated after the student's code
//   html tests: [{ selector: 'h1', text: 'Hello' }] — the element must exist (and contain the text, if given)
export function codeItemHtml(it, p) {
  return `<div class="card" data-item="${esc(it.id)}" data-p="${p}" data-code="${esc(it.lang || 'js')}"><p class="q">${esc(it.q)}</p>
    <textarea class="codeed" spellcheck="false" autocapitalize="off" autocomplete="off" rows="${Math.min(14, Math.max(5, String(it.starter || '').split('\n').length + 2))}">${esc(it.starter || '')}</textarea>
    <p><button type="button" class="btn sm" data-run>▶ ${L(['Run and check', 'Exécuter et vérifier', 'Kouri epi verifye', 'Ejecutar y comprobar'])}</button></p><pre class="codeout" hidden></pre><span class="fb"></span></div>`;
}
export function runCode(lang, code, tests, ms = 3000) {
  if (lang === 'html') {
    // parsed, never executed: scripts in a parsed document do not run; the preview iframe has scripts switched off
    const doc = new DOMParser().parseFromString(String(code), 'text/html'), results = [];
    for (const t of tests || []) { const el = doc.querySelector(t.selector); const ok = !!el && (t.text == null || el.textContent.trim().toLowerCase().includes(String(t.text).toLowerCase()));
      results.push({ ok, label: t.selector + (t.text != null ? ` “${t.text}”` : '') }); }
    return Promise.resolve({ ok: results.length > 0 && results.every((r) => r.ok), out: '', results, preview: String(code).replace(/<script[\s\S]*?<\/script>/gi, '') });
  }
  return new Promise((resolve) => {
    let w; try { w = new Worker(new URL('./runner.js', import.meta.url)); } catch (e) { resolve({ ok: false, err: String(e), results: [] }); return; }
    const done = (r) => { clearTimeout(t); w.terminate(); resolve(r); };
    const t = setTimeout(() => done({ ok: false, out: '', err: L(['Stopped: the code took too long (an endless loop?).', 'Arrêté : le code a pris trop de temps (boucle infinie ?).', 'Kanpe: kòd la pran twòp tan (yon bouk san fen?).', 'Detenido: el código tardó demasiado (¿un bucle infinito?).']), results: [] }), ms);
    w.onmessage = (e) => done(e.data);
    w.onerror = (e) => { e.preventDefault?.(); done({ ok: false, err: e.message || 'error', results: [] }); };
    w.postMessage({ code: String(code), tests: tests || [] });
  });
}
export async function runCard(card, item) {
  const code = $('textarea.codeed', card).value, r = await runCode(card.dataset.code, code, item?.tests || []);
  card.dataset.pass = r.ok ? 'pass' : 'fail'; API.S.onTried?.(card.dataset.item);
  const o = $('.codeout', card); o.hidden = false;
  if (r.preview != null) { let f = $('iframe.codeprev', card); if (!f) { f = document.createElement('iframe'); f.className = 'codeprev'; f.setAttribute('sandbox', ''); o.before(f); } f.srcdoc = r.preview; }
  o.textContent = [r.out ? `${L(['Output', 'Sortie', 'Rezilta', 'Salida'])}:\n${r.out}` : '', r.err ? `⚠ ${r.err}` : '', ...(r.results || []).map((x) => `${x.ok ? '✓' : '✗'} ${x.label}`)].filter(Boolean).join('\n');
  const fb = $('.fb', card); fb.className = 'fb ' + (r.ok ? 'ok' : 'no'); const fails = r.ok ? 0 : Number(card.dataset.fails || 0) + 1; card.dataset.fails = fails;
  fb.textContent = r.ok ? ' ✓' : ` ✗${item?.why && fails >= 2 ? ' — 💡 ' + item.why : ` — ${L(['read the ✗ lines, fix your code and run it again', 'lis les lignes ✗, corrige et relance', 'li liy ✗ yo, korije kòd la epi kouri l ankò', 'lee las líneas ✗, corrige y vuelve a ejecutar'])}`}`;   // the hint comes after a second try
  return r.ok;
}
/** Before grading: run every code question in a container that has not been run since its last edit. */
export async function runPending(root, items) {
  for (const card of $$('[data-code]', root)) if (!card.dataset.pass) await runCard(card, items.find((x) => x.id === card.dataset.item));
}

// ---------- A4: written answers scored by Claude ----------
// item: { type: 'write', q, rubric: { criterion: max }, minWords }
// mode 'speak' (French and Spanish units, Dec 21 2026): a spoken answer — said aloud, recorded for the parent if the
// phone allows it (kept encrypted with the student's captures, 30 days), and typed as a transcript that Claude scores
export function writeItemHtml(it, p) {
  const w = work('wr-' + it.id), sp = it.mode === 'speak';
  return `<div class="card" data-item="${esc(it.id)}" data-p="${p}" data-write${sp ? ' data-speak' : ''}>${it.help ? `<p class="small"><b>${esc(it.help)}</b></p>` : ''}<p class="q"${it.lang ? ` lang="${esc(it.lang)}"` : ''}>${esc(it.q)}</p>
    ${sp ? `<p><button type="button" class="btn sm" data-vrec>🎙 ${L(['Record', 'Enregistrer', 'Anrejistre', 'Grabar'])}</button> <button type="button" class="btn sm ghost" data-vstop disabled>■ ${L(['Stop', 'Arrêter', 'Kanpe', 'Parar'])}</button> <span class="small mut" data-vmsg></span></p><div data-vprev></div>
    <label class="small">${L(['Transcript: type what you said', 'Transcription : écris ce que tu as dit', 'Transkripsyon: ekri sa ou te di', 'Transcripción: escribe lo que dijiste'])}</label>` : ''}
    ${API.txtBox(`<textarea data-wans rows="5"${it.lang ? ` lang="${esc(it.lang)}"` : ''}>${esc(w?.text || '')}</textarea>`, it.lang)}
    <p class="small mut">${sp ? `🗣 ${L(['Spoken answer — the transcript is scored by Claude', 'Réponse orale — la transcription est notée par Claude', 'Repons oral — Claude ap bay transkripsyon an nòt', 'Respuesta oral — Claude califica la transcripción'])}` : `✍️ ${L(['Written answer — scored by Claude', 'Réponse écrite — notée par Claude', 'Repons ekri — Claude ap bay nòt', 'Respuesta escrita — la califica Claude'])}`}${it.minWords ? ` · ${L(['at least', 'au moins', 'omwen', 'al menos'])} ${it.minWords} ${L(['words', 'mots', 'mo', 'palabras'])}` : ''}${it.rubric ? ` · ${Object.keys(it.rubric).map(esc).join(' · ')}` : ''}</p>${status(w)}</div>`;
}
/** Save the written answers of a set of items as work for Claude; returns how many were saved. */
export async function saveWritten(root, items, subject, title) {
  let n = 0;
  for (const it of items.filter((x) => x.type === 'write')) {
    const t = $(`[data-item="${CSS.escape(it.id)}"] textarea[data-wans]`, root)?.value.trim(); if (!t) continue;
    const id = 'wr-' + it.id, old = work(id);
    if (it.minWords && words(t) < Math.min(10, it.minWords)) continue;   // a few stray words are not an answer yet
    API.upsertWork({ id, kind: it.mode === 'speak' ? 'spoken answer' : 'written answer', category: 'daily', subject, title: `${title} — ${it.q.slice(0, 60)}`, prompt: it.prompt || it.q, rubric: it.rubric || { 'Answers the question': 4 }, text: t, date: today(), ...(it.minWords ? { minWords: it.minWords } : {}), ...(old && old.text !== t && old.score != null ? { score: null, scoredBy: null } : {}) });
    n++;
  }
  if (n) await API.save();
  return n;
}

// ---------- weekly essay (owner: "a full scored essay once a week") ----------
const GENRES = {
  argument: { name: ['Argumentative essay', 'Essai argumentatif', 'Redaksyon agiman', 'Ensayo argumentativo'], rubric: { 'Claim and thesis': 4, 'Evidence and reasoning': 4, 'Counterclaim and rebuttal': 4, 'Organisation and transitions': 4, 'Style and conventions': 4 } },
  expository: { name: ['Expository essay', 'Essai explicatif', 'Redaksyon eksplikatif', 'Ensayo expositivo'], rubric: { 'Clear controlling idea': 4, 'Accurate, well-chosen information': 4, 'Explanation and examples': 4, 'Organisation and transitions': 4, 'Style and conventions': 4 } },
  narrative: { name: ['Narrative essay', 'Récit', 'Redaksyon naratif', 'Ensayo narrativo'], rubric: { 'Focus and meaning': 4, 'Structure and pacing': 4, 'Description, dialogue and detail': 4, 'Reflection': 4, 'Style and conventions': 4 } },
  literary: { name: ['Literary analysis essay', 'Analyse littéraire', 'Analiz literè', 'Análisis literario'], rubric: { 'Interpretive thesis': 4, 'Textual evidence (quoted and cited)': 4, 'Analysis of craft and effect': 4, 'Organisation and transitions': 4, 'Style and conventions': 4 } },
};
export function essayCardHtml(E, week, day) {
  if (!E?.prompts?.length) return '';
  const p = E.prompts.find((x) => x.week === week) || E.prompts[(week - 1) % E.prompts.length], G = GENRES[p.genre];
  const did = `essay-W${week}-draft`, fid = `essay-W${week}-final`, d = work(did), f = work(fid);
  const min = E.minWords || 500, Lx = (o) => L([o.en, o.fr || o.en, o.ht || o.fr || o.en, o.es || o.en]);
  META[did] = { kind: 'essay draft', category: 'project', subject: 'english', title: `Essay W${week} (draft): ${L(G.name)}`, prompt: Lx(p.prompt), rubric: G.rubric, minWords: min };
  META[fid] = { kind: 'essay final', category: 'test', subject: 'english', title: `Essay W${week} (final): ${L(G.name)}`, prompt: Lx(p.prompt) + ' — revised after feedback on the draft', rubric: G.rubric, minWords: min };
  return `<div class="card" id="essay"><h3>📝 ${L(['Essay of the week', 'Rédaction de la semaine', 'Redaksyon semèn nan', 'Ensayo de la semana'])} · ${esc(L(G.name))}</h3>
    <p><b>${esc(Lx(p.prompt))}</b></p>
    ${p.text ? `<div class="ex"><p class="small"><b>${esc(p.text.title)}</b></p><pre class="poem">${esc(p.text.body)}</pre></div>` : ''}
    <p class="small">${L([`${min}–${min + 300} words. Draft by Wednesday, revised final by Friday. Scored out of 4 on:`, `${min}–${min + 300} mots. Brouillon mercredi, version finale vendredi. Noté sur 4 pour :`, `${min}–${min + 300} mo. Bouyon mèkredi, vèsyon final vandredi. Nòt sou 4 pou:`, `${min}–${min + 300} palabras. Borrador el miércoles, versión final el viernes. Calificado sobre 4 en:`])} ${Object.keys(G.rubric).map(esc).join(' · ')}</p>
    <p class="small mut">${L(['Plan first: thesis, 3 body points with evidence, conclusion. Write in paragraphs.', "Fais d'abord un plan : thèse, 3 parties avec preuves, conclusion. Écris en paragraphes.", 'Fè plan anvan: tèz, 3 pwen ak prèv, konklizyon. Ekri an paragraf.', 'Primero el plan: tesis, 3 puntos con evidencia, conclusión. Escribe en párrafos.'])}</p>
    <details ${f ? '' : 'open'}><summary><b>1. ${L(['First draft', 'Premier jet', 'Premye bouyon', 'Primer borrador'])}</b>${d ? ' ✓' : ''}</summary>${workBoxHtml(did, META[did])}</details>
    ${d ? `<details open><summary><b>2. ${L(['Revised final (use the feedback)', 'Version finale (avec les remarques)', 'Vèsyon final (sèvi ak kòmantè yo)', 'Versión final (usa los comentarios)'])}</b>${f ? ' ✓' : ''}</summary>${d.score == null ? `<p class="small mut">${L(['Start revising now, or wait for Claude\'s feedback on your draft.', 'Commence à réviser, ou attends les remarques de Claude.', 'Kòmanse revize, oswa tann kòmantè Claude.', 'Empieza a revisar o espera los comentarios de Claude.'])}</p>` : ''}${workBoxHtml(fid, META[fid])}</details>` : ''}</div>`;
}

// ---------- spoken answers: a short recording for the parent ----------
export const MAX_VOICE_SEC = 120;
const REC = { mr: null };
async function startVoice(card) {
  const msg = $('[data-vmsg]', card), rec = $('[data-vrec]', card), stop = $('[data-vstop]', card);
  if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') { msg.textContent = L(['Recording is not available on this device — just type what you said.', "L'enregistrement n'est pas possible sur cet appareil — écris simplement ce que tu as dit.", 'Anrejistreman pa disponib sou aparèy sa a — ekri sa ou te di sèlman.', 'La grabación no está disponible en este dispositivo: escribe lo que dijiste.']); return; }
  let stream; try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch { msg.textContent = L(['The microphone was not allowed — just type what you said.', "Le micro n'a pas été autorisé — écris simplement ce que tu as dit.", 'Mikwo a pa t otorize — ekri sa ou te di sèlman.', 'No se permitió el micrófono: escribe lo que dijiste.']); return; }
  let mr; try { mr = new MediaRecorder(stream, { audioBitsPerSecond: 24000 }); } catch { mr = new MediaRecorder(stream); }
  const chunks = []; REC.mr = mr;
  mr.ondataavailable = (e) => chunks.push(e.data);
  mr.onstop = () => {
    stream.getTracks().forEach((x) => x.stop()); rec.disabled = false; stop.disabled = true;
    const fr = new FileReader();
    fr.onload = async () => {
      $('[data-vprev]', card).innerHTML = `<audio controls src="${fr.result}"></audio>`;
      try {
        const S = API.S, list = pruneCaptures(await S.store.loadCaptures(S.session));
        list.push({ id: 'voice-' + card.dataset.item + '-' + Date.now().toString(36), kind: 'voice', at: new Date().toISOString(), where: card.dataset.item, audio: fr.result, note: ($('p.q', card)?.textContent || '').slice(0, 300) });
        await S.store.saveCaptures(S.session, pruneCaptures(list));
        msg.textContent = '✓ ' + L(['Recording saved for your parent. Now type what you said.', 'Enregistrement gardé pour ton parent. Écris maintenant ce que tu as dit.', 'Anrejistreman an sere pou paran ou. Kounye a ekri sa ou te di.', 'Grabación guardada para tu padre o tu madre. Ahora escribe lo que dijiste.']);
      } catch { msg.textContent = L(['Could not save the recording — type what you said.', "Impossible de garder l'enregistrement — écris ce que tu as dit.", 'Pa t ka sere anrejistreman an — ekri sa ou te di.', 'No se pudo guardar la grabación: escribe lo que dijiste.']); }
    };
    fr.readAsDataURL(new Blob(chunks, { type: mr.mimeType || 'audio/webm' }));
  };
  mr.start(); rec.disabled = true; stop.disabled = false; msg.textContent = '🔴 ' + L(['Recording…', 'Enregistrement…', 'Ap anrejistre…', 'Grabando…']);
  setTimeout(() => mr.state === 'recording' && mr.stop(), MAX_VOICE_SEC * 1000);
}

// ---------- one delegated binder for every box above ----------
let bound = false;
export function bindWork() {
  if (bound) return; bound = true;
  document.addEventListener('input', (e) => {
    const t = e.target;
    if (t.matches?.('[data-wtext]')) { const c = document.querySelector(`[data-wcount="${CSS.escape(t.dataset.wtext)}"]`); if (c) c.textContent = `${words(t.value)} ${L(['words', 'mots', 'mo', 'palabras'])}`; }
    if (t.matches?.('[data-cell]')) drawLab(t.closest('[data-labid]'));
    if (t.matches?.('textarea.codeed')) delete t.closest('[data-code]').dataset.pass;
    if (t.matches?.('textarea[data-wans]') && words(t.value) >= 10) API.S.onTried?.(t.closest('[data-item]')?.dataset.item);
  });
  document.addEventListener('click', async (e) => {
    const s = e.target.closest?.('[data-wsave]');
    if (s) { const id = s.dataset.wsave, ta = document.querySelector(`[data-wtext="${CSS.escape(id)}"]`); const msg = document.querySelector(`[data-wmsg="${CSS.escape(id)}"]`); if (!ta?.value.trim()) return; msg.innerHTML = await saveWork(id, ta.value.trim()); return; }
    const ls = e.target.closest?.('[data-labsave]'); if (ls) { const box = ls.closest('[data-labid]'); $('[data-labmsg]', box).innerHTML = await saveLab(box); return; }
    const ar = e.target.closest?.('[data-addrow]'); if (ar) { const tb = $('table', ar.closest('[data-labid]')), i = $$('tr', tb).length - 1; tb.insertAdjacentHTML('beforeend', `<tr>${[0, 1, 2, 3].map((j) => `<td><input data-cell="${i},${j}" inputmode="decimal" style="width:4.2em"></td>`).join('')}<td data-mean="${i}"></td></tr>`); return; }
    const vr = e.target.closest?.('[data-vrec]'); if (vr) { await startVoice(vr.closest('[data-speak]')); return; }
    const vs = e.target.closest?.('[data-vstop]'); if (vs) { REC.mr?.state === 'recording' && REC.mr.stop(); return; }
    const rb = e.target.closest?.('[data-run]'); if (rb) { const card = rb.closest('[data-code]'); await runCard(card, API.S.codeItems?.[card.dataset.item]); }
  });
}
export function afterRender() { $$('[data-labid]').forEach(drawLab); }
