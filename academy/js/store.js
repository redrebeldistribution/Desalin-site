// Desalin Academy — storage, accounts, access control and (optional) multi-device sync.
// Data model
//   reg                 registry (not secret): student numbers, status, key-locks, verifiers. No names, no learning data.
//   v:<num>             encrypted learning record (settings, profile, baseline, days, grades, logs…)
//   id:<num>            encrypted identity record (display name, optional legal name) — kept apart from learning data
//   cap:<num>           encrypted screen captures taken while the student left a test (parent-only view, 30 days)
// Keys
//   Each student has a random AES data key (DK), stored only "locked" by the student PIN and by the parent code.
//   The admin never holds DK, so cannot read profiles. A student session only unlocks its own DK, so one student
//   can never read another's records — on a shared device or through the sync server, which only sees ciphertext.
// Sync (when a Remote is given): the server keeps the same entry + ciphertext; login on any device pulls it,
//   every save pushes it, offline saves are queued and pushed later, and conflicting edits are merged.
import * as K from './crypto.js';
import { mergeRecords } from './sync.js';
import { masteryLevel } from './engine/records.js';

export const ROLES = { STUDENT: 'student', PARENT: 'parent', ADMIN: 'admin' };

// ---------- key/value backends ----------
export class MemoryKV {
  constructor() { this.m = new Map(); }
  async get(k) { return this.m.has(k) ? JSON.parse(this.m.get(k)) : null; }
  async set(k, v) { this.m.set(k, JSON.stringify(v)); }
  async del(k) { this.m.delete(k); }
  async keys(p = '') { return [...this.m.keys()].filter((k) => k.startsWith(p)); }
}
export class IdbKV {
  constructor(name = 'desalin-academy') { this.name = name; this.db = null; }
  async _db() {
    if (this.db) return this.db;
    this.db = await new Promise((res, rej) => { const r = indexedDB.open(this.name, 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    return this.db;
  }
  async _tx(mode, fn) {
    const db = await this._db();
    return new Promise((res, rej) => { const t = db.transaction('kv', mode), r = fn(t.objectStore('kv')); t.oncomplete = () => res(r && 'result' in r ? r.result : undefined); t.onerror = () => rej(t.error); });
  }
  async get(k) { const v = await this._tx('readonly', (s) => s.get(k)); return v === undefined ? null : v; }
  async set(k, v) { await this._tx('readwrite', (s) => s.put(v, k)); }
  async del(k) { await this._tx('readwrite', (s) => s.delete(k)); }
  async keys(p = '') { const all = await this._tx('readonly', (s) => s.getAllKeys()); return all.filter((k) => String(k).startsWith(p)); }
}

export function blankRecord(num) {
  return {
    v: 1, num, createdAt: new Date().toISOString(),
    settings: null, onboarding: { answers: {}, done: false },
    parent: { linked: false, confirmedAt: null, approvals: {}, weights: { test: 40, project: 30, daily: 20, participation: 10 } },
    discovery: {}, profile: null, baseline: { sections: {}, done: false, report: null, repair: null },
    mastery: {}, days: [], adaptLog: [], grades: [], attendance: [], portfolio: [], ledger: [],
    studio: { phase: 1, board: [], tools: {} }, approvals: [], flags: [], work: [], time: [], focusLog: [],
  };
}

const offline = (e) => !e.remote;              // network failure or server trouble (not a "wrong code" answer from the server)
const BACKOFF_MS = 60000;                      // after a server error (5xx), work from this device for a minute before trying again

export class Store {
  constructor(kv, { iter = K.ITER, remote = null } = {}) { this.kv = kv; this.iter = iter; this.remote = remote; this.syncState = remote ? 'idle' : 'device-only'; }

  async reg() { return (await this.kv.get('reg')) || { v: 1, next: 1, admin: null, students: {} }; }
  async _saveReg(r) { await this.kv.set('reg', r); }

  // ----- admin -----
  async adminExists() {
    const r = await this.reg();
    if (this.remote) {
      let salt;
      try { salt = await this.remote.rpc('academy_admin_salt'); } catch (e) { return !!r.admin; }   // offline: trust this device
      // the server is the source of truth: an admin reset there (or a new passphrase) replaces this device's copy
      if (r.admin && r.admin.salt !== salt) { r.admin = null; await this._saveReg(r); }
      return !!salt;
    }
    return !!r.admin;
  }
  async adminSetup(passphrase, token = '') {
    if (!passphrase || passphrase.length < 10) throw new Error('admin passphrase must be 10+ characters');
    const r = await this.reg(); if (r.admin) throw new Error('admin already set');
    const salt = K.b64.to(K.randomBytes(16)), ver = await K.verifier(passphrase, salt, this.iter);
    if (this.remote) await this.remote.call('academy_admin_init', { p_salt: salt, p_verifier: ver, p_token: String(token).trim() });
    r.admin = { salt, ver }; await this._saveReg(r); return true;
  }
  async adminLogin(passphrase) {
    const r = await this.reg();
    if (!r.admin && this.remote) {           // admin on a new device: get the salt, prove the passphrase to the server
      const salt = await this.remote.rpc('academy_admin_salt'); if (!salt) throw new Error('no admin');
      const ver = await K.verifier(passphrase, salt, this.iter);
      await this.remote.call('academy_admin_list', { p_admin: ver });
      r.admin = { salt, ver }; await this._saveReg(r);
    }
    if (!r.admin) throw new Error('no admin');
    if ((await K.verifier(passphrase, r.admin.salt, this.iter)) !== r.admin.ver) throw new Error('wrong passphrase');
    return { role: ROLES.ADMIN, ver: r.admin.ver };
  }
  _needAdmin(s) { if (!s || s.role !== ROLES.ADMIN) throw new Error('admin only'); }

  async createStudent(adminSession) {
    this._needAdmin(adminSession);
    const r = await this.reg();
    if (this.remote) {                       // numbers must be unique across every admin device
      const { students } = await this.remote.call('academy_admin_list', { p_admin: adminSession.ver });
      const max = students.reduce((m, s) => Math.max(m, parseInt(s.num.slice(3), 10) || 0), 0);
      r.next = Math.max(r.next, max + 1);
    }
    for (let tries = 0; tries < 5; tries++) {
      const num = 'DA-' + String(r.next).padStart(4, '0'); r.next++;
      const code = K.randomCode(8), salt = K.b64.to(K.randomBytes(16)), ver = await K.verifier(code, salt, this.iter);
      const entry = { created: new Date().toISOString(), status: 'new', lastActive: null, setup: { salt, ver }, pin: null, parent: null, reset: null };
      if (this.remote) {
        try { await this.remote.call('academy_admin_create', { p_admin: adminSession.ver, p_num: num, p_entry: entry, p_setup_ver: ver }); }
        catch (e) { if (e.message === 'number exists') continue; throw e; }
      }
      r.students[num] = entry; await this._saveReg(r);
      return { num, setupCode: code };
    }
    throw new Error('could not allocate a student number');
  }
  async listStudents(adminSession) {
    this._needAdmin(adminSession);
    if (this.remote) try { return (await this.remote.call('academy_admin_list', { p_admin: adminSession.ver })).students; } catch (e) { if (!offline(e)) throw e; }
    const r = await this.reg();
    return Object.entries(r.students).map(([num, s]) => ({ num, status: s.status, created: s.created, lastActive: s.lastActive, parentLinked: !!s.parent }));
  }
  async adminResetPin(adminSession, num) {
    this._needAdmin(adminSession);
    const code = K.randomCode(8), salt = K.b64.to(K.randomBytes(16));
    const reset = { salt, ver: await K.verifier(code, salt, this.iter), at: new Date().toISOString() };
    if (this.remote) await this.remote.call('academy_admin_reset', { p_admin: adminSession.ver, p_num: num, p_reset: reset });
    const r = await this.reg(); if (r.students[num]) { r.students[num].reset = reset; await this._saveReg(r); }
    else if (!this.remote) throw new Error('unknown student');
    return { num, resetCode: code };
  }

  // ----- pulling an account onto this device -----
  async _pull(num, role, secret) {
    const salts = await this.remote.rpc('academy_salts', { p_num: num });
    if (!salts) throw Object.assign(new Error('unknown number'), { remote: true });
    const salt = role === 'setup' ? salts.setup : role === ROLES.PARENT ? salts.parent : salts.student;
    if (!salt) throw Object.assign(new Error(role === 'setup' ? 'number not available for setup' : 'not activated yet'), { remote: true });
    const ver = await K.verifier(secret, salt, this.iter);
    const d = await this.remote.call('academy_pull', { p_num: num, p_role: role === 'setup' ? 'student' : role, p_verifier: ver });
    const r = await this.reg(); r.students[num] = d.entry; await this._saveReg(r);
    return { ver, blobs: d.blobs || {} };
  }
  async _absorbBlobs(session, blobs) {        // server copy + any unsynced local edits → merged local copy
    for (const k of ['v', 'id', 'cap']) {
      const remote = blobs[k]; if (!remote) continue;
      const key = `${k}:${session.num}`, dirty = (await this.kv.get('dirty')) || {};
      const local = await this.kv.get(key);
      if (local && dirty[key]) {
        const a = await K.open(local, session.key), b = await K.open(remote.box, session.key);
        const merged = k === 'v' ? mergeRecords(a, b, masteryLevel) : k === 'cap' ? { list: [...new Map([...(b.list || []), ...(a.list || [])].map((c) => [c.id, c])).values()].sort((x, y) => x.at.localeCompare(y.at)) } : { ...b, ...a };
        await this.kv.set(key, await K.seal(merged, session.key));
      } else await this.kv.set(key, remote.box);
      if (k === 'v' && remote.rev !== await this._rev(key)) this.changed = true;   // the app must reload its in-memory copy
      await this._setRev(key, remote.rev);
    }
  }
  async _rev(key) { return ((await this.kv.get('revs')) || {})[key] || 0; }
  async _setRev(key, rev) { const r = (await this.kv.get('revs')) || {}; r[key] = rev; await this.kv.set('revs', r); }
  async _markDirty(key, on) { const d = (await this.kv.get('dirty')) || {}; if (on) d[key] = true; else delete d[key]; await this.kv.set('dirty', d); }

  // ----- first login: number + setup code + new PIN -----
  async activate(num, setupCode, pin) {
    num = String(num).trim().toUpperCase(); setupCode = String(setupCode).trim().toUpperCase();
    if (!/^\d{6,}$/.test(String(pin))) throw new Error('PIN must be at least 6 digits');
    let setupVer = null;
    if (this.remote) setupVer = (await this._pull(num, 'setup', setupCode)).ver;
    const r = await this.reg(), s = r.students[num];
    if (!s || s.status !== 'new' || !s.setup) throw new Error('number not available for setup');
    if ((await K.verifier(setupCode, s.setup.salt, this.iter)) !== s.setup.ver) throw new Error('wrong setup code');
    const dk = await K.newDataKey(), parentCode = K.randomCode(10);
    s.pin = await this._lock(dk, String(pin)); s.parent = await this._lock(dk, parentCode);
    s.setup = null; s.status = 'active'; s.lastActive = new Date().toISOString();
    if (this.remote) await this.remote.call('academy_set_entry', { p_num: num, p_role: 'student', p_verifier: setupVer, p_entry: s, p_student_ver: s.pin.ver, p_parent_ver: s.parent.ver });
    await this._saveReg(r);
    const session = { role: ROLES.STUDENT, num, key: dk, ver: s.pin.ver };
    await this.save(session, blankRecord(num));
    await this.saveIdentity(session, { display: null, legal: null });
    return { session, parentCode };
  }
  async _lock(dk, secret) {
    const salt = K.b64.to(K.randomBytes(16)), kek = await K.deriveKey(secret, salt, this.iter);
    return { salt, wrapped: await K.wrap(dk, kek), ver: await K.verifier(secret, salt, this.iter) };
  }
  async _unlock(lock, secret) {
    if (!lock) throw new Error('not set');
    if ((await K.verifier(secret, lock.salt, this.iter)) !== lock.ver) throw new Error('wrong code');
    return K.unwrap(lock.wrapped, await K.deriveKey(secret, lock.salt, this.iter));
  }

  async login(num, secret, role = ROLES.STUDENT) {
    num = String(num).trim().toUpperCase();
    secret = role === ROLES.PARENT ? String(secret).trim().toUpperCase() : String(secret);
    let blobs = null;
    if (this.remote) {
      try { blobs = (await this._pull(num, role, secret)).blobs; this.syncState = 'synced'; this.backoff = 0; }
      catch (e) { if (!offline(e)) throw e; this.syncState = 'offline'; }       // offline: fall back to this device's copy
    }
    const r = await this.reg(), s = r.students[num];
    if (!s || s.status !== 'active') throw new Error('unknown or inactive number');
    const lock = role === ROLES.PARENT ? s.parent : s.pin;
    const key = await this._unlock(lock, secret);
    s.lastActive = new Date().toISOString(); await this._saveReg(r);
    const session = { role, num, key, ver: lock.ver };
    if (blobs) { await this._absorbBlobs(session, blobs); await this.flush(session); }
    return session;
  }

  async parentSetPin(parentSession, newPin) {
    if (parentSession.role !== ROLES.PARENT) throw new Error('parent only');
    if (!/^\d{6,}$/.test(String(newPin))) throw new Error('PIN must be at least 6 digits');
    const r = await this.reg(), s = r.students[parentSession.num];
    s.pin = await this._lock(parentSession.key, String(newPin)); s.reset = null;
    if (this.remote) await this.remote.call('academy_set_entry', { p_num: parentSession.num, p_role: 'parent', p_verifier: parentSession.ver, p_entry: s, p_student_ver: s.pin.ver, p_parent_ver: null });
    await this._saveReg(r);
  }
  async resetPinWithCodes(num, resetCode, parentCode, newPin) {
    const ps = await this.login(num, parentCode, ROLES.PARENT);
    const s = (await this.reg()).students[ps.num];
    if (!s.reset) throw new Error('no reset pending');
    if ((await K.verifier(String(resetCode).trim().toUpperCase(), s.reset.salt, this.iter)) !== s.reset.ver) throw new Error('wrong reset code');
    await this.parentSetPin(ps, newPin);
  }

  // ----- encrypted records -----
  _own(session, num) {
    if (!session || !session.key || (session.role !== ROLES.STUDENT && session.role !== ROLES.PARENT)) throw new Error('no access');
    if (num && num !== session.num) throw new Error('no access to another student');
  }
  async load(session) { this._own(session); const box = await this.kv.get('v:' + session.num); return box ? K.open(box, session.key) : null; }
  async save(session, rec) {
    this._own(session, rec.num); rec.updatedAt = new Date().toISOString();
    await this.kv.set('v:' + session.num, await K.seal(rec, session.key)); await this._markDirty('v:' + session.num, true);
    await this.flush(session);
  }
  async loadIdentity(session) { this._own(session); const b = await this.kv.get('id:' + session.num); return b ? K.open(b, session.key) : null; }
  async saveIdentity(session, idrec) {
    this._own(session); await this.kv.set('id:' + session.num, await K.seal(idrec, session.key)); await this._markDirty('id:' + session.num, true);
    await this.flush(session);
  }
  async loadCaptures(session) { this._own(session); const b = await this.kv.get('cap:' + session.num); return b ? (await K.open(b, session.key)).list : []; }
  async saveCaptures(session, list) {
    this._own(session); await this.kv.set('cap:' + session.num, await K.seal({ list }, session.key)); await this._markDirty('cap:' + session.num, true);
    await this.flush(session);
  }
  // Bring in edits made on another device (e.g. a parent's reset on the computer while the phone stays open).
  async refresh(session) {
    if (!this.remote || !session?.ver) return;
    try {
      await this.flush(session); if (Date.now() < (this.backoff || 0)) return;
      const d = await this.remote.call('academy_pull', { p_num: session.num, p_role: session.role, p_verifier: session.ver });
      await this._absorbBlobs(session, d.blobs || {});
    } catch (e) { if (offline(e)) return this._offline(e); throw e; }
  }
  takeChanged() { const c = !!this.changed; this.changed = false; return c; }
  async update(session, fn) { const rec = await this.load(session); const out = await fn(rec); await this.save(session, rec); return out; }

  // Push unsynced records. On a conflict (another device saved first): pull, merge, push again.
  // One push at a time: saves made while one is running go together in the next. A slow or failing server never stops the
  // student (Dec 22 2026: "academy_pull: 500 … statement timeout" filled the screen): the work stays on this device, marked unsynced.
  _offline(e) { this.syncState = 'offline'; if (e?.status >= 500) this.backoff = Date.now() + BACKOFF_MS; }
  async flush(session) {
    if (!this.remote || !session?.ver) return;
    if (Date.now() < (this.backoff || 0)) { this.syncState = 'offline'; return; }
    if (this._flushing) { this._again = true; return this._flushing; }
    this._flushing = (async () => { do { this._again = false; await this._flush(session); } while (this._again && Date.now() >= (this.backoff || 0)); })();
    try { await this._flushing; } finally { this._flushing = null; }
  }
  async _flush(session) {
    const dirty = (await this.kv.get('dirty')) || {};
    for (const k of ['v', 'id', 'cap']) {
      const key = `${k}:${session.num}`; if (!dirty[key]) continue;
      for (let attempt = 0; attempt < 3; attempt++) {
        try {
          const box = await this.kv.get(key);
          const res = await this.remote.call('academy_push', { p_num: session.num, p_role: session.role, p_verifier: session.ver, p_k: k, p_box: box, p_rev: await this._rev(key) });
          await this._setRev(key, res.rev); if ((await this.kv.get(key))?.iv === box?.iv) await this._markDirty(key, false); this.syncState = 'synced'; break;
        } catch (e) {
          if (offline(e)) return this._offline(e);
          if (e.message !== 'conflict') throw e;
          let d; try { d = await this.remote.call('academy_pull', { p_num: session.num, p_role: session.role, p_verifier: session.ver }); }
          catch (e2) { if (offline(e2)) return this._offline(e2); throw e2; }
          await this._absorbBlobs(session, { [k]: d.blobs[k] });
        }
      }
    }
  }

  async exportBackup(session) {
    this._own(session); const r = await this.reg();
    return { kind: 'desalin-academy-backup', v: 1, num: session.num, at: new Date().toISOString(), reg: r.students[session.num], v_: await this.kv.get('v:' + session.num), id_: await this.kv.get('id:' + session.num), cap_: await this.kv.get('cap:' + session.num) };
  }
  async importBackup(b) {
    if (b.kind !== 'desalin-academy-backup') throw new Error('not a backup');
    const r = await this.reg(); r.students[b.num] = b.reg;
    const n = parseInt(b.num.slice(3), 10); if (n >= r.next) r.next = n + 1;
    await this._saveReg(r); await this.kv.set('v:' + b.num, b.v_); await this.kv.set('id:' + b.num, b.id_); if (b.cap_) await this.kv.set('cap:' + b.num, b.cap_);
  }
}
