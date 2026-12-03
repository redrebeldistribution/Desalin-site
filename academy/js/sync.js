// Multi-device sync through Supabase (free tier). Off unless academy/config.js sets SUPABASE_URL.
// Only ciphertext and key-locks travel; every call is one of the locked-down functions in supabase/schema.sql.
export class Remote {
  constructor(url, anonKey, fetchFn = globalThis.fetch.bind(globalThis)) { this.url = url.replace(/\/$/, ''); this.key = anonKey; this.fetch = fetchFn; }
  // New publishable keys (sb_publishable_…) are not JWTs: send them only as "apikey". Legacy anon JWTs also go in Authorization.
  headers() { return { apikey: this.key, 'Content-Type': 'application/json', ...(this.key.startsWith('sb_') ? {} : { Authorization: 'Bearer ' + this.key }) }; }
  async rpc(fn, args = {}) {
    const r = await this.fetch(`${this.url}/rest/v1/rpc/${fn}`, { method: 'POST',
      headers: this.headers(), body: JSON.stringify(args) });
    if (!r.ok) throw Object.assign(new Error(`sync ${fn}: ${r.status} ${await r.text()}`), { remote: r.status < 500 });
    return r.json();
  }
  async call(fn, args) {                     // functions answer {ok:false,error} instead of raising
    const j = await this.rpc(fn, args);
    if (j && j.ok === false) throw Object.assign(new Error(j.error), { remote: true, data: j });
    return j;
  }
}

// Merge two versions of a learning record edited on different devices (no data is dropped).
const byKey = (a = [], b = [], key) => { const m = new Map(); for (const x of [...a, ...b]) { const k = key(x); m.set(k, m.has(k) ? deepMerge(m.get(k), x) : x); } return [...m.values()]; };
const json = (x) => JSON.stringify(x);
function deepMerge(a, b) {
  if (a === undefined || a === null) return b;
  if (b === undefined || b === null) return a;
  if (Array.isArray(a) && Array.isArray(b)) return byKey(a, b, json);
  if (typeof a === 'object' && typeof b === 'object') { const o = { ...a }; for (const k of Object.keys(b)) o[k] = deepMerge(a[k], b[k]); return o; }
  return b;                                  // scalars: the newer record (b) wins
}
export function mergeRecords(x, y, masteryLevel) {
  const [older, newer] = (x.updatedAt || '') <= (y.updatedAt || '') ? [x, y] : [y, x];
  const out = deepMerge(older, newer);
  out.days = byKey(older.days, newer.days, (d) => d.date).sort((a, b) => a.date.localeCompare(b.date));
  out.grades = byKey(older.grades, newer.grades, (g) => g.id);
  out.ledger = byKey(older.ledger, newer.ledger, (e) => e.id);
  out.work = byKey(older.work, newer.work, (w) => w.id);
  out.attendance = byKey(older.attendance, newer.attendance, (a) => a.date);
  for (const k of ['adaptLog', 'flags', 'time', 'focusLog', 'portfolio']) out[k] = byKey(older[k], newer[k], json);
  out.approvals = byKey(older.approvals, newer.approvals, (a) => a.id || json(a));
  // an approval that the parent already handled on one device must not come back from the other
  const handled = new Set((out.studio?.board || []).filter((c) => c.col >= 5 || c.col === 3).map((c) => c.id));
  out.approvals = out.approvals.filter((a) => !handled.has(a.id) || newer.approvals?.some((n) => n.id === a.id));
  out.mastery = {};
  for (const s of new Set([...Object.keys(older.mastery || {}), ...Object.keys(newer.mastery || {})])) {
    const ev = byKey(older.mastery?.[s]?.evidence, newer.mastery?.[s]?.evidence, json).sort((a, b) => a.date.localeCompare(b.date));
    out.mastery[s] = { level: masteryLevel ? masteryLevel(ev) : newer.mastery?.[s]?.level || older.mastery?.[s]?.level, evidence: ev };
  }
  out.updatedAt = newer.updatedAt;
  return out;
}
