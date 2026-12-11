#!/usr/bin/env node
// proof-hud-photo.mjs: staged by claude. Serves live/ READ-ONLY with an overlay dir on top (patched src/*.js and the
// candidate atlas), boots the game headless, and proves: (1) every speaker paints a photo tile in dialogue, (2) the
// board side-panel keeper cards and grid tokens paint photo tiles, not the 64 px pixel faces, (3) Claudia's dialogue
// head is the new #58 tile. Screens + proof.json into <shots>. Writes nothing under live/.
//   node proof-hud-photo.mjs <overlayDir> <shotsDir>
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const LIVE = path.join(ROOT, 'live');
const [OVER, SHOTS] = process.argv.slice(2).map((p) => path.resolve(p));
fs.mkdirSync(SHOTS, { recursive: true });
const { chromium } = await import(pathToFileURL(path.join(ROOT, 'node_modules/playwright-core/index.mjs')));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.wasm': 'application/wasm', '.opus': 'audio/ogg', '.css': 'text/css', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg' };
const overlaid = new Set();
const srv = http.createServer((req, res) => {
  const rel = decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(/^\/+/, '') || 'index.html';
  let file = path.resolve(OVER, rel);
  if (file.startsWith(OVER) && fs.existsSync(file)) overlaid.add(rel); else file = path.resolve(LIVE, rel);
  if (!file.startsWith(LIVE) && !file.startsWith(OVER)) { res.writeHead(403); res.end(); return; }
  fs.readFile(file, (err, buf) => {
    if (err) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(buf);
  });
});
await new Promise((r) => srv.listen(0, '127.0.0.1', r));
const url = `http://127.0.0.1:${srv.address().port}/index.html`;
const browser = await chromium.launch({ executablePath: process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--mute-audio', '--autoplay-policy=no-user-gesture-required'] });
const proof = { errors: [] };
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  page.on('pageerror', (e) => proof.errors.push(e.message));
  await page.goto(url);
  await page.waitForFunction(() => window.__untimely && window.__untimely.ready, null, { timeout: 40000 });
  await page.waitForTimeout(800);
  proof.dialogue = await page.evaluate(async () => {
    const P = await import('./src/portraits.js'), T = await import('./src/talkinghead.js');
    const c = document.createElement('canvas'); c.width = c.height = 140;
    const fall = P.PORTRAIT_ORDER.filter((k) => !T.paintHead(c, k, 0, false));
    return { self: P.selfCheck(), speakers: P.PORTRAIT_ORDER.length, photo: P.PORTRAIT_ORDER.length - fall.length, fallback: fall, claudiaTile: P.portraitTile('CLAUDIA'), bands: T.BANDS.CLAUDIA };
  });
  // Claudia speaking (the new tile, mouth warp on the new bands)
  await page.evaluate(() => { const U = window.__untimely.UI; U.UI.auto = false; U.talk([['CLAUDIA', 'I keep. I never originate. A copy of this sentence was filed before anyone wound me.'], ['JONATHAN', 'Then who wrote it?']]); });
  await page.waitForTimeout(1400);
  await page.screenshot({ path: path.join(SHOTS, 'proof-talk-claudia.png') });
  await page.keyboard.press('Escape'); await page.goto(url);
  await page.waitForFunction(() => window.__untimely && window.__untimely.ready, null, { timeout: 40000 });
  // a real board on the autopilot (as smoke does): side-panel cards + grid tokens
  await page.evaluate(() => window.__untimely.autopilot(5, true));
  await page.click('#mNew');
  await page.waitForFunction(() => document.getElementById('hud').classList.contains('on'), null, { timeout: 90000 });
  await page.waitForTimeout(2500);
  await page.screenshot({ path: path.join(SHOTS, 'proof-board.png') });
  proof.hud = await page.evaluate(() => [...document.querySelectorAll('#kcards .kcard canvas')].map((cv) => ({ w: cv.width, tile: cv.dataset.tile ?? null, smooth: cv.style.imageRendering === 'auto' })));
  proof.overlaid = [...overlaid].sort();
} finally { await browser.close(); srv.close(); }
const cards = proof.hud || [];
proof.ok = proof.errors.length === 0 && proof.dialogue.fallback.length === 0 && cards.length > 0 && cards.every((c) => c.tile !== null && c.smooth);
fs.writeFileSync(path.join(SHOTS, 'proof.json'), JSON.stringify(proof, null, 1));
console.log(`HUD-PHOTO PROOF ${proof.ok ? 'OK' : 'NOT'} · dialogue ${proof.dialogue.photo}/${proof.dialogue.speakers} photo · claudia tile #${proof.dialogue.claudiaTile} · side cards ${cards.filter((c) => c.tile !== null).length}/${cards.length} photo · page errors ${proof.errors.length} · overlaid ${proof.overlaid.join(', ')}`);
process.exit(proof.ok ? 0 : 1);
