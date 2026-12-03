// Onboarding answers → student settings. Every setting is derived from an answer; nothing is typed by an adult.
export function visibleSteps(steps, answers) {
  return steps.filter((s) => !s.if || Object.entries(s.if).every(([k, v]) => [].concat(answers[k] || []).includes(v)));
}

export function validateStep(step, val) {
  if (step.type === 'text') return typeof val === 'string' && val.trim().length > 0 && val.trim().length <= (step.max || 60);
  if (step.type === 'one') return step.opts.some(([v]) => v === val) || (step.other && typeof val === 'string' && val.trim().length > 0);
  if (step.type === 'many') return Array.isArray(val) && val.length >= (step.min || 1) && val.every((v) => step.opts.some(([o]) => o === v));
  return false;
}

// Which AI tools will actually run on this hardware (Module 5 "free toolkit chosen from hardware").
export function toolTier(a) {
  const pc = (a.devices || []).some((d) => ['win', 'mac', 'linux'].includes(d));
  const ram = a.ram || 'unknown';
  if (!pc) return { tier: 'mobile', reason: 'no desktop computer: phone/tablet apps and browser tools; heavy AI runs in free Google Colab when online' };
  if (ram === '16+' && a.gpu === 'yes') return { tier: 'local-gpu', reason: '16 GB+ RAM and a graphics card: Whisper, Piper and Stable Diffusion/ComfyUI can run locally' };
  if (ram === '8-16' || ram === '16+') return { tier: 'local-cpu', reason: '8 GB+ RAM: Whisper (small models), Piper TTS, Kdenlive/DaVinci Resolve run locally; image models via Colab' };
  if (ram === 'unknown') return { tier: 'unknown', reason: 'RAM unknown: start with browser tools; a parent can check RAM and update this answer' };
  return { tier: 'light', reason: 'under 8 GB RAM: Kdenlive, Audacity, Piper TTS; heavier AI via Google Colab' };
}

const SELF = ['pre-A1', 'A1 (self-rated)', 'A2 (self-rated)', 'B1+ (self-rated)'];
export function settingsFromAnswers(a) {
  const days = (a.days || []).map(Number).sort();
  return {
    grade: a.grade, ageRange: a.ageRange, country: a.country, homeLangs: a.homeLangs || [], uiLang: a.uiLang || 'en',
    schedule: { days, hoursPerDay: Number(a.hours), bestTime: a.bestTime },
    devices: a.devices || [], internet: a.internet,
    hardware: { ram: a.ram, gpu: a.gpu, ...toolTier(a) },
    offlineFirst: a.internet === 'some' || a.internet === 'rare',
    languages: {
      french: (a.learnLangs || []).includes('fr') ? { track: true, self: SELF[+a.frSelf || 0], confirmed: null } : { track: false },
      spanish: (a.learnLangs || []).includes('es') ? { track: true, self: SELF[+a.esSelf || 0], confirmed: null } : { track: false },
      kreyol: { heritage: (a.homeLangs || []).includes('ht') || (a.learnLangs || []).includes('ht') },
      english: { track: true },
    },
    source: 'onboarding', at: new Date().toISOString(),
  };
}
