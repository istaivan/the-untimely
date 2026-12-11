// photoscene.js — the PhotoScene cutscene player (v0.82), staged by claude (build-69) for muse to land at
// live/src/photoscene.js. DOM-only. Plays a photographic cutscene by id, in this order of preference:
//   1. a Douglas drop-in video  assets/scenes/<id>.webm   (SlopCannon or any render; same id, nothing else changes)
//   2. a frameskipped strip      assets/scenes/<id>.webp   (N frames side by side, played at `fps`, looped or once)
//   3. nothing                   (the scene's captions still play over the usual backdrop; never a broken box)
// Captions are the house conversation lines [speaker, text]; the caller passes them in (FLIGHTS-style data).
// Harness discipline: opts.auto (UI.auto / probe / autopilot) shows one frame for a moment and returns, muted.
//
// Data, one row per scene (proposed home: story.js PHOTO_SCENES, ids stable so a .webm can replace a strip later):
//   { id: 'claudia-1812', frames: 8, fps: 6, w: 640, h: 360, loop: true, title: [...], lines: [[k, text], ...] }

export const PHOTO_SCENES_DIR = 'assets/scenes/';

async function exists(url) {
  try { const r = await fetch(url, { method: 'HEAD' }); return r.ok; } catch (_) { return false; }
}

/**
 * Mount a scene into `host` (a positioned element). Returns { kind, stop(), frameAt(t) } once the media is ready.
 * kind is 'webm', 'strip' or 'none'.
 */
export async function mountPhotoScene(host, S, opts = {}) {
  const w = S.w || 640, h = S.h || 360;
  if (!opts.noVideo && await exists(PHOTO_SCENES_DIR + S.id + '.webm')) {
    const v = document.createElement('video');
    Object.assign(v, { src: PHOTO_SCENES_DIR + S.id + '.webm', muted: true, playsInline: true, loop: !!S.loop, autoplay: !opts.auto });
    v.width = w; v.height = h; v.className = 'photo-scene';
    host.appendChild(v);
    if (!opts.auto) { try { await v.play(); } catch (_) { /* autoplay refused: first frame stays */ } }
    return { kind: 'webm', stop() { v.pause(); v.remove(); }, frameAt: () => -1 };
  }
  const img = await new Promise((res) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = PHOTO_SCENES_DIR + S.id + '.webp'; });
  if (!img) return { kind: 'none', stop() {}, frameAt: () => -1 };
  const n = Math.max(1, S.frames || Math.round(img.naturalWidth / (img.naturalHeight * (w / h))));
  const fw = img.naturalWidth / n, fh = img.naturalHeight;
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; cv.className = 'photo-scene';
  host.appendChild(cv);
  const g = cv.getContext('2d');
  const fps = S.fps || 6, t0 = performance.now() / 1000;
  const frameAt = (t) => (S.loop ? Math.floor(t * fps) % n : Math.min(n - 1, Math.floor(t * fps)));
  let last = -1, raf = 0, stopped = false;
  const draw = () => {
    if (stopped) return;
    const f = opts.auto ? 0 : frameAt(performance.now() / 1000 - t0);
    if (f !== last) { g.drawImage(img, f * fw, 0, fw, fh, 0, 0, w, h); last = f; }   // frameskip: repaint on change only
    if (!opts.auto) raf = requestAnimationFrame(draw);
  };
  draw();
  return { kind: 'strip', stop() { stopped = true; cancelAnimationFrame(raf); cv.remove(); }, frameAt };
}
