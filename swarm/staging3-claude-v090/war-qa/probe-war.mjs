#!/usr/bin/env node
// probe-war.mjs: staged by claude (lane build-claude-v090) at Muse's 10:44Z order (WAR QA). Read-only on live/.
// Drives the REAL chronicle loop the way Douglas will playtest: title -> timeline -> boards, using the landed cheat
// keys (Shift+U unlock, Shift+K win, Shift+G skip) and a generic "pump" that answers whatever card is up.
//
// Rows (X/Y):
//   war:k13-no-victory      winning k13 (Episode VIII) must NOT show the ENDGAME VICTORY card or roll credits:
//                           the war has not been fought yet ("victory screen shows once")
//   war:reachable           with Shift+U, k40 is clickable on the timeline and opens as a live board
//   war:esc-resume          ESC on the war board opens PAUSED, ESC again resumes with no card left
//   war:winnable-victory    Shift+K wins k40 -> ENDGAME VICTORY card exactly once in the whole k40 flow
//   war:credits-roll-exit   the credits roll moves on its own and ENTER exits it
//   war:returns-clean       after victory -> credits -> initials the flow is back on the timeline (nothing stranded),
//                           trueFinished counted once
//   war:losable-retry       idle play on k40 (END TURN only) reaches LOST; TRY AGAIN restarts round 1, no stuck panel
//   (page errors: any is a NOT on the tail line)
//   node probe-war.mjs [outDir] [--overlay <dir>]
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const LIVE = path.join(ROOT, 'live');
const argv = process.argv.slice(2);
const OVER = argv.includes('--overlay') ? path.resolve(argv[argv.indexOf('--overlay') + 1]) : null;
const OUT = path.resolve(argv.find((a, i) => !a.startsWith('--') && argv[i - 1] !== '--overlay') || path.join(ROOT, 'swarm', 'staging3-claude-v090', 'war-qa', 'out'));
fs.mkdirSync(OUT, { recursive: true });
const SUMMARY = path.join(OUT, 'SUMMARY'); fs.writeFileSync(SUMMARY, '');
const { chromium } = await import(pathToFileURL(path.join(ROOT, 'node_modules/playwright-core/index.mjs')));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.wasm': 'application/wasm', '.opus': 'audio/ogg', '.css': 'text/css', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg' };
const srv = http.createServer((req, res) => {
  const rel = decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(/^\/+/, '') || 'index.html';
  let file = OVER ? path.resolve(OVER, rel) : null;
  if (!file || !file.startsWith(OVER) || !fs.existsSync(file)) file = path.resolve(LIVE, rel);
  if (!file.startsWith(LIVE) && !(OVER && file.startsWith(OVER))) { res.writeHead(403); res.end(); return; }
  fs.readFile(file, (err, buf) => { if (err) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' }); res.end(buf); });
});
await new Promise((r) => srv.listen(0, '127.0.0.1', r));
const url = `http://127.0.0.1:${srv.address().port}/index.html`;

const NAMES = ['war:k13-no-victory', 'war:reachable', 'war:esc-resume', 'war:winnable-victory', 'war:credits-roll-exit', 'war:returns-clean', 'war:losable-retry'];
const TOTAL = NAMES.length;
let DONE = 0, OK = 0, NOT = 0, SKIP = 0;
const rows = [];
function row(name, verdict, detail = '') {
  DONE++; if (verdict === 'ok') OK++; else if (verdict === 'NOT') NOT++; else SKIP++;
  const line = `${name} ${verdict} :: ${String(detail).replace(/\s+/g, ' ').slice(0, 260)} (${DONE}/${TOTAL})`;
  rows.push({ name, verdict, detail }); fs.appendFileSync(SUMMARY, line + '\n');
  console.log((verdict === 'NOT' ? '\x1b[1;31m' : '\x1b[1;34m') + line + '\x1b[0m');
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await chromium.launch({ executablePath: process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--mute-audio', '--autoplay-policy=no-user-gesture-required'] });
const errors = [];
let page;

// What is on screen right now (one word), plus a few facts the pump needs.
const detect = () => page.evaluate(() => {
  const A = window.__untimely, C = document.getElementById('cards'), t = C.innerText || '';
  const hud = document.getElementById('hud').classList.contains('on');
  const s = A.ctl && A.ctl.state;
  let kind = 'none';
  if (C.querySelector('#creditsRoll')) kind = 'credits';
  else if (/ENDGAME VICTORY/.test(t) && C.querySelector('#eOk')) kind = 'ending';
  else if (C.querySelector('.rot')) kind = 'initials';
  else if (C.querySelector('.timeline')) kind = 'timeline';
  else if (C.querySelector('.result')) kind = 'result';
  else if (C.querySelector('#mNew')) kind = 'title';
  else if (C.querySelector('#pk')) kind = 'photo';
  else if (C.querySelector('#fk')) kind = 'flight';
  else if (C.querySelector('#tk')) kind = 'talk';
  else if (C.querySelector('.menu')) kind = 'pause';
  else if (C.querySelector('.crawl')) kind = 'crawl';
  else if (C.children.length) kind = 'card';
  else if (hud && s && s.phase === 'player' && !A.busy) kind = 'board';
  else if (hud) kind = 'board-busy';
  return { kind, keep: A.ctl.keep && A.ctl.keep.id, round: s && s.round, won: /KEPT/.test(t), lost: !!C.querySelector('#rRetry'), text: t.slice(0, 80) };
});
/** Answer cards until `until(state)` is true or `ms` passes. onBoard(state) decides what to press on a live board. */
async function pump({ until, ms = 60000, onBoard = null, onResult = 'Enter' }) {
  const trace = []; const t0 = Date.now(); let last = '';
  let creditsMoved = null, endings = 0;
  while (Date.now() - t0 < ms) {
    const st = await detect();
    if (st.kind !== last) { trace.push(st.kind + (st.keep && st.kind.startsWith('board') ? ':' + st.keep : '')); last = st.kind; if (st.kind === 'ending') endings++; }
    if (until(st, trace)) return { ok: true, st, trace, creditsMoved, endings };
    switch (st.kind) {
      case 'board': if (onBoard) await onBoard(st); else await sleep(200); break;
      case 'talk': case 'photo': case 'flight': case 'crawl': await page.keyboard.press('Shift+G'); await sleep(250); break;
      case 'result': await page.keyboard.press(onResult); await sleep(400); break;
      case 'ending': await sleep(600); await page.keyboard.press('Enter'); await sleep(400); break;
      case 'credits': {
        const a = await page.evaluate(() => document.getElementById('creditsRoll').scrollTop);
        await sleep(1500);
        const b = await page.evaluate(() => (document.getElementById('creditsRoll') || { scrollTop: -1 }).scrollTop);
        creditsMoved = b > a; await page.keyboard.press('Enter'); await sleep(500); break;
      }
      case 'initials': await page.keyboard.press('Enter'); await sleep(500); break;
      case 'card': case 'pause': await page.keyboard.press('Enter'); await sleep(300); if ((await detect()).kind === st.kind) { await page.keyboard.press('Escape'); await sleep(300); } break;
      default: await sleep(250);
    }
  }
  return { ok: false, st: await detect(), trace, creditsMoved, endings };
}
async function fresh(campaignSetup) {
  await page.goto(url);
  await page.waitForFunction(() => window.__untimely && window.__untimely.ready, null, { timeout: 40000 });
  await page.evaluate((setup) => {
    const A = window.__untimely; A.auto = false; A.UI.UI.auto = false; A.speed = A.UI.UI.speed = 4;
    const S = A.S, c = { ...S.newCampaign(), relics: [] };
    const upto = setup.upto ? S.KEEPINGS.findIndex((k) => k.id === setup.upto) : 0;
    for (const K of S.KEEPINGS.slice(0, Math.max(0, upto))) S.recordResult(c, K.id, S.autoplay(K.id, 20261207).result);
    c.seen = { ...(c.seen || {}), ...(setup.seen || {}) };
    A.campaign = c;
  }, campaignSetup || {});
  await sleep(500);
  // the title card was drawn before we set the campaign: TIMELINE goes straight into the chronicle loop
  await page.click('#mTime');
  return pump({ until: (st) => st.kind === 'timeline', ms: 30000 });
}
const clickKeep = (id) => page.evaluate((kid) => { const d = document.querySelector(`.tl-k[data-k="${kid}"]`); if (!d || d.classList.contains('lock')) return false; d.click(); return true; }, id);

try {
  page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  page.on('pageerror', (e) => errors.push(e.message));

  // 1. k13 (Episode VIII) must not play the final victory before the war
  {
    const tl = await fresh({ upto: 'k13', seen: { frame1812: 1 } });
    if (!tl.ok) row(NAMES[0], 'NOT', 'never reached the timeline: ' + tl.trace.join('>'));
    else {
      const clicked = await clickKeep('k13');
      const run = await pump({ until: (st, tr) => st.kind === 'timeline' && tr.length > 2, ms: 90000, onBoard: async () => { await page.keyboard.press('Shift+K'); await sleep(800); } });
      const credits = run.trace.includes('credits');
      row(NAMES[0], clicked && run.ok && run.endings === 0 ? 'ok' : 'NOT',   // credits after k13 = Muse's design call, reported not judged
        `k13 win flow: ENDGAME VICTORY cards=${run.endings} (want 0) · credits rolled=${credits} (info) · trace ${run.trace.join('>')}`);
    }
  }
  // 2-6. the war, reached with Shift+U, won with Shift+K
  {
    const tl = await fresh({});
    await page.keyboard.press('Shift+U');
    const tl2 = await pump({ until: (st) => st.kind === 'timeline', ms: 10000 });
    await sleep(400);
    const clicked = await clickKeep('k40');
    const reach = await pump({ until: (st) => st.kind === 'board' && st.keep === 'k40', ms: 40000 });
    row(NAMES[1], tl.ok && tl2.ok && clicked && reach.ok ? 'ok' : 'NOT', `Shift+U -> k40 clickable=${clicked} -> board=${reach.ok} · trace ${reach.trace.join('>')}`);
    if (!reach.ok) { for (const n of NAMES.slice(2, 6)) row(n, 'SKIP', 'war board not reached'); }
    else {
      await page.keyboard.press('Escape');
      const paused = await page.waitForFunction(() => !!document.querySelector('#cards .menu'), null, { timeout: 3000 }).then(() => true, () => false);
      await page.keyboard.press('Escape'); await sleep(400);
      const back = await detect();
      row(NAMES[2], paused && back.kind === 'board' && back.keep === 'k40' ? 'ok' : 'NOT', `paused=${paused} after ESC: ${back.kind}`);
      await page.screenshot({ path: path.join(OUT, 'war-board.png') });
      const t0 = await page.evaluate(() => window.__untimely.campaign.trueFinished || 0);
      let shot = false;
      const win = await pump({ until: (st, tr) => st.kind === 'timeline' && tr.includes('ending'), ms: 120000,
        onBoard: async () => { await page.keyboard.press('Shift+K'); await sleep(900); } });
      const t1 = await page.evaluate(() => window.__untimely.campaign.trueFinished || 0);
      row(NAMES[3], win.endings === 1 ? 'ok' : 'NOT', `ENDGAME VICTORY cards in the k40 flow=${win.endings} · trace ${win.trace.join('>')}`);
      row(NAMES[4], win.trace.includes('credits') && win.creditsMoved === true ? 'ok' : 'NOT', `credits shown=${win.trace.includes('credits')} rolled=${win.creditsMoved} exited=${win.ok}`);
      row(NAMES[5], win.ok && t1 === t0 + 1 && win.trace.includes('initials') ? 'ok' : 'NOT', `back on timeline=${win.ok} trueFinished ${t0}->${t1} initials=${win.trace.includes('initials')} · last=${win.st.kind}`);
      if (!shot) await page.screenshot({ path: path.join(OUT, 'war-after.png') });
    }
  }
  // 7. losable: END TURN only, then TRY AGAIN
  {
    await fresh({});
    await page.keyboard.press('Shift+U');
    await pump({ until: (st) => st.kind === 'timeline', ms: 10000 }); await sleep(300);
    await clickKeep('k40');
    const reach = await pump({ until: (st) => st.kind === 'board' && st.keep === 'k40', ms: 40000 });
    if (!reach.ok) row(NAMES[6], 'NOT', 'war board not reached: ' + reach.trace.join('>'));
    else {
      const lost = await pump({ until: (st) => st.kind === 'result', ms: 150000, onBoard: async () => { await page.keyboard.press(' '); await sleep(400); } });
      const st = lost.st;
      let retried = null;
      if (st.kind === 'result' && st.lost) {
        await page.click('#rRetry');
        retried = await pump({ until: (s2) => s2.kind === 'board' && s2.keep === 'k40', ms: 30000 });
      }
      const r1 = await detect();
      row(NAMES[6], st.lost && retried && retried.ok && r1.round === 1 ? 'ok' : 'NOT', `idle -> result lost=${st.lost} won=${st.won} · TRY AGAIN -> ${r1.kind} round ${r1.round}`);
    }
  }
} catch (e) { errors.push('probe: ' + e.message); }
finally { await browser.close(); srv.close(); }
while (DONE < TOTAL) row(NAMES[DONE], 'NOT', 'probe aborted before this row: ' + (errors.at(-1) || ''));
const tail = `WAR-QA DONE ${OK} ok / ${NOT} not / ${SKIP} skip · page errors ${errors.length}${errors.length ? ' :: ' + errors.slice(0, 3).join(' | ') : ''}`;
fs.appendFileSync(SUMMARY, tail + '\n');
fs.writeFileSync(path.join(OUT, 'war-qa.json'), JSON.stringify({ rows, errors, overlay: OVER }, null, 1));
console.log(tail);
process.exit(NOT || errors.length ? 1 : 0);
