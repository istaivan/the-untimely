// overworld.js — THE OTHER SHORE and its planetoids: tile charts at the Hem, reached by lamp gate.
// Pure: no DOM, no Phaser, no Math.random (the kernel hash is the only dice), flown headless by
// tools/simrun.mjs (reachability per chart is proved) exactly like sim.js flies the boards.
//
// The Shore (64x64) is the alternate planet where the AI keeps its core. Four planetoid charts
// (24x24) hang off its gate net: harvest locales Evercookie's buggy could theoretically reach.
// Lamp gates are Oort-cloud portal technology of the 21st century, learned a little later than
// FTL; they travel in phase-locked pairs, found by counting steps in sevens (the Unlit go unlit).
// Everything here is additive: points, leaves, seals and harvest — never years, never canon.
import { K } from './kernels.js';

// terrain: 0 deep ice · 1 ice plain · 2 shelf rock · 3 lamp field (safe) · 4 summary swamp ·
//          5 ridge · 6 shore path · 7 harvest seam (planetoids; passable, depletes)
export const TERRAIN = ['deep ice', 'ice plain', 'shelf rock', 'lamp field', 'summary swamp', 'ridge', 'shore path', 'harvest seam'];
const PASS = new Set([1, 2, 3, 4, 6, 7]);
const ENCOUNTER = [0, 7, 10, 0, 16, 0, 4, 6];
const key = (x, y) => x + ',' + y;

function field(seed, x, y, cell) {
  const gx = Math.floor(x / cell), gy = Math.floor(y / cell);
  const fx = (x % cell) / cell, fy = (y % cell) / cell;
  const v = (a, b) => (K.wc_hash(seed + a * 131, b * 197 + a) % 1000) / 1000;
  const top = v(gx, gy) * (1 - fx) + v(gx + 1, gy) * fx;
  const bot = v(gx, gy + 1) * (1 - fx) + v(gx + 1, gy + 1) * fx;
  return top * (1 - fy) + bot * fy;
}
function makeChart(w, h, seed, opts = {}) {
  const tiles = new Uint8Array(w * h);
  const lo = opts.lo ?? 0.3, hi = opts.hi ?? 0.82, mid = opts.mid ?? 0.66;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const e = field(seed, x, y, 9), m = field(seed + 19109, x, y, 7);
    let t = 1;
    if (e < lo) t = 0; else if (e > hi) t = 5; else if (e > mid) t = 2; else if (m > (opts.swamp ?? 0.74)) t = 4; else if (m < 0.24) t = 3;
    if (x === 0 || y === 0 || x === w - 1 || y === h - 1) t = 0;
    tiles[y * w + x] = t;
  }
  const inb = (x, y) => x >= 0 && y >= 0 && x < w && y < h;
  const set = (x, y, t) => { if (inb(x, y)) tiles[y * w + x] = t; };
  const carve = (a, b) => {
    let x = a.x, y = a.y; set(x, y, 6);
    while (x !== b.x) { x += Math.sign(b.x - x); set(x, y, 6); }
    while (y !== b.y) { y += Math.sign(b.y - y); set(x, y, 6); }
  };
  return { w, h, tiles, set, carve, inb };
}

// ── THE OTHER SHORE (the AI planet, 64x64) ────────────────────────────────────────────────────
export const TOWNS = [
  { id: 't1', name: 'FIRST SHELF', x: 30, y: 50, keeper: 'INES' },
  { id: 't2', name: 'BISCUIT ANCHORAGE', x: 14, y: 44, keeper: 'INES' },
  { id: 't3', name: 'THE LOMA STAIRS', x: 48, y: 46, keeper: 'OTTILIE' },
  { id: 't4', name: 'RELAY END', x: 12, y: 28, keeper: 'YAROSLAVA' },
  { id: 't5', name: 'PAPER HARBOUR', x: 50, y: 26, keeper: 'INES' },
  { id: 't6', name: 'THE QUIET STACKS', x: 22, y: 16, keeper: 'HESH' },
  { id: 't7', name: 'GLASSFALL', x: 44, y: 14, keeper: 'INES' },
  { id: 't8', name: 'LAST LAMPLIGHT', x: 32, y: 10, keeper: 'HESH' },
];
export const SEALS = [
  { id: 'papyrus', name: 'SEAL OF PAPYRUS', x: 8, y: 52, board: 's5' },
  { id: 'ink', name: 'SEAL OF INK', x: 55, y: 38, board: 's10' },
  { id: 'glass', name: 'SEAL OF GLASS', x: 10, y: 12, board: 's3' },
  { id: 'tape', name: 'SEAL OF TAPE', x: 54, y: 8, board: 's19' },
];
export const LANDING = { x: 32, y: 58 };
export const CITADEL = { x: 32, y: 4, board: 's21' };
export const TALLEY_WORDS = ['the lamp counts in sevens', 'a gate is lit when the tally rests', 'the second pair wakes two phases on', 'walk, count, arrive unannounced'];

// ── THE PLANETOIDS (harvest locales by buggy, through the gate net) ──────────────────────────
export const PLANETOIDS = [
  { id: 'p1', name: 'KALLISTO’S ROCK', w: 24, h: 24, seed: 31007, mat: 'bronze scrap', keeper: 'INES', gate: { x: 16, y: 52 }, home: { x: 12, y: 20 }, out: { x: 12, y: 17 }, bias: { mid: 0.55 } },
  { id: 'p2', name: 'THE FAR SHELF', w: 24, h: 24, seed: 41011, mat: 'clear ice', keeper: 'HESH', gate: { x: 48, y: 52 }, home: { x: 12, y: 20 }, out: { x: 11, y: 17 }, bias: { lo: 0.42 } },
  { id: 'p3', name: 'PEKSIMET MINOR', w: 24, h: 24, seed: 51013, mat: 'grain', keeper: 'INES', gate: { x: 16, y: 34 }, home: { x: 12, y: 20 }, out: { x: 13, y: 17 }, bias: { swamp: 0.9 } },
  { id: 'p4', name: 'LAMPFALL', w: 24, h: 24, seed: 61027, mat: 'lamp oil', keeper: 'HESH', gate: { x: 48, y: 34 }, home: { x: 12, y: 20 }, out: { x: 12, y: 16 }, bias: { swamp: 0.62 } },
];
// All lamp gates, every chart. Shore pairs g1-g4; planetoid pairs gp* (shore) <-> gr* (rock home).
export const GATES = [
  { id: 'g1', chart: 'shore', x: 31, y: 54, to: 'g2', phase: 0 }, { id: 'g2', chart: 'shore', x: 31, y: 22, to: 'g1', phase: 0 },
  { id: 'g3', chart: 'shore', x: 18, y: 36, to: 'g4', phase: 2 }, { id: 'g4', chart: 'shore', x: 46, y: 20, to: 'g3', phase: 2 },
  ...PLANETOIDS.flatMap((p, i) => ([
    { id: 'gp' + p.id, chart: 'shore', x: p.gate.x, y: p.gate.y, to: 'gr' + p.id, phase: (i % 2) * 2 + 1, planet: p.id },
    { id: 'gr' + p.id, chart: p.id, x: p.home.x, y: p.home.y, to: 'gp' + p.id, phase: (i % 2) * 2 + 1, planet: p.id },
  ])),
];

const CHARTS = {};
export function chart(id) {
  if (CHARTS[id]) return CHARTS[id];
  let c;
  if (id === 'shore') {
    c = makeChart(64, 64, 7101);
    const poi = [LANDING, ...TOWNS, ...SEALS, ...GATES.filter((g) => g.chart === 'shore'), CITADEL];
    c.carve(LANDING, CITADEL);
    for (const p of poi) c.carve(p, { x: 32, y: p.y });
    for (const p of poi) c.set(p.x, p.y, 3);
  } else {
    const P = PLANETOIDS.find((q) => q.id === id);
    if (!P) throw new Error('no chart ' + id);
    c = makeChart(P.w, P.h, P.seed, P.bias);
    c.carve(P.home, P.out);
    // harvest seams: deterministic rock tiles become seams (capped), all reachable via the net below
    let seams = 0;
    for (let y = 1; y < P.h - 1 && seams < 14; y++) for (let x = 1; x < P.w - 1 && seams < 14; x++) {
      if (c.tiles[y * P.w + x] === 2 && K.wc_hash(P.seed + 99, x * 131 + y) % 5 === 0) { c.carve({ x, y }, P.out); c.set(x, y, 7); seams++; }
    }
    c.set(P.home.x, P.home.y, 3); c.set(P.out.x, P.out.y, 3);
  }
  CHARTS[id] = c;
  return c;
}
export const OW = 64, OH = 64; // the Shore, for callers that only know the big chart
export const tileAt = (chartId, x, y) => { const c = chart(chartId); return c.inb(x, y) ? c.tiles[y * c.w + x] : 0; };
export const passable = (chartId, x, y) => PASS.has(tileAt(chartId, x, y));
export const phaseOf = (steps) => Math.floor(steps / 7) % 4;
export const eventRank = (steps) => Math.min(6, Math.floor(steps / 60));

const PATROLS = ['s15', 's16', 's17', 's18', 's20', 's9', 's13'];
export function patrolBoard(steps) {
  const r = eventRank(steps);
  return PATROLS[Math.min(PATROLS.length - 1, r + (K.wc_hash(steps, 41) % 2))];
}

export function newShore() {
  return {
    chart: 'shore', x: LANDING.x, y: LANDING.y, pos: { shore: { ...LANDING } },
    steps: 0, seals: {}, towns: {}, dug: {}, marks: {}, harvested: {},
    unidentified: 0, identified: 0, harvest: {}, points: 0, citadel: false, encounters: 0,
  };
}
export function locationAt(s) {
  const { chart: id, x, y } = s;
  if (id === 'shore') {
    const t = TOWNS.find((q) => q.x === x && q.y === y); if (t) return { kind: 'town', ...t };
    const sl = SEALS.find((q) => q.x === x && q.y === y); if (sl) return { kind: 'seal', ...sl };
    if (x === CITADEL.x && y === CITADEL.y) return { kind: 'citadel', ...CITADEL };
    if (x === LANDING.x && y === LANDING.y) return { kind: 'landing' };
  } else {
    const P = PLANETOIDS.find((q) => q.id === id);
    if (P && x === P.out.x && y === P.out.y) return { kind: 'outpost', planet: id, name: P.name + ' OUTPOST', keeper: P.keeper, mat: P.mat };
    if (P && x === P.home.x && y === P.home.y) return { kind: 'landing' };
  }
  const g = GATES.find((q) => q.chart === id && q.x === x && q.y === y);
  if (g) return { kind: 'gate', ...g, lit: phaseOf(s.steps) === g.phase };
  return null;
}
/** One buggy step. Returns { moved, loc, encounter, gated, dig, summarised, harvest } */
export function stepShore(s, dx, dy) {
  const none = { encounter: null, gated: null, dig: false, summarised: false, harvest: null };
  const nx = s.x + dx, ny = s.y + dy;
  if (!passable(s.chart, nx, ny)) return { moved: false, loc: locationAt(s), ...none };
  s.x = nx; s.y = ny; s.steps++;
  s.pos[s.chart] = { x: s.x, y: s.y };
  let gated = null;
  const g = GATES.find((q) => q.chart === s.chart && q.x === nx && q.y === ny);
  if (g && phaseOf(s.steps) === g.phase) {
    const to = GATES.find((q) => q.id === g.to);
    s.chart = to.chart; s.x = to.x; s.y = to.y; s.pos[s.chart] = { x: s.x, y: s.y };
    gated = { chart: to.chart, x: to.x, y: to.y, from: g.id, to: to.id };
  }
  const loc = locationAt(s);
  let encounter = null;
  if (!loc && !gated) {
    const roll = K.wc_hash(20261208 + s.steps * 31, s.x * 7 + s.y) % 100;
    if (roll < ENCOUNTER[tileAt(s.chart, s.x, s.y)]) { encounter = patrolBoard(s.steps); s.encounters++; }
  }
  let dig = false, harvest = null;
  const dk = s.chart + ':' + key(s.x, s.y), t = tileAt(s.chart, s.x, s.y);
  if (t === 2 && !s.dug[dk] && K.wc_hash(555, s.x * 131 + s.y) % 89 === 0) { s.dug[dk] = 1; s.unidentified++; dig = true; }
  if (t === 7 && !s.harvested[dk]) {
    s.harvested[dk] = 1;
    const P = PLANETOIDS.find((q) => q.id === s.chart);
    harvest = P ? P.mat : 'clear ice';
    s.harvest[harvest] = (s.harvest[harvest] || 0) + 1;
  }
  let summarised = false;
  if (t === 4 && s.unidentified > 0 && K.wc_hash(777, s.steps * 17 + s.x) % 4 === 0) { s.unidentified--; summarised = true; }
  return { moved: true, loc, encounter, gated, dig, summarised, harvest };
}
/** Read every unidentified thing at a daughter house. Returns points earned. */
export function identifyAll(s) {
  const n = s.unidentified; if (!n) return 0;
  s.identified += n; s.unidentified = 0;
  const pts = n * 150; s.points += pts;
  return pts;
}
/** Trade all harvest at a daughter house. Returns points earned. */
export function tradeHarvest(s) {
  let n = 0; for (const k in s.harvest) n += s.harvest[k];
  if (!n) return 0;
  s.harvest = {};
  const pts = n * 200; s.points += pts;
  return pts;
}
/** BFS distances within one chart (gates ignored: on foot must always suffice per chart). */
export function distances(chartId, from) {
  const c = chart(chartId);
  const start = from || (chartId === 'shore' ? LANDING : PLANETOIDS.find((q) => q.id === chartId).home);
  const dist = new Map([[key(start.x, start.y), 0]]);
  const q = [[start.x, start.y]];
  while (q.length) {
    const [x, y] = q.shift(); const d = dist.get(key(x, y));
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx, ny = y + dy, k = key(nx, ny);
      if (PASS.has(c.inb(nx, ny) ? c.tiles[ny * c.w + nx] : 0) && !dist.has(k)) { dist.set(k, d + 1); q.push([nx, ny]); }
    }
  }
  return dist;
}
export function shoreReport() {
  const out = { charts: {}, missing: [] };
  const shorePoi = [LANDING, ...TOWNS, ...SEALS, ...GATES.filter((g) => g.chart === 'shore'), CITADEL];
  const d = distances('shore');
  out.missing.push(...shorePoi.filter((p) => !d.has(key(p.x, p.y))).map((p) => p.id || p.name || 'citadel'));
  out.citadelSteps = d.get(key(CITADEL.x, CITADEL.y)) ?? -1;
  for (const id of ['shore', ...PLANETOIDS.map((p) => p.id)]) {
    const c = chart(id);
    let pass = 0, seams = 0;
    for (let i = 0; i < c.w * c.h; i++) { if (PASS.has(c.tiles[i])) pass++; if (c.tiles[i] === 7) seams++; }
    out.charts[id] = { w: c.w, h: c.h, passable: pass, seams };
    if (id !== 'shore') {
      const P = PLANETOIDS.find((q) => q.id === id), dd = distances(id);
      if (!dd.has(key(P.out.x, P.out.y))) out.missing.push(id + '-outpost');
      // every seam reachable on foot from home
      for (let y = 0; y < c.h; y++) for (let x = 0; x < c.w; x++)
        if (c.tiles[y * c.w + x] === 7 && !dd.has(key(x, y))) out.missing.push(id + '-seam-' + x + ',' + y);
    }
  }
  out.towns = TOWNS.length; out.seals = SEALS.length; out.gates = GATES.length; out.planetoids = PLANETOIDS.length;
  return out;
}
