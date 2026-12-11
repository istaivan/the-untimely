// record_take.mjs — the gameplay video: a purposeful ~5-minute tour, recorded in real time.
//
//   node tools/record_take.mjs            -> promo/v<V>/TheUntimely_Gameplay - Itch GameJolt 1280 x 720.mp4
//   DRY=1 node tools/record_take.mjs      the route without video (prints the timing)
//
// Muted headless Chrome at 1280x720 with Playwright's screencast recorder. The browser autopilot plays the
// real game (the same planner the battery proves secures 200 years): the title, the cold open (THE FIRST
// PAUSE), the Episode I crawl, the timeline, Keeping 1 at Rhodes in full, its result and recovered leaf;
// then the Chronicle jumps to the night of the Serapeum (Keeping 4), whose victory plays the Phantom Sigma
// and the Episode II crawl; then to Directive 0.388 (Keeping 13: Gluck, the PROMPT's drones, Jonathan early
// at last), the ending and the credits. Audio: the soundtrack the music bar chose for each screen, recorded
// as a context timeline and muxed under the picture with cross-fades (Douglas P. Stoothoff's own tracks).
// Keep-forever: a second take is "take 2".
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { serve } from './serve.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const V = fs.readFileSync(path.join(ROOT, 'VERSION'), 'utf8').trim();
const DRY = process.env.DRY === '1';
const SPEED = +(process.env.SPEED || 1.6);
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const STAMP = new Date().toISOString().replace(/[-:]/g, '').replace('T', '-').slice(0, 15);
const PROMO = path.join(ROOT, 'promo', `v${V}`);
const TMP = path.join(ROOT, '_out', `take-v${V.replace('.', '_')}-${STAMP}${DRY ? '-dry' : ''}`);
for (const d of [PROMO, TMP]) fs.mkdirSync(d, { recursive: true });
let n = 1;
const name = (k) => `TheUntimely_Gameplay${k > 1 ? ' take ' + k : ''} - Itch GameJolt 1280 x 720.mp4`;
while (fs.existsSync(path.join(PROMO, name(n)))) n++;
const OUTFILE = path.join(PROMO, name(n));
const status = (m) => { fs.appendFileSync(path.join(TMP, 'STATUS.txt'), m + '\n'); console.log(m); };

const srv = await serve(0);
const url = `http://127.0.0.1:${srv.address().port}/index.html`;
const browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--mute-audio', '--autoplay-policy=no-user-gesture-required', '--ignore-gpu-blocklist', '--use-angle=d3d11', '--enable-unsafe-swiftshader'] });
const ctxOpts = { viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 };
if (!DRY) ctxOpts.recordVideo = { dir: TMP, size: { width: 1280, height: 720 } };
const context = await browser.newContext(ctxOpts);
const page = await context.newPage();
const T0 = Date.now();
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
await page.goto(url);
await page.waitForFunction(() => window.__untimely && window.__untimely.ready, null, { timeout: 90000 });
await page.addStyleTag({ content: '#music{display:none!important} #viewport{grid-template-rows:minmax(0,1fr)!important}' });
await page.evaluate(() => { window.dispatchEvent(new Event('resize')); window.__untimely.music.setEnabled(false); window.__untimelyCueLog = true; window.__cueT0 = performance.now(); });
await page.waitForTimeout(800);
const tStart = (Date.now() - T0) / 1000;
status(`[${tStart.toFixed(1)}s] ready; recording from here`);

// the music timeline: which track the bar would be playing, second by second
const timeline = [];
let poll = true;
(async () => {
  while (poll) {
    try {
      const m = await page.evaluate(() => { const M = window.__untimely.music; const pool = M.poolFor(M.ctx); return { ctx: M.ctx, file: (M.cur && M.cur.file) || (pool[0] && pool[0].file) }; });
      const t = (Date.now() - T0) / 1000 - tStart;
      if (m.file && (!timeline.length || timeline[timeline.length - 1].ctx !== m.ctx)) timeline.push({ ctx: m.ctx, file: m.file, start: Math.max(0, t) });
    } catch (_) { /* navigation */ }
    await new Promise((r) => setTimeout(r, 300));
  }
})();

const since = () => ((Date.now() - T0) / 1000 - tStart).toFixed(1);
const waitFor = (fn, arg, ms = 240000) => page.waitForFunction(fn, arg, { timeout: ms });
const seed = (ids) => page.evaluate((list) => { const U = window.__untimely, S = U.S; for (const id of list) { const s = S.autoplay(id, 20261207); S.recordResult(U.campaign, id, s.result); } return S.campaignYears(U.campaign); }, ids);

await page.waitForTimeout(6000);                                   // the title, the Wrong Clock turning
status(`[${since()}s] title held`);
await page.evaluate((sp) => { const U = window.__untimely; U.autopilot(sp, true); U.boardSpeed = +(new URLSearchParams(location.search).get('bs') || 0.9); U.roundPause = 1500; }, SPEED);
await page.click('#mNew');
await waitFor(() => document.getElementById('hud').classList.contains('on'));
status(`[${since()}s] Keeping 1 on the board`);
await waitFor(() => document.querySelector('.leaf'));
status(`[${since()}s] Keeping 1 kept; the leaf`);
status(`  seeded Keepings 2-3: ${await seed(['k2', 'k3'])} years`);
await waitFor(() => document.getElementById('hud').classList.contains('on') && window.__untimely.ctl.keep && window.__untimely.ctl.keep.id === 'k4');
status(`[${since()}s] Keeping 4, the Serapeum`);
await waitFor(() => window.__untimely.music.ctx === 'sigma');
status(`[${since()}s] the Phantom Sigma`);
await waitFor(() => window.__untimely.music.ctx === 'title' || (document.querySelector('.timeline')));
status(`  seeded every Keeping before k13: ${await page.evaluate(() => { const U = window.__untimely, S = U.S; const ids = S.KEEPINGS.map((k) => k.id); const stop = ids.indexOf('k13'); for (const id of ids.slice(0, stop)) { if (U.campaign.best && U.campaign.best[id]) continue; const s = S.autoplay(id, 20261207); S.recordResult(U.campaign, id, s.result); } return S.campaignYears(U.campaign); })} years`);
await page.evaluate(() => { const c = window.__untimely.campaign; c.seen = { ...(c.seen || {}), ep2: 1 }; });
await waitFor(() => document.getElementById('hud').classList.contains('on') && window.__untimely.ctl.keep && window.__untimely.ctl.keep.id === 'k13');
status(`[${since()}s] Keeping 13, Directive 0.388`);
await waitFor(() => window.__untimely.music.ctx === 'ending');
status(`[${since()}s] the ending`);
await waitFor(() => window.__untimely.finished === true, null, 120000);
await page.waitForTimeout(1500);
const tEnd = Number(since());
status(`[${tEnd.toFixed(1)}s] the end · ${errors.length} page errors`);
poll = false;
// the SFX cue log (v0.65 hook): every cue() the muted run fired, on the take's clock.
// The mix itself is the next tranche; this file is its evidence and input.
const cues = DRY ? [] : await page.evaluate(() => (window.__untimely.cueLog || []).map((c) => ({ t: +((c.t - window.__cueT0) / 1000).toFixed(2), name: c.name }))).catch(() => []);
const recording = DRY ? null : page.video();
await context.close();
const video = recording && await recording.path();
await browser.close(); srv.close();
const cueCounts = {};
for (const c of cues) cueCounts[c.name] = (cueCounts[c.name] || 0) + 1;
fs.writeFileSync(path.join(TMP, 'cues.json'), JSON.stringify({ note: 'cue() calls only (voices/clicks not yet logged); t = seconds from recorder ready', counts: cueCounts, cues }, null, 1));
status(`cues logged: ${cues.length} (${Object.entries(cueCounts).map(([k, v]) => k + '×' + v).join(' ') || 'none'})`);
fs.writeFileSync(path.join(TMP, 'timeline.json'), JSON.stringify({ tStart, tEnd, timeline, errors }, null, 1));
if (DRY) { console.log(`DRY: ${tEnd.toFixed(1)} s of route at SPEED ${SPEED}`); process.exit(0); }
if (errors.length) throw new Error(errors.join('\n'));

// the soundtrack: one segment per screen context, cross-faded
const segs = [];
for (let i = 0; i < timeline.length; i++) {
  const a = timeline[i], b = timeline[i + 1];
  const end = b ? b.start : tEnd;
  if (end - a.start < 0.5) continue;
  if (segs.length && segs[segs.length - 1].file === a.file) { segs[segs.length - 1].end = end; continue; }
  segs.push({ file: path.join(ROOT, 'live', a.file), start: a.start, end });
}
const inputs = [], filters = [];
segs.forEach((s, i) => {
  const d = Math.max(1, s.end - s.start);
  inputs.push('-stream_loop', '-1', '-i', s.file);
  filters.push(`[${i + 1}:a]atrim=0:${d.toFixed(2)},asetpts=PTS-STARTPTS,afade=t=in:d=0.8,afade=t=out:st=${Math.max(0, d - 1.2).toFixed(2)}:d=1.2,volume=0.85[a${i}]`);
});
const filter = filters.join(';') + ';' + segs.map((_, i) => `[a${i}]`).join('') + `concat=n=${segs.length}:v=0:a=1[aout]`;
const args = ['-y', '-v', 'error', '-ss', tStart.toFixed(2), '-i', video, ...inputs, '-filter_complex', filter, '-map', '0:v', '-map', '[aout]',
  '-t', (tEnd).toFixed(2), '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-r', '30', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', OUTFILE];
const r = spawnSync('ffmpeg', args, { stdio: 'inherit' });
if (r.status !== 0) { status('FFMPEG FAILED'); process.exit(1); }
const probe = spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', OUTFILE], { encoding: 'utf8' });
const mb = fs.statSync(OUTFILE).size / 1048576;
status(`TAKE ${path.basename(OUTFILE)} · ${Number(probe.stdout).toFixed(1)} s · ${mb.toFixed(1)} MB · ${segs.length} music segments`);
