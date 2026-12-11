// kernels.js — the seven kernels and their JavaScript twins.
//
// Each job is written twice: once in the language that owns it (C, Zig, WAT, Go, AssemblyScript,
// D, Odin — compiled to Wasm by polyitch into live/polyitch/) and once here, in JavaScript, as the
// twin. The game always calls K.<fn>. At boot `adoptWasm()` waits briefly for polyitch's glue; every
// export it finds is probed against its twin and adopted only if they agree. A missing or
// disagreeing module leaves the twin in charge (POLYGLOT_ITCH_PLAYBOOK, fail-soft glue).
// `K.source[fn]` records who answered, so the self-check and HOW THIS WAS MADE tell the truth.
// Pure: no DOM, so the harnesses import it in Node.
//
// No transcendental functions anywhere (no log, no exp, no pow): integer arithmetic and plain
// float + - * / only, so every language agrees to the last bit.

const u32 = (x) => x >>> 0;
const i32 = (x) => x | 0;
const idiv = (a, b) => i32(a / b);   // C/Go/Zig/AS/D/Odin integer division truncates toward zero
const KM_PER_LY = 9460730472580.8;
const DAYS_PER_YEAR = 365.25;

// ── C: THE WRONG CLOCK (tools/wasm/untimely_kernel.c; also compiled natively into UE5) ──────
function mix(a, b) {
  let h = Math.imul(u32(a) ^ 0x9E3779B9, 0x85EBCA6B);
  h = u32(h ^ u32(b));
  h = Math.imul(h ^ (h >>> 16), 0x7FEB352D);
  h = Math.imul(u32(h) ^ (u32(h) >>> 15), 0x846CA68B);
  h = u32(h);
  return u32(h ^ (h >>> 16));
}
function wc_hash(a, b) { return mix(a, b); }
function wc_rand01(seed, i) { return mix(seed, i) / 4294967296.0; }
function wc_years_secured(keepYears, living, target) {
  keepYears = i32(keepYears); living = i32(living); target = i32(target);
  if (living <= 0 || keepYears <= 0) return 0;
  if (target <= 0) return keepYears;
  const l = living < target ? living : target;
  return idiv(Math.imul(keepYears, l), target);
}
function wc_projection(years) { return i32(2226 - i32(years)); }
// Greek alphabetic numerals: the capital letter for one decimal place of n (0 units, 1 tens,
// 2 hundreds, 3 thousands — thousands reuse the unit letters behind a keraia, ͵).
const GREEK_UNITS = [0, 0x391, 0x392, 0x393, 0x394, 0x395, 0x3DA, 0x396, 0x397, 0x398];
const GREEK_TENS = [0, 0x399, 0x39A, 0x39B, 0x39C, 0x39D, 0x39E, 0x39F, 0x3A0, 0x3DE];
const GREEK_HUNDREDS = [0, 0x3A1, 0x3A3, 0x3A4, 0x3A5, 0x3A6, 0x3A7, 0x3A8, 0x3A9, 0x3E0];
function wc_greek_glyph(n, place) {
  n = i32(n); place = i32(place);
  if (n < 0) n = -n;
  let d = n;
  for (let i = 0; i < place; i++) d = idiv(d, 10);
  d = d % 10;
  if (place === 0 || place === 3) return GREEK_UNITS[d];
  if (place === 1) return GREEK_TENS[d];
  if (place === 2) return GREEK_HUNDREDS[d];
  return 0;
}
function wc_light_lag_days(ly) { if (ly < 0) ly = -ly; return ly * DAYS_PER_YEAR; }
function wc_dsb_ly(t, v) { return (52.0 + t * v) / KM_PER_LY; }
// arrival year from a lamp seen in year `lampYear` (negative = BC, no year zero) plus `count` years
function wc_arrival(lampYear, count) {
  lampYear = i32(lampYear); count = i32(count);
  const astro = lampYear < 0 ? lampYear + 1 : lampYear;
  const r = i32(astro + count);
  return r <= 0 ? i32(r - 1) : r;
}
function wc_score(years, living, expired, converted, rounds) {
  years = i32(years); living = i32(living); expired = i32(expired); converted = i32(converted); rounds = i32(rounds);
  let s = Math.imul(years, 1000) + Math.imul(living, 250) + Math.imul(converted, 150) - Math.imul(expired, 400) + Math.imul(rounds, 10);
  if (expired === 0) s += 500;
  return s < 0 ? 0 : i32(s);
}
function wc_threat(dist, move, reach) { return i32(dist) <= i32(move) + i32(reach) ? 1 : 0; }

// ── Zig: THE SCRIPTORIUM (zig/main.zig) ─────────────────────────────────────────────────────
// survival in parts per million that at least one of n copies survives when each is lost with
// probability p_ppm / 1e6: 1e6 - 1e6 * (p)^n, in integer steps (u64 in Zig; BigInt here).
function sc_survive_ppm(n, p) {
  n = i32(n); p = i32(p);
  if (n <= 0) return 0;
  if (p <= 0) return 1000000;
  if (p >= 1000000) return 0;
  let q = 1000000n;
  for (let i = 0; i < n && i < 64; i++) q = (q * BigInt(p)) / 1000000n;
  return i32(1000000 - Number(q));
}
function sc_respawn(living, erased) { return i32(living) >= 2 && i32(erased) > 0 ? 1 : 0; }
function sc_quorum(n) { n = i32(n); return n <= 0 ? 0 : idiv(n, 2) + 1; }
function sc_drift(a, b) { let x = u32(u32(a) ^ u32(b)); let c = 0; while (x) { c += x & 1; x >>>= 1; } return c; }
function sc_reach(dx, dy) { dx = i32(dx); dy = i32(dy); return (dx < 0 ? -dx : dx) + (dy < 0 ? -dy : dy); }

// ── WAT: THE CALENDAR (wat/calendar.wat, hand-written) ──────────────────────────────────────
function cal_jdn(y, m, d) {
  y = i32(y); m = i32(m); d = i32(d);
  const a = idiv(14 - m, 12);
  const yy = y + 4800 - a;
  const mm = m + Math.imul(12, a) - 3;
  return i32(d + idiv(Math.imul(153, mm) + 2, 5) + Math.imul(365, yy) + idiv(yy, 4) - idiv(yy, 100) + idiv(yy, 400) - 32045);
}
function cal_auc(y) { y = i32(y); return y < 0 ? 754 + y : y + 753; }
function cal_olympiad(y) { y = i32(y); const a = y < 0 ? y + 1 : y; const t = a + 775; return t < 0 ? 0 : idiv(t, 4) + 1; }
function cal_age_days(birth, now) { return i32(i32(now) - i32(birth)); }

// ── Go: THE CHRONICLER (go/main.go) ─────────────────────────────────────────────────────────
function ch_mix(x) { x = u32(x); x = u32(Math.imul(x ^ (x >>> 16), 0x45D9F3B)); x = u32(Math.imul(x ^ (x >>> 16), 0x45D9F3B)); return u32(x ^ (x >>> 16)); }
function ch_pick(seed, n) { n = i32(n); if (n <= 0) return 0; return i32(ch_mix(u32(seed) + 0x9E37) % n); }
function ch_burn(seed, x, y) { return i32(ch_mix(u32(seed) ^ u32(Math.imul(i32(x), 73856093)) ^ u32(Math.imul(i32(y), 19349663))) & 255); }
const HANDS = [0, 1, 1, 0, 2, 3, 4, 5, 6, 6, 7, 7, 8];
function ch_hand(k) { k = i32(k); if (k < 0 || k > 12) return 0; return HANDS[k]; }

// ── AssemblyScript: THE CARTEL LEDGER (assembly/index.ts) ───────────────────────────────────
// House Phoebus' book-keeping of planned obsolescence (the 1924 Phoebus cartel fixed lamp life
// at 1,000 hours). Every quantity is an integer.
function pc_rebuys(lifeHours, hoursPerYear, years) {
  lifeHours = i32(lifeHours); hoursPerYear = i32(hoursPerYear); years = i32(years);
  if (lifeHours <= 0 || hoursPerYear <= 0 || years <= 0) return 0;
  const used = Math.imul(hoursPerYear, years);
  return idiv(used + lifeHours - 1, lifeHours);
}
function pc_cartel_fine(lifeHours) { lifeHours = i32(lifeHours); if (lifeHours <= 1000) return 0; return Math.imul(idiv(lifeHours - 1000, 100), 25); }
function pc_warranty_left(ageHours, lifeHours) {
  ageHours = i32(ageHours); lifeHours = i32(lifeHours);
  if (lifeHours <= 0 || ageHours >= lifeHours) return 0;
  if (ageHours <= 0) return 1000;
  return idiv(Math.imul(lifeHours - ageHours, 1000), lifeHours);
}

// ── D: THE PUSHER PLATE (d/plate.d, -betterC, CTFE-asserted) ─────────────────────────────────
// Pulse propulsion in integers: how many charges a Δv costs, and how long 0.388 ly takes.
function pp_pulses(dv, perPulse) { dv = i32(dv); perPulse = i32(perPulse); if (dv <= 0 || perPulse <= 0) return 0; return idiv(dv + perPulse - 1, perPulse); }
function pp_years_milli(lyMilli, betaMilli) { lyMilli = i32(lyMilli); betaMilli = i32(betaMilli); if (betaMilli <= 0) return -1; return idiv(Math.imul(lyMilli, 1000), betaMilli); }
function pp_plate_ok(chargesPerMin, plateMm) { chargesPerMin = i32(chargesPerMin); plateMm = i32(plateMm); return Math.imul(chargesPerMin, 3) <= plateMm ? 1 : 0; }

// ── Odin: THE LAMP (odin/lamp.odin) ─────────────────────────────────────────────────────────
// The Odometrists' courtesy lamp, in milli-units: when they get here, how late its news is.
function lamp_eta_milli(lyMilli, betaMilli) { lyMilli = i32(lyMilli); betaMilli = i32(betaMilli); if (betaMilli <= 0) return 0; return idiv(Math.imul(lyMilli, 1000), betaMilli); }
function lamp_lag_days(lyMilli) { lyMilli = i32(lyMilli); if (lyMilli < 0) lyMilli = -lyMilli; return idiv(Math.imul(lyMilli, 36525), 100000); }
function lamp_pulse(count, period) { count = i32(count); period = i32(period); if (period <= 0) return 0; return (count % period) === 0 ? 1 : 0; }

export const TWINS = {
  wc_hash, wc_rand01, wc_years_secured, wc_projection, wc_greek_glyph, wc_light_lag_days, wc_dsb_ly, wc_arrival, wc_score, wc_threat,
  sc_survive_ppm, sc_respawn, sc_quorum, sc_drift, sc_reach,
  cal_jdn, cal_auc, cal_olympiad, cal_age_days,
  ch_pick, ch_burn, ch_hand,
  pc_rebuys, pc_cartel_fine, pc_warranty_left,
  pp_pulses, pp_years_milli, pp_plate_ok,
  lamp_eta_milli, lamp_lag_days, lamp_pulse,
};
export const OWNER = {};
for (const n of ['wc_hash', 'wc_rand01', 'wc_years_secured', 'wc_projection', 'wc_greek_glyph', 'wc_light_lag_days', 'wc_dsb_ly', 'wc_arrival', 'wc_score', 'wc_threat']) OWNER[n] = 'C';
for (const n of ['sc_survive_ppm', 'sc_respawn', 'sc_quorum', 'sc_drift', 'sc_reach']) OWNER[n] = 'Zig';
for (const n of ['cal_jdn', 'cal_auc', 'cal_olympiad', 'cal_age_days']) OWNER[n] = 'WAT';
for (const n of ['ch_pick', 'ch_burn', 'ch_hand']) OWNER[n] = 'Go';
for (const n of ['pc_rebuys', 'pc_cartel_fine', 'pc_warranty_left']) OWNER[n] = 'AssemblyScript';
for (const n of ['pp_pulses', 'pp_years_milli', 'pp_plate_ok']) OWNER[n] = 'D';
for (const n of ['lamp_eta_milli', 'lamp_lag_days', 'lamp_pulse']) OWNER[n] = 'Odin';
export const JOBS = {
  C: 'THE WRONG CLOCK — Greek numerals (the dropped sigma), years secured, the projected Hem year, scores, tie-breaks',
  Zig: 'THE SCRIPTORIUM — how many copies survive, the evercookie respawn rule, quorum and copy drift',
  WAT: 'THE CALENDAR — Julian day numbers, years from the founding of Rome, Olympiads, ages; hand-written',
  Go: 'THE CHRONICLER — which line is spoken, which hand wrote each leaf, and where the fire took it',
  AssemblyScript: 'THE CARTEL LEDGER — House Phoebus’ planned obsolescence: rebuys, fines, warranty left',
  D: 'THE PUSHER PLATE — pulse propulsion in integers: charges per Δv, years to the Hem, plate limits (CTFE)',
  Odin: 'THE LAMP — the Odometrists’ courtesy lamp: arrival time, light-lag, pulse rhythm',
};

// Probes: argument lists every adopted export must answer identically to its twin.
export const PROBES = {
  wc_hash: [[1, 2], [0, 0], [0xFFFFFFFF, 123456], [20261207, 9]],
  wc_rand01: [[1, 2], [20261207, 0], [7, 4000000000]],
  wc_years_secured: [[27, 3, 3], [27, 2, 3], [27, 0, 3], [10, 5, 4], [8, 1, 0], [-3, 2, 2]],
  wc_projection: [[0], [200], [57], [-4]],
  wc_greek_glyph: [[2226, 0], [2226, 1], [2226, 2], [2226, 3], [2026, 2], [999, 2], [-6, 0], [1, 7]],
  wc_light_lag_days: [[0.388], [0], [-1], [0.31]],
  wc_dsb_ly: [[1561593600, 2353.46363], [0, 0], [86400, 300]],
  wc_arrival: [[-134, 2359], [-88, 10], [1, 1], [-5, 4]],
  wc_score: [[27, 3, 0, 2, 4], [0, 0, 3, 0, 0], [10, 1, 1, 1, 6]],
  wc_threat: [[3, 3, 1], [5, 3, 1], [0, 0, 0]],
  sc_survive_ppm: [[1, 500000], [3, 500000], [7, 900000], [0, 1], [5, 0], [2, 1000000], [70, 999999]],
  sc_respawn: [[2, 1], [1, 1], [3, 0], [5, 3]],
  sc_quorum: [[3], [4], [0], [7], [-1]],
  sc_drift: [[0, 0], [0xFF, 0x0F], [0xFFFFFFFF, 0], [12345, 54321]],
  sc_reach: [[3, -4], [0, 0], [-2, -2]],
  cal_jdn: [[2026, 12, 7], [1977, 6, 13], [2000, 1, 1], [-87, 6, 1], [1, 1, 1]],
  cal_auc: [[-88], [26], [-753], [2026]],
  cal_olympiad: [[-88], [-776], [-133], [2026], [-1000]],
  cal_age_days: [[2443308, 2461382], [0, 0], [10, 5]],
  ch_pick: [[0, 1], [7, 40], [20261207, 13], [3, 0], [5, -2]],
  ch_burn: [[1, 2, 3], [0, 0, 0], [99, 31, 47]],
  ch_hand: [[0], [5], [12], [13], [-1]],
  pc_rebuys: [[1000, 1000, 1], [2500, 1000, 10], [0, 5, 5], [1000, 1460, 3]],
  pc_cartel_fine: [[1000], [1500], [2500], [900]],
  pc_warranty_left: [[0, 1000], [500, 1000], [1000, 1000], [999, 1000], [10, 0]],
  pp_pulses: [[30000, 25], [0, 25], [100, 0], [99, 100]],
  pp_years_milli: [[388, 10], [388, 30], [388, 0], [1000, 1000]],
  pp_plate_ok: [[60, 200], [70, 200], [0, 0]],
  lamp_eta_milli: [[388, 30], [70000, 30], [1, 0]],
  lamp_lag_days: [[388], [-388], [310], [0]],
  lamp_pulse: [[12, 3], [13, 3], [0, 7], [5, 0]],
};

// The game's view: K.fn is always callable; K.source[fn] says who answered.
export const K = { source: {}, report: null };
for (const [n, f] of Object.entries(TWINS)) { K[n] = f; K.source[n] = 'twin:js'; }

function findExport(modules, name) {
  for (const [modName, mod] of Object.entries(modules || {})) {
    if (!mod) continue;
    if (typeof mod[name] === 'function') return { modName, fn: mod[name] };
    if (typeof mod['_' + name] === 'function') return { modName, fn: mod['_' + name] };
  }
  return null;
}
// u32-returning exports come back signed from Wasm; compare as unsigned
const UNSIGNED = new Set(['wc_hash', 'sc_drift']);
const FLOATS = new Set(['wc_rand01', 'wc_light_lag_days', 'wc_dsb_ly']);
function norm(name, v) { return UNSIGNED.has(name) ? (Number(v) >>> 0) : Number(v); }
export function agrees(name, a, b) {
  const x = norm(name, a), y = norm(name, b);
  if (FLOATS.has(name)) return x === y || Math.abs(x - y) <= 1e-12 * Math.max(1, Math.abs(y));
  return x === y;
}
function callArgs(name, args) {
  return UNSIGNED.has(name) || name === 'wc_rand01' ? args.map((a) => (typeof a === 'number' && Number.isInteger(a) ? a | 0 : a)) : args;
}
function decodeResult(name, v) { return UNSIGNED.has(name) ? (Number(v) >>> 0) : Number(v); }

/** Try to adopt every Wasm export that probe-matches its twin. */
export function adoptFrom(modules) {
  const report = { adopted: [], rejected: [], missing: [] };
  for (const name of Object.keys(TWINS)) {
    const hit = findExport(modules, name);
    if (!hit) { report.missing.push(name); continue; }
    let ok = true;
    try {
      for (const args of PROBES[name] || []) {
        const got = decodeResult(name, hit.fn(...callArgs(name, args)));
        if (!agrees(name, got, TWINS[name](...args))) { ok = false; break; }
      }
    } catch (_) { ok = false; }
    if (ok) {
      const f = hit.fn;
      K[name] = (...a) => decodeResult(name, f(...callArgs(name, a)));
      K.source[name] = 'wasm:' + hit.modName; report.adopted.push(name);
    } else report.rejected.push(name);
  }
  return report;
}

/** Wait up to `ms` for polyitch's glue to publish window.polyitch, then adopt. */
export async function adoptWasm(ms = 6000) {
  const t0 = Date.now();
  while (typeof window !== 'undefined' && !(window.polyitch && window.polyitch.modules) && Date.now() - t0 < ms) {
    await new Promise((r) => setTimeout(r, 60));
  }
  if (typeof window !== 'undefined' && window.polyitch && window.polyitch.ready) { try { await Promise.race([window.polyitch.ready, new Promise((r) => setTimeout(r, 2500))]); } catch (_) { /* twins */ } }
  const mods = (typeof window !== 'undefined' && window.polyitch && window.polyitch.modules) || {};
  const report = adoptFrom(mods);
  K.report = report;
  return report;
}

/** Per-language summary: {lang: {wasm: n, twin: n}} */
export function languageSummary() {
  const out = {};
  for (const [fn, lang] of Object.entries(OWNER)) {
    out[lang] = out[lang] || { wasm: 0, twin: 0 };
    if (String(K.source[fn]).startsWith('wasm')) out[lang].wasm++; else out[lang].twin++;
  }
  return out;
}

/** The Greek numeral for n as the Wrong Clock engraves it (keraia ͵ before the thousands). */
export function greekNumeral(n, dropSigma = false) {
  let s = '';
  const th = K.wc_greek_glyph(n, 3);
  if (th) s += '͵' + String.fromCharCode(th);
  for (const place of [2, 1, 0]) {
    const g = K.wc_greek_glyph(n, place);
    if (!g) continue;
    if (dropSigma && g === 0x3A3) continue;
    s += String.fromCharCode(g);
  }
  return s;
}
export const CONST = { KM_PER_LY, DAYS_PER_YEAR, HEM_LY: 0.388, T_BIRTH_S: 1561593600, V_NOTE: 2353.46363, START_YEAR: 2226, SIGMA_YEAR: 2026 };
