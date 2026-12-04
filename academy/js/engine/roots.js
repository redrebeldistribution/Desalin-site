// Root finder: for each confirmed math Gap, test the earlier skills it depends on (3 short questions each),
// step down whenever one is weak, and stop when a branch is solid. A root is a weak skill whose own
// prerequisites are solid (or that has none) — the place where the repair has to start.
// Honest-records rules: an unanswered node is "untested" (asked next), a partly answered one is "incomplete"
// (never guessed, the branch stops there and is flagged).
import { answerHash } from '../crypto.js';
import { canonNum, isBlank } from './scoring.js';

const SOLID_AT = 2;   // 2 or 3 of 3 right → solid

export async function nodeResult(tests, nodeId, responses) {
  const items = tests.roots?.[nodeId] || [];
  const out = { id: nodeId, right: 0, answered: 0, total: items.length, mistakes: [], status: 'untested' };
  for (const it of items) {
    const v = responses[it.id];
    if (isBlank(v)) continue;
    out.answered++;
    const canon = it.type === 'num' ? canonNum(v) : String(v);
    const h = canon === null ? null : await answerHash(tests.salt, it.id, canon);
    if (h && it.h.includes(h)) { out.right++; continue; }
    const m = h && (it.mis || []).find(([mh]) => mh === h);
    out.mistakes.push({ item: it.id, label: m ? m[1] : null });
  }
  if (out.answered === 0) out.status = 'untested';
  else if (out.answered < out.total) out.status = 'incomplete';
  else out.status = out.right >= SOLID_AT ? 'solid' : 'weak';
  return out;
}

// gapSkills: 7th-grade skill ids with a confirmed Gap. Returns what is known so far and what to ask next.
export async function findRoots(tests, gapSkills, responses) {
  const map = tests.rootmap; if (!map || !tests.roots) return null;
  const nodes = {}, next = [], seen = new Set();
  const queue = [...new Set(gapSkills.flatMap((s) => map.skills[s] || []))];
  while (queue.length) {
    const id = queue.shift(); if (seen.has(id)) continue; seen.add(id);
    const r = nodes[id] = await nodeResult(tests, id, responses);
    if (r.status === 'untested') next.push(id);
    else if (r.status === 'weak') for (const n of map.nodes[id].needs) queue.push(n);
  }
  const grade = (id) => map.nodes[id].grade;
  // a weak node is a root once every one of its needs has been tested and is solid
  const isRoot = (id) => nodes[id]?.status === 'weak' && map.nodes[id].needs.every((n) => nodes[n]?.status === 'solid');
  const roots = Object.keys(nodes).filter(isRoot).sort((a, b) => grade(a) - grade(b));
  const perSkill = {};
  for (const s of gapSkills) {
    const below = [], stack = [...(map.skills[s] || [])], vis = new Set();
    while (stack.length) { const id = stack.pop(); if (vis.has(id)) continue; vis.add(id); if (nodes[id]?.status === 'weak') { below.push(id); stack.push(...map.nodes[id].needs); } }
    const pending = [...vis].some((id) => nodes[id]?.status === 'untested');
    const sRoots = below.filter(isRoot).sort((a, b) => grade(a) - grade(b));
    perSkill[s] = {
      weak: below.sort((a, b) => grade(a) - grade(b)),          // everything under this skill that needs repair, lowest grade first
      roots: sRoots,
      pending,
      incomplete: [...vis].filter((id) => nodes[id]?.status === 'incomplete'),
      startsAt: pending ? 'unknown' : below.length ? `grade ${Math.min(...below.map(grade))}` : 'grade 7',
    };
  }
  return { nodes, next, roots, perSkill, done: next.length === 0 };
}
