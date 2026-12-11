// portraits.js — the photoreal speaker atlas (v0.82), ported from THE BELATED's live/src/portraits.js.
// Staged by claude (build-69) for muse to land at live/src/portraits.js. DOM-only (never imported by sim.js).
//
// Belated pattern kept: one atlas canvas, 1024 px wide, 4 columns of 256 px cells; paintPortrait(canvas, tile)
// draws a cell (2 px inset, so a cell's border never bleeds) onto any canvas at any size; selfCheck() proves
// the atlas is the expected shape and that no two speaker tiles are identical.
// Adapted for THE UNTIMELY: the tile index is the cast ORDER (CAST keys, then EXTRA_CAST keys, exactly as the
// data files list them), so a new speaker never needs a hand-kept table; the primary's contact sheets are built
// in that order. Anyone without a tile falls back to the 64 px pixel atlas (assets.js drawFace), so a partial
// photo atlas ships safely. CAST[...].gif (optional) is a performance the dialogue box plays instead (Claudia).
import { CAST } from './story.js';
import { EXTRA_CAST } from './levels.js';

export const CELL = 256, COLS = 4;
export const PORTRAIT_ORDER = Object.keys(CAST).concat(Object.keys(EXTRA_CAST).filter((k) => !(k in CAST)));
let atlas = null;
export function setPortraitAtlas(canvas) { atlas = canvas || null; }
export function hasPortraitAtlas() { return !!atlas; }
export function atlasTiles() { return atlas ? COLS * Math.floor(atlas.height / CELL) : 0; }

/** Tile index for a cast key (or -1 if the atlas does not reach it yet). */
export function portraitTile(key) {
  const i = PORTRAIT_ORDER.indexOf(String(key || '').toUpperCase());
  return i >= 0 && i < atlasTiles() ? i : -1;
}

/** Draw atlas cell `tile` onto `canvas` (whole canvas), or into the rect (dx, dy, dw, dh) of ctx if given. */
export function paintPortrait(canvas, tile, ctx = null, dx = 0, dy = 0, dw = 0, dh = 0) {
  if (!atlas || !Number.isInteger(tile) || tile < 0 || tile >= atlasTiles()) return false;
  const g = ctx || canvas.getContext('2d');
  const W = dw || canvas.width, H = dh || canvas.height;
  g.drawImage(atlas, (tile % COLS) * CELL + 2, Math.floor(tile / COLS) * CELL + 2, CELL - 4, CELL - 4, dx, dy, W, H);
  if (canvas && canvas.dataset) canvas.dataset.tile = String(tile);
  return true;
}

/** Load an atlas image (PNG/WebP/JPEG) into a canvas and register it. Resolves false on any failure. */
export async function loadPortraitAtlas(url) {
  try {
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
    if (img.naturalWidth !== COLS * CELL || img.naturalHeight % CELL) return false;
    const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight;
    c.getContext('2d').drawImage(img, 0, 0);
    setPortraitAtlas(c);
    return true;
  } catch (_) { return false; }
}

/** 'ok' when the atlas is 1024 wide, whole rows, and every speaker tile it covers is distinct (Belated check). */
export function selfCheck() {
  if (!atlas) return 'no atlas';
  if (atlas.width !== COLS * CELL || atlas.height % CELL) return 'atlas dimensions';
  const n = Math.min(atlasTiles(), PORTRAIT_ORDER.length);
  const c = document.createElement('canvas'); c.width = c.height = 32;
  const seen = new Set();
  for (let t = 0; t < n; t++) {
    c.getContext('2d').clearRect(0, 0, 32, 32);
    if (!paintPortrait(c, t)) return 'missing tile ' + t;
    let h = 0; for (const v of c.getContext('2d').getImageData(0, 0, 32, 32).data) h = (Math.imul(h, 31) + v) | 0;
    seen.add(h);
  }
  return seen.size === n ? 'ok' : 'duplicate portrait';
}
