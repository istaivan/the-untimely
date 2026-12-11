// sfx.js — every sound effect is synthesised (WebAudio), so nothing here is a file to license.
// v1.05: Sacred Choir Formant Vox (aah-uuuh-ahhhh), 4 distinct faction space-shooter weapon SFX,
// hidden-secret proximity sonar pings, and bespoke hidden/easter-egg event noises.
import { speak, stopVoice } from './voices.js';
let ctx = null, master = null, muted = false;
export function audio() {
  if (!ctx) {
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); master = ctx.createGain(); master.gain.value = 0.35; master.connect(ctx.destination); } catch (_) { ctx = null; }
  }
  if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
  return ctx;
}
export function setMuted(m) { muted = m; if (m) { stopRecordedVoice(); if (ctx) stopVoice(ctx.currentTime); } if (master) master.gain.value = m ? 0 : 0.35; }
function tone(freq, dur, type = 'sine', vol = 0.3, slide = 0, delay = 0) {
  const a = audio(); if (!a || muted) return;
  const t0 = a.currentTime + delay;
  const o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t0);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, freq + slide), t0 + dur);
  g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g); g.connect(master); o.start(t0); o.stop(t0 + dur + 0.02);
}

// Formant-filtered vowel choir note: morphs AAH -> UUUH -> AHHHH like medieval sacred polyphony!
function voxNote(freq, dur, vowel = 'aah', vol = 0.14, delay = 0) {
  const a = audio(); if (!a || muted) return;
  const t0 = a.currentTime + delay;
  const formants = vowel === 'uuuh' ? [320, 870, 2240] : vowel === 'ohhh' ? [500, 900, 2400] : [730, 1090, 2440];
  const env = a.createGain();
  env.gain.setValueAtTime(0.0001, t0);
  env.gain.linearRampToValueAtTime(vol, t0 + 0.045);
  env.gain.setValueAtTime(vol * 0.85, t0 + dur * 0.65);
  env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  env.connect(master);

  // Dual detuned sawtooth choral voices routed through 3 parallel vowel formant bandpass filters
  for (const det of [-6, 6]) {
    const o = a.createOscillator();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(freq, t0);
    o.detune.setValueAtTime(det, t0);
    for (let i = 0; i < formants.length; i++) {
      const f = a.createBiquadFilter();
      f.type = 'bandpass';
      f.frequency.setValueAtTime(formants[i], t0);
      f.Q.setValueAtTime(i === 0 ? 5.5 : 8.0, t0);
      const fg = a.createGain();
      fg.gain.value = i === 0 ? 0.9 : i === 1 ? 0.55 : 0.25;
      o.connect(f); f.connect(fg); fg.connect(env);
    }
    o.start(t0); o.stop(t0 + dur + 0.03);
  }
}

// Non-infringing ascending sacred choir cadences ("aah — uuuh — ahhhh") per event tier
const CHOIR_TIERS = {
  delivery:   [[293.66, 'aah', 0.18, 0.00], [369.99, 'uuuh', 0.20, 0.14], [440.00, 'aah', 0.42, 0.30]],
  time_bonus: [[329.63, 'aah', 0.16, 0.00], [415.30, 'uuuh', 0.18, 0.12], [493.88, 'aah', 0.22, 0.25], [659.25, 'aah', 0.46, 0.40]],
  secret:     [[261.63, 'aah', 0.18, 0.00], [329.63, 'uuuh', 0.20, 0.14], [392.00, 'ohhh', 0.20, 0.29], [523.25, 'aah', 0.48, 0.44]],
  fauna:      [[349.23, 'aah', 0.16, 0.00], [440.00, 'uuuh', 0.18, 0.13], [523.25, 'aah', 0.38, 0.27]],
  easter_egg: [[246.94, 'aah', 0.18, 0.00], [329.63, 'uuuh', 0.20, 0.14], [440.00, 'ohhh', 0.22, 0.29], [587.33, 'aah', 0.50, 0.45]],
  skim:       [[220.00, 'uuuh', 0.22, 0.00], [293.66, 'ohhh', 0.22, 0.16], [440.00, 'aah', 0.46, 0.34]],
  fluster:    [[392.00, 'aah', 0.14, 0.00], [493.88, 'uuuh', 0.24, 0.11]],
};

const voiceCache = {};
let activeVoice = null, activeQueue = [], activeIndex = 0, voiceSeq = 0;
function voiceEl(id, who) {
  const key = (who || 'claudia').toLowerCase() + '/' + id;
  if (!(key in voiceCache)) { const a = new Audio(`assets/voice/${key}.opus`); a.preload = 'auto'; voiceCache[key] = a; }
  return voiceCache[key];
}
function voiceParts(id) { return String(id || '').split('+').map((s) => s.trim()).filter(Boolean); }
function stopRecordedVoice() {
  voiceSeq++;
  for (const a of activeQueue) { try { a.onended = null; a.pause(); } catch (_) { /* already gone */ } }
  if (activeVoice && !activeQueue.includes(activeVoice)) { try { activeVoice.onended = null; activeVoice.pause(); } catch (_) { /* already gone */ } }
  activeVoice = null; activeQueue = []; activeIndex = 0;
}
export const sfx = {
  voiceEl,   // test hook: smoke asserts a voiced line plays on first occurrence
  warmVoice(ids) {
    for (const e of ids || []) {
      const [id, who] = Array.isArray(e) ? e : [e];
      for (const part of voiceParts(id)) try { voiceEl(part, who).load(); } catch (_) { /* synth fallback */ }
    }
  },
  // Recorded lines (Douglas Suno packs, dropped in by id per speaker) take precedence over synth.
  // An id may chain sentence pieces with '+': "hello+clock" plays both, in order, as one line.
  voiceLine(id, who, onFail) {
    if (muted || !id) return false;
    stopRecordedVoice();
    const seq = voiceSeq;
    const parts = voiceParts(id);
    if (!parts.length) return false;
    const els = parts.map((part) => voiceEl(part, who));
    if (els.some((a) => !a || a.error)) return false;
    activeQueue = els; activeIndex = 0;
    const fail = () => { if (seq !== voiceSeq) return; stopRecordedVoice(); if (onFail) onFail(); };
    const playNext = () => {
      if (seq !== voiceSeq) return;
      if (activeIndex >= els.length) { activeVoice = null; activeQueue = []; return; }
      const a = els[activeIndex++];
      activeVoice = a;
      a.onended = () => { if (seq === voiceSeq) playNext(); };
      try {
        a.currentTime = 0;
        const p = a.play();
        if (p && p.catch) p.catch(fail);
      } catch (_) { fail(); }
    };
    playNext();
    return seq === voiceSeq;
  },
  voiceRemainingMs(id, who) {
    const els = activeQueue.length ? activeQueue : voiceParts(id).map((part) => voiceEl(part, who));
    if (!els.length) return 0;
    let ms = 0;
    for (let i = Math.max(0, activeIndex - 1); i < els.length; i++) {
      const a = els[i], d = a && a.duration;
      if (!Number.isFinite(d) || d <= 0) return 0;
      ms += Math.max(0, d - (i === activeIndex - 1 ? (a.currentTime || 0) : 0)) * 1000;
    }
    return ms;
  },
  talk(who, text) { if (!muted) speak(audio(), master, who, text); },
  endTalk() { stopRecordedVoice(); if (ctx) stopVoice(ctx.currentTime); },
  // 4 distinct space-shooter weapon sounds per faction:
  retort() { tone(880, 0.11, 'sawtooth', 0.14, -460); tone(1320, 0.08, 'triangle', 0.09, -520, 0.02); },
  cutterZap() { tone(540, 0.14, 'square', 0.11, -310); tone(410, 0.10, 'sawtooth', 0.07, -180, 0.03); },
  lateRail() { tone(165, 0.22, 'sawtooth', 0.15, -90); tone(330, 0.14, 'triangle', 0.09, -140, 0.02); },
  policePhaser() { tone(920, 0.09, 'square', 0.10, 260); tone(1180, 0.09, 'square', 0.10, -260, 0.09); },

  // Sacred choir vox fanfare ("aah — uuuh — ahhhh")
  choirHalo(tier = 'delivery') {
    const seq = CHOIR_TIERS[tier] || CHOIR_TIERS.delivery;
    for (const [f, v, d, dl] of seq) voxNote(f, d, v, 0.13, dl);
  },

  // Hidden-secret proximity sonar shimmer (closeness in 0..1 -> pitch rises as you approach!)
  secretPing(closeness = 0.5) {
    const c = Math.max(0, Math.min(1, closeness));
    const base = 740 + c * 620;
    tone(base, 0.14, 'sine', 0.06 + c * 0.06, 80);
    tone(base * 1.5, 0.10, 'triangle', 0.03 + c * 0.04, 40, 0.05);
  },

  // Bespoke hidden / easter-egg event sounds
  eventSound(kind = 'secret') {
    switch (kind) {
      case 'abider': [220, 277, 330].forEach((f, i) => tone(f, 0.22, 'triangle', 0.10, 0, i * 0.08)); break;
      case 'cipher': [660, 495, 742, 990].forEach((f, i) => tone(f, 0.08, 'square', 0.07, 0, i * 0.05)); break;
      case 'fauna':  [523, 659, 880].forEach((f, i) => tone(f, 0.12, 'sine', 0.11, 60, i * 0.06)); break;
      case 'police': tone(780, 0.14, 'sawtooth', 0.09, 240); tone(1020, 0.14, 'sawtooth', 0.09, -240, 0.14); break;
      case 'time_bonus': [587, 740, 880, 1175].forEach((f, i) => tone(f, 0.11, 'triangle', 0.10, 0, i * 0.05)); break;
      default: [440, 554, 659, 880].forEach((f, i) => tone(f, 0.14, 'sine', 0.10, 0, i * 0.06)); break;
    }
  },

  fluster() { tone(320, 0.18, 'square', 0.08, -120); tone(240, 0.22, 'square', 0.06, -80, 0.08); },
  convert() { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.16, 'triangle', 0.12, 0, i * 0.07)); },
  hit() { tone(140, 0.3, 'sawtooth', 0.2, -80); },
  objective() { [392, 523, 659].forEach((f, i) => tone(f, 0.22, 'sine', 0.16, 0, i * 0.09)); },
  late() { tone(330, 0.35, 'triangle', 0.15, -110); },
  codex() { tone(1318, 0.12, 'sine', 0.08); tone(1760, 0.16, 'sine', 0.06, 0, 0.06); },
  zone(late) { late ? tone(220, 0.5, 'sine', 0.14, -60) : tone(440, 0.4, 'sine', 0.12, 120); },
  warn() { tone(880, 0.07, 'square', 0.05); },
  drum() { tone(110, 0.5, 'triangle', 0.22, 60); tone(165, 0.5, 'triangle', 0.12, 90, 0.05); },
  click() { tone(1200, 0.03, 'square', 0.04); },
  dead() { tone(220, 1.6, 'sawtooth', 0.2, -200); },
};

// THE UNTIMELY's board cues (apparatus 3: added to the borrowed sfx.js). Every one synthesised.
const CUES = {
  spawn: () => { tone(196, 0.18, 'triangle', 0.07, -40); },
  copy: () => { [660, 880, 1320].forEach((f, i) => tone(f, 0.09, 'triangle', 0.08, 0, i * 0.04)); },
  pick: () => { tone(740, 0.08, 'sine', 0.08, 120); },
  prebut: () => { sfx.choirHalo('fluster'); tone(1480, 0.06, 'square', 0.04, -600); },
  retort: () => { sfx.retort(); },
  bump: () => { tone(110, 0.16, 'square', 0.12, -40); },
  shove: () => { tone(160, 0.12, 'sawtooth', 0.1, 80); },
  swept: () => { tone(420, 0.5, 'sine', 0.1, -360); },
  convert: () => { sfx.convert(); sfx.choirHalo('secret'); },
  strike: () => { sfx.cutterZap(); },
  zap: () => { sfx.policePhaser(); },
  blast: () => { sfx.lateRail(); tone(90, 0.5, 'sawtooth', 0.16, -40, 0.05); },
  erase: () => { tone(300, 0.35, 'sawtooth', 0.12, -240); },
  slop: () => { [520, 390, 260].forEach((f, i) => tone(f, 0.12, 'square', 0.06, 0, i * 0.06)); },
  hurt: () => { sfx.hit(); },
  expire: () => { tone(330, 0.6, 'triangle', 0.12, -200); },
  respawn: () => { [523, 784, 1046, 1568].forEach((f, i) => tone(f, 0.14, 'sine', 0.09, 0, i * 0.05)); sfx.choirHalo('easter_egg'); },
  win: () => { sfx.choirHalo('time_bonus'); },
  lose: () => { sfx.dead(); },
  turn: () => { tone(220, 0.08, 'triangle', 0.08); tone(330, 0.1, 'triangle', 0.08, 0, 0.06); },
};
export const CUE_LOG = [];
export function cue(name) {
  if (typeof window !== 'undefined' && window.__untimelyCueLog) CUE_LOG.push({ t: performance.now(), name });
  const f = CUES[name]; if (f) f();
}
