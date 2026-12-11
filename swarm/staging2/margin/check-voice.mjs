// Test the dialogue renderers on a cold audio cache with system output muted.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { serve } from '../../../tools/serve.mjs';

const composites = JSON.parse(await fs.readFile(new URL('composites.json', import.meta.url)));
const server = await serve();
const url = 'http://127.0.0.1:' + server.address().port;
let browser;
try {
  browser = await chromium.launch({
    executablePath: process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true,
    args: ['--mute-audio', '--autoplay-policy=no-user-gesture-required'],
  });
  const lines = [
    ['talk', 'CLAUDIA', 'hello', 'Hello, world.'],
    ['photoScene', 'JONATHAN', 'alright', 'Claudia! Are you alright?!'],
    ...Object.entries(composites).map(([id, row]) => ['talk', 'CLAUDIA', id, row.text]),
  ];
  for (const [method, who, id, text] of lines) {
    const page = await browser.newPage();
    try {
      await page.route('**/__voice_card', route => route.fulfill({
        contentType: 'text/html', body: '<!doctype html><div id="cards"></div>',
      }));
      // Staging overlays replace only the six new media URLs. Both baseline
      // recordings and all renderer code are served by the ordinary game server.
      if (composites[id] && !process.argv.includes('--landed')) {
        await page.route('**/assets/voice/claudia/' + id + '.opus', route => route.fulfill({
          contentType: 'audio/ogg', path: fileURLToPath(new URL('voice/' + id + '.opus', import.meta.url)),
        }));
      }
      await page.goto(url + '/__voice_card');
      await page.evaluate(async ({method, who, id, text}) => {
        const ui = await import('/src/ui.js');
        const { sfx } = await import('/src/sfx.js');
        const turns = [[who, text, id]];
        // The actual UI is responsible for warming and playing its own clip.
        const card = method === 'talk' ? ui.talk(turns) : ui.photoScene('rubble', [], turns);
        window.cardError = '';
        card.catch(error => { window.cardError = error.message; });
        window.firstClip = () => sfx.voiceEl(id, who);
      }, {method, who, id, text});
      await page.waitForFunction(expected => {
        const a = window.firstClip();
        if (window.cardError || a.error) throw new Error(window.cardError || a.error.message);
        return a.played.length && a.played.end(0) > 0.08 &&
               document.querySelector('.txt')?.textContent === expected;
      }, text, {timeout: 5000});
      const result = await page.evaluate(() => {
        const a = window.firstClip();
        return {played: a.played.end(0), path: new URL(a.currentSrc).pathname};
      });
      assert.equal(result.path, '/assets/voice/' + who.toLowerCase() + '/' + id + '.opus');
      console.log(method, result.path, 'played', result.played.toFixed(3), 'seconds on first display');
    } finally {
      await page.close();
    }
  }
  console.log('VOICE OK', lines.length, 'cold cards, output muted');
} finally {
  try { await browser?.close(); } finally { server.close(); }
}
