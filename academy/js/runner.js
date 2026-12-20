// Web Worker for 'code' questions (js/work.js). A worker runs on its own thread, so an endless loop in student code
// cannot freeze the app: the page simply terminates the worker after the time limit. No network from student code.
self.onmessage = (e) => {
  const { code, tests = [] } = e.data || {};
  const out = [], results = [];
  const log = (...a) => out.push(a.map((x) => (typeof x === 'object' ? JSON.stringify(x) : String(x))).join(' '));
  self.console = { log, info: log, warn: log, error: log };
  for (const k of ['fetch', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'importScripts', 'indexedDB', 'caches']) try { self[k] = undefined; } catch { /* read-only in some engines */ }
  try {
    const ev = new Function(String(code) + '\n;return function (__e) { return eval(__e); }')();
    for (const t of tests) {
      let got; try { got = ev(t.expr); } catch (err) { got = 'Error: ' + err.message; }
      const ok = JSON.stringify(got) === JSON.stringify(t.expect);
      results.push({ ok, label: `${t.expr} → ${JSON.stringify(got)}${ok ? '' : `   (expected ${JSON.stringify(t.expect)})`}` });
    }
    postMessage({ ok: results.length > 0 && results.every((r) => r.ok), out: out.join('\n'), results });
  } catch (err) { postMessage({ ok: false, out: out.join('\n'), err: String(err), results }); }
};
