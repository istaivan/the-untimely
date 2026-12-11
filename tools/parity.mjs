// parity.mjs — every Wasm kernel against its JavaScript twin, in Node.
//
//   node tools/parity.mjs
//
// Loads each of THE UNTIMELY's seven modules polyitch built into live/polyitch/ with the same import shim the
// browser glue uses (env + WASI + odin_env; TinyGo through its own wasm_exec.js), then
// compares every export to live/src/kernels.js across wide input ranges. Exit 1 on any
// disagreement or on a module that will not instantiate. Prints one summary line last.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PKG = path.join(ROOT, 'live', 'polyitch');
const { TWINS, OWNER, adoptFrom, agrees } = await import(pathToFileURL(path.join(ROOT, 'live', 'src', 'kernels.js')).href);

function shim() {
  const memory = new WebAssembly.Memory({ initial: 256, maximum: 2048 });
  const box = { memory };
  const wasi = {
    fd_write(fd, iovs, n, nw) { try { const v = new DataView(box.memory.buffer); let w = 0; for (let i = 0; i < n; i++) w += v.getUint32(iovs + i * 8 + 4, true); if (nw) v.setUint32(nw, w, true); } catch (_) {} return 0; },
    fd_close: () => 0, fd_seek: () => 0, fd_read: () => 0, environ_get: () => 0, environ_sizes_get: () => 0, proc_exit: () => {}, random_get: () => 0, clock_time_get: () => 0,
  };
  return { imports: { env: { memory, abort: () => { throw new Error('abort'); }, __assert_fail: () => { throw new Error('assert'); } }, Math, wasi_snapshot_preview1: wasi, wasi_unstable: wasi, odin_env: { write: () => 0 } }, box };
}
async function raw(file) {
  const buf = fs.readFileSync(path.join(PKG, file));
  const { imports, box } = shim();
  try {
    const { module, instance } = await WebAssembly.instantiate(buf, imports);
    if (instance.exports.memory) box.memory = instance.exports.memory;
    const wantsWasi = WebAssembly.Module.imports(module).some((i) => i.module === 'wasi_snapshot_preview1');
    if (wantsWasi && typeof instance.exports._start === 'function') instance.exports._start();
    return instance.exports;
  } catch (e) {
    const { instance } = await WebAssembly.instantiate(buf, {});
    return instance.exports;
  }
}
async function emcc(jsFile) {
  const mod = await import(pathToFileURL(path.join(PKG, jsFile)).href);
  const factory = mod.default || mod;
  return await factory();
}
async function go(file, prelude) {
  const src = fs.readFileSync(path.join(PKG, prelude), 'utf8');
  vm.runInThisContext(src, { filename: prelude });
  const g = new globalThis.Go();
  const { instance } = await WebAssembly.instantiate(fs.readFileSync(path.join(PKG, file)), g.importObject);
  const ran = g.run(instance); if (ran && ran.catch) ran.catch(() => {});
  return instance.exports;
}

const modules = {};
const loads = [
  ['untimely_kernel', () => raw('pkg-clang/untimely_kernel.wasm')],
  ['zig_module', () => raw('pkg-zig/zig_module.wasm')],
  ['calendar', () => raw('pkg-wat/calendar.wasm')],
  ['go_module', () => go('pkg-go/go_module.wasm', 'pkg-go/wasm_exec.js')],
  ['as_module', () => raw('pkg-as/as_module.wasm')],
  ['d_module', () => raw('pkg-d/d_module.wasm')],
  ['odin_module', () => raw('pkg-odin/odin_module.wasm')],
];
let bad = 0;
for (const [name, fn] of loads) {
  try { modules[name] = await fn(); }
  catch (e) { console.log(`LOAD FAIL ${name}: ${e.message}`); bad++; }
}
const GRAIN_TAGGED = new Set();
function find(fn) {
  for (const [m, ex] of Object.entries(modules)) {
    if (!ex) continue;
    if (typeof ex[fn] === 'function') return [m, ex[fn]];
    if (typeof ex['_' + fn] === 'function') return [m, ex['_' + fn]];
  }
  return null;
}

const R = (a, b, step = 1) => { const o = []; for (let i = a; i <= b; i += step) o.push(i); return o; };
const F = (a, b, n) => { const o = []; for (let i = 0; i <= n; i++) o.push(a + (b - a) * i / n); return o; };
const seeds = [0, 1, 7, 12345, 0xC0FFEE, 0x7FFFFFFF, 20261207];
const CASES = {
  wc_hash: [].concat(...seeds.map((a) => R(0, 3000, 31).map((b) => [a, b]))),
  wc_rand01: [].concat(...seeds.map((a) => R(0, 500, 7).map((b) => [a, b]))),
  wc_years_secured: [].concat(...R(0, 30, 3).map((y) => R(-1, 9).map((l) => [y, l, (l % 5) + 1]))).concat([[27, 3, 0], [-5, 2, 2]]),
  wc_projection: R(-10, 260, 3).map((y) => [y]),
  wc_greek_glyph: [].concat(...R(0, 9999, 37).map((n) => [0, 1, 2, 3, 4].map((p) => [n, p]))).concat([[-2226, 2], [2226, 2], [2026, 2]]),
  wc_light_lag_days: F(-1, 1, 200).map((x) => [x]),
  wc_dsb_ly: [].concat(...F(0, 1561593600, 30).map((t) => [100, 2353.46363, 600].map((v) => [t, v]))),
  wc_arrival: [].concat(...R(-3000, 2026, 61).map((y) => [0, 1, 200, 2359].map((c) => [y, c]))),
  wc_score: [].concat(...R(0, 27, 3).map((y) => R(0, 8, 2).map((l) => [y, l, l % 3, l + 1, 4 + (l % 4)]))),
  wc_threat: [].concat(...R(0, 12).map((d) => [[d, 2, 1], [d, 5, 1], [d, 2, 4]])),
  sc_survive_ppm: [].concat(...R(-1, 12).map((n) => [0, 1, 1000, 250000, 500000, 900000, 999999, 1000000].map((p) => [n, p]))).concat([[64, 999999], [70, 999999]]),
  sc_respawn: [].concat(...R(-1, 6).map((l) => R(-1, 4).map((e) => [l, e]))),
  sc_quorum: R(-3, 40).map((n) => [n]),
  sc_drift: [].concat(...seeds.map((a) => R(0, 3000, 97).map((b) => [a, b]))),
  sc_reach: [].concat(...R(-8, 8).map((x) => R(-8, 8).map((y) => [x, y]))),
  cal_jdn: [].concat(...R(-800, 2100, 37).map((y) => [1, 2, 6, 12].map((m) => [y, m, (m * 7) % 28 + 1]))).concat([[2026, 12, 7], [1977, 6, 13]]),
  cal_auc: R(-800, 2100, 7).map((y) => [y]),
  cal_olympiad: R(-1000, 2100, 7).map((y) => [y]),
  cal_age_days: [].concat(...R(2440000, 2462000, 997).map((b) => [b, b + 18074, b - 3].map((n) => [b, n]))),
  ch_pick: [].concat(...seeds.map((s) => R(-2, 60, 3).map((n) => [s, n]))),
  ch_burn: [].concat(...seeds.map((s) => R(0, 40, 3).map((x) => [s, x, (x * 7) % 41]))),
  ch_hand: R(-2, 15).map((k) => [k]),
  pc_rebuys: [].concat(...R(0, 3000, 250).map((l) => [[l, 1000, 1], [l, 1460, 3], [l, 8760, 10]])),
  pc_cartel_fine: R(0, 6000, 50).map((l) => [l]),
  pc_warranty_left: [].concat(...R(-10, 1200, 37).map((a) => [0, 1000, 2500].map((l) => [a, l]))),
  pp_pulses: [].concat(...R(0, 60000, 1999).map((d) => [0, 1, 25, 300].map((p) => [d, p]))),
  pp_years_milli: [].concat(...R(0, 2000, 97).map((l) => [0, 1, 10, 30, 300, 1000].map((b) => [l, b]))),
  pp_plate_ok: [].concat(...R(0, 120, 7).map((c) => [0, 100, 200, 360].map((m) => [c, m]))),
  lamp_eta_milli: [].concat(...R(0, 80000, 997).map((l) => [0, 10, 30, 100].map((b) => [l, b]))),
  lamp_lag_days: R(-1000, 1000, 13).map((l) => [l]),
  lamp_pulse: [].concat(...R(0, 40).map((c) => [0, 1, 3, 7].map((p) => [c, p]))),
};
const perLang = {};
let total = 0;
for (const [fn, cases] of Object.entries(CASES)) {
  const hit = find(fn);
  const lang = OWNER[fn];
  perLang[lang] = perLang[lang] || { ok: 0, bad: 0, missing: 0 };
  if (!hit) { perLang[lang].missing++; console.log(`MISSING ${fn} (${lang})`); bad++; continue; }
  let wrong = 0, first = null;
  for (const args of cases) {
    const ia = GRAIN_TAGGED.has(fn)
      ? args.map((a) => (((a | 0) << 1) | 1))
      : args.map((a) => (Number.isInteger(a) && a > 0x7FFFFFFF ? a | 0 : a));
    const rawW = hit[1](...ia);
    const w = GRAIN_TAGGED.has(fn) ? (Number(rawW) >> 1) : rawW;
    const t = TWINS[fn](...args);
    if (!agrees(fn, w, t)) { wrong++; if (!first) first = `${fn}(${args.join(',')}) wasm=${w} twin=${t}`; }
  }
  total += cases.length;
  if (wrong) { console.log(`DIFF ${first} (${wrong}/${cases.length})`); perLang[lang].bad++; bad++; }
  else perLang[lang].ok++;
}
const rep = adoptFrom(modules);
console.log(`adoptFrom: ${rep.adopted.length} adopted, ${rep.rejected.length} rejected, ${rep.missing.length} missing`);
if (rep.rejected.length || rep.missing.length) { console.log('  rejected:', rep.rejected.join(','), ' missing:', rep.missing.join(',')); bad++; }
for (const [lang, s] of Object.entries(perLang)) console.log(`  ${lang.padEnd(15)} ok ${s.ok}  diff ${s.bad}  missing ${s.missing}`);
console.log(`PARITY ${bad ? 'FAIL' : 'OK'} · ${Object.keys(modules).length}/7 modules · ${total} cases · ${rep.adopted.length}/${Object.keys(TWINS).length} exports adopted`);
process.exit(bad ? 1 : 0);
