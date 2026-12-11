#!/usr/bin/env node
// probe-cheats.mjs: staged by claude (lane build-claude-v090) at Muse's 10:32Z order. An independent headless probe,
// run when Muse posts LANDING DONE. It does NOT edit live/ or tools/smoke.mjs: it serves live/ read-only (optionally
// with an overlay dir on top) and drives the real page.
//
// Plain-key regressions (run today):  1-4 select · U undo · T autopilot turn · ESC pause/resume · H help + ESC ·
//                                      M music · LOST box retry/Enter/Escape clear their card
// Cheats (SKIP until landed):          HOW TO PLAY lists them · Shift+U unlocks every Keeping and invents no years,
//                                      relics or results · Shift+U on a board is not Undo · Shift+K does nothing off
//                                      a board · Shift+K wins the active board · Shift+D advances one line and closes
//                                      on the last · Shift+G skips a whole talk / photo scene / flight · Shift+E lands
//                                      on the next episode's first unkept board · cheats are inert while the
//                                      initials rotary has the keys
//   node probe-cheats.mjs [outDir] [--overlay <dir>]
// Exit: 0 all ok · 1 a NOT row · 2 cheats not landed (the plain rows are still reported)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const LIVE = path.join(ROOT, 'live');
const argv = process.argv.slice(2);
const OVER = argv.includes('--overlay') ? path.resolve(argv[argv.indexOf('--overlay') + 1]) : null;
const OUT = path.resolve(argv.find((a, i) => !a.startsWith('--') && argv[i - 1] !== '--overlay' && argv[i - 1] !== '--only') || path.join(ROOT, 'swarm', 'staging3-claude-v090', 'cheat-qa', 'out'));
fs.mkdirSync(OUT, { recursive: true });
const SUMMARY = path.join(OUT, 'SUMMARY');
fs.writeFileSync(SUMMARY, '');
const { chromium } = await import(pathToFileURL(path.join(ROOT, 'node_modules/playwright-core/index.mjs')));

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.wasm': 'application/wasm', '.opus': 'audio/ogg', '.css': 'text/css', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg' };
const srv = http.createServer((req, res) => {
  const rel = decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(/^\/+/, '') || 'index.html';
  let file = OVER ? path.resolve(OVER, rel) : null;
  if (!file || !file.startsWith(OVER) || !fs.existsSync(file)) file = path.resolve(LIVE, rel);
  if (!file.startsWith(LIVE) && !(OVER && file.startsWith(OVER))) { res.writeHead(403); res.end(); return; }
  fs.readFile(file, (err, buf) => {
    if (err) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(buf);
  });
});
await new Promise((r) => srv.listen(0, '127.0.0.1', r));
const url = `http://127.0.0.1:${srv.address().port}/index.html`;

const PLAIN = ['plain:select-1-4', 'plain:undo-u', 'plain:autopilot-t', 'plain:esc-pause', 'plain:help-esc', 'plain:music-m', 'plain:lost-retry-enter-esc'];
const CHEAT = ['cheat:help-lists-five', 'cheat:shift-u-unlocks-invents-nothing', 'cheat:shift-u-on-board-is-not-undo', 'cheat:shift-k-inert-off-board', 'cheat:shift-k-wins-active-board', 'cheat:shift-d-one-line', 'cheat:shift-g-skips-scenes', 'cheat:shift-e-next-episode', 'cheat:inert-during-initials'];
const TOTAL = PLAIN.length + CHEAT.length;
const ONLY = argv.includes('--only') ? argv[argv.indexOf('--only') + 1].split(',') : null;   // e.g. --only cheat:shift-g-skips-scenes,cheat:shift-e-next-episode
const want = (n) => !ONLY || ONLY.includes(n);
let DONE = 0, OK = 0, NOT = 0, SKIP = 0;
const rows = [];
function row(name, verdict, detail = '') {
  DONE++; if (verdict === 'ok') OK++; else if (verdict === 'NOT') NOT++; else SKIP++;
  const line = `${name} ${verdict} :: ${String(detail).replace(/\s+/g, ' ').slice(0, 200)} (${DONE}/${TOTAL})`;
  rows.push({ name, verdict, detail }); fs.appendFileSync(SUMMARY, line + '\n');
  console.log((verdict === 'NOT' ? '\x1b[1;31m' : '\x1b[1;34m') + line + '\x1b[0m');
}

const browser = await chromium.launch({ executablePath: process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--mute-audio', '--autoplay-policy=no-user-gesture-required'] });
const errors = [];
let page;
async function newTab() { try { if (page) await page.close(); } catch (_) { /* crashed tab */ } page = await browser.newPage({ viewport: { width: 1280, height: 800 } }); page.on('pageerror', (e) => errors.push(e.message)); await fresh(); }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const cards = () => page.evaluate(() => document.getElementById('cards').children.length);
async function fresh() {
  await page.goto(url);
  await page.waitForFunction(() => window.__untimely && window.__untimely.ready, null, { timeout: 40000 });
  await page.evaluate(() => { const A = window.__untimely; A.auto = false; A.UI.UI.auto = false; A.speed = A.UI.UI.speed = 3; });
  await sleep(600);
}
/** An interactive board with a real completion hook (APP.preview + our own ctl.done, as a campaign board has). */
async function board(id = 'k1') {
  await page.evaluate((kid) => {
    const A = window.__untimely; A.UI.clearCards(); A.UI.UI.onKey = null;
    A.preview(kid, 0); window.__done = null; A.ctl.done = (r) => { window.__done = r; };
  }, id);
  await page.waitForFunction(() => document.getElementById('hud').classList.contains('on'), null, { timeout: 8000 });
  await sleep(300);
}
const snap = () => page.evaluate(() => { const A = window.__untimely, c = A.campaign || {}; return { years: c.best ? A.S.campaignYears(c) : 0, relics: (c.relics || []).length, best: Object.keys(c.best || {}).sort().join(','), keep: A.ctl.keep && A.ctl.keep.id, hud: document.getElementById('hud').classList.contains('on') }; });
async function waitFor(fn, ms, arg) { try { await page.waitForFunction(fn, arg, { timeout: ms }); return true; } catch { return false; } }

try {
  page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  page.on('pageerror', (e) => errors.push(e.message));
  await fresh();
  const landed = await page.evaluate(async () => {
    const srcs = await Promise.all(['main.js', 'ui.js'].map((f) => fetch('./src/' + f).then((r) => r.text())));
    return /shiftKey/.test(srcs.join('\n'));
  });
  console.log(`CHEAT-QA ${landed ? 'cheats detected (shiftKey in src)' : 'cheats NOT landed yet: cheat rows will SKIP'} · TOTAL ${TOTAL}`);

  // ── plain keys ──
  if (PLAIN.some(want)) {
  await board('k1');
  { const r = await page.evaluate(() => { const A = window.__untimely; return { ids: A.ctl.state.keepers.map((k) => k.id) }; });
    await page.keyboard.press('2'); await sleep(150);
    const sel = await page.evaluate(() => window.__untimely.ctl.sel);
    await page.keyboard.press('1'); await sleep(150);
    const sel1 = await page.evaluate(() => window.__untimely.ctl.sel);
    row(PLAIN[0], r.ids.length < 2 ? 'SKIP' : sel === r.ids[1] && sel1 === r.ids[0] ? 'ok' : 'NOT', `pressed 2 -> ${sel} (want ${r.ids[1]}), 1 -> ${sel1} (want ${r.ids[0]})`); }
  { const r = await page.evaluate(() => {
      const A = window.__untimely, s = A.ctl.state, k = s.keepers[0];
      A.ctl.select(k.id); const to = A.S.reachable(s, k.id).find((p) => p.x !== k.x || p.y !== k.y);
      if (!to) return { skip: true };
      const from = { x: k.x, y: k.y }; A.ctl.onTile(to.x, to.y);
      const k2 = A.ctl.state.keepers[0]; return { from, moved: k2.x !== from.x || k2.y !== from.y, undo: A.ctl.undo.length };
    });
    if (r.skip) row(PLAIN[1], 'SKIP', 'no reachable tile');
    else { await sleep(500); await page.keyboard.press('u'); await sleep(300);
      const after = await page.evaluate(() => { const A = window.__untimely, k = A.ctl.state.keepers[0]; return { x: k.x, y: k.y, undo: A.ctl.undo.length }; });
      row(PLAIN[1], r.moved && after.x === r.from.x && after.y === r.from.y ? 'ok' : 'NOT', `moved=${r.moved} undo ${r.undo}->${after.undo} back=${after.x},${after.y} vs ${r.from.x},${r.from.y}`); } }
  { await board('k1'); const r0 = await page.evaluate(() => window.__untimely.ctl.state.round);
    await page.keyboard.press('t');
    const ok = await waitFor((r) => { const s = window.__untimely.ctl.state; return s.round > r || s.phase === 'over'; }, 20000, r0);
    row(PLAIN[2], ok ? 'ok' : 'NOT', `round ${r0} -> ${await page.evaluate(() => window.__untimely.ctl.state.round)}`); }
  { await board('k1'); await waitFor(() => !window.__untimely.busy && window.__untimely.ctl.state.phase === 'player', 15000);
    await page.keyboard.press('Escape');
    const opened = await waitFor(() => !!document.querySelector('#cards .menu'), 3000);
    await page.keyboard.press('Escape'); await sleep(400);
    const c = await cards(), hud = await page.evaluate(() => document.getElementById('hud').classList.contains('on'));
    row(PLAIN[3], opened && c === 0 && hud ? 'ok' : 'NOT', `pause opened=${opened} after ESC cards=${c} hud=${hud}`); }
  { await page.keyboard.press('h');
    const opened = await waitFor(() => /HOW TO PLAY/.test(document.getElementById('cards').innerText), 3000);
    await page.keyboard.press('Escape'); await sleep(400);
    const c = await cards(); await page.keyboard.press('1'); await sleep(150);
    const alive = await page.evaluate(() => { const A = window.__untimely; return A.ctl.sel === A.ctl.state.keepers[0].id && A.UI.UI.onKey === null; });
    row(PLAIN[4], opened && c === 0 && alive ? 'ok' : 'NOT', `help opened=${opened} after ESC cards=${c} keys alive=${alive}`); }
  { // MusicManager.toggle(): paused -> play (enabled stays true); playing -> pause + enabled=false. Two presses must
    // change the playing state at least once and leave a consistent enabled flag.
    const st = () => page.evaluate(() => { const m = window.__untimely.music; return { en: m.enabled, play: m.midiMode ? !!m.midiSynth : !m.audio.paused }; });
    const s0 = await st(); await page.keyboard.press('m'); await sleep(300);
    const s1 = await st(); await page.keyboard.press('m'); await sleep(300);
    const s2 = await st();
    const moved = s0.play !== s1.play || s1.play !== s2.play || s0.en !== s2.en;
    row(PLAIN[5], moved ? 'ok' : 'NOT', `M twice: playing ${s0.play}->${s1.play}->${s2.play} enabled ${s0.en}->${s1.en}->${s2.en}`); }
  { const lost = async (act) => {
      await page.evaluate(() => { const U = window.__untimely; U.UI.clearCards(); window.__choice = 'PENDING';
        U.UI.result({ won: false, years: 0, maxYears: 8, living: 1, target: 3, converted: 0, expired: 0, points: 0 }, U.S.KEEPINGS[0], [], U.S.newCampaign()).then((c) => { window.__choice = c; }); });
      await page.waitForSelector('.result #rRetry', { timeout: 5000 });
      if (act === 'retry') await page.click('#rRetry'); else await page.keyboard.press(act === 'enter' ? 'Enter' : 'Escape');
      await sleep(500);
      return page.evaluate(() => ({ c: window.__choice, cards: document.getElementById('cards').children.length }));
    };
    const a = await lost('retry'), b = await lost('enter'), d = await lost('escape');
    row(PLAIN[6], a.cards === 0 && b.cards === 0 && d.cards === 0 && a.c !== 'PENDING' && b.c !== 'PENDING' && d.c !== 'PENDING' ? 'ok' : 'NOT', `click=${a.c}/${a.cards} enter=${b.c}/${b.cards} esc=${d.c}/${d.cards}`); }

  } else for (const n of PLAIN) row(n, 'SKIP', 'not selected (--only)');
  // ── cheats ──
  if (!landed) { for (const n of CHEAT) row(n, 'SKIP', 'cheats not landed (no shiftKey in src/main.js or src/ui.js)'); }
  else {
    await fresh();
    if (want(CHEAT[0])) { try { await newTab(); { await page.evaluate(() => { window.__untimely.UI.help(); }); await sleep(500);
      const t = await page.evaluate(() => document.getElementById('cards').innerText);
      const miss = ['U', 'K', 'D', 'G', 'E'].filter((L) => !new RegExp('SHIFT\\s*\\+?\\s*' + L + '\\b', 'i').test(t));
      row(CHEAT[0], miss.length ? 'NOT' : 'ok', miss.length ? 'HOW TO PLAY lacks Shift+' + miss.join(',') : 'Shift+U/K/D/G/E listed');
      await page.keyboard.press('Escape'); await sleep(300); } } catch (err) { if (DONE < 8) {} row(CHEAT[0], 'NOT', 'row crashed: ' + err.message.slice(0, 120)); } } else row(CHEAT[0], 'SKIP', 'not selected (--only)');
    if (want(CHEAT[1])) { try { await newTab(); { await fresh();
      await page.evaluate(() => { const A = window.__untimely, S = A.S; const c = { ...S.newCampaign(), relics: [] }; S.recordResult(c, 'k1', S.autoplay('k1', 20261207).result); A.campaign = c; });
      const b0 = await snap(); await page.keyboard.press('Shift+U'); await sleep(800); const b1 = await snap();
      const all = await page.evaluate(() => { const A = window.__untimely; return A.S.KEEPINGS.filter((k) => !A.S.unlocked(A.campaign, k.id)).map((k) => k.id); });
      const ok = !all.length && b0.years === b1.years && b0.relics === b1.relics && b0.best === b1.best;
      row(CHEAT[1], ok ? 'ok' : 'NOT', `still locked [${all.join(',')}] years ${b0.years}->${b1.years} relics ${b0.relics}->${b1.relics} results ${b0.best === b1.best ? 'unchanged' : b0.best + ' -> ' + b1.best}`); } } catch (err) { if (DONE < 9) {} row(CHEAT[1], 'NOT', 'row crashed: ' + err.message.slice(0, 120)); } } else row(CHEAT[1], 'SKIP', 'not selected (--only)');
    if (want(CHEAT[2])) { try { await newTab(); { await fresh(); await board('k1');
      const r = await page.evaluate(() => { const A = window.__untimely, s = A.ctl.state, k = s.keepers[0]; A.ctl.select(k.id);
        const to = A.S.reachable(s, k.id).find((p) => p.x !== k.x || p.y !== k.y); if (!to) return null; A.ctl.onTile(to.x, to.y); return { x: to.x, y: to.y }; });
      await sleep(500); await page.keyboard.press('Shift+U'); await sleep(400);
      const after = await page.evaluate(() => { const A = window.__untimely, k = A.ctl.state.keepers[0]; return { x: k.x, y: k.y, undo: A.ctl.undo.length }; });
      row(CHEAT[2], !r ? 'SKIP' : after.x === r.x && after.y === r.y && after.undo === 1 ? 'ok' : 'NOT', r ? `keeper at ${after.x},${after.y} (moved to ${r.x},${r.y}) undo=${after.undo}` : 'no reachable tile'); } } catch (err) { if (DONE < 10) {} row(CHEAT[2], 'NOT', 'row crashed: ' + err.message.slice(0, 120)); } } else row(CHEAT[2], 'SKIP', 'not selected (--only)');
    if (want(CHEAT[3])) { try { await newTab(); { await fresh(); const b0 = await snap(); await page.keyboard.press('Shift+K'); await sleep(1500); const b1 = await snap();
      row(CHEAT[3], b0.best === b1.best && b0.years === b1.years && !b1.hud ? 'ok' : 'NOT', `off-board: results ${b0.best === b1.best ? 'unchanged' : 'CHANGED'} years ${b0.years}->${b1.years} board shown=${b1.hud}`); } } catch (err) { if (DONE < 11) {} row(CHEAT[3], 'NOT', 'row crashed: ' + err.message.slice(0, 120)); } } else row(CHEAT[3], 'SKIP', 'not selected (--only)');
    if (want(CHEAT[4])) { try { await newTab(); { await board('k1'); await page.keyboard.press('Shift+K');
      const ok = await waitFor(() => window.__done || document.querySelector('.result'), 60000);
      const r = await page.evaluate(() => ({ done: window.__done && { won: window.__done.won, years: window.__done.years }, card: (document.querySelector('.result') || {}).innerText || '' }));
      row(CHEAT[4], ok && ((r.done && r.done.won) || /KEPT/.test(r.card)) ? 'ok' : 'NOT', `done=${JSON.stringify(r.done)} card=${r.card.slice(0, 60)}`); } } catch (err) { if (DONE < 12) {} row(CHEAT[4], 'NOT', 'row crashed: ' + err.message.slice(0, 120)); } } else row(CHEAT[4], 'SKIP', 'not selected (--only)');
    if (want(CHEAT[5])) { try { await newTab(); { await fresh();
      await page.evaluate(() => { window.__untimely.UI.talk([['NARRATOR', 'One.'], ['JONATHAN', 'Two.'], ['CLAUDIA', 'Three.']]); });
      await waitFor(() => /1\/3/.test((document.querySelector('#tk .ctr') || {}).textContent || ''), 3000);
      await sleep(300); await page.keyboard.press('Shift+D');
      const two = await waitFor(() => /2\/3/.test((document.querySelector('#tk .ctr') || {}).textContent || ''), 3000);
      await sleep(300); await page.keyboard.press('Shift+D'); await sleep(300); await page.keyboard.press('Shift+D');
      const closed = await waitFor(() => document.getElementById('cards').children.length === 0 && window.__untimely.UI.UI.onKey === null, 4000);
      row(CHEAT[5], two && closed ? 'ok' : 'NOT', `1/3 -> 2/3 ${two} · closed after last, no stuck onKey ${closed}`); } } catch (err) { if (DONE < 13) {} row(CHEAT[5], 'NOT', 'row crashed: ' + err.message.slice(0, 120)); } } else row(CHEAT[5], 'SKIP', 'not selected (--only)');
    if (want(CHEAT[6])) { try { await newTab(); { const res = [];
      for (const [kind, start] of [['talk', () => { window.__untimely.UI.talk([['NARRATOR', 'One.'], ['JONATHAN', 'Two.'], ['CLAUDIA', 'Three.']]); }],
        ['photoScene', () => { window.__untimely.UI.photoScene('rubble', ['PROBE', 'PROBE'], [['NARRATOR', 'One.'], ['CLAUDIA', 'Two.']]); }],
        ['flight', () => { window.__untimely.UI.flight('ep12'); }]]) {   // braced bodies: page.evaluate must NOT await the scene
        await fresh(); await page.evaluate(start); await sleep(900);
        await page.keyboard.press('Shift+G');
        // closes within 5 s (the skip lands after the current line finishes typing) and leaves no dead key handler
        const closed = await waitFor(() => document.getElementById('cards').children.length === 0, 5000);
        const stale = closed && await page.evaluate(() => window.__untimely.UI.UI.onKey !== null);
        res.push(kind + '=' + (closed && !stale) + (stale ? '(stale onKey)' : ''));
      }
      row(CHEAT[6], res.every((x) => x.endsWith('true')) ? 'ok' : 'NOT', res.join(' ')); } } catch (err) { if (DONE < 14) {} row(CHEAT[6], 'NOT', 'row crashed: ' + err.message.slice(0, 120)); } } else row(CHEAT[6], 'SKIP', 'not selected (--only)');
    if (want(CHEAT[7])) { try { await newTab(); { // the REAL chronicle loop (Shift+E ends the board through ctl.done and the loop jumps): title -> timeline -> k1
      await fresh(); await page.evaluate(() => { const A = window.__untimely; A.campaign = { ...A.S.newCampaign(), relics: [] }; });
      await page.click('#mTime');
      const onBoardOf = async (want, ms) => {
        for (const t0 = Date.now(); Date.now() - t0 < ms;) {
          const st = await page.evaluate(() => { const A = window.__untimely, C = document.getElementById('cards'); return { cards: C.children.length, result: !!C.querySelector('.result'), tl: !!C.querySelector('.timeline'), keep: A.ctl.keep && A.ctl.keep.id, hud: document.getElementById('hud').classList.contains('on'), busy: A.busy }; });
          if (st.hud && !st.cards && !st.busy && (!want || st.keep === want)) return st.keep;
          if (st.tl && want === 'k1') { await page.evaluate(() => document.querySelector('.tl-k[data-k="k1"]').click()); }
          else if (st.result) await page.keyboard.press('Enter');
          else if (st.cards) await page.keyboard.press('Shift+G');
          await sleep(400);
        }
        return null;
      };
      const k1 = await onBoardOf('k1', 30000);
      const exp = await page.evaluate(() => { const A = window.__untimely, n = A.S.KEEPINGS.find((k) => k.ep === 2 && !A.campaign.best[k.id]); return n && n.id; });
      await page.keyboard.press('Shift+E');
      await sleep(600);
      const got = k1 ? await onBoardOf(exp, 40000) : null;
      // and again: Shift+E twice more must keep walking forward (ep 3, ep 4) for later-stage playtesting
      const exp3 = await page.evaluate(() => { const A = window.__untimely, n = A.S.KEEPINGS.find((k) => k.ep === 3 && !A.campaign.best[k.id]); return n && n.id; });
      if (got) { await page.keyboard.press('Shift+E'); await sleep(600); }
      const got3 = got ? await onBoardOf(exp3, 40000) : null;
      row(CHEAT[7], k1 && got === exp && got3 === exp3 ? 'ok' : 'NOT', `k1 board=${!!k1} · Shift+E -> ${got} (want ${exp}) · Shift+E -> ${got3} (want ${exp3})`); } } catch (err) { if (DONE < 15) {} row(CHEAT[7], 'NOT', 'row crashed: ' + err.message.slice(0, 120)); } } else row(CHEAT[7], 'SKIP', 'not selected (--only)');
    if (want(CHEAT[8])) { try { await newTab(); { // REAL path: title -> timeline -> k1 board -> ESC -> RETIRE -> the initials rotary
      await page.evaluate(() => { const A = window.__untimely, S = A.S, c = { ...S.newCampaign(), relics: [] };   // carve needs a campaign that qualifies
        for (const K of S.KEEPINGS.slice(0, 6)) S.recordResult(c, K.id, S.autoplay(K.id, 20261207).result); A.campaign = c; });
      await page.click('#mTime');
      for (let t = 0; t < 60; t++) { const st = await page.evaluate(() => { const A = window.__untimely, C = document.getElementById('cards'); return { tl: !!C.querySelector('.timeline'), cards: C.children.length, hud: document.getElementById('hud').classList.contains('on'), keep: A.ctl.keep && A.ctl.keep.id, busy: A.busy }; });
        if (st.hud && !st.cards && !st.busy && st.keep) break; if (st.tl) await page.evaluate(() => document.querySelector('.tl-k:not(.lock)').click()); else if (st.cards) await page.keyboard.press('Shift+G'); await sleep(500); }
      await page.keyboard.press('Escape'); await waitFor(() => !!document.querySelector('#pRetire'), 3000); await page.click('#pRetire');
      const rot = await waitFor(() => !!document.querySelector('#cards .rot'), 3000);
      if (!rot) row(CHEAT[8], 'SKIP', 'initials rotary did not open (carve path differs)');
      else {
        const b0 = await snap(), st0 = await page.evaluate(() => JSON.stringify(window.__untimely.ctl.state.keepers.map((k) => [k.x, k.y])));
        for (const L of ['U', 'K', 'E', 'D', 'G']) { await page.keyboard.press('Shift+' + L); await sleep(250); }
        const b1 = await snap(), st1 = await page.evaluate(() => JSON.stringify(window.__untimely.ctl.state.keepers.map((k) => [k.x, k.y])));
        const still = await page.evaluate(() => !!document.querySelector('#cards .rot'));
        row(CHEAT[8], still && b0.best === b1.best && b0.years === b1.years && st0 === st1 && b0.keep === b1.keep ? 'ok' : 'NOT', `rotary still open=${still} results ${b0.best === b1.best ? 'unchanged' : 'CHANGED'} board ${st0 === st1 ? 'unchanged' : 'CHANGED'} keep ${b0.keep}->${b1.keep}`);
      } } } catch (err) { if (DONE < 16) {} row(CHEAT[8], 'NOT', 'row crashed: ' + err.message.slice(0, 120)); } } else row(CHEAT[8], 'SKIP', 'not selected (--only)');
  }
} catch (e) {
  errors.push('probe: ' + e.message);
} finally { await browser.close(); srv.close(); }
while (DONE < TOTAL) row([...PLAIN, ...CHEAT][DONE], 'NOT', 'probe aborted before this row: ' + (errors.at(-1) || ''));
const landedAll = rows.filter((r) => r.name.startsWith('cheat:')).some((r) => r.verdict !== 'SKIP');
const tail = `CHEAT-QA DONE ${OK} ok / ${NOT} not / ${SKIP} skip · page errors ${errors.length}${errors.length ? ' :: ' + errors.slice(0, 3).join(' | ') : ''}`;
fs.appendFileSync(SUMMARY, tail + '\n');
fs.writeFileSync(path.join(OUT, 'cheat-qa.json'), JSON.stringify({ rows, errors, overlay: OVER }, null, 1));
console.log(tail);
process.exit(NOT || errors.length ? 1 : landedAll ? 0 : 2);
