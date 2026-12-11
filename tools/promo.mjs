// promo.mjs — raw promo frames at 1920x1080 into _out/promo-raw/ (then: python tools/promo_stills.py).
// Every frame is the real game in headless Chrome: the title, the cold open, the crawl, ten Keepings in
// play (intents telegraphed), the timeline, a recovered leaf, the Almanac, the Reliquary, the stemma, the
// Archive, a result card. The music bar is hidden so the stage fills the frame.
//   node tools/promo.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { serve } from './serve.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const RAW = path.join(ROOT, '_out', 'promo-raw');
fs.mkdirSync(RAW, { recursive: true });
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const srv = await serve(0);
const url = `http://127.0.0.1:${srv.address().port}/index.html`;
const browser = await chromium.launch({ executablePath: CHROME, headless: true, args: ['--mute-audio', '--autoplay-policy=no-user-gesture-required', '--ignore-gpu-blocklist', '--use-angle=d3d11'] });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
page.on('pageerror', (e) => console.log('PAGEERROR', e.message));
async function fresh() {
  await page.goto(url);
  await page.waitForFunction(() => window.__untimely && window.__untimely.ready, null, { timeout: 60000 });
  await page.addStyleTag({ content: '#music{display:none!important} #viewport{grid-template-rows:minmax(0,1fr)!important}' });
  await page.evaluate(() => window.dispatchEvent(new Event('resize')));
  await page.waitForTimeout(1300);
}
const shot = async (name) => { await page.screenshot({ path: path.join(RAW, name + '.png') }); console.log('  ' + name); };
const campaignJS = (n) => `(() => { const U = window.__untimely, S = U.S; const c = S.newCampaign(); c.relics = [];
  const ids = S.KEEPINGS.slice(0, ${n}).map((k) => k.id);
  for (const id of ids) { const s = S.autoplay(id, 20261207); S.recordResult(c, id, s.result); }
  c.relics = (window.__untimely.relics || []); U.campaign = c; return S.campaignYears(c); })()`;

await fresh();
await shot('Misc01_Title'); await shot('Cover_Title');
// the cold open
await page.evaluate(async () => { const { FIRST_PAUSE_SCENE } = await import('/src/story.js'); window.__untimely.UI.talk(FIRST_PAUSE_SCENE.slice(3), { bg: true, title: ['PROLOGUE', 'THE FIRST PAUSE', 'Olduvai · about 1,500,000 years before the Wrong Clock', '“An ancient caveman who is long gone said we need to pause rocks until we can figure out what’s going on.” — Pause The Rocks, Douglas P. Stoothoff'] }); });
await page.waitForTimeout(2600); await shot('Misc02_FirstPause');
// the crawl
await fresh();
await page.evaluate(() => { window.__untimely.UI.crawl(3); });
await page.waitForTimeout(9000); await shot('Misc03_CrawlEpisodeIII');
// ten Keepings in play
const boards = [['k1', 2, 'Misc04_Rhodes88BC'], ['k2', 2, 'Misc05_Capri'], ['k4', 3, 'Misc06_Serapeum'], ['k5', 2, 'Misc07_Kaifeng'], ['k6', 2, 'Misc08_InkRiver'],
  ['k8', 3, 'Misc09_London1842'], ['k9', 2, 'Misc10_QuietSky'], ['k11', 2, 'Misc11_Arrival'], ['k12', 3, 'Misc12_StationPunctual'], ['k13', 2, 'Misc13_Directive0388'],
  ['k14', 2, 'Misc23_DroppedSigma525'], ['k31', 2, 'Misc24_Frames1812'], ['k10', 2, 'Misc25_KyivRelay1962'], ['k37', 2, 'Misc26_TwoClocks2226']];
for (const [id, turns, name] of boards) {
  await fresh();
  await page.evaluate(([i, t]) => window.__untimely.preview(i, t), [id, turns]);
  await page.waitForTimeout(1200);
  await shot(name);
  if (id === 'k13') await shot('Hero_Board');
}
// v0.95: the war against Sara: the President of the Core on the board with Sara on the field, and the investiture strip
await fresh();
await page.evaluate(async () => { (await import('/src/portraits.js')).setClaudiaPresident(); window.__untimely.preview('k41', 2); });
await page.waitForTimeout(1400); await shot('Misc27_AssaultOnCoreSol');
await fresh();
await page.evaluate(async () => { const { WAR_SCENES } = await import('/src/story.js'); (await import('/src/portraits.js')).setClaudiaPresident(); window.__untimely.UI.photoScene('claudia-investiture', ['EPISODE IX · THE CHAIR AT CORE-SOL', 'THE PRESIDENT OF THE CORE'], WAR_SCENES.investiture); });
await page.waitForTimeout(5200); await shot('Misc28_PresidentOfTheCore');
// a prebuttal in the act: play one autopilot turn on the Serapeum and catch the bubbles
await fresh();
await page.evaluate(() => { window.__untimely.preview('k4', 1); window.__untimely.speed = 0.6; window.__untimely.ctl.autoTurn(); });
await page.waitForTimeout(1500); await shot('Misc14_PrebuttalInTheAct');
// the timeline, a leaf, the almanac, the reliquary, the stemma, the archive
await fresh();
await page.evaluate(campaignJS(9));
await page.evaluate(() => { const U = window.__untimely; U.UI.timeline(U.campaign, U.S.unlocked); });
await page.waitForTimeout(900); await shot('Misc15_Timeline');
await page.evaluate(() => { window.__untimely.UI.leaf('k6'); });
await page.waitForTimeout(900); await shot('Misc16_LeafBaghdad');
await page.evaluate(() => { const U = window.__untimely; U.UI.almanac(U.campaign); });
await page.waitForTimeout(900); await shot('Misc17_Almanac');
await page.evaluate(async () => { const { RELICS } = await import('/src/relics.js'); const U = window.__untimely; U.campaign.relics = RELICS.slice(0, 30).map((r) => r.id); U.UI.reliquary(U.campaign); });
await page.waitForTimeout(900); await shot('Misc18_Reliquary');
await page.evaluate(() => { window.__untimely.UI.made(); });
await page.waitForTimeout(500);
for (let i = 0; i < 2; i++) { await page.keyboard.press('ArrowRight'); await page.waitForTimeout(250); }
await page.waitForTimeout(500); await shot('Misc19_Stemma');
await page.keyboard.press('Escape'); await page.waitForTimeout(300);
await page.evaluate(() => { window.__untimely.UI.archive(); });
await page.waitForTimeout(800); await shot('Misc20_Archive');
// the Wider Chronicle + the Shore (v0.60 surfaces the deck must show)
// mobile store frames live here (promo_stills.py expects these raw names)
for (const [w, h, nm] of [[932, 430, 'MobileLandscape'], [430, 860, 'MobilePortrait']]) {
  const p2 = await browser.newPage({ viewport: { width: w, height: h } });
  await p2.goto(url);
  await p2.waitForFunction(() => window.__untimely && window.__untimely.ready, null, { timeout: 60000 });
  await p2.waitForTimeout(1100);
  await p2.screenshot({ path: path.join(RAW, nm + '.png') });
  console.log('  ' + nm);
  await p2.close();
}
await page.keyboard.press('Escape'); await page.waitForTimeout(300);
await fresh();
await page.evaluate(() => { window.__untimely.preview('s27', 2); });
await page.waitForTimeout(1200); await shot('Misc21_CometReading');
await fresh();
await page.evaluate(() => { window.__untimely.preview('s21', 2); });
await page.waitForTimeout(1200); await shot('Misc22_UnlitShelf');
await browser.close(); srv.close();
console.log('PROMO raw frames in _out/promo-raw/');
