#!/usr/bin/env node
// probe-v100.mjs — READ-ONLY v1.00 release gate probe (Freebuff, staging4-freebuff-v100).
//
// Checks, in the order Gemini's v1.00 delegation named them:
//   1. the version triad is 1.00
//   2. Jonathan sits on atlas tile #26, and the atlas is still 92 tiles of 256 px
//   3. the six Jonathan+Claudia strips (plus the lesser-robes strip) exist, are 3:2, and are wired
//   4. every spoken id in the exported dialogue resolves to an .opus on disk
//   5. the Jonathan corpus count (Gemini's gate says >= 50)
//   6. s29-s34 are real boards: text + leaf + autopilot win at 0 years
//   7. the canonical 43 still autopilot to 200/200
//   8. the v1.00 selfCheck predicates in live/src/main.js are not stale
//   9. every literal assets/... reference in live/ resolves
//
// It never writes to live/, tools/, promo/, goodies/, docs/ or desktop/. Exit 0 only if no FAIL.
// Run from anywhere:  node swarm/staging4-freebuff-v100/probe-v100.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PORTRAIT_ORDER } from '../../live/src/portraits.js';
import { KEEPINGS, ALL_KEEPINGS, SIDE_KEEPINGS, CHRONICLE_EPISODES } from '../../live/src/levels.js';
import { WAR_SCENES, KEEP_TEXT, LEAVES } from '../../live/src/story.js';
import * as SIM from '../../live/src/sim.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const rel = (p) => path.relative(ROOT, p).split(path.sep).join('/');
const ok = [], bad = [], soft = [];
const log = (mark, name, detail) => console.log(`${mark} ${name}${detail ? ' — ' + detail : ''}`);
function check(name, pass, detail) { (pass ? ok : bad).push(name); log(pass ? '[ok]  ' : '[FAIL]', name, detail); }
function warn(name, detail) { soft.push(name); log('[warn]', name, detail); }

// ── tiny image header readers (no dependencies) ──────────────────────────────────────────────
function jpegSize(file) {
  const b = fs.readFileSync(file);
  for (let i = 2; i + 9 < b.length;) {
    if (b[i] !== 0xff) { i++; continue; }
    const m = b[i + 1];
    if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) {
      return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
    }
    i += 2 + b.readUInt16BE(i + 2);
  }
  return [0, 0];
}
function webpSize(file) {
  const b = fs.readFileSync(file);
  if (b.slice(0, 4).toString() !== 'RIFF' || b.slice(8, 12).toString() !== 'WEBP') return [0, 0];
  const four = b.slice(12, 16).toString();
  if (four === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  if (four === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  if (four === 'VP8L') {
    const bits = b.readUInt32LE(21);
    return [(bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1];
  }
  return [0, 0];
}

// ── 1. version triad ────────────────────────────────────────────────────────────────────────
const VERSION = fs.readFileSync(path.join(ROOT, 'VERSION'), 'utf8').trim();
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
const verjs = fs.readFileSync(path.join(ROOT, 'live/src/version.js'), 'utf8');
check('version-triad', VERSION === '1.00' && pkg.version === '1.0.0' && /VERSION = '1\.00'/.test(verjs),
  `VERSION ${VERSION} · package ${pkg.version} · live ${(verjs.match(/VERSION = '([^']+)'/) || [])[1]}`);

// ── 2. Jonathan tile #26 and the atlas shape ────────────────────────────────────────────────
const jIndex = PORTRAIT_ORDER.indexOf('JONATHAN');
check('jonathan-tile-26', jIndex === 26, `PORTRAIT_ORDER[${jIndex}] = JONATHAN · ${PORTRAIT_ORDER.length} speakers`);
const atlasPath = path.join(ROOT, 'live/assets/tex/portraits-photo.webp');
const [aw, ah] = fs.existsSync(atlasPath) ? webpSize(atlasPath) : [0, 0];
check('portrait-atlas', aw === 1024 && ah === 5888, `${aw}x${ah} · ${ah / 256} rows · ${aw / 256 * (ah / 256)} tiles`);

// ── 3. the cinema strips: present, 3:2, and wired ────────────────────────────────────────────
const SCENES = [
  ['jonathan-bazaar-milk', 'bazaarMilk'],
  ['jonathan-rescue-rim', 'rimRescue'],
  ['jonathan-rescue-collapse', 'vaultRescue'],
  ['jonathan-anoints-claudia', 'anointing'],
  ['jonathan-hq-visit', 'hqVisit'],
  ['jonathan-aftermath-belated', 'belatedHandoff'],
  ['followers-lesser-robes', 'lesserRobes'],
];
const mainSrc = fs.readFileSync(path.join(ROOT, 'live/src/main.js'), 'utf8');
let sceneBad = [];
for (const [file, key] of SCENES) {
  const p = path.join(ROOT, 'live/assets/img/scenes', file + '.jpg');
  if (!fs.existsSync(p)) { sceneBad.push(file + ' missing'); continue; }
  const [w, h] = jpegSize(p);
  if (Math.abs(w / h - 1.5) > 0.01) sceneBad.push(`${file} ${w}x${h} not 3:2`);
  if (!mainSrc.includes(file)) sceneBad.push(file + ' not wired in main.js');
  if (!(WAR_SCENES[key] || []).length) sceneBad.push(key + ' has no dialogue');
}
check('cinema-strips', sceneBad.length === 0, sceneBad.length ? sceneBad.join(' · ') : `${SCENES.length} strips 1248x832, all wired`);

// ── 4. every spoken id in the dialogue resolves to an .opus ──────────────────────────────────
const VOICE_DIR = path.join(ROOT, 'live/assets/voice');
const voiceFiles = new Map();
for (const d of fs.readdirSync(VOICE_DIR)) {
  const full = path.join(VOICE_DIR, d);
  if (fs.statSync(full).isDirectory()) for (const f of fs.readdirSync(full)) voiceFiles.set(f.replace(/\.opus$/, ''), d + '/' + f);
}
function collectIds(node, out = []) {
  if (Array.isArray(node)) {
    if (typeof node[0] === 'string' && typeof node[1] === 'string' && typeof node[2] === 'string') out.push(node[2]);
    for (const v of node) collectIds(v, out);
  } else if (node && typeof node === 'object') for (const v of Object.values(node)) collectIds(v, out);
  return out;
}
const ids = [...new Set(collectIds({ WAR_SCENES, KEEP_TEXT }))];
// sfx.js plays composite ids one part after another: "hello+wai" means hello.opus then wai.opus.
const parts = [...new Set(ids.flatMap((id) => id.split('+').map((s) => s.trim()).filter(Boolean)))];
const missingIds = parts.filter((id) => !voiceFiles.has(id));
check('voice-refs', missingIds.length === 0, `${ids.length} ids (${parts.length} clips) · ${parts.length - missingIds.length} resolve${missingIds.length ? ' · missing: ' + missingIds.join(',') : ''}`);

// ── 5. the Jonathan corpus count ────────────────────────────────────────────────────────────
const jonClips = fs.readdirSync(path.join(VOICE_DIR, 'jonathan')).filter((f) => /^jon-.*\.opus$/.test(f));
const jonAll = fs.readdirSync(path.join(VOICE_DIR, 'jonathan')).filter((f) => f.endsWith('.opus'));
check('jonathan-voice-count', jonClips.length >= 50,
  `${jonClips.length} jon-* clips (${jonAll.length} files total) vs the >=50 gate; borrowed.js documents 43 new / 46 total`);

// ── 6. s29-s34: text, leaf, and an autopilot win at zero years ───────────────────────────────
const boards = ['s29', 's30', 's31', 's32', 's33', 's34'];
const boardBad = [];
for (const id of boards) {
  const L = ALL_KEEPINGS.find((k) => k.id === id);
  if (!L) { boardBad.push(id + ' absent'); continue; }
  if (!KEEP_TEXT[id]) boardBad.push(id + ' no KEEP_TEXT');
  if (!LEAVES[id]) boardBad.push(id + ' no LEAVES');
  const a = SIM.autoplay(id, 20261207);
  if (!a.result || !a.result.won) boardBad.push(id + ' autopilot lost');
  else if (a.result.years !== 0) boardBad.push(`${id} paid ${a.result.years} years`);
}
check('errands-s29-s34', boardBad.length === 0, boardBad.length ? boardBad.join(' · ') : 'six boards · text + leaf + autopilot win at 0 years');

// ── 7. the canonical 43 still total 200 years ───────────────────────────────────────────────
let years = 0, lost = [];
for (const L of KEEPINGS) {
  const a = SIM.autoplay(L.id, 20261207);
  if (!a.result || !a.result.won) lost.push(L.id);
  years += a.result ? a.result.years : 0;
}
check('canonical-200', lost.length === 0 && years === 200, `${years}/200 years · lost: ${lost.join(',') || 'none'}`);

// ── 8. the v1.00 selfCheck predicates are not stale ─────────────────────────────────────────
const leaves = Object.keys(LEAVES).length;
check('leaves-count', leaves === KEEPINGS.length + SIDE_KEEPINGS.length,
  `${leaves} leaves · ${KEEPINGS.length} canonical + ${SIDE_KEEPINGS.length} chronicle = ${KEEPINGS.length + SIDE_KEEPINGS.length}`);
check('chronicle-count', SIDE_KEEPINGS.length === 34 && CHRONICLE_EPISODES.length === 21,
  `${SIDE_KEEPINGS.length} side Keepings · ${CHRONICLE_EPISODES.length} Chronicle Episodes`);
const stale = [];
if (/KEEPINGS\.length \+ 28/.test(mainSrc)) stale.push('main.js still asserts leaves === KEEPINGS.length + 28');
if (/SIDE_KEEPINGS\.length === 28/.test(mainSrc)) stale.push('main.js still asserts SIDE_KEEPINGS.length === 28');
const warList = (mainSrc.match(/\['investiture'[^\]]*\]/) || [''])[0];
const newKeys = ['lesserRobes', 'rimRescue', 'anointing', 'hqVisit', 'vaultRescue', 'bazaarMilk', 'belatedHandoff'];
const unasserted = newKeys.filter((k) => !warList.includes(`'${k}'`));
if (unasserted.length) stale.push('endgame_war does not assert: ' + unasserted.join(','));
check('selfcheck-v100', stale.length === 0, stale.length ? stale.join(' · ') : 'counts and scene list cover v1.00');

// ── 9. literal asset references resolve ─────────────────────────────────────────────────────
const srcFiles = fs.readdirSync(path.join(ROOT, 'live/src')).filter((f) => f.endsWith('.js')).map((f) => path.join(ROOT, 'live/src', f));
srcFiles.push(path.join(ROOT, 'live/index.html'));
const refs = new Set();
for (const f of srcFiles) {
  const txt = fs.readFileSync(f, 'utf8');
  for (const m of txt.matchAll(/['"`](assets\/[^'"`$\s]+)['"`]/g)) refs.add(m[1]);
}
const broken = [...refs].filter((r) => !fs.existsSync(path.join(ROOT, 'live', r)));
check('asset-refs', broken.length === 0, `${refs.size} literal refs · ${refs.size - broken.length} resolve${broken.length ? ' · broken: ' + broken.join(',') : ''}`);

// ── canon warning: the lesser-robes title says six centuries, the scene says two thousand years ─
if (/THE FOLLOWERS · ACROSS SIX CENTURIES/.test(mainSrc) && /Across two thousand years/.test(JSON.stringify(WAR_SCENES))) {
  warn('lesser-robes-title', 'main.js says SIX CENTURIES; WAR_SCENES.lesserRobes says "Across two thousand years"');
}

// ── summary ────────────────────────────────────────────────────────────────────────────────
const total = ok.length + bad.length;
console.log(`\n## Result: ${ok.length}/${total} ok${soft.length ? ` · ${soft.length} warn` : ''}`);
if (soft.length) console.log('warn: ' + soft.join(', '));
if (bad.length) console.log('fail: ' + bad.join(', '));
process.exit(bad.length ? 1 : 0);
