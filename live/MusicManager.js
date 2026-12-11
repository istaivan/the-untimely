// MusicManager.js — THE UNTIMELY's music bar (borrowed from The Belated, which borrowed it from Riders of
// the Nine Planes: see live/src/borrowed.js, apparatus 4). 75 instrumental tracks by Douglas P. Stoothoff
// (Opus), each with its five streaming links (a lookup from DPS_MUSIC_MASTER.txt, never a guess), and a
// public-domain MIDI cabinet curated by era: in Episode I the cabinet plays antiquity and chant, in II the
// Renaissance to Babbage, in III the Romantics to the space age (tools/fetch_midis.py).
import { MUSIC_DB } from './src/musicdb.js';
import { MIDI_DB } from './src/mididb.js';
import { MidiSynth } from './src/midisynth.js';

const SERVICES = [['spotify', 'SPOTIFY', '#1ed760'], ['soundcloud', 'SOUNDCLOUD', '#ff6a1a'], ['tidal', 'TIDAL', '#29e3ff'], ['amazon', 'AMAZON', '#3f8cff'], ['apple', 'APPLE', '#ff3b5c']];
const CONTEXT = {
  title: { fixed: ['title'], bed: '' },
  crawl: { fixed: ['crawl'], bed: '' },
  ep1: { fixed: [], bed: 'ep1', midi: 1 },
  ep2: { fixed: [], bed: 'ep1', midi: 1 },
  ep3: { fixed: [], bed: 'ep1', midi: 1 },
  ep4: { fixed: [], bed: 'ep2', midi: 2 },
  ep5: { fixed: [], bed: 'ep2', midi: 2 },
  ep6: { fixed: [], bed: 'ep2', midi: 2 },
  ep7: { fixed: [], bed: 'ep3', midi: 3 },
  ep8: { fixed: [], bed: 'ep3', midi: 3 },
  ep9: { fixed: [], bed: 'ep3', midi: 3 },
  chronicle: { fixed: ['chronicle'], bed: '' },
  sigma: { fixed: ['sigma'], bed: '', midi: 1 },
  kept: { fixed: ['kept'], bed: '' },
  lost: { fixed: ['lost'], bed: '' },
  ending: { fixed: ['ending', 'credits'], bed: '' },
};
const PRESET = { lyre: 'golden_record_keys', keys: 'golden_record_keys', koto: 'golden_record_keys', organum: 'brandenburg_moog', brandenburg: 'brandenburg_moog', waltz: 'waltz_moog', planets: 'planets_moog' };

export class MusicManager {
  constructor(el) {
    this.el = el;
    this.tracks = MUSIC_DB.filter((t) => !t.isMidi);
    this.midiTracks = MIDI_DB || [];
    this.byId = Object.fromEntries(this.tracks.map((t) => [t.id, t]));
    this.audio = new Audio();
    this.audio.preload = 'auto';
    this.audio.volume = 0.55;
    this.midiMode = false;
    this.midiSynth = null;
    this.midiIdx = 0;
    this.ctx = null;
    this.pool = [];
    this.idx = 0;
    this.cur = null;
    this.enabled = true;
    this.started = false;
    this.shuffled = false;
    this.opus = !!(this.audio.canPlayType && this.audio.canPlayType('audio/ogg; codecs="opus"'));
    // Rough-and-ready MIDI equaliser: tap the synth's master on its own context (v0.71).
    this.midiAnalyser = null;
    MidiSynth.setAnalyserSink((ctx, master) => {
      const an = ctx.createAnalyser();
      an.fftSize = 256; an.smoothingTimeConstant = 0.72;
      master.connect(an);
      this.midiAnalyser = an;
    });
    this.audio.addEventListener('ended', () => this.next(true));
    this.audio.addEventListener('error', () => { if (this.started) setTimeout(() => this.next(true), 400); });
    this.build();
  }
  build() {
    const el = this.el;
    if (!el) return;
    el.innerHTML = '';
    const mk = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
    this.bPrev = mk('button', '', '⏮'); this.bPrev.type = 'button'; this.bPrev.tabIndex = -1; this.bPrev.title = 'Previous track';
    this.bPlay = mk('button', '', '⏯'); this.bPlay.type = 'button'; this.bPlay.tabIndex = -1; this.bPlay.title = 'Play / Pause music (M)';
    this.bNext = mk('button', '', '⏭'); this.bNext.type = 'button'; this.bNext.tabIndex = -1; this.bNext.title = 'Next track';
    this.bShuffle = mk('button', '', '⇄'); this.bShuffle.id = 'music-shuffle'; this.bShuffle.type = 'button'; this.bShuffle.tabIndex = -1;
    this.bShuffle.title = 'Shuffle — full random track across the whole catalogue (Shift+M)';
    this.bCabinet = mk('button', '', 'MIDI CABINET'); this.bCabinet.type = 'button'; this.bCabinet.tabIndex = -1; this.bCabinet.title = 'Toggle the 75 Douglas P. Stoothoff tracks / the public-domain MIDI cabinet of this era';
    this.title = mk('div', 't', this.opus ? '♪ the soundtrack starts with the game' : '♪ this browser cannot play Ogg Opus; the game is silent here');
    this.vol = mk('input'); this.vol.type = 'range'; this.vol.min = 0; this.vol.max = 100; this.vol.value = 55; this.vol.title = 'Music volume';
    this.vol.addEventListener('input', () => {
      const v = this.vol.value / 100;
      this.audio.volume = v;
      if (this.midiSynth) this.midiSynth.setVolume(v);
    });
    this.bPrev.addEventListener('click', () => this.prev());
    this.bNext.addEventListener('click', () => this.next());
    this.bPlay.addEventListener('click', () => this.toggle());
    this.bShuffle.addEventListener('click', () => this.shuffle());
    this.bCabinet.addEventListener('click', () => this.toggleCabinet());
    // the sound-test spectrum: a live analyser on the Opus element (idle shimmer otherwise)
    this.spec = mk('canvas', 'spec'); this.spec.width = 132; this.spec.height = 26;
    this.spec.title = 'Now playing, visibly';
    el.append(this.bPrev, this.bPlay, this.bNext, this.bShuffle, this.bCabinet, this.title, this.spec, this.vol);
    this.peaks = new Array(24).fill(0);
    const bins = new Uint8Array(128); // both 256-point analysers return 128 frequency bins
    const drawSpec = () => {
      requestAnimationFrame(drawSpec);
      const g = this.spec && this.spec.getContext('2d'); if (!g) return;
      const W = 132, H = 26, N = 24, bw = W / N;
      g.clearRect(0, 0, W, H);
      let data = null;
      const src = this.midiMode ? this.midiAnalyser : (!this.audio.paused ? this.analyser : null);
      if (src) { src.getByteFrequencyData(bins); data = bins; }
      const now = performance.now() / 1000;
      for (let i = 0; i < N; i++) {
        let v;
        // roughly log-spaced across the audible note range (~340 Hz to ~12 kHz of the FFT bins)
        if (data) { const lo = 2, hi = Math.min(data.length - 1, 70); v = data[Math.floor(lo * Math.pow(hi / lo, i / (N - 1)))] / 255; }
        else v = 0.06 + 0.05 * (0.5 + 0.5 * Math.sin(now * 1.7 + i * 0.55));
        this.peaks[i] = Math.max(v, (this.peaks[i] || 0) - 0.012);
        const h = Math.max(1, v * (H - 4));
        g.fillStyle = i % 6 === 5 ? '#8ce6ff' : '#d9a441';
        g.fillRect(i * bw + 1, H - h, bw - 2, h);
        g.fillStyle = '#efe2c0'; g.fillRect(i * bw + 1, H - Math.max(1, this.peaks[i] * (H - 4)) - 2, bw - 2, 2);
      }
    };
    requestAnimationFrame(drawSpec);
    this.svc = {};
    for (const [k, label, color] of SERVICES) {
      const b = mk('button', 'svc', label); b.style.setProperty('--lamp', color); b.title = 'Listen on ' + label;
      b.addEventListener('click', () => this.open(k, label));
      el.append(b); this.svc[k] = b;
    }
  }
  poolFor(ctx) {
    const c = CONTEXT[ctx] || CONTEXT.title;
    const out = [];
    for (const f of c.fixed) if (this.byId[f]) out.push(this.byId[f]);
    const bed = this.tracks.filter((t) => t.day === c.bed && c.bed);
    const general = this.tracks.filter((t) => !t.day && !Object.values(CONTEXT).some((x) => x.fixed.includes(t.id)));
    out.push(...bed);
    if (out.length < 4) out.push(...general);
    return out;
  }
  eraMidis() {
    const c = CONTEXT[this.ctx] || {};
    const era = c.midi || this.lastEra || 2;
    this.lastEra = era;
    const list = (MIDI_DB || []).filter((t) => t.ep === era);
    return list.length ? list : (MIDI_DB || []);
  }
  setContext(ctx, force = false) {
    if (ctx === this.ctx && !force) return;
    this.ctx = ctx;
    if (this.midiMode) { this.midiTracks = this.eraMidis(); this.midiIdx = 0; if (this.started && this.enabled) this.playMidi(this.midiTracks[0]); return; }
    this.pool = this.poolFor(ctx);
    this.idx = 0;
    if (this.started && this.enabled) this.play(this.pool[0]);
    else if (this.pool[0]) { this.cur = this.pool[0]; this.label(); }   // name what this scene plays, even before it starts
  }
  ensureAnalyser() {
    if (this.actx || !this.opus) { if (this.actx && this.actx.resume) this.actx.resume().catch(() => {}); return; }
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      this.actx = new Ctx();
      const src = this.actx.createMediaElementSource(this.audio);
      this.analyser = this.actx.createAnalyser();
      this.analyser.fftSize = 256; this.analyser.smoothingTimeConstant = 0.72;
      src.connect(this.analyser); this.analyser.connect(this.actx.destination);
    } catch (_) { this.analyser = null; }
  }
  start() { this.started = true; this.ensureAnalyser(); if (this.enabled && this.pool.length && this.audio.paused) this.play(this.pool[this.idx] || this.pool[0]); }
  stopMidi() {
    if (this.midiSynth) { try { this.midiSynth.stop(); } catch (_) {} this.midiSynth = null; }
    this.midiAnalyser = null;
  }
  toggleCabinet() {
    this.midiMode = !this.midiMode;
    if (this.midiMode) { this.midiTracks = this.eraMidis(); this.midiIdx = 0; }
    if (this.bCabinet) this.bCabinet.textContent = this.midiMode ? 'OPUS 75' : 'MIDI CABINET';
    if (this.midiMode) {
      this.audio.pause();
      if (this.midiTracks.length) this.playMidi(this.midiTracks[this.midiIdx]);
    } else {
      this.stopMidi();
      if (this.pool.length) this.play(this.pool[this.idx] || this.pool[0]);
    }
  }
  playMidi(t) {
    if (!t) return;
    this.stopMidi();
    this.audio.pause();
    this.cur = t;
    this.label();
    if (!this.enabled) return;
    this.midiSynth = new MidiSynth(t.id, t.file, this.audio.volume, 1.0, 'merge', null, PRESET[t.preset] || t.preset || 'golden_record_keys');
    this.midiSynth.play();
  }
  play(t) {
    if (!t) return;
    if (t.isMidi) { this.playMidi(t); return; }
    this.stopMidi();
    this.cur = t;
    this.audio.src = t.file;
    this.label();
    if (!this.enabled || !this.opus) return;
    this.ensureAnalyser();
    const p = this.audio.play();
    if (p && p.catch) p.catch(() => {});
  }
  label() {
    const t = this.cur;
    if (!t || !this.title) return;
    this.title.innerHTML = '';
    if (t.isMidi) {
      const name = document.createTextNode(`♪ [MIDI ${this.midiIdx + 1}/${this.midiTracks.length}] ${t.title} — ${t.composer || ''}`);
      const sm = document.createElement('small'); sm.textContent = ' · ' + (t.licence || 'public domain');
      this.title.append(name, sm);
      for (const [k] of SERVICES) this.svc[k].disabled = true;
      return;
    }
    const name = document.createTextNode('♪ ' + t.title.replace(/\s*\((Mastered|v\d)[^)]*\)/gi, '').replace(/ submission for .*/i, ''));
    const sm = document.createElement('small'); sm.textContent = 'Douglas P. Stoothoff · ' + (t.album || '') + (t.year ? ' · ' + t.year : '') + (t.serial ? ' · cat. ' + t.serial + (t.suffix || '') : '');
    this.title.append(name, sm);
    for (const [k] of SERVICES) this.svc[k].disabled = !(t.urls && t.urls[k]);
  }
  toggle() {
    if (this.midiMode) {
      if (this.midiSynth) { this.stopMidi(); this.enabled = false; }
      else { this.enabled = true; this.started = true; this.playMidi(this.midiTracks[this.midiIdx]); }
      return;
    }
    if (this.audio.paused) { this.enabled = true; this.started = true; if (!this.audio.src || !this.cur) this.play(this.cur || this.pool[0]); else this.audio.play().catch(() => {}); }
    else { this.audio.pause(); this.enabled = false; }
  }
  setEnabled(on) { this.enabled = on; if (!on) { this.audio.pause(); this.stopMidi(); } else if (this.midiMode) this.playMidi(this.midiTracks[this.midiIdx]); else this.start(); }
  next(auto = false) {
    if (auto && this.shuffled) { this.shuffle(); return; }
    if (this.midiMode && this.midiTracks.length) { this.midiIdx = (this.midiIdx + 1) % this.midiTracks.length; this.playMidi(this.midiTracks[this.midiIdx]); return; }
    if (!this.pool.length) return; this.idx = (this.idx + 1) % this.pool.length; this.play(this.pool[this.idx]);
  }
  prev() {
    if (this.midiMode && this.midiTracks.length) { this.midiIdx = (this.midiIdx - 1 + this.midiTracks.length) % this.midiTracks.length; this.playMidi(this.midiTracks[this.midiIdx]); return; }
    if (!this.pool.length) return; this.idx = (this.idx - 1 + this.pool.length) % this.pool.length; this.play(this.pool[this.idx]);
  }
  shuffle() {
    this.shuffled = true;
    this.started = true;
    this.enabled = true;
    if (this.bShuffle) this.bShuffle.classList.add('on');
    if (this.midiMode) {
      const all = (MIDI_DB || []).length ? MIDI_DB : this.midiTracks;
      if (!all.length) return;
      this.midiTracks = all;
      let pick = Math.floor(Math.random() * all.length);
      if (all.length > 1 && this.cur && all[pick].id === this.cur.id) pick = (pick + 1 + Math.floor(Math.random() * (all.length - 1))) % all.length;
      this.midiIdx = pick;
      this.playMidi(all[pick]);
      return;
    }
    const all = this.tracks;
    if (!all.length) return;
    let pick = Math.floor(Math.random() * all.length);
    if (all.length > 1 && this.cur && all[pick].id === this.cur.id) pick = (pick + 1 + Math.floor(Math.random() * (all.length - 1))) % all.length;
    const t = all[pick];
    const inPool = this.pool.indexOf(t);
    if (inPool >= 0) this.idx = inPool;
    this.play(t);
  }
  open(k, label) {
    const t = this.cur;
    const url = t && t.urls && t.urls[k];
    if (!url) return;
    if (window.dpsDesktop && window.dpsDesktop.openListen) window.dpsDesktop.openListen(url, label);
    else window.open(url, '_blank', 'noopener');
  }
  report() { return { tracks: this.tracks.length, midiTracks: (MIDI_DB || []).length, links: this.tracks.filter((t) => SERVICES.every(([k]) => t.urls && /^https?:/.test(t.urls[k] || ''))).length, opus: this.opus, ctx: this.ctx, cur: this.cur && this.cur.id }; }
}
