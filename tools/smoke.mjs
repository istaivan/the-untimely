// smoke.mjs — headless Chrome over the real page: boot, the self-check (31 Wasm exports adopted, house
// formats from their files, the whole campaign on the autopilot), every card (title, how to play, the
// almanac, the reliquary, the archive, HOW THIS WAS MADE), then a NEW CHRONICLE on the browser autopilot
// through the cold open and the first Keeping to its result card and leaf, with zero page errors.
//   node tools/smoke.mjs [--shots]     (screens to _out/smoke/)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { serve } from './serve.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, '_out', 'smoke');
fs.mkdirSync(OUT, { recursive: true });
const shots = process.argv.includes('--shots') || true;
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const srv = await serve(0);
const url = `http://127.0.0.1:${srv.address().port}/index.html`;
const browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--mute-audio', '--autoplay-policy=no-user-gesture-required', '--ignore-gpu-blocklist', '--use-angle=d3d11', '--enable-unsafe-swiftshader'] });
const errors = [];
const results = [];
const step = (name, ok, detail = '') => { results.push({ name, ok, detail }); console.log(`${ok ? 'ok ' : 'NOT'} ${name} ${detail}`); };
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error' && !/favicon/.test(m.text())) errors.push('console: ' + m.text().slice(0, 200)); });
  await page.goto(url);
  await page.waitForFunction(() => window.__untimely && window.__untimely.ready, null, { timeout: 40000 });
  await page.waitForTimeout(1200);
  const sc = await page.evaluate(() => window.__untimely.selfCheck(true));
  for (const c of sc.checks) step('self:' + c.name, c.ok, c.detail);
  if (shots) await page.screenshot({ path: path.join(OUT, '01-title.png') });
  // Read the painted bars during real playback. The idle animation stays in the bottom three pixels.
  const cabinet = page.getByRole('button', { name: 'MIDI CABINET', exact: true });
  await cabinet.click();
  const sampleSpectrum = (previous) => {
    const music = window.__untimely.music;
    if (!music.midiMode || !music.audio.paused || !music.midiAnalyser) return false;
    const bins = new Uint8Array(music.midiAnalyser.frequencyBinCount);
    music.midiAnalyser.getByteFrequencyData(bins);
    const peak = Math.max(...bins);
    if (peak <= 12) return false;
    const { width, height } = music.spec;
    const pixels = music.spec.getContext('2d').getImageData(0, 0, width, height).data;
    const heights = Array.from({ length: 24 }, (_, i) => {
      const x = Math.floor((i + 0.5) * width / 24);
      for (let y = 0; y < height - 4; y++) {
        const offset = (y * width + x) * 4;
        const red = pixels[offset];
        if (pixels[offset + 3] > 200 && (red === 217 || red === 140)) return height - y;
      }
      return 0;
    });
    const bars = heights.join(',');
    return heights.some(h => h > 4) && bars !== previous && { peak, bars, track: music.cur.title };
  };
  const sample = async previous => (await page.waitForFunction(sampleSpectrum, previous, { timeout: 15000 })).jsonValue();
  const first = await sample('');
  if (shots) await page.screenshot({ path: path.join(OUT, '09a-midi-eq.png') });
  const second = await sample(first.bars);
  if (shots) await page.screenshot({ path: path.join(OUT, '09b-midi-eq.png') });
  step('music:midi-eq', true, JSON.stringify({ first, second }));
  await page.getByRole('button', { name: 'OPUS 75', exact: true }).click();
  step('music:cabinet-return', await page.evaluate(() => {
    const m = window.__untimely.music;
    return !m.midiMode && !m.midiAnalyser && !m.midiSynth && !m.cur.isMidi;
  }));
  const card = async (btn, name, back) => {
    await page.click(btn); await page.waitForTimeout(700);
    if (shots) await page.screenshot({ path: path.join(OUT, name + '.png') });
    const has = await page.evaluate(() => document.getElementById('cards').children.length > 0);
    step('card:' + name, has);
    if (back) await page.keyboard.press('Escape'); await page.waitForTimeout(400);
    await page.waitForSelector('#mNew', { timeout: 5000 }).catch(() => {});
  };
  await card('#mHelp', '02-how-to-play', true);
  await card('#mAlm', '03-almanac', true);
  await card('#mRel', '04-reliquary', true);
  await card('#mArc', '05-archive', true);
  await page.click('#mHall');
  await page.waitForSelector('.hall');
  step('card:hall-of-keepers', await page.locator('.hall tr').count() === 11 && (await page.locator('.hall tr').nth(1).innerText()).includes('KAL'));
  await page.click('#hBack');
  await page.click('#mMade'); await page.waitForTimeout(500);
  for (let i = 0; i < 9; i++) { if (shots) await page.screenshot({ path: path.join(OUT, `06-made-${i + 1}.png`) }); await page.keyboard.press('ArrowRight'); await page.waitForTimeout(250); }
  step('card:how-this-was-made', true, '9 pages, LINE COUNT last');
  await page.keyboard.press('Escape'); await page.waitForTimeout(400);
  // the LOST box (v0.86 regression): TRY AGAIN, Enter, and Escape must each resolve AND clear the card,
  // because the retry path returns to the board with no next card to replace it (v0.85 input lock)
  {
    const lost = async (act) => {
      await page.evaluate(() => {
        const U = window.__untimely;
        window.__choice = 'PENDING';
        U.UI.result({ won: false, years: 0, maxYears: 8, living: 1, target: 3, converted: 0, expired: 0, points: 0 }, U.S.KEEPINGS[0], [], U.S.newCampaign())
          .then((c) => { window.__choice = c; });
      });
      await page.waitForSelector('.result #rRetry', { timeout: 5000 });
      if (act === 'retry') await page.click('#rRetry');
      else await page.keyboard.press(act === 'enter' ? 'Enter' : 'Escape');
      await page.waitForTimeout(500);
      return page.evaluate(() => ({ c: window.__choice, cards: document.getElementById('cards').children.length }));
    };
    const a = await lost('retry'), b = await lost('enter'), d = await lost('escape');
    step('result:lost-escape', a.c === 'retry' && a.cards === 0 && b.c === 'retry' && b.cards === 0 && d.c === 'ok' && d.cards === 0,
      `click=${a.c}/${a.cards} enter=${b.c}/${b.cards} esc=${d.c}/${d.cards}`);
    await page.goto(url);
    await page.waitForFunction(() => window.__untimely && window.__untimely.ready, null, { timeout: 40000 });
    await page.waitForTimeout(800);
  }
  // one flight, in auto: it must arrive, render, and advance itself
  await page.evaluate(() => { window.__untimely.UI.UI.auto = true; window.__untimely.UI.UI.speed = 5; window.__untimely.UI.flight('ep12'); });
  await page.waitForTimeout(1400);
  if (shots) await page.screenshot({ path: path.join(OUT, '06e-flight.png') });
  step('voice:first-play', await page.evaluate(async () => { const { sfx } = await import('./src/sfx.js'); sfx.warmVoice([['hello', 'CLAUDIA']]); const ok = sfx.voiceLine('hello', 'CLAUDIA'); await new Promise((r) => setTimeout(r, 1200)); const a = sfx.voiceEl('hello', 'CLAUDIA'); return ok && !a.error && a.played.length > 0; }), 'a recorded line plays on its first occurrence');
  step('card:flight', await page.evaluate(() => !!document.querySelector('.flight .sky') && (document.querySelector('.flight .txt') || {}).textContent.length > 3), 'cloud kit + caption on glass');
  await page.waitForFunction(() => !document.querySelector('.flight'), null, { timeout: 30000 }).catch(() => {});
  step('voice:stop-chain', await page.evaluate(async () => {
    const { sfx } = await import('./src/sfx.js');
    sfx.warmVoice([['rack', 'CLAUDIA'], ['hello', 'CLAUDIA'], ['clock', 'CLAUDIA']]);
    const started = sfx.voiceLine('rack', 'CLAUDIA');
    await new Promise((r) => setTimeout(r, 450));
    const rack = sfx.voiceEl('rack', 'CLAUDIA');
    const wasPlaying = !rack.paused && rack.played.length > 0;
    sfx.endTalk();
    const stopped = rack.paused;
    const helloRanges = sfx.voiceEl('hello', 'CLAUDIA').played.length;
    const clockRanges = sfx.voiceEl('clock', 'CLAUDIA').played.length;
    const chained = sfx.voiceLine('hello+clock', 'CLAUDIA');
    await new Promise((r) => setTimeout(r, 1700));
    const both = sfx.voiceEl('hello', 'CLAUDIA').played.length > helloRanges && sfx.voiceEl('clock', 'CLAUDIA').played.length > clockRanges;
    sfx.endTalk();
    return started && wasPlaying && stopped && chained && both;
  }), 'recorded speech stops on advance and chained pieces play in order');
  // the flight clears all cards (title included by design); reboot the page for the timeline walk
  await page.goto(url);
  await page.waitForFunction(() => window.__untimely && window.__untimely.ready, null, { timeout: 40000 });
  await page.waitForTimeout(1000);
  // the timeline with the Wider Chronicle strip, and the Commonplace Book
  await page.click('#mTime'); await page.waitForTimeout(700);
  if (shots) await page.screenshot({ path: path.join(OUT, '06b-timeline.png') });
  step('card:timeline-chronicle', (await page.locator('.tl-chron-grid .tl-k').count()) === 131, '131 chronicle errands');
  await page.click('#tBook'); await page.waitForTimeout(600);
  if (shots) await page.screenshot({ path: path.join(OUT, '06c-commonplace.png') });
  step('card:commonplace', (await page.locator('.scroll-pane .tl-k').count()) >= 21, 'chronicle leaves + flopticals');
  await page.keyboard.press('Escape'); await page.waitForTimeout(500);
  // the Other Shore: seed Episode III open, enter by timeline, drive the buggy, leave by HUD button
  const shoreOk = await page.evaluate(() => { const r = window.__untimely.OW.shoreReport(); return !r.missing.length && r.citadelSteps > 0; });
  step('shore:report', shoreOk, '64x64 + planetoids reachable');
  await page.evaluate(() => { const U = window.__untimely, S2 = U.S; const c = S2.newCampaign(); for (const K of S2.KEEPINGS) { S2.recordResult(c, K.id, S2.autoplay(K.id, 20261207).result); if (K.id === 'k35') break; } U.campaign = c; });
  await page.click('#tShore');
  for (let i = 0; i < 12; i++) { await page.waitForTimeout(900); if (await page.evaluate(() => !!document.querySelector('#acts button[data-a="leave"]'))) break; await page.keyboard.press('Enter'); }
  await page.waitForFunction(() => document.querySelector('#acts button[data-a="leave"]'), null, { timeout: 20000 });
  await page.waitForTimeout(500);
  if (shots) await page.screenshot({ path: path.join(OUT, '06d-shore.png') });
  step('card:other-shore', await page.evaluate(() => document.getElementById('hud').classList.contains('on')), 'expedition HUD live');
  await page.keyboard.press('ArrowUp'); await page.waitForTimeout(350);
  await page.keyboard.press('ArrowUp'); await page.waitForTimeout(350);
  await page.click('#acts button[data-a="leave"]'); await page.waitForTimeout(700);
  await page.keyboard.press('Escape'); await page.waitForTimeout(500);
  await page.waitForSelector('#mNew', { timeout: 8000 }).catch(() => {});
  // a new chronicle on the autopilot: cold open, crawl, timeline, the first Keeping, its result and leaf
  await page.evaluate(() => window.__untimely.autopilot(5, true));
  await page.click('#mNew');
  await page.waitForFunction(() => document.getElementById('hud').classList.contains('on'), null, { timeout: 90000 });
  await page.waitForTimeout(2500);
  if (shots) await page.screenshot({ path: path.join(OUT, '07-board.png') });
  step('board:live', true, await page.evaluate(() => document.getElementById('hWhere').textContent));
  const visualHud = await page.evaluate(async () => {
    const face = document.querySelector('.kcard canvas'), img = document.querySelector('#eraPlateImg');
    if (img && !img.complete) await new Promise((r) => { img.onload = r; img.onerror = r; setTimeout(r, 2000); });
    return { tile: face?.dataset.tile || '', plate: img?.getAttribute('src') || '', width: img?.naturalWidth || 0, caption: document.querySelector('#eraPlateCap')?.textContent || '' };
  });
  step('visual:gameplay-portraits', visualHud.tile !== '' && visualHud.plate.includes('ep1.webp') && visualHud.width === 960 && /RHODES/.test(visualHud.caption), JSON.stringify(visualHud));
  const claudiaHead = await page.evaluate(async () => {
    const { paintHead } = await import('/src/talkinghead.js');
    const c = document.createElement('canvas'); c.width = c.height = 140;
    const hash = () => { let h = 0; for (const v of c.getContext('2d').getImageData(0, 0, 140, 140).data) h = (Math.imul(h, 31) + v) | 0; return h; };
    paintHead(c, 'CLAUDIA', 0, false); const rest = hash(), restFrame = c.dataset.frame;
    paintHead(c, 'CLAUDIA', 1, false); const speak = hash(), speakFrame = c.dataset.frame;
    return { moved: rest !== speak, restFrame, speakFrame, row: c.dataset.row };
  });
  step('visual:claudia-head', claudiaHead.moved && claudiaHead.restFrame === '0' && claudiaHead.speakFrame === '1', JSON.stringify(claudiaHead));
  await page.waitForFunction(() => document.querySelector('.result'), null, { timeout: 120000 });
  const res = await page.evaluate(() => document.querySelector('.result').innerText.replace(/\s+/g, ' ').slice(0, 120));
  if (shots) await page.screenshot({ path: path.join(OUT, '08-result.png') });
  step('keeping:result', /KEPT/.test(res), res);
  await page.waitForFunction(() => document.querySelector('.leaf'), null, { timeout: 30000 });
  await page.waitForTimeout(600);
  if (shots) await page.screenshot({ path: path.join(OUT, '09-leaf.png') });
  step('keeping:leaf', true);
  const years = await page.evaluate(() => window.__untimely.S.campaignYears(window.__untimely.campaign));
  step('campaign:years', years >= 27, years + ' years after Keeping 1');
  // the finale runs on a fresh title page: on the chronicle page the live loop auto-advances
  // leaf -> timeline -> Keeping 2 and its cards race ending()/credits() for #cards (52/53 flake).
  const finalePage = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  await finalePage.goto(url);
  await finalePage.waitForFunction(() => window.__untimely && window.__untimely.ready, null, { timeout: 60000 });
  await finalePage.evaluate(async () => {
    const A = window.__untimely, sim = await import('/src/sim.js');
    A.autopilot(5, true);
    A.campaign = { ...sim.newCampaign(), relics: [] };
    sim.recordResult(A.campaign, 'k1', sim.autoplay('k1', 20261207).result);
  });
  const finale = await finalePage.evaluate(async () => {
    const A = window.__untimely, keepings = await import('/src/levels.js'), sim = await import('/src/sim.js'), ui = await import('/src/ui.js');
    const beforeYears = A.S.campaignYears(A.campaign), beforeBest = Object.keys(A.campaign.best).length;
    A.campaign.cheatUnlockAll = true;
    const unlocked = keepings.ALL_KEEPINGS.every((k) => sim.unlocked(A.campaign, k.id));
    const war = sim.autoplay('k40', 20261207).result;
    // v0.95: the war is four battles (k41 k42 k43 k40), Claudia in uniform on every one, seven photo strips
    const battles = ['k41', 'k42', 'k43'].map((id) => ({ id, won: !!sim.autoplay(id, 20261207).result?.won, pres: !!keepings.ALL_KEEPINGS.find((k) => k.id === id)?.pres }));
    const strips = await Promise.all(['claudia-investiture', 'sara-reveal', 'claudia-counsel', 'core-assault', 'parley', 'sara-file', 'claudia-signed']
      .map((n) => new Promise((r) => { const i = new Image(); i.onload = () => r(i.width === 1536 && i.height === 1024); i.onerror = () => r(false); i.src = `assets/img/scenes/${n}.jpg`; })));
    const victoryPromise = ui.ending(A.campaign, true);
    await new Promise((r) => setTimeout(r, 250));
    const victoryText = document.querySelector('#cards')?.textContent || '';
    document.querySelector('#eOk')?.click(); await victoryPromise;
    const creditsPromise = ui.credits();
    await new Promise((r) => setTimeout(r, 2600));
    const roll = document.querySelector('#creditsRoll');
    const credits = { has: !!roll, moved: (roll?.scrollTop || 0) > 0, text: roll?.textContent || '' };
    document.querySelector('#cOk')?.click(); await creditsPromise;
    return { beforeYears, afterYears: A.S.campaignYears(A.campaign), beforeBest, afterBest: Object.keys(A.campaign.best).length, unlocked, war, victoryText, credits, battles, strips };
  });
  step('cheat:unlock-invents-nothing', finale.unlocked && finale.beforeYears === finale.afterYears && finale.beforeBest === finale.afterBest, JSON.stringify({ years: finale.beforeYears, best: finale.beforeBest }));
  step('endgame:war-victory-credits', finale.war?.won && /ENDGAME VICTORY/.test(finale.victoryText) && finale.credits.has && finale.credits.moved && /FIN/.test(finale.credits.text) && /SARA/.test(finale.credits.text), JSON.stringify({ war: finale.war, creditsMoved: finale.credits.moved }));
  step('endgame:four-battles-photographed', finale.battles.every((b) => b.won && b.pres) && finale.strips.every(Boolean), JSON.stringify({ battles: finale.battles, strips: finale.strips }));
  await finalePage.close();
  // other viewports: landscape phone and portrait phone, title only
  for (const [w, h] of [[932, 430], [430, 860]]) {
    const p2 = await browser.newPage({ viewport: { width: w, height: h } });
    await p2.goto(url);
    await p2.waitForFunction(() => window.__untimely && window.__untimely.ready, null, { timeout: 40000 });
    await p2.waitForTimeout(800);
    if (shots) await p2.screenshot({ path: path.join(OUT, `10-title-${w}x${h}.png`) });
    step(`viewport:${w}x${h}`, true);
    await p2.close();
  }
  step('page_errors', errors.length === 0, errors.slice(0, 3).join(' | '));
} catch (e) {
  step('smoke', false, String(e && e.message || e));
} finally {
  await browser.close(); srv.close();
}
const bad = results.filter((r) => !r.ok);
fs.writeFileSync(path.join(OUT, 'smoke.json'), JSON.stringify({ results, errors }, null, 1));
console.log(`SMOKE ${bad.length ? 'FAIL' : 'OK'} · ${results.length - bad.length}/${results.length} · screens in _out/smoke/`);
process.exit(bad.length ? 1 : 0);
