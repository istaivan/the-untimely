#!/usr/bin/env node
// probe-tile-identity.mjs: claude. Every speaker must paint ITS OWN photograph: compare portraitTile(key) with the pinned
// tile in frozen-tiles.json (the atlas order before SARA joined, plus SARA at 91). Catches the off-by-one that
// portraits.selfCheck cannot (that check only proves the tiles are distinct). Read-only on live/.
//   node probe-tile-identity.mjs [--overlay <dir>]
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url)); const ROOT = path.resolve(HERE, '..', '..', '..'); const LIVE = path.join(ROOT, 'live');
const argv = process.argv.slice(2); const OVER = argv.includes('--overlay') ? path.resolve(argv[argv.indexOf('--overlay') + 1]) : null;
const PINS = JSON.parse(fs.readFileSync(path.join(HERE, 'frozen-tiles.json'), 'utf8')).pins;
const { chromium } = await import(pathToFileURL(path.join(ROOT, 'node_modules/playwright-core/index.mjs')));
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.wasm': 'application/wasm', '.css': 'text/css', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.opus': 'audio/ogg' };
const srv = http.createServer((req, res) => { const rel = decodeURIComponent(new URL(req.url, 'http://x').pathname).replace(/^\/+/, '') || 'index.html'; let f = OVER ? path.resolve(OVER, rel) : null; if (!f || !fs.existsSync(f)) f = path.resolve(LIVE, rel); fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); res.end(b); }); });
await new Promise((r) => srv.listen(0, '127.0.0.1', r));
const browser = await chromium.launch({ executablePath: process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--mute-audio'] });
const page = await browser.newPage(); const errs = []; page.on('pageerror', (e) => errs.push(e.message));
await page.goto(`http://127.0.0.1:${srv.address().port}/index.html`); await page.waitForFunction(() => window.__untimely && window.__untimely.ready, null, { timeout: 40000 });
const r = await page.evaluate(async (pins) => {
  const P = await import('./src/portraits.js');
  const out = { speakers: P.PORTRAIT_ORDER.length, tiles: P.atlasTiles(), wrong: [], unpinned: [] };
  for (const k of P.PORTRAIT_ORDER) {
    if (!(k in pins)) { out.unpinned.push(k); continue; }
    const t = P.portraitTile(k); if (t !== pins[k]) out.wrong.push(`${k}:${t}!=${pins[k]}`);
  }
  return out;
}, PINS);
await browser.close(); srv.close();
const ok = !r.wrong.length && !errs.length;
console.log(`TILE-IDENTITY ${ok ? 'OK' : 'NOT'} · ${r.speakers - r.wrong.length - r.unpinned.length}/${r.speakers} speakers on their own photograph · atlas ${r.tiles} tiles${r.wrong.length ? ' · WRONG ' + r.wrong.length + ': ' + r.wrong.slice(0, 8).join(' ') : ''}${r.unpinned.length ? ' · unpinned (new, add a pin): ' + r.unpinned.join(',') : ''}${errs.length ? ' · page errors ' + errs.length : ''}`);
process.exit(ok ? 0 : 1);
