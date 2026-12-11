// Proof script for swarm/staging2/v087/portraits-photo.webp against portraits.js selfCheck().
import path from 'node:path';
import { chromium } from 'playwright-core';
import { serve } from '../../../tools/serve.mjs';

const HERE = import.meta.dirname;
const ROOT = path.resolve(HERE, '../../..');
const server = await serve();
const url = 'http://127.0.0.1:' + server.address().port;
let browser;
try {
  browser = await chromium.launch({
    executablePath: process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true,
  });
  const page = await browser.newPage();
  await page.route('**/__atlas_check', r => r.fulfill({
    contentType: 'text/html',
    body: '<!doctype html><canvas id="c" width="256" height="256"></canvas>',
  }));
  await page.route('**/src/portraits.js', r => r.fulfill({
    contentType: 'text/javascript',
    path: path.join(ROOT, 'swarm/staging2/v082/portraits.js'),
  }));
  await page.route('**/assets/tex/portraits-photo.webp', r => r.fulfill({
    contentType: 'image/webp',
    path: path.join(HERE, 'portraits-photo.webp'),
  }));
  await page.goto(url + '/__atlas_check');
  const res = await page.evaluate(async () => {
    const p = await import('/src/portraits.js');
    const loaded = await p.loadPortraitAtlas('/assets/tex/portraits-photo.webp');
    return {
      loaded,
      tiles: p.atlasTiles(),
      order: p.PORTRAIT_ORDER.length,
      check: p.selfCheck(),
      kallisto: p.portraitTile('KALLISTO'),
      claudia: p.portraitTile('CLAUDIA'),
      jonathan: p.portraitTile('JONATHAN'),
      prompt: p.portraitTile('PROMPT'),
      isabel: p.portraitTile('ISABEL'),
    };
  });
  console.log('ATLAS SELFCHECK:', JSON.stringify(res));
  if (!res.loaded || res.check !== 'ok' || res.tiles < res.order) process.exit(1);
} finally {
  try { await browser?.close(); } finally { server.close(); }
}
