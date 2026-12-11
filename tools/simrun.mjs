// simrun.mjs â€” fly all canonical Keepings headless on the autopilot, N seeds, and report.
//   node tools/simrun.mjs [seeds=3]
// Two policies per Keeping:
//   AUTOPILOT  the planner the browser uses (T) â€” must WIN every Keeping on every seed, and reach the
//              full years (target copies) on the canonical seed, so the canon ending (200 years) exists.
//   IDLE       every Keeper waits every turn â€” must LOSE or fall short somewhere, or the Keepings are
//              not a game.
// Exit 1 if the autopilot fails any Keeping or the campaign total is not 200 on the canonical seed.
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const S = await import(pathToFileURL(path.join(ROOT, 'live', 'src', 'sim.js')).href);
const OW = await import(pathToFileURL(path.join(ROOT, 'live', 'src', 'overworld.js')).href);
const { keepYears } = await import(pathToFileURL(path.join(ROOT, 'live', 'src', 'accents.js')).href);
const seeds = +(process.argv[2] || 3);
const only = process.argv[3] || null;
const CANON = 20261207;

function idle(id, seed) {
  const s = S.newKeeping(id, seed);
  let g = 0;
  while (s.phase === 'player' && g++ < 40) S.endTurn(s);
  return s;
}

let fails = 0, canonYears = 0, idleShort = 0;
const t0 = Date.now();
for (const L of S.KEEPINGS) {
  if (only && L.id !== only) continue;
  const rows = [];
  for (let i = 0; i < seeds; i++) {
    const seed = CANON + i * 7919;
    const s = S.autoplay(L.id, seed);
    const r = s.result || { won: false, living: 0, years: 0 };
    if (!r.won) fails++;
    if (i === 0) { canonYears += r.years; if (r.years < keepYears(L.id)) fails++; }
    rows.push(`${r.won ? 'WIN ' : 'LOSS'} ${r.living}/${L.target} ${String(r.years).padStart(2)}y conv=${s.stats.converted} swept=${s.stats.swept} exp=${s.stats.expired} resp=${s.stats.respawned}`);
  }
  const id0 = idle(L.id, CANON);
  const ir = id0.result || { won: false, years: 0, living: 0 };
  if (!ir.won || ir.years < keepYears(L.id)) idleShort++;
  console.log(`${L.id.padEnd(4)} ${L.title.padEnd(26)} max ${String(keepYears(L.id)).padStart(2)}y | AUTO ${rows.join(' | ')} | IDLE ${ir.won ? 'win ' : 'LOSS'} ${ir.living}/${L.target} ${ir.years}y`);
}
// â”€â”€ THE WIDER CHRONICLE (side-Keepings): autopilot must win, idle must fall short, years always 0
let sideFails = 0, sideIdleShort = 0, sideN = 0;
for (const L of S.SIDE_KEEPINGS) {
  if (only && L.id !== only) continue;
  sideN++;
  const rows = [];
  for (let i = 0; i < seeds; i++) {
    const s = S.autoplay(L.id, CANON + i * 7919);
    const r = s.result || { won: false, living: 0, years: -1, points: 0 };
    if (!r.won || r.years !== 0) sideFails++;
    rows.push(`${r.won ? 'WIN ' : 'LOSS'} ${r.living}/${L.target} ${r.points}pts unlit=${s.stats.unlit}`);
  }
  const id0 = idle(L.id, CANON);
  const ir = id0.result || { won: false, living: 0 };
  if (!ir.won || ir.living < L.target) sideIdleShort++;
  console.log(`${L.id.padEnd(4)} ${L.title.padEnd(26)} side ${L.accent} | AUTO ${rows.join(' | ')} | IDLE ${ir.won ? 'win ' : 'LOSS'} ${ir.living}/${L.target}`);
}
// â”€â”€ THE OTHER SHORE: every point of interest reachable on foot, every chart proven
const shore = OW.shoreReport();
if (shore.missing.length || shore.citadelSteps <= 0) { console.log('NOT shore unreachable: ' + shore.missing.join(',')); fails++; }
else console.log(`SHORE 64x64 + ${shore.planetoids} planetoids Â· citadel ${shore.citadelSteps} steps on foot Â· towns ${shore.towns} Â· seals ${shore.seals} Â· gates ${shore.gates} Â· seams ${Object.values(shore.charts).reduce((n, c) => n + c.seams, 0)}`);
const secs = ((Date.now() - t0) / 1000).toFixed(1);
if (!only && canonYears !== 200) fails++;
if (!only && idleShort < Math.ceil(S.KEEPINGS.length * 0.6)) fails++;
fails += sideFails;
if (!only && sideIdleShort < Math.ceil(sideN * 0.6)) fails++;
console.log(`SIM ${fails === 0 ? 'OK' : 'FAIL'} Â· autopilot campaign ${canonYears}/200 years on the canonical seed Â· idle play falls short on ${idleShort}/${S.KEEPINGS.length} Â· chronicle ${sideN - 0}/${sideN} boards, idle short ${sideIdleShort}/${sideN} Â· ${seeds} seed(s) Â· ${secs}s`);
process.exit(fails === 0 ? 0 : 1);

