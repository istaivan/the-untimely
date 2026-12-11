// check_goodies.mjs — the six PDF goodies exist in the game's Archive (live/assets/pdf/) and as versioned
// itch downloads (goodies/v<V>/), are real PDFs with the pages they should have, and are not older than the
// data they are typeset from.   node tools/check_goodies.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const V = fs.readFileSync(path.join(ROOT, 'VERSION'), 'utf8').trim();
const WANT = { 'chronicle-of-the-ever-biscuit': 14, 'module-u1-the-serapeum-must-not-burn': 7, 'accel-almanac': 10, 'field-manual-hd-0388': 4, 'odometric-courtesy': 3, 'reliquary-catalogue': 9 };
const src = ['accents.js', 'story.js', 'levels.js', 'relics.js', 'borrowed.js'].map((f) => fs.statSync(path.join(ROOT, 'live', 'src', f)).mtimeMs);
const newest = Math.max(...src, fs.statSync(path.join(ROOT, 'tools', 'make_pdfs.mjs')).mtimeMs);
let bad = 0, pages = 0;
for (const [k, min] of Object.entries(WANT)) {
  const live = path.join(ROOT, 'live', 'assets', 'pdf', `the-untimely-${k}.pdf`);
  const dl = path.join(ROOT, 'goodies', 'v' + V, 'itch-downloads', `the-untimely-${k}-v${V.replace('.', '_')}.pdf`);
  const okLive = fs.existsSync(live), okDl = fs.existsSync(dl);
  const buf = okLive ? fs.readFileSync(live) : Buffer.alloc(0);
  const n = (buf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
  const fresh = okLive && fs.statSync(live).mtimeMs >= newest - 1000;
  const ok = okLive && okDl && buf.equals(fs.readFileSync(dl)) && buf.slice(0, 5).toString() === '%PDF-' && n >= min && fresh;
  pages += n;
  console.log(`${ok ? 'ok ' : 'NOT'} ${k}: ${n} pages${okDl ? '' : ' · no itch copy'}${fresh ? '' : ' · STALE (re-run node tools/make_pdfs.mjs)'}`);
  if (!ok) bad++;
}
console.log(`GOODIES ${bad ? 'FAIL' : 'OK'} · 6 PDFs · ${pages} pages · live/assets/pdf + goodies/v${V}`);
process.exit(bad ? 1 : 0);
