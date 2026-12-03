// Multi-device sync against a REAL PostgreSQL running academy/supabase/schema.sql as the restricted "anon" role.
// Skipped unless SYNC_TEST_PG is set, e.g.:
//   SYNC_TEST_PG=postgres://postgres@localhost:54329/postgres NODE_PATH=/path/to/node_modules node --test academy/tests/sync.integration.test.mjs
// (needs the "pg" package; Supabase adds PostgREST in front — here a tiny function stands in for it)
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { Store, MemoryKV, ROLES } from '../js/store.js';
import { Remote } from '../js/sync.js';
import { addGrade, addLedger } from '../js/engine/records.js';

const URL_ = process.env.SYNC_TEST_PG;
const skip = !URL_ && 'set SYNC_TEST_PG to a throwaway PostgreSQL database';

test('multi-device sync on the real schema', { skip }, async (t) => {
  const { Client } = createRequire(import.meta.url)('pg');
  const db = new Client({ connectionString: URL_ }); await db.connect();
  await db.query('drop table if exists academy_blobs, academy_students, academy_admin, academy_init_token cascade'); await db.query('drop function if exists academy_admin_init(text,text,text)');
  await db.query(`do $$ begin if not exists (select 1 from pg_roles where rolname='anon') then create role anon nologin; end if; end $$`);
  await db.query(readFileSync(new URL('../supabase/schema.sql', import.meta.url), 'utf8'));
  let online = true;
  // PostgREST stand-in: POST /rest/v1/rpc/<fn> with named args, executed as the anon role
  const fetchFn = async (url, opts) => {
    if (!online) throw new TypeError('Failed to fetch');
    const fn = url.split('/rpc/')[1], args = JSON.parse(opts.body || '{}'), names = Object.keys(args);
    const vals = names.map((n) => (args[n] !== null && typeof args[n] === 'object' ? JSON.stringify(args[n]) : args[n]));
    try {
      await db.query('begin'); await db.query('set local role anon');
      const r = await db.query(`select public.${fn}(${names.map((n, i) => `${n} => $${i + 1}`).join(', ')}) as out`, vals);
      await db.query('commit');
      return { ok: true, status: 200, json: async () => r.rows[0].out, text: async () => '' };
    } catch (e) { await db.query('rollback'); return { ok: false, status: 400, json: async () => ({}), text: async () => e.message }; }
  };
  const device = () => new Store(new MemoryKV(), { iter: 1000, remote: new Remote('https://x.supabase.co', 'anon', fetchFn) });
  const A = device(), B = device(), C = device(), D = device(), E = device();

  await t.test('admin on two devices, unique numbers', async () => {
    await db.query("insert into academy_init_token(token_hash) values (encode(extensions.digest('T0KEN-1', 'sha256'), 'hex'))");
    await assert.rejects(new Store(new MemoryKV(), { iter: 1000, remote: new Remote('https://x.supabase.co', 'anon', fetchFn) }).adminSetup('attacker passphrase', 'guess'), /wrong setup token/);
    await A.adminSetup('correct horse battery', 'T0KEN-1'); const a = await A.adminLogin('correct horse battery');
    await assert.rejects(D.adminSetup('another passphrase', 'T0KEN-1'), /already set/);
    const s1 = await A.createStudent(a);
    const b = await B.adminLogin('correct horse battery');                 // new device: no local admin record
    const s2 = await B.createStudent(b);
    assert.equal(s1.num, 'DA-0001'); assert.equal(s2.num, 'DA-0002');
    await assert.rejects(B.adminLogin('wrong passphrase!!'), /admin only|wrong/);
    const list = await A.listStudents(a);
    assert.deepEqual(list.map((x) => x.num), ['DA-0001', 'DA-0002']);
    assert.deepEqual(Object.keys(list[0]).sort(), ['created', 'lastActive', 'num', 'parentLinked', 'status'], 'admin sees no keys or verifiers');
    t.s1 = s1; t.s2 = s2;
  });

  let parentCode;
  await t.test('student activates on a device that never saw the admin', async () => {
    const r = await C.activate(t.s1.num, t.s1.setupCode, '482913'); parentCode = r.parentCode;
    await C.update(r.session, (rec) => { rec.settings = { grade: '8' }; rec.days.push({ date: '2027-01-11', results: { math: { check: 80, items: [1, 2, 3, 4, 5] } } }); });
    await assert.rejects(D.activate(t.s1.num, t.s1.setupCode, '111111'), /not available|wrong/, 'setup code works once');
    await assert.rejects(D.activate(t.s2.num, 'WRONGCOD', '111111'), /wrong/);
  });

  await t.test('parent on another device sees the same record', async () => {
    const p = await D.login(t.s1.num, parentCode, ROLES.PARENT);
    const rec = await D.load(p);
    assert.equal(rec.settings.grade, '8'); assert.equal(rec.days.length, 1);
  });

  await t.test('offline edits on two devices are merged, nothing lost', async () => {
    const st = await C.login(t.s1.num, '482913');
    const p = await D.login(t.s1.num, parentCode, ROLES.PARENT);
    online = false;                                                          // student's device goes offline
    await C.update(st, (rec) => { rec.days.push({ date: '2027-01-12', feedback: { mood: 4 } }); rec.adaptLog.push({ date: '2027-01-12', rule: 'X', subject: 'math', reason: 'offline' }); });
    online = true;                                                           // parent edits online meanwhile
    await D.update(p, (rec) => { addGrade(rec, { date: '2027-01-11', subject: 'math', category: 'daily', title: 'c', score: 4, max: 5, source: { kind: 'check', ref: { date: '2027-01-11', subject: 'math' } } }); addLedger(rec, { date: '2027-02-01', type: 'income', amount: 25, currency: 'USD', document: 'inv 1' }, p); });
    await C.flush(st);                                                       // back online: conflict → merge → push
    const fresh = await E.login(t.s1.num, '482913');
    const rec = await E.load(fresh);
    assert.deepEqual(rec.days.map((d) => d.date), ['2027-01-11', '2027-01-12']);
    assert.equal(rec.grades.length, 1); assert.equal(rec.ledger.length, 1); assert.equal(rec.adaptLog.length, 1);
  });

  await t.test('works offline with the local copy', async () => {
    online = false; const s = await C.login(t.s1.num, '482913'); assert.equal(C.syncState, 'offline');
    assert.ok(await C.load(s)); online = true;
  });

  await t.test('server holds only ciphertext and blocks direct reads', async () => {
    const { rows } = await db.query('select box::text from academy_blobs');
    assert.ok(rows.length >= 2); for (const r of rows) assert.doesNotMatch(r.box, /2027-01-1|USD|grade|inv 1/);
    await db.query('begin'); await db.query('set local role anon');
    await assert.rejects(db.query('select * from academy_students'), /permission denied/);
    await db.query('rollback');
  });

  await t.test('another student cannot pull this account; wrong codes lock it', async () => {
    const r2 = await E.activate(t.s2.num, t.s2.setupCode, '222222');
    const s2ver = r2.session.ver;
    const res = await fetchFn('x/rpc/academy_pull', { body: JSON.stringify({ p_num: t.s1.num, p_role: 'student', p_verifier: s2ver }) }).then((x) => x.json());
    assert.equal(res.ok, false);
    for (let i = 0; i < 4; i++) await assert.rejects(B.login(t.s1.num, '000000'), /wrong/);
    await assert.rejects(B.login(t.s1.num, '000000'), /wrong|locked/);
    await assert.rejects(B.login(t.s1.num, '482913'), /locked/, 'right PIN is refused while locked');
    await db.query('update academy_students set locked_until = null, fails = 0');
  });

  await t.test('admin PIN reset + parent code on yet another device', async () => {
    const a = await A.adminLogin('correct horse battery');
    const { resetCode } = await A.adminResetPin(a, t.s1.num);
    const F = device();
    await F.resetPinWithCodes(t.s1.num, resetCode, parentCode, '737373');
    await assert.rejects(E.login(t.s1.num, '482913'), /wrong/);
    const s = await E.login(t.s1.num, '737373'); assert.equal((await E.load(s)).settings.grade, '8');
  });

  await db.end();
});
