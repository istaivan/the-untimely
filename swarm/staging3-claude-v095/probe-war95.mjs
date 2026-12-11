#!/usr/bin/env node
// probe-war95.mjs — v0.95 end to end, in headless Chrome on the REAL chronicle loop (autopilot, muted):
// a campaign that has kept k1..k38 → Keeping 39 → the investiture, the reveal, the counsel → the war opens →
// the assault strip → k41 → the parley → k42 → k43 → k40 → Sara's file → the signed receipt → ENDGAME VICTORY
// → credits. Rows (X/Y) into <out>/SUMMARY; page errors are a NOT.
//   node swarm/staging3-claude-v095/probe-war95.mjs [outDir]
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const LIVE = path.join(ROOT, 'live');
const OUT = path.resolve(process.argv[2] || path.join(ROOT, 'swarm', 'staging3-claude-v095', 'probe-out'));
fs.mkdirSync(OUT, { recursive: true });
const SUMMARY = path.join(OUT, 'SUMMARY'); fs.writeFileSync(SUMMARY, '');
const { chromium } = await import(pathToFileURL(path.join(ROOT, 'node_modules/playwright-core/index.mjs')));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.wasm': 'application/wasm', '.opus': 'audio/ogg', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.mid': 'audio/midi', '.mp3': 'audio/mpeg', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.pdf': 'application/pdf', '.qoi': 'application/octet-stream' };
const srv = http.createServer((req, res) => {
  const rel = decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(/^\/+/, '') || 'index.html';
  const file = path.resolve(LIVE, rel);
  if (!file.startsWith(LIVE)) { res.writeHead(403); res.end(); return; }
  fs.readFile(file, (err, buf) => { if (err) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' }); res.end(buf); });
});
await new Promise((r) => srv.listen(0, '127.0.0.1', r));
const url = `http://127.0.0.1:${srv.address().port}/index.html`;

const NAMES = ['war95:scenes-in-order', 'war95:four-battles-won', 'war95:president-on-board', 'war95:sara-on-field', 'war95:voices-load', 'war95:victory-credits', 'war95:no-page-errors'];
const TOTAL = NAMES.length;
let DONE = 0, NOT = 0;
function row(name, ok, detail = '') {
  DONE++; if (!ok) NOT++;
  const line = `${name} ${ok ? 'ok' : 'NOT'} :: ${String(detail).replace(/\s+/g, ' ').slice(0, 300)} (${DONE}/${TOTAL})`;
  fs.appendFileSync(SUMMARY, line + '\n');
  console.log((ok ? '\x1b[1;34m' : '\x1b[1;31m') + line + '\x1b[0m');
}
const browser = await chromium.launch({ executablePath: process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--mute-audio', '--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
const errors = [], missing = [];
page.on('pageerror', (e) => errors.push(String(e.message || e)));
page.on('response', (r) => { if (r.status() === 404) missing.push(r.url().replace(/^.*?\/assets\//, 'assets/')); });
await page.goto(url);
await page.waitForFunction(() => window.__untimely && window.__untimely.ready, null, { timeout: 90000 });

// A campaign that has kept k1..k38 honestly (each board flown by the autopilot), every earlier scene already seen.
await page.evaluate(async () => {
  const A = window.__untimely, sim = await import('/src/sim.js'), L = await import('/src/levels.js');
  A.autopilot(6, false);
  const c = { ...sim.newCampaign(), relics: [] };
  for (const k of L.KEEPINGS) { if (k.id === 'k39' || k.pres) break; sim.recordResult(c, k.id, sim.autoplay(k.id, 20261207).result); }
  c.seen = { echoFrame: 1, gazeNottingham: 1, echoRubble: 1, echoFrame2: 1, claudiaAncient: 1, sigma: 1, claudiaLedger: 1, saraEarly: 1, gazeObservatory: 1, gazeCore: 1, claudiaHem: 1, frame1812: 1 };
  for (let e = 2; e <= 8; e++) c.seen['join' + e] = 1;
  c.seenAnnex = { 1: 1, 2: 1, 3: 1, 4: 1, 5: 1, 6: 1, 7: 1, 8: 1, 9: 1 };
  A.campaign = c;
  // watch: photo-scene titles, boards and Claudia's head row while each board is live, Sara on the field
  window.__probe = { scenes: [], boards: {}, sara: {}, victory: 0, credits: 0 };
  const P = await import('/src/portraits.js');
  setInterval(() => {
    const C = document.getElementById('cards'); const W = window.__probe;
    const pk = C.querySelector('#pk');
    if (pk) { const t = C.querySelector('.ep')?.textContent || ''; if (W.scenes[W.scenes.length - 1] !== t) W.scenes.push(t); }
    if (/ENDGAME VICTORY/.test(C.innerText || '')) W.victory = 1;
    if (C.querySelector('#creditsRoll')) W.credits = 1;
    const s = A.ctl && A.ctl.state, id = A.ctl && A.ctl.keep && A.ctl.keep.id;
    if (s && id && document.getElementById('hud').classList.contains('on')) {
      const b = W.boards[id] || (W.boards[id] = { rows: new Set(), maxRound: 0, won: false });
      b.rows.add(P.claudiaHeadRow()); b.maxRound = Math.max(b.maxRound, s.round || 0);
      if (s.result) b.won = !!s.result.won;
      if (s.foes.some((f) => f.type === 'sara')) W.sara[id] = 1;
    }
  }, 120);
});
// the title was already waiting when autopilot was switched on: step into the Timeline (the 'continue' path)
await page.click('#mTime');
const t0 = Date.now();
for (let i = 0; i < 120; i++) {
  const st = await page.evaluate(() => { const A = window.__untimely, C = document.getElementById('cards'); return { keep: A.ctl.keep && A.ctl.keep.id, round: A.ctl.state && A.ctl.state.round, scenes: window.__probe.scenes.length, cards: (C.innerText || '').replace(/\s+/g, ' ').slice(0, 90), credits: window.__probe.credits }; });
  if (i % 2 === 0) console.log(Math.round((Date.now() - t0) / 1000) + 's', JSON.stringify(st));
  if (st.credits) break;
  await new Promise((r) => setTimeout(r, 15000));
}
const W = await page.evaluate(() => { const W = window.__probe; return { ...W, boards: Object.fromEntries(Object.entries(W.boards).map(([k, v]) => [k, { rows: [...v.rows], maxRound: v.maxRound, won: v.won }])), best: Object.keys(window.__untimely.campaign.best) }; });
const want = ['THE PRESIDENT OF THE CORE', 'SARA, AT LAST IN FRAME', 'THE COUNSEL OF THE CHAIR', 'SARA ATTACKS THE CORE', 'THE PARLEY AT THE HEM', 'SARA, READING', 'THE BLANK IS ANSWERED'];
const seen = W.scenes.join(' | ');
let at = -1; const order = want.every((w) => { const i = W.scenes.findIndex((s, j) => j > at && s.includes(w)); if (i < 0) return false; at = i; return true; });
row('war95:scenes-in-order', order, seen);
const war = ['k41', 'k42', 'k43', 'k40'];
row('war95:four-battles-won', war.every((k) => W.best.includes(k)) && W.best.includes('k39'), `best has ${war.filter((k) => W.best.includes(k)).join(',')} · rounds ${war.map((k) => k + ':' + (W.boards[k]?.maxRound || 0)).join(' ')}`);
row('war95:president-on-board', war.every((k) => (W.boards[k]?.rows || []).includes(4) && (W.boards[k]?.maxRound || 0) >= 3) && !(W.boards.k39?.rows || []).includes(4), JSON.stringify(Object.fromEntries(Object.entries(W.boards).map(([k, v]) => [k, v.rows]))));
row('war95:sara-on-field', !!W.sara.k41 && !!W.sara.k40, JSON.stringify(W.sara));
row('war95:voices-load', !missing.some((m) => /voice\//.test(m)), missing.filter((m) => /voice\//.test(m)).slice(0, 8).join(' ') || 'no voice 404s');
row('war95:victory-credits', !!W.victory && !!W.credits, `victory ${W.victory} credits ${W.credits} · ${Math.round((Date.now() - t0) / 1000)} s`);
row('war95:no-page-errors', !errors.length, errors.slice(0, 3).join(' · ') || 'none');
await page.screenshot({ path: path.join(OUT, 'end.png') });
console.log(`PROBE-WAR95 DONE ${TOTAL - NOT} ok / ${NOT} not`);
await browser.close(); srv.close();
process.exit(NOT ? 1 : 0);
