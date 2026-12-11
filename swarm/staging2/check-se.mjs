#!/usr/bin/env node
// swarm/staging2/check-se.mjs — the three social-engineering beats and the making-of page against LIVE text: anchors
// unique, speakers cast, exactly three uses of the catchphrase with the eye-roll cue, the canon payoff line still
// follows each one, and the decency/trademark gates (the live audit's own lists) pass.
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ST = await import(pathToFileURL(path.resolve(HERE, '..', '..', 'live', 'src', 'story.js')).href);
const LV = await import(pathToFileURL(path.resolve(HERE, '..', '..', 'live', 'src', 'levels.js')).href);
const P = await import(pathToFileURL(path.join(HERE, 'claudia-social-engineering.js')).href);
const fails = [], rows = [];
const ok = (c, m) => { if (!c) fails.push(m); };
const BAD = /\b(fuck\w*|shit\w*|bitch\w*|cunt|whore\w*|slut\w*|tits|titties|cock|dick|pussy|nigg\w*|retard\w*|fag\w*|rape\w*|porn\w*|horny|goon(ing)?|trump|biden|obama|kamala|musk|elon|netanyahu|hitler|himmler|nazi\w*)\b/i;
const TM = /dungeons\s*(&|and)\s*dragons|\bD&D\b|\bTSR\b|wizards of the coast|star wars|battlestar|caprica|cylon|star trek|aurorix|\bsara\b|spider|\bhush\b/i;
const PAYOFF = { 'se-k11': ['GLUCK', 'The Directorate’s reply came 141.7 days late.'], 'se-k12': ['JONATHAN', 'Slop is what fills a hole'], 'se-k13': ['JONATHAN', 'I’m not a messiah.'] };
let uses = 0;
for (const t of P.SE_INSERTS) {
  const part = ST.KEEP_TEXT[t.board][t.part];
  const i = part.findIndex(([w, s]) => w === t.after[0] && s.startsWith(t.after[1]));
  ok(part.filter(([w, s]) => w === t.after[0] && s.startsWith(t.after[1])).length === 1, `${t.id}: anchor unique in live ${t.board}.${t.part}`);
  for (const [w, s, o] of t.lines) {
    ok(ST.CAST[w] || LV.EXTRA_CAST[w], `${t.id}: speaker ${w} cast`);
    ok(!BAD.test(s) && !TM.test(s), `${t.id}: gates pass on "${s.slice(0, 40)}"`);
    if (/That is SO social engineering, Sir\./.test(s)) { uses++; ok(w === 'CLAUDIA' && o && o.cue === 'eyeroll', `${t.id}: Claudia says it, with the eye-roll cue`); }
  }
  // the canon payoff still sits right after the anchor's run (in the brief, the next canon line; in k13, the closer)
  const [pw, ps] = PAYOFF[t.id];
  const after = t.board === 'k11' ? ST.KEEP_TEXT.k11.win : part.slice(i + 1);
  ok(after.some(([w, s]) => w === pw && s.startsWith(ps)), `${t.id}: canon payoff "${ps}" still follows`);
  rows.push(`${t.id}: ${t.board}.${t.part} +${t.lines.length} (payoff: ${pw} "${ps}")`);
}
ok(uses === 3, `exactly three uses of the catchphrase (have ${uses})`);
ok(Array.isArray(P.MADE_CLAUDIA) && P.MADE_CLAUDIA.length === 2 && !BAD.test(P.MADE_CLAUDIA[1]) && !TM.test(P.MADE_CLAUDIA[1]), 'making-of page shape and gates');
ok(/anabology/.test(P.MADE_CLAUDIA[1]) && /not affiliated/.test(P.MADE_CLAUDIA[1]) && /never copied/.test(P.MADE_CLAUDIA[1]) && /no frame of theirs/.test(P.MADE_CLAUDIA[1]), 'making-of names credit, non-affiliation, voice, and reference-only use');
console.log(rows.join('\n'));
console.log(fails.length ? `SE FAIL · ${fails.length}\n- ` + fails.join('\n- ') : `SE OK · 3 beats with eye-roll cue · making-of page ${P.MADE_CLAUDIA[1].split(/\s+/).length} words`);
process.exit(fails.length ? 1 : 0);
