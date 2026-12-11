#!/usr/bin/env node
// swarm/staging2/v086/check-b1.mjs — proves the B1 hotfix without touching live/:
//  1. every PATCH.find occurs exactly once in its live file (so it lands mechanically);
//  2. headless Chrome (smoke's own flags, --mute-audio): with live's UNPATCHED sfx.js a voiced line's first call
//     returns false (B1 reproduced); with the PATCHED sfx.js it returns true and the element's played ranges advance;
//  3. the patched ui.js / sfx.js / story.js still parse (node --check).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..', '..');
const { PATCH } = await import(pathToFileURL(path.join(HERE, 'b1-patch.mjs')).href);
const fails = [], rows = [];
const ok = (c, m) => { if (!c) fails.push(m); };
// 1. anchors
const patched = {};
for (const p of PATCH) {
  const src = patched[p.file] ?? fs.readFileSync(path.join(ROOT, p.file), 'utf8');
  const n = src.split(p.find).length - 1;
  ok(n === 1, `${p.file}: find occurs exactly once (found ${n}) — ${p.why.slice(0, 50)}`);
  patched[p.file] = n === 1 ? src.replace(p.find, p.replace) : src;
  rows.push(`${n === 1 ? 'ok ' : 'BAD'} ${p.file.padEnd(18)} ${p.why.slice(0, 80)}`);
}
// 3. parse
const T = fs.mkdtempSync(path.join(os.tmpdir(), 'untimely-b1-'));
for (const [f, s] of Object.entries(patched)) { const out = path.join(T, 'parse-' + path.basename(f)); fs.writeFileSync(out, s); try { execFileSync('node', ['--check', out]); } catch (e) { fails.push(`${f} patched does not parse`); } }
// 2. browser: two copies of src (base, patched) + the real voice files
for (const tag of ['base', 'fix']) {
  fs.mkdirSync(path.join(T, tag, 'src'), { recursive: true });
  for (const f of fs.readdirSync(path.join(ROOT, 'live', 'src'))) if (f.endsWith('.js')) fs.copyFileSync(path.join(ROOT, 'live', 'src', f), path.join(T, tag, 'src', f));
  fs.cpSync(path.join(ROOT, 'live', 'assets', 'voice'), path.join(T, tag, 'assets', 'voice'), { recursive: true });
  if (tag === 'fix') for (const f of ['sfx.js', 'ui.js']) fs.writeFileSync(path.join(T, tag, 'src', f), patched['live/src/' + f]);
  fs.writeFileSync(path.join(T, tag, 't.html'), `<!doctype html><script type="module">
    const { sfx } = await import('./src/sfx.js');
    const ids = [['hello','CLAUDIA'], ['alright','JONATHAN'], ['genki','CLAUDIA']];
    const out = {};
    if (${tag === 'fix'}) sfx.warmVoice(ids);           // what the patched talk()/flight() do before their loops
    for (const [id, who] of ids) out[who + '/' + id] = { first: sfx.voiceLine(id, who) };
    await new Promise((r) => setTimeout(r, 1500));
    for (const [id, who] of ids) { const a = ${tag === 'fix'} ? sfx.voiceEl(id, who) : null; out[who + '/' + id].played = a ? a.played.length > 0 : null; }
    window.__r = out;
  </script>`);
}
const types = { '.html': 'text/html', '.js': 'text/javascript', '.opus': 'audio/ogg' };
const srv = http.createServer((q, s) => { const f = path.join(T, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(T) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { s.writeHead(404); s.end(); return; } s.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(s); }).listen(0);
await new Promise((r) => srv.once('listening', r));
const browser = await chromium.launch({ executablePath: process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--mute-audio', '--autoplay-policy=no-user-gesture-required'] });
const res = {};
for (const tag of ['base', 'fix']) {
  const page = await browser.newPage();
  await page.goto(`http://127.0.0.1:${srv.address().port}/${tag}/t.html`);
  res[tag] = await page.waitForFunction(() => window.__r, null, { timeout: 20000 }).then((h) => h.jsonValue()).catch((e) => ({ error: e.message }));
  await page.close();
}
await browser.close(); srv.close(); fs.rmSync(T, { recursive: true, force: true });
console.log(rows.join('\n'));
console.log('BASE (live as shipped):', JSON.stringify(res.base));
console.log('FIX  (patched):        ', JSON.stringify(res.fix));
for (const k of Object.keys(res.fix || {})) ok(res.fix[k].first === true && res.fix[k].played === true, `patched ${k}: plays on first occurrence`);
ok(Object.values(res.base || {}).every((v) => v.first === false), 'unpatched build reproduces B1 (first call returns false)');
console.log(fails.length ? `B1 FAIL · ${fails.length}\n- ` + fails.join('\n- ') : 'B1 OK · 6 patches land once each · base reproduces B1 · patched plays claudia/hello, jonathan/alright, claudia/genki on first occurrence');
process.exit(fails.length ? 1 : 0);
