// Screen sharing during tests. The student is told first and the browser asks permission (and shows its own
// "sharing" indicator). Pictures are taken ONLY while the student is away from the test page, are encrypted
// with the student's key, are visible only to the parent, and are deleted after 30 days.
// Phones and most tablets cannot share their screen from a web page; there the test runs without capture.
export const CAPTURE_DAYS = 30, MAX_CAPTURES = 60, AWAY_EVERY_MS = 10000, AWAY_MAX = 6;

// In the Desalin Academy Android app (academy-android/), the app itself captures the screen (Android asks the student
// each time and shows its own recording icon); window.DesalinNative is the app's bridge.
const N = () => globalThis.DesalinNative;
export const isAndroidApp = () => { try { return !!N()?.isApp?.(); } catch { return false; } };
const hooks = (globalThis.__desalinNative ||= {});
export const captureSupported = () => (isAndroidApp() ? !!N().captureAvailable() : !!(globalThis.navigator?.mediaDevices?.getDisplayMedia));

export class ScreenWatch {
  constructor() { this.stream = null; this.track = null; this.video = null; this.timer = null; this.onEnded = null; }
  get active() { return isAndroidApp() ? !!N().captureActive() : !!(this.track && this.track.readyState === 'live'); }
  // Android app: pictures are taken by the app while the student is away; the page collects them on return.
  setLearning(on) { if (isAndroidApp()) N().setLearning(!!on); }
  async start() {
    if (isAndroidApp()) {
      hooks.ended = () => this.onEnded && this.onEnded();
      return new Promise((res) => { hooks.capture = (ok, reason) => { hooks.capture = null; res(ok ? { ok: true, surface: 'monitor' } : { ok: false, reason: reason || 'error' }); }; N().startCapture(); });
    }
    if (!captureSupported()) return { ok: false, reason: 'unsupported' };
    try {
      this.stream = await navigator.mediaDevices.getDisplayMedia({ video: { displaySurface: 'monitor', frameRate: 1 }, audio: false, selfBrowserSurface: 'include', surfaceSwitching: 'exclude', monitorTypeSurfaces: 'include' });
    } catch (e) { return { ok: false, reason: e.name === 'NotAllowedError' ? 'declined' : 'error', detail: e.message }; }
    this.track = this.stream.getVideoTracks()[0];
    const surface = this.track.getSettings?.().displaySurface;
    if (surface && surface !== 'monitor') { this.stop(); return { ok: false, reason: 'not-entire-screen', surface }; }
    this.track.addEventListener('ended', () => this.onEnded && this.onEnded());
    this.video = document.createElement('video'); this.video.muted = true; this.video.playsInline = true; this.video.srcObject = this.stream;
    await this.video.play().catch(() => {});
    return { ok: true, surface: surface || 'unknown' };
  }
  async grab(maxW = 960) {
    if (!this.active) return null;
    let bmp = null;
    try { if (globalThis.ImageCapture) bmp = await new ImageCapture(this.track).grabFrame(); } catch { bmp = null; }
    const src = bmp || this.video, w0 = bmp ? bmp.width : this.video.videoWidth, h0 = bmp ? bmp.height : this.video.videoHeight;
    if (!w0 || !h0) return null;
    const scale = Math.min(1, maxW / w0), c = document.createElement('canvas');
    c.width = Math.round(w0 * scale); c.height = Math.round(h0 * scale);
    c.getContext('2d').drawImage(src, 0, 0, c.width, c.height);
    return c.toDataURL('image/jpeg', 0.6);
  }
  // while away: one picture after ~1 s, then every 10 s, at most 6
  startAway(onShot) {
    if (isAndroidApp()) { this.onShot = onShot; return; }
    this.stopAway(); let n = 0;
    const shot = async () => { const img = await this.grab(); if (img) await onShot(img, n); n++; if (n < AWAY_MAX) this.timer = setTimeout(shot, AWAY_EVERY_MS); };
    this.timer = setTimeout(shot, 1000);
  }
  stopAway() {
    clearTimeout(this.timer); this.timer = null;
    if (isAndroidApp()) {   // collect what the app took while the student was away
      let shots = []; try { shots = JSON.parse(N().takeShots() || '[]'); } catch { shots = []; }
      const cb = this.onShot; this.onShot = null; this.collected = cb ? shots.length : 0;
      // one after another: each save reads and rewrites the stored list
      if (cb) shots.reduce((p, x, k) => p.then(() => cb(x.img, k, x.at)), Promise.resolve()).catch(() => {});
    }
  }
  stop() {
    this.stopAway();
    if (isAndroidApp()) { try { N().setLearning(false); if (N().captureActive()) N().stopCapture(); } catch { /* app closing */ } return; }
    this.stream?.getTracks().forEach((t) => t.stop()); this.stream = this.track = this.video = null;
  }
}

// The same encrypted list also holds the student's artwork photos (kind 'art', owner Dec 15 2026): those are kept
// (the last MAX_ART), not deleted after 30 days like screen captures.
// It also holds the recordings of spoken answers in French and Spanish (kind 'voice', Dec 21 2026): the last MAX_VOICE,
// deleted after 30 days like screen captures.
export const MAX_ART = 40, MAX_VOICE = 12;
export function pruneCaptures(caps, now = Date.now()) {
  const cutoff = now - CAPTURE_DAYS * 86400000, recent = (c) => new Date(c.at).getTime() >= cutoff;
  const art = caps.filter((c) => c.kind === 'art').slice(-MAX_ART), voice = caps.filter((c) => c.kind === 'voice' && recent(c)).slice(-MAX_VOICE);
  return art.concat(voice, caps.filter((c) => c.kind !== 'art' && c.kind !== 'voice' && recent(c)).slice(-MAX_CAPTURES)).sort((a, b) => (a.at < b.at ? -1 : 1));
}
/** A photo shrunk for storage: longest side 1000 px, JPEG (about 60–150 KB). */
export function shrinkPhoto(file, max = 1000) {
  return new Promise((res, rej) => {
    const url = URL.createObjectURL(file), img = new Image();
    img.onload = () => { const k = Math.min(1, max / Math.max(img.width, img.height)), c = document.createElement('canvas');
      c.width = Math.round(img.width * k); c.height = Math.round(img.height * k); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url); res(c.toDataURL('image/jpeg', 0.72)); };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('not an image')); };
    img.src = url;
  });
}
