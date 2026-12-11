#!/usr/bin/env node
// probe-v110.mjs — READ-ONLY v1.10 release gate probe (Freebuff, staging4-freebuff-v110).
//
// Gemini's v1.10 delegation: the 81 elective Chronicle missions, 81 leaves, every voice id
// resolving on disk, decency 0, and Claudia portrait-atlas parity. This probe adds the
// neighbouring release claims that could rot silently (Field Supplies, the Late finale,
// the two v1.05 canon fixes, the atlas shape, literal asset refs).
//
//   1. the version triad is 1.10
//   2. the Chronicle is 81 side-Keepings (s1..s81, no gaps), 124 boards, 21 Episodes, 28 eggs
//   3. all 81 side boards carry briefing/win/lose text and a leaf
//   4. all 81 side boards autopilot to a win at 0 years (and touch no canonical year)
//   5. the canonical 43 still total 200 years
//   6. every spoken id in KEEP_TEXT / WAR_SCENES / EPISODES resolves to an .opus on disk
//   7. Claudia: claudia-heads is a 5x4 grid, tile #58 is CLAUDIA, atlas is 104 tiles
//   8. Field Supplies: recordResult grants the errand's supply; useSupply changes the board
//   9. decency 0 (tools/audit.mjs, the house gate)
//  10. s41-s61 are alien-faction errands, s62-s81 are The Late at AD 2226, s81 hands off to THE BELATED
//  11. the v1.05 canon fixes stayed fixed (four guards, two thousand years, rimRescue after k11)
//  12. every literal assets/... reference in live/ resolves
//
// It never writes to live/, tools/, promo/, goodies/, docs/ or desktop/. Exit 0 only if no FAIL.
// Run from anywhere:  node swarm/staging4-freebuff-v110/probe-v110.mjs
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { PORTRAIT_ORDER } from '../../live/src/portraits.js';
import { KEEPINGS, ALL_KEEPINGS, SIDE_KEEPINGS, CHRONICLE_EPISODES, EGG_BOARDS, EXTRA_CAST } from '../../live/src/levels.js';
import { WAR_SCENES, KEEP_TEXT, LEAVES, EPISODES, CAST } from '../../live/src/story.js';
import * as SIM from '../../live/src/sim.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const ok = [], bad = [], soft = [];
const log = (mark, name, detail) => console.log(`${mark} ${name}${detail ? ' — ' + detail : ''}`);
function check(name, pass, detail) { (pass ? ok : bad).push(name); log(pass ? '[ok]  ' : '[FAIL]', name, detail); }
function warn(name, detail) { soft.push(name); log('[warn]', name, detail); }
const sha = (f) => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex').slice(0, 12);
const opusIn = (dir) => fs.readdirSync(path.join(ROOT, 'live/assets/voice', dir)).filter((f) => f.endsWith('.opus'));

// ── tiny image header readers (no dependencies) ──────────────────────────────────────────────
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
check('version-triad', VERSION === '1.10' && pkg.version === '1.10.0' && /VERSION = '1\.10'/.test(verjs),
  `VERSION ${VERSION} · package ${pkg.version} · live ${(verjs.match(/VERSION = '([^']+)'/) || [])[1]}`);

// ── 2. the Chronicle's shape ────────────────────────────────────────────────────────────────
const sideIds = SIDE_KEEPINGS.map((k) => k.id);
const nums = sideIds.map((i) => Number(i.slice(1)));
const gaps = nums.filter((n, i) => i && n !== nums[i - 1] + 1);
const shape = [];
if (SIDE_KEEPINGS.length !== 81) shape.push(`SIDE_KEEPINGS ${SIDE_KEEPINGS.length} != 81`);
if (ALL_KEEPINGS.length !== 124) shape.push(`ALL_KEEPINGS ${ALL_KEEPINGS.length} != 124`);
if (CHRONICLE_EPISODES.length !== 21) shape.push(`CHRONICLE_EPISODES ${CHRONICLE_EPISODES.length} != 21`);
if (EGG_BOARDS.length !== 28) shape.push(`EGG_BOARDS ${EGG_BOARDS.length} != 28`);
if (nums[0] !== 1 || nums[nums.length - 1] !== 81 || gaps.length) shape.push(`side ids not s1..s81 (gaps: ${gaps.join(',') || 'none'})`);
check('chronicle-shape', shape.length === 0,
  shape.length ? shape.join(' · ') : '81 side (s1-s81) + 43 canonical = 124 · 21 Episodes · 28 eggs');

// ── 3. every side board has text and a leaf ────────────────────────────────────────────────
const textBad = [];
for (const k of SIDE_KEEPINGS) {
  const T = KEEP_TEXT[k.id];
  if (!T) { textBad.push(k.id + ' no KEEP_TEXT'); continue; }
  if (!Array.isArray(T.brief) || !T.brief.length) textBad.push(k.id + ' no brief');
  if (!Array.isArray(T.win) || !T.win.length) textBad.push(k.id + ' no win');
  if (!Array.isArray(T.lose) || !T.lose.length) textBad.push(k.id + ' no lose');
  const L = LEAVES[k.id];
  if (!L || !L.text || !L.hand || !L.burn || !L.by) textBad.push(k.id + ' no complete leaf');
}
for (const k of KEEPINGS) if (!KEEP_TEXT[k.id] || !LEAVES[k.id]) textBad.push(k.id + ' canonical text/leaf missing');
check('side-text-and-leaves', textBad.length === 0,
  textBad.length ? textBad.slice(0, 8).join(' · ') + (textBad.length > 8 ? ` (+${textBad.length - 8})` : '')
    : `81 briefings/envois/losses + 81 leaves · ${Object.keys(LEAVES).length} leaves total`);

// ── 4. all 81 side boards autopilot to a win at zero years ──────────────────────────────────
const lostSides = [], paidSides = [];
for (const k of SIDE_KEEPINGS) {
  const a = SIM.autoplay(k.id, 20261207);
  if (!a.result || !a.result.won) lostSides.push(k.id);
  else if (a.result.years !== 0) paidSides.push(`${k.id}:${a.result.years}y`);
}
check('side-autopilot-81', lostSides.length === 0 && paidSides.length === 0,
  lostSides.length || paidSides.length
    ? `lost: ${lostSides.join(',') || 'none'} · paid years: ${paidSides.join(',') || 'none'}`
    : '81/81 errands kept · 0 years by design');

// ── 5. the canonical 43 still total 200 years ───────────────────────────────────────────────
let years = 0; const lostCanon = [];
for (const L of KEEPINGS) {
  const a = SIM.autoplay(L.id, 20261207);
  if (!a.result || !a.result.won) lostCanon.push(L.id);
  years += a.result ? a.result.years : 0;
}
check('canonical-200', lostCanon.length === 0 && years === 200,
  `${years}/200 years · lost: ${lostCanon.join(',') || 'none'}`);

// ── 6. every spoken id resolves to an .opus ─────────────────────────────────────────────────
const voiceFiles = new Map();
const VOICE_DIR = path.join(ROOT, 'live/assets/voice');
for (const d of fs.readdirSync(VOICE_DIR)) {
  const full = path.join(VOICE_DIR, d);
  if (!fs.statSync(full).isDirectory()) continue;
  for (const f of fs.readdirSync(full)) {
    if (f.endsWith('.opus')) voiceFiles.set(f.replace(/\.opus$/, ''), d + '/' + f);
  }
}
// A spoken line is [SPEAKER, text, clip-id] and the SPEAKER must be real cast; that keeps
// 3-string epigraph prose in EPISODES out of the id sweep. A clip id has no whitespace.
const SPEAKERS = new Set([
  ...Object.keys(CAST || {}), ...Object.keys(EXTRA_CAST || {}),
  ...[...KEEPINGS, ...SIDE_KEEPINGS].flatMap((k) => (k.keepers || []).map((q) => q[1])),
]);
function collectIds(node, out = []) {
  if (Array.isArray(node)) {
    if (typeof node[0] === 'string' && typeof node[1] === 'string' && typeof node[2] === 'string'
      && SPEAKERS.has(node[0]) && node[2].length <= 40 && !/\s/.test(node[2])) out.push(node[2]);
    for (const v of node) collectIds(v, out);
  } else if (node && typeof node === 'object') for (const v of Object.values(node)) collectIds(v, out);
  return out;
}
const ids = [...new Set(collectIds({ KEEP_TEXT, WAR_SCENES, EPISODES }))];
// sfx.js plays composite ids one part after another: "hello+wai" means hello.opus then wai.opus.
const parts = [...new Set(ids.flatMap((id) => id.split('+').map((s) => s.trim()).filter(Boolean)))];
const missingIds = parts.filter((id) => !voiceFiles.has(id));
check('voice-refs', missingIds.length === 0,
  `${ids.length} ids (${parts.length} clips) · ${parts.length - missingIds.length} resolve${missingIds.length ? ' · missing: ' + missingIds.slice(0, 12).join(',') : ''}`);
const dirCounts = fs.readdirSync(VOICE_DIR).filter((d) => fs.statSync(path.join(VOICE_DIR, d)).isDirectory())
  .map((d) => `${d}:${opusIn(d).length}`).join(' ');
check('voice-dirs', /claudia:144/.test(dirCounts) && /jonathan:46/.test(dirCounts),
  `${dirCounts}`);

// ── 7. Claudia portrait-atlas parity ────────────────────────────────────────────────────────
const headsPath = path.join(ROOT, 'live/assets/tex/claudia-heads.webp');
const atlasPath = path.join(ROOT, 'live/assets/tex/portraits-photo.webp');
const [hw, hh] = fs.existsSync(headsPath) ? webpSize(headsPath) : [0, 0];
const [aw, ah] = fs.existsSync(atlasPath) ? webpSize(atlasPath) : [0, 0];
const portraitsSrc = fs.readFileSync(path.join(ROOT, 'live/src/portraits.js'), 'utf8');
const consts = {
  cell: Number((portraitsSrc.match(/export const CELL = (\d+)/) || [])[1]),
  cols: Number((portraitsSrc.match(/const CELL = \d+, COLS = (\d+)/) || [])[1]),
  rows: Number((portraitsSrc.match(/export const CLAUDIA_HEAD_ROWS = (\d+)/) || [])[1]),
};
const parity = [];
if (consts.cell !== 256 || consts.cols !== 4 || consts.rows !== 5) parity.push(`layout constants ${JSON.stringify(consts)}`);
if (hw !== consts.cols * consts.cell || hh !== consts.rows * consts.cell) parity.push(`heads ${hw}x${hh} != 1024x1280`);
if (aw !== consts.cols * consts.cell || ah % consts.cell) parity.push(`atlas ${aw}x${ah} not 4 columns of 256`);
if (aw * (ah / consts.cell) / consts.cell !== PORTRAIT_ORDER.length) parity.push(`atlas tiles ${aw / consts.cell * (ah / consts.cell)} != ${PORTRAIT_ORDER.length} speakers`);
if (PORTRAIT_ORDER[58] !== 'CLAUDIA') parity.push(`PORTRAIT_ORDER[58] = ${PORTRAIT_ORDER[58]}`);
check('claudia-atlas-parity', parity.length === 0,
  parity.length ? parity.join(' · ')
    : `heads ${hw}x${hh} (5x4) · atlas ${aw}x${ah} (${PORTRAIT_ORDER.length} tiles) · #58 CLAUDIA · sha heads ${sha(headsPath)} atlas ${sha(atlasPath)}`);

// ── 8. Field Supplies: granted by errands, and functional on the board ───────────────────────
const SUPS = ['ink', 'lamp', 'biscuit', 'tonic'];
const supplyBad = [];
if (Object.keys(SIM.SUPPLY_META || {}).length !== 4) supplyBad.push('SUPPLY_META is not four kinds');
for (const [errand, kind] of Object.entries(SIM.SUPPLY_FOR_ERRAND || {})) if (!SUPS.includes(kind)) supplyBad.push(`${errand} maps to ${kind}`);
// granting: each errand column pays its own supply on the first win
for (const [errand, kind] of Object.entries(SIM.SUPPLY_FOR_ERRAND || {})) {
  const board = SIDE_KEEPINGS.find((k) => k.errand === errand);
  if (!board) { supplyBad.push(`no side errand of kind ${errand}`); continue; }
  const c = SIM.newCampaign();
  SIM.recordResult(c, board.id, { won: true, years: 0, points: 1, living: 1, converted: 0, expired: 0, target: 0 });
  const granted = SUPS.filter((k) => (c.supplies[k] || 0) === 1);
  if (granted.length !== 1 || granted[0] !== kind) supplyBad.push(`${errand} (${board.id}) granted ${granted.join(',') || 'nothing'}, expected ${kind}`);
}
// functional: each supply must change a board that can receive it
const BOARDS = [...KEEPINGS, ...SIDE_KEEPINGS].map((k) => k.id);
function firstBoard(pred) {
  for (const id of BOARDS) { const s = SIM.newKeeping(id, 20261207); if (s.phase === 'player' && pred(s)) return s; }
  return null;
}
for (const kind of SUPS) {
  let s = null, before, after, used = false;
  if (kind === 'ink') {
    s = firstBoard((q) => Object.values(q.shelves).some((sh) => !sh.copy));
    if (!s) { supplyBad.push('no board has an empty shelf for ink'); continue; }
    before = Object.values(s.shelves).filter((sh) => sh.copy).length;
    used = SIM.useSupply(s, kind);
    after = Object.values(s.shelves).filter((sh) => sh.copy).length;
    if (!used || after !== before + 1) supplyBad.push(`ink did not add a copy (${before} -> ${after})`);
  } else if (kind === 'lamp') {
    // foes carry `res` (resolve), not hp; useSupply must target a live foe by res
    s = firstBoard((q) => q.foes.some((f) => f.res > 0));
    if (!s) { supplyBad.push('no board has a foe for lamp'); continue; }
    before = s.foes.filter((f) => (f.stun || 0) > 0).length;
    used = SIM.useSupply(s, kind);
    after = s.foes.filter((f) => (f.stun || 0) > 0).length;
    if (!used || after <= before) supplyBad.push(`lamp did not stun (${before} -> ${after})`);
  } else if (kind === 'biscuit') {
    s = firstBoard((q) => q.keepers.some((k) => k.hp > 0));
    if (!s) { supplyBad.push('no board has a living keeper for biscuit'); continue; }
    for (const k of s.keepers) { k.acted = true; k.moved = true; }
    used = SIM.useSupply(s, kind);
    const stuck = s.keepers.filter((k) => k.hp > 0 && (k.acted || k.moved)).length;
    if (!used || stuck) supplyBad.push(`biscuit left ${stuck} keeper stuck`);
  } else if (kind === 'tonic') {
    s = firstBoard((q) => q.foes.some((f) => f.res > 0 && f.type !== 'sara'));
    if (!s) { supplyBad.push('no board has a convertible foe for tonic'); continue; }
    before = s.foes.filter((f) => f.res > 0).length;
    const convBefore = s.stats.converted;
    used = SIM.useSupply(s, kind);
    after = s.foes.filter((f) => f.res > 0).length;
    if (!used || after !== before - 1) supplyBad.push(`tonic did not convert (${before} -> ${after})`);
    if (s.stats.converted !== convBefore + 1) supplyBad.push(`tonic credited ${s.stats.converted - convBefore} conversions, result reads s.stats.converted`);
  }
}
check('field-supplies', supplyBad.length === 0,
  supplyBad.length ? supplyBad.slice(0, 6).join(' · ') : 'each errand pays its supply; all 4 supplies change a real board');

// ── 9. decency: the house gate ──────────────────────────────────────────────────────────────
const audit = spawnSync(process.execPath, [path.join(ROOT, 'tools/audit.mjs')], { cwd: ROOT, encoding: 'utf8', timeout: 120000 });
const auditOut = (audit.stdout || '') + (audit.stderr || '');
check('decency', audit.status === 0 && /decency 0/.test(auditOut),
  audit.status === 0 && /decency 0/.test(auditOut)
    ? (auditOut.trim().split('\n').pop() || '').slice(0, 160)
    : `audit exit ${audit.status} · ${(auditOut.trim().split('\n').filter((l) => /^NOT /.test(l))[0] || 'no decency line').slice(0, 160)}`);

// ── 10. the two v1.10 Chronicle arcs, and the handoff ───────────────────────────────────────
const arcBad = [];
const num = (k) => Number(k.id.slice(1));
const alien = SIDE_KEEPINGS.filter((k) => num(k) >= 41 && num(k) <= 61);
const late = SIDE_KEEPINGS.filter((k) => num(k) >= 62 && num(k) <= 81);
if (alien.length !== 21) arcBad.push(`${alien.length} alien-faction errands, expected 21`);
if (late.length !== 20) arcBad.push(`${late.length} Late errands, expected 20`);
for (const k of alien) if (!/Alien-faction errand/.test(k.tip)) arcBad.push(`${k.id} is not tagged an alien-faction errand`);
for (const k of late) if (!/The Late errand|The Late finale/.test(k.tip)) arcBad.push(`${k.id} is not tagged a Late errand`);
for (const k of late) if (!/AD 2226/.test(k.when)) arcBad.push(`${k.id} when "${k.when}" is not AD 2226`);
const finale = SIDE_KEEPINGS.find((k) => k.id === 's81');
if (!finale || !/BELATED/.test(finale.title) || finale.place !== 'Airlock 0.388') arcBad.push('s81 is not the Airlock 0.388 handoff to THE BELATED');
check('chronicle-arcs', arcBad.length === 0,
  arcBad.length ? arcBad.slice(0, 6).join(' · ') + (arcBad.length > 6 ? ` (+${arcBad.length - 6})` : '')
    : '21 alien-faction (s41-s61) · 20 Late at AD 2226 (s62-s81) · s81 → THE BELATED at Airlock 0.388');

// ── 11. the v1.05 canon fixes stayed fixed ─────────────────────────────────────────────────
const canonBad = [];
const mainSrc = fs.readFileSync(path.join(ROOT, 'live/src/main.js'), 'utf8');
const storySrc = fs.readFileSync(path.join(ROOT, 'live/src/story.js'), 'utf8');
if (/ACROSS SIX CENTURIES/.test(mainSrc)) canonBad.push('main.js still says SIX CENTURIES');
if (!/ACROSS TWO THOUSAND YEARS/i.test(mainSrc) && !/Across two thousand years/.test(storySrc)) canonBad.push('no two-thousand-year follower title');
if (/Two deadpan Secret Service guards/.test(storySrc)) canonBad.push('Bazaar Milk still opens with two guards');
const rimBase = (SIDE_KEEPINGS.find((k) => k.id === 's30') || {}).base || '';
if (rimBase && rimBase !== 'k11') canonBad.push(`the rim rescue errand ${SIDE_KEEPINGS.find((k) => k.id === 's30').id} bases on ${rimBase}, expected k11`);
check('canon-v105-fixes', canonBad.length === 0, canonBad.length ? canonBad.join(' · ') : 'four guards · two thousand years · rim rescue after k11');

// ── 12. literal asset references resolve ───────────────────────────────────────────────────
const srcFiles = fs.readdirSync(path.join(ROOT, 'live/src')).filter((f) => f.endsWith('.js')).map((f) => path.join(ROOT, 'live/src', f));
srcFiles.push(path.join(ROOT, 'live/index.html'));
const refs = new Set();
for (const f of srcFiles) {
  const txt = fs.readFileSync(f, 'utf8');
  for (const m of txt.matchAll(/['"`](assets\/[^'"`$\s]+)['"`]/g)) refs.add(m[1]);
}
const broken = [...refs].filter((r) => !fs.existsSync(path.join(ROOT, 'live', r)));
check('asset-refs', broken.length === 0,
  `${refs.size} literal refs · ${refs.size - broken.length} resolve${broken.length ? ' · broken: ' + broken.join(',') : ''}`);

// ── summary ────────────────────────────────────────────────────────────────────────────────
const total = ok.length + bad.length;
console.log(`\n## Result: ${ok.length}/${total} ok${soft.length ? ` · ${soft.length} warn` : ''}`);
if (soft.length) console.log('warn: ' + soft.join(', '));
if (bad.length) console.log('fail: ' + bad.join(', '));
process.exit(bad.length ? 1 : 0);
