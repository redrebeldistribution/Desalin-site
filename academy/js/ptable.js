// Periodic table: tap-through table, a guided tour with real-world examples and an auto-scored check.
// Content: content/ptable.json (built by tools/academy/ptable/build.py). Nothing leaves the app.
// Saved in the student record: rec.ptable = { tour: [step ids done], seen: [atomic numbers], checks: [{date, at, score, of, pct, missed, minutes}] }.
import { esc, $, $$, today, lang, L } from './ui.js';
import { canonNum } from './engine/scoring.js';
import { logTime } from './engine/records.js';

let DATA = null;
export const loadPtable = async () => (DATA ||= await fetch('content/ptable.json?v=2', { cache: 'no-cache' }).then((r) => r.json()));
const pick = (o) => (o ? o[lang()] || o.en : '');
// The questions of one check: up to 4 missed last time, then the ones asked least and longest ago, so a new check brings
// new questions. A check saved before the bank grew asked p1–p15.
export function pickCheck(bank, checks = [], n = 15) {
  const old = bank.filter((c) => c.id[0] === 'p').map((c) => c.id), last = {}, times = {};
  checks.forEach((c, i) => (c.asked || old).forEach((id) => { last[id] = i + 1; times[id] = (times[id] || 0) + 1; }));
  const missed = bank.filter((c) => (checks.at(-1)?.missed || []).includes(c.id)).slice(0, 4);
  const place = Object.fromEntries([...bank.filter((c) => c.id[0] === 'p').map((c, i) => [c.id, i * 2]), ...bank.filter((c) => c.id[0] !== 'p').map((c, i) => [c.id, i * 2 + 1])]);   // basic and new questions take turns
  const rest = bank.filter((c) => !missed.includes(c)).sort((a, b) => (times[a.id] || 0) - (times[b.id] || 0) || (last[a.id] || 0) - (last[b.id] || 0) || place[a.id] - place[b.id]);
  return missed.concat(rest).slice(0, n);
}
const CAT_COLOR = { alkali: '#ff8a80', alkaline: '#ffcc80', transition: '#fff59d', post: '#c5e1a5', metalloid: '#80cbc4', nonmetal: '#81d4fa', halogen: '#b39ddb', noble: '#f48fb1', lanthanide: '#bcaaa4', actinide: '#d7ccc8' };

export function ptableSummary(rec) {
  const P = rec?.ptable; if (!P) return null;
  const last = (P.checks || []).at(-1);
  return { tourDone: (P.tour || []).length, seen: (P.seen || []).length, last, best: (P.checks || []).reduce((m, c) => Math.max(m, c.pct), 0) };
}

// ctx: { app, rec, save, canSave, back }  — canSave is false for the parent (look only).
export async function ptableView(ctx, mode = 'explore') {
  const D = await loadPtable(), R = ctx.rec, P = ctx.canSave ? (R.ptable ||= { tour: [], seen: [], checks: [] }) : (R.ptable || { tour: [], seen: [], checks: [] });
  const byN = Object.fromEntries(D.elements.map((e) => [e.n, e]));
  const firstOpen = D.tour.findIndex((s) => !P.tour.includes(s.id));   // the first step not done yet; every step can be opened (owner, Dec 22 2026: "7-12 in the periodic table doesn't open")
  let sel = null, hl = null, tourI = firstOpen < 0 ? 0 : firstOpen, q = null;
  const keep = async () => { if (ctx.canSave) await ctx.save(); };

  const cell = (e) => {
    const col = (e.group || (e.n >= 89 ? e.n - 86 : e.n - 54)) + 1, row = e.group ? e.period + 1 : e.n >= 89 ? 12 : 11;   // column 1 = period numbers, row 1 = group numbers, row 10 = gap
    const dim = hl && !hl(e);
    return `<button class="pt-c${sel === e.n ? ' on' : ''}${dim ? ' dim' : ''}" data-n="${e.n}" style="grid-column:${col};grid-row:${row};background:${CAT_COLOR[e.cat]}" aria-label="${esc(pick(e.name))}, ${e.n}"><small>${e.n}</small><b>${esc(e.sym)}</b></button>`;
  };
  const table = () => `<div class="pt-wrap"><div class="pt-grid">
      ${Array.from({ length: 18 }, (_, g) => `<span class="pt-h" style="grid-column:${g + 2};grid-row:1">${g + 1}</span>`).join('')}
      ${Array.from({ length: 7 }, (_, p) => `<span class="pt-p" style="grid-column:1;grid-row:${p + 2}">${p + 1}</span>`).join('')}
      ${D.elements.map(cell).join('')}
      <span class="pt-f" style="grid-column:4;grid-row:7">57–71</span><span class="pt-f" style="grid-column:4;grid-row:8">89–103</span><span class="pt-gap" style="grid-row:10"></span>
    </div></div>
    <p class="small mut">↔ ${L(['Swipe sideways to see the whole table. Numbers on top are groups, on the left periods.', 'Fais glisser pour voir tout le tableau. En haut : les groupes ; à gauche : les périodes.', 'Glise sou kote pou wè tout tablo a. Anwo se gwoup yo, agoch se peryòd yo.', 'Desliza para ver toda la tabla. Arriba están los grupos; a la izquierda, los períodos.'])}</p>`;
  const legend = () => `<div class="pt-leg">${Object.keys(CAT_COLOR).map((c) => `<button class="pt-chip" data-cat="${c}" style="background:${CAT_COLOR[c]}">${esc(pick(D.cats[c]))}</button>`).join('')}<button class="pt-chip" data-cat="">${L(['Show all', 'Tout afficher', 'Montre tout', 'Mostrar todo'])}</button></div>`;
  const detail = (e) => {
    if (!e) return `<div class="card pt-d mut">👆 ${L(['Tap any element to learn about it.', 'Touche un élément pour le découvrir.', 'Tape nenpòt eleman pou w aprann sou li.', 'Toca cualquier elemento para conocerlo.'])}</div>`;
    const state = { solid: ['solid', 'solide', 'solid', 'sólido'], liquid: ['liquid', 'liquide', 'likid', 'líquido'], gas: ['gas', 'gaz', 'gaz', 'gas'] }[e.state];
    const n = Number(String(e.mass).replace(/[[\]]/g, ''));
    return `<div class="card pt-d" style="border-left:8px solid ${CAT_COLOR[e.cat]}">
      <div class="pt-big" style="background:${CAT_COLOR[e.cat]}"><small>${e.n}</small><b>${esc(e.sym)}</b><span>${esc(e.mass)}</span></div>
      <h3>${esc(pick(e.name))}</h3>
      <p class="small">${esc(pick(D.cats[e.cat]))} · ${e.group ? `${L(['group', 'groupe', 'gwoup', 'grupo'])} ${e.group} · ` : ''}${L(['period', 'période', 'peryòd', 'período'])} ${e.period} · ${L(state)}${e.radioactive ? ` · ☢️ ${L(['radioactive', 'radioactif', 'radyoaktif', 'radiactivo'])}` : ''}</p>
      <p class="small">⚛️ ${e.n} ${L(['protons', 'protons', 'pwoton', 'protones'])}, ${e.n} ${L(['electrons (neutral atom)', 'électrons (atome neutre)', 'elektwon (atòm net)', 'electrones (átomo neutro)'])}${e.shells ? ` · ${L(['shells', 'couches', 'kouch', 'capas'])} ${e.shells.join(', ')}` : ''}${Number.isFinite(n) && !String(e.mass).includes('[') ? ` · ${L(['relative atomic mass', 'masse atomique relative', 'mas atomik relatif', 'masa atómica relativa'])} ${esc(e.mass)}` : ` · [${n}] = ${L(['mass number of its longest-lived atom', "nombre de masse de son atome le plus stable", 'nonm mas atòm li ki dire plis la', 'número másico de su átomo más duradero'])}`}</p>
      <p>🌍 ${esc(pick(e.use) || (e.lab ? pick(D.lab) : pick(D.notes[e.cat])))}</p></div>`;
  };
  const tabs = () => `<div class="tabs pt-tabs">${[['explore', ['Explore', 'Explorer', 'Eksplore', 'Explorar']], ['learn', ['Learn', 'Apprendre', 'Aprann', 'Aprender']], ['check', ['Check', 'Vérifier', 'Verifye', 'Comprobar']]].map(([k, lab]) => `<button data-mode="${k}" class="${mode === k ? 'on' : ''}">${L(lab)}</button>`).join('')}</div>`;

  const tourCard = () => {
    const s = D.tour[tourI], done = P.tour.includes(s.id);
    return `<div class="card pt-tour"><p class="small mut">${L(['Step', 'Étape', 'Etap', 'Paso'])} ${tourI + 1}/${D.tour.length} · ✅ ${P.tour.length}</p><div class="pt-steps">${D.tour.map((x, k) => `<button data-step="${k}" class="${k === tourI ? 'on' : ''}${P.tour.includes(x.id) ? ' done' : ''}" aria-label="${esc(pick(x.title))}">${k + 1}</button>`).join('')}</div><h3>${esc(pick(s.title))}</h3><p>${esc(pick(s.teach))}</p>${s.ex ? `<div class="ex"><p><b>${L(['Worked example', 'Exemple corrigé', 'Egzanp rezoud', 'Ejemplo resuelto'])}:</b> ${esc(pick(s.ex.q))}</p><ol>${pick(s.ex.s).map((x) => `<li>${esc(x)}</li>`).join('')}</ol></div>` : ''}<p class="small">🌍 ${esc(pick(s.real))}</p>
      <p class="pt-task"><b>🎯 ${esc(pick(s.find.q))}</b></p><div id="ptfb">${done ? `<p class="fb ok">✅ ${L(['Done', 'Fait', 'Fini', 'Hecho'])}</p>` : ''}</div>
      <p><button class="btn ghost sm" id="ptprev" ${tourI ? '' : 'disabled'}>←</button> <button class="btn sm" id="ptnext" ${tourI < D.tour.length - 1 ? '' : 'disabled'}>${L(['Next step', 'Étape suivante', 'Pwochen etap', 'Siguiente paso'])} →</button>${P.tour.length === D.tour.length ? ` <button class="btn red sm" data-mode="check">${L(['Take the check', 'Faire la vérification', 'Fè verifikasyon an', 'Hacer la comprobación'])}</button>` : ''}</p></div>`;
  };

  const checkCard = () => {
    if (!q) {
      const last = P.checks.at(-1);
      return `<div class="card c"><h3>🧪 ${L(['Periodic table check', 'Vérification : tableau périodique', 'Verifikasyon tablo peryodik', 'Comprobación: tabla periódica'])}</h3>
        <p>${D.ask} ${L(['questions', 'questions', 'kesyon', 'preguntas'])} · ⏱ ${L(['about', 'environ', 'apeprè', 'unos'])} ${D.minutes} ${L(['minutes', 'minutes', 'minit', 'minutos'])}</p>
        <p class="small">${L(['You can use the table to answer.', 'Tu peux utiliser le tableau pour répondre.', 'Ou ka sèvi ak tablo a pou reponn.', 'Puedes usar la tabla para responder.'])}</p>
        ${last ? `<p class="small">${L(['Last time', 'La dernière fois', 'Dènye fwa', 'La última vez'])}: <b>${last.score}/${last.of} (${last.pct}%)</b> · ${esc(last.date)}</p>` : ''}
        ${ctx.canSave ? `<button class="btn red" id="ptstart">${L(['Start', 'Commencer', 'Kòmanse', 'Empezar'])}</button>` : `<p class="small mut">${L(['Only the student can take the check.', "Seul l'élève peut faire la vérification.", 'Se elèv la sèlman ki ka fè verifikasyon an.', 'Solo el alumno puede hacer la comprobación.'])}</p>`}</div>`;
    }
    if (q.i >= q.items.length) return resultCard();
    const it = q.items[q.i];
    const body = it.kind === 'mc' ? `<div class="opts">${it.o.map((o, k) => `<label class="opt"><input type="radio" name="ptmc" value="${k}"> ${esc(pick(o))}</label>`).join('')}</div><button class="btn red" id="ptok">${L(['Answer', 'Répondre', 'Reponn', 'Responder'])}</button>`
      : it.kind === 'num' ? `<input id="ptnum" type="text" inputmode="numeric" autocomplete="off" style="max-width:140px"> <button class="btn red" id="ptok">${L(['Answer', 'Répondre', 'Reponn', 'Responder'])}</button>`
      : `<p class="small">👇 ${L(['Tap your answer on the table below.', 'Touche ta réponse dans le tableau ci-dessous.', 'Tape repons ou sou tablo ki anba a.', 'Toca tu respuesta en la tabla de abajo.'])}</p>`;
    return `<div class="card pt-q"><p class="small mut">${q.i + 1}/${q.items.length}</p><h3>${esc(pick(it.q))}</h3>${body}<div id="ptmsg"></div></div>`;
  };
  const answer = async (v) => {
    const it = q.items[q.i];
    const right = it.kind === 'mc' ? Number(v) === it.a : it.kind === 'tap' ? Number(v) === it.a : canonNum(String(v)) === canonNum(String(it.a));
    q.answers.push({ id: it.id, given: v, right });
    q.i++; sel = null;
    if (q.i >= q.items.length) {
      const score = q.answers.filter((a) => a.right).length, of = q.items.length, minutes = Math.max(1, Math.round((Date.now() - q.started) / 60000));
      P.checks.push({ date: today(), at: new Date().toISOString(), score, of, pct: Math.round((score / of) * 100), missed: q.answers.filter((a) => !a.right).map((a) => a.id), asked: q.items.map((it) => it.id), minutes });
      try { logTime(R, { date: today(), subject: 'science', startedAt: new Date(q.started).toISOString(), endedAt: new Date().toISOString() }); } catch { /* under a minute: not logged */ }
      await keep();
    }
    draw();
  };
  const rightText = (it) => it.kind === 'mc' ? pick(it.o[it.a]) : it.kind === 'tap' ? `${pick(byN[it.a].name)} (${byN[it.a].sym}, ${it.a})` : String(it.a);
  const resultCard = () => {
    const c = P.checks.at(-1), miss = D.check.filter((it) => c.missed.includes(it.id));
    const msg = c.pct >= 87 ? ['Excellent — you can read the periodic table like a scientist.', 'Excellent — tu lis le tableau périodique comme un scientifique.', 'Ekselan — ou li tablo peryodik la tankou yon syantis.', 'Excelente: lees la tabla periódica como un científico.']
      : c.pct >= 60 ? ['Good start. Go back over the steps in Learn for the questions you missed, then try again.', "Bon début. Revois dans Apprendre les étapes des questions manquées, puis réessaie.", 'Bon kòmansman. Retounen sou etap yo nan Aprann pou kesyon ou rate yo, epi eseye ankò.', 'Buen comienzo. Repasa en Aprender los pasos de las preguntas que fallaste y vuelve a intentarlo.']
      : ['This is new for you, and that is fine. Work through the steps in Learn, then take the check again.', "C'est nouveau pour toi, et c'est normal. Fais les étapes dans Apprendre, puis refais la vérification.", 'Sa a nouvo pou ou, e sa nòmal. Fè etap yo nan Aprann, epi refè verifikasyon an.', 'Esto es nuevo para ti, y está bien. Haz los pasos de Aprender y vuelve a hacer la comprobación.'];
    return `<div class="card c"><h3>${c.pct >= 87 ? '🏆' : c.pct >= 60 ? '👍' : '🌱'} ${c.score}/${c.of} (${c.pct}%)</h3><p>${L(msg)}</p>
      ${miss.length ? `<h4>${L(['Correct answers', 'Bonnes réponses', 'Bon repons yo', 'Respuestas correctas'])}</h4><ul class="small" style="text-align:left">${miss.map((it) => `<li>${esc(pick(it.q))} → <b>${esc(rightText(it))}</b></li>`).join('')}</ul>` : ''}
      <button class="btn" data-mode="learn">${L(['Learn', 'Apprendre', 'Aprann', 'Aprender'])}</button> <button class="btn red" id="ptagain">${L(['Try again', 'Réessayer', 'Eseye ankò', 'Intentar de nuevo'])}</button></div>`;
  };

  const draw = () => {
    const top = mode === 'learn' ? tourCard() : mode === 'check' ? checkCard() : `<input id="ptfind" type="search" placeholder="${L(['Find: name, symbol or number', 'Chercher : nom, symbole ou numéro', 'Chèche: non, senbòl oswa nimewo', 'Buscar: nombre, símbolo o número'])}" autocomplete="off">${legend()}`;
    const showTable = mode !== 'check' || (q && q.i < q.items.length);
    ctx.app.innerHTML = `<div class="pt"><p><a href="#" id="ptback">← ${L(['Back', 'Retour', 'Retounen', 'Volver'])}</a></p><h2>🧪 ${L(['The periodic table', 'Le tableau périodique', 'Tablo peryodik la', 'La tabla periódica'])}</h2>${tabs()}
      ${top}${mode === 'check' ? '' : detail(byN[sel])}${showTable ? table() : ''}</div>`;
    bind();
  };
  const bind = () => {
    $('#ptback').onclick = (ev) => { ev.preventDefault(); ctx.back(); };
    $$('[data-mode]').forEach((b) => b.onclick = () => { mode = b.dataset.mode; hl = null; sel = null; if (mode !== 'check') q = null; draw(); });
    $$('.pt-chip').forEach((b) => b.onclick = () => { const c = b.dataset.cat; hl = c ? (e) => e.cat === c : null; draw(); });
    if ($('#ptfind')) $('#ptfind').oninput = () => {
      const v = $('#ptfind').value.trim().toLowerCase(); if (!v) { hl = null; sel = null; return redrawTable(); }
      const hit = (e) => String(e.n) === v || e.sym.toLowerCase() === v || Object.values(e.name).some((x) => x.toLowerCase().startsWith(v));
      hl = hit; const first = D.elements.find(hit); sel = first?.n || null; redrawTable();
    };
    $$('.pt-c').forEach((b) => b.onclick = () => tap(Number(b.dataset.n)));
    $$('[data-step]').forEach((b) => b.onclick = () => { tourI = Number(b.dataset.step); sel = null; draw(); });
    if ($('#ptprev')) $('#ptprev').onclick = () => { tourI--; sel = null; draw(); };
    if ($('#ptnext')) $('#ptnext').onclick = () => { tourI++; sel = null; draw(); };
    if ($('#ptstart')) $('#ptstart').onclick = () => { q = { i: 0, items: pickCheck(D.check, P.checks, D.ask), answers: [], started: Date.now() }; sel = null; draw(); };
    if ($('#ptagain')) $('#ptagain').onclick = () => { q = { i: 0, items: pickCheck(D.check, P.checks, D.ask), answers: [], started: Date.now() }; sel = null; draw(); };
    if ($('#ptok')) $('#ptok').onclick = () => {
      const it = q.items[q.i], v = it.kind === 'mc' ? $('input[name=ptmc]:checked')?.value : $('#ptnum').value.trim();
      if (v === undefined || v === '') return ($('#ptmsg').innerHTML = `<p class="fb no small">${L(['Choose or type an answer first.', "Choisis ou écris d'abord une réponse.", 'Chwazi oswa ekri yon repons anvan.', 'Elige o escribe una respuesta primero.'])}</p>`);
      answer(v);
    };
  };
  // redraw only the detail + table (keeps the search box focused while typing)
  const redrawTable = () => { const d = $('.pt-d'), w = $('.pt-wrap'); if (d) d.outerHTML = detail(byN[sel]); if (w) w.querySelector('.pt-grid').innerHTML = $('.pt-grid', new DOMParser().parseFromString(table(), 'text/html').body).innerHTML; $$('.pt-c').forEach((b) => b.onclick = () => tap(Number(b.dataset.n))); };
  const tap = async (n) => {
    if (mode === 'check' && q && q.i < q.items.length) { if (q.items[q.i].kind === 'tap') return answer(n); sel = n; return redrawTable(); }
    sel = n;
    if (ctx.canSave && !P.seen.includes(n)) { P.seen.push(n); }
    if (mode === 'learn') {
      const s = D.tour[tourI];
      if (n === s.find.n) { if (!P.tour.includes(s.id)) P.tour.push(s.id); await keep(); draw(); $('#ptfb').innerHTML = `<p class="fb ok">✅ ${L(['Yes! That is', 'Oui ! C\'est', 'Wi! Se', '¡Sí! Es'])} ${esc(pick(byN[n].name))}.</p>`; $('.pt-tour')?.scrollIntoView({ block: 'start' }); return; }
      draw(); $('#ptfb').innerHTML = `<p class="fb no">❌ ${esc(pick(byN[n].name))} — ${L(['not this one. Read the step again and use the group and period numbers.', 'pas celui-ci. Relis l\'étape et utilise les numéros de groupe et de période.', 'se pa li. Li etap la ankò epi sèvi ak nimewo gwoup ak peryòd yo.', 'no es este. Vuelve a leer el paso y usa los números de grupo y período.'])}</p>`;
      return;
    }
    redrawTable(); if (ctx.canSave && P.seen.length % 5 === 0) keep();
    $('.pt-d')?.scrollIntoView({ block: 'nearest' });
  };
  draw();
}
