// probe-v115.mjs — the v1.15 release gate, read-only. FreeBuff (DeepSeek), swarm/staging4-freebuff-v115.
//
//   node swarm/staging4-freebuff-v115/probe-v115.mjs
//
// What it proves, against the live tree only (it writes nothing):
//   1  five ethereal strips: 3840x512 RGBA, six 640px poses, distinct, every one mounted by ui.js
//   2  121 side-Keepings s1..s121, each an 8x8 board, all declared `side` + `unlit`
//   3  the autopilot wins all 121 on the canonical seed, at 0 years by design
//   4  idle play falls short on the great majority of the 121
//   5  42 Easter-Egg boards, every one an existing Keeping, every one 8x8
//   6  164 leaves, one for every Keeping (43 + 121)
//   7  all four Field Supplies actually work in a battle (ink, lamp, biscuit, tonic),
//      their no-target guards return false, and the HUD only decrements on success
//   8  the portrait atlas is 104 tiles (1024 wide, whole 256px rows)
//   9  Claudia's Row 5 reads midnight blue again (decoded pixels, B > R on the dark fabric)
//  10  decency 0 and no trademarked name on the glass (tools/audit.mjs + an independent sweep)
//  11  VERSION / version.js / package.json agree on 1.15
//
// Exit 1 on any failed check. Dependency-free except playwright-core for the one pixel check;
// if it is missing, check 9 is reported NOT (never silently skipped).
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const LIVE = path.join(ROOT, 'live');
const CANON = 20261207;
const load = (f) => import(pathToFileURL(path.join(LIVE, 'src', f)).href);
const S = await load('sim.js');
const LV = await load('levels.js');
const ST = await load('story.js');
const A = await load('accents.js');
const R = await load('relics.js');
const B = await load('borrowed.js');

let pass = 0, fail = 0;
const rows = [];
const check = (ok, name, detail = '') => {
  rows.push({ ok, name, detail });
  if (ok) pass++; else fail++;
  console.log(`${ok ? 'ok ' : 'NOT'} ${name}${detail ? ' — ' + detail : ''}`);
};

// ── 11. the version trio ─────────────────────────────────────────────────────
console.log('== version ==');
const VERSION = fs.readFileSync(path.join(ROOT, 'VERSION'), 'utf8').trim();
const verSrc = fs.readFileSync(path.join(LIVE, 'src', 'version.js'), 'utf8');
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
check(VERSION === '1.15', 'VERSION is 1.15', VERSION);
check(/VERSION = '1\.15'/.test(verSrc), 'live/src/version.js is 1.15');
check(pkg.version === '1.15.0', 'package.json is 1.15.0', pkg.version);

// ── 1. the five ethereal strips ─────────────────────────────────────────────
console.log('\n== ethereal backdrops ==');
function webpSize(file) {
  const b = fs.readFileSync(file);
  const x = b.indexOf(Buffer.from('VP8X'));
  if (x >= 0) {
    const flags = b[x + 8];
    return { w: 1 + b.readUIntLE(x + 12, 3), h: 1 + b.readUIntLE(x + 15, 3), alpha: !!(flags & 0x10), bytes: b.length };
  }
  const i = b.indexOf(Buffer.from('VP8 '));
  if (i >= 0) {
    const p = i + 8; // frame tag (3) + start code (3), then 14-bit w/h
    return { w: b.readUInt16LE(p + 6) & 0x3fff, h: b.readUInt16LE(p + 8) & 0x3fff, alpha: false, bytes: b.length };
  }
  const l = b.indexOf(Buffer.from('VP8L'));
  if (l >= 0) {
    const v = b.readUInt32LE(l + 9);
    return { w: (v & 0x3fff) + 1, h: ((v >> 14) & 0x3fff) + 1, alpha: !!(v >> 28 & 1), bytes: b.length };
  }
  return null;
}
const SHEETS = ['president', 'ancient', 'medieval', 'sara', 'jonathan'];
const uiSrc = fs.readFileSync(path.join(LIVE, 'src', 'ui.js'), 'utf8');
const hashes = new Set();
for (const sheet of SHEETS) {
  const f = path.join(LIVE, 'assets', 'img', `ethereal-${sheet}.webp`);
  if (!fs.existsSync(f)) { check(false, `strip ${sheet}`, 'MISSING'); continue; }
  const size = webpSize(f);
  const sha = crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
  hashes.add(sha);
  const okSize = size && size.w === 3840 && size.h === 512 && size.alpha;
  const mounted = new RegExp(`(?:left|right|center):\\s*'${sheet}'`).test(uiSrc);
  check(okSize, `strip ${sheet} is 3840x512 RGBA`, size ? `${size.w}x${size.h} alpha=${size.alpha} ${Math.round(size.bytes / 1024)}KB` : 'unparseable');
  check(mounted, `strip ${sheet} is mounted by ui.js`);
}
check(hashes.size === SHEETS.length, 'all five strips are distinct', `${hashes.size}/5 distinct hashes`);
check(/function mountEthereal/.test(uiSrc), 'mountEthereal still present');

// ── 2/3/4. the 121 side-Keepings ────────────────────────────────────────────
console.log('\n== the Wider Chronicle (121) ==');
const side = LV.SIDE_KEEPINGS;
check(side.length === 121, '121 side-Keepings', String(side.length));
const idSet = new Set(side.map((k) => k.id));
const missingIds = [];
for (let i = 1; i <= 121; i++) if (!idSet.has('s' + i)) missingIds.push('s' + i);
check(!missingIds.length, 'ids s1..s121 contiguous', missingIds.length ? 'missing ' + missingIds.slice(0, 8).join(',') : 'all present');
const badBoards = side.filter((k) => !Array.isArray(k.map) || k.map.length !== 8 || k.map.some((r) => r.length !== 8));
check(!badBoards.length, 'every side board is 8x8', badBoards.map((k) => k.id).join(',') || '121/121');
check(side.every((k) => k.side && k.unlit), 'every side-Keeping is side + unlit');
check(side.every((k) => k.target > 0 && k.rounds > 0), 'every side-Keeping has a target and rounds');

const autoFail = [];
for (const L of side) {
  const s = S.autoplay(L.id, CANON);
  const r = s.result || { won: false, years: -1 };
  if (!r.won || r.years !== 0) autoFail.push(`${L.id}:${r.won ? r.years + 'y' : 'LOSS'}`);
}
check(!autoFail.length, 'autopilot wins all 121 at 0 years', autoFail.length ? `${autoFail.length} failed: ${autoFail.slice(0, 8).join(' ')}` : '121/121 WIN · 0y');

let idleShort = 0;
for (const L of side) {
  const s = S.newKeeping(L.id, CANON);
  let g = 0;
  while (s.phase === 'player' && g++ < 40) S.endTurn(s);
  const r = s.result || { won: false, living: 0 };
  if (!r.won || r.living < L.target) idleShort++;
}
check(idleShort >= Math.ceil(side.length * 0.6), 'idle play falls short on the majority', `${idleShort}/121 short`);

// ── 5. Easter Eggs ──────────────────────────────────────────────────────────
console.log('\n== Easter Eggs ==');
check(LV.EGG_BOARDS.length === 42, '42 Easter-Egg boards', String(LV.EGG_BOARDS.length));
const allIds = new Set(LV.ALL_KEEPINGS.map((k) => k.id));
const orphanEggs = LV.EGG_BOARDS.filter((id) => !allIds.has(id));
check(!orphanEggs.length, 'every egg board exists', orphanEggs.join(',') || '42/42 resolve');
const eggDupes = LV.EGG_BOARDS.filter((id, i) => LV.EGG_BOARDS.indexOf(id) !== i);
check(!eggDupes.length, 'egg boards are unique', eggDupes.join(',') || 'no duplicates');
const badEggBoards = LV.EGG_BOARDS.filter((id) => {
  const k = LV.ALL_KEEPINGS.find((x) => x.id === id);
  return !k || k.map.length !== 8 || k.map.some((r) => r.length !== 8);
});
check(!badEggBoards.length, 'every egg board is a real 8x8 board', badEggBoards.join(',') || '42/42');

// ── 6. leaves ───────────────────────────────────────────────────────────────
console.log('\n== leaves ==');
const leafIds = new Set(Object.keys(ST.LEAVES));
const missingLeaves = LV.ALL_KEEPINGS.map((k) => k.id).filter((id) => !leafIds.has(id));
check(Object.keys(ST.LEAVES).length === LV.ALL_KEEPINGS.length, 'one leaf per Keeping', `${Object.keys(ST.LEAVES).length}/${LV.ALL_KEEPINGS.length}`);
check(!missingLeaves.length, 'every Keeping has its leaf', missingLeaves.slice(0, 8).join(',') || 'all present');

// ── 7. the four Field Supplies, in a battle ─────────────────────────────────
console.log('\n== Field Supplies ==');
check(Object.keys(S.SUPPLY_META).length === 4, 'four supplies declared', Object.keys(S.SUPPLY_META).join(','));
const camp = S.newCampaign();
check(['ink', 'lamp', 'biscuit', 'tonic'].every((k) => typeof camp.supplies[k] === 'number'), 'campaign carries all four counters');

function fixture() { return S.newKeeping('s1', CANON); }
{
  const s = fixture();
  const empty = Object.values(s.shelves).find((sh) => !sh.copy);
  const before = S.countLiving(s);
  const ok = S.useSupply(s, 'ink') && empty && empty.copy === true && S.countLiving(s) === before + 1;
  check(ok, 'ink writes a copy', `copies ${before} -> ${S.countLiving(s)}`);
}
{
  const s = fixture();
  const t = s.foes.find((f) => f.res > 0);
  const ok = t && S.useSupply(s, 'lamp') && t.cancelled === s.round && t.intent === null;
  check(ok, 'lamp wards a speaking foe', t ? `${t.type} cancelled at r${s.round}` : 'no foe');
}
{
  const s = fixture();
  for (const k of s.keepers) { k.acted = true; k.moved = true; }
  const ok = S.useSupply(s, 'biscuit') && s.keepers.filter((k) => k.hp > 0).every((k) => !k.acted && !k.moved);
  check(ok, 'biscuit refreshes the party');
}
{
  const s = fixture();
  const victim = s.foes.find((f) => f.res > 0 && !S.FOES[f.type]?.boss);
  const beforeFoes = s.foes.length, beforeCopies = S.countLiving(s), beforeConv = s.stats.converted;
  const ok = victim && S.useSupply(s, 'tonic') && s.foes.length === beforeFoes - 1 &&
    s.stats.converted === beforeConv + 1 && S.countLiving(s) === beforeCopies + 1;
  check(ok, 'tonic converts a foe and credits s.stats.converted', `conv ${beforeConv} -> ${s.stats.converted}`);
}
{
  const s = fixture();
  for (const sh of Object.values(s.shelves)) sh.copy = true;
  check(S.useSupply(s, 'ink') === false, 'ink refuses when every shelf is full');
}
{
  const s = fixture();
  for (const k of s.keepers) k.hp = 0;
  check(S.useSupply(s, 'biscuit') === false, 'biscuit refuses with no living Keeper');
}
{
  const s = fixture();
  s.foes = s.foes.filter((f) => S.FOES[f.type]?.boss);
  check(S.useSupply(s, 'tonic') === false, 'tonic refuses when only bosses remain');
}
{
  const mainSrc = fs.readFileSync(path.join(LIVE, 'src', 'main.js'), 'utf8');
  const guard = mainSrc.indexOf('if (!S.useSupply(s, kind))');
  const dec = mainSrc.indexOf('sup[kind] -= 1', guard);
  check(guard > 0 && dec > guard, 'HUD decrements only after useSupply succeeds');
}

// ── 8. the atlas ────────────────────────────────────────────────────────────
console.log('\n== portrait atlas ==');
const atlasFile = path.join(LIVE, 'assets', 'tex', 'portraits-photo.webp');
if (!fs.existsSync(atlasFile)) check(false, 'atlas present', 'MISSING');
else {
  const size = webpSize(atlasFile);
  const tiles = size ? 4 * Math.floor(size.h / 256) : 0;
  check(size && size.w === 1024 && size.h % 256 === 0, 'atlas is 1024 wide, whole rows', size ? `${size.w}x${size.h}` : 'unparseable');
  check(tiles === 104, '104 atlas tiles', String(tiles));
}

// ── 9. Claudia row 5 reads blue ─────────────────────────────────────────────
console.log('\n== Claudia Row 5 ==');
async function row5Stats() {
  const { chromium } = await import('playwright-core');
  const chrome = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
  const browser = await chromium.launch({ executablePath: chrome, headless: true, args: ['--allow-file-access-from-files'] });
  try {
    const page = await browser.newPage();
    const data = fs.readFileSync(path.join(LIVE, 'assets', 'tex', 'claudia-heads.webp')).toString('base64');
    return await page.evaluate(async (b64) => {
      const img = new Image();
      img.src = 'data:image/webp;base64,' + b64;
      await img.decode();
      const c = document.createElement('canvas');
      c.width = img.width; c.height = img.height;
      const g = c.getContext('2d');
      g.drawImage(img, 0, 0);
      if (img.width !== 1024 || img.height % 256 || img.height / 256 !== 5) return { dims: `${img.width}x${img.height}` };
      let n = 0, r = 0, gg = 0, bb = 0;
      for (let f = 0; f < 4; f++) {
        // the uniform, chest below the collar (Claude's v1.10 QA region)
        const d = g.getImageData(f * 256 + 60, 4 * 256 + 195, 136, 55).data;
        for (let i = 0; i < d.length; i += 4) {
          const R = d[i], G = d[i + 1], Bv = d[i + 2];
          if (Math.max(R, G, Bv) < 90 && Math.max(R, G, Bv) > 12) { n++; r += R; gg += G; bb += Bv; }
        }
      }
      return n ? { dims: `${img.width}x${img.height}`, n, r: r / n, g: gg / n, b: bb / n, br: bb / n - r / n } : { dims: `${img.width}x${img.height}`, n: 0 };
    }, data);
  } finally { await browser.close(); }
}
try {
  const st = await row5Stats();
  if (!st || st.n === 0) check(false, 'row 5 fabric pixels readable', JSON.stringify(st));
  else check(st.dims === '1024x1280' && st.br > 1.5, 'Row 5 uniform reads midnight blue (B > R)', `${st.dims} · dark n=${st.n} · mean ${Math.round(st.r)} ${Math.round(st.g)} ${Math.round(st.b)} · B-R ${st.br.toFixed(1)}`);
} catch (e) {
  check(false, 'Row 5 pixel check could not run', e.message.split('\n')[0]);
}

// ── 10. decency / franchise ─────────────────────────────────────────────────
console.log('\n== decency ==');
try {
  const out = execFileSync(process.execPath, [path.join(ROOT, 'tools', 'audit.mjs')], { encoding: 'utf8' });
  const line = out.split(/\r?\n/).filter(Boolean).pop() || '';
  check(/AUDIT OK/.test(out) && /decency 0/.test(out), 'tools/audit.mjs green with decency 0', line.slice(0, 140));
} catch (e) {
  const out = String(e.stdout || '') + String(e.stderr || '');
  check(false, 'tools/audit.mjs green', (out.split(/\r?\n/).filter(Boolean).pop() || e.message).slice(0, 140));
}
{
  const glass = [];
  const walk = (v) => { if (typeof v === 'string') glass.push(v); else if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v === 'object') Object.values(v).forEach(walk); };
  walk(A.ACCENTS); walk(ST); walk(LV.KEEPINGS); walk(LV.SIDE_KEEPINGS); walk(LV.EXTRA_CAST); walk(R.RELICS);
  glass.push(uiSrc);
  const text = glass.join('\n');
  const BAD = /\b(fuck\w*|shit\w*|bitch\w*|cunt|whore\w*|slut\w*|tits|titties|cock|dick|pussy|nigg\w*|retard\w*|fag\w*|rape\w*|porn\w*|horny|goon(ing)?|trump|biden|obama|kamala|musk|elon|netanyahu|hitler|himmler|nazi\w*)\b/i;
  const TM = /dungeons\s*(&|and)\s*dragons|\bD&D\b|\bTSR\b|wizards of the coast|star wars|battlestar|caprica|cylon/i;
  const bad = text.match(BAD), tm = text.match(TM);
  check(!bad, 'independent decency sweep', bad ? bad[0] : '0 hits');
  check(!tm, 'independent franchise sweep', tm ? tm[0] : '0 hits');
}

// ── summary ─────────────────────────────────────────────────────────────────
console.log(`\nPROBE ${fail ? 'FAIL' : 'OK'} · ${pass}/${pass + fail} checks`);
if (fail) {
  console.log('failing:');
  for (const r of rows) if (!r.ok) console.log('  -', r.name + (r.detail ? ' — ' + r.detail : ''));
}
process.exit(fail ? 1 : 0);
