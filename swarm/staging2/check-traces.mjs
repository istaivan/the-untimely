#!/usr/bin/env node
// swarm/staging2/check-traces.mjs — proves boards-trace-layer.js against LIVE text: every leaf exists and ends on a
// whole sentence (so an append does not spoil a deliberate break), every anchor is unique, every speaker is cast,
// Claudia's 1812 leaf sentences stay within 40 characters, every era is covered, and the gates hold: decency,
// trademark, and REVEAL GATING (no name for her, her web's figure, or the far malign people on the glass).
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ST = await import(pathToFileURL(path.resolve(HERE, '..', '..', 'live', 'src', 'story.js')).href);
const LV = await import(pathToFileURL(path.resolve(HERE, '..', '..', 'live', 'src', 'levels.js')).href);
const T = await import(pathToFileURL(path.join(HERE, 'boards-trace-layer.js')).href);
const SL = await import(pathToFileURL(path.join(HERE, 'boards-claudia-slice.js')).href);
const fails = [], rows = [];
const ok = (c, m) => { if (!c) fails.push(m); };
const GATE = /\b(fuck\w*|shit\w*|bitch\w*|cunt|whore\w*|slut\w*|tits|cock|dick|pussy|nigg\w*|retard\w*|fag\w*|rape\w*|porn\w*|trump|biden|obama|musk|elon|hitler|nazi\w*)\b|star trek|star wars|anthropic|aurorix|\bsara\b|s\.a\.r\.a|spider|\bhush\b|evermind/i;
for (const a of T.LEAF_APPENDS) {
  const L = ST.LEAVES[a.board];
  ok(L, `${a.id}: live leaf ${a.board} exists`);
  if (L) ok(/[.!?”’)]\s*$/.test(L.text.trim()), `${a.id}: live leaf ${a.board} ends on a whole sentence (append safe)`);
  ok(!GATE.test(a.text), `${a.id}: gates pass ("${(a.text.match(GATE) || [])[0]}")`);
  if (a.board === 'k31') for (const sent of a.text.split(/(?<=\.)\s+/)) ok(sent.length <= 40, `${a.id}: Claudia sentence within 40 chars ("${sent}", ${sent.length})`);
  rows.push(`${a.id.padEnd(7)} ${a.era.padEnd(11)} leaf ${a.board.padEnd(4)} +${a.text.split(/\s+/).length} words → ${L ? L.text.length + a.text.length + 1 : '?'} chars`);
}
for (const t of T.TEXT_INSERTS) {
  const part = ST.KEEP_TEXT[t.board] && ST.KEEP_TEXT[t.board][t.part];
  const hits = part ? part.filter(([w, s]) => w === t.after[0] && s.startsWith(t.after[1])).length : 0;
  ok(hits === 1, `${t.id}: anchor ${t.after[0]} "${t.after[1]}" unique in live ${t.board}.${t.part} (found ${hits})`);
  for (const [w, s] of t.lines) { ok(ST.CAST[w] || LV.EXTRA_CAST[w], `${t.id}: speaker ${w} cast`); ok(!GATE.test(s), `${t.id}: gates pass`); }
  rows.push(`${t.id.padEnd(7)} ${t.era.padEnd(11)} ${t.board}.${t.part} +${t.lines.length} line`);
}
// era coverage across this file and the slice (VII and IX live in the slice)
const eras = new Set([...T.LEAF_APPENDS.map((a) => a.era), ...T.TEXT_INSERTS.map((t) => t.era.split('/')[0]),
  ...(SL.TEXT_INSERTS.some((t) => t.board === 'k36') ? ['VII'] : []), ...(SL.K39_WEB ? ['IX'] : [])]);
for (const e of ['Prologue', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX']) ok(eras.has(e), `era ${e} has a trace`);
console.log(rows.join('\n'));
console.log(fails.length ? `TRACES FAIL · ${fails.length}\n- ` + fails.join('\n- ') : `TRACES OK · ${T.LEAF_APPENDS.length} leaf appends + ${T.TEXT_INSERTS.length} insert · eras ${[...eras].join(' ')} · reveal gating clean`);
process.exit(fails.length ? 1 : 0);
