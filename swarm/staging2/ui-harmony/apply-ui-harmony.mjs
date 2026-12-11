// Mechanical landing script for v0.90 UI Harmony, Scrollbar Safety & Reformed Splash Tutorials.
// Staged by Gemini 4 Neon (seat gemini, build-69) per Douglas 02:59-03:00 local directives.
// Run by primary (muse) from repo root:
//   node swarm/staging2/ui-harmony/apply-ui-harmony.mjs [--dry-run]
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const dryRun = process.argv.includes('--dry-run');
const ROOT = path.resolve(import.meta.dirname, '../../..');
const HERE = import.meta.dirname;

const htmlPath = path.join(ROOT, 'live/index.html');
const uiPath = path.join(ROOT, 'live/src/ui.js');

let html = fs.readFileSync(htmlPath, 'utf8');
let ui = fs.readFileSync(uiPath, 'utf8');

function once(src, target, repl, label) {
  if (src.split(target).length !== 2) throw new Error(`Anchor drift (${label}): ${target.slice(0, 70)}`);
  return src.replace(target, () => repl);
}

// 1. live/index.html — elegant brass-and-walnut scrollbars + zero text-clipping/overlap guards
html = once(
  html,
  '  .talk .txt { font-size: 21px; line-height: 1.34; margin-top: 6px; color: #f4ecd8; min-height: 84px; }',
  '  .talk .txt { font-size: 21px; line-height: 1.34; margin-top: 6px; color: #f4ecd8; min-height: 84px; max-height: 112px; overflow-y: auto; padding-right: 22px; }',
  'talk.txt scroll',
);
html = once(
  html,
  '  .tl-ep { background: #0006; border: 1px solid #4a3519; border-radius: 4px; padding: 10px; }',
  '  .tl-ep { background: #0006; border: 1px solid #4a3519; border-radius: 4px; padding: 10px; overflow-y: auto; }',
  'tl-ep scroll',
);
html = once(
  html,
  '  .leaf .lt { position: absolute; left: 70px; right: 70px; top: 64px; bottom: 90px; color: #3a2410; font-size: 21px; line-height: 1.42; overflow: hidden; }',
  '  .leaf .lt { position: absolute; left: 70px; right: 70px; top: 64px; bottom: 90px; color: #3a2410; font-size: 21px; line-height: 1.42; overflow-y: auto; padding-right: 6px; }',
  'leaf.lt scroll',
);
html = once(
  html,
  '  .alm-det h2 { font-size: 24px; }',
  '  .alm-det { overflow-y: auto; padding-right: 8px; }\n  .alm-det h2 { font-size: 24px; }',
  'alm-det scroll',
);
html = once(
  html,
  '  .scroll-pane { max-height: 520px; overflow-y: auto; padding-right: 8px; }',
  '  .panel { max-height: calc(100% - 24px); overflow-y: auto; }\n  .scroll-pane { max-height: 520px; overflow-y: auto; padding-right: 8px; }\n  * { scrollbar-width: thin; scrollbar-color: #6b4a26 #140e08; }\n  ::-webkit-scrollbar { width: 7px; height: 7px; }\n  ::-webkit-scrollbar-track { background: #140e08; }\n  ::-webkit-scrollbar-thumb { background: #6b4a26; border-radius: 4px; }\n  ::-webkit-scrollbar-thumb:hover { background: #d9a441; }',
  'panel scroll + brass scrollbar',
);

// 2. live/src/ui.js — Reformed HOW TO PLAY tutorial (clear v0.90 guide, scrollable, harmonious)
const oldHelp = `export async function help() {
  const el = card(\`<div class="panel" style="width:860px"><h2>HOW TO PLAY</h2>
    <p>Each Keeping is a turn-based fight to keep a piece of knowledge alive. It exists as <b>copies</b> on shelves. Enemies move first and <b>telegraph</b> what they will strike (red squares; gold with a number means a delayed strike). Then your Keepers act. Then the strikes land.</p>
    <p><b>The evercookie rule:</b> while two or more copies survive, one copy destroyed this round regenerates from the others. Lose every copy and the Accent is lost, as it was in our world. Hold for the rounds shown; the more copies alive (up to the target), the more years you keep.</p>
    <div class="keys">
      <b>CLICK</b><span>a Keeper (or 1–4, Tab) to select; a blue square to move; a gold ring to act</span>
      <b>COPYIST</b><span>COPY a drawing onto an empty shelf (within 2, with a copy within 2 of the copyist)</span>
      <b>SAGE</b><span>PREBUT: cancel an enemy’s strike before it happens (range 3). Three flusters convert anyone.</span>
      <b>WARDEN</b><span>stand on a shelf to guard it (the strike hits the Warden); SHOVE an adjacent enemy one square (into water: gone; into a wall: off balance)</span>
      <b>COURIER</b><span>moves 5; PICK UP a copy (a carried copy counts) and DROP it on a far shelf; Jonathan RETORTS, late but stinging</span>
      <b>SPACE</b><span>end the turn · <b style="display:inline">U</b> undo · <b style="display:inline">T</b> autopilot this turn · <b style="display:inline">ESC</b> menu · <b style="display:inline">M</b> music</span>
      <b>CHEATS</b><span><b style="display:inline">SHIFT+U</b> unlock all · <b style="display:inline">SHIFT+K</b> win board · <b style="display:inline">SHIFT+D</b> next dialogue · <b style="display:inline">SHIFT+G</b> skip scene · <b style="display:inline">SHIFT+E</b> next episode</span>
      <b>CHEAT RULES</b><span>Hold SHIFT: plain U/T/M and 1–4 stay unchanged. Unlocking opens chapters but invents no years or relics. The board cheat lets the autopilot finish honestly, then records that result.</span>
    </div><div class="row" style="margin-top:12px"><button class="btn" id="hOk">OK <small>ESC</small></button></div></div>\`);`;

const newHelp = `export async function help() {
  const el = card(\`<div class="panel" style="width:920px;max-height:630px;display:flex;flex-direction:column"><h2>HOW TO PLAY · FIELD GUIDE</h2>
    <div class="scroll-pane" style="flex:1;max-height:none">
    <p><b>The Goal (9 Episodes · \${KEEPINGS.length} Keepings · 200 Years):</b> Each Keeping is a turn-based tactical puzzle to keep a piece of human knowledge alive as <b>copies</b> on shelves. Enemies move first and <b>telegraph</b> strikes (red squares; gold with a number means a delayed strike). Then your Keepers act. Then strikes land.</p>
    <p><b>The Evercookie Rule:</b> While two or more copies survive, one copy destroyed this round regenerates from the others. Lose every copy and the Accent is lost. Hold until the final round: more living copies earn more years toward restoring the dropped sigma (2226).</p>
    <h3>KEEPERS &amp; TACTICS</h3>
    <div class="keys">
      <b>SELECT &amp; ACT</b><span>Click a Keeper (or press <b>1–4</b> / <b>Tab</b>); click a blue tile to move, a gold ring to act</span>
      <b>COPYIST</b><span>COPY a drawing onto an empty shelf (within 2, with a living copy within 2 of the Copyist)</span>
      <b>SAGE</b><span>PREBUT: cancel an enemy’s telegraphed strike before it lands (range 3). Three flusters convert an enemy</span>
      <b>WARDEN</b><span>Stand on a shelf to take the hit for it; SHOVE an adjacent enemy (into water: gone; into a wall: off balance)</span>
      <b>COURIER</b><span>Moves 5; PICK UP a copy (carried copies still count!) and DROP on a safe shelf; Jonathan RETORTS late</span>
    </div>
    <h3 style="margin-top:12px">CHRONICLE, CUTSCENES &amp; ENDGAME</h3>
    <div class="keys">
      <b>WIDER CHRONICLE</b><span>28 side-errand boards pay in points, recovered leaves, and 14 hidden Flopticals (win with every Keeper standing)</span>
      <b>MARGIN NOTES</b><span>The Chronicle you read is Claudia’s annotated 1812 copy (marked with a small star). Spoken lines auto-pace or advance on click/Enter</span>
      <b>ENDGAME WAR</b><span>Finish Episode IX (including the Core-Sol war board) to reach the Victory screen, Credits roll, and Hall of Keepers</span>
    </div>
    <h3 style="margin-top:12px">CONTROLS &amp; PLAYTEST CHEAT KEYS</h3>
    <div class="keys">
      <b>BOARD KEYS</b><span><b style="display:inline">SPACE</b> end turn · <b style="display:inline">U</b> undo · <b style="display:inline">T</b> autopilot turn · <b style="display:inline">ESC</b> menu · <b style="display:inline">M</b> music</span>
      <b>CHEAT KEYS</b><span><b style="display:inline">SHIFT+U</b> unlock all · <b style="display:inline">SHIFT+K</b> win board · <b style="display:inline">SHIFT+D</b> next dialogue · <b style="display:inline">SHIFT+G</b> skip scene · <b style="display:inline">SHIFT+E</b> next episode</span>
      <b>PLAYTEST TIP</b><span>Hold SHIFT (plain U/T/M and 1–4 stay untouched). Use SHIFT+U then SHIFT+E to jump straight to Episodes VII–IX, or SHIFT+K to test the endgame war, victory screen, and credits.</span>
    </div></div><div class="row" style="margin-top:12px"><button class="btn blue" id="hOk">GOT IT <small>ESC</small></button></div></div>\`);`;

ui = once(ui, oldHelp, newHelp, 'help() tutorial reform');

// 3. live/src/ui.js — HOW THIS WAS MADE: scroll #mBody cleanly + render ALL MADE entries (no dropped pages!)
ui = once(
  ui,
  `    [MADE[2][0], \`<p>\${esc(MADE[2][1])}</p><p class="small">Fonts: Cinzel, IM Fell English, Uncial Antiqua, UnifrakturMaguntia (OFL), Special Elite, Press Start 2P. Phaser 4.2.1 (MIT).</p>\`],
    [MADE[3][0], \`<p>\${esc(MADE[3][1])}</p>\`],
    [MADE[4][0], \`<p>\${esc(MADE[4][1])}</p>\`],`,
  `    ...MADE.slice(2).map(([h, body], idx) => [h, \`<p>\${esc(body)}</p>\${idx === 0 ? '<p class="small">Fonts: Cinzel, IM Fell English, Uncial Antiqua, UnifrakturMaguntia (OFL), Special Elite, Press Start 2P. Phaser 4.2.1 (MIT).</p>' : ''}\`]),`,
  'made() dynamic MADE pages',
);
ui = once(
  ui,
  '<div style="flex:1;overflow:hidden" id="mBody"></div>',
  '<div style="flex:1;overflow-y:auto;padding-right:8px" id="mBody"></div>',
  'made() #mBody scroll',
);

// 4. live/src/ui.js — credits() dynamic Keepings count (40, never drifts)
ui = once(
  ui,
  '<section><h3>THE KEEPING</h3><p>Thirty-nine boards. Fifty Accents. Two hundred years.</p>',
  '<section><h3>THE KEEPING</h3><p>${KEEPINGS.length} Keepings. Fifty Accents. Two hundred years.</p>',
  'credits() dynamic keepings count',
);

// Syntax-check transformed ui.js
const tmpUi = path.join(HERE, '_check_ui.mjs');
try {
  fs.writeFileSync(tmpUi, ui);
  execFileSync(process.execPath, ['--check', tmpUi], { stdio: 'inherit' });
} finally {
  if (fs.existsSync(tmpUi)) fs.unlinkSync(tmpUi);
}

if (dryRun) {
  console.log('DRY-RUN OK: live/index.html + live/src/ui.js anchors & syntax verified.');
  process.exit(0);
}

fs.writeFileSync(htmlPath, html);
fs.writeFileSync(uiPath, ui);
console.log('APPLIED v0.90 UI harmony, scrollbars, and reformed HOW TO PLAY / MADE splashes.');
