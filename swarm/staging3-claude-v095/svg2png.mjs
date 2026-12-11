const { chromium } = await import('file:///D:/DPS Phaser Projects/EARLY transmedia jam 12-08-2026/node_modules/playwright-core/index.mjs');
import fs from 'fs';
const [src, out] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' }); const p = await b.newPage({ viewport: { width: 560, height: 560 } });
await p.setContent(`<body style="margin:0;background:#1a2340"><img src="data:image/svg+xml;base64,${fs.readFileSync(src).toString('base64')}" style="width:560px"></body>`);
await p.screenshot({ path: out }); await b.close();
