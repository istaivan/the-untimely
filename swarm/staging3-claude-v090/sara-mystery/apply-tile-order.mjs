#!/usr/bin/env node
// apply-tile-order.mjs: staged by claude for Muse to land. P0 found 2026-12-09 ~11:50Z.
// The photo atlas tile of a speaker is its index in PORTRAIT_ORDER = CAST keys, then EXTRA_CAST keys. v0.90 added SARA
// to CAST (story.js), so SARA took index 61 and the 30 speakers after it (RUFUS..ISABEL) each moved +1, while the
// atlas did not shift: each of them paints the NEXT person's photograph, SARA paints RUFUS, and ISABEL paints SARA
// (whose photograph is atlas tile 91). Fix: keys that joined CAST after the atlas froze its order take the NEXT free
// tiles at the end, so no existing sitter moves. No atlas re-encode.
//   node apply-tile-order.mjs --dry-run | (no flag: write live/src/portraits.js) | --out <dir>
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const LIVE = path.join(ROOT, 'live'); const argv = process.argv.slice(2);
const DRY = argv.includes('--dry-run'); const OUT = argv.includes('--out') ? path.resolve(argv[argv.indexOf('--out') + 1]) : LIVE;
const rel = 'src/portraits.js';
const A = 'export const PORTRAIT_ORDER = Object.keys(CAST).concat(Object.keys(EXTRA_CAST).filter((k) => !(k in CAST)));';
const B = `// Speakers added after the atlas froze its order (v0.90: SARA, photographed at tile 91) take the NEXT free tiles at the
// END, wherever their data row sits, so no earlier sitter shifts onto a neighbour's photograph. Append new late keys here.
export const LATE_SITTERS = ['SARA'];
export const PORTRAIT_ORDER = Object.keys(CAST).filter((k) => !LATE_SITTERS.includes(k))
  .concat(Object.keys(EXTRA_CAST).filter((k) => !(k in CAST) && !LATE_SITTERS.includes(k)))
  .concat(LATE_SITTERS.filter((k) => k in CAST || k in EXTRA_CAST));`;
let t = fs.readFileSync(path.join(LIVE, rel), 'utf8');
const n = t.split(A).length - 1;
if (n !== 1) { console.log(`TILE-ORDER REFUSED: anchor found ${n}x in ${rel}; nothing written`); process.exit(1); }
t = t.replace(A, () => B);
if (DRY) { console.log('TILE-ORDER DRY-RUN OK: PORTRAIT_ORDER puts LATE_SITTERS (SARA) last'); process.exit(0); }
const d = path.join(OUT, rel); fs.mkdirSync(path.dirname(d), { recursive: true }); fs.writeFileSync(d, t); execFileSync(process.execPath, ['--check', d]);
console.log(`TILE-ORDER WROTE ${path.relative(ROOT, d)} (node --check ok)`);
