// audit.mjs â€” the content holds together, and stays decent.
//   node tools/audit.mjs
// Checks: 50 Accents worth exactly 200 years, each secured by a real Keeping; every Keeping has its
// briefing, envoi, loss line and leaf; every speaker exists; the Reliquary covers at least two-thirds of
// the prior games and every relic's art is on disk; the soundtrack is 75 tracks with five links and none of
// The Belated's own; every MIDI has a licence and a file; the six PDF goodies exist; the font licences
// ship; and the DECENCY GATE: no profanity, slur or partisan name anywhere a player can read it, no
// trademarked game name in shipped text, no X/Twitter handle on the glass. Exit 1 on any failure.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LIVE = path.join(ROOT, 'live');
const imp = (p) => import(pathToFileURL(path.join(LIVE, 'src', p)).href);
const A = await imp('accents.js');
const ST = await imp('story.js');
const LV = await imp('levels.js');
const R = await imp('relics.js');
const B = await imp('borrowed.js');
const OW = await imp('overworld.js');
const CP = await imp('commonplace.js');
const { MUSIC_DB } = await imp('musicdb.js');
const { MIDI_DB } = await imp('mididb.js');
const fails = [];
const ok = (cond, msg) => { if (!cond) fails.push(msg); };

// the history
ok(A.ACCENTS.length === 50, `50 Accents (have ${A.ACCENTS.length})`);
ok(A.ACCENT_YEARS_TOTAL === 200, `Accents worth 200 years (have ${A.ACCENT_YEARS_TOTAL})`);
ok(new Set(A.ACCENTS.map((a) => a.id)).size === 50, 'Accent ids unique');
for (const a of A.ACCENTS) ok(LV.KEEPINGS.some((k) => k.id === a.keep), `${a.id} secured by a real Keeping`);
for (const a of A.ACCENTS) for (const f of ['ours', 'theirs', 'sci', 'src', 'when', 'place', 'title']) ok(a[f] && String(a[f]).length > 2, `${a.id}.${f}`);
// the Wider Chronicle (side-Keepings): additive, 0 years, anchored to real Accents
ok(LV.SIDE_KEEPINGS.length === 131, `131 side-Keepings (have ${LV.SIDE_KEEPINGS.length})`);
ok(LV.CHRONICLE_EPISODES.length === 21, `21 Chronicle Episodes (have ${LV.CHRONICLE_EPISODES.length})`);
ok(LV.EGG_BOARDS.length === 42, `42 floptical boards (have ${LV.EGG_BOARDS.length})`);
for (const k of LV.SIDE_KEEPINGS) {
  const T = ST.KEEP_TEXT[k.id];
  ok(T && T.brief && T.brief.length >= 3 && T.win && T.win.length && T.lose && T.lose.length, `${k.id} has briefing, envoi and loss line`);
  ok(ST.LEAVES[k.id] && ST.LEAVES[k.id].text.length > 120, `${k.id} has a leaf`);
  ok(k.map.length === 8 && k.map.every((r) => r.length === 8), `${k.id} map is 8x8`);
  ok(k.map.join('').includes('C'), `${k.id} starts with a copy`);
  ok(A.ACCENTS.some((a) => a.id === k.accent), `${k.id} anchored to a real Accent ${k.accent}`);
  ok(k.side && k.unlit, `${k.id} is a side board with the Unlit`);
  for (const [, who, x, y] of k.keepers) ok(ST.CAST[who] || LV.EXTRA_CAST[who], `${k.id} keeper ${who} is cast`), ok('.sC'.includes(k.map[y][x]), `${k.id} keeper ${who} stands on floor`);
}
for (const id of LV.EGG_BOARDS) ok(LV.ALL_KEEPINGS.some((k) => k.id === id), `floptical board ${id} exists`);
// the Other Shore (overworld): one 64x64 AI planet, four planetoid charts, all proven reachable
const shoreRep = OW.shoreReport();
ok(shoreRep.charts.shore.w === 64 && shoreRep.charts.shore.h === 64, 'the Shore is 64x64');
ok(shoreRep.towns === 8 && shoreRep.seals === 4 && shoreRep.planetoids === 4 && shoreRep.gates === 12, `shore furniture (${shoreRep.towns} towns, ${shoreRep.seals} seals, ${shoreRep.gates} gates)`);
ok(!shoreRep.missing.length && shoreRep.citadelSteps > 0, `every shore place reachable on foot (citadel ${shoreRep.citadelSteps})`);
for (const sd of OW.SEALS) ok(LV.SIDE_KEEPINGS.some((k) => k.id === sd.board), `seal ${sd.id} kept by ${sd.board}`);
for (const [tid] of Object.entries(ST.SHORE_TALK)) ok(Array.isArray(ST.SHORE_TALK[tid]) && ST.SHORE_TALK[tid].length >= 1, `shore talk ${tid}`);
// verbatim PD commonplace leaves: real editions only, 40-70 words, licence on the leaf
ok(Object.keys(CP.PD_LEAVES).length === 14, `14 PD leaves (have ${Object.keys(CP.PD_LEAVES).length})`);
for (const [aid, pd] of Object.entries(CP.PD_LEAVES)) {
  const wc = pd.q.split(/\s+/).length;
  ok(A.ACCENTS.some((a) => a.id === aid), `PD leaf ${aid} anchored to a real Accent`);
  ok(wc >= 40 && wc <= 70, `PD leaf ${aid} is 40-70 words (have ${wc})`);
  ok(pd.year <= 1928 && /public domain/i.test(pd.licence) && pd.translator && pd.locus && pd.src, `PD leaf ${aid} carries translator, year, locus, licence`);
}
// the Keepings and their words
for (const k of LV.KEEPINGS) {
  const T = ST.KEEP_TEXT[k.id];
  ok(T && T.brief && T.brief.length >= 3 && T.win && T.win.length && T.lose && T.lose.length, `${k.id} has briefing, envoi and loss line`);
  ok(ST.LEAVES[k.id] && ST.LEAVES[k.id].text.length > 120, `${k.id} has a leaf`);
  ok(k.map.length === 8 && k.map.every((r) => r.length === 8), `${k.id} map is 8x8`);
  ok(k.map.join('').includes('C'), `${k.id} starts with a copy`);
  for (const [, who, x, y] of k.keepers) ok(LV.KEEPINGS && (ST.CAST[who] || LV.EXTRA_CAST[who]), `${k.id} keeper ${who} is cast`), ok('.sC'.includes(k.map[y][x]), `${k.id} keeper ${who} stands on floor`);
}
ok(LV.KEEPINGS.at(-1)?.id === 'k40' && LV.KEEPINGS.at(-1)?.war === true && LV.KEEPINGS.at(-1)?.ep === 9, 'the endgame war (k40) is not the last Keeping of Episode IX');
ok(ST.CAST.SARA && /Claudia inverted/.test(ST.CAST.SARA.who), 'house-original Sara is missing from the cast');
const speakers = new Set();
for (const T of Object.values(ST.KEEP_TEXT)) for (const part of [T.brief, T.win, T.lose]) for (const [w] of part) speakers.add(w);
for (const s of [ST.FIRST_PAUSE_SCENE, ST.PHANTOM_SIGMA_SCENE, ST.EPISODE_END[2]]) for (const [w] of s) speakers.add(w);
for (const w of speakers) ok(ST.CAST[w] || LV.EXTRA_CAST[w], `speaker ${w} is cast`);
// the Reliquary
ok(R.RELICS.length * 3 >= R.PRIOR_GAMES * 2, `Reliquary covers two-thirds of the prior games (${R.RELICS.length}/${R.PRIOR_GAMES})`);
for (const r of R.RELICS) ok(fs.existsSync(path.join(LIVE, r.img)), `relic art ${r.img}`);
ok(B.APPARATUS.length >= 15 && B.SIGLA.some((s) => s.s === 'U'), 'the stemma and apparatus');
// the music
ok(MUSIC_DB.length === 75, `75 tracks (have ${MUSIC_DB.length})`);
for (const t of MUSIC_DB) {
  ok(['spotify', 'soundcloud', 'tidal', 'amazon', 'apple'].every((s) => /^https?:\/\//.test((t.urls || {})[s] || '')), `${t.id} has five links`);
  ok(fs.existsSync(path.join(LIVE, t.file)), `${t.id} opus on disk`);
}
try {
  const bel = fs.readFileSync(path.join(ROOT, '..', 'LATE All AI Tools Allowed Jam #4 12-7-2026', 'live', 'src', 'musicdb.js'), 'utf8');
  const belSerials = new Set([...bel.matchAll(/"serial": (\d+),\s*"suffix": "([A-C]?)"/g)].map((m) => m[1] + m[2]));
  const overlap = MUSIC_DB.filter((t) => belSerials.has(String(t.serial) + (t.suffix || '')));
  ok(!overlap.length, `no track shared with The Belated (${overlap.map((t) => t.serial).join(',')})`);
} catch (_) { /* The Belated not on this machine: skip */ }
ok(MIDI_DB.length >= 100 && [1, 2, 3].every((e) => MIDI_DB.some((m) => m.ep === e)), `MIDI cabinet across three eras (${MIDI_DB.length})`);
for (const m of MIDI_DB) { ok(m.licence && m.licence.length > 5, `${m.id} licence`); ok(fs.existsSync(path.join(LIVE, m.file)), `${m.id} file`); }
ok(fs.existsSync(path.join(LIVE, 'assets', 'midi', 'LICENSES.md')), 'MIDI LICENSES.md');
ok(fs.existsSync(path.join(LIVE, 'assets', 'fonts', 'LICENSES.md')), 'font LICENSES.md');
// the goodies
const pdfs = fs.existsSync(path.join(LIVE, 'assets', 'pdf')) ? fs.readdirSync(path.join(LIVE, 'assets', 'pdf')).filter((f) => f.endsWith('.pdf')) : [];
ok(pdfs.length === 6, `six PDF goodies (have ${pdfs.length})`);

// every recorded line on the glass has its clip (v0.95: Claudia's blends, Sara's doctrine, chains joined by '+')
{
  const VOICE_WHO = /^(CLAUDIA|SARA|JONATHAN|HESH|GLUCK|PROMPT|DRIFTER|CHOIR|BROKER|KEYMASTER|CHAMPION|NIHILIST|OBJECTOR|CRABMONK|ICEMONK|POLICECMD|ABIDER|VANCE|LAMPLIGHT|POSIDONIUS|KALLISTO|HYPATIA|CAI|ZAYNAB|TAQI|GALILEO|LEIBNIZ|MARIEANNE|ABIGAIL|ADA|HONORIA|INES|MIKKA)$/;
  const rows = []; const walkRows = (v) => { if (Array.isArray(v)) { if (v.length >= 3 && typeof v[0] === 'string' && typeof v[2] === 'string' && VOICE_WHO.test(v[0])) rows.push(v); else v.forEach(walkRows); } else if (v && typeof v === 'object') Object.values(v).forEach(walkRows); };
  walkRows(ST);
  const mainSrc = fs.readFileSync(path.join(LIVE, 'src', 'main.js'), 'utf8');
  for (const m of mainSrc.matchAll(/\[\s*'(CLAUDIA|SARA|JONATHAN)',\s*'(?:[^'\\]|\\.)*',\s*'([a-z0-9_+-]+)'\s*\]/g)) rows.push([m[1], '', m[2]]);
  let missing = 0;
  for (const [who, , id] of rows) for (const part of id.split('+')) if (!fs.existsSync(path.join(LIVE, 'assets', 'voice', who.toLowerCase(), part + '.opus'))) { missing++; ok(false, `voice clip ${who.toLowerCase()}/${part}.opus is missing`); }
  ok(rows.length > 200 && !missing, `${rows.length} recorded lines, every clip present`);
}

// the decency gate, over everything a player can read
const glass = [];
const walk = (v) => { if (typeof v === 'string') glass.push(v); else if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v === 'object') Object.values(v).forEach(walk); };
walk(A.ACCENTS); walk(ST); walk(LV.KEEPINGS); walk(LV.SIDE_KEEPINGS); walk(LV.EXTRA_CAST); walk(R.RELICS.map((r) => [r.name, r.lore, r.item])); walk(B);
for (const f of ['index.html', 'src/ui.js']) glass.push(fs.readFileSync(path.join(LIVE, f), 'utf8'));
const text = glass.join('\n');
const BAD = /\b(fuck\w*|shit\w*|bitch\w*|cunt|whore\w*|slut\w*|tits|titties|cock|dick|pussy|nigg\w*|retard\w*|fag\w*|rape\w*|porn\w*|horny|goon(ing)?|trump|biden|obama|kamala|musk|elon|netanyahu|hitler|himmler|nazi\w*)\b/i;
const m = text.match(BAD);
ok(!m, `decency gate: "${m && m[0]}" on the glass`);
const TM = /dungeons\s*(&|and)\s*dragons|\bD&D\b|\bTSR\b|wizards of the coast|star wars|battlestar|caprica|cylon/i;
const tm = text.match(TM);
ok(!tm, `no trademarked game or show name in shipped text ("${tm && tm[0]}")`);
const at = text.match(/(^|\s)@(?!font-face|media|keyframes|page|import|supports)[A-Za-z0-9_]{3,}/);
ok(!at, `no X/Twitter handle on the glass (${at && at[0]})`);

const words = text.split(/\s+/).length;
if (fails.length) { for (const f of fails.slice(0, 40)) console.log('NOT ' + f); }
console.log(`AUDIT ${fails.length ? 'FAIL' : 'OK'} Â· 50 Accents / 200 years Â· ${LV.KEEPINGS.length} Keepings + ${LV.SIDE_KEEPINGS.length} chronicle errands (${LV.CHRONICLE_EPISODES.length} episodes) Â· ${speakers.size} speakers Â· ${R.RELICS.length}/${R.PRIOR_GAMES} relics Â· 75 tracks Â· ${MIDI_DB.length} MIDIs Â· ${pdfs.length} PDFs Â· ${words.toLocaleString()} words on the glass Â· decency 0${fails.length ? ' Â· ' + fails.length + ' failing' : ''}`);
process.exit(fails.length ? 1 : 0);

