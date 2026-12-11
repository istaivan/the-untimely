#!/usr/bin/env node
/**
 * swarm/checklist.mjs — the watchable ship board: one checklist per version, every build cycle.
 *
 *   node swarm/checklist.mjs                 scan once, rewrite the artifact
 *   node swarm/checklist.mjs --watch [secs]  keep scanning (default 5 s); files change only when a row does
 *   node swarm/checklist.mjs item <id> <todo|doing|done|blocked> ["text"] --by <agent> [--v 0.75]
 *                                            put a work item on a version's checklist, or move it
 *
 * Read-only on the game. It runs no battery, no ship, no Chrome, no hash. It reads what the
 * house commands already write and stats the bytes:
 *   _out/battery-v<NN>/SUMMARY          the (X/9) lines of tools/battery.sh
 *   _out/ship-v<N_NN>/SHIP_STATUS.txt   the (X/9) lines of tools/ship.sh
 *   the five release bytes, promo/v<V>/, SHIP_RECEIPT_v<N_NN>.md, swarm/reports/v<NN>-verify.md
 *   swarm/cycle/v<V>/<agent>.jsonl      work items; each agent appends only to its own file
 *   swarm/board.json and swarm/mail     lanes, heartbeats, the last few mails,
 *                                   and the seat chain (primary, secondary, tertiary)
 *
 * It writes, all in the cursor `narrate` lane:
 *   swarm/CHECKLIST.md                  the cycle in flight
 *   swarm/checklists/CHECKLIST-v<V>.md  one per version, shipped cuts included
 *   swarm/SWARM_STATUS.txt              the plain (X/Y) stream
 *   swarm/checklist.json                the same data, for any other reader
 *   <cursor project>/canvases/the-untimely-ship-checklist.canvas.tsx   the DATA block only
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const DIR = path.join(ROOT, 'swarm');
const SLUG = 'the-untimely';
const CANVAS_NAME = 'the-untimely-ship-checklist.canvas.tsx';

const BATTERY = {
  syntax: 'node --check on live/src, the music bar, tools/*.mjs, desktop/*.cjs',
  parity: 'seven Wasm modules against their JS twins',
  sim: '13 Keepings: autopilot secures 200 years, idle falls short',
  audit: 'Accents, relics, the decency gate',
  linecount: 'ROADMAP block and the LINE COUNT splash, same tally hash',
  polyasset_gameplay: 'STL, QOI, DXF decoded and in play',
  goodies: 'six PDFs, download copies match the in-game copies',
  ue5: 'UnrealBuildTool L3, then the receipt',
  smoke: 'headless Chrome: self-check, every card, Keeping 1, the Hall of Keepers',
};
const SHIP = {
  preflight: 'versions agree, the battery is green, no byte of this cut exists yet',
  budget: 'the itch zip inside 1000 files / 500 MB',
  zips: 'itch + FULL + ARCHIVE_FULL, Opus in each',
  dist: 'electron-builder: win-unpacked + portable',
  portable: 'the portable EXE is a real PE and carries the payload',
  asar: 'version, Opus, wasm, decoders, house formats',
  depot: 'the win-unpacked zip, then the EXE, last of all',
  probe: 'muted offline EXE, self-check, the whole campaign',
  receipt: 'SHIP_RECEIPT + sha256 for each byte',
};
const MISC_STEMS = [
  'Misc01_Title', 'Misc02_FirstPause', 'Misc03_CrawlEpisodeIII', 'Misc04_Rhodes88BC',
  'Misc05_Capri', 'Misc06_Serapeum', 'Misc07_Kaifeng', 'Misc08_InkRiver',
  'Misc09_London1842', 'Misc10_QuietSky', 'Misc11_Arrival', 'Misc12_StationPunctual',
  'Misc13_Directive0388', 'Misc14_PrebuttalInTheAct', 'Misc15_Timeline', 'Misc16_LeafBaghdad',
  'Misc17_Almanac', 'Misc18_Reliquary', 'Misc19_Stemma', 'Misc20_Archive',
];
const STORE = [
  'TheUntimely_Banner - Itch 960 x 300.jpg',
  'TheUntimely_Capsule - Steam 616 x 353.jpg',
  'TheUntimely_Embed - Itch 640 x 360.jpg',
  'TheUntimely_Header - GameJolt 2000 x 500.jpg',
  'TheUntimely_Icon - Windows 256 x 256.png',
  'TheUntimely_MobileLandscape - Mobile Browser 932 x 430.jpg',
  'TheUntimely_MobilePortrait - Mobile Browser 430 x 860.jpg',
];
const TITLE = 'TheUntimely_Title - ItchSize 630 x 500.jpg';
const MP4 = 'TheUntimely_Gameplay - Itch GameJolt 1280 x 720.mp4';
const FILMS = [
  'Historical File - The First Pause.mp4',
  'Historical File - The Dropped Sigma.mp4',
  'Historical File - The Ink River.mp4',
  'Historical File - The Quiet Sky Accord.mp4',
  'Historical File - Arrival + 6 - The Yellow Receipt.mp4',
  'Historical File - Glucks Last Good Morning.mp4',
  'Historical File - Directive 0388.mp4',
];
const ITEM_STATES = ['todo', 'doing', 'done', 'blocked'];

const read = (p) => { try { return fs.readFileSync(p, 'utf8'); } catch { return ''; } };
const stat = (p) => { try { return fs.statSync(p); } catch { return null; } };
const isFile = (p) => { const s = stat(p); return !!s && s.isFile(); };
const ls = (p) => { try { return fs.readdirSync(p); } catch { return []; } };
const pad2 = (n) => String(n).padStart(2, '0');
const mb = (n) => `${(n / 1048576).toFixed(1)} MB`;
const hhmm = (ms) => { const d = new Date(ms); return `${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}`; };
const cmpVer = (a, b) => Number(a) - Number(b);
const U = (v) => v.replace('.', '_');
const UV = (v) => v.replace('.', '');

// ── work items ────────────────────────────────────────────────────────────────
function itemCommand(argv) {
  const flags = {};
  const pos = [];
  for (let i = 0; i < argv.length; i++) {
    if (argv[i].startsWith('--')) { flags[argv[i].slice(2)] = argv[i + 1]; i++; } else pos.push(argv[i]);
  }
  const [id, state, text] = pos;
  const by = flags.by || process.env.SWARM_AGENT;
  const v = flags.v || read(path.join(ROOT, 'VERSION')).trim();
  if (!id || !ITEM_STATES.includes(state) || !by || !/^\d+\.\d\d$/.test(v) || !/^[\w.-]+$/.test(id) || !/^[\w-]+$/.test(by)) {
    console.error('usage: node swarm/checklist.mjs item <id> <todo|doing|done|blocked> ["text"] --by <agent> [--v 0.75]');
    process.exit(2);
  }
  const dir = path.join(DIR, 'cycle', `v${v}`);
  fs.mkdirSync(dir, { recursive: true });
  const rec = { id, state, by, at: new Date().toISOString() };
  if (text) rec.text = text;
  fs.appendFileSync(path.join(dir, `${by}.jsonl`), JSON.stringify(rec) + '\n');
  console.log(`item v${v} ${id} -> ${state} (${by})`);
}
function readItems(v) {
  const dir = path.join(DIR, 'cycle', `v${v}`);
  const recs = [];
  for (const f of ls(dir)) {
    if (!f.endsWith('.jsonl')) continue;
    for (const line of read(path.join(dir, f)).split(/\r?\n/)) {
      if (!line.trim()) continue;
      try { recs.push(JSON.parse(line)); } catch { /* a torn line is skipped, not fatal */ }
    }
  }
  recs.sort((a, b) => String(a.at).localeCompare(String(b.at)));
  const byId = new Map();
  for (const r of recs) {
    const prev = byId.get(r.id) || { id: r.id, text: r.id, first: r.at };
    byId.set(r.id, { ...prev, state: r.state, by: r.by, at: r.at, text: r.text || prev.text });
  }
  return [...byId.values()].sort((a, b) => String(a.first).localeCompare(String(b.first)))
    .map(({ id, text, state, by, at }) => ({ id, text, state, by, at }));
}

// ── one cut ───────────────────────────────────────────────────────────────────
function versionsOnDisk() {
  const set = new Set();
  const tree = (read(path.join(ROOT, 'VERSION')).trim().match(/^\d+\.\d\d/) || [])[0];
  if (tree) set.add(tree);
  for (const d of ls(path.join(ROOT, '_out'))) {
    let m = d.match(/^battery-v(\d)(\d\d)$/); if (m) set.add(`${m[1]}.${m[2]}`);
    m = d.match(/^ship-v(\d)_(\d\d)$/); if (m) set.add(`${m[1]}.${m[2]}`);
  }
  for (const f of ls(ROOT)) { const m = f.match(/^the-untimely-v(\d)_(\d\d)[-_]/); if (m) set.add(`${m[1]}.${m[2]}`); }
  for (const d of ls(path.join(ROOT, 'promo'))) { const m = d.match(/^v(\d\.\d\d)$/); if (m) set.add(m[1]); }
  for (const d of ls(path.join(DIR, 'cycle'))) { const m = d.match(/^v(\d\.\d\d)$/); if (m) set.add(m[1]); }
  return { tree: tree || '?', list: [...set].sort(cmpVer) };
}

function scanBattery(v) {
  const file = path.join(ROOT, '_out', `battery-v${UV(v)}`, 'SUMMARY');
  const text = read(file);
  const rows = [];
  const seen = new Set();
  let running = null;
  for (const line of text.split(/\r?\n/)) {
    let m = line.match(/^(\S+) exit=(-?\d+) :: (.*?)(?:\s+\(\d+\/\d+\))?\s*$/);
    if (m) {
      const rc = Number(m[2]);
      rows.push({ name: m[1], state: rc === 0 ? 'ok' : 'fail', detail: m[3].replace(/\s+/g, ' ').trim() || `exit=${rc}` });
      seen.add(m[1]);
      if (running === m[1]) running = null;
      continue;
    }
    m = line.match(/^\[PRE-NOTE[^\]]*\] (\S+) starting next/);
    if (m) running = m[1];
  }
  const done = /^BATTERY DONE (\d+) ok \/ (\d+) not/m.exec(text);
  const ue5 = rows.find((r) => r.name === 'ue5' && r.state === 'fail');
  if (ue5) {
    const uv = UV(v);
    for (const d of ls(path.join(ROOT, '_out'))) {
      if (!d.startsWith(`battery-v${uv}-`)) continue;
      const later = read(path.join(ROOT, '_out', d, 'SUMMARY'));
      const hit = later.split(/\r?\n/).find((line) => /^ue5 exit=0 :: /.test(line));
      if (hit) { ue5.state = 'ok'; ue5.detail = hit.replace(/^ue5 exit=0 :: /, '').replace(/\s+\(\d+\/\d+\)\s*$/, '') + ` · recovered in ${d}`; break; }
    }
  }
  for (const name of Object.keys(BATTERY)) {
    if (seen.has(name)) continue;
    const run = !done && running === name;
    rows.push({ name, state: run ? 'run' : 'pending', detail: run ? 'running now' : (text ? 'waiting' : 'not run') });
  }
  for (const r of rows) r.why = BATTERY[r.name] || '';
  return { rows, started: !!text, done: done ? done[0] : null };
}

function scanShip(v) {
  const file = path.join(ROOT, '_out', `ship-v${U(v)}`, 'SHIP_STATUS.txt');
  const text = read(file);
  const st = stat(file);
  const got = {};
  let running = null;
  for (const line of text.split(/\r?\n/)) {
    let m = line.match(/^\[(\d\d:\d\d:\d\d)\] (\S+) exit=(-?\d+)\s+\((\d+)\/(\d+)\)/);
    if (m) { got[m[2]] = { rc: Number(m[3]), detail: `${m[1]} exit=${m[3]}` }; if (running === m[2]) running = null; continue; }
    m = line.match(/^\[(\d\d:\d\d:\d\d)\] (\S+) already done, skipping/);
    if (m) { got[m[2]] = { rc: 0, detail: `${m[1]} already done` }; continue; }
    m = line.match(/^\[PRE-NOTE[^\]]*\] (\S+) starting next/);
    if (m) running = m[1];
  }
  const done = /^SHIP DONE v(\S+) \((\d+)\/(\d+)\)/m.exec(text);
  const failed = Object.values(got).some((g) => g.rc !== 0);
  const fresh = st ? Date.now() - st.mtimeMs < 20 * 60 * 1000 : false;
  const rows = [];
  let firstPending = true;
  for (const name of Object.keys(SHIP)) {
    const g = got[name];
    if (g) { rows.push({ name, state: g.rc === 0 ? 'ok' : 'fail', detail: g.detail, why: SHIP[name] }); continue; }
    // a step with no exit line: running if the pre-note named it, or if it is simply next in a live ship
    const live = !!text && !done && !failed && fresh;
    const run = live && (running === name || (firstPending && !running));
    rows.push({ name, state: run ? 'run' : 'pending', detail: run ? 'running now' : (text ? (fresh ? 'waiting' : 'not reached') : 'not started'), why: SHIP[name] });
    firstPending = false;
  }
  return { rows, started: !!text, done: done ? `SHIP DONE v${done[1]} (${done[2]}/${done[3]})` : null, last: st ? hhmm(st.mtimeMs) : null };
}

function scanBytes(v) {
  return [
    [`${SLUG}-v${U(v)}-itch.zip`, 'itch zip, Kind=HTML, first'],
    [`${SLUG}-v${U(v)}_FULL.zip`, 'FULL zip'],
    [`${SLUG}-v${U(v)}_ARCHIVE_FULL.zip`, 'ARCHIVE_FULL zip'],
    [`${SLUG}-v${U(v)}-win-unpacked.zip`, 'win-unpacked zip'],
    [`${SLUG}-v${U(v)}-win64.exe`, 'Windows EXE, last'],
  ].map(([name, why]) => {
    const s = stat(path.join(ROOT, name));
    return { name, state: s ? 'ok' : 'pending', detail: s ? `${mb(s.size)} · ${hhmm(s.mtimeMs)}` : 'absent', why };
  });
}

function scanPromo(v) {
  const dir = path.join(ROOT, 'promo', `v${v}`);
  const has = (n) => isFile(path.join(dir, n));
  const misc = [];
  MISC_STEMS.forEach((stem, i) => {
    misc.push(`TheUntimely_${stem} - Itch GameJolt 1280 x 720.jpg`);
    misc.push(`TheUntimely_${stem} - Steam 1920 x 1080.jpg`);
  });
  const nMisc = misc.filter(has).length;
  const nStore = STORE.filter(has).length;
  return [
    { name: 'title', state: has(TITLE) ? 'ok' : 'pending', detail: has(TITLE) ? '630 x 500' : 'absent', why: TITLE },
    { name: 'misc', state: nMisc === misc.length ? 'ok' : 'pending', detail: `${nMisc}/${misc.length} frames`, why: '20 stills, two sizes each' },
    { name: 'store', state: nStore === STORE.length ? 'ok' : 'pending', detail: `${nStore}/${STORE.length} frames`, why: 'banner, capsule, embed, header, icon, two mobile' },
    { name: 'video', state: has(MP4) ? 'ok' : 'pending', detail: has(MP4) ? '1280 x 720 MP4' : 'no gameplay MP4', why: MP4 },
  ];
}

function scanPaper(v) {
  const receipt = isFile(path.join(ROOT, `SHIP_RECEIPT_v${U(v)}.md`));
  const vtext = read(path.join(DIR, 'reports', `v${UV(v)}-verify.md`));
  const vm = /^## Result: (\d+)\/(\d+) ok/m.exec(vtext);
  const clean = vm && vm[1] === vm[2];
  const noDefect = /No defect/i.test(vtext);
  const verifyState = vm ? (clean ? 'ok' : 'fail') : (vtext ? (noDefect ? 'ok' : 'fail') : 'pending');
  const verifyDetail = vm ? `${vm[1]}/${vm[2]} ok in swarm/reports/v${UV(v)}-verify.md`
    : (vtext ? (noDefect ? `no defect in swarm/reports/v${UV(v)}-verify.md` : `defects in swarm/reports/v${UV(v)}-verify.md`) : 'no independent report yet');
  return [
    { name: 'receipt', state: receipt ? 'ok' : 'pending', detail: receipt ? `SHIP_RECEIPT_v${U(v)}.md` : 'not written', why: 'the ship owner’s sha256 for each byte' },
    { name: 'verify', state: verifyState, detail: verifyDetail, why: 'a second agent re-reads the bytes' },
  ];
}

function scanFilms(v) {
  const dir = path.join(ROOT, 'promo', `v${v}`);
  return FILMS.map((name) => {
    const s = stat(path.join(dir, name));
    const short = name.replace(/^Historical File - /, '').replace(/\.mp4$/, '');
    return { name: short, state: s ? 'ok' : 'pending', detail: s ? `${mb(s.size)} · ${hhmm(s.mtimeMs)}` : 'absent', why: name };
  });
}

function scanCut(v, tree) {
  const battery = scanBattery(v);
  const ship = scanShip(v);
  const bytes = scanBytes(v);
  const promo = scanPromo(v);
  const paper = scanPaper(v);
  const films = scanFilms(v);
  const items = readItems(v);
  const n = (rows) => [rows.filter((r) => r.state === 'ok').length, rows.length];
  const counts = { battery: n(battery.rows), ship: n(ship.rows), bytes: n(bytes), promo: n(promo), films: n(films), paper: n(paper), items: [items.filter((i) => i.state === 'done').length, items.length] };
  const failed = [...battery.rows, ...ship.rows].filter((r) => r.state === 'fail').map((r) => r.name);
  const running = [...battery.rows, ...ship.rows].filter((r) => r.state === 'run').map((r) => r.name);
  let status = 'queued';
  if (ship.done || (counts.bytes[0] === 5 && paper[0].state === 'ok')) status = 'shipped';
  else if (failed.length) status = 'failed';
  else if (ship.started) status = 'shipping';
  else if (battery.started) status = battery.done ? 'tested' : 'testing';
  else if (v === tree || items.length) status = 'building';
  const headline = status === 'shipped' ? (ship.done || `v${v} on disk, 5/5 bytes`)
    : status === 'failed' ? `v${v} stopped: ${failed.join(', ')} failed`
    : status === 'shipping' ? `v${v} shipping: ${running.length ? running.join(', ') + ' running' : 'between steps'} (${counts.ship[0]}/${counts.ship[1]})`
    : status === 'testing' ? `v${v} battery running (${counts.battery[0]}/${counts.battery[1]})`
    : status === 'tested' ? `v${v} battery done, ship not started`
    : status === 'building' ? `v${v} in work: ${counts.items[1] ? `${counts.items[0]}/${counts.items[1]} items done` : 'no battery yet'}`
    : `v${v} queued`;
  return { v, status, headline, counts, failed, running, battery: battery.rows, ship: ship.rows, bytes, promo, films, paper, items, batteryDone: battery.done, shipDone: ship.done, shipLast: ship.last };
}

// ── the swarm ─────────────────────────────────────────────────────────────────
// v1.00: Gemini is primary. Muse hit the weekly limit and stays on the board as earlier.
const SEAT_RANK = { gemini: 'primary', cursor: 'secondary', claude: 'tertiary', muse: 'earlier', codex: 'earlier' };
const RANK_ORDER = { primary: 0, secondary: 1, tertiary: 2, earlier: 3, seat: 4 };
const FRESH_MS = 15 * 60 * 1000;

function countTree(abs, depth = 0) {
  const s = stat(abs);
  if (!s || depth > 5) return { n: 0, newest: 0 };
  if (s.isFile()) return { n: 1, newest: s.mtimeMs };
  let n = 0;
  let newest = 0;
  for (const name of ls(abs)) {
    if (name === 'node_modules' || name.startsWith('.')) continue;
    const sub = countTree(path.join(abs, name), depth + 1);
    n += sub.n;
    if (sub.newest > newest) newest = sub.newest;
  }
  return { n, newest };
}

function scanSwarm(currentItems) {
  let board = {};
  try { board = JSON.parse(read(path.join(DIR, 'board.json')) || '{}'); } catch { board = {}; }
  const beat = (ms) => (ms ? hhmm(ms) : '');
  const now = Date.now();
  const lanes = Object.values(board.lanes || {}).map((l) => ({ lane: l.lane, owner: l.owner, task: l.task || '', writes: l.writes || [], beat: beat(l.heartbeat) }));
  const agents = Object.entries(board.agents || {}).map(([name, a]) => ({ name, role: a.role || '', state: a.state || '', beat: beat(a.heartbeat), heartbeat: a.heartbeat || 0 }));
  const mail = [];
  for (const to of ls(path.join(DIR, 'mail'))) {
    for (const f of ls(path.join(DIR, 'mail', to))) {
      if (!f.endsWith('.md')) continue;
      const text = read(path.join(DIR, 'mail', to, f));
      const from = (/^from: (.*)$/m.exec(text) || [])[1] || '?';
      const at = (/^at: (.*)$/m.exec(text) || [])[1] || '';
      const body = text.split(/^---\s*$/m).slice(2).join('---').trim();
      const head = (body.split(/\r?\n/).find((l) => l.trim()) || '').trim();
      mail.push({ at, time: at ? hhmm(Date.parse(at)) : '', from: from === 'unknown' ? 'antigravity' : from, to, head: head.length > 150 ? head.slice(0, 147) + '…' : head });
    }
  }
  mail.sort((a, b) => a.at.localeCompare(b.at));
  const items = currentItems || [];
  const seats = agents.map((a) => {
    const rank = SEAT_RANK[a.name] || 'seat';
    const held = lanes.filter((l) => l.owner === a.name);
    const filedRoots = new Set();
    for (const l of held) {
      for (const w of l.writes) {
        const rel = String(w).replace(/\\/g, '/');
        if (rel === 'swarm/staging' || rel === 'swarm/staging2' || rel.startsWith('swarm/staging/') || rel.startsWith('swarm/staging2/')) filedRoots.add(rel);
      }
    }
    let filedN = 0;
    let filedNewest = 0;
    for (const rel of filedRoots) {
      const got = countTree(path.join(ROOT, rel));
      filedN += got.n;
      if (got.newest > filedNewest) filedNewest = got.newest;
    }
    const mine = items.filter((i) => i.by === a.name);
    const doing = mine.filter((i) => i.state === 'doing').length;
    const done = mine.filter((i) => i.state === 'done').length;
    const blocked = mine.filter((i) => i.state === 'blocked').length;
    const todo = mine.filter((i) => i.state === 'todo').length;
    const bits = [];
    if (doing) bits.push(`${doing} doing`);
    if (done) bits.push(`${done} done`);
    if (blocked) bits.push(`${blocked} blocked`);
    if (todo) bits.push(`${todo} waiting`);
    const mails = mail.filter((m) => m.from === a.name).length;
    const work = bits.length ? bits.join(' · ') : (mails ? `${mails} mails, no work item yet` : 'no work item yet');
    const age = a.heartbeat ? now - a.heartbeat : null;
    const pulse = age === null ? 'no beat' : (age <= FRESH_MS ? 'live' : `quiet ${Math.round(age / 60000)} min`);
    return {
      name: a.name,
      rank,
      role: a.role,
      state: a.state,
      beat: a.beat,
      pulse,
      lanes: held.map((l) => l.lane).join(', '),
      filed: filedN ? `${filedN} staged${filedNewest ? ` · ${hhmm(filedNewest)}` : ''}` : 'none staged',
      work,
    };
  }).sort((a, b) => (RANK_ORDER[a.rank] - RANK_ORDER[b.rank]) || a.name.localeCompare(b.name));
  const freeze = board.freeze && board.freeze.on ? `FROZEN: ${board.freeze.reason || 'no reason given'} · ${(board.freeze.paths || []).join(', ')}` : '';
  const lanesPublic = lanes.map(({ writes, ...rest }) => rest);
  const agentsPublic = agents.map(({ heartbeat, ...rest }) => rest);
  return { lanes: lanesPublic, agents: agentsPublic, seats, mail: mail.slice(-8).reverse(), freeze };
}

// ── render ────────────────────────────────────────────────────────────────────
const MARK = { ok: 'x', fail: '!', run: '~', pending: ' ' };
function mdCut(c, changed) {
  const md = [];
  const sec = (title, rows, count, src) => {
    md.push(`## ${title} (${count[0]}/${count[1]})`, '');
    if (src) md.push(src, '');
    for (const r of rows) md.push(`- [${MARK[r.state]}] **${r.name}** — ${r.state === 'fail' ? 'FAILED · ' : r.state === 'run' ? 'RUNNING · ' : ''}${r.detail}${r.why ? ` · ${r.why}` : ''}`);
    md.push('');
  };
  md.push(`# The Untimely — v${c.v} checklist`, '');
  md.push(`> **${c.headline}**`);
  md.push(`> battery ${c.counts.battery.join('/')} · ship ${c.counts.ship.join('/')} · bytes ${c.counts.bytes.join('/')} · promo ${c.counts.promo.join('/')} · films ${c.counts.films.join('/')} · paper ${c.counts.paper.join('/')}${c.counts.items[1] ? ` · work items ${c.counts.items.join('/')}` : ''}`);
  md.push(`> Last change seen ${changed}. Regenerated by \`node swarm/checklist.mjs\` (\`--watch\` keeps it live). \`[x]\` ok · \`[~]\` running · \`[!]\` failed · \`[ ]\` waiting.`, '');
  if (c.items.length) {
    md.push(`## Work items (${c.counts.items[0]}/${c.counts.items[1]})`, '');
    for (const i of c.items) md.push(`- [${i.state === 'done' ? 'x' : i.state === 'doing' ? '~' : i.state === 'blocked' ? '!' : ' '}] **${i.id}** — ${i.text} · ${i.by} · ${i.state}`);
    md.push('');
  }
  sec('Battery', c.battery, c.counts.battery, `Source: \`_out/battery-v${UV(c.v)}/SUMMARY\`.`);
  sec('Ship', c.ship, c.counts.ship, `Source: \`_out/ship-v${U(c.v)}/SHIP_STATUS.txt\`.`);
  sec('Bytes — four zips, then the EXE', c.bytes, c.counts.bytes);
  sec(`Promo — promo/v${c.v}/`, c.promo, c.counts.promo);
  sec(`Films — promo/v${c.v}/`, c.films, c.counts.films);
  sec('Paper', c.paper, c.counts.paper);
  md.push('Nothing here starts a build, and nothing is uploaded by an agent. Douglas uploads.', '');
  return md.join('\n');
}

function mdSeats(swarm) {
  if (!swarm || !swarm.seats || !swarm.seats.length) return '';
  const md = ['', '## Seats', '', 'Primary builds and ships. Secondary stages the production copy. Tertiary takes the share the primary assigns. An earlier seat stays on the board until its beat goes quiet.', ''];
  for (const s of swarm.seats) {
    md.push(`- **${s.rank} · ${s.name}** — ${s.pulse} · beat ${s.beat || 'none'} · lanes ${s.lanes || 'none'} · ${s.filed} · ${s.work}`);
    if (s.state) md.push(`  - ${s.state}`);
  }
  md.push('');
  return md.join('\n');
}

function statusTxt(data) {
  const out = [`CHECKLIST · tree v${data.tree} · cycle in flight v${data.current} · last change ${data.changed}`];
  for (const s of (data.swarm && data.swarm.seats) || []) {
    out.push(`seat ${s.rank} ${s.name} [${s.pulse}] lanes ${s.lanes || 'none'} · ${s.filed} · ${s.work} :: ${s.state}`);
  }
  for (const c of data.cuts) out.push(`v${c.v} [${c.status}] battery ${c.counts.battery.join('/')} · ship ${c.counts.ship.join('/')} · bytes ${c.counts.bytes.join('/')} · promo ${c.counts.promo.join('/')} · films ${c.counts.films.join('/')} · paper ${c.counts.paper.join('/')} :: ${c.headline}`);
  const cur = data.cuts.find((c) => c.v === data.current);
  if (cur) {
    out.push('');
    for (const [title, rows] of [['battery', cur.battery], ['ship', cur.ship], ['bytes', cur.bytes], ['promo', cur.promo], ['films', cur.films], ['paper', cur.paper]]) {
      rows.forEach((r, i) => out.push(`[${r.state}] ${title}.${r.name} :: ${r.detail} (${i + 1}/${rows.length})`));
    }
    cur.items.forEach((it, i) => out.push(`[${it.state}] item.${it.id} :: ${it.text} · ${it.by} (${i + 1}/${cur.items.length})`));
  }
  return out.join('\n') + '\n';
}

function canvasPath() {
  if (process.env.UNTIMELY_CANVAS) return process.env.UNTIMELY_CANVAS;
  const projects = path.join(os.homedir(), '.cursor', 'projects');
  const slug = ROOT.replace(/^([A-Za-z]):/, (_, d) => d.toLowerCase()).replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const guess = path.join(projects, slug, 'canvases', CANVAS_NAME);
  if (isFile(guess)) return guess;
  for (const p of ls(projects)) { const f = path.join(projects, p, 'canvases', CANVAS_NAME); if (isFile(f)) return f; }
  return null;
}
function patchCanvas(data) {
  const file = canvasPath();
  if (!file) return 'canvas not found (the .canvas.tsx is created once from Cursor)';
  const src = read(file);
  const a = src.indexOf('/*DATA-BEGIN*/');
  const b = src.lastIndexOf('/*DATA-END*/');
  if (a < 0 || b < a) return 'canvas has no DATA markers';
  const next = src.slice(0, a + 14) + JSON.stringify(data) + src.slice(b);
  if (next !== src) fs.writeFileSync(file, next);
  return file;
}

function writeIfChanged(file, text) {
  if (read(file) === text) return false;
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
  return true;
}

let lastKey = null;
function scan(quiet) {
  const { tree, list } = versionsOnDisk();
  const cuts = list.map((v) => scanCut(v, tree));
  // the cycle in flight: the newest cut that is being tested or shipped; failing that, the first
  // cut not yet shipped (the next version, once it has work items); failing that, the newest cut
  const active = cuts.filter((c) => ['testing', 'tested', 'shipping', 'failed'].includes(c.status));
  const current = (active[active.length - 1] || cuts.find((c) => c.status !== 'shipped') || cuts[cuts.length - 1] || { v: tree }).v;
  const currentCut = cuts.find((c) => c.v === current);
  const body = { tree, current, cuts, swarm: scanSwarm(currentCut ? currentCut.items : []) };
  const key = JSON.stringify(body);
  const jsonFile = path.join(DIR, 'checklist.json');
  if (lastKey === null) {
    try { const prev = JSON.parse(read(jsonFile)); const { changed: _c, ...rest } = prev; if (JSON.stringify(rest) === key) { lastKey = key; body.changed = prev.changed; } } catch { /* first run */ }
  }
  if (key === lastKey && !body.changed) return null;        // watch tick, nothing moved
  const changed = body.changed || hhmm(Date.now());
  const data = { ...body, changed };
  lastKey = key;
  writeIfChanged(jsonFile, JSON.stringify(data, null, 1) + '\n');
  for (const c of cuts) writeIfChanged(path.join(DIR, 'checklists', `CHECKLIST-v${c.v}.md`), mdCut(c, changed));
  const cur = cuts.find((c) => c.v === current);
  if (cur) writeIfChanged(path.join(DIR, 'CHECKLIST.md'), mdCut(cur, changed) + mdSeats(data.swarm));
  writeIfChanged(path.join(DIR, 'SWARM_STATUS.txt'), statusTxt(data));
  const canvas = patchCanvas(data);
  if (!quiet) {
    for (const c of cuts) console.log(`v${c.v} [${c.status}] battery ${c.counts.battery.join('/')} ship ${c.counts.ship.join('/')} bytes ${c.counts.bytes.join('/')} promo ${c.counts.promo.join('/')} films ${c.counts.films.join('/')} paper ${c.counts.paper.join('/')}${c.counts.items[1] ? ` items ${c.counts.items.join('/')}` : ''}`);
    console.log(`in flight: ${cur ? cur.headline : '?'}`);
    console.log(`canvas: ${canvas}`);
  } else if (cur) {
    console.log(`[${changed}] ${cur.headline}`);
  }
  return data;
}

const argv = process.argv.slice(2);
if (argv[0] === 'item') {
  itemCommand(argv.slice(1));
  scan(true);
} else if (argv[0] === '--watch') {
  const secs = Math.max(2, Number(argv[1]) || 5);
  console.log(`watching every ${secs}s — Ctrl+C to stop. Files are rewritten only when a row moves.`);
  scan(false);
  setInterval(() => { try { scan(true); } catch (e) { console.error('scan failed: ' + e.message); } }, secs * 1000);
} else {
  const data = scan(false) || JSON.parse(read(path.join(DIR, 'checklist.json')));
  const cur = data.cuts.find((c) => c.v === data.current);
  process.exit(cur && cur.status === 'failed' ? 1 : 0);
}
