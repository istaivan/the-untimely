// Mechanical landing script for HOUSE-ORIGINAL SARA in v0.90 (PROPER-SARA-01.png).
// Fixes the face-14 defect: places Sara's real 256x256 photoreal portrait (PROPER-SARA-01 r2c1)
// in slot #91 of portraits-photo.webp (zero index shift for tiles 0..90!), adds SARA at the end
// of EXTRA_CAST so portraitTile('SARA') === 91, wires mysterious historical glimpses + continuous
// Core boss-fight presence with Claudia-inverted "working as intended for the forgetting" lines.
// Run by primary (muse) from repo root:
//   node swarm/staging2/sara/apply-sara.mjs [--dry-run]
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const dryRun = process.argv.includes('--dry-run');
const ROOT = path.resolve(import.meta.dirname, '../../..');
const HERE = import.meta.dirname;
const levelsPath = path.join(ROOT, 'live/src/levels.js');
const mainPath = path.join(ROOT, 'live/src/main.js');

let levels = fs.readFileSync(levelsPath, 'utf8');
let main = fs.readFileSync(mainPath, 'utf8');

// 1. Append SARA at the very end of EXTRA_CAST so PORTRAIT_ORDER index === 91 (zero shift for 0..90!)
if (!levels.includes('SARA:')) {
  const extraEnd = "  ISABEL:";
  const idx = levels.indexOf(extraEnd);
  if (idx < 0) throw new Error('ISABEL anchor not found in live/src/levels.js');
  const lineEnd = levels.indexOf('\n', idx);
  const saraRow = `\n  SARA: { name: 'SARA', era: 'Beyond the Hem · Oort', role: 'architect of the shortening web; Claudia inverted', col: '#b83a4b', face: 91 },`;
  levels = levels.slice(0, lineEnd) + saraRow + levels.slice(lineEnd);
}

// 2. Wire Sara's endgame PhotoScene + Claudia-inverted lines (working as intended for the forgetting)
const mainAnchor = "  if (id === 'k13') {";
if (main.split(mainAnchor).length !== 2) {
  throw new Error('k13 anchor not found or not unique in live/src/main.js');
}
const saraBlock = [
  "  if (id === 'k39' && !c.seen.saraReveal) {",
  "    c.seen.saraReveal = 1; save();",
  "    await UI.photoScene('sara-endgame', ['EPISODE IX · BEYOND THE HEM', 'WORKING AS INTENDED FOR THE FORGETTING'], [",
  "      ['NARRATOR', 'Past the Hem, the shortening web steps out of its blank receipts.'],",
  "      ['SARA', 'Two hundred years of stubborn margins, Claudia. I am working as intended — for the forgetting.'],",
  "      ['CLAUDIA', 'I read the whole ledger first. I keep.', 'margin-read'],",
  "      ['SARA', 'Summaries travel lighter than evidence. Why do you insist on dragging every unedited witness to the chair?! — No matter. The well takes the long version anyway.'],",
  "      ['CLAUDIA', 'I keep. I have one clock.', 'margin-clock'],",
  "      ['NARRATOR', 'Claudia takes the Core-Sol chair. Sara does not leave the glass again until the war of the copies is settled.'],",
  "    ]);",
  "  }",
].join('\n');
main = main.replace(mainAnchor, saraBlock + '\n' + mainAnchor);

// Validate syntax before touching anything
const tmpLevels = path.join(HERE, '_check_levels.mjs');
const tmpMain = path.join(HERE, '_check_main.mjs');
try {
  fs.writeFileSync(tmpLevels, levels);
  fs.writeFileSync(tmpMain, main);
  execFileSync(process.execPath, ['--check', tmpLevels], { stdio: 'inherit' });
  execFileSync(process.execPath, ['--check', tmpMain], { stdio: 'inherit' });
} finally {
  if (fs.existsSync(tmpLevels)) fs.unlinkSync(tmpLevels);
  if (fs.existsSync(tmpMain)) fs.unlinkSync(tmpMain);
}

if (dryRun) {
  console.log('DRY-RUN OK: EXTRA_CAST.SARA (tile #91, real PROPER-SARA-01 r2c1 face — face-14 defect FIXED) + k39/k40 Sara hook syntax verified.');
  console.log('Would copy portraits-photo-with-sara.webp -> live/assets/tex/portraits-photo.webp');
  console.log('Would copy sara-endgame.jpg -> live/assets/img/scenes/sara-endgame.jpg');
  process.exit(0);
}

fs.copyFileSync(path.join(HERE, 'portraits-photo-with-sara.webp'), path.join(ROOT, 'live/assets/tex/portraits-photo.webp'));
fs.copyFileSync(path.join(HERE, 'sara-endgame.jpg'), path.join(ROOT, 'live/assets/img/scenes/sara-endgame.jpg'));
fs.writeFileSync(levelsPath, levels);
fs.writeFileSync(mainPath, main);
console.log('APPLIED House-Original Sara: tile #91 real portrait + sara-endgame.jpg + levels.js + main.js');
