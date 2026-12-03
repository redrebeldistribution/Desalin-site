// Optional multi-device sync through Supabase (free tier). Off unless academy/config.js sets SUPABASE_URL.
// Only ciphertext travels. Writes made offline are queued in IndexedDB and pushed when back online.
export class SupabaseSync {
  constructor(url, anonKey, kv) { this.url = url.replace(/\/$/, ''); this.key = anonKey; this.kv = kv; this.cred = null; }
  setCredentials(num, role, verifier) { this.cred = { num, role, verifier }; }
  async rpc(fn, args) {
    const r = await fetch(`${this.url}/rest/v1/rpc/${fn}`, { method: 'POST',
      headers: { apikey: this.key, Authorization: 'Bearer ' + this.key, 'Content-Type': 'application/json' }, body: JSON.stringify(args) });
    if (!r.ok) throw new Error((await r.text()) || r.statusText);
    return r.status === 204 ? null : r.json();
  }
  async queue(k, value) {                      // called by Store on every write
    const q = (await this.kv.get('syncq')) || {}; q[k] = value; await this.kv.set('syncq', q);
    if (typeof navigator === 'undefined' || navigator.onLine) this.flush().catch(() => {});
  }
  async flush() {
    if (!this.cred) return;
    const q = (await this.kv.get('syncq')) || {}, revs = (await this.kv.get('syncrev')) || {};
    for (const [k, box] of Object.entries(q)) {
      const m = k.match(/^(v|id):(.+)$/); if (!m || m[2] !== this.cred.num) continue;
      const rev = await this.rpc('academy_push', { p_num: m[2], p_role: this.cred.role, p_verifier: this.cred.verifier, p_k: m[1], p_box: box, p_rev: revs[k] || 0 });
      revs[k] = rev; delete q[k];
    }
    await this.kv.set('syncq', q); await this.kv.set('syncrev', revs);
  }
  async pull() {
    const d = await this.rpc('academy_pull', { p_num: this.cred.num, p_role: this.cred.role, p_verifier: this.cred.verifier });
    const revs = (await this.kv.get('syncrev')) || {};
    for (const [k, { box, rev }] of Object.entries(d.blobs || {})) { await this.kv.set(`${k}:${this.cred.num}`, box); revs[`${k}:${this.cred.num}`] = rev; }
    await this.kv.set('syncrev', revs);
    return d.entry;
  }
}
