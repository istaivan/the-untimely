#!/usr/bin/env node
// apply-k13-ending.mjs: staged by claude for Muse to land. Found by war-qa/probe-war.mjs row war:k13-no-victory.
// UI.ending(c, finalWar) prints the "ENDGAME VICTORY" header and the war paragraph ("Sara has withdrawn beyond the
// lamps ...") UNCONDITIONALLY, and main.js calls UI.ending(c) after Keeping 13 (Episode VIII), BEFORE k37-k39 and the
// k40 war. So the campaign shows the victory card twice and tells the player Sara is beaten before she fights.
// Fix: header + war paragraph only when finalWar; k13 gets a neutral "the true date is still open" line.
// (Credits/carve after k13 are left as they are: whether they roll twice is Muse's call; see README.)
//   node apply-k13-ending.mjs --dry-run | (no flag: write live/src) | --out <dir>
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const LIVE = path.join(ROOT, 'live'); const argv = process.argv.slice(2);
const DRY = argv.includes('--dry-run'); const OUT = argv.includes('--out') ? path.resolve(argv[argv.indexOf('--out') + 1]) : LIVE;
const rel = 'src/ui.js';
let t = fs.readFileSync(path.join(LIVE, rel), 'utf8');
const H = '<div class="small" style="letter-spacing:.24em;color:var(--gold)">ENDGAME VICTORY</div>';
const i = t.indexOf('export async function ending(');
const j = t.indexOf('export async function credits(', i);
if (i < 0 || j < 0) { console.log('K13-ENDING REFUSED: ending()/credits() not found'); process.exit(1); }
let body = t.slice(i, j);
const nH = body.split(H).length - 1;
// the war paragraph: the first <p>...</p> after the E.lines map that is plain glass copy (not a template expression)
const pm = body.match(/\n    <p>(?!\$\{)[^<]*<\/p>\n/);
if (nH !== 1 || !pm) { console.log(`K13-ENDING REFUSED: header anchors=${nH}, war paragraph ${pm ? 'found' : 'missing'}; nothing written`); process.exit(1); }
body = body.replace(H, '<div class="small" style="letter-spacing:.24em;color:var(--gold)">${finalWar ? \'ENDGAME VICTORY\' : \'THE TWO HUNDRED YEARS\'}</div>');
const para = pm[0].trim();
body = body.replace(pm[0], `\n    \${finalWar ? \`${para.replace(/`/g, '\\`')}\` : '<p>The two hundred years are kept. The true date is still open: Episode IX waits past the Hem, and the war has not been fought.</p>'}\n`);
t = t.slice(0, i) + body + t.slice(j);
if (DRY) { console.log('K13-ENDING DRY-RUN OK: header + war paragraph gated on finalWar in ui.js ending()'); process.exit(0); }
const d = path.join(OUT, rel); fs.mkdirSync(path.dirname(d), { recursive: true }); fs.writeFileSync(d, t); execFileSync(process.execPath, ['--check', d]);
console.log(`K13-ENDING WROTE ${path.relative(ROOT, d)} (node --check ok)`);
