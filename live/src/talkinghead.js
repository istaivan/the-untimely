// talkinghead.js — a talking head from ONE still (v0.82, advisor-portrait style), staged by claude (build-69)
// for muse to land at live/src/talkinghead.js. DOM-only. Text stays exactly as it is (the typewriter is untouched).
//
// What moves, and why it needs no extra art:
//   MOUTH  the lower-face band [mouth[0], mouth[1]] of the still is redrawn stretched by up to `jaw` of the cell
//          height, and everything below it is pushed down by the same amount: a jaw drop, from a single photo.
//   BLINK  the eye band [eyes[0], eyes[1]] is covered by the skin row just above it, stretched down: a lid. Every
//          2.6–5.2 s (deterministic from the speaker's name; no Math.random), 110 ms long.
//   PACE   12 fps on a fixed clock; a frame is repainted only when the mouth step or blink state changes
//          (frameskip), so a held mouth costs nothing.
// The mouth envelope is the speaker's own synth syllable (voices.js voiceFor()[3], seconds per syllable) gated by
// the typewriter: open while letters are arriving, half-open on vowels, shut on spaces and punctuation, eased shut
// in ~0.2 s once the line has finished typing. So the mouth moves at the speed the voice speaks.
// Claudia: if her cast row carries `gif` (her staged 6.9 s performance), the box shows that GIF in an <img> laid over
// the canvas and the warp is skipped; the typewriter and the voice are unchanged.
import { portraitTile, paintPortrait, paintClaudiaHead, hasClaudiaHeads, claudiaHeadRow } from './portraits.js';
import { voiceFor } from './voices.js';
import { drawFace } from './assets.js';
import { CAST } from './story.js';
import { EXTRA_CAST } from './levels.js';

export const FPS = 12;
// Landmarks as fractions of the cell (the primary's contact-sheet framing; per-tile overrides in BANDS[key] once a
// sheet lands). eyeY/mouthY: centre lines; eyeDX: each eye's offset from the centre line; eyeRX/eyeRY: lid size;
// mouthRX: half mouth width; jaw: the largest jaw drop.
export const DEFAULT_BANDS = { eyeY: 0.42, eyeDX: 0.13, eyeRX: 0.085, eyeRY: 0.032, mouthY: 0.68, mouthRX: 0.085, jaw: 0.035 };
export const BANDS = { CLAUDIA: { eyeY: 0.375, eyeDX: 0.115, eyeRX: 0.075, eyeRY: 0.028, mouthY: 0.538, mouthRX: 0.075, jaw: 0.025 } };

const hashOf = (s) => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.codePointAt(0), 16777619); return h >>> 0; };
const VOWEL = /[aeiouyàáâäæèéêëìíîïòóôöøùúûüāēīōūАЕИОУЫЭЮЯаеиоуыэюя]/i;

/** Pure mouth amount 0..1 for time t (s) given the syllable length, the typed count and the line. Exported for tests. */
export function mouthAt(t, beat, typed, line, doneAt) {
  const syl = Math.max(0.05, beat || 0.12);
  const wave = 0.5 - 0.5 * Math.cos((2 * Math.PI * t) / syl);
  if (doneAt != null) return Math.max(0, wave * (1 - (t - doneAt) / 0.2));
  const ch = line ? line[Math.max(0, Math.min(line.length - 1, typed - 1))] : 'a';
  if (!ch || /[\s.,;:!?…—–-]/.test(ch)) return 0.1 * wave;
  return VOWEL.test(ch) ? 0.35 + 0.65 * wave : 0.2 + 0.5 * wave;
}
/** Pure blink state for time t (s): true while the lids are down. Deterministic per speaker. */
export function blinkAt(t, key) {
  const h = hashOf(key), period = 2.6 + (h % 2600) / 1000, phase = ((h >>> 12) % 1000) / 1000 * period;
  return ((t + phase) % period) < 0.11;
}

function layer(W, H) { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; }

/** Paint one frame of `key`'s head into canvas at mouth amount m (0..1) and blink b. Soft-masked, local edits only. */
export function paintHead(canvas, key, m = 0, b = false) {
  const g = canvas.getContext('2d'), W = canvas.width, H = canvas.height;
  g.clearRect(0, 0, W, H);
  if (key === 'CLAUDIA' && hasClaudiaHeads()) return paintClaudiaHead(canvas, b ? 2 : m > 0.18 ? 1 : 0, claudiaHeadRow());
  const tile = portraitTile(key);
  const who = CAST[key] || EXTRA_CAST[key];
  if (tile < 0 || !paintPortrait(canvas, tile)) { if (who) drawFace(g, who.face, 0, 0, W); return false; }
  const B = Object.assign({}, DEFAULT_BANDS, BANDS[key] || {});
  const d = Math.round(B.jaw * H * m);
  if (d > 0) {
    // jaw drop: everything from just above the lip seam down moves by d; blended in with a feathered mask
    const src = layer(W, H); src.getContext('2d').drawImage(canvas, 0, 0);
    const y0 = Math.round((B.mouthY - 0.02) * H);
    const L = layer(W, H), lg = L.getContext('2d');
    lg.drawImage(src, 0, 0);
    lg.drawImage(src, 0, y0, W, H - y0 - d, 0, y0 + d, W, H - y0 - d);
    lg.drawImage(src, 0, y0, W, 1, 0, y0, W, d + 1);
    lg.globalCompositeOperation = 'destination-in';
    const cx = W / 2, rx = W * (B.mouthRX * 2.6), ry = H * 0.2;
    const rg = lg.createRadialGradient(cx, B.mouthY * H, 0, cx, B.mouthY * H, 1);
    rg.addColorStop(0, 'rgba(0,0,0,1)'); rg.addColorStop(0.6, 'rgba(0,0,0,1)'); rg.addColorStop(1, 'rgba(0,0,0,0)');
    lg.setTransform(rx, 0, 0, ry, 0, 0); lg.fillStyle = rg;
    lg.beginPath(); lg.arc(cx / rx, (B.mouthY * H) / ry, 1, 0, Math.PI * 2); lg.fill();
    lg.setTransform(1, 0, 0, 1, 0, 0);
    g.drawImage(L, 0, 0);
    // the parted lips: a soft dark seam, widest in the middle
    const sy = B.mouthY * H + d * 0.5, srx = W * B.mouthRX * (0.75 + 0.25 * m), sry = Math.max(1, d * 0.6);
    const sg = g.createRadialGradient(0, 0, 0, 0, 0, 1);
    sg.addColorStop(0, `rgba(38,10,12,${0.75 * m})`); sg.addColorStop(1, 'rgba(38,10,12,0)');
    g.save(); g.translate(W / 2, sy); g.scale(srx, sry); g.fillStyle = sg; g.beginPath(); g.arc(0, 0, 1, 0, Math.PI * 2); g.fill(); g.restore();
  }
  if (b) {
    // lids: for each eye, the skin just BELOW it (fringes and brows sit above eyes; cheeks are skin on any face),
    // lifted over the eye inside a soft ellipse, with a lash line
    for (const sx of [-1, 1]) {
      const ex = W * (0.5 + sx * B.eyeDX), ey = H * B.eyeY, rx = W * B.eyeRX, ry = H * B.eyeRY;
      const L = layer(W, H), lg = L.getContext('2d');
      lg.drawImage(canvas, ex - rx, ey + ry * 1.7, rx * 2, ry * 1.1, ex - rx, ey - ry * 1.1, rx * 2, ry * 2.2);
      lg.globalCompositeOperation = 'destination-in';
      const rg = lg.createRadialGradient(0, 0, 0, 0, 0, 1);
      rg.addColorStop(0, 'rgba(0,0,0,1)'); rg.addColorStop(0.7, 'rgba(0,0,0,1)'); rg.addColorStop(1, 'rgba(0,0,0,0)');
      lg.save(); lg.translate(ex, ey); lg.scale(rx, ry * 1.15); lg.fillStyle = rg; lg.beginPath(); lg.arc(0, 0, 1, 0, Math.PI * 2); lg.fill(); lg.restore();
      g.drawImage(L, 0, 0);
      g.strokeStyle = 'rgba(45,28,26,0.55)'; g.lineWidth = Math.max(1, W / 140);
      g.beginPath(); g.ellipse(ex, ey + ry * 0.35, rx * 0.8, ry * 0.45, 0, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
    }
  }
  return true;
}

/**
 * Start a talking head on `canvas` for speaker `key`. Returns { typed(n, line), done(), stop() }.
 * talk()/flight() call typed() from the typewriter loop, done() when the line has finished typing, stop() on advance.
 * `opts.auto` (harness/probe) paints one still frame and does no animation at all.
 */
export function startHead(canvas, key, opts = {}) {
  key = String(key || '').toUpperCase();
  const who = CAST[key] || EXTRA_CAST[key] || {};
  const host = canvas.parentElement;
  let img = null;
  if (who.gif && host) {                                    // Claudia's staged performance
    img = document.createElement('img'); img.src = who.gif; img.alt = '';
    img.className = 'talk-gif';
    img.style.cssText = `position:absolute;width:${canvas.offsetWidth || canvas.width}px;height:${canvas.offsetHeight || canvas.height}px;left:${canvas.offsetLeft}px;top:${canvas.offsetTop}px;border-radius:inherit;`;
    host.appendChild(img);
  }
  paintHead(canvas, key, 0, false);
  if (opts.auto || img) return { typed() {}, done() {}, stop() { if (img) img.remove(); }, frames: () => 1 };
  const beat = voiceFor(key)[3];
  const t0 = performance.now() / 1000;
  let typed = 0, line = '', doneAt = null, lastKey = '', painted = 1, stopped = false;
  const tick = () => {
    if (stopped) return;
    const t = performance.now() / 1000 - t0;
    const m = mouthAt(t, beat, typed, line, doneAt);
    const step = Math.round(m * 4), b = blinkAt(t, key);
    const k = step + ':' + b;
    if (k !== lastKey) { paintHead(canvas, key, step / 4, b); lastKey = k; painted++; }   // frameskip
  };
  const timer = setInterval(tick, 1000 / FPS);
  return {
    typed(n, l) { typed = n; line = l; },
    done() { doneAt = performance.now() / 1000 - t0; },
    stop() { stopped = true; clearInterval(timer); paintHead(canvas, key, 0, false); },
    frames: () => painted,
  };
}
