// Desalin Academy — storage, accounts and access control.
// Data model
//   reg                 registry (not secret): student numbers, status, wrapped keys, verifiers. No names, no learning data.
//   v:<num>             encrypted learning record (settings, profile, baseline, days, grades, logs…)
//   id:<num>            encrypted identity record (display name, optional legal name) — kept apart from learning data
// Keys
//   Each student has a random AES data key (DK). DK is stored wrapped by: the student PIN, and the parent code.
//   The admin never holds DK, so the admin cannot read profiles. A student session only unwraps its own DK,
//   so one student can never read another student's records — even on a shared device.
import * as K from './crypto.js';

export const ROLES = { STUDENT: 'student', PARENT: 'parent', ADMIN: 'admin' };

// ---------- key/value backends ----------
export class MemoryKV {            // tests + fallback
  constructor() { this.m = new Map(); }
  async get(k) { return this.m.has(k) ? JSON.parse(this.m.get(k)) : null; }
  async set(k, v) { this.m.set(k, JSON.stringify(v)); }
  async del(k) { this.m.delete(k); }
  async keys(p = '') { return [...this.m.keys()].filter((k) => k.startsWith(p)); }
}

export class IdbKV {               // browser: IndexedDB, works offline
  constructor(name = 'desalin-academy') { this.name = name; this.db = null; }
  async _db() {
    if (this.db) return this.db;
    this.db = await new Promise((res, rej) => {
      const r = indexedDB.open(this.name, 1);
      r.onupgradeneeded = () => r.result.createObjectStore('kv');
      r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
    });
    return this.db;
  }
  async _tx(mode, fn) {
    const db = await this._db();
    return new Promise((res, rej) => {
      const t = db.transaction('kv', mode), s = t.objectStore('kv'), r = fn(s);
      t.oncomplete = () => res(r && 'result' in r ? r.result : undefined); t.onerror = () => rej(t.error);
    });
  }
  async get(k) { const v = await this._tx('readonly', (s) => s.get(k)); return v === undefined ? null : v; }
  async set(k, v) { await this._tx('readwrite', (s) => s.put(v, k)); }
  async del(k) { await this._tx('readwrite', (s) => s.delete(k)); }
  async keys(p = '') { const all = await this._tx('readonly', (s) => s.getAllKeys()); return all.filter((k) => String(k).startsWith(p)); }
}

// ---------- blank learning record ----------
export function blankRecord(num) {
  return {
    v: 1, num, createdAt: new Date().toISOString(),
    settings: null,            // filled ONLY by onboarding answers
    onboarding: { answers: {}, done: false },
    parent: { linked: false, confirmedAt: null, approvals: {}, weights: { test: 40, project: 30, daily: 20, participation: 10 } },
    discovery: {},             // raw answers + observed behaviour from Module 0 activities
    profile: null,             // built by engine/profile.js
    baseline: { sections: {}, done: false, report: null, repair: null },
    mastery: {},               // skillId -> {level, evidence:[{date,score,source}]}
    days: [],                  // {date, plan, results:{subj:{check:%, minutes}}, feedback}
    adaptLog: [],              // every change: {date, rule, subject, from, to, reason}
    grades: [],                // {id,date,subject,category,title,score,max,source}
    attendance: [],            // {date, present, minutes, source}
    portfolio: [],
    ledger: [],                // revenue/costs: {date,type,amount,currency,desc,source,approvedBy}
    studio: { phase: 1, board: [], tools: {} },
    approvals: [],             // queue of items awaiting parent approval
    flags: [],                 // missing data / parent attention
  };
}

// ---------- the store ----------
export class Store {
  constructor(kv, { iter = K.ITER, sync = null } = {}) { this.kv = kv; this.iter = iter; this.sync = sync; }

  async reg() { return (await this.kv.get('reg')) || { v: 1, next: 1, admin: null, students: {} }; }
  async _saveReg(r) { await this.kv.set('reg', r); if (this.sync) this.sync.queue('reg', r); }

  // ----- admin -----
  async adminExists() { return !!(await this.reg()).admin; }
  async adminSetup(passphrase) {
    if (!passphrase || passphrase.length < 10) throw new Error('admin passphrase must be 10+ characters');
    const r = await this.reg(); if (r.admin) throw new Error('admin already set');
    const salt = K.b64.to(K.randomBytes(16));
    r.admin = { salt, ver: await K.verifier(passphrase, salt, this.iter) };
    await this._saveReg(r); return true;
  }
  async adminLogin(passphrase) {
    const r = await this.reg(); if (!r.admin) throw new Error('no admin');
    if ((await K.verifier(passphrase, r.admin.salt, this.iter)) !== r.admin.ver) throw new Error('wrong passphrase');
    return { role: ROLES.ADMIN };
  }
  _needAdmin(s) { if (!s || s.role !== ROLES.ADMIN) throw new Error('admin only'); }

  // One click: new student number + one-time setup code. Nothing else is entered.
  async createStudent(adminSession) {
    this._needAdmin(adminSession);
    const r = await this.reg();
    const num = 'DA-' + String(r.next).padStart(4, '0'); r.next++;
    const code = K.randomCode(8), salt = K.b64.to(K.randomBytes(16));
    r.students[num] = { created: new Date().toISOString(), status: 'new', lastActive: null,
      setup: { salt, ver: await K.verifier(code, salt, this.iter) }, pin: null, parent: null, reset: null };
    await this._saveReg(r);
    return { num, setupCode: code };            // shown once to the admin, never stored in plain text
  }
  async listStudents(adminSession) {             // admin sees only numbers and activity, never profiles
    this._needAdmin(adminSession);
    const r = await this.reg();
    return Object.entries(r.students).map(([num, s]) => ({ num, status: s.status, created: s.created, lastActive: s.lastActive, parentLinked: !!s.parent }));
  }
  // Admin cannot read data, so a PIN reset issues a reset code; the new PIN is set with reset code + parent code.
  async adminResetPin(adminSession, num) {
    this._needAdmin(adminSession);
    const r = await this.reg(), s = r.students[num]; if (!s) throw new Error('unknown student');
    const code = K.randomCode(8), salt = K.b64.to(K.randomBytes(16));
    s.reset = { salt, ver: await K.verifier(code, salt, this.iter), at: new Date().toISOString() };
    await this._saveReg(r); return { num, resetCode: code };
  }

  // ----- first login: number + setup code + new PIN -----
  async activate(num, setupCode, pin) {
    num = String(num).trim().toUpperCase();
    if (!/^\d{6,}$/.test(String(pin))) throw new Error('PIN must be at least 6 digits');
    const r = await this.reg(), s = r.students[num];
    if (!s || s.status !== 'new' || !s.setup) throw new Error('number not available for setup');
    if ((await K.verifier(String(setupCode).trim().toUpperCase(), s.setup.salt, this.iter)) !== s.setup.ver) throw new Error('wrong setup code');
    const dk = await K.newDataKey();
    s.pin = await this._lock(dk, String(pin));
    const parentCode = K.randomCode(10);
    s.parent = await this._lock(dk, parentCode);
    s.setup = null; s.status = 'active'; s.lastActive = new Date().toISOString();
    await this._saveReg(r);
    const session = { role: ROLES.STUDENT, num, key: dk };
    await this.save(session, blankRecord(num));
    await this.saveIdentity(session, { display: null, legal: null });
    return { session, parentCode };              // parent code shown once, to hand to the parent
  }
  async _lock(dk, secret) {
    const salt = K.b64.to(K.randomBytes(16));
    const kek = await K.deriveKey(secret, salt, this.iter);
    return { salt, wrapped: await K.wrap(dk, kek), ver: await K.verifier(secret, salt, this.iter) };
  }
  async _unlock(lock, secret) {
    if (!lock) throw new Error('not set');
    if ((await K.verifier(secret, lock.salt, this.iter)) !== lock.ver) throw new Error('wrong code');
    return K.unwrap(lock.wrapped, await K.deriveKey(secret, lock.salt, this.iter));
  }

  async login(num, secret, role = ROLES.STUDENT) {
    num = String(num).trim().toUpperCase();
    const r = await this.reg(), s = r.students[num];
    if (!s || s.status !== 'active') throw new Error('unknown or inactive number');
    const lock = role === ROLES.PARENT ? s.parent : s.pin;
    const key = await this._unlock(lock, role === ROLES.PARENT ? String(secret).trim().toUpperCase() : String(secret));
    s.lastActive = new Date().toISOString(); await this._saveReg(r);
    return { role, num, key };
  }

  // Parent resets PIN directly (parent session holds DK) …
  async parentSetPin(parentSession, newPin) {
    if (parentSession.role !== ROLES.PARENT) throw new Error('parent only');
    if (!/^\d{6,}$/.test(String(newPin))) throw new Error('PIN must be at least 6 digits');
    const r = await this.reg(); r.students[parentSession.num].pin = await this._lock(parentSession.key, String(newPin));
    r.students[parentSession.num].reset = null; await this._saveReg(r);
  }
  // … or with the admin's reset code + the parent code.
  async resetPinWithCodes(num, resetCode, parentCode, newPin) {
    const r = await this.reg(), s = r.students[num]; if (!s || !s.reset) throw new Error('no reset pending');
    if ((await K.verifier(String(resetCode).trim().toUpperCase(), s.reset.salt, this.iter)) !== s.reset.ver) throw new Error('wrong reset code');
    const ps = { role: ROLES.PARENT, num, key: await this._unlock(s.parent, String(parentCode).trim().toUpperCase()) };
    await this.parentSetPin(ps, newPin);
  }

  // ----- encrypted records -----
  _own(session, num) {
    if (!session || !session.key || (session.role !== ROLES.STUDENT && session.role !== ROLES.PARENT)) throw new Error('no access');
    if (num && num !== session.num) throw new Error('no access to another student');
  }
  async load(session) {
    this._own(session); const box = await this.kv.get('v:' + session.num);
    return box ? K.open(box, session.key) : null;
  }
  async save(session, rec) {
    this._own(session, rec.num); rec.updatedAt = new Date().toISOString();
    const box = await K.seal(rec, session.key); await this.kv.set('v:' + session.num, box);
    if (this.sync) this.sync.queue('v:' + session.num, box);
  }
  async loadIdentity(session) { this._own(session); const b = await this.kv.get('id:' + session.num); return b ? K.open(b, session.key) : null; }
  async saveIdentity(session, idrec) {
    this._own(session); const box = await K.seal(idrec, session.key); await this.kv.set('id:' + session.num, box);
    if (this.sync) this.sync.queue('id:' + session.num, box);
  }
  async update(session, fn) { const rec = await this.load(session); const out = await fn(rec); await this.save(session, rec); return out; }

  // Full encrypted backup (still ciphertext — safe to store anywhere; needs PIN or parent code to open).
  async exportBackup(session) {
    this._own(session); const r = await this.reg();
    return { kind: 'desalin-academy-backup', v: 1, num: session.num, at: new Date().toISOString(),
      reg: r.students[session.num], v_: await this.kv.get('v:' + session.num), id_: await this.kv.get('id:' + session.num) };
  }
  async importBackup(b) {
    if (b.kind !== 'desalin-academy-backup') throw new Error('not a backup');
    const r = await this.reg(); r.students[b.num] = b.reg;
    const n = parseInt(b.num.slice(3), 10); if (n >= r.next) r.next = n + 1;
    await this._saveReg(r); await this.kv.set('v:' + b.num, b.v_); await this.kv.set('id:' + b.num, b.id_);
  }
}
