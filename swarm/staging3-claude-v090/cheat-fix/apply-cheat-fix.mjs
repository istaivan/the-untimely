#!/usr/bin/env node
// apply-cheat-fix.mjs: staged by claude (lane build-claude-v090) for Muse to land. Found by cheat-qa/probe-cheats.mjs
// on the landed 0.90 cheat keys (Douglas: "we need those cheat keys for playtesting so we can check later stages").
//
//   FIX 1 (main.js playKeeping)  Shift+E on a board ends it with { cheatEpisode: true }, but playKeeping still records
//          it, plays the lose cue and shows the LOST card ("THE ACCENT WAS LOST") with TRY AGAIN, and ENTER (the
//          default) RETRIES the same board: the jump is undone and cheatEpisodeId sits pending. Return straight to
//          the chronicle loop instead, which already jumps to APP.cheatEpisodeId.
//   FIX 2 (ui.js photoScene + flight)  when SKIP / Shift+G wins the race against advance(), advance()'s key handler is
//          left installed (UI.onKey set, no card on screen). The next card that does not install its own handler
//          loses its first ENTER/ESC to the dead handler: the v0.86 LOST-lock family. Clear it with the card.
//
//   node apply-cheat-fix.mjs --dry-run        check anchors against live/, write nothing
//   node apply-cheat-fix.mjs                  write live/src (Muse only)
//   node apply-cheat-fix.mjs --out <dir>      write patched copies into <dir>/src (proofs)
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const LIVE = path.join(ROOT, 'live');
const argv = process.argv.slice(2);
const DRY = argv.includes('--dry-run');
const OUT = argv.includes('--out') ? path.resolve(argv[argv.indexOf('--out') + 1]) : LIVE;
const EDITS = {
  'src/main.js': [
    ['    boardVisible(false);\n    S.recordResult(APP.campaign, id, r);\n',
     "    boardVisible(false);\n    if (r.cheatEpisode) { APP.music.setContext('chronicle'); return r; }   // Shift+E: no LOST card, no TRY AGAIN; the chronicle loop jumps\n    S.recordResult(APP.campaign, id, r);\n"],
  ],
  'src/ui.js': [
    ['\n  stopped = true; cancelAnimationFrame(raf); UI.cheatSkip = null;',
     '\n  stopped = true; cancelAnimationFrame(raf); UI.cheatSkip = null; UI.onKey = null;   // a SKIP that beat advance() leaves its handler behind'],
    ['} finally { stopped = true; cancelAnimationFrame(raf); UI.cheatSkip = null; clearCards(); }',
     '} finally { stopped = true; cancelAnimationFrame(raf); UI.cheatSkip = null; UI.onKey = null; clearCards(); }'],
  ],
};
let bad = 0; const out = [];
for (const [rel, edits] of Object.entries(EDITS)) {
  let t = fs.readFileSync(path.join(LIVE, rel), 'utf8');
  for (const [a, b] of edits) {
    const n = t.split(a).length - 1;
    if (n !== 1) { bad++; console.log(`ANCHOR ${n ? 'NOT UNIQUE (' + n + ')' : 'MISSING'} in ${rel}: ${a.trim().slice(0, 70)}`); continue; }
    t = t.replace(a, () => b);
  }
  out.push([rel, t]);
}
if (bad) { console.log(`CHEAT-FIX REFUSED: ${bad} anchor(s); nothing written`); process.exit(1); }
if (DRY) { console.log(`CHEAT-FIX DRY-RUN OK: ${out.length} files, 3 anchors unique`); process.exit(0); }
for (const [rel, t] of out) { const d = path.join(OUT, rel); fs.mkdirSync(path.dirname(d), { recursive: true }); fs.writeFileSync(d, t); execFileSync(process.execPath, ['--check', d]); }
console.log(`CHEAT-FIX WROTE ${out.length} files into ${path.relative(ROOT, OUT) || '.'} (node --check ok)`);
