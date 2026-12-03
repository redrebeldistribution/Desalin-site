// Screen sharing during tests. The student is told first and the browser asks permission (and shows its own
// "sharing" indicator). Pictures are taken ONLY while the student is away from the test page, are encrypted
// with the student's key, are visible only to the parent, and are deleted after 30 days.
// Phones and most tablets cannot share their screen from a web page; there the test runs without capture.
export const CAPTURE_DAYS = 30, MAX_CAPTURES = 60, AWAY_EVERY_MS = 10000, AWAY_MAX = 6;

export const captureSupported = () => !!(globalThis.navigator?.mediaDevices?.getDisplayMedia);

export class ScreenWatch {
  constructor() { this.stream = null; this.track = null; this.video = null; this.timer = null; this.onEnded = null; }
  get active() { return !!(this.track && this.track.readyState === 'live'); }
  async start() {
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
    this.stopAway(); let n = 0;
    const shot = async () => { const img = await this.grab(); if (img) await onShot(img, n); n++; if (n < AWAY_MAX) this.timer = setTimeout(shot, AWAY_EVERY_MS); };
    this.timer = setTimeout(shot, 1000);
  }
  stopAway() { clearTimeout(this.timer); this.timer = null; }
  stop() { this.stopAway(); this.stream?.getTracks().forEach((t) => t.stop()); this.stream = this.track = this.video = null; }
}

export function pruneCaptures(caps, now = Date.now()) {
  const cutoff = now - CAPTURE_DAYS * 86400000;
  return caps.filter((c) => new Date(c.at).getTime() >= cutoff).slice(-MAX_CAPTURES);
}
