// Mechanical landing script for Claudia photoreal era PhotoScene strips (v0.90 / v0.91).
// Copies claudia-ancient.jpg, claudia-ledger.jpg, claudia-hem.jpg into live/assets/img/scenes/
// and inserts 3 anchor-exact, save-guarded UI.photoScene() beats into live/src/main.js.
// Run by primary (muse) from repo root:
//   node swarm/staging2/claudia-stills/apply-claudia-stills.mjs [--dry-run]
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const dryRun = process.argv.includes('--dry-run');
const ROOT = path.resolve(import.meta.dirname, '../../..');
const HERE = import.meta.dirname;
const mainPath = path.join(ROOT, 'live/src/main.js');
let main = fs.readFileSync(mainPath, 'utf8');

const anchor = "  if (id === 'k7' && !c.seen.echoRubble) {";
if (main.split(anchor).length !== 2) {
  throw new Error('Anchor not found or not unique in live/src/main.js: ' + anchor);
}

const insertion = [
  "  if (id === 'k4' && !c.seen.claudiaAncient) {",
  "    c.seen.claudiaAncient = 1; save();",
  "    await UI.photoScene('claudia-ancient', ['THE ANNOTATED COPY', 'RHODES TO CONSTANTINOPLE'], [",
  "      ['NARRATOR', 'In the margin beside the Serapeum catalogue, six folded plates trace the copyist’s reading from the Rhodian cliffs to the golden domes.'],",
  "      ['CLAUDIA', 'I read the whole ledger first. I keep.', 'margin-read'],",
  "      ['NARRATOR', 'None of the ancient rooms knew she was reading them. Every one of them survived because someone kept a copy.'],",
  "    ]);",
  "  }",
  "  if (id === 'k6' && !c.seen.claudiaLedger) {",
  "    c.seen.claudiaLedger = 1; save();",
  "    await UI.photoScene('claudia-ledger', ['THE ANNOTATED COPY', 'MAPS BY CANDLELIGHT'], [",
  "      ['NARRATOR', 'Pinned behind the Baghdad leaf are six further plates: candlelit tables, cathedral domes, and a folded blueprint by a workshop wheel.'],",
  "      ['CLAUDIA', 'I keep copies.', 'margin-copies'],",
  "      ['NARRATOR', 'The river takes the decoys. The ledger keeps the rest.'],",
  "    ]);",
  "  }",
  "  if (id === 'k39' && !c.seen.claudiaHem) {",
  "    c.seen.claudiaHem = 1; save();",
  "    await UI.photoScene('claudia-hem', ['EPISODE IX · BEYOND THE HEM', 'THE KEPT CHRONICLE'], [",
  "      ['NARRATOR', 'Beyond the Hem, the final plates open onto assembly floors, star-maps, an observatory under aurora, and a library whose shelves do not end.'],",
  "      ['CLAUDIA', 'I keep. I have one clock.', 'margin-clock'],",
  "      ['NARRATOR', 'Two hundred years early, and every leaf accounted for.'],",
  "    ]);",
  "  }",
].join('\n');

const updated = main.replace(anchor, insertion + '\n' + anchor);

// Validate syntax before writing anything
const tmpMain = path.join(HERE, '_check_main.mjs');
try {
  fs.writeFileSync(tmpMain, updated);
  execFileSync(process.execPath, ['--check', tmpMain], { stdio: 'inherit' });
} finally {
  if (fs.existsSync(tmpMain)) fs.unlinkSync(tmpMain);
}

const strips = ['claudia-ancient.jpg', 'claudia-ledger.jpg', 'claudia-hem.jpg'];
if (dryRun) {
  console.log('DRY-RUN OK: live/src/main.js anchor & syntax verified.');
  console.log('Would copy strips to live/assets/img/scenes/:', strips.join(', '));
  process.exit(0);
}

const dstDir = path.join(ROOT, 'live/assets/img/scenes');
fs.mkdirSync(dstDir, { recursive: true });
for (const f of strips) {
  fs.copyFileSync(path.join(HERE, 'strips', f), path.join(dstDir, f));
}
fs.writeFileSync(mainPath, updated);
console.log('APPLIED Claudia era strips:', strips.join(', '), '+ live/src/main.js');
