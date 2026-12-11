#!/usr/bin/env node
// apply-hud-photo.mjs: staged by claude (lane build-claude-v090) for Muse to land. Douglas 2026-12-09 ~10:20Z:
// "correct the visual quality ... the characters that looked blocky, the human faces in dialogues".
//
// What it changes (anchor-exact, each anchor must occur exactly once or nothing is written):
//   ui.js         hudCards side-panel keeper cards paint the PHOTO atlas tile (2x canvas, smooth); pixel face = fallback
//   board.js      keeper tokens on the grid paint the PHOTO atlas tile into a 128 px token; pixel face = fallback
//   art.js        keeperCanvas(face, cls, drawFace, S = 64): optional size (128 for crisp tokens on scaled screens)
//   talkinghead   BANDS.CLAUDIA re-measured for the new #58 tile (PROPER-CLAUDIA-02 r6c4); old values kept in a comment
// The new #58 tile ships in ../claudia58/portraits-photo-claudia58.webp (make-atlas.py) and this script copies it to
// assets/tex/portraits-photo.webp in the same step: the new BANDS fit only the new tile. --no-claudia lands HUD/tokens alone.
//
//   node apply-hud-photo.mjs --ui-only --dry-run  CURRENT USE (after Muse's 02:28 token landing): hudCards only
//   node apply-hud-photo.mjs --dry-run            check every anchor against live/, write nothing
//   node apply-hud-photo.mjs                      write into live/src (Muse only, the primary lands)
//   node apply-hud-photo.mjs --out <dir>          write the patched files into <dir>/src instead (proofs)
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..', '..');
const LIVE = path.join(ROOT, 'live');
const argv = process.argv.slice(2);
const DRY = argv.includes('--dry-run');
const UI_ONLY = argv.includes('--ui-only');   // 10:32Z: Muse landed tokens + Claudia heads; only hudCards remains
const NO_CLAUDIA = UI_ONLY || argv.includes('--no-claudia');
const OUT = argv.includes('--out') ? path.resolve(argv[argv.indexOf('--out') + 1]) : LIVE;

const EDITS = {
  'src/ui.js': [
    ["import { startHead } from './talkinghead.js';\n",
     "import { startHead } from './talkinghead.js';\nimport { portraitTile, paintPortrait } from './portraits.js';\n"],
    ['d.innerHTML = `<canvas width="58" height="58"></canvas>',
     'd.innerHTML = `<canvas width="116" height="116"></canvas>'],
    ["    drawFace(d.querySelector('canvas').getContext('2d'), c.face, 0, 0, 58);\n",
     "    { const fc = d.querySelector('canvas');   // photo tile first (smooth, 2x for scaled screens); pixel face only if absent\n" +
     "      if (paintPortrait(fc, portraitTile(k.who))) fc.style.imageRendering = 'auto'; else drawFace(fc.getContext('2d'), c.face, 0, 0, fc.width); }\n"],
  ],
  'src/board.js': [
    ["import { EXTRA_CAST } from './levels.js';\n",
     "import { EXTRA_CAST } from './levels.js';\nimport { portraitTile, paintPortrait } from './portraits.js';\n"],
    ["const key = this.tex('k-' + k.who + '-' + k.cls, () => keeperCanvas(face, k.cls, drawFace));",
     "const paint = (g, f, x, y, s) => { if (!paintPortrait(null, portraitTile(k.who), g, x, y, s, s)) drawFace(g, f, x, y, s); };   // photo first\n" +
     "    const key = this.tex('k-' + k.who + '-' + k.cls, () => keeperCanvas(face, k.cls, paint, 128));"],
  ],
  'src/art.js': [
    ["export function keeperCanvas(face, cls, drawFace) {\n  const c = canvas(64, 64), g = c.getContext('2d');\n",
     "export function keeperCanvas(face, cls, drawFace, S = 64) {\n  const c = canvas(S, S), g = c.getContext('2d');\n  g.scale(S / 64, S / 64);   // drawn in 64-space; S = 128 keeps a photo token crisp on scaled screens\n"],
  ],
};
if (UI_ONLY) { delete EDITS['src/board.js']; delete EDITS['src/art.js']; }
if (!NO_CLAUDIA) EDITS['src/talkinghead.js'] = [
  ["export const BANDS = { CLAUDIA: { eyeY: 0.553, eyeDX: 0.134, eyeRX: 0.075, eyeRY: 0.03, mouthY: 0.838, mouthRX: 0.09, jaw: 0.03 } };",
   "// CLAUDIA re-measured for tile #58 = PROPER-CLAUDIA-raw-02 r6c4 (claude, v0.90). Previous tile's bands:\n" +
   "//   { eyeY: 0.553, eyeDX: 0.134, eyeRX: 0.075, eyeRY: 0.03, mouthY: 0.838, mouthRX: 0.09, jaw: 0.03 }\n" +
   "export const BANDS = { CLAUDIA: { eyeY: 0.46, eyeDX: 0.085, eyeRX: 0.035, eyeRY: 0.016, mouthY: 0.636, mouthRX: 0.057, jaw: 0.03 } };"],
];

const ATLAS = path.join(HERE, '..', 'claudia58', 'portraits-photo-claudia58.webp');
let bad = 0;
if (!NO_CLAUDIA && !fs.existsSync(ATLAS)) { bad++; console.log('MISSING ' + ATLAS + ' (run claudia58/make-atlas.py)'); }
const results = [];
for (const [rel, edits] of Object.entries(EDITS)) {
  let text = fs.readFileSync(path.join(LIVE, rel), 'utf8');
  for (const [from, to] of edits) {
    const n = text.split(from).length - 1;
    if (n !== 1) { bad++; console.log(`ANCHOR ${n === 0 ? 'MISSING' : 'NOT UNIQUE (' + n + ')'} in ${rel}: ${from.slice(0, 70).replace(/\n/g, '\\n')}`); continue; }
    text = text.replace(from, () => to);
  }
  results.push([rel, text]);
}
if (bad) { console.log(`HUD-PHOTO REFUSED: ${bad} anchor(s) did not match; nothing written`); process.exit(1); }
if (DRY) { console.log(`HUD-PHOTO DRY-RUN OK: ${results.length} files, every anchor unique${NO_CLAUDIA ? ' (claudia bands skipped)' : ''}`); process.exit(0); }
for (const [rel, text] of results) {
  const dst = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.writeFileSync(dst, text);
  execFileSync(process.execPath, ['--check', dst]);
}
if (!NO_CLAUDIA) {   // the bands above fit only this tile: land the atlas in the same step
  const dst = path.join(OUT, 'assets', 'tex', 'portraits-photo.webp');
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(ATLAS, dst);
}
console.log(`HUD-PHOTO WROTE ${results.length} files${NO_CLAUDIA ? '' : ' + the #58 atlas'} into ${path.relative(ROOT, OUT) || '.'} (node --check ok)`);
