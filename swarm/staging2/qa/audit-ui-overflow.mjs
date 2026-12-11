// Headless Chrome DOM audit for text overlaps, clipped vertical/horizontal overflow,
// and missing scrollbars across title, splash cards, timeline, and board HUD (1280x720 & 1024x640).
import { chromium } from 'playwright-core';
import { serve } from '../../../tools/serve.mjs';

const server = await serve();
const url = 'http://127.0.0.1:' + server.address().port;
let browser;

async function inspectViewport(page, label) {
  return page.evaluate((lbl) => {
    const issues = [];
    const vw = window.innerWidth, vh = window.innerHeight;
    const vis = (el) => {
      const s = getComputedStyle(el);
      if (s.display === 'none' || s.visibility === 'hidden' || parseFloat(s.opacity) === 0) return false;
      const r = el.getBoundingClientRect();
      return r.width > 2 && r.height > 2;
    };

    // 1. Clipped overflow check (needs vertical or horizontal scrollbar)
    for (const el of document.querySelectorAll('div, section, article, p, pre, table, ul, ol, aside, nav, main')) {
      if (!vis(el)) continue;
      const s = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      const vClip = el.scrollHeight > el.clientHeight + 4 && !['auto', 'scroll'].includes(s.overflowY) && el.clientHeight > 20;
      const hClip = el.scrollWidth > el.clientWidth + 4 && !['auto', 'scroll'].includes(s.overflowX) && el.clientWidth > 20;
      const offscreen = r.bottom > vh + 4 || r.right > vw + 4;
      if (vClip || hClip || offscreen) {
        const id = el.id ? '#' + el.id : '';
        const cls = typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/).join('.') : '';
        issues.push({
          screen: lbl,
          kind: vClip ? 'V_CLIP_NO_SCROLL' : (hClip ? 'H_CLIP_NO_SCROLL' : 'OFFSCREEN'),
          el: el.tagName.toLowerCase() + id + cls,
          client: `${el.clientWidth}x${el.clientHeight}`,
          scroll: `${el.scrollWidth}x${el.scrollHeight}`,
          overflow: `${s.overflowX}/${s.overflowY}`,
          rect: `${Math.round(r.left)},${Math.round(r.top)}..${Math.round(r.right)},${Math.round(r.bottom)}`,
          sample: (el.textContent || '').trim().slice(0, 60),
        });
      }
    }

    // 2. Sibling overlap check inside #cards and #hud
    for (const hostSel of ['#cards', '#hud', '#bar', '.card']) {
      const host = document.querySelector(hostSel);
      if (!host || !vis(host)) continue;
      const kids = [...host.children].filter(vis);
      for (let i = 0; i < kids.length; i++) {
        for (let j = i + 1; j < kids.length; j++) {
          const a = kids[i].getBoundingClientRect();
          const b = kids[j].getBoundingClientRect();
          const ix = Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left));
          const iy = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
          if (ix > 4 && iy > 4) {
            issues.push({
              screen: lbl,
              kind: 'SIBLING_OVERLAP',
              host: hostSel,
              a: kids[i].tagName.toLowerCase() + (kids[i].className ? '.' + String(kids[i].className).trim().split(/\s+/).join('.') : ''),
              b: kids[j].tagName.toLowerCase() + (kids[j].className ? '.' + String(kids[j].className).trim().split(/\s+/).join('.') : ''),
              overlap: `${Math.round(ix)}x${Math.round(iy)}px`,
            });
          }
        }
      }
    }
    return issues;
  }, label);
}

try {
  browser = await chromium.launch({
    executablePath: process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true,
    args: ['--mute-audio', '--autoplay-policy=no-user-gesture-required'],
  });
  const allIssues = [];
  for (const [w, h] of [[1280, 720], [1024, 640]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h } });
    await page.goto(url + '/?mute=1', { waitUntil: 'networkidle' });
    await page.waitForTimeout(800);
    allIssues.push(...await inspectViewport(page, `title@${w}x${h}`));

    // Click HOW TO PLAY if present
    for (const btnText of ['HOW TO PLAY', 'HOW THIS WAS MADE']) {
      const btn = page.locator('button', { hasText: btnText }).first();
      if (await btn.count()) {
        await btn.click();
        await page.waitForTimeout(400);
        allIssues.push(...await inspectViewport(page, `${btnText}@${w}x${h}`));
        // Step through up to 6 splash pages
        for (let p = 0; p < 6; p++) {
          const next = page.locator('button', { hasText: /NEXT|MORE/i }).first();
          if (await next.count()) {
            await next.click();
            await page.waitForTimeout(250);
            allIssues.push(...await inspectViewport(page, `${btnText}#${p + 2}@${w}x${h}`));
          } else break;
        }
        const close = page.locator('button', { hasText: /CLOSE|BACK|TITLE|DONE/i }).first();
        if (await close.count()) { await close.click(); await page.waitForTimeout(300); }
      }
    }
    await page.close();
  }
  console.log('UI OVERFLOW/OVERLAP AUDIT:', allIssues.length, 'issue(s)');
  for (const x of allIssues.slice(0, 40)) console.log(JSON.stringify(x));
} finally {
  try { await browser?.close(); } finally { server.close(); }
}
