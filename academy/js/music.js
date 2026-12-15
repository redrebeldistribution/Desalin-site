// Music played inside the Academy (no recordings, no outside sites): a practice item may carry "play", a short line of
// notes that the student hears with ▶ — for ear training (higher/lower, intervals, major/minor, rhythms).
// Notation: tokens separated by spaces. A note is a letter A–G, an optional # or b, an octave 2–6 (C4 = middle C),
// then an optional /beats (default 1); "R/2" is a rest; notes joined by + sound together (a chord: "C4+E4+G4/2").
// An optional first token "bpm=90" sets the speed. Example: "bpm=80 C4 E4 G4/2 R/1 C4+E4+G4/2".
const NOTE = /^([A-G])(#|b)?([2-6])$/;
const SEMI = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
export function freq(n) {
  const m = NOTE.exec(n); if (!m) return null;
  const midi = 12 * (Number(m[3]) + 1) + SEMI[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0);
  return 440 * 2 ** ((midi - 69) / 12);
}
/** [{ freqs: [Hz…] (empty = rest), beats }] and bpm, or null when the line is not valid. */
export function parsePlay(line) {
  let bpm = 90; const out = [];
  for (const tok of String(line).trim().split(/\s+/)) {
    if (/^bpm=\d{2,3}$/.test(tok)) { bpm = Number(tok.slice(4)); continue; }
    const [body, b = '1'] = tok.split('/'); const beats = Number(b);
    if (!(beats > 0 && beats <= 8)) return null;
    if (body === 'R') { out.push({ freqs: [], beats }); continue; }
    const fs = body.split('+').map(freq); if (!fs.length || fs.some((f) => !f)) return null;
    out.push({ freqs: fs, beats });
  }
  return out.length && bpm >= 40 && bpm <= 200 ? { bpm, events: out } : null;
}
let ctx = null;
export function play(line) {
  const P = parsePlay(line); if (!P) return false;
  const AC = globalThis.AudioContext || globalThis.webkitAudioContext; if (!AC) return false;
  ctx ||= new AC(); if (ctx.state === 'suspended') ctx.resume();
  const beat = 60 / P.bpm; let t = ctx.currentTime + 0.05;
  for (const e of P.events) {
    const dur = e.beats * beat;
    for (const f of e.freqs) {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'triangle'; o.frequency.value = f;
      const peak = 0.25 / e.freqs.length;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + 0.02); g.gain.setValueAtTime(peak, t + dur * 0.8); g.gain.linearRampToValueAtTime(0, t + dur * 0.97);
      o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + dur);
    }
    t += dur;
  }
  return true;
}
