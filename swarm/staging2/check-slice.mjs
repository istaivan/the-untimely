#!/usr/bin/env node
// swarm/staging2/check-slice.mjs — proves boards-claudia-slice.js as if landed, without touching live/.
// Builds two temp copies of live/src: BASE (as landed) and SLICE (KEEPER_ADDS, TEXT_INSERTS, CAST_ADD, FOES_ADD,
// and optionally the K39_WEB variant). For every changed board it flies the autopilot at the house seed (plus
// seeds 1-2) and the IDLE control (every Keeper waits), and prints BASE vs SLICE margins.
// Bars: anchors unique in live text; speakers cast; keepers on floor; spawns on plain floor; decency/trademark
// gates; autopilot wins at full years on every seed; idle may not get BETTER than it was (no free win added).
// Usage: node swarm/staging2/check-slice.mjs [--no-web]
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.resolve(HERE, '..', '..', 'live', 'src');
const WEB = !process.argv.includes('--no-web');
const P = await import(pathToFileURL(path.join(HERE, 'boards-claudia-slice.js')).href);
const fails = [], notes = [];
const ok = (c, m) => { if (!c) fails.push(m); };

function copySrc(tag) {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), `untimely-${tag}-`));
  for (const f of fs.readdirSync(SRC)) if (f.endsWith('.js')) fs.copyFileSync(path.join(SRC, f), path.join(d, f));
  return d;
}
const slicePath = JSON.stringify(pathToFileURL(path.join(HERE, 'boards-claudia-slice.js')).href);
const base = copySrc('base'), slice = copySrc('slice');

// SLICE: FOES rows (inserted after the gluck row), keepers, k39 web, cast, text inserts
let sim = fs.readFileSync(path.join(slice, 'sim.js'), 'utf8');
const GL = sim.match(/\n  gluck: \{[^\n]*\},\n/);
ok(GL, 'sim.js FOES gluck row found (anchor for FOES_ADD)');
if (GL) sim = sim.replace(GL[0], GL[0] + Object.entries(P.FOES_ADD).map(([k, v]) => `  ${k}: ${JSON.stringify(v)},\n`).join(''));
fs.writeFileSync(path.join(slice, 'sim.js'), sim);
let lv = fs.readFileSync(path.join(slice, 'levels.js'), 'utf8');
lv = `import * as SLICE from ${slicePath};\n` + lv + `
for (const a of SLICE.KEEPER_ADDS) { const b = KEEPINGS.find((k) => k.id === a.board); b.keepers = b.keepers.concat([a.keeper]); }
${WEB ? "Object.assign(KEEPINGS.find((k) => k.id === 'k39'), SLICE.K39_WEB);" : ''}
Object.assign(EXTRA_CAST, SLICE.CAST_ADD);
`;
fs.writeFileSync(path.join(slice, 'levels.js'), lv);
let st = fs.readFileSync(path.join(slice, 'story.js'), 'utf8');
st = `import * as SLICE from ${slicePath};\n` + st + `
for (const t of SLICE.TEXT_INSERTS) { const part = KEEP_TEXT[t.board][t.part]; const i = part.findIndex(([w, s]) => w === t.after[0] && s.startsWith(t.after[1])); if (i >= 0) part.splice(i + 1, 0, ...t.lines); }
`;
fs.writeFileSync(path.join(slice, 'story.js'), st);

const imp = (d, f) => import(pathToFileURL(path.join(d, f)).href);
const B = { S: await imp(base, 'sim.js'), A: await imp(base, 'accents.js') };
const Z = { S: await imp(slice, 'sim.js'), A: await imp(slice, 'accents.js'), LV: await imp(slice, 'levels.js'), ST: await imp(slice, 'story.js') };
const LIVE_ST = await import(pathToFileURL(path.join(SRC, 'story.js')).href);

// anchors are unique in LIVE text (what muse will land against)
for (const t of P.TEXT_INSERTS) {
  const part = LIVE_ST.KEEP_TEXT[t.board] && LIVE_ST.KEEP_TEXT[t.board][t.part];
  const hits = part ? part.filter(([w, s]) => w === t.after[0] && s.startsWith(t.after[1])).length : 0;
  ok(hits === 1, `${t.id}: anchor ${t.after[0]} "${t.after[1]}" unique in live ${t.board}.${t.part} (found ${hits})`);
  for (const [w] of t.lines) ok(Z.ST.CAST[w] || Z.LV.EXTRA_CAST[w], `${t.id}: speaker ${w} is cast`);
}
const changed = [...new Set([...P.KEEPER_ADDS.map((a) => a.board), ...(WEB ? ['k39'] : [])])];
for (const id of changed) {
  const L = Z.LV.KEEPINGS.find((k) => k.id === id);
  for (const [, who, x, y] of L.keepers) ok('.sC'.includes(L.map[y][x]), `${id} keeper ${who} on floor (${x},${y} '${L.map[y][x]}')`);
  const baseL = (await imp(base, 'levels.js')).KEEPINGS.find((k) => k.id === id);
  const sameSpawns = JSON.stringify(baseL.spawns) === JSON.stringify(L.spawns) && JSON.stringify(baseL.map) === JSON.stringify(L.map);
  for (const list of Object.values(L.spawns)) for (const [ty, x, y] of list) {
    ok(Z.S.FOES[ty], `${id} spawn type ${ty} exists`);
    if (L.map[y][x] !== '.') (sameSpawns ? notes : fails).push(`${id} spawn ${ty} at ${x},${y} sits on '${L.map[y][x]}'${sameSpawns ? ' (pre-existing in live; sim relocates it to the nearest floor)' : ''}`);
  }
  ok(L.map.length === 8 && L.map.every((r) => r.length === 8) && L.map.join('').includes('C'), `${id} map 8x8 with a starting copy`);
}
const text = [...P.TEXT_INSERTS.flatMap((t) => t.lines.map(([, s]) => s)), ...Object.values(P.CAST_ADD).flatMap((c) => [c.name, c.who, c.era]), WEB ? P.K39_WEB.tip : '', ...Object.values(P.FOES_ADD).map((f) => f.label)].join('\n');
const BAD = /\b(fuck\w*|shit\w*|bitch\w*|cunt|whore\w*|slut\w*|tits|cock|dick|pussy|nigg\w*|retard\w*|fag\w*|rape\w*|porn\w*|trump|biden|obama|musk|elon|hitler|nazi\w*)\b/i;
const TM = /star trek|star wars|battlestar|caprica|cylon|anthropic|suno|aurorix|\bsara\b|s\.a\.r\.a|spider|\bhush\b|marvel|tolkien|gandalf|asimov|daneel/i;   // reveal gating: no name for her or the Hush on the glass
ok(!BAD.test(text), `decency gate (${(text.match(BAD) || [])[0]})`);
ok(!TM.test(text), `no borrowed name on the glass (${(text.match(TM) || [])[0]})`);

// fly: autopilot (seeds CANON, 1, 2) and idle, BASE vs SLICE
const CANON = 20261207;
const idle = (S, id) => { const s = S.newKeeping(id, CANON); let g = 0; while (s.phase === 'player' && g++ < 40) S.endTurn(s); return s.result; };
const fly = (S, id, seed) => { const st = S.autoplay(id, seed); return { ...st.result, slopped: st.stats.slopped, prebut: st.stats.prebut, conv: st.stats.converted, spider: st.events ? 0 : 0, foesLeft: st.foes.map((f) => f.type).join('+') }; };
const fmt = (r) => `${r.won ? 'win' : 'LOSS'} ${r.living}/${r.target} ${r.years}y`;
console.log('board  verb    | BASE auto (canon,1,2)            idle      | SLICE auto (canon,1,2)           idle');
for (const id of changed) {
  const verb = (P.KEEPER_ADDS.find((a) => a.board === id) || {}).verb || 'WEB';
  const ba = [CANON, 1, 2].map((sd) => fly(B.S, id, sd)), za = [CANON, 1, 2].map((sd) => fly(Z.S, id, sd));
  const bi = idle(B.S, id), zi = idle(Z.S, id);
  const max = Z.A.keepYears(id);
  console.log(`${id.padEnd(6)} ${verb.padEnd(7)} | ${ba.map(fmt).join(' · ').padEnd(32)} ${fmt(bi).padEnd(9)} | ${za.map(fmt).join(' · ').padEnd(32)} ${fmt(zi)}`);
  console.log(`       slice canon: shortened ${za[0].slopped} · prebuttals ${za[0].prebut} · converted ${za[0].conv} · foes standing at end: ${za[0].foesLeft || 'none'}`);
  za.forEach((r, i) => ok(r.won && r.years === max, `${id} SLICE autopilot seed ${[CANON, 1, 2][i]} wins at full years (${fmt(r)}, max ${max})`));
  const idleScore = (r) => (r.won ? 100 : 0) + r.living;
  ok(idleScore(zi) <= idleScore(bi) || !zi.won || zi.years < max || max === 0 && zi.living < zi.target,
    `${id} idle not made easier by the slice (BASE ${fmt(bi)} → SLICE ${fmt(zi)})`);
}
for (const d of [base, slice]) fs.rmSync(d, { recursive: true, force: true });
if (notes.length) console.log('NOTES (not failures):\n- ' + notes.join('\n- '));
console.log(fails.length ? `SLICE FAIL · ${fails.length}\n- ` + fails.join('\n- ') : `SLICE OK · ${P.TEXT_INSERTS.length} inserts · ${changed.length} boards flown base-vs-slice · web ${WEB ? 'on' : 'off'}`);
process.exit(fails.length ? 1 : 0);
