#!/usr/bin/env node
// swarm/staging2/check-cameos.mjs — every cameo/amend anchor exists exactly once in live text, every speaker is
// cast, Claudia stays within 40 characters through 1842, and the decency/trademark gates pass on the new lines.
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ST = await import(pathToFileURL(path.resolve(HERE, '..', '..', 'live', 'src', 'story.js')).href);
const LV = await import(pathToFileURL(path.resolve(HERE, '..', '..', 'live', 'src', 'levels.js')).href);
const C = await import(pathToFileURL(path.join(HERE, 'claudia-cameos.js')).href);
const fails = [], rows = [];
const ok = (c, m) => { if (!c) fails.push(m); };
const cast = (w) => ST.CAST[w] || LV.EXTRA_CAST[w];
const YEAR = { k8: 1842, ep67: 1845, k36: 1924, k9: 1949, k10: 1962, k12: 2019, k38: 2226, k39: 2226 };
const all = [...C.CAMEOS, C.K10_OPTION, ...C.IX_AMEND];
const BAD = /\b(fuck\w*|shit\w*|bitch\w*|cunt|whore\w*|slut\w*|tits|cock|dick|pussy|nigg\w*|retard\w*|fag\w*|rape\w*|porn\w*|trump|biden|obama|musk|elon|hitler|nazi\w*)\b|star trek|star wars|anthropic|toshiba|suno/i;
for (const c of all) {
  const table = c.table === 'FLIGHTS' ? ST.FLIGHTS : ST.KEEP_TEXT;
  const part = table[c.board] && table[c.board][c.part];
  ok(Array.isArray(part), `${c.id}: ${c.board}.${c.part} exists`);
  if (c.anchor && part) {
    const hits = part.filter(([w, t]) => w === c.anchor[0] && t.startsWith(c.anchor[1])).length;
    ok(hits === 1, `${c.id}: anchor ${c.anchor[0]} "${c.anchor[1]}" found once (found ${hits})`);
  }
  if (part && c.lines.some(([w, t]) => part.some(([pw, pt]) => pw === w && pt === t))) rows.push(`${c.id}: already landed`);
  for (const [w, t] of c.lines) {
    ok(cast(w), `${c.id}: speaker ${w} is cast`);
    ok(!BAD.test(t), `${c.id}: gates pass on "${t.slice(0, 40)}"`);
    if (w === 'CLAUDIA' && YEAR[c.board] <= 1842) ok(t.length <= 40, `${c.id}: CLAUDIA within 40 chars in ${YEAR[c.board]} ("${t}", ${t.length})`);
  }
  rows.push(`${c.id}: ${c.board}.${c.part} ${c.op} +${c.lines.length}`);
}
console.log(rows.join('\n'));
console.log(fails.length ? `CAMEOS FAIL · ${fails.length}\n- ` + fails.join('\n- ') : `CAMEOS OK · ${all.length} inserts · anchors unique in live`);
process.exit(fails.length ? 1 : 0);
