#!/usr/bin/env node
// swarm/staging2/v082/check-v082.mjs — proves the staged v0.82 modules in headless Chrome against the LIVE data
// modules (story.js, levels.js, voices.js, assets.js), without touching live/. Builds a temp site:
//   src/  = copy of live/src/*.js + portraits.js + talkinghead.js + photoscene.js (staged)
//   assets/scenes/ = a 3-frame strip (.webp) and a drop-in video (.webm) cut from Claudia's staged frames
// and a synthetic 1024-wide atlas in-page (one 256 px cell per cast key, CLAUDIA's cell = her staged photo).
// Asserts: portraits selfCheck 'ok' and tile = cast order; mouth warp changes only the band and below; blink changes
// only the eye band; mouthAt opens on vowels and shuts after the line; startHead repaints at most 12 fps with
// frameskip; Claudia's gif path mounts an <img>; PhotoScene picks webm > strip > none. Writes proof-heads.png.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..', '..');
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const T = fs.mkdtempSync(path.join(os.tmpdir(), 'untimely-v082-'));
fs.mkdirSync(path.join(T, 'src')); fs.mkdirSync(path.join(T, 'assets', 'scenes'), { recursive: true });
for (const f of fs.readdirSync(path.join(ROOT, 'live', 'src'))) if (f.endsWith('.js')) fs.copyFileSync(path.join(ROOT, 'live', 'src', f), path.join(T, 'src', f));
for (const f of ['portraits.js', 'talkinghead.js', 'photoscene.js']) fs.copyFileSync(path.join(HERE, f), path.join(T, 'src', f));
const CL = path.join(HERE, '..', 'claudia');
fs.copyFileSync(path.join(CL, 'claudia-portrait-still.png'), path.join(T, 'assets', 'claudia.png'));
fs.copyFileSync(path.join(CL, 'claudia-portrait.gif'), path.join(T, 'assets', 'claudia.gif'));
// strip: three frames side by side from the GIF (frames 0, 24, 54); video: the GIF itself as VP9 webm
const ff = (args) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...args]);
ff(['-i', path.join(CL, 'claudia-portrait.gif'), '-vf', "select='eq(n\\,0)+eq(n\\,24)+eq(n\\,54)',scale=320:320,tile=3x1", '-frames:v', '1', path.join(T, 'assets', 'scenes', 'test-strip.webp')]);
fs.copyFileSync(path.join(T, 'assets', 'scenes', 'test-strip.webp'), path.join(T, 'assets', 'scenes', 'test-webm.webp'));
ff(['-i', path.join(CL, 'claudia-portrait.gif'), '-pix_fmt', 'yuv420p', '-c:v', 'libvpx-vp9', '-b:v', '300k', '-an', path.join(T, 'assets', 'scenes', 'test-webm.webm')]);

fs.writeFileSync(path.join(T, 'test.html'), `<!doctype html><meta charset="utf-8"><body style="margin:0;background:#111">
<div id="box" style="position:relative;width:140px;height:140px"><canvas id="cv" width="140" height="140"></canvas></div>
<div id="stage" style="position:relative;width:640px;height:360px"></div><canvas id="proof" width="700" height="140"></canvas><canvas id="proof2" width="840" height="280"></canvas>
<script type="module">
import { PORTRAIT_ORDER, setPortraitAtlas, selfCheck, portraitTile, CELL } from './src/portraits.js';
import { paintHead, mouthAt, blinkAt, startHead, BANDS, FPS } from './src/talkinghead.js';
import { mountPhotoScene } from './src/photoscene.js';
import { CAST } from './src/story.js';
const R = { fails: [] }; const ok = (c, m) => { if (!c) R.fails.push(m); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// synthetic atlas: a distinct face per cast key; CLAUDIA gets her real staged photo
const N = PORTRAIT_ORDER.length, rows = Math.ceil(N / 4);
const A = document.createElement('canvas'); A.width = 1024; A.height = rows * CELL;
const ag = A.getContext('2d');
const still = await new Promise((r) => { const i = new Image(); i.onload = () => r(i); i.src = 'assets/claudia.png'; });
PORTRAIT_ORDER.forEach((k, i) => {
  const x = (i % 4) * CELL, y = Math.floor(i / 4) * CELL;
  if (k === 'CLAUDIA') { ag.drawImage(still, x, y, CELL, CELL); return; }
  ag.fillStyle = 'hsl(' + (i * 47 % 360) + ',35%,22%)'; ag.fillRect(x, y, CELL, CELL);
  ag.fillStyle = 'hsl(' + (20 + i % 15) + ',45%,' + (55 + i % 20) + '%)'; ag.beginPath(); ag.ellipse(x + 128, y + 120, 70, 92, 0, 0, 7); ag.fill();
  ag.fillStyle = '#1a1010'; ag.fillRect(x + 92, y + 98, 22, 8); ag.fillRect(x + 142, y + 98, 22, 8);   // eyes ~0.40
  ag.fillStyle = '#7a2a2a'; ag.fillRect(x + 104, y + 168, 48, 6);                                      // mouth ~0.67
  ag.fillStyle = '#fff'; ag.font = '14px monospace'; ag.fillText(k.slice(0, 12), x + 8, y + 244);
});
setPortraitAtlas(A);
R.selfCheck = selfCheck(); ok(R.selfCheck === 'ok', 'portraits selfCheck ' + R.selfCheck);
ok(portraitTile('NARRATOR') === 0 && portraitTile(PORTRAIT_ORDER[N - 1]) === N - 1, 'tile = cast order');
R.tiles = N; R.claudiaTile = portraitTile('CLAUDIA');
// pixel helpers
const cv = document.getElementById('cv'), g = cv.getContext('2d');
const grab = () => g.getImageData(0, 0, 140, 140).data;
const diffRows = (a, b) => { const out = []; for (let y = 0; y < 140; y++) { let d = 0; for (let x = 0; x < 140; x++) { const i = (y * 140 + x) * 4; d += Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]); } out.push(d); } return out; };
const key = PORTRAIT_ORDER.find((k) => k !== 'CLAUDIA' && k !== 'NARRATOR');
paintHead(cv, key, 0, false); const p0 = grab();
paintHead(cv, key, 1, false); const p1 = grab();
paintHead(cv, key, 0, true); const pb = grab();
const dm = diffRows(p0, p1), db = diffRows(p0, pb);
const sum = (a, y0, y1) => a.slice(y0, y1).reduce((s, v) => s + v, 0);
R.mouth = { above: sum(dm, 0, 88), band: sum(dm, 90, 140) }; R.blink = { eyes: sum(db, 50, 68), elsewhere: sum(db, 0, 46) + sum(db, 72, 140) };
ok(R.mouth.above === 0 && R.mouth.band > 0, 'mouth warp changes only the lower face ' + JSON.stringify(R.mouth));
ok(R.blink.eyes > 0 && R.blink.elsewhere === 0, 'blink changes only the eye region ' + JSON.stringify(R.blink));
// envelope
const line = 'Hello, world.';
R.env = { vowelOpen: Math.max(...[0, .03, .06, .09].map((t) => mouthAt(t, .12, 2, line))), spaceShut: Math.max(...[0, .03, .06, .09].map((t) => mouthAt(t, .12, 7, line))), afterDone: mouthAt(1.0, .12, line.length, line, 0.7) };
ok(R.env.vowelOpen > 0.6 && R.env.spaceShut <= 0.1 && R.env.afterDone === 0, 'mouth envelope (vowel open, space shut, shut after line) ' + JSON.stringify(R.env));
let blinks = 0; for (let t = 0; t < 20; t += 0.01) if (blinkAt(t, key) && !blinkAt(t - 0.01, key)) blinks++;
R.blinksIn20s = blinks; ok(blinks >= 3 && blinks <= 8, 'blink every 2.6-5.2 s (' + blinks + ' in 20 s)');
// live head: 1.5 s typing then done; frames must be <= 12 fps worth and > a few
const h = startHead(cv, key, {});
const t0 = performance.now();
for (let n = 0; n <= 40; n += 2) { h.typed(n, 'The far ones are here. You will not see them.'); await sleep(30); }
h.done(); await sleep(400);
const secs = (performance.now() - t0) / 1000; h.stop();
R.head = { frames: h.frames(), secs: +secs.toFixed(2), cap: Math.ceil(secs * FPS) + 2 };
ok(R.head.frames > 3 && R.head.frames <= R.head.cap, 'talking head repaints within 12 fps with frameskip ' + JSON.stringify(R.head));
// Claudia: gif performance mounts an <img> over the canvas
CAST.CLAUDIA.gif = 'assets/claudia.gif';
const hc = startHead(cv, 'CLAUDIA', {});
R.claudiaGif = !!document.querySelector('#box img.talk-gif'); hc.stop();
R.claudiaGifRemoved = !document.querySelector('#box img.talk-gif');
ok(R.claudiaGif && R.claudiaGifRemoved, 'Claudia gif mounts and unmounts');
delete CAST.CLAUDIA.gif;
// PhotoScene: webm > strip > none
const stage = document.getElementById('stage');
const s1 = await mountPhotoScene(stage, { id: 'test-webm', frames: 3, fps: 6, w: 640, h: 360, loop: true }); R.webm = s1.kind; s1.stop();
const s2 = await mountPhotoScene(stage, { id: 'test-strip', frames: 3, fps: 6, w: 640, h: 360, loop: true }); R.strip = s2.kind; R.stripFrames = [0, .2, .4, .6].map((t) => s2.frameAt(t)); s2.stop();
const s3 = await mountPhotoScene(stage, { id: 'missing', frames: 3 }); R.none = s3.kind;
ok(R.webm === 'webm' && R.strip === 'strip' && R.none === 'none', 'PhotoScene preference webm > strip > none');
ok(JSON.stringify(R.stripFrames) === '[0,1,2,0]', 'strip frames advance at fps and loop ' + R.stripFrames);
// proof strip: Claudia photo at rest, mouth 0.5, mouth 1, blink (bands set for her cameo framing)

const pg = document.getElementById('proof').getContext('2d');
[[0, false], [0.5, false], [1, false], [0, true], [1, true]].forEach(([m, b], i) => { paintHead(cv, 'CLAUDIA', m, b); pg.drawImage(cv, i * 140, 0); });
const big = document.createElement('canvas'); big.width = big.height = 280; document.body.appendChild(big); big.id = 'big';
const pg2 = document.getElementById('proof2').getContext('2d');
[[0, false], [1, false], [0, true]].forEach(([m, b], i) => { paintHead(big, 'CLAUDIA', m, b); pg2.drawImage(big, i * 280, 0); });
window.__R = R;
</script>`);

const types = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.gif': 'image/gif', '.webp': 'image/webp', '.webm': 'video/webm' };
const srv = http.createServer((q, s) => {
  const f = path.join(T, decodeURIComponent(q.url.split('?')[0]));
  if (!f.startsWith(T) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { s.writeHead(404); s.end(); return; }
  s.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' });
  if (q.method === 'HEAD') s.end(); else fs.createReadStream(f).pipe(s);
}).listen(0);
await new Promise((r) => srv.once('listening', r));
const browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--mute-audio', '--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage();
const errs = []; page.on('pageerror', (e) => errs.push(String(e)));
await page.goto(`http://127.0.0.1:${srv.address().port}/test.html`);
const R = await page.waitForFunction(() => window.__R, null, { timeout: 30000 }).then((h) => h.jsonValue()).catch((e) => ({ fails: ['page did not finish: ' + e.message] }));
await page.locator('#proof').screenshot({ path: path.join(HERE, 'proof-heads.png') }).catch(() => {});
await page.locator('#proof2').screenshot({ path: path.join(HERE, 'proof-heads-280.png') }).catch(() => {});
await browser.close(); srv.close();
fs.rmSync(T, { recursive: true, force: true });
if (errs.length) (R.fails = R.fails || []).push(...errs.map((e) => 'page error: ' + e));
const { fails, ...shown } = R;
console.log(JSON.stringify(shown));
console.log(fails && fails.length ? `V082 FAIL · ${fails.length}\n- ` + fails.join('\n- ') : `V082 OK · portraits ${R.tiles} tiles (selfCheck ok) · mouth/blink banded · head ${R.head.frames} frames in ${R.head.secs}s · Claudia gif · PhotoScene webm/strip/none · proof-heads.png`);
process.exit(fails && fails.length ? 1 : 0);
