// check-sara.mjs — machine check for the staged Sara pack.
// Run: node swarm/staging4-freebuff-v090/sara/check-sara.mjs
// Exits 0 only when every Sara line mirrors a Claudia line, stays in summary
// shape, carries no forbidden material, and every scene has its required Sara
// presence. This proves the writing contract, not the game landing.
import {
  SARA_CAST, SARA_TONE, SARA_VOICE_FIXTURES, SARA_GLIMPSES, SARA_K39_REVEAL,
  SARA_K40, SARA_VICTORY, SARA_CREDITS, SARA_PLATES, SARA_MIRRORS, SARA_TEMPER,
} from './sara-v090.js';

const fails = [];
const fail = (where, msg) => fails.push(`${where}: ${msg}`);
const words = (s) => String(s).trim().split(/\s+/).filter(Boolean).length;
const hasDigits = (s) => /[0-9]/.test(s);
const FORBIDDEN = /Aurorix|S\.A\.R\.A|Willow|Bavmorda|\bMab\b|Julianne|\bMoore\b|Maude|Claudia/i;
const CLAUDIA_CANON = new Set([
  'I read the whole ledger first. I keep.',
  'I read the whole ledger first.',
  'I do not originate. I keep.',
  'I keep.',
  'I do not invent. I keep.',
  'I am working as intended.',
  'No. I’m already exact. I keep copies.',
  'I’m already exact. I keep copies.',
  'I keep copies.',
  'I keep. I have one clock.',
  'I have one clock. It is fine.',
  'Never mind whose intention. Read the order. I am working as I intend.',
  'I keep. I do not invent.',
  'I am working as I intend.',
  'I will not erase you, Gluck. I keep things.',
  'Everything twice. The important things seven times.',
  'Where a strike is due. Everything twice. The important things seven times.',
  'Then I will staple every original to every summary it ever made. Let it read.',
  'You are the one who shortens.',
  'I know you now.',
  'Then I will read that one too.',
  'I keep the long one.',
]);
const CELLS = new Set([
  'r1c1','r1c2','r1c3','r1c4','r1c5','r1c6','r2c1','r2c2','r2c3','r2c4','r2c5','r2c6',
  'r3c1','r3c2','r3c3','r3c4','r3c5','r3c6','r4c1','r4c2','r4c3','r4c4','r4c5','r4c6',
  'r5c1','r5c2','r5c3','r5c4','r5c5','r5c6','r6c1','r6c2','r6c3','r6c4','r6c5','r6c6','r6c7',
]);
const KEEPING_IDS = new Set([
  'k1','k2','k3','k4','k5','k6','k7','k8','k9','k10','k11','k12','k13','k14','k15','k16',
  'k17','k18','k19','k20','k21','k22','k23','k24','k25','k26','k27','k28','k29','k30','k31',
  'k32','k33','k34','k35','k36','k37','k38','k39','k40',
]);
const MOVE = new Set(['shorten', 'withhold', 'erase', 'preempt', 'specify']);

// 1. Cast and tone.
if (!SARA_CAST.SARA) fail('cast', 'missing SARA');
else {
  if (SARA_CAST.SARA.face !== 91) fail('cast', `face ${SARA_CAST.SARA.face} is not the fixed tile 91`);
  if (!SARA_TONE[SARA_CAST.SARA.tone]) fail('cast', `tone ${SARA_CAST.SARA.tone} has no TONES row`);
}

// 2. Fixtures say exactly what the screen says.
const fixtureByText = new Map(SARA_VOICE_FIXTURES.map((f) => [f.text, f]));
for (const f of SARA_VOICE_FIXTURES) {
  if (!f.id || !f.text || !f.src) fail('fixture', 'malformed fixture');
  if (words(f.text) < 2) fail('fixture', `${f.id} is too short`);
}

// 3. Mirror table is complete and every Claudia side is canon.
const mirrorByText = new Map();
for (const m of SARA_MIRRORS) {
  if (mirrorByText.has(m.sara)) fail('mirror', `duplicate mirror for: ${m.sara}`);
  mirrorByText.set(m.sara, m);
  if (!MOVE.has(m.move)) fail('mirror', `bad move ${m.move} for: ${m.sara}`);
  if (!CLAUDIA_CANON.has(m.claudia)) fail('mirror', `Claudia side is not canon: ${m.claudia}`);
}

// 4. Scenes.
const scenes = {
  k39: SARA_K39_REVEAL.lines,
  'k40.brief': SARA_K40.brief,
  'k40.win': SARA_K40.win,
  'k40.lose': SARA_K40.lose,
};
for (const g of SARA_GLIMPSES) {
  if (!KEEPING_IDS.has(g.after)) fail(`glimpse ${g.id}`, `bad after ${g.after}`);
  if (!CELLS.has(g.cell)) fail(`glimpse ${g.id}`, `bad cell ${g.cell}`);
  if (!g.once) fail(`glimpse ${g.id}`, 'missing once key');
  if (scenes[g.id]) fail(`glimpse ${g.id}`, 'duplicate scene id');
  scenes[g.id] = g.lines;
}

const temperByScene = new Map();
for (const t of SARA_TEMPER) {
  const n = temperByScene.get(t.scene) || 0;
  temperByScene.set(t.scene, n + 1);
  if (!scenes[t.scene]) fail('temper', `unknown scene ${t.scene}`);
  else if (!scenes[t.scene][t.index]) fail('temper', `index ${t.index} missing in ${t.scene}`);
  else if (!String(scenes[t.scene][t.index][1]).endsWith('—')) fail('temper', `flash at ${t.scene}[${t.index}] does not break off`);
}
for (const [scene, n] of temperByScene) if (n > 1) fail('temper', `${scene} has ${n} flashes`);

let saraLines = 0;
let shortLines = 0;
let longest = 0;
for (const [scene, lines] of Object.entries(scenes)) {
  if (!Array.isArray(lines) || lines.length < 3) { fail(scene, 'scene is not a line array'); continue; }
  const perSceneSara = lines.filter((l) => l[0] === 'SARA').length;
  if (scene === 'k39' && perSceneSara < 5) fail(scene, `only ${perSceneSara} Sara lines at the reveal`);
  if (scene.startsWith('k40.') && perSceneSara < 1) fail(scene, 'no Sara line in this war beat');
  for (let i = 0; i < lines.length; i += 1) {
    const [speaker, text, voice] = lines[i];
    if (typeof text !== 'string' || !text.trim()) { fail(scene, `line ${i} has no text`); continue; }
    if (text.length > 220) fail(scene, `line ${i} is ${text.length} chars`);
    if (speaker === 'SARA') {
      saraLines += 1;
      const w = words(text);
      longest = Math.max(longest, w);
      if (w <= 8) shortLines += 1;
      if (w > 22) fail(scene, `Sara line ${i} is ${w} words`);
      if (hasDigits(text)) fail(scene, `Sara line ${i} contains a digit: ${text}`);
      if (FORBIDDEN.test(text)) fail(scene, `Sara line ${i} contains forbidden material: ${text}`);
      if (!mirrorByText.has(text)) fail(scene, `Sara line ${i} has no Claudia mirror: ${text}`);
      if (voice) {
        const f = fixtureByText.get(text);
        if (!f) fail(scene, `voice ${voice} has no exact fixture for: ${text}`);
        else if (f.id !== voice) fail(scene, `voice key ${voice} does not match fixture ${f.id}`);
      }
      if (scene.startsWith('sara-glimpse') && /\bSara\b/.test(text)) fail(scene, 'names Sara before the reveal');
    }
    if (speaker === 'CLAUDIA' && !CLAUDIA_CANON.has(text)) fail(scene, `Claudia line is not canon: ${text}`);
  }
}
if (saraLines < 18) fail('pack', `only ${saraLines} Sara lines`);
if (shortLines / Math.max(1, saraLines) < 0.4) fail('pack', 'fewer than 40% of Sara lines are eight words or fewer');
if (longest > 22) fail('pack', `longest Sara line is ${longest} words`);

// 5. Plates and closing copy.
for (const p of SARA_PLATES) {
  if (p.ep < 1 || p.ep > 9) fail('plate', `bad episode ${p.ep}`);
  if (!CELLS.has(p.cell)) fail('plate', `bad cell ${p.cell}`);
}
if (!SARA_PLATES.some((p) => p.ep === 9)) fail('plate', 'no Episode IX plate carrying Sara');
if (!SARA_VICTORY.sentence || words(SARA_VICTORY.sentence) < 10) fail('victory', 'missing closing copy');
if (!SARA_CREDITS.heading || !SARA_CREDITS.html) fail('credits', 'missing credit section');

// 6. Report.
if (fails.length) {
  console.error(`SARA CHECK FAILED · ${fails.length} finding(s)`);
  for (const f of fails) console.error(`- ${f}`);
  process.exit(1);
}
console.log(`SARA CHECK OK · ${saraLines} Sara lines · ${SARA_GLIMPSES.length} glimpses · k39 reveal ${SARA_K39_REVEAL.lines.length} lines · k40 brief/win/lose ${SARA_K40.brief.length}/${SARA_K40.win.length}/${SARA_K40.lose.length} · ${SARA_MIRRORS.length} mirrors · 1 temper flash · longest ${longest} words`);
