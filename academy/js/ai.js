// Pluggable AI provider for lesson generation. Default: "curated" (no AI — lessons come from versioned JSON).
// Optional free providers a parent can switch on: a local Ollama model (free, private, runs on the family computer)
// or any OpenAI-compatible endpoint with a free tier (key stays on the parent's device). Check a provider is still
// free before using it. Only interests and skill IDs are sent — never names, ages, answers or profile details.
export const PROVIDERS = {
  curated: { label: 'Curated lessons only (no AI)', needsKey: false },
  ollama: { label: 'Ollama on this computer (free, offline)', url: 'http://localhost:11434/v1/chat/completions', model: 'llama3.1:8b', needsKey: false },
  openai_compatible: { label: 'OpenAI-compatible endpoint with a free tier (parent supplies URL + key)', needsKey: true },
};

export function lessonPrompt({ skill, skillName, subject, hook, level, format }) {
  return `You write one lesson for a 13–14 year old. Skill ${skill}: ${skillName}. Subject: ${subject}. Level: ${level}. Format: ${format}.
Use this interest hook in the introduction and in at least one example: "${hook}".
Return ONLY JSON: {"skill":"${skill}","title":"...","hook":"...","explain":"<=250 words, plain text","example":"a fully worked example","practice":[{"q":"...","o":["...","...","...","..."],"a":0,"why":"..."} x5],"stretch":"one harder problem"}.
World perspective, accurate facts, no links, no personal questions.`;
}

export async function generateLesson(cfg, req, fetchFn = globalThis.fetch) {
  if (!cfg || cfg.provider === 'curated') return null;
  const p = PROVIDERS[cfg.provider]; if (!p) throw new Error('unknown provider');
  const url = cfg.url || p.url, model = cfg.model || p.model;
  const r = await fetchFn(url, { method: 'POST', headers: { 'Content-Type': 'application/json', ...(cfg.key ? { Authorization: 'Bearer ' + cfg.key } : {}) },
    body: JSON.stringify({ model, temperature: 0.4, messages: [{ role: 'user', content: lessonPrompt(req) }] }) });
  if (!r.ok) throw new Error('AI provider error ' + r.status);
  const j = await r.json(); const text = j.choices?.[0]?.message?.content || '';
  const m = text.match(/\{[\s\S]*\}/); if (!m) throw new Error('AI returned no JSON');
  return JSON.parse(m[0]);
}

// Gate: an AI lesson is shown only if it passes every check against the skill map.
export function validateLesson(lesson, req, skillmap) {
  const errs = [];
  const all = Object.values(skillmap.grade8).flat().concat(Object.values(skillmap.grade7).flat());
  const s = all.find((x) => x.id === lesson?.skill);
  if (!s) errs.push('skill not in the skill map');
  if (lesson?.skill !== req.skill) errs.push('lesson is for a different skill than requested');
  for (const k of ['title', 'hook', 'explain', 'example', 'stretch']) if (typeof lesson?.[k] !== 'string' || !lesson[k].trim()) errs.push('missing ' + k);
  if ((lesson?.explain || '').split(/\s+/).length > 320) errs.push('explanation too long');
  if (!Array.isArray(lesson?.practice) || lesson.practice.length < 4) errs.push('needs at least 4 practice questions');
  for (const [i, q] of (lesson?.practice || []).entries()) {
    if (!q.q || !Array.isArray(q.o) || q.o.length < 3 || !(q.a >= 0 && q.a < q.o.length) || new Set(q.o).size !== q.o.length) errs.push(`practice ${i + 1} malformed`);
  }
  const blob = JSON.stringify(lesson || {});
  if (/https?:\/\//i.test(blob)) errs.push('contains links (not allowed in generated lessons)');
  if (/<script|onerror=|javascript:/i.test(blob)) errs.push('contains code/markup');
  if (/\b(your (address|phone|school name|last name)|send (me|us) (a )?(photo|picture))\b/i.test(blob)) errs.push('asks for personal information');
  if (req.hook && !blob.toLowerCase().includes(req.hook.split(/\s+/).find((w) => w.length > 4)?.toLowerCase() || '')) errs.push('does not use the student\'s interest hook');
  return { ok: errs.length === 0, errors: errs };
}
