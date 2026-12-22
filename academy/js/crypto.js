// Desalin Academy — crypto helpers (WebCrypto; works in browsers and Node 20+).
// Every student's records are encrypted with a random data key. That key is stored
// only "wrapped" (encrypted) by the student's PIN and by the parent code, so
// nobody — not the admin, not another student, not the sync server — can read them.
const C = globalThis.crypto;
const enc = new TextEncoder(), dec = new TextDecoder();

export const b64 = {
  to: (buf) => { const a = new Uint8Array(buf); let s = ''; for (const x of a) s += String.fromCharCode(x); return btoa(s); },
  from: (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0)),
};

export function randomBytes(n) { return C.getRandomValues(new Uint8Array(n)); }

// Human-friendly code without look-alike characters (no 0/O, 1/I/L).
export function randomCode(len = 8) {
  const A = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  const r = randomBytes(len); let s = '';
  for (let i = 0; i < len; i++) s += A[r[i] % A.length];
  return s;
}

export async function sha256(text) {
  return b64.to(await C.subtle.digest('SHA-256', enc.encode(text)));
}

// PBKDF2 → AES-GCM key-encryption key. 310k iterations (OWASP 2023 guidance for SHA-256).
export const ITER = 310000;
export async function deriveKey(secret, saltB64, iter = ITER) {
  const base = await C.subtle.importKey('raw', enc.encode(secret), 'PBKDF2', false, ['deriveKey', 'deriveBits']);
  return C.subtle.deriveKey({ name: 'PBKDF2', salt: b64.from(saltB64), iterations: iter, hash: 'SHA-256' },
    base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt', 'wrapKey', 'unwrapKey']);
}

// A separate, slower-to-reverse verifier for server-side login (never the encryption key itself).
export async function verifier(secret, saltB64, iter = ITER) {
  const base = await C.subtle.importKey('raw', enc.encode('verify:' + secret), 'PBKDF2', false, ['deriveBits']);
  return b64.to(await C.subtle.deriveBits({ name: 'PBKDF2', salt: b64.from(saltB64), iterations: iter, hash: 'SHA-256' }, base, 256));
}

export async function newDataKey() {
  return C.subtle.generateKey({ name: 'AES-GCM', length: 256 }, true, ['encrypt', 'decrypt']);
}

export async function wrap(dataKey, kek) {
  const iv = randomBytes(12);
  const w = await C.subtle.wrapKey('raw', dataKey, kek, { name: 'AES-GCM', iv });
  return { iv: b64.to(iv), k: b64.to(w) };
}

export async function unwrap(wrapped, kek) {
  return C.subtle.unwrapKey('raw', b64.from(wrapped.k), kek, { name: 'AES-GCM', iv: b64.from(wrapped.iv) },
    { name: 'AES-GCM', length: 256 }, true, ['encrypt', 'decrypt']);
}

// Big records are compressed before they are encrypted (Dec 22 2026: an 8th grader's record had grown to 3.3 MB and was
// sent whole on every save, so the server timed out). z: 1 marks a compressed box; older boxes still open.
const pipe = async (bytes, stream) => new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer());
export async function seal(obj, key) {
  const iv = randomBytes(12); let bytes = enc.encode(JSON.stringify(obj)), z = false;
  if (bytes.length > 2000 && typeof CompressionStream === 'function' && typeof DecompressionStream === 'function') { try { bytes = await pipe(bytes, new CompressionStream('gzip')); z = true; } catch { /* sent uncompressed */ } }
  const ct = await C.subtle.encrypt({ name: 'AES-GCM', iv }, key, bytes);
  return { iv: b64.to(iv), ct: b64.to(ct), ...(z ? { z: 1 } : {}) };
}

export async function open(box, key) {
  const pt = await C.subtle.decrypt({ name: 'AES-GCM', iv: b64.from(box.iv) }, key, b64.from(box.ct));
  return JSON.parse(dec.decode(box.z ? await pipe(new Uint8Array(pt), new DecompressionStream('gzip')) : pt));
}

// Answer-key check: questions ship with a salted hash of the right answer, never the answer.
export function normAnswer(a) {
  return String(a).trim().toLowerCase().replace(/\s+/g, ' ').replace(/[’']/g, "'").replace(/,(?=\d{3}\b)/g, '').replace(/\.$/, '');
}
export async function answerHash(salt, qid, answer) { return sha256(salt + '|' + qid + '|' + normAnswer(answer)); }
