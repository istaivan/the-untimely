// sim.js — the rules of a Keeping, and the autopilot. Pure: no DOM, no Phaser, no Math.random.
//
// A Keeping is a turn-based tactics puzzle on an 8x8 board. House Phoebus (later the PROMPT) wants
// a piece of knowledge forgotten; the knowledge lives as COPIES on shelves. Each round:
//   1. ENEMY PHASE   spawns arrive; every enemy moves and TELEGRAPHS what it will hit.
//   2. PLAYER PHASE  each Keeper may move, then act once: COPY, PREBUT (cancel an attack before it
//                    lands), SHOVE, PICK UP / DROP (couriers), RETORT (Jonathan: late, but it stings).
//   3. RESOLVE       every surviving intent lands. A Keeper standing on a shelf guards it.
//   4. RESPAWN       the evercookie rule (THE SCRIPTORIUM, Zig): if at least two copies are alive,
//                    one copy destroyed this round regenerates from the others.
// Lose every copy and the Accent is lost (as it was in our world). Hold for `rounds` rounds and the
// Keeping secures years: the more copies alive (up to `target`), the more (THE WRONG CLOCK, C).
//
// The harnesses (tools/simrun.mjs) fly every Keeping with `autoTurn`, and the browser's autopilot
// (T) and the Electron probe use the same function.

import { K } from './kernels.js';
import { KEEPINGS, SIDE_KEEPINGS, ALL_KEEPINGS, EGG_BOARDS } from './levels.js';
import { keepYears, ACCENTS } from './accents.js';
import { PREBUTTALS, RETORTS, BARKS, CONVERSIONS } from './story.js';

export const W = 8, H = 8;
export const CLASSES = {
  copyist: { move: 3, hp: 3, label: 'COPYIST', acts: ['copy'] },
  sage: { move: 2, hp: 2, label: 'SAGE', acts: ['prebut'] },
  warden: { move: 3, hp: 4, label: 'WARDEN', acts: ['shove'] },
  courier: { move: 5, hp: 3, label: 'COURIER', acts: ['pick', 'drop', 'retort'] },
};
export const FOES = {
  torch: { move: 3, res: 2, pat: 'adj', faction: 'mob', label: 'INCENDIARY' },
  rider: { move: 5, res: 1, pat: 'adj', faction: 'mob', label: 'RIDER' },
  scraper: { move: 2, res: 2, pat: 'adj2', faction: 'mob', label: 'SCRAPER' },
  censor: { move: 2, res: 2, pat: 'line', faction: 'phoebus', label: 'BREAKER' },
  assessor: { move: 2, res: 3, pat: 'mark', delay: 2, faction: 'phoebus', label: 'ASSESSOR' },
  auditor: { move: 2, res: 2, pat: 'range3', faction: 'phoebus', label: 'AUDITOR' },
  ambrose: { move: 2, res: 4, pat: 'range3', faction: 'phoebus', label: 'SIR AMBROSE', boss: true },
  lucius: { move: 2, res: 4, pat: 'mark', delay: 1, faction: 'phoebus', label: 'PHOEBUS-VANCE', boss: true },
  orlov: { move: 2, res: 4, pat: 'mark', delay: 2, faction: 'phoebus', label: 'ORLOV', boss: true },
  drone: { move: 3, res: 1, pat: 'adj', slop: true, replicate: true, faction: 'prompt', label: 'PROMPT DRONE' },
  gluck: { move: 2, res: 6, pat: 'blast', faction: 'gluck', label: 'GLUCK', boss: true },
  sara: { move: 2, res: 5, pat: 'mark', delay: 1, faction: 'sara', label: 'SARA', boss: true },   // v0.95: Claudia inverted, in person
};
export const ACT_LABEL = { copy: 'COPY', prebut: 'PREBUT', shove: 'SHOVE', pick: 'PICK UP', drop: 'DROP', retort: 'RETORT', wait: 'WAIT' };
const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const key = (x, y) => x + ',' + y;
const inb = (x, y) => x >= 0 && y >= 0 && x < W && y < H;
const man = (ax, ay, bx, by) => K.sc_reach(ax - bx, ay - by);

export function keepingById(id) { return ALL_KEEPINGS.find((k) => k.id === id); }

// ── state ────────────────────────────────────────────────────────────────────────────────────
export function newKeeping(id, seed = 20261207) {
  const L = keepingById(id);
  if (!L) throw new Error('no keeping ' + id);
  const grid = L.map.map((row) => row.split('').map((c) => (c === 'C' ? 's' : c)));
  const shelves = {};
  L.map.forEach((row, y) => row.split('').forEach((c, x) => {
    if (c === 's' || c === 'C') shelves[key(x, y)] = { x, y, copy: c === 'C', slop: false };
  }));
  const keepers = L.keepers.map(([cls, who, x, y], i) => {
    const C = CLASSES[cls];
    return { id: 'K' + i, cls, who, x, y, hp: C.hp, maxhp: C.hp, moved: false, acted: false, carry: false,
      early: cls === 'courier' && !!L.jonathanEarly && who === 'JONATHAN' };
  });
  const s = {
    id, ep: L.ep, seed: seed >>> 0, round: 1, rounds: L.rounds, target: L.target, grid, shelves, keepers, foes: [], nextFoe: 1,
    side: !!L.side, unlit: !!L.unlit, unlitUsed: false,
    phase: 'player', result: null, events: [], erased: [],
    stats: { copies: 0, prebut: 0, retorts: 0, shoves: 0, converted: 0, swept: 0, expired: 0, erased: 0, respawned: 0, slopped: 0, lineIx: 0, unlit: 0 },
  };
  s.stats.copies = countLiving(s);
  enemyPhase(s);
  return s;
}

export function clone(s) {
  const shelves = {};
  for (const k in s.shelves) shelves[k] = { ...s.shelves[k] };
  return {
    ...s, grid: s.grid, shelves,
    keepers: s.keepers.map((k) => ({ ...k })),
    foes: s.foes.map((f) => ({ ...f, intent: f.intent ? { ...f.intent, tiles: f.intent.tiles.map((t) => ({ ...t })) } : null })),
    events: [], erased: s.erased.slice(), stats: { ...s.stats },
  };
}

export function countLiving(s) {
  let n = 0;
  for (const k in s.shelves) if (s.shelves[k].copy) n++;
  for (const k of s.keepers) if (k.carry && k.hp > 0) n++;
  return n;
}
export const keeperAt = (s, x, y) => s.keepers.find((k) => k.hp > 0 && k.x === x && k.y === y) || null;
export const foeAt = (s, x, y) => s.foes.find((f) => f.x === x && f.y === y) || null;
export const shelfAt = (s, x, y) => s.shelves[key(x, y)] || null;
const tileAt = (s, x, y) => (inb(x, y) ? s.grid[y][x] : '#');

// Where a Keeper can step: floor and shelves; through allies, never through enemies.
export function reachable(s, kid) {
  const k = s.keepers.find((q) => q.id === kid);
  if (!k || k.hp <= 0 || k.moved || k.acted) return [];
  const max = CLASSES[k.cls].move;
  const seen = new Map([[key(k.x, k.y), 0]]);
  const q = [[k.x, k.y, 0]];
  const out = [];
  while (q.length) {
    const [x, y, d] = q.shift();
    if (d >= max) continue;
    for (const [dx, dy] of DIRS) {
      const nx = x + dx, ny = y + dy, kk = key(nx, ny);
      if (!inb(nx, ny) || seen.has(kk)) continue;
      const t = tileAt(s, nx, ny);
      if (t === '#' || t === '~' || foeAt(s, nx, ny)) continue;
      seen.set(kk, d + 1);
      q.push([nx, ny, d + 1]);
      if (!keeperAt(s, nx, ny)) out.push({ x: nx, y: ny, d: d + 1 });
    }
  }
  return out;
}

function foeReach(s, f) {
  const max = FOES[f.type].move;
  const seen = new Map([[key(f.x, f.y), 0]]);
  const q = [[f.x, f.y, 0]];
  const out = [{ x: f.x, y: f.y, d: 0 }];
  while (q.length) {
    const [x, y, d] = q.shift();
    if (d >= max) continue;
    for (const [dx, dy] of DIRS) {
      const nx = x + dx, ny = y + dy, kk = key(nx, ny);
      if (!inb(nx, ny) || seen.has(kk)) continue;
      if (tileAt(s, nx, ny) !== '.' || keeperAt(s, nx, ny) || foeAt(s, nx, ny)) continue;
      seen.set(kk, d + 1);
      q.push([nx, ny, d + 1]);
      out.push({ x: nx, y: ny, d: d + 1 });
    }
  }
  return out;
}

// Distance (through floor) from every floor tile to the nearest tile next to a living copy.
function copyField(s) {
  const dist = new Map();
  const q = [];
  for (const k in s.shelves) {
    const sh = s.shelves[k];
    if (!sh.copy) continue;
    for (const [dx, dy] of DIRS) {
      const nx = sh.x + dx, ny = sh.y + dy, kk = key(nx, ny);
      if (inb(nx, ny) && tileAt(s, nx, ny) === '.' && !dist.has(kk)) { dist.set(kk, 0); q.push([nx, ny]); }
    }
  }
  while (q.length) {
    const [x, y] = q.shift();
    const d = dist.get(key(x, y));
    for (const [dx, dy] of DIRS) {
      const nx = x + dx, ny = y + dy, kk = key(nx, ny);
      if (inb(nx, ny) && tileAt(s, nx, ny) === '.' && !dist.has(kk)) { dist.set(kk, d + 1); q.push([nx, ny]); }
    }
  }
  return dist;
}

// The tiles an enemy standing at (px,py) could strike, each as {primary, tiles}.
function targetsFrom(s, f, px, py) {
  const F = FOES[f.type];
  const out = [];
  if (F.pat === 'adj' || F.pat === 'adj2') {
    for (const [dx, dy] of DIRS) {
      const tx = px + dx, ty = py + dy;
      if (!inb(tx, ty) || tileAt(s, tx, ty) === '#') continue;
      const tiles = [{ x: tx, y: ty }];
      if (F.pat === 'adj2') { const bx = tx + dx, by = ty + dy; if (inb(bx, by) && tileAt(s, bx, by) !== '#') tiles.push({ x: bx, y: by }); }
      out.push({ primary: { x: tx, y: ty }, tiles, dir: [dx, dy] });
    }
  } else if (F.pat === 'line') {
    for (const [dx, dy] of DIRS) {
      for (let st = 1; st <= 4; st++) {
        const tx = px + dx * st, ty = py + dy * st;
        if (!inb(tx, ty)) break;
        const t = tileAt(s, tx, ty);
        if (t === '#') break;
        const other = foeAt(s, tx, ty);
        if (other && other.id !== f.id) break;
        if (keeperAt(s, tx, ty) || t === 's') { out.push({ primary: { x: tx, y: ty }, tiles: [{ x: tx, y: ty }], dir: [dx, dy] }); break; }
      }
    }
  } else if (F.pat === 'range3' || F.pat === 'mark') {
    const R = F.pat === 'mark' ? 2 : 3;
    for (let ty = 0; ty < H; ty++) for (let tx = 0; tx < W; tx++) {
      const d = man(px, py, tx, ty);
      if (d < 1 || d > R) continue;
      const sh = shelfAt(s, tx, ty);
      if (F.pat === 'mark' && !(sh && sh.copy)) continue;
      if (!(sh && sh.copy) && !keeperAt(s, tx, ty)) continue;
      out.push({ primary: { x: tx, y: ty }, tiles: [{ x: tx, y: ty }] });
    }
  } else if (F.pat === 'blast') {
    for (let ty = 0; ty < H; ty++) for (let tx = 0; tx < W; tx++) {
      const d = man(px, py, tx, ty);
      if (d < 1 || d > 2 || tileAt(s, tx, ty) === '#') continue;
      const tiles = [{ x: tx, y: ty }];
      for (const [dx, dy] of DIRS) { const nx = tx + dx, ny = ty + dy; if (inb(nx, ny) && tileAt(s, nx, ny) !== '#') tiles.push({ x: nx, y: ny }); }
      out.push({ primary: { x: tx, y: ty }, tiles });
    }
  }
  return out;
}

function tileValue(s, f, t, claimed) {
  let v = 0;
  const kp = keeperAt(s, t.x, t.y);
  const sh = shelfAt(s, t.x, t.y);
  if (kp) v = 6 + (kp.carry ? 3 : 0) + (kp.hp === 1 ? 2 : 0);
  else if (sh && sh.copy) v = 10;
  if (v && claimed.has(key(t.x, t.y))) v *= 0.35;
  return v;
}

function planFoe(s, f, claimed) {
  if (f.intent) { for (const t of f.intent.tiles) claimed.add(key(t.x, t.y)); return; }   // a mark still counting down
  const F = FOES[f.type];
  let best = null;
  const spots = foeReach(s, f);
  for (const p of spots) {
    for (const tg of targetsFrom(s, f, p.x, p.y)) {
      let v = 0;
      for (const t of tg.tiles) v += tileValue(s, f, t, claimed);
      if (v <= 0) continue;
      const tie = K.wc_hash(s.seed ^ (s.round * 977), (parseInt(f.id.slice(1), 10) * 4099 + p.x * 131 + p.y * 17 + tg.primary.x * 7 + tg.primary.y)) / 4294967296;
      const score = v * 100 - p.d * 3 + tie;
      if (!best || score > best.score) best = { score, p, tg };
    }
  }
  if (best) {
    f.x = best.p.x; f.y = best.p.y;
    f.intent = { tiles: best.tg.tiles, primary: best.tg.primary, dir: best.tg.dir || null, wait: F.delay ? F.delay - 1 : 0 };
    for (const t of best.tg.tiles) claimed.add(key(t.x, t.y));
    return;
  }
  // nothing in reach: walk toward the nearest copy
  const field = copyField(s);
  let go = null;
  for (const p of spots) {
    const d = field.has(key(p.x, p.y)) ? field.get(key(p.x, p.y)) : 99;
    const score = -d * 10 - p.d * 0.1;
    if (!go || score > go.score) go = { score, p };
  }
  if (go) { f.x = go.p.x; f.y = go.p.y; }
  f.intent = null;
}

function placeFoe(s, type, x, y) {
  let spot = null;
  if (inb(x, y) && tileAt(s, x, y) === '.' && !keeperAt(s, x, y) && !foeAt(s, x, y)) spot = { x, y };
  else {
    let bestD = 99;
    for (let ty = 0; ty < H; ty++) for (let tx = 0; tx < W; tx++) {
      if (tileAt(s, tx, ty) !== '.' || keeperAt(s, tx, ty) || foeAt(s, tx, ty)) continue;
      const d = man(x, y, tx, ty);
      if (d < bestD) { bestD = d; spot = { x: tx, y: ty }; }
    }
  }
  if (!spot) return null;
  const f = { id: 'E' + s.nextFoe++, type, x: spot.x, y: spot.y, res: FOES[type].res, intent: null, cancelled: -1, born: s.round };
  s.foes.push(f);
  s.events.push({ t: 'spawn', id: f.id, type, x: f.x, y: f.y });
  return f;
}

export function enemyPhase(s) {
  const L = keepingById(s.id);
  for (const [type, x, y] of (L.spawns[s.round] || [])) placeFoe(s, type, x, y);
  const claimed = new Set();
  for (const f of s.foes) {
    const fx = f.x, fy = f.y;
    planFoe(s, f, claimed);
    if (f.x !== fx || f.y !== fy) s.events.push({ t: 'foeMove', id: f.id, from: { x: fx, y: fy }, to: { x: f.x, y: f.y } });
  }
  for (const k of s.keepers) { k.moved = false; k.acted = false; }
  s.phase = 'player';
}

// ── the player's actions ─────────────────────────────────────────────────────────────────────
function copySource(s, k, kx, ky) {
  for (const kk in s.shelves) { const sh = s.shelves[kk]; if (sh.copy && man(kx, ky, sh.x, sh.y) <= 2) return true; }
  for (const o of s.keepers) if (o.hp > 0 && o.carry && man(kx, ky, o.x, o.y) <= 1) return true;
  return false;
}

/** Every action keeper `kid` could take from where it stands (or from (px,py) if given). */
export function actOptions(s, kid, px, py) {
  const k = s.keepers.find((q) => q.id === kid);
  if (!k || k.hp <= 0 || k.acted) return [];
  const x = px == null ? k.x : px, y = py == null ? k.y : py;
  const out = [];
  const acts = CLASSES[k.cls].acts.slice();
  if (k.early) acts.push('prebut');
  for (const act of acts) {
    if (act === 'copy') {
      if (!copySource(s, k, x, y)) continue;
      for (const kk in s.shelves) { const sh = s.shelves[kk]; if (!sh.copy && man(x, y, sh.x, sh.y) <= 2 && !foeAt(s, sh.x, sh.y)) out.push({ act, x: sh.x, y: sh.y }); }
    } else if (act === 'prebut') {
      for (const f of s.foes) if (f.intent && man(x, y, f.x, f.y) <= 3) out.push({ act, x: f.x, y: f.y, foe: f.id });
    } else if (act === 'retort') {
      for (const f of s.foes) if (man(x, y, f.x, f.y) <= 3) out.push({ act, x: f.x, y: f.y, foe: f.id });
    } else if (act === 'shove') {
      for (const f of s.foes) if (man(x, y, f.x, f.y) === 1) out.push({ act, x: f.x, y: f.y, foe: f.id });
    } else if (act === 'pick') {
      if (k.carry) continue;
      for (const kk in s.shelves) { const sh = s.shelves[kk]; if (sh.copy && man(x, y, sh.x, sh.y) <= 1) out.push({ act, x: sh.x, y: sh.y }); }
    } else if (act === 'drop') {
      if (!k.carry) continue;
      for (const kk in s.shelves) { const sh = s.shelves[kk]; if (!sh.copy && man(x, y, sh.x, sh.y) <= 1) out.push({ act, x: sh.x, y: sh.y }); }
    }
  }
  out.push({ act: 'wait', x, y });
  return out;
}

export function moveKeeper(s, kid, x, y) {
  const k = s.keepers.find((q) => q.id === kid);
  if (!k || s.phase !== 'player') return false;
  if (k.x === x && k.y === y) return true;
  if (!reachable(s, kid).some((p) => p.x === x && p.y === y)) return false;
  s.events.push({ t: 'move', id: k.id, from: { x: k.x, y: k.y }, to: { x, y } });
  k.x = x; k.y = y; k.moved = true;
  return true;
}

function line(s, list, ep) {
  const pool = list.filter((p) => !Array.isArray(p) || p[0] === 0 || p[0] === ep);
  const i = K.ch_pick(s.seed + s.stats.lineIx * 7919 + s.round, pool.length);
  s.stats.lineIx++;
  const p = pool[i];
  return Array.isArray(p) ? p[1] : p;
}

function fluster(s, f, how) {
  f.res -= 1;
  if (f.res <= 0) {
    s.foes = s.foes.filter((q) => q !== f);
    s.stats.converted++;
    s.events.push({ t: 'convert', id: f.id, type: f.type, x: f.x, y: f.y, line: line(s, CONVERSIONS, 0), how });
  }
}

function revalidate(s, f) {
  if (!f.intent) return;
  const F = FOES[f.type];
  const p = f.intent.primary;
  const opts = targetsFrom(s, f, f.x, f.y).filter((tg) => tg.primary.x === p.x && tg.primary.y === p.y);
  if (F.pat === 'blast' || F.pat === 'range3' || F.pat === 'mark') {
    if (!opts.length) f.intent = null;
    return;
  }
  if (!opts.length) { f.intent = null; s.events.push({ t: 'fizzle', id: f.id, x: f.x, y: f.y }); return; }
  f.intent.tiles = opts[0].tiles; f.intent.dir = opts[0].dir;
}

export function doAct(s, kid, act, tx, ty) {
  const k = s.keepers.find((q) => q.id === kid);
  if (!k || k.acted || s.phase !== 'player') return false;
  const ok = actOptions(s, kid).some((o) => o.act === act && o.x === tx && o.y === ty);
  if (!ok) return false;
  if (act === 'copy') {
    const sh = shelfAt(s, tx, ty); sh.copy = true; sh.slop = false; s.stats.copies++;
    s.events.push({ t: 'copy', id: k.id, x: tx, y: ty, from: { x: k.x, y: k.y } });
  } else if (act === 'prebut') {
    const f = foeAt(s, tx, ty);
    f.intent = null; f.cancelled = s.round; s.stats.prebut++;
    s.events.push({ t: 'prebut', id: k.id, foe: f.id, x: tx, y: ty, line: line(s, PREBUTTALS, s.ep) });
    fluster(s, f, 'prebut');
  } else if (act === 'retort') {
    const f = foeAt(s, tx, ty); s.stats.retorts++;
    s.events.push({ t: 'retort', id: k.id, foe: f.id, x: tx, y: ty, line: line(s, RETORTS, 0) });
    fluster(s, f, 'retort');
  } else if (act === 'shove') {
    const f = foeAt(s, tx, ty);
    const dx = tx - k.x, dy = ty - k.y, nx = tx + dx, ny = ty + dy;
    s.stats.shoves++;
    const t = tileAt(s, nx, ny);
    if (inb(nx, ny) && t === '~') {
      s.foes = s.foes.filter((q) => q !== f); s.stats.swept++;
      s.events.push({ t: 'swept', id: f.id, x: tx, y: ty, to: { x: nx, y: ny } });
    } else if (!inb(nx, ny) || t !== '.' || keeperAt(s, nx, ny) || foeAt(s, nx, ny)) {
      f.intent = null; f.cancelled = s.round;
      s.events.push({ t: 'bump', id: f.id, x: tx, y: ty });
      fluster(s, f, 'bump');
    } else {
      f.x = nx; f.y = ny;
      s.events.push({ t: 'shoved', id: f.id, from: { x: tx, y: ty }, to: { x: nx, y: ny } });
      revalidate(s, f);
    }
  } else if (act === 'pick') {
    k.carry = true; s.events.push({ t: 'pick', id: k.id, x: tx, y: ty });
  } else if (act === 'drop') {
    const sh = shelfAt(s, tx, ty); sh.copy = true; sh.slop = false; k.carry = false; s.stats.copies++;
    s.events.push({ t: 'drop', id: k.id, x: tx, y: ty });
  }
  k.acted = true; k.moved = true;
  return true;
}

// ── resolve ──────────────────────────────────────────────────────────────────────────────────
function hit(s, f, t) {
  const F = FOES[f.type];
  const kp = keeperAt(s, t.x, t.y);
  if (kp) {
    kp.hp -= 1;
    s.events.push({ t: 'hurt', id: kp.id, x: t.x, y: t.y, foe: f.id });
    if (kp.hp <= 0) {
      kp.hp = 0; s.stats.expired++;
      s.events.push({ t: 'expire', id: kp.id, x: t.x, y: t.y, lostCarry: kp.carry });
      kp.carry = false;
    }
    return;
  }
  const sh = shelfAt(s, t.x, t.y);
  if (sh && sh.copy) {
    sh.copy = false;
    if (F.slop) { sh.slop = true; s.stats.slopped++; } else s.stats.erased++;
    s.erased.push(key(t.x, t.y));
    s.events.push({ t: F.slop ? 'slop' : 'erase', x: t.x, y: t.y, foe: f.id });
  }
}

/** Fire every due intent, replicate drones, apply the evercookie respawn. No round advance. */
export function resolveOnly(s) {
  s.erased = [];
  // THE UNLIT (side boards only): once per board, the first due strike on a copy is found
  // quietly un-telegraphed in the morning. Unsigned. Somebody moved it in the night.
  if (s.unlit && !s.unlitUsed) {
    const f = s.foes.find((q) => q.intent && q.intent.wait <= 0 && q.intent.tiles.some((t) => { const sh = s.shelves[key(t.x, t.y)]; return sh && sh.copy; }));
    if (f) { f.intent = null; f.cancelled = s.round; s.unlitUsed = true; s.stats.unlit++; s.events.push({ t: 'unlit', foe: f.id }); }
  }
  for (const f of s.foes.slice()) {
    if (!s.foes.includes(f) || !f.intent) continue;
    if (f.intent.wait > 0) { f.intent.wait--; continue; }
    s.events.push({ t: 'strike', id: f.id, type: f.type, tiles: f.intent.tiles, from: { x: f.x, y: f.y } });
    for (const t of f.intent.tiles) hit(s, f, t);
    f.intent = null;
  }
  // PROMPT drones copy themselves on even rounds unless prebutted this round
  if (s.round % 2 === 0) {
    for (const f of s.foes.slice()) {
      if (!FOES[f.type].replicate || f.cancelled === s.round || s.foes.length >= 9) continue;
      for (const [dx, dy] of DIRS) {
        const nx = f.x + dx, ny = f.y + dy;
        if (inb(nx, ny) && tileAt(s, nx, ny) === '.' && !keeperAt(s, nx, ny) && !foeAt(s, nx, ny)) {
          const c = placeFoe(s, f.type, nx, ny);
          if (c) s.events.push({ t: 'replicate', id: c.id, parent: f.id, x: nx, y: ny });
          break;
        }
      }
    }
  }
  const living = countLiving(s);
  if (living > 0 && s.erased.length && K.sc_respawn(living, s.erased.length)) {
    const kk = s.erased[0];
    const sh = s.shelves[kk];
    if (sh && !sh.copy) {
      sh.copy = true; sh.slop = false; s.stats.respawned++;
      s.events.push({ t: 'respawn', x: sh.x, y: sh.y });
    }
  }
}

export function endTurn(s) {
  if (s.phase !== 'player') return s;
  resolveOnly(s);
  const living = countLiving(s);
  if (living <= 0) { finish(s, false); return s; }
  if (s.round >= s.rounds) { finish(s, true); return s; }
  s.round++;
  enemyPhase(s);
  if (s.keepers.every((k) => k.hp <= 0)) {
    // nobody left to act: the board plays itself out
    while (s.phase === 'player') { resolveOnly(s); if (countLiving(s) <= 0) { finish(s, false); break; } if (s.round >= s.rounds) { finish(s, true); break; } s.round++; enemyPhase(s); }
  }
  return s;
}

function finish(s, won) {
  const living = countLiving(s);
  const kyears = keepYears(s.id);
  const years = won ? K.wc_years_secured(kyears, living, s.target) : 0;
  const points = won ? K.wc_score(years, living, s.stats.expired, s.stats.converted, s.rounds) : 0;
  s.phase = 'over';
  s.result = { won, living, target: s.target, years, maxYears: kyears, points, expired: s.stats.expired, converted: s.stats.converted, round: s.round };
  s.events.push({ t: 'over', won });
}

// ── the autopilot ────────────────────────────────────────────────────────────────────────────
function threatened(s) {
  // copies an enemy could plausibly reach next round (a cheap look-ahead)
  let n = 0;
  for (const kk in s.shelves) {
    const sh = s.shelves[kk];
    if (!sh.copy || keeperAt(s, sh.x, sh.y)) continue;
    for (const f of s.foes) {
      const F = FOES[f.type];
      const reach = F.pat === 'range3' ? 3 : F.pat === 'mark' || F.pat === 'blast' ? 2 : F.pat === 'line' ? 4 : 1;
      if (K.wc_threat(man(f.x, f.y, sh.x, sh.y), F.move, reach)) { n++; break; }
    }
  }
  return n;
}

function evaluate(s) {
  const c = clone(s);
  resolveOnly(c);
  const living = countLiving(c);
  if (living <= 0) return -1e9;
  let hp = 0, dead = 0;
  for (const k of c.keepers) { hp += k.hp; if (k.hp <= 0) dead++; }
  const pending = c.foes.reduce((n, f) => n + (f.intent ? 1 : 0), 0);
  let v = living * 1000 + Math.min(living, s.target) * 400 + hp * 45 - dead * 700 + c.stats.converted * 90 + c.stats.swept * 90
    - threatened(c) * 40 - pending * 120 - c.foes.length * 25;
  // look one round further: the enemy re-plans (with its known reinforcements) and we pretend to
  // do nothing. Copies that survive a passive round are the ones that were put somewhere sensible.
  if (c.round < c.rounds) {
    c.round++;
    enemyPhase(c);
    resolveOnly(c);
    const l2 = countLiving(c);
    v += l2 * 600 + Math.min(l2, s.target) * 300;
    if (l2 <= 0) v -= 3000;
  }
  return v;
}

function optionsFor(s, k) {
  const out = [{ x: k.x, y: k.y }].concat(reachable(s, k.id));
  const res = [];
  for (const p of out) for (const o of actOptions(s, k.id, p.x, p.y)) res.push({ mx: p.x, my: p.y, ...o });
  return res;
}

function permutations(a) {
  if (a.length <= 1) return [a];
  const r = [];
  a.forEach((x, i) => { for (const p of permutations(a.slice(0, i).concat(a.slice(i + 1)))) r.push([x].concat(p)); });
  return r;
}

/** Plan and play one player phase. Returns the ops applied (for the browser to animate). */
export function autoTurn(s) {
  if (s.phase !== 'player') return [];
  const alive = s.keepers.filter((k) => k.hp > 0 && !k.acted).map((k) => k.id);
  let perms = permutations(alive);
  if (perms.length > 8) perms = perms.filter((_, i) => K.wc_hash(s.seed + s.round, i) % 3 === 0).slice(0, 8);
  let best = null;
  for (const order of perms) {
    let cur = clone(s);
    const ops = [];
    for (const kid of order) {
      const k = cur.keepers.find((q) => q.id === kid);
      if (!k || k.hp <= 0) continue;
      let pick = null;
      for (const o of optionsFor(cur, k)) {
        const t = clone(cur);
        if (!moveKeeper(t, kid, o.mx, o.my)) continue;
        if (o.act !== 'wait' && !doAct(t, kid, o.act, o.x, o.y)) continue;
        const v = evaluate(t) + (o.act === 'wait' ? -5 : 0) - (Math.abs(o.mx - k.x) + Math.abs(o.my - k.y)) * 0.5;
        if (!pick || v > pick.v) pick = { v, o, t };
      }
      if (pick) { cur = pick.t; ops.push({ id: kid, ...pick.o }); }
    }
    const v = evaluate(cur);
    if (!best || v > best.v) best = { v, ops };
  }
  const applied = [];
  for (const op of (best ? best.ops : [])) {
    moveKeeper(s, op.id, op.mx, op.my);
    if (op.act !== 'wait') doAct(s, op.id, op.act, op.x, op.y);
    else { const k = s.keepers.find((q) => q.id === op.id); if (k) { k.acted = true; k.moved = true; } }
    applied.push(op);
  }
  return applied;
}

/** Fly a whole Keeping on the autopilot; returns the result. */
export function autoplay(id, seed = 20261207, maxRounds = 40) {
  const s = newKeeping(id, seed);
  let guard = 0;
  while (s.phase === 'player' && guard++ < maxRounds) { autoTurn(s); endTurn(s); }
  return s;
}

// ── v1.10: functional Field Supplies / Canned Magic earned from all 81 side-errand missions ──
export const SUPPLY_FOR_ERRAND = { catalogue: 'ink', lamp: 'lamp', courier: 'biscuit', 'buy-back': 'tonic' };
export const SUPPLY_META = {
  ink:     { label: 'INK FLASK',   short: '+COPY',   desc: 'Spawns a fresh emergency copy on the nearest open shelf.' },
  lamp:    { label: 'LAMP OIL',    short: 'STUN',    desc: 'Flashes a golden courtesy ward, stunning the nearest threat for 2 turns.' },
  biscuit: { label: 'EVER-BISCUIT',short: 'SURGE',   desc: 'Restores all living Keepers so they can move and act again this round.' },
  tonic:   { label: 'ODO-TONIC',   short: 'CONVERT', desc: 'Instantly converts the nearest non-boss enemy into a fresh copy.' },
};
export function useSupply(s, kind) {
  if (!s || s.phase !== 'player') return false;
  if (kind === 'ink') {
    const empty = Object.values(s.shelves).filter((sh) => !sh.copy);
    if (!empty.length) return false;
    const sh = empty[0];
    sh.copy = true;
    s.events.push({ type: 'copy', x: sh.x, y: sh.y, text: 'INK FLASK: +1 COPY' });
    return true;
  }
  if (kind === 'lamp') {
    const target = s.foes.find((f) => f.res > 0);
    if (!target) return false;
    target.cancelled = s.round;
    target.intent = null;
    s.events.push({ type: 'prebut', x: target.x, y: target.y, text: 'LAMP OIL: WARDED!' });
    return true;
  }
  if (kind === 'biscuit') {
    const ks = s.keepers.filter((k) => k.hp > 0);
    if (!ks.length) return false;
    for (const k of ks) { k.acted = false; k.moved = false; }
    s.events.push({ type: 'copy', x: ks[0].x, y: ks[0].y, text: 'EVER-BISCUIT: SURGE!' });
    return true;
  }
  if (kind === 'tonic') {
    const idx = s.foes.findIndex((f) => f.res > 0 && !FOES[f.type]?.boss);
    if (idx < 0) return false;
    const f = s.foes.splice(idx, 1)[0];
    s.stats.converted = (s.stats.converted || 0) + 1;
    const empty = Object.values(s.shelves).find((sh) => !sh.copy);
    if (empty) empty.copy = true;
    s.events.push({ type: 'convert', x: f.x, y: f.y, text: 'ODO-TONIC: CONVERTED!' });
    return true;
  }
  return false;
}

// ── the campaign ─────────────────────────────────────────────────────────────────────────────
export function newCampaign() { return { best: {}, sideBest: {}, eggs: {}, supplies: { ink: 0, lamp: 0, biscuit: 0, tonic: 0 }, seen: {}, episodeSeen: {}, cheatUnlockAll: false }; }
export function recordResult(c, id, r) {
  c.sideBest = c.sideBest || {}; c.eggs = c.eggs || {};
  c.supplies = c.supplies || { ink: 0, lamp: 0, biscuit: 0, tonic: 0 };
  if (r.won && EGG_BOARDS.includes(id) && r.expired === 0 && r.living >= r.target) c.eggs[id] = 1;
  const L = keepingById(id);
  if (L && L.side) {
    const prev = c.sideBest[id];
    if (r.won && !prev) {
      const sk = SUPPLY_FOR_ERRAND[L.errand] || 'ink';
      c.supplies[sk] = (c.supplies[sk] || 0) + 1;
    }
    if (r.won && (!prev || r.points > prev.points)) c.sideBest[id] = { points: r.points, living: r.living, converted: r.converted, expired: r.expired };
    return c;
  }
  const prev = c.best[id];
  if (r.won && (!prev || r.years > prev.years || (r.years === prev.years && r.points > prev.points))) c.best[id] = { years: r.years, points: r.points, living: r.living, max: r.maxYears, converted: r.converted, expired: r.expired };
  return c;
}
export function campaignYears(c) { return Object.values(c.best).reduce((s, b) => s + (b.years || 0), 0); }
// v0.80 save migration: Accents moved rooms (redistribute-B), so stored years are stale.
// Re-derive each best entry from its Accent group today, preserving the kept fraction.
export function recomputeYears(c) {
  if (!c || !c.best) return c;
  for (const [id, b] of Object.entries(c.best)) {
    const now = keepYears(id);
    const frac = b.max ? Math.max(0, Math.min(1, (b.years || 0) / b.max)) : 1;
    b.years = Math.round(now * frac); b.max = now;
  }
  return c;
}
export function campaignPoints(c) {
  const mainPts = Object.values(c.best || {}).reduce((s, b) => s + (b.points || 0), 0);
  const sidePts = Object.values(c.sideBest || {}).reduce((s, b) => s + (b.points || 0), 0);
  return mainPts + sidePts;
}
export function projection(c) { return K.wc_projection(campaignYears(c)); }
export function unlocked(c, id) {
  const L = keepingById(id);
  if (!L) return false;
  if (c && c.cheatUnlockAll) return true;
  if (L.side) { const a = ACCENTS.find((q) => q.id === L.accent); return !!(a && c.best[a.keep]); }
  const i = KEEPINGS.findIndex((k) => k.id === id);
  return i <= 0 || !!c.best[KEEPINGS[i - 1].id];
}
export function cheatSelfCheck() {
  const locked = newCampaign();
  if (unlocked(locked, 'k39') || unlocked(locked, SIDE_KEEPINGS[0].id)) return 'late boards start open';
  const open = { ...newCampaign(), cheatUnlockAll: true };
  return ALL_KEEPINGS.every((k) => unlocked(open, k.id)) && campaignYears(open) === 0 && !Object.keys(open.best).length
    ? 'ok' : 'unlock-all leaks progress';
}
export function securedAccents(c) {
  return ACCENTS.filter((a) => c.best[a.keep]);
}
export { KEEPINGS, SIDE_KEEPINGS, ALL_KEEPINGS };
