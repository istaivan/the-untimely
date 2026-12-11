// Proof script for swarm/staging2/sara/portraits-photo-with-sara.webp (92/92 distinct tiles incl. Sara #91).
import path from 'node:path';
import { chromium } from 'playwright-core';
import { serve } from '../../../tools/serve.mjs';

const HERE = import.meta.dirname;
const server = await serve();
const url = 'http://127.0.0.1:' + server.address().port;
let browser;
try {
  browser = await chromium.launch({
    executablePath: process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true,
  });
  const page = await browser.newPage();
  await page.route('**/__sara_atlas', r => r.fulfill({
    contentType: 'text/html',
    body: '<!doctype html><canvas id="c" width="256" height="256"></canvas>',
  }));
  await page.route('**/assets/tex/portraits-photo.webp', r => r.fulfill({
    contentType: 'image/webp',
    path: path.join(HERE, 'portraits-photo-with-sara.webp'),
  }));
  await page.goto(url + '/__sara_atlas');
  const res = await page.evaluate(async () => {
    const p = await import('/src/portraits.js');
    const loaded = await p.loadPortraitAtlas('/assets/tex/portraits-photo.webp');
    return { loaded, tiles: p.atlasTiles(), order: p.PORTRAIT_ORDER.length, check: p.selfCheck() };
  });
  console.log('ATLAS+SARA SELFCHECK:', JSON.stringify(res));
  if (!res.loaded || res.check !== 'ok' || res.tiles !== 92) process.exit(1);
} finally {
  try { await browser?.close(); } finally { server.close(); }
}
