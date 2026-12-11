#!/usr/bin/env node
// swarm/staging2/check-staging.mjs — proves claude's staged boards as if they had landed, without
// touching live/. A staged board REPLACES a live board with the same id (so a landed or placeholder id is
// tested as staged, never shadowed). Copies live/src to a temp dir, merges the staged boards, cast, text and leaves, applies
// the `joins` sim patch (swarm/staging2/sim-joins.patch.md) to the COPY, then:
//   1. the audit's per-board bars (8x8, starts with a copy, keepers cast and on floor, brief >= 3,
//      win, lose, leaf > 120, every speaker cast), the decency gate and the trademark gate;
//   2. CLAUDIA's era word budget (40 characters in 1812);
//   3. the autopilot flies each board at the house seed and must win at the full years of its Accents.
// Usage: node swarm/staging2/check-staging.mjs [boards-vi.js boards-ix.js ...]
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..');
const files = process.argv.slice(2).length ? process.argv.slice(2) : ['boards-vi.js'];
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'untimely-stage-'));
const src = path.join(ROOT, 'live', 'src');
for (const f of fs.readdirSync(src)) if (f.endsWith('.js')) fs.copyFileSync(path.join(src, f), path.join(tmp, f));

const fails = [];
const ok = (c, m) => { if (!c) fails.push(m); };
const mods = [];
for (const f of files) mods.push({ f, m: await import(pathToFileURL(path.join(HERE, f)).href) });

// merge into the copies
const pick = (m, re) => Object.entries(m).filter(([k]) => re.test(k)).map(([, v]) => v);
const imports = files.map((f, i) => `import * as STAGE${i} from ${JSON.stringify(pathToFileURL(path.join(HERE, f)).href)};`).join('\n');
let lv = fs.readFileSync(path.join(tmp, 'levels.js'), 'utf8');
ok(lv.includes('export const ALL_KEEPINGS'), 'levels.js ALL_KEEPINGS anchor found');
lv = imports + '\n' + lv.replace('export const ALL_KEEPINGS', files.map((_, i) =>
  `for (const [k, v] of Object.entries(STAGE${i})) if (/^BOARDS_/.test(k)) for (const b of v) { const j = KEEPINGS.findIndex((q) => q.id === b.id); if (j >= 0) KEEPINGS[j] = b; else KEEPINGS.push(b); }`).join('\n') + '\nexport const ALL_KEEPINGS')
  + '\n' + files.map((_, i) => `for (const [k, v] of Object.entries(STAGE${i})) if (/^CAST_/.test(k)) Object.assign(EXTRA_CAST, v);`).join('\n') + '\n';
fs.writeFileSync(path.join(tmp, 'levels.js'), lv);
let st = fs.readFileSync(path.join(tmp, 'story.js'), 'utf8');
st = imports + '\n' + st + '\n' + files.map((_, i) =>
  `for (const [k, v] of Object.entries(STAGE${i})) { if (/^TEXT_/.test(k)) Object.assign(KEEP_TEXT, v); if (/^LEAVES_/.test(k)) Object.assign(LEAVES, v); }`).join('\n') + '\n';
fs.writeFileSync(path.join(tmp, 'story.js'), st);
// the joins patch, applied to the copy exactly as staged for live
let sim = fs.readFileSync(path.join(tmp, 'sim.js'), 'utf8');
const ANCHOR = '  for (const [type, x, y] of (L.spawns[s.round] || [])) placeFoe(s, type, x, y);\n';
ok(sim.includes(ANCHOR), 'sim.js enemyPhase anchor found for the joins patch');
sim = sim.replace(ANCHOR, ANCHOR + '  for (const [cls, who, x, y] of ((L.joins && L.joins[s.round]) || [])) joinKeeper(s, cls, who, x, y);\n');
sim = sim.replace('export function enemyPhase(s) {', `// A Keeper who arrives mid-Keeping (levels.js \`joins: { round: [[class, cast, x, y]] }\`): placed on the
// nearest free floor or shelf to (x, y) at the start of that round, before the enemies plan.
function joinKeeper(s, cls, who, x, y) {
  let spot = null, bestD = 99;
  for (let ty = 0; ty < H; ty++) for (let tx = 0; tx < W; tx++) {
    const t = tileAt(s, tx, ty);
    if ((t !== '.' && t !== 's') || keeperAt(s, tx, ty) || foeAt(s, tx, ty)) continue;
    const d = Math.abs(tx - x) + Math.abs(ty - y);
    if (d < bestD) { bestD = d; spot = { x: tx, y: ty }; }
  }
  if (!spot) return null;
  const C = CLASSES[cls];
  const k = { id: 'K' + s.keepers.length, cls, who, x: spot.x, y: spot.y, hp: C.hp, maxhp: C.hp, moved: false, acted: false, carry: false, early: false, joined: s.round };
  s.keepers.push(k);
  s.events.push({ t: 'join', id: k.id, who, x: k.x, y: k.y });
  return k;
}

export function enemyPhase(s) {`);
fs.writeFileSync(path.join(tmp, 'sim.js'), sim);

const LV = await import(pathToFileURL(path.join(tmp, 'levels.js')).href);
const ST = await import(pathToFileURL(path.join(tmp, 'story.js')).href);
const S = await import(pathToFileURL(path.join(tmp, 'sim.js')).href);
const A = await import(pathToFileURL(path.join(tmp, 'accents.js')).href);
const isCast = (w) => ST.CAST[w] || LV.EXTRA_CAST[w];

const BUDGET = { 1812: 40 };   // CLAUDIA's cam drum, by year of the board
const lines = [];
for (const { f, m } of mods) {
  for (const B of pick(m, /^BOARDS_/).flat()) {
    const T = ST.KEEP_TEXT[B.id];
    ok(T && T.brief && T.brief.length >= 3 && T.win && T.win.length && T.lose && T.lose.length, `${B.id} has briefing (>=3), envoi and loss line`);
    ok(ST.LEAVES[B.id] && ST.LEAVES[B.id].text.length > 120, `${B.id} has a leaf over 120 characters`);
    ok(B.map.length === 8 && B.map.every((r) => r.length === 8), `${B.id} map is 8x8`);
    ok(B.map.join('').includes('C'), `${B.id} starts with a copy`);
    for (const [, who, x, y] of B.keepers.concat(Object.values(B.joins || {}).flat()))
      ok(isCast(who), `${B.id} keeper ${who} is cast`), ok('.sC'.includes(B.map[y][x]), `${B.id} keeper ${who} stands on floor`);
    for (const list of Object.values(B.spawns)) for (const [ty, x, y] of list) {
      ok(S.FOES[ty], `${B.id} spawn type ${ty} exists`);
      ok(B.map[y][x] === '.', `${B.id} spawn ${ty} at ${x},${y} is on plain floor (have '${B.map[y][x]}')`);
    }
    ok(A.keepYears(B.id) > 0 || B.bridge || B.coda, `${B.id} carries Accent years (${A.keepYears(B.id)})`);
    for (const part of ['brief', 'join', 'win', 'lose']) for (const [w, t] of (T && T[part]) || []) {
      ok(isCast(w), `${B.id} speaker ${w} is cast`);
      lines.push(t);
      const yr = parseInt(B.when, 10);
      if (w === 'CLAUDIA' && BUDGET[yr]) ok(t.length <= BUDGET[yr], `${B.id} CLAUDIA line within ${BUDGET[yr]} chars in ${yr}: "${t}" (${t.length})`);
    }
    lines.push(B.title, B.tip, B.place, B.copy, ST.LEAVES[B.id] ? ST.LEAVES[B.id].text : '');
  }
  for (const c of pick(m, /^CAST_/)) for (const v of Object.values(c)) lines.push(v.name, v.who, v.era);
}
const text = lines.join('\n');
const BAD = /\b(fuck\w*|shit\w*|bitch\w*|cunt|whore\w*|slut\w*|tits|titties|cock|dick|pussy|nigg\w*|retard\w*|fag\w*|rape\w*|porn\w*|horny|goon(ing)?|trump|biden|obama|kamala|musk|elon|netanyahu|hitler|himmler|nazi\w*)\b/i;
const TM = /dungeons\s*(&|and)\s*dragons|\bD&D\b|\bTSR\b|wizards of the coast|star wars|star trek|battlestar|caprica|cylon|anthropic|toshiba|suno/i;
ok(!BAD.test(text), `decency gate (${(text.match(BAD) || [])[0]})`);
ok(!TM.test(text), `no trademarked name on the glass (${(text.match(TM) || [])[0]})`);

// the autopilot, at the house seed, must secure every year the board's Accents carry
const report = [];
for (const { m } of mods) for (const B of pick(m, /^BOARDS_/).flat()) {
  const s = S.autoplay(B.id, 20261207);
  const r = s.result || {};
  const joined = s.keepers.filter((k) => k.joined).map((k) => `${k.who}@r${k.joined}`).join(',');
  report.push(`${B.id} won=${r.won} living=${r.living}/${r.target} years=${r.years}/${r.maxYears} rounds=${r.round}${joined ? ' joined=' + joined : ''}`);
  ok(r.won && r.years === r.maxYears, `${B.id} autopilot secures full years (won=${r.won}, ${r.years}/${r.maxYears})`);
}
console.log(report.join('\n'));
fs.rmSync(tmp, { recursive: true, force: true });
console.log(fails.length ? `STAGING FAIL · ${fails.length}\n- ` + fails.join('\n- ') : `STAGING OK · ${files.join(', ')} · ${report.length} boards · ${text.length.toLocaleString()} chars checked`);
process.exit(fails.length ? 1 : 0);
