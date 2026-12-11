#!/usr/bin/env node
// swarm/staging2/check-landed.mjs — read-only: did claude's staged rows land in live exactly as staged?
// Rows checked (muse's v0.85 scope, 07:49Z): 1 PD leaves; 2 slice keepers + text; 4 social-engineering beats; 5 trace
// layer; 6 MADE_CLAUDIA; Jonathan rubble (alright, zen, building) + the k13 Mikka seed; and every recorded voice id
// referenced by live text points at a real file. Never writes anything. Prints LANDED n/m per row and the misses.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..');
const L = (f) => import(pathToFileURL(path.join(ROOT, 'live', 'src', f)).href + '?t=' + Date.now());
const S = (f) => import(pathToFileURL(path.join(HERE, f)).href);
const [ST, LV, CP] = [await L('story.js'), await L('levels.js'), await L('commonplace.js')];
const [PD, SL, SE, TR] = [await S('pd-vi.js'), await S('boards-claudia-slice.js'), await S('claudia-social-engineering.js'), await S('boards-trace-layer.js')];
const main = fs.readFileSync(path.join(ROOT, 'live', 'src', 'main.js'), 'utf8');
const rows = [], miss = [];
const row = (name, got, of, misses) => { rows.push(`${name.padEnd(28)} LANDED ${got}/${of}`); miss.push(...misses.map((m) => `${name}: ${m}`)); };
const has = (part, w, t) => part && part.filter(([pw, pt]) => pw === w && pt === t).length;

// 1 PD
{ const m = []; let n = 0; for (const [a, p] of Object.entries(PD.PD_LEAVES_VI)) { const l = CP.PD_LEAVES[a]; if (l && l.q === p.q && l.year === p.year) n++; else m.push(`${a} ${l ? 'differs' : 'absent'}`); }
  const audit = fs.readFileSync(path.join(ROOT, 'tools', 'audit.mjs'), 'utf8'); if (!/PD_LEAVES\)\.length === 14|PD_LEAVES\)\.length >= 14/.test(audit)) m.push('audit PD count not 14');
  row('1 PD leaves A33-A36', n, 4, m); }
// 2 slice keepers + text
{ const m = []; let n = 0, of = 0;
  for (const a of SL.KEEPER_ADDS) { of++; const b = LV.KEEPINGS.find((k) => k.id === a.board); if (b && b.keepers.some((k) => JSON.stringify(k) === JSON.stringify(a.keeper))) n++; else m.push(`${a.board} keeper ${a.keeper.join(',')} absent`); }
  for (const t of SL.TEXT_INSERTS) for (const [w, s] of t.lines) { of++; const c = has(ST.KEEP_TEXT[t.board] && ST.KEEP_TEXT[t.board][t.part], w, s); if (c === 1) n++; else m.push(`${t.id} "${s.slice(0, 50)}" x${c}`); }
  row('2 slice keepers + text', n, of, m); }
// 4 SE beats (the cue object is stripped on landing by muse's amendment; "Sir" or "Sirrah" both accepted)
{ const m = []; let n = 0, of = 0;
  for (const t of SE.SE_INSERTS) for (const [w, s] of t.lines) { of++; const part = ST.KEEP_TEXT[t.board][t.part];
    const alt = s.replace(/, Sir\.$/, ', Sirrah.');
    const c = part.filter(([pw, pt, third]) => pw === w && (pt === s || pt === alt) && (third === undefined || typeof third === 'string')).length;
    if (c === 1) n++; else m.push(`${t.id} "${s.slice(0, 50)}" x${c}`); }
  row('4 social-engineering beats', n, of, m); }
// 5 traces
{ const m = []; let n = 0, of = 0;
  for (const a of TR.LEAF_APPENDS) { of++; const l = ST.LEAVES[a.board]; if (l && l.text.trim().endsWith(a.text)) n++; else m.push(`${a.id} leaf ${a.board} ${l && l.text.includes(a.text) ? 'present, not at end' : 'absent'}`); }
  for (const t of TR.TEXT_INSERTS) for (const [w, s] of t.lines) { of++; if (has(ST.KEEP_TEXT[t.board][t.part], w, s) === 1) n++; else m.push(`${t.id} absent`); }
  row('5 trace layer', n, of, m); }
// 6 MADE_CLAUDIA (muse amended the voice sentence: report it for accuracy)
{ const m = []; const page = (ST.MADE || []).find((p) => p[0] === SE.MADE_CLAUDIA[0]);
  if (!page) m.push('page absent'); else {
    for (const must of ['anabology', 'not affiliated', 'reference sheet', 'no frame of theirs']) if (!page[1].includes(must)) m.push(`missing "${must}"`);
    const voice = page[1].split(/(?<=\.)\s+/).filter((x) => /voice/i.test(x)); rows.push('  voice sentence as landed: ' + voice.join(' | ')); }
  row('6 MADE_CLAUDIA', page && !m.length ? 1 : 0, 1, m); }
// Jonathan: k13 seed + rubble lines with voice ids
{ const m = []; let n = 0; const want = [
    ['k13 seed', has(ST.KEEP_TEXT.k13.brief, 'JONATHAN', 'You were Zen last week, Mikka. I kept that one. Somebody had to.') === 1],
    ['rubble alright', /'JONATHAN', 'Claudia! Are you alright\?!', 'alright'/.test(main)],
    ['rubble zen', /This is really messing with my Zen\. It really tied the sector together\.', 'zen'/.test(main)],
    ['rubble building', /'Under a building\.', 'building'/.test(main)],
    ['rubble exchange line', /sector exchange|exchange came down/.test(main)]];
  for (const [k, ok] of want) ok ? n++ : m.push(`${k} absent or different`);
  row('J Jonathan rubble + seed', n, want.length, m); }
// every voice id referenced in live text exists as a file, resolved as live sfx.js does: assets/voice/<speaker>/<id>.opus
{ const refs = new Set(); const cast = (k) => ST.CAST[k] || LV.EXTRA_CAST[k];
  const walk = (v) => { if (Array.isArray(v)) { if (v.length === 3 && cast(v[0]) && typeof v[1] === 'string' && typeof v[2] === 'string') refs.add(v[0].toLowerCase() + '/' + v[2]); v.forEach(walk); } else if (v && typeof v === 'object') Object.values(v).forEach(walk); };
  walk(ST.KEEP_TEXT); walk(ST.FLIGHTS);
  for (const m of main.matchAll(/\[\s*'([A-Z]+)',\s*'(?:[^'\]|\.)*',\s*'([a-z0-9_\/-]+)'\s*\]/g)) refs.add(m[1].toLowerCase() + '/' + m[2]);
  const m = []; let n = 0;
  for (const key of refs) { const f = path.join(ROOT, 'live', 'assets', 'voice', key + '.opus'); if (fs.existsSync(f)) n++; else m.push(`voice ${key} missing (${path.relative(ROOT, f)})`); }
  row('V voice refs → files', n, refs.size, m); }
// the playback blocker (B1/B2 mailed 07:51Z): is it fixed in live?
{ const sfx = fs.readFileSync(path.join(ROOT, 'live', 'src', 'sfx.js'), 'utf8'), ui = fs.readFileSync(path.join(ROOT, 'live', 'src', 'ui.js'), 'utf8');
  const m = [];
  if (/readyState\s*>=\s*2/.test(sfx)) m.push('B1 voiceLine still gated on readyState >= 2 (fresh Audio never plays)');
  if (/sfx\.voiceLine\(voiceId\)\)/.test(ui)) m.push('B2 a voiceLine call without the speaker (resolves to claudia/)');
  if (/sfx\.warmVoice\(lines\.map\(\(l\) => l\[2\]\)\)/.test(ui)) m.push('B2 warmVoice without the speaker');
  if (!/warmVoice\(turns/.test(ui)) m.push('B1 talk() does not warm its voices');
  row('B voice playback fix', 4 - m.length, 4, m); }
console.log(rows.join('\n'));
console.log(miss.length ? `NOT YET / MISSES · ${miss.length}\n- ` + miss.join('\n- ') : 'ALL LANDED AS STAGED');
