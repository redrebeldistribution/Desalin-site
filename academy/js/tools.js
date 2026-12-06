// Built-in tools so the student never has to leave the Academy: a grapher, a small sheet with formulas, a circuit tester.
// No eval (the page's security policy forbids it): expressions go through the small parser below.
import { esc, L } from './ui.js';

// ---------- safe expression parser: numbers, x, + - * / ^, ( ), sqrt abs, pi, implicit × (2x, 3(x+1), x(x-1)) ----------
export function parseExpr(src, vars = ['x']) {
  const toks = [], s = String(src).replace(/\s+/g, '').replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/,/g, '.');
  for (let i = 0; i < s.length;) {
    const c = s[i];
    if (/[0-9.]/.test(c)) { let j = i; while (j < s.length && /[0-9.]/.test(s[j])) j++; toks.push({ t: 'n', v: parseFloat(s.slice(i, j)) }); i = j; continue; }
    if (/[a-zA-Z]/.test(c)) { let j = i; while (j < s.length && /[a-zA-Z0-9]/.test(s[j])) j++; const w = s.slice(i, j).toLowerCase(); i = j;
      if (w === 'pi') toks.push({ t: 'n', v: Math.PI }); else if (['sqrt', 'abs'].includes(w)) toks.push({ t: 'f', v: w });
      else if (vars.includes(w)) toks.push({ t: 'v', v: w });
      else if ([...w].every((ch) => vars.includes(ch))) [...w].forEach((ch) => toks.push({ t: 'v', v: ch }));   // "xx" → x·x
      else throw new Error(L(['Unknown word: ', 'Mot inconnu : ', 'Mo nou pa konnen: ']) + w);
      continue; }
    if ('+-*/^()'.includes(c)) { toks.push({ t: 'o', v: c }); i++; continue; }
    throw new Error(L(['Cannot read: ', 'Illisible : ', 'Nou pa ka li: ']) + c);
  }
  // insert implicit multiplication
  const T = [];
  for (const k of toks) { const p = T[T.length - 1]; if (p && (p.t === 'n' || p.t === 'v' || (p.t === 'o' && p.v === ')')) && (k.t === 'n' || k.t === 'v' || k.t === 'f' || (k.t === 'o' && k.v === '('))) T.push({ t: 'o', v: '*' }); T.push(k); }
  let p = 0;
  const peek = () => T[p], eat = (v) => { if (T[p]?.v === v) { p++; return true; } return false; };
  const expr = () => { let a = term(); for (;;) { if (eat('+')) { const b = term(), l = a; a = (e) => l(e) + b(e); } else if (eat('-')) { const b = term(), l = a; a = (e) => l(e) - b(e); } else return a; } };
  const term = () => { let a = power(); for (;;) { if (eat('*')) { const b = power(), l = a; a = (e) => l(e) * b(e); } else if (eat('/')) { const b = power(), l = a; a = (e) => l(e) / b(e); } else return a; } };
  const power = () => { const a = unary(); if (eat('^')) { const b = power(); return (e) => a(e) ** b(e); } return a; };
  const unary = () => { if (eat('-')) { const a = unary(); return (e) => -a(e); } if (eat('+')) return unary(); return atom(); };
  const atom = () => {
    const k = peek(); if (!k) throw new Error(L(['The formula ends too early', 'La formule s\'arrête trop tôt', 'Fòmil la fini twò bonè']));
    if (k.t === 'n') { p++; return () => k.v; }
    if (k.t === 'v') { p++; return (e) => e[k.v]; }
    if (k.t === 'f') { p++; if (!eat('(')) throw new Error('( ?'); const a = expr(); if (!eat(')')) throw new Error(') ?'); return k.v === 'sqrt' ? (e) => Math.sqrt(a(e)) : (e) => Math.abs(a(e)); }
    if (eat('(')) { const a = expr(); if (!eat(')')) throw new Error(L(['A ) is missing', 'Il manque une )', 'Gen yon ) ki manke'])); return a; }
    throw new Error(L(['Unexpected ', 'Inattendu : ', 'Nou pa t tann ']) + k.v);
  };
  const f = expr(); if (p < T.length) throw new Error(L(['Unexpected ', 'Inattendu : ', 'Nou pa t tann ']) + T[p].v);
  return f;
}
const fmt = (v) => (Number.isFinite(v) ? String(Math.round(v * 1000) / 1000) : '—');

// ---------- grapher ----------
export function graphTool(el, insert) {
  el.innerHTML = `<div class="ex"><p class="small"><b>📈 ${L(['Grapher', 'Grapheur', 'Grafè'])}</b></p>
    <p>y = <input id="gx-f" value="2x + 1" style="max-width:200px" autocomplete="off"> <span class="small">x ${L(['from', 'de', 'soti']) } <input id="gx-a" type="number" value="-5" style="max-width:70px"> ${L(['to', 'à', 'rive']) } <input id="gx-b" type="number" value="5" style="max-width:70px"></span> <button class="btn sm" id="gx-go">${L(['Draw', 'Tracer', 'Trase'])}</button></p>
    <canvas id="gx-c" width="640" height="420" style="width:100%;max-width:640px;border:1px solid #ccc;border-radius:8px;touch-action:none;background:#fff"></canvas>
    <p class="small">${L(['Tap the graph to read a point. Points you tap:', 'Touche le graphique pour lire un point. Points touchés :', 'Touche graf la pou li yon pwen. Pwen ou touche yo:'])} <span id="gx-pts">—</span></p>
    <div id="gx-t" class="small"></div><p id="gx-e" class="small" style="color:#c8102e"></p>
    <button class="btn sm ghost" id="gx-tab">${L(['Table of values', 'Tableau de valeurs', 'Tablo valè'])}</button> <button class="btn sm" id="gx-in">↓ ${L(['Put in my answer', 'Mettre dans ma réponse', 'Mete l nan repons mwen'])}</button></div>`;
  const cv = el.querySelector('#gx-c'), g = cv.getContext('2d'), pts = [];
  let f = null, a = -5, b = 5, ymin = -5, ymax = 5;
  const X = (x) => ((x - a) / (b - a)) * cv.width, Y = (y) => cv.height - ((y - ymin) / (ymax - ymin)) * cv.height;
  const draw = () => {
    el.querySelector('#gx-e').textContent = '';
    try { f = parseExpr(el.querySelector('#gx-f').value); } catch (e) { el.querySelector('#gx-e').textContent = e.message; return; }
    a = +el.querySelector('#gx-a').value; b = +el.querySelector('#gx-b').value; if (!(b > a)) { el.querySelector('#gx-e').textContent = L(['"to" must be bigger than "from"', '« à » doit être plus grand que « de »', '"rive" dwe pi gwo pase "soti"']); return; }
    const ys = []; for (let k = 0; k <= 400; k++) { const x = a + ((b - a) * k) / 400, y = f({ x }); if (Number.isFinite(y)) ys.push(y); }
    ymin = Math.min(0, ...ys); ymax = Math.max(0, ...ys); if (ymax - ymin < 1e-9) { ymin -= 1; ymax += 1; } const pad = (ymax - ymin) * 0.08; ymin -= pad; ymax += pad;
    g.clearRect(0, 0, cv.width, cv.height); g.font = '16px sans-serif'; g.lineWidth = 1;
    const step = (lo, hi) => { const r = (hi - lo) / 8, m = 10 ** Math.floor(Math.log10(r)); return [1, 2, 5, 10].map((q) => q * m).find((q) => q >= r); };
    const sx = step(a, b), sy = step(ymin, ymax);
    g.strokeStyle = '#eee'; g.fillStyle = '#777';
    for (let x = Math.ceil(a / sx) * sx; x <= b; x += sx) { g.beginPath(); g.moveTo(X(x), 0); g.lineTo(X(x), cv.height); g.stroke(); g.fillText(fmt(x), X(x) + 2, Math.min(cv.height - 4, Math.max(14, Y(0) + 16))); }
    for (let y = Math.ceil(ymin / sy) * sy; y <= ymax; y += sy) { g.beginPath(); g.moveTo(0, Y(y)); g.lineTo(cv.width, Y(y)); g.stroke(); g.fillText(fmt(y), Math.min(cv.width - 40, Math.max(2, X(0) + 4)), Y(y) - 2); }
    g.strokeStyle = '#333'; g.beginPath(); g.moveTo(X(0), 0); g.lineTo(X(0), cv.height); g.moveTo(0, Y(0)); g.lineTo(cv.width, Y(0)); g.stroke();
    g.strokeStyle = '#1565c0'; g.lineWidth = 3; g.beginPath(); let pen = false;
    for (let k = 0; k <= 800; k++) { const x = a + ((b - a) * k) / 800, y = f({ x }); if (!Number.isFinite(y) || Math.abs(y) > 1e6) { pen = false; continue; } if (pen) g.lineTo(X(x), Y(y)); else { g.moveTo(X(x), Y(y)); pen = true; } }
    g.stroke(); g.fillStyle = '#c8102e'; for (const [x, y] of pts) { g.beginPath(); g.arc(X(x), Y(y), 6, 0, 7); g.fill(); }
  };
  cv.onclick = (e) => {
    if (!f) return; const r = cv.getBoundingClientRect(), xr = a + ((e.clientX - r.left) / r.width) * (b - a);
    const x = Math.round(xr * 2) / 2, y = f({ x }); if (!Number.isFinite(y)) return;
    pts.push([x, Math.round(y * 1000) / 1000]); el.querySelector('#gx-pts').textContent = pts.map(([p, q]) => `(${fmt(p)}, ${fmt(q)})`).join('  '); draw();
  };
  el.querySelector('#gx-go').onclick = () => { pts.length = 0; el.querySelector('#gx-pts').textContent = '—'; draw(); };
  el.querySelector('#gx-tab').onclick = () => { if (!f) return; const rows = []; const st = Math.max(1, Math.ceil((b - a) / 12)); for (let x = Math.ceil(a); x <= b && rows.length < 13; x += st) rows.push([x, f({ x })]);
    el.querySelector('#gx-t').innerHTML = `<table><tr><th>x</th>${rows.map(([x]) => `<td>${fmt(x)}</td>`).join('')}</tr><tr><th>y</th>${rows.map(([, y]) => `<td>${fmt(y)}</td>`).join('')}</tr></table>`; };
  el.querySelector('#gx-in').onclick = () => insert(`y = ${el.querySelector('#gx-f').value} (x from ${a} to ${b})${pts.length ? '\nPoints: ' + pts.map(([p, q]) => `(${fmt(p)}, ${fmt(q)})`).join(', ') : ''}`);
  draw();
}

// ---------- sheet: columns A–C, rows 1–10, formulas with + - * / ( ), cell names and SUM(B2:B6) ----------
export function sheetTool(el, insert) {
  const cols = ['A', 'B', 'C'], rows = 10, raw = {};
  el.innerHTML = `<div class="ex"><p class="small"><b>📊 ${L(['Sheet', 'Tableur', 'Fèy kalkil'])}</b> · ${L(['Type words or numbers. A formula starts with =, e.g. =SUM(B2:B6) or =50-B7', 'Tape des mots ou des nombres. Une formule commence par =, ex. =SUM(B2:B6) ou =50-B7', 'Tape mo oswa chif. Yon fòmil kòmanse ak =, egz. =SUM(B2:B6) oswa =50-B7'])}</p>
    <div style="overflow-x:auto"><table class="sheet"><tr><th></th>${cols.map((c) => `<th>${c}</th>`).join('')}</tr>${Array.from({ length: rows }, (_, r) => `<tr><th>${r + 1}</th>${cols.map((c) => `<td><input data-cell="${c}${r + 1}" style="width:110px;padding:4px" autocomplete="off"></td>`).join('')}</tr>`).join('')}</table></div>
    <p id="sh-e" class="small" style="color:#c8102e"></p><div id="sh-ch"></div>
    <button class="btn sm ghost" id="sh-chart">📊 ${L(['Bar chart of column B', 'Diagramme en barres de la colonne B', 'Graf ak ba pou kolòn B'])}</button> <button class="btn sm" id="sh-in">↓ ${L(['Put in my answer', 'Mettre dans ma réponse', 'Mete l nan repons mwen'])}</button></div>`;
  const val = (ref, seen = new Set()) => {
    const r = raw[ref]; if (r == null || r === '') return 0;
    if (!String(r).startsWith('=')) { const n = parseFloat(String(r).replace(/[$,\s]/g, '')); return Number.isFinite(n) ? n : NaN; }
    if (seen.has(ref)) throw new Error(L(['A formula uses itself: ', 'Une formule s\'utilise elle-même : ', 'Yon fòmil sèvi ak tèt li: ']) + ref);
    seen.add(ref);
    let src = String(r).slice(1).toUpperCase().replace(/SUM\(\s*([A-C])(\d+)\s*:\s*([A-C])(\d+)\s*\)/g, (_, c1, r1, c2, r2) => {
      const out = []; for (let c = cols.indexOf(c1); c <= cols.indexOf(c2); c++) for (let q = +r1; q <= +r2; q++) out.push(`(${val(cols[c] + q, new Set(seen))})`); return out.length ? `(${out.join('+')})` : '0'; });
    src = src.replace(/\b([A-C])(\d{1,2})\b/g, (_, c, q) => `(${val(c + q, new Set(seen))})`);
    if (/[A-Z]/.test(src)) throw new Error(L(['Only SUM, cell names (A1…C10) and + − × ÷ work here', 'Seuls SUM, les noms de cellules (A1…C10) et + − × ÷ marchent ici', 'Se sèlman SUM, non selil (A1…C10) ak + − × ÷ ki mache isit']));
    return parseExpr(src, [])({});
  };
  const show = () => {
    el.querySelector('#sh-e').textContent = '';
    el.querySelectorAll('[data-cell]').forEach((i) => { if (document.activeElement === i) return; const ref = i.dataset.cell, r = raw[ref] || '';
      if (String(r).startsWith('=')) { try { i.value = fmt(val(ref)); i.title = r; i.style.background = '#eef5ff'; } catch (e) { i.value = '⚠'; i.title = r; el.querySelector('#sh-e').textContent = `${ref}: ${e.message}`; } } else { i.value = r; i.title = ''; i.style.background = ''; } });
  };
  el.querySelectorAll('[data-cell]').forEach((i) => {
    i.onfocus = () => { i.value = raw[i.dataset.cell] || ''; };
    i.onblur = () => { raw[i.dataset.cell] = i.value.trim(); show(); };
    i.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); const m = i.dataset.cell.match(/([A-C])(\d+)/); el.querySelector(`[data-cell="${m[1]}${Math.min(rows, +m[2] + 1)}"]`)?.focus(); } };
  });
  el.querySelector('#sh-chart').onclick = () => {
    const bars = []; for (let r = 1; r <= rows; r++) { const lbl = raw['A' + r], v = (() => { try { return val('B' + r); } catch { return NaN; } })(); if (lbl && !String(lbl).startsWith('=') && Number.isFinite(v) && raw['B' + r] && !String(raw['B' + r]).startsWith('=')) bars.push([lbl, v]); }
    if (!bars.length) { el.querySelector('#sh-ch').innerHTML = `<p class="small">${L(['Put labels in A and numbers in B first.', 'Mets d\'abord des étiquettes en A et des nombres en B.', 'Mete non nan A ak chif nan B anvan.'])}</p>`; return; }
    const mx = Math.max(...bars.map((x) => x[1]), 1);
    el.querySelector('#sh-ch').innerHTML = `<svg viewBox="0 0 420 ${bars.length * 30 + 10}" style="width:100%;max-width:520px">${bars.map(([l, v], k) => `<text x="0" y="${k * 30 + 22}" font-size="13">${esc(String(l).slice(0, 14))}</text><rect x="110" y="${k * 30 + 8}" width="${Math.max(1, (v / mx) * 260)}" height="20" fill="#1565c0"></rect><text x="${116 + (v / mx) * 260}" y="${k * 30 + 22}" font-size="13">${fmt(v)}</text>`).join('')}</svg>`;
  };
  el.querySelector('#sh-in').onclick = () => {
    const lines = []; for (let r = 1; r <= rows; r++) { const cells = cols.map((c) => { const x = raw[c + r]; if (!x) return null; if (String(x).startsWith('=')) { let v; try { v = fmt(val(c + r)); } catch { v = '⚠'; } return `${c}${r}: ${x} → ${v}`; } return `${c}${r}: ${x}`; }).filter(Boolean); if (cells.length) lines.push(cells.join(' | ')); }
    insert(lines.join('\n'));
  };
}

// ---------- circuit tester: one battery, two bulbs, series or parallel, take a bulb out or open a switch ----------
export function circuitTool(el, insert) {
  let mode = 'series', out1 = false, open1 = false, open2 = false;
  const render = () => {
    const ok = (k) => mode === 'series' ? !out1 && !open1 : k === 1 ? !out1 && !open1 : !open2;
    const lit1 = mode === 'series' ? ok(1) : !out1 && !open1, lit2 = mode === 'series' ? ok(1) : !open2;
    const bulb = (x, y, on, gone, n) => gone ? `<text x="${x - 22}" y="${y + 5}" font-size="12">(${L(['removed', 'retirée', 'retire'])})</text>` : `<circle cx="${x}" cy="${y}" r="16" fill="${on ? '#ffd54f' : '#ddd'}" stroke="#333" stroke-width="2"/><path d="M${x - 9} ${y - 9} L${x + 9} ${y + 9} M${x + 9} ${y - 9} L${x - 9} ${y + 9}" stroke="#333" stroke-width="2"/><text x="${x - 4}" y="${y + 36}" font-size="12">${n}</text>`;
    const sw = (x, y, open, n) => `<circle cx="${x - 14}" cy="${y}" r="3" fill="#333"/><circle cx="${x + 14}" cy="${y}" r="3" fill="#333"/><line x1="${x - 14}" y1="${y}" x2="${x + 12}" y2="${open ? y - 14 : y}" stroke="#333" stroke-width="3"/><text x="${x - 10}" y="${y + 22}" font-size="12">S${n}</text>`;
    const svg = mode === 'series'
      ? `<rect x="40" y="40" width="340" height="140" fill="none" stroke="#333" stroke-width="3"/><rect x="30" y="95" width="20" height="30" fill="#fff"/><line x1="30" y1="100" x2="50" y2="100" stroke="#333" stroke-width="4"/><line x1="35" y1="118" x2="45" y2="118" stroke="#333" stroke-width="3"/><text x="0" y="90" font-size="12">${L(['battery', 'pile', 'pil'])}</text>
         <rect x="120" y="30" width="40" height="20" fill="#fff"/>${sw(140, 40, open1, 1)}<rect x="200" y="22" width="40" height="36" fill="#fff"/>${bulb(220, 40, lit1, out1, 1)}<rect x="280" y="22" width="40" height="36" fill="#fff"/>${bulb(300, 40, lit2, false, 2)}`
      : `<rect x="40" y="40" width="340" height="140" fill="none" stroke="#333" stroke-width="3"/><line x1="200" y1="40" x2="200" y2="180" stroke="#333" stroke-width="3"/><rect x="30" y="95" width="20" height="30" fill="#fff"/><line x1="30" y1="100" x2="50" y2="100" stroke="#333" stroke-width="4"/><line x1="35" y1="118" x2="45" y2="118" stroke="#333" stroke-width="3"/><text x="0" y="90" font-size="12">${L(['battery', 'pile', 'pil'])}</text>
         <rect x="188" y="60" width="24" height="40" fill="#fff"/>${sw(200, 80, open1, 1).replace(/cx="(\d+)" cy="80"/g, 'cx="$1" cy="80"')}<rect x="182" y="112" width="36" height="40" fill="#fff"/>${bulb(200, 132, lit1, out1, 1)}
         <rect x="368" y="60" width="24" height="40" fill="#fff"/>${sw(380, 80, open2, 2)}<rect x="362" y="112" width="36" height="40" fill="#fff"/>${bulb(380, 132, lit2, false, 2)}`;
    el.innerHTML = `<div class="ex"><p class="small"><b>💡 ${L(['Circuit tester', 'Testeur de circuits', 'Tèstè sikui'])}</b></p>
      <p><button class="btn sm ${mode === 'series' ? '' : 'ghost'}" data-m="series">${L(['Series', 'Série', 'Seri'])}</button> <button class="btn sm ${mode === 'parallel' ? '' : 'ghost'}" data-m="parallel">${L(['Parallel', 'Dérivation', 'Paralèl'])}</button></p>
      <svg viewBox="0 0 420 210" style="width:100%;max-width:520px;background:#fff;border:1px solid #ccc;border-radius:8px">${svg}</svg>
      <p><button class="btn sm ghost" id="ct-b1">${out1 ? L(['Put bulb 1 back', 'Remettre la lampe 1', 'Remete anpoul 1']) : L(['Take out bulb 1', 'Retirer la lampe 1', 'Retire anpoul 1'])}</button> <button class="btn sm ghost" id="ct-s1">${open1 ? L(['Close switch S1', 'Fermer S1', 'Fèmen S1']) : L(['Open switch S1', 'Ouvrir S1', 'Louvri S1'])}</button>${mode === 'parallel' ? ` <button class="btn sm ghost" id="ct-s2">${open2 ? L(['Close switch S2', 'Fermer S2', 'Fèmen S2']) : L(['Open switch S2', 'Ouvrir S2', 'Louvri S2'])}</button>` : ''}</p>
      <p class="small" id="ct-r">${L(['Bulb 1', 'Lampe 1', 'Anpoul 1'])}: ${out1 ? '—' : lit1 ? '💡 ON' : '⚫ OFF'} · ${L(['Bulb 2', 'Lampe 2', 'Anpoul 2'])}: ${lit2 ? '💡 ON' : '⚫ OFF'}</p>
      <button class="btn sm" id="ct-in">↓ ${L(['Put in my answer', 'Mettre dans ma réponse', 'Mete l nan repons mwen'])}</button></div>`;
    el.querySelectorAll('[data-m]').forEach((b) => b.onclick = () => { mode = b.dataset.m; out1 = open1 = open2 = false; render(); });
    el.querySelector('#ct-b1').onclick = () => { out1 = !out1; render(); };
    el.querySelector('#ct-s1').onclick = () => { open1 = !open1; render(); };
    if (el.querySelector('#ct-s2')) el.querySelector('#ct-s2').onclick = () => { open2 = !open2; render(); };
    el.querySelector('#ct-in').onclick = () => insert(`${mode === 'series' ? 'Series' : 'Parallel'} circuit, bulb 1 ${out1 ? 'taken out' : 'in'}, switch S1 ${open1 ? 'open' : 'closed'}${mode === 'parallel' ? `, switch S2 ${open2 ? 'open' : 'closed'}` : ''}: bulb 1 ${out1 ? 'removed' : lit1 ? 'ON' : 'OFF'}, bulb 2 ${lit2 ? 'ON' : 'OFF'}.`);
  };
  render();
}
