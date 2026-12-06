// Pluggable AI provider for lesson generation. Default: "curated" (no AI — lessons come from versioned JSON).
// Optional free providers a parent can switch on: a local Ollama model (free, private, runs on the family computer)
// or any OpenAI-compatible endpoint with a free tier (key stays on the parent's device). Check a provider is still
// free before using it. Only interests and skill IDs are sent — never names, ages, answers or profile details.
export const PROVIDERS = {
  curated: { label: 'Curated lessons only (no AI)', needsKey: false },
  ollama: { label: 'Ollama on this computer (free, offline)', url: 'http://localhost:11434/v1/chat/completions', model: 'llama3.1:8b', needsKey: false },
  openai_compatible: { label: 'OpenAI-compatible endpoint with a free tier (parent supplies URL + key)', needsKey: true },
  claude: { label: 'Claude (Anthropic API — parent pastes their own API key; paid per use)', url: 'https://api.anthropic.com/v1/messages', model: 'claude-sonnet-5-5', needsKey: true },
};

// Claude's Messages API, called straight from the browser with the parent's own key.
export async function callClaude(cfg, system, user, { maxTokens = 2000, timeoutMs = AI_TIMEOUT_MS, fetchFn = globalThis.fetch } = {}) {
  if (!cfg?.key) throw new Error('Add your Anthropic API key in Settings & AI first.');
  const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const r = await fetchFn(String(cfg.url || '').startsWith('https://api.anthropic.com/') ? cfg.url : PROVIDERS.claude.url, { method: 'POST', signal: ctrl.signal,
      headers: { 'content-type': 'application/json', 'x-api-key': cfg.key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
      body: JSON.stringify({ model: cfg.model || PROVIDERS.claude.model, max_tokens: maxTokens, system, messages: [{ role: 'user', content: user }] }) });
    if (!r.ok) { let m = ''; try { m = (await r.json()).error?.message || ''; } catch { /* no body */ } throw new Error(`Claude API error ${r.status}${m ? ': ' + m : ''}`); }
    const j = await r.json();
    return (j.content || []).filter((c) => c.type === 'text').map((c) => c.text).join('');
  } catch (e) {
    if (e.name === 'AbortError') throw new Error(`Claude took longer than ${Math.round(timeoutMs / 60000)} minutes and was stopped`);
    throw e;
  } finally { clearTimeout(timer); }
}
const firstJSON = (text) => { const m = String(text).match(/\{[\s\S]*\}/); if (!m) throw new Error('Claude returned no JSON'); return JSON.parse(m[0]); };

// Score written work: one call for everything in the export; the app checks every number before the parent applies it.
export const SCORING_SYSTEM = `You are a careful, fair teacher scoring a homeschooled student's written work against the rubric you are given.
Score only what is written. Whole numbers from 0 to each criterion's maximum; work items are scored 0-4 (4 = fully meets grade-level expectations).
Judge at the student's grade level. Do not reward length for its own sake. A blank, off-topic or copied-looking answer earns low scores; say so in the note.
For every item give a note of at most 30 words a parent can read: what earned the points and the single most useful next step.
Also write "feedback" for every item: a message straight to the student, the way a kind, honest human teacher talks to a child of the student's age (the "grade" field: grade N is about N + 5 years old; no grade = 13).
- Write in the language named in "studentLanguage". Use short sentences and everyday words a child of that age surely understands (for a young child, very short sentences and the simplest words); explain any subject word you must use.
- Talk to him as "you". 3 to 5 sentences: one specific thing he did well (quote or point to it), the one most important thing to fix with a tiny example of how, and one sentence of real encouragement.
- He answers on a PHONE (sometimes a Chromebook): never tell him to draw, sketch, print or use paper. Only suggest tools his "How to show your work" page teaches (typing math, bar models with blocks, the built-in grapher, the built-in sheet, the built-in circuit tester, cause → consequence lines); never send him to an outside website, and name that part of the page, e.g. "see Bar models with blocks on your How-to page". For a model or diagram, tell him to TYPE it, e.g. a bar model as blocks "Kemi: [u][u][u]  Luc: [u]" (or uuu / 🟦🟦🟦), a graph with the built-in grapher, a table or chart with the built-in sheet, a diagram as "cause → consequence" lines.
- Be honest: if the answer is weak, blank or looks copied, say so kindly and tell him exactly what to do next time. No empty praise. Never mention the score numbers, rubric names or other students.
Skip items marked "spoken": true. Return ONLY one JSON object, nothing before or after it.`;
// Items go in small batches so no reply is cut off (a long reply lost every student message before).
export const SCORE_BATCH = 6;
export async function scoreWithClaude(cfg, exported, onProgress = () => {}) {
  const jobs = [];
  const base = exported.baseline.filter((x) => !x.spoken), work = exported.work || [];
  for (let i = 0; i < base.length; i += SCORE_BATCH) jobs.push({ baseline: base.slice(i, i + SCORE_BATCH), work: [] });
  for (let i = 0; i < work.length; i += SCORE_BATCH) jobs.push({ baseline: [], work: work.slice(i, i + SCORE_BATCH) });
  const out = { format: 'desalin-scores/1', student: exported.student, baseline: {}, work: {}, notes: {}, feedback: {} };
  let n = 0;
  for (const j of jobs) {
    onProgress(++n, jobs.length);
    const ask = { ...exported, ...j };
    const text = await callClaude(cfg, SCORING_SYSTEM, `${exported.instructions}\nUse "student": "${exported.student}". Every item needs a "feedback" message.\n\n${JSON.stringify(ask)}`, { maxTokens: 8000 });
    const d = firstJSON(text);
    for (const k of ['baseline', 'work', 'notes']) Object.assign(out[k], d[k] || {});
    for (const [id, f] of Object.entries(d.feedback || {})) { const t = typeof f === 'string' ? f : f?.text || f?.message || ''; if (t) out.feedback[id] = t; }
  }
  return out;
}

export function lessonPrompt({ skill, skillName, subject, hook, level, format }) {
  return `You write one lesson for a 13–14 year old. Skill ${skill}: ${skillName}. Subject: ${subject}. Level: ${level}. Format: ${format}.
Use this interest hook in the introduction and in at least one example: "${hook}".
Return ONLY one JSON object and stop right after its closing brace:
{"skill":"${skill}","title":"...","hook":"...","explain":"at most 150 words, plain text","example":"one fully worked example","practice":[{"q":"...","o":["...","...","...","..."],"a":0,"why":"..."}],"stretch":"one harder problem"}
"practice" must have exactly 4 questions with 4 options each; "a" is the 0-based index of the one correct option. Work out every answer before writing it.
World perspective, accurate facts, no links, no personal questions.`;
}

// JSON mode forces valid JSON; max_tokens stops small local models from running on until their context is full
// (seen with llama3.2:3b on a CPU-only laptop: 5+ minutes and broken JSON without these). Gives up after timeoutMs.
export const AI_TIMEOUT_MS = 240000, AI_MAX_TOKENS = 1400;
// Ollama accepts a JSON schema, which locks the lesson's shape (tested: llama3.2:3b otherwise folded all 4 practice
// questions into one object with repeated keys). Other OpenAI-compatible providers get plain JSON mode.
export function lessonSchema(skill) {
  const str = { type: 'string' };
  return { type: 'object', required: ['skill', 'title', 'hook', 'explain', 'example', 'practice', 'stretch'], properties: {
    skill: { type: 'string', enum: [skill] }, title: str, hook: str, explain: str, example: str, stretch: str,
    practice: { type: 'array', minItems: 4, maxItems: 4, items: { type: 'object', required: ['q', 'o', 'a', 'why'], properties: {
      q: str, o: { type: 'array', minItems: 4, maxItems: 4, items: str }, a: { type: 'integer', minimum: 0, maximum: 3 }, why: str } } } } };
}
export async function generateLesson(cfg, req, fetchFn = globalThis.fetch, timeoutMs = AI_TIMEOUT_MS) {
  if (!cfg || cfg.provider === 'curated') return null;
  const p = PROVIDERS[cfg.provider]; if (!p) throw new Error('unknown provider');
  if (cfg.provider === 'claude') { try { return firstJSON(await callClaude(cfg, 'You write accurate lessons for a homeschool program.', lessonPrompt(req), { maxTokens: AI_MAX_TOKENS * 2, fetchFn, timeoutMs })); } catch (e) { if (e instanceof SyntaxError) throw new Error('AI lesson was cut off or malformed'); throw e; } }
  const url = cfg.url || p.url, model = cfg.model || p.model;
  const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const r = await fetchFn(url, { method: 'POST', signal: ctrl.signal, headers: { 'Content-Type': 'application/json', ...(cfg.key ? { Authorization: 'Bearer ' + cfg.key } : {}) },
      body: JSON.stringify({ model, temperature: 0.3, max_tokens: AI_MAX_TOKENS, response_format: cfg.provider === 'ollama' ? { type: 'json_schema', json_schema: { name: 'lesson', schema: lessonSchema(req.skill) } } : { type: 'json_object' }, messages: [{ role: 'user', content: lessonPrompt(req) }] }) });
    if (!r.ok) throw new Error('AI provider error ' + r.status);
    const j = await r.json(); const text = j.choices?.[0]?.message?.content || '';
    const m = text.match(/\{[\s\S]*\}/); if (!m) throw new Error('AI returned no lesson');
    try { return JSON.parse(m[0]); } catch { throw new Error('AI lesson was cut off or malformed'); }
  } catch (e) {
    if (e.name === 'AbortError') throw new Error(`AI took longer than ${Math.round(timeoutMs / 60000)} minutes and was stopped`);
    throw e;
  } finally { clearTimeout(timer); }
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
