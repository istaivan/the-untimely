// verify_asar.mjs — what electron-builder actually packed (not what we hoped).
//   node tools/verify_asar.mjs
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const asar = require('@electron/asar');
const file = path.join(ROOT, 'dist-desktop', 'win-unpacked', 'resources', 'app.asar');
if (!fs.existsSync(file)) { console.log('ASAR MISSING', file); process.exit(1); }
const list = asar.listPackage(file).map((p) => p.split(path.sep).join('/'));
const has = (p) => list.includes(p);
const V = fs.readFileSync(path.join(ROOT, 'VERSION'), 'utf8').trim();
const ver = asar.extractFile(file, path.join('live', 'src', 'version.js')).toString();
const count = (re) => list.filter((p) => re.test(p)).length;
const checks = [
  ['index.html', has('/live/index.html')],
  ['main.js + sim.js + board.js', has('/live/src/main.js') && has('/live/src/sim.js') && has('/live/src/board.js')],
  ['MusicManager.js', has('/live/MusicManager.js')],
  ['desktop main', has('/desktop/main.cjs')],
  ['version ' + V, ver.includes(`VERSION = '${V}'`)],
  ['phaser 4', has('/live/vendor/phaser.min.js')],
  ['opus x75', count(/^\/live\/assets\/music\/.*\.opus$/) >= 75],
  ['no mp3 masters', !list.some((p) => p.endsWith('.mp3'))],
  ['midi cabinet x100+', count(/^\/live\/assets\/midi\/.*\.mid$/) >= 100],
  ['wasm x7', count(/^\/live\/polyitch\/pkg-.*\.wasm$/) >= 7],
  ['polyasset decoders', has('/live/polyasset/qoi.js') && has('/live/polyasset/dxf.js') && has('/live/polyasset/polyasset_glue.js')],
  ['house formats', ['stl', 'qoi', 'dxf'].every((x) => list.some((p) => p.endsWith('.' + x)))],
  ['the six goodies (PDF)', count(/^\/live\/assets\/pdf\/the-untimely-.*\.pdf$/) === 6],
  ['the reliquary art x47', count(/^\/live\/assets\/relics\/.*\.png$/) >= 47],
  ['fonts', count(/^\/live\/assets\/fonts\/.*\.(ttf|woff2)$/) >= 8],
];
let ok = true;
for (const [n, v] of checks) { console.log(`${v ? 'ok ' : 'NOT'} ${n}`); if (!v) ok = false; }
console.log(`ASAR ${ok ? 'OK' : 'FAIL'} · ${list.length} entries`);
process.exit(ok ? 0 : 1);
