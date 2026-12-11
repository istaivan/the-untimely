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
// Speakers added after the atlas froze its order (v0.90: SARA, photographed at tile 91) take the NEXT free tiles at the
// END, wherever their data row sits, so no earlier sitter shifts onto a neighbour's photograph. Append new late keys here.
export const LATE_SITTERS = ['SARA', 'DRIFTER', 'CHOIR', 'BROKER', 'KEYMASTER', 'CHAMPION', 'NIHILIST', 'OBJECTOR', 'CRABMONK', 'ICEMONK', 'POLICECMD', 'ABIDER', 'LAMPLIGHT'];
export const PORTRAIT_ORDER = Object.keys(CAST).filter((k) => !LATE_SITTERS.includes(k))
  .concat(Object.keys(EXTRA_CAST).filter((k) => !(k in CAST) && !LATE_SITTERS.includes(k)))
  .concat(LATE_SITTERS.filter((k) => k in CAST || k in EXTRA_CAST));
let atlas = null;
let claudiaHeads = null;
let claudiaRow = 2; // Nottingham: the reader's first physical room, and the safe default.
export function setPortraitAtlas(canvas) { atlas = canvas || null; }
export function hasPortraitAtlas() { return !!atlas; }
export function atlasTiles() { return atlas ? COLS * Math.floor(atlas.height / CELL) : 0; }
export function setClaudiaHeads(canvas) { claudiaHeads = canvas || null; }
export function hasClaudiaHeads() { return !!claudiaHeads; }
// v0.95: a fifth row, the President of the Core in her six-star dress uniform (Episode IX, after the chair).
export const CLAUDIA_HEAD_ROWS = 5;
export const PRESIDENT_ROW = 4;
export function setClaudiaHeadRow(row) { claudiaRow = Math.max(0, Math.min(CLAUDIA_HEAD_ROWS - 1, row | 0)); }
export function setClaudiaPresident() { setClaudiaHeadRow(PRESIDENT_ROW); }
export function setClaudiaEpisode(ep) { setClaudiaHeadRow(ep <= 1 ? 0 : ep <= 5 ? 1 : ep <= 7 ? 2 : 3); }
export function claudiaHeadRow() { return claudiaRow; }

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
  g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
  g.drawImage(atlas, (tile % COLS) * CELL + 2, Math.floor(tile / COLS) * CELL + 2, CELL - 4, CELL - 4, dx, dy, W, H);
  if (canvas && canvas.dataset) canvas.dataset.tile = String(tile);
  return true;
}

/** Draw one Claudia advisor frame: row = era, frame 0 rest, 1 speaking, 2 blink, 3 turned. */
export function paintClaudiaHead(canvas, frame = 0, row = claudiaRow, ctx = null, dx = 0, dy = 0, dw = 0, dh = 0) {
  if (!claudiaHeads) return false;
  const r = Math.max(0, Math.min(CLAUDIA_HEAD_ROWS - 1, row | 0)), f = Math.max(0, Math.min(3, frame | 0));
  const g = ctx || canvas.getContext('2d');
  const W = dw || canvas.width, H = dh || canvas.height;
  g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
  g.drawImage(claudiaHeads, f * CELL + 2, r * CELL + 2, CELL - 4, CELL - 4, dx, dy, W, H);
  if (canvas && canvas.dataset) { canvas.dataset.tile = 'claudia'; canvas.dataset.frame = String(f); canvas.dataset.row = String(r); }
  return true;
}

/** Photoreal face for a cast key, for HUD cards and board tokens; false asks the caller for its pixel fallback. */
export function drawCastFace(canvas, key, ctx = null, dx = 0, dy = 0, dw = 0, dh = 0) {
  key = String(key || '').toUpperCase();
  if (key === 'CLAUDIA' && paintClaudiaHead(canvas, 0, claudiaRow, ctx, dx, dy, dw, dh)) return true;
  const tile = portraitTile(key);
  return tile >= 0 && paintPortrait(canvas, tile, ctx, dx, dy, dw, dh);
}

async function loadGrid(url, register, exactHeight = 0) {
  try {
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
    if (img.naturalWidth !== COLS * CELL || img.naturalHeight % CELL || (exactHeight && img.naturalHeight !== exactHeight)) return false;
    const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight;
    c.getContext('2d').drawImage(img, 0, 0);
    register(c);
    return true;
  } catch (_) { return false; }
}

/** Load the 91-speaker atlas image into a canvas and register it. Resolves false on any failure. */
export function loadPortraitAtlas(url) { return loadGrid(url, setPortraitAtlas); }

/** Load Claudia's 4x5 advisor-loop atlas (four eras + the President, by rest/speaking/blink/turned). */
export function loadClaudiaHeads(url) { return loadGrid(url, setClaudiaHeads, CLAUDIA_HEAD_ROWS * CELL); }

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

/** 'ok' when all twenty Claudia advisor frames exist and no two are identical. */
export function claudiaCheck() {
  if (!claudiaHeads) return 'no claudia heads';
  if (claudiaHeads.width !== COLS * CELL || claudiaHeads.height !== CLAUDIA_HEAD_ROWS * CELL) return 'claudia dimensions';
  const c = document.createElement('canvas'); c.width = c.height = 32;
  const seen = new Set();
  for (let row = 0; row < CLAUDIA_HEAD_ROWS; row++) for (let frame = 0; frame < 4; frame++) {
    c.getContext('2d').clearRect(0, 0, 32, 32);
    if (!paintClaudiaHead(c, frame, row)) return 'missing claudia frame';
    let h = 0; for (const v of c.getContext('2d').getImageData(0, 0, 32, 32).data) h = (Math.imul(h, 31) + v) | 0;
    seen.add(h);
  }
  return seen.size === CLAUDIA_HEAD_ROWS * 4 ? 'ok' : 'duplicate claudia frame';
}
