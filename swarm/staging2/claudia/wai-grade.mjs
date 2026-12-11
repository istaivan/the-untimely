#!/usr/bin/env node
// swarm/staging2/claudia/wai-grade.mjs — the Working-as-Intended signature applied to Claudia's OWN official frames
// (her reference sheet, used "as material"): a thin headset microphone at her cheek (canon: "a thin headset
// microphone at her cheek"), CRT scanlines, a 2 px red/cyan channel split, a warm dim grade and a vignette.
// Triangulated from the video's public thumbnail and press descriptions; no frame of the video is used.
// Inputs: the eye-aligned 280 px crops n/a/s (rest, amused, sceptical) made from claudia-face-sheet.jpg.
// Outputs (swarm/staging2/claudia/): claudia-wai-still.png, claudia-wai-eyeroll.png, claudia-wai-portrait.gif,
// claudia-eyeroll.png (ungraded side-eye for the 'eyeroll' cue), claudia-face-64-wai.png (atlas cell).
// Usage: node swarm/staging2/claudia/wai-grade.mjs <dir with n.png a.png s.png>
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SRC = process.argv[2];
if (!SRC || !['n.png', 'a.png', 's.png'].every((f) => fs.existsSync(path.join(SRC, f)))) { console.error('usage: wai-grade.mjs <dir with n.png a.png s.png>'); process.exit(2); }
const T = fs.mkdtempSync(path.join(os.tmpdir(), 'claudia-wai-'));
for (const f of ['n.png', 'a.png', 's.png']) fs.copyFileSync(path.join(SRC, f), path.join(T, f));
fs.writeFileSync(path.join(T, 'g.html'), `<!doctype html><body><script type="module">
const load = (s) => new Promise((r) => { const i = new Image(); i.onload = () => r(i); i.src = s; });
// mic geometry in the 280 px eye-aligned crop: from under the bob on HER left (viewer's right), along the cheek,
// to just past the mouth corner. Canon: thin. The capsule is a small dark pill.
function mic(g, W) {
  const k = W / 280;
  g.save(); g.lineCap = 'round';
  g.strokeStyle = 'rgba(58,46,42,0.92)'; g.lineWidth = 2.4 * k;
  g.beginPath(); g.moveTo(206 * k, 186 * k); g.quadraticCurveTo(196 * k, 214 * k, 166 * k, 220 * k); g.stroke();
  g.strokeStyle = 'rgba(210,190,175,0.35)'; g.lineWidth = 0.8 * k;                 // a highlight along the boom
  g.beginPath(); g.moveTo(205 * k, 185 * k); g.quadraticCurveTo(195 * k, 212 * k, 166 * k, 218.6 * k); g.stroke();
  g.fillStyle = 'rgba(30,24,22,0.95)';
  g.beginPath(); g.ellipse(163 * k, 220.5 * k, 4.6 * k, 2.6 * k, -0.25, 0, Math.PI * 2); g.fill();
  g.restore();
}
function grade(c) {
  const g = c.getContext('2d'), W = c.width, H = c.height;
  const src = g.getImageData(0, 0, W, H), out = g.createImageData(W, H), s = src.data, o = out.data;
  const sh = Math.max(1, Math.round(W / 140));                                     // 2 px at 280
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = (y * W + x) * 4, xr = Math.min(W - 1, x + sh), xb = Math.max(0, x - sh);
    let r = s[(y * W + xr) * 4], gg = s[i + 1], b = s[(y * W + xb) * 4 + 2];
    r = r * 1.06 + 6; gg = gg * 0.98; b = b * 0.9;                                    // warm, dim
    const scan = (y % 3 === 0) ? 0.8 : 1;                                             // CRT lines
    const dx = (x - W / 2) / (W / 2), dy = (y - H / 2) / (H / 2);
    const e = Math.min(1, Math.min(x, W - 1 - x) / (0.085 * W)), bezel = e * e * (3 - 2 * e);   // CRT bezel: hides sheet-panel edges
    const vig = (1 - 0.28 * Math.min(1, dx * dx + dy * dy)) * (0.06 + 0.94 * bezel);
    o[i] = Math.min(255, r * scan * vig); o[i + 1] = Math.min(255, gg * scan * vig); o[i + 2] = Math.min(255, b * scan * vig); o[i + 3] = 255;
  }
  g.putImageData(out, 0, 0);
}
const out = {};
for (const k of ['n', 'a', 's']) {
  const im = await load(k + '.png');
  const c = document.createElement('canvas'); c.width = c.height = 280;
  const g = c.getContext('2d'); g.drawImage(im, 0, 0, 280, 280);
  mic(g, 280);
  out[k + '_mic'] = c.toDataURL('image/png');
  grade(c);
  out[k + '_wai'] = c.toDataURL('image/png');
}
window.__out = out;
</script>`);
const srv = http.createServer((q, s) => { const f = path.join(T, q.url.split('?')[0]); if (!fs.existsSync(f)) { s.writeHead(404); s.end(); return; } s.writeHead(200, { 'content-type': f.endsWith('.html') ? 'text/html' : 'image/png' }); fs.createReadStream(f).pipe(s); }).listen(0);
await new Promise((r) => srv.once('listening', r));
const browser = await chromium.launch({ executablePath: process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const page = await browser.newPage();
await page.goto(`http://127.0.0.1:${srv.address().port}/g.html`);
const out = await page.waitForFunction(() => window.__out, null, { timeout: 30000 }).then((h) => h.jsonValue());
await browser.close(); srv.close();
const save = (name, url) => fs.writeFileSync(path.join(T, name), Buffer.from(url.split(',')[1], 'base64'));
for (const [k, v] of Object.entries(out)) save(k + '.png', v);
const ff = (args) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...args]);
fs.copyFileSync(path.join(T, 'n_wai.png'), path.join(HERE, 'claudia-wai-still.png'));
fs.copyFileSync(path.join(T, 's_wai.png'), path.join(HERE, 'claudia-wai-eyeroll.png'));
fs.copyFileSync(path.join(SRC, 's.png'), path.join(HERE, 'claudia-eyeroll.png'));
ff(['-i', path.join(T, 'n_wai.png'), '-vf', 'scale=64:64:flags=lanczos', path.join(HERE, 'claudia-face-64-wai.png')]);
// 6.9 s performance with HARD CUTS (a dissolve would briefly show two star clips: canon says one), TV-style
ff(['-loop', '1', '-t', '2.2', '-i', path.join(T, 'n_wai.png'), '-loop', '1', '-t', '1.4', '-i', path.join(T, 'a_wai.png'), '-loop', '1', '-t', '1.8', '-i', path.join(T, 'n_wai.png'), '-loop', '1', '-t', '1.5', '-i', path.join(T, 's_wai.png'),
  '-filter_complex', '[0][1][2][3]concat=n=4:v=1:a=0,fps=12,split[v1][v2];[v1]palettegen=max_colors=200:stats_mode=full[p];[v2][p]paletteuse=dither=sierra2_4a',
  '-loop', '0', path.join(HERE, 'claudia-wai-portrait.gif')]);
ff(['-i', path.join(T, 'n_mic.png'), '-i', path.join(T, 'n_wai.png'), '-i', path.join(T, 's_wai.png'), '-filter_complex', 'hstack=inputs=3', path.join(HERE, 'wai-proof.png')]);
fs.rmSync(T, { recursive: true, force: true });
console.log('WAI OK · claudia-wai-still.png · claudia-wai-eyeroll.png · claudia-wai-portrait.gif · claudia-eyeroll.png · claudia-face-64-wai.png · wai-proof.png');
