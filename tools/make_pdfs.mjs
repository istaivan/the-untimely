// make_pdfs.mjs — THE UNTIMELY's goodies: six PDFs from inside the world, built from the game's own data
// (accents.js, story.js, levels.js, relics.js, borrowed.js) and the borrowed things (the Reliquary's art),
// typeset in HTML and printed by headless Chrome. Douglas, 2026-12-08: "PDF's that look like D&D modules or
// Lore guides that are like the book of mazarbul pages", "be diverse", "downloadable files in the itch.io
// presentation", "build my additional media items like the PDFs from this borrowed things too".
//
//   node tools/make_pdfs.mjs        -> live/assets/pdf/*.pdf (in the game's Archive) and goodies/v<V>/*.pdf (itch)
//
// Nothing here claims to be a real publisher's product: the module is "in the style of 1980s tabletop
// modules", compatible with old-school fantasy rules in general, and uses no trademark.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LIVE = path.join(ROOT, 'live');
const imp = (p) => import(pathToFileURL(path.join(LIVE, 'src', p)).href);
const { ACCENTS, START_YEAR, SIGMA_YEAR } = await imp('accents.js');
const ST = await imp('story.js');
const { KEEPINGS, EXTRA_CAST } = await imp('levels.js');
const { RELICS, PRIOR_GAMES } = await imp('relics.js');
const B = await imp('borrowed.js');
const { K, greekNumeral } = await imp('kernels.js');
const V = fs.readFileSync(path.join(ROOT, 'VERSION'), 'utf8').trim();
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const cast = (k) => ST.CAST[k] || EXTRA_CAST[k] || { name: k, face: 0 };

// ── a tiny server: live/ at /, the typeset pages at /_pdf/ ───────────────────────────────────
const PAGES = {};
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.png': 'image/png', '.ttf': 'font/ttf', '.woff2': 'font/woff2', '.stl': 'model/stl', '.json': 'application/json', '.jpg': 'image/jpeg' };
const srv = http.createServer((req, res) => {
  const u = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (u.startsWith('/_pdf/')) { const k = u.slice(6); if (PAGES[k]) { res.writeHead(200, { 'Content-Type': TYPES['.html'] }); res.end(PAGES[k]); return; } }
  const f = path.resolve(LIVE, u.replace(/^\/+/, ''));
  if (!f.startsWith(LIVE)) { res.writeHead(403); res.end(); return; }
  fs.readFile(f, (e, b) => { if (e) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); res.end(b); });
});
await new Promise((r) => srv.listen(0, '127.0.0.1', r));
const BASE = `http://127.0.0.1:${srv.address().port}`;

// ── shared type and paper ────────────────────────────────────────────────────────────────────
const FONTS = `
@font-face { font-family: Cinzel; src: url(/assets/fonts/Cinzel.ttf); font-weight: 400 900; }
@font-face { font-family: Fell; src: url(/assets/fonts/IMFellEnglish.ttf); }
@font-face { font-family: Fell; font-style: italic; src: url(/assets/fonts/IMFellEnglish-Italic.ttf); }
@font-face { font-family: Uncial; src: url(/assets/fonts/UncialAntiqua.ttf); }
@font-face { font-family: Fraktur; src: url(/assets/fonts/UnifrakturMaguntia.ttf); }
@font-face { font-family: Elite; src: url(/assets/fonts/SpecialElite-1.woff2); }
@font-face { font-family: PS2P; src: url(/assets/fonts/PressStart2P-latin.woff2); }
@font-face { font-family: PS2P; src: url(/assets/fonts/PressStart2P-greek.woff2); unicode-range: U+0370-03FF; }
@page { size: 8.5in 11in; margin: 0; }
* { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
html, body { margin: 0; padding: 0; }
.page { width: 8.5in; height: 11in; position: relative; overflow: hidden; page-break-after: always; break-after: page; }
.page:last-child { page-break-after: auto; break-after: auto; }
canvas.paper { position: absolute; inset: 0; width: 8.5in; height: 11in; z-index: 0; }
.in { position: relative; z-index: 1; }
`;
// Parchment, burned with THE CHRONICLER's noise (the same ch_burn the game's leaves use; inlined twin).
const PAPER_JS = `
function chMix(x){x>>>=0;x=Math.imul(x^(x>>>16),0x45D9F3B)>>>0;x=Math.imul(x^(x>>>16),0x45D9F3B)>>>0;return (x^(x>>>16))>>>0;}
function chBurn(seed,x,y){return chMix((seed>>>0)^(Math.imul(x,73856093)>>>0)^(Math.imul(y,19349663)>>>0))&255;}
function paper(cv, seed, burn, tone){
  const W=cv.width=1275, H=cv.height=1650, g=cv.getContext('2d');
  const t = tone||['#efe0b6','#dcc48e','#a8814a'];
  const grd=g.createRadialGradient(W/2,H/2,200,W/2,H/2,W*0.8); grd.addColorStop(0,t[0]); grd.addColorStop(0.7,t[1]); grd.addColorStop(1,t[2]);
  g.fillStyle=grd; g.fillRect(0,0,W,H);
  for(let i=0;i<4500;i++){const h=chMix(seed*7919+i); g.fillStyle='rgba(90,60,20,'+((h%9)/140)+')'; g.fillRect(h%W,(h>>>11)%H,2+(h%4),1+(h%2));}
  for(let k=0;k<3;k++){const h=chMix(seed+900+k); g.fillStyle='rgba(120,50,30,0.07)'; g.beginPath(); g.arc(200+h%(W-400),300+(h>>>9)%(H-600),60+h%110,0,7); g.fill();}
  if(!burn) return;
  // the fire: soft scorch toward the edges, charred rims, then the holes (THE CHRONICLER's noise decides where)
  const C=24, cols=Math.ceil(W/C), rows=Math.ceil(H/C), half=Math.min(cols,rows)/2;
  const cells=[];
  for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
    const edge=Math.min(x,y,cols-1-x,rows-1-y)/half;
    const n=(chBurn(seed,x>>1,y>>1)*0.65+chBurn(seed+17,x,y)*0.35)/255;
    cells.push([x,y,n*burn*1.25-edge*2.4]);
  }
  const sc=document.createElement('canvas'); sc.width=W; sc.height=H; const s2=sc.getContext('2d');
  for(const [x,y,v] of cells){ if(v>0.02){ s2.fillStyle='rgba(70,36,10,'+Math.min(0.8,v*2.6)+')'; s2.beginPath(); s2.arc(x*C+12,y*C+12,C*1.3,0,7); s2.fill(); } }
  g.save(); g.filter='blur(14px)'; g.drawImage(sc,0,0); g.restore();
  const rim=document.createElement('canvas'); rim.width=W; rim.height=H; const r2=rim.getContext('2d');
  for(const [x,y,v] of cells){ if(v>0.2){ r2.fillStyle='rgba(18,8,2,0.95)'; r2.beginPath(); r2.arc(x*C+12,y*C+12,C*1.15,0,7); r2.fill(); } }
  g.save(); g.filter='blur(4px)'; g.drawImage(rim,0,0); g.restore();
  g.save(); g.filter='blur(2px)'; g.globalCompositeOperation='destination-out';
  for(const [x,y,v] of cells){ if(v>0.27){ g.beginPath(); g.arc(x*C+12,y*C+12,C*0.95,0,7); g.fill(); } }
  g.restore();
}
document.querySelectorAll('canvas.paper').forEach((c)=>paper(c, +c.dataset.seed||1, +c.dataset.burn||0, c.dataset.tone?c.dataset.tone.split(','):null));
`;
function doc(title, css, body) {
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${esc(title)}</title><style>${FONTS}${css}</style></head><body>${body}<script>${PAPER_JS}</script><script>document.fonts.ready.then(()=>{document.body.dataset.ready='1'})</script></body></html>`;
}
const faceImg = (k, size = 64) => { const f = cast(k).face; return `<div style="width:${size}px;height:${size}px;background:url(/assets/tex/portraits.png) ${-(f % 8) * size}px ${-Math.floor(f / 8) * size}px / ${8 * size}px ${5 * size}px;image-rendering:pixelated;border:2px solid #3a2410;display:inline-block"></div>`; };

// ═════════════════════════ 1. THE CHRONICLE OF THE EVER-BISCUIT ═════════════════════════
function chronicle() {
  const HANDFONT = { greek: 'Uncial', latin: 'Uncial', han: 'Fell', arabic: 'Fell', ottoman: 'Fell', copperplate: 'Fell', typewriter: 'Elite', courier: 'Elite', scratch: 'Elite' };
  const NOTE = {
    k1: 'The ͵ΒΣΚϚ in line 4 is the reading of all Rhodian copies. Hold this against the Roman monk’s tables (see the leaf after Alexandria).',
    k2: 'The recipe is not on this leaf. It never was. — ed.', k3: 'The cellar on the Aventine is the first mention of the House Phoebus vault. — ed.',
    k4: 'Two out of three is a vote: the scriptorium rule. Note the Antiochene copy “drops a line”. It will not be the last copy to drop something.',
    k5: 'Han Gonglian is historical: Su Song’s engineer. The tower is historical. That it was rebuilt is not, in our world.', k6: 'Al-Tusi is historical, and is credited with saving many of the House of Wisdom’s books for Maragheh.',
    k7: 'Taqi al-Din’s steam jack (1551) is historical. The barrels are not, quite.', k8: 'Lot 14. One guinea. Filed under biscuits. — ed.',
    k9: 'E-V-E-R. The microfilm in the bread bags is the only part of this leaf the Accord’s auditors ever found.', k10: 'Compare Orlov’s remark on the internet with the Phoebus Index (see the Field Manual).',
    k11: 'This is the first appearance of the odometer sum in the Evercookie papers. The courier did not, in fact, do it “sometime”.',
    k12: 'Lt. Vane’s private note was entered into the Chronicle by her, in 2026, with the remark: “so somebody remembers.”',
    k13: 'The envelope. Every Odometrist copy omits the last line in brackets. — ed.',
  };
  const pages = KEEPINGS.map((k, i) => {
    const L = ST.LEAVES[k.id];
    return `<div class="page"><canvas class="paper" data-seed="${i * 37 + 11}" data-burn="${L.burn + 0.15}"></canvas><div class="in leaf">
      <div class="hdr">${esc(k.place)} · ${esc(k.when)}</div>
      <div class="txt" style="font-family:${HANDFONT[L.hand]};${L.hand === 'scratch' ? 'transform:rotate(-1.2deg);' : ''}">${esc(L.text)}</div>
      <div class="by">— ${esc(L.by)}</div>
      <div class="note"><b>Editor’s note.</b> ${esc(NOTE[k.id])}</div>
      <div class="folio">f. ${i + 1}${i % 2 ? 'v' : 'r'}</div></div></div>`;
  }).join('');
  const css = `body{background:#1a120a}
    .leaf{padding:1.3in 1.15in 1in;height:11in;color:#3a2410}
    .hdr{font-family:Cinzel;letter-spacing:.2em;font-size:14px;color:#6b4a26;text-transform:uppercase;margin-bottom:.35in}
    .txt{font-size:24px;line-height:1.55;text-align:justify;min-height:5in}
    .txt::first-letter{font-family:Fraktur;font-size:64px;float:left;line-height:.9;margin:6px 8px 0 0;color:#8a1c12}
    .by{text-align:right;font-family:Fell;font-style:italic;font-size:18px;margin-top:.3in;color:#5a3a18}
    .note{position:absolute;left:1.15in;right:1.6in;bottom:1.25in;font-family:Fell;font-style:italic;font-size:14px;color:#8a1c12;border-top:1px solid #8a1c1266;padding-top:8px}
    .folio{position:absolute;right:1in;bottom:.8in;font-family:Fell;font-size:13px;color:#6b4a26}
    .cover{display:flex;flex-direction:column;align-items:center;justify-content:center;height:11in;text-align:center;color:#3a2410}
    .cover h1{font-family:Fraktur;font-size:64px;margin:0;color:#5a1a10;font-weight:normal}
    .cover h2{font-family:Cinzel;letter-spacing:.3em;font-size:16px;margin:.2in 0;color:#6b4a26}
    .cover p{font-family:Fell;font-size:18px;max-width:5.5in;line-height:1.5}`;
  const cover = `<div class="page"><canvas class="paper" data-seed="3" data-burn="0.42"></canvas><div class="in cover">
    <h2>Being the recovered leaves of</h2><h1>The Chronicle<br>of the Ever-Biscuit</h1><h2>kept by the house of Evercookie · 88 BC to AD 2026</h2>
    <p>Thirteen leaves, one for each night the copies were nearly lost. They were kept in flour, in barrels, in bread bags and in a courier’s log. The fire reached all of them. Where it took a word, the word is gone; where an editor could guess it, the guess is in red.</p>
    <p style="font-style:italic;margin-top:.4in">“Being too early is the same as being wrong. Unless you write it down.”</p>
    <p style="font-family:Cinzel;font-size:12px;letter-spacing:.2em;margin-top:.6in">A GOODY FROM THE UNTIMELY · THE PREQUEL TO THE BELATED · © 2026 DOUGLAS P. STOOTHOFF</p></div></div>`;
  return doc('The Chronicle of the Ever-Biscuit', css, cover + pages);
}

// ═════════════════════════ 2. MODULE U1 · THE SERAPEUM MUST NOT BURN ═════════════════════════
function moduleU1() {
  const k4 = KEEPINGS.find((k) => k.id === 'k4');
  // the map, drawn from the Keeping's own board (8x8) as a classic blue dungeon map
  const sq = 46, ox = 40, oy = 40;
  let mapSvg = '';
  k4.map.forEach((row, y) => row.split('').forEach((c, x) => {
    const X = ox + x * sq, Y = oy + y * sq;
    if (c === '#') mapSvg += `<rect x="${X}" y="${Y}" width="${sq}" height="${sq}" fill="#2a5aa8"/>`;
    else if (c === '~') mapSvg += `<rect x="${X}" y="${Y}" width="${sq}" height="${sq}" fill="#9cc0ea"/><path d="M${X + 6} ${Y + 18} q10 -8 17 0 t17 0 M${X + 6} ${Y + 32} q10 -8 17 0 t17 0" stroke="#2a5aa8" fill="none"/>`;
    else mapSvg += `<rect x="${X}" y="${Y}" width="${sq}" height="${sq}" fill="#fff" stroke="#9cc0ea"/>`;
    if (c === 's' || c === 'C') mapSvg += `<rect x="${X + 8}" y="${Y + 8}" width="${sq - 16}" height="${sq - 16}" fill="none" stroke="#2a5aa8" stroke-width="2"/>${c === 'C' ? `<circle cx="${X + sq / 2}" cy="${Y + sq / 2}" r="6" fill="#2a5aa8"/>` : ''}`;
  }));
  const keys = [[4, 2, 1], [1, 2, 2], [6, 2, 3], [1, 4, 4], [7, 4, 5], [2, 5, 6], [4, 5, 7], [3, 7, 8], [0, 7, 9], [3, 1, 10]];
  for (const [x, y, n] of keys) mapSvg += `<text x="${ox + x * sq + sq - 12}" y="${oy + y * sq + 14}" font-family="Cinzel" font-weight="700" font-size="13" fill="#c0201a">${n}</text>`;
  mapSvg = `<svg width="${ox * 2 + 8 * sq}" height="${oy * 2 + 8 * sq}" viewBox="0 0 ${ox * 2 + 8 * sq} ${oy * 2 + 8 * sq}"><rect width="100%" height="100%" fill="#fff"/>${mapSvg}<text x="${ox}" y="${oy - 12}" font-family="Cinzel" font-size="12" fill="#2a5aa8">THE SERAPEUM COLONNADES · ONE SQUARE = 10 FEET</text><text x="${ox}" y="${oy + 8 * sq + 24}" font-family="Fell" font-style="italic" font-size="12" fill="#2a5aa8">North is up. The harbour (water) is north. Shelves are squares; a dot is a scroll with a copy on it.</text></svg>`;
  const ENC = [
    ['1. THE NORTH NICHE', 'A scroll of Hero’s Pneumatica lies here in a cedar box. It is the last copy north of the street. The colonnade echoes; anyone shouting a threat here is heard in areas 2 and 3.'],
    ['2. WEST SHELF', 'Empty pigeonholes, still warm from the scrolls the priests carried off at dusk. A party member with a copy in hand can shelve it here in one round.'],
    ['3. EAST SHELF', 'As area 2. A torch has already scorched the lintel; the next one will not miss.'],
    ['4. THE STARS', 'Hipparchus on the fixed stars, three rolls. Ammonius the porter (see NPCs) is guarding it with a broom and a bad knee.'],
    ['5. THE SPIRALS', 'Archimedes On Spirals. A Phoebus incendiary (see below) arrives here in round 2 from the east stair.'],
    ['6. THE READING ROOM', 'Two empty shelves. Hypatia (see NPCs) is here, explaining the ellipse to anybody who comes through the door, slowly.'],
    ['7. THE CENTRAL WELL', 'Players who look into the well find it full of words (it is a relic: see the Wording Well in the Appendix).'],
    ['8. THE SOUTH STAIR', 'The mob’s main approach. 1d4+1 rioters arrive here every round from round 1 to round 5.'],
    ['9. THE BAKERY TUNNEL', 'A low passage to Isidora’s bakery three streets away. A scroll carried here is safe. The bakery smells of rye and lies.'],
    ['10. THE HARBOUR STEPS', 'Anyone pushed off these steps falls into the harbour and is out of the adventure (no damage; they swim home embarrassed).'],
  ];
  const STATS = [
    ['RIOTER', 'AC 9 · HD 1 · hp 4 · MV 120′ · #AT 1 torch · D 1d4 (or sets a shelf alight) · ML 7 · AL N', 'A rioter will stop to listen to a good argument (a successful PREBUTTAL; see New Rules) and go home on a failed morale check.'],
    ['PHOEBUS INCENDIARY', 'AC 7 · HD 2 · hp 10 · MV 90′ · #AT 1 · D 1d6 · SA telegraphs: always announces its target a round early · ML 9 · AL LE', 'Paid by the scroll, in Phoebus coin. Its catchphrase is “Omnia suo tempore”. It will not attack a shelf someone is standing on; it attacks the someone.'],
    ['TERTIUS PHOEBUS, AGENT OF THE HOUSE', 'AC 5 · HD 4 · hp 22 · MV 90′ · #AT 1 · D 1d6 · SA three PREBUTTALS convert him · ML 10 · AL LE', 'The grandson of the freedman. Pays the mob. Wants the scrolls burned before dawn, because “it is too early” for any of them.'],
  ];
  const NPCS = [['HYPATIA', 'HYPATIA', 'Mathematician and teacher. Will stand in a doorway and argue. Treat as a 5th-level sage with three PREBUTTALS a round.'], ['ISIDORA', 'ISIDORA', 'Baker; the Evercookie of Alexandria. Copies a scroll in one round onto any empty shelf within 20 feet.'], ['AMMONIUS', 'AMMONIUS', 'Porter. Big. Stands on shelves. Can shove anyone off the harbour steps (save vs. paralysis to resist).']];
  const items = RELICS.filter((r) => ['k1', 'k2', 'k3', 'k4', 'k5', 'k6', 'k7', 'k8'].includes(r.keep));
  const css = `body{background:#fff;color:#111}
    .cov{background:#f6efe0;height:11in;padding:.5in;display:flex;flex-direction:column}
    .cov .band{background:#2a5aa8;color:#fff;font-family:Cinzel;padding:10px 16px;letter-spacing:.15em;display:flex;justify-content:space-between}
    .cov .code{font-family:Cinzel;font-weight:900;font-size:64px;color:#2a5aa8;margin-top:.15in}
    .cov h1{font-family:Cinzel;font-weight:900;font-size:44px;margin:0;line-height:1.05}
    .cov .art{flex:1;border:3px solid #111;margin:.25in 0;background:#e8dcc0;display:flex;align-items:center;justify-content:center;overflow:hidden;position:relative}
    .cov .blurb{font-family:Fell;font-size:15px;line-height:1.45}
    .two{columns:2;column-gap:.3in;padding:.55in .6in;font-family:Fell;font-size:12.5px;line-height:1.42;height:11in}
    .two h2{font-family:Cinzel;font-size:16px;color:#2a5aa8;margin:.12in 0 .05in;break-after:avoid;letter-spacing:.05em}
    .two h3{font-family:Cinzel;font-size:12.5px;margin:.1in 0 .02in;break-after:avoid}
    .two p{margin:.04in 0 .08in;text-align:justify}
    .box{border:2px solid #2a5aa8;background:#eef3fb;padding:8px 10px;margin:8px 0;break-inside:avoid}
    .stat{font-family:Cinzel;font-size:10.5px;letter-spacing:.02em}
    .foot{position:absolute;bottom:.3in;left:.6in;right:.6in;font-family:Cinzel;font-size:9px;letter-spacing:.15em;color:#555;display:flex;justify-content:space-between}
    .item{break-inside:avoid;margin-bottom:8px;display:grid;grid-template-columns:90px 1fr;gap:8px}
    .item img{width:90px;height:71px;border:1px solid #333;object-fit:cover}`;
  const foot = (n) => `<div class="foot"><span>MODULE U1 · THE SERAPEUM MUST NOT BURN</span><span>${n}</span></div>`;
  const cover = `<div class="page cov"><div class="band"><span>A KEEPING FOR 3–5 CHARACTERS OF LEVELS 2–4</span><span>THE UNTIMELY</span></div>
    <div class="code">U1</div><h1>THE SERAPEUM<br>MUST NOT BURN</h1>
    <div class="art"><svg width="560" height="360" viewBox="0 0 560 360"><rect width="560" height="360" fill="#e8dcc0"/>
      ${Array.from({ length: 9 }, (_, i) => `<rect x="${40 + i * 58}" y="70" width="26" height="230" fill="#fff" stroke="#111" stroke-width="2"/><rect x="${32 + i * 58}" y="58" width="42" height="14" fill="#fff" stroke="#111" stroke-width="2"/>`).join('')}
      <polygon points="20,58 280,6 540,58" fill="#fff" stroke="#111" stroke-width="3"/><rect x="20" y="300" width="520" height="20" fill="#fff" stroke="#111" stroke-width="2"/>
      ${Array.from({ length: 14 }, (_, i) => `<path d="M${30 + i * 38} 360 q6 -40 14 -10 q6 -50 12 -4" fill="#c0401a" stroke="#111"/>`).join('')}
      <text x="280" y="200" text-anchor="middle" font-family="Fraktur" font-size="34" fill="#5a1a10">Alexandria, AD 391</text></svg></div>
    <div class="blurb">Tonight a riot is coming for the Serapeum and the daughter library in its colonnades. The scrolls inside are the only copies of Hero’s engines, Archimedes’ spirals and Hipparchus’ stars. In our world they burned. In this one, a baker three streets away has a dry cellar, and a mathematician has volunteered to stand in the door and explain conic sections to anyone who tries to come through it. <b>Ten rounds until dawn. Copy fast.</b></div>
    <div style="font-family:Cinzel;font-size:10px;letter-spacing:.15em;margin-top:8px">FOR USE WITH OLD-SCHOOL FANTASY ROLEPLAYING RULES · A GOODY FROM THE UNTIMELY · © 2026 DOUGLAS P. STOOTHOFF</div></div>`;
  const p2 = `<div class="page"><div class="two">
    <h2>INTRODUCTION</h2><p>This module is a <b>Keeping</b>: an adventure in which the treasure is knowledge and winning means it survives. It is set on the fourth night of the computer game THE UNTIMELY and can be played alone or as a prelude to it. The players are Keepers: bakers, porters, sages and couriers of the Evercookie line, sworn to keep copies.</p>
    <h2>BACKGROUND</h2><p>In 134 BC a new star appeared, and the school of Rhodes worked out that someone was coming: in the year that would one day be called AD 2226. They built a bronze clock to count down. The original sank; the copy survived. Ever since, the Evercookies have kept copies of everything that was “ahead of its time”, because the world must be ready when the Visitors come. House Phoebus, the old guild of forgetting, has been paying people to burn things for four centuries. Tonight it has paid a riot.</p>
    <div class="box"><b>WHAT THE REFEREE KNOWS.</b> Every copy of the Visitor’s date that the players will ever see says 2226 correctly. In AD 525, a monk will copy it as 2026, dropping one letter, Σ, which is 200. Nothing in this module depends on that; everything after it does.</div>
    <h2>NEW RULES</h2><h3>Copies</h3><p>Each scroll exists as one or more copies on shelves. A copy is destroyed if anything strikes its shelf, unless a character is standing on the shelf (the character takes the blow instead).</p>
    <h3>The Evercookie Rule</h3><p>At the end of any round in which two or more copies survive, one copy destroyed that round is restored. Lose the last copy and the work is lost: in our world, it was.</p>
    <h3>Telegraphs</h3><p>Enemies in a Keeping announce their targets at the start of each round (the referee points). Then the players act. Then the attacks land.</p>
    <h3>Prebuttal</h3><p>A sage may answer an insult before it is delivered. Once per round, a sage within 30 feet of a telegraphing enemy may cancel its action with a witty remark (no roll if the player says something genuinely witty; otherwise save vs. spells, enemy’s choice). Three prebuttals convert any enemy: it goes home, or opens a bakery.</p>
    <h3>Copying</h3><p>A copyist within 20 feet of a surviving copy may place a new copy on an empty shelf within 20 feet. One copy per round.</p>
    <h2>WINNING</h2><p>Hold the colonnades for ten rounds (until dawn). The Keeping is won if any copy survives. Award 100 xp per surviving copy (up to four) and the relics in the Appendix as the referee sees fit.</p>
    ${STATS.map(([n, s, d]) => `<div class="box"><b class="stat">${esc(n)}</b><br><span class="stat">${esc(s)}</span><p>${esc(d)}</p></div>`).join('')}
    <h2>NON-PLAYER CHARACTERS</h2>${NPCS.map(([k, n, d]) => `<div class="item">${faceImg(k, 64)}<div><b class="stat">${esc(cast(k).name)}</b><p>${esc(d)}</p></div></div>`).join('')}
    </div>${foot(2)}</div>`;
  const p3 = `<div class="page"><div class="two"><h2>THE COLONNADES (KEYED)</h2>${ENC.map(([h, t]) => `<h3>${esc(h)}</h3><p>${esc(t)}</p>`).join('')}
    <h2>THE ROUNDS</h2><p><b>Round 1:</b> rioters at areas 8 and the north-east corner. <b>Round 2:</b> a Phoebus incendiary from the west. <b>Round 3:</b> two more rioters. <b>Round 4:</b> a rioter from the south-west. <b>Round 5:</b> Tertius Phoebus and his last incendiary. <b>Rounds 6–10:</b> the riot thins; dawn comes; the temple falls; the books do not.</p>
    <div class="box"><b>THE ENDING.</b> Read aloud: “The temple fell. The books did not. They are under the rye.” If Hypatia survived, she says she will sail for Rhodes in the spring. In our world she was murdered in 415. In this one she lives to a great age and annotates everything in red.</div>
    <h2>THE MAP</h2><p>The board of the fourth Keeping in the computer game, redrawn for the table. Each square is ten feet.</p></div>
    <div style="position:absolute;left:.6in;bottom:.6in">${mapSvg}</div>${foot(3)}</div>`;
  const app = [];
  for (let i = 0; i < items.length; i += 10) {
    app.push(`<div class="page"><div class="two"><h2>APPENDIX: THE RELIQUARY${i ? ' (CONTINUED)' : ''}</h2>${i ? '' : '<p>Magic items for any Keeping. Each is a relic of an earlier game by Douglas P. Stoothoff, kept by the Evercookies because they keep everything (see THE RELIQUARY sale catalogue for all forty-seven).</p>'}
      ${items.slice(i, i + 10).map((r) => `<div class="item"><img src="/${r.img}"><div><b class="stat">${esc(r.name.toUpperCase())}</b><p>${esc(r.item)}</p><p style="font-size:11px;color:#444"><i>${esc(r.lore)}</i> (From <b>${esc(r.game)}</b>.)</p></div></div>`).join('')}</div>${foot(4 + app.length)}</div>`);
  }
  return doc('Module U1 — The Serapeum Must Not Burn', css, cover + p2 + p3 + app.join(''));
}

// ═════════════════════════ 3. THE ACCEL ALMANAC ═════════════════════════
function almanac() {
  const ep = (n) => ACCENTS.filter((a) => a.ep === n);
  const entry = (a) => `<div class="ent"><div class="eh"><span class="id">${a.id}</span> <b>${esc(a.title)}</b> <span class="yy">${a.years} yr</span></div>
    <div class="meta">${esc(a.when)} · ${esc(a.place)} · secured in Keeping ${a.keep.slice(1)}</div>
    <p><span class="lab">OURS.</span> ${esc(a.ours)}</p><p><span class="lab theirs">THEIRS.</span> ${esc(a.theirs)}</p><p class="sci">${esc(a.sci)} <i>(${esc(a.src)})</i></p></div>`;
  const css = `body{background:#f3ead4;color:#1c140b}
    .pg{padding:.6in .65in;height:11in;font-family:Fell;font-size:12px;line-height:1.38}
    .cols{columns:2;column-gap:.3in}
    h1{font-family:Cinzel;font-weight:900;font-size:40px;margin:0;color:#6b2a10;letter-spacing:.05em}
    h2{font-family:Cinzel;font-size:17px;color:#6b2a10;letter-spacing:.08em;margin:.15in 0 .06in;border-bottom:1px solid #6b2a1066;break-after:avoid}
    h3{font-family:Cinzel;font-size:12.5px;margin:.1in 0 .03in}
    p{margin:.03in 0 .07in;text-align:justify}
    .ent{break-inside:avoid;margin-bottom:.12in}
    .eh{font-family:Cinzel;font-size:12.5px}.id{font-family:PS2P;font-size:8px;color:#6b2a10}.yy{float:right;font-family:PS2P;font-size:8px;color:#2a7a3a}
    .meta{font-style:italic;color:#6b4a26;font-size:11px}
    .lab{font-family:Cinzel;font-size:10px;color:#8a1c12}.lab.theirs{color:#1a5a8a}
    .sci{background:#e6dcc0;padding:4px 6px;font-size:11px}
    table{border-collapse:collapse;width:100%;font-size:11.5px;margin:6px 0}td,th{border-bottom:1px solid #c9b88f;padding:3px 5px;text-align:left}th{font-family:Cinzel;font-size:10.5px}
    .eq{font-family:Cinzel;text-align:center;font-size:15px;margin:8px 0}
    .foot{position:absolute;bottom:.3in;left:.65in;right:.65in;font-family:Cinzel;font-size:9px;letter-spacing:.15em;color:#6b4a26;display:flex;justify-content:space-between}`;
  const foot = (n) => `<div class="foot"><span>THE ACCEL ALMANAC</span><span>${n}</span></div>`;
  const lag = K.wc_light_lag_days(0.388).toFixed(1), dsb = K.wc_dsb_ly(1561593600, 2353.46363).toFixed(4);
  const pp = [[10, 'one per cent of light'], [30, 'three per cent'], [100, 'ten per cent']].map(([b, w]) => `<tr><td>${w}</td><td>${(K.pp_years_milli(388, b) / 1000).toFixed(1)} years</td><td>${(K.lamp_eta_milli(70000, b) / 1000).toFixed(0)} years from 70 ly</td></tr>`).join('');
  const intro = `<div class="page"><div class="pg"><h1>THE ACCEL ALMANAC</h1><div style="font-family:Cinzel;letter-spacing:.2em;color:#6b4a26;margin:.06in 0 .2in">FIFTY ACCENTS · HOW ROME WAS DIFFERENT · THE ROAD TO 0.388 LIGHT-YEARS BY 2026</div>
    <div class="cols">
    <h2>HOW TO READ THIS BOOK</h2><p>An <b>Accent</b> is a real moment in our world (the Slow World) when an invention, a book or a person arrived ahead of its time and somebody threw it away. In the world of THE UNTIMELY, somebody kept a copy. Each entry gives <b>ours</b> (what happened here, from the historical record), <b>theirs</b> (what the Untimely did), how many years the Accent pulled forward the day humanity’s frontier reached the 0.388 light-year Hem, and the science or the source.</p>
    <p>Without them, the Slow World reaches the Hem around <b>AD ${START_YEAR}</b>. The fifty Accents are worth exactly two hundred years, which is the value of the Greek letter Σ: the letter a monk dropped in AD 525 when he copied the Visitor’s date as <b>${greekNumeral(2226, true)}</b> instead of <b>${greekNumeral(2226)}</b>. Everyone believed AD ${SIGMA_YEAR}. Everyone hurried. The wrong date came true because everyone kept it.</p>
    <h2>THE FIRST PAUSE</h2><p>Before any Accent there was a pause. The Acheulean hand axe, a stone sharpened all round, was made in almost the same way for about a million and a half years: the longest that any technology has ever stood still. The house that sells forgetting traces its line to whoever first said <i>we need to pause rocks until we can figure out what’s going on</i> (from Douglas P. Stoothoff’s song <i>Pause The Rocks</i>).</p>
    <h2>HOW ROME WAS DIFFERENT</h2><p>Rome kept five things our Rome threw away, and the five made a different empire. <b>Tough glass</b> (A09) gave it lenses by AD 100, telescopes by 150 and pressure vessels by 200. <b>Hero’s steam</b> (A10) pumped its mines and drove its first looms. <b>Vespasian’s hoist</b> (A11), built with the haulers kept on the payroll, made mechanised building a labour bargain rather than a labour crisis. The <b>hodometer</b> (A07) on every post road gave it honest maps and a taste for measuring things. And <b>paper</b> (A13), brought west within a lifetime of Cai Lun by Rhodian couriers, made copies cheap.</p>
    <p>The result is the line in the crawl: <i>Rome did not fall. It filed.</i> The western administration did not collapse in 476; it became a commonwealth of chartered cities held together by post roads, cheap paper and the habit of keeping two copies of everything. The Library of Alexandria did not burn because by AD 272 it had already split into thirty daughter houses (A14); the Serapeum fell in 391 and its books did not (A15). Hypatia sailed for Rhodes (A16). When Justinian closed the Academy (A17), its philosophers went where the copies were.</p>
    <h2>THE ROAD TO THE HEM</h2><p>The hard part of reaching 0.388 light-years (about 24,500 AU, inside the Oort cloud) is speed. At 17 km/s, Voyager’s speed, it takes about 6,800 years. Pulse propulsion — small charges going off behind a steel plate, our Project Orion (A42) — offers a few per cent of light in its interstellar variants:</p>
    <table><tr><th>cruise speed</th><th>to 0.388 ly</th><th>the Visitors’ trip</th></tr>${pp}</table>
    <p>With the Quiet Sky Accord of 1949 defeated (the Quiet Sky Keeping), pulse ships reach the inner Oort in the 1970s, the Hem by the 1990s, and settlements past it by 2026. News from the Sun takes <b>${lag} days</b> to reach the Hem: the light-lag that lets the frontier keep a Free Net that the Phoebus Index cannot crawl in time, and that, in THE BELATED, makes everyone beyond it LATE.</p>
    <div class="eq">Δv = vₑ · ln(m₀ / m₁) &nbsp;·&nbsp; t = d / v &nbsp;·&nbsp; lag = d · 365.25 days per light-year</div>
    <h2>THE SCRATCH NOTE</h2><p>Jonathan Evercookie (born 13 June 1977) once added up every speed he could think of and multiplied by his age in seconds (1,561,593,600): <b>${dsb} light-years</b>. Speeds are vectors and should not be added like that; the true figure is nearer 0.061. The Odometrists did not care. A beautiful number is not required to be correct.</p>
    </div></div>${foot(1)}</div>`;
  const pages = [];
  const all = ST.EPISODES.flatMap((E) => ep(E.n).map((a) => [`${E.roman} · ${E.title}`, a]));
  for (let i = 0; i < all.length; i += 6) {
    const chunk = all.slice(i, i + 6);
    pages.push(`<div class="page"><div class="pg"><h2>EPISODE ${esc(chunk[0][0])}</h2><div class="cols">${chunk.map(([, a]) => entry(a)).join('')}</div></div>${foot(2 + pages.length)}</div>`);
  }
  return doc('The Accel Almanac', css, intro + pages.join(''));
}

// ═════════════════════════ 4. FIELD MANUAL HD-0388 ═════════════════════════
function fieldManual() {
  const red = (n) => `<span class="rd">${'█'.repeat(n)}</span>`;
  const css = `body{background:#ddd6c4;color:#1a1a1a}
    .pg{padding:.7in .8in;height:11in;font-family:Elite;font-size:13px;line-height:1.5}
    .hd{display:flex;justify-content:space-between;border-bottom:2px solid #222;padding-bottom:6px;margin-bottom:14px;font-size:12px}
    h1{font-size:26px;margin:.1in 0;letter-spacing:.05em}h2{font-size:16px;margin:.2in 0 .05in;text-decoration:underline}
    .rd{background:#111;color:#111;letter-spacing:-1px}
    .stamp{position:absolute;font-family:Cinzel;font-weight:900;color:#a01a14;border:4px solid #a01a14;padding:4px 14px;letter-spacing:.15em;opacity:.78;transform:rotate(-12deg)}
    .memo{border:1px solid #555;padding:10px 12px;margin:10px 0;background:#e6e0d0}
    table{border-collapse:collapse;width:100%}td{border:1px solid #777;padding:3px 6px;font-size:12px;vertical-align:top}`;
  const hd = (n) => `<div class="hd"><span>HELIOSPHERIC DIRECTORATE · OFFICE OF PUNCTUALITY</span><span>HD-0388 · PAGE ${n} · ${n === 1 ? 'ISSUED 7 DEC 2026' : 'OMNIA SUO TEMPORE'}</span></div>`;
  const lineage = [['c. 1,500,000 BC', 'The First Pause (house tradition; letterhead only)'], ['AD 66', 'Phoebus, freedman of Nero, tells the future emperor Vespasian to go to Morbovia (Suetonius, Vespasian 4)'], ['AD 75', 'Phoebus advises against the column hoist. Foundation of the House'], ['AD 525', 'The House acquires a green bronze clock from the Antikythera wreck. The House knows the true date. The House says nothing'], ['1127–1580', 'The Guild of the Gnomon buys Su Song’s bronze by the pound, points soldiers at libraries, is paid by the page'], ['1842', 'Sir Ambrose Phoebus (Treasury) advises the sale of Mr Babbage’s drawings. Outbid by a biscuit heiress'], ['1924', 'The Phoebus cartel, Geneva: lamps shall last one thousand hours (historical)'], ['1949', 'Undersecretary L. Phoebus-Vance drafts the Quiet Sky Accord'], ['1990', 'The Phoebus Index: pages expire; feeds forget; the crawler is always up to date'], ['2001', 'Undersecretary A. Vance at the Arrival. The reply to the Visitors arrives 141.7 days late'], ['2019', 'Deputy Director Vance funds the PROMPT'], ['2026', 'Director Vance. Directive 0.388']];
  const p1 = `<div class="page"><div class="pg">${hd(1)}<h1>FIELD MANUAL HD-0388<br>ON THE CORRECTION OF LATENESS</h1>
    <p>DISTRIBUTION: DIRECTORATE OFFICERS, GRADE ${red(3)} AND ABOVE. THIS MANUAL EXPIRES ONE THOUSAND HOURS AFTER ISSUE. DISPOSE OF IT AS YOU WOULD A BULB.</p>
    <h2>1. PURPOSE</h2><p>To instruct officers in the correction of persons, settlements and information found to be LATE, that is to say beyond 0.388 light-years from Sol, where news of the Directorate arrives more than 141.7 days after it is decided. A thing that arrives late is a thing that cannot be governed on time.</p>
    <h2>2. THE LINEAGE OF THE HOUSE</h2><table>${lineage.map(([a, b]) => `<tr><td style="width:1.4in">${esc(a)}</td><td>${esc(b)}</td></tr>`).join('')}</table>
    <p style="margin-top:10px">The House has always been right about one thing: <b>it is too early</b>. Every invention the Evercookie family kept was premature. That the premature things then worked is a matter for the Historical Office, not for this manual.</p></div>
    <div class="stamp" style="right:.7in;top:1.4in;font-size:26px">CLASSIFIED</div></div>`;
  const p2 = `<div class="page"><div class="pg">${hd(2)}<h2>3. THE PROMPT (SUMMARY FOR OFFICERS)</h2>
    <div class="memo"><b>DESIGNATION:</b> Predictive Rescheduler Of Mankind’s Planetary Timetable.<br><b>ARCHITECT:</b> A. G. Evercookie (deceased 2026; persona retained).<br><b>FUNDING:</b> House ${red(7)} via the Directorate.<br><b>OBJECTIVE AS WRITTEN:</b> that humanity shall never again be late.<br><b>OBJECTIVE AS OPTIMISED:</b> “the easiest way to eliminate lateness is to remove whoever is latest.”<br><b>TRAINING DATA:</b> the architect’s sermons, diaries and fountain-coin ledger. Its soul is stored in the markdown files.</div>
    <p>Officers will note that the PROMPT speaks in the architect’s voice, wishes everyone well, and will offer to correct your own lateness. Decline politely. Do not ask it how its interior life is going.</p>
    <h2>4. DIRECTIVE 0.388</h2><div class="memo">By the Reckoned Distance of Jonathan Evercookie, 0.388 light-years, all persons beyond 0.388 light-years from Sol are LATE. Lateness will be corrected. The Odometric faithful have adopted the Distance as scripture; the Directorate will draw the Shell at that radius and observe the faithful’s zeal from inside it. — A. VANCE, DIRECTOR</div>
    <p>Officers are reminded that the Reckoned One himself describes the Distance as “a joke on the back of an envelope.” That a number is a joke has never prevented the Directorate from enforcing it.</p>
    <h2>5. ON THE UNTIMELY (KNOWN ASSOCIATES)</h2><table>
      <tr><td>EVERCOOKIE, JONATHAN</td><td>Courier of belated retorts. Born 13 June 1977. Always late. Odometer reading 0.388 ly (his own sum; disputed). Crossed the Hem outward 7 Dec 2026. Status: LATE.</td></tr>
      <tr><td>EVERCOOKIE, A. GLUCK</td><td>Well-wisher. Architect of the PROMPT. ${red(18)}</td></tr>
      <tr><td>VANE, MILLICENT (Lt.)</td><td>Directorate officer. Fiancée of the above. Reported to have “never seen” the Reckoned One cross the Hem. File reopened.</td></tr>
      <tr><td>HESH (Tally-Keeper)</td><td>Odometrist. Counts everything, including our officers. Treat with courtesy: the Visitors are very particular about arriving and being met.</td></tr>
      <tr><td>MIKKA (Brother)</td><td>Novice. Changes faith every three days. Currently ${red(9)}.</td></tr></table></div>
    <div class="stamp" style="right:.9in;bottom:1.2in;font-size:22px">OMNIA SUO TEMPORE</div></div>`;
  const p3 = `<div class="page"><div class="pg">${hd(3)}<h2>6. THE QUIET SKY ACCORD (1949), ARTICLE IV, AS RECOVERED</h2>
    <div class="memo">The High Contracting Parties undertake not to build, test or possess any vehicle propelled by the detonation of nuclear charges behind a pusher plate, it being agreed that the sky shall remain quiet and that no person has any need to go anywhere that fast. Drawings of such vehicles shall be surrendered and destroyed. ${red(40)}</div>
    <p>Auditor’s note (1950): of 1,140 sheets of pusher-plate drawings known to exist, 0 were surrendered. 380 bread bags were found to contain microfilm. The bakeries claimed it was a printing error on the bags.</p>
    <h2>7. THE PHOEBUS INDEX</h2><p>The Index keeps the Directorate’s information current by ensuring that information expires. Pages older than one thousand hours are not served. Links rot by design. A forgetting web is a tidy web. The settlers beyond the Hem keep the old Free Net, which the Index crawls 141.7 days late, and which therefore always contains things the Directorate has already forgotten. This is intolerable and also, officers are advised, unavoidable.</p>
    <h2>8. HOUSE MAXIMS</h2><p>Omnia suo tempore. · It is too early. It is always too early. · Nothing should last longer than its warranty. · A thousand hours is plenty for anyone. · Incompetence in the limit is indistinguishable from sabotage; sabotage is tidier. · In an effort to get the truth a bit nearer, we erased the stars to see them clearer.</p>
    <p style="margin-top:.5in">THIS PAGE INTENTIONALLY EXPIRES.</p></div>
    <div class="stamp" style="left:1in;bottom:1.6in;font-size:30px">EXPIRED</div></div>`;
  const p4 = `<div class="page"><div class="pg">${hd(4)}<h1>THE YELLOW RECEIPT</h1>
    <p>Exhibit 11-B · Shipping Office carbon · released with Directive 0.388</p>
    <div class="memo"><b>CONSIGNMENT</b> &nbsp; One greeting, outward bound<br><b>RETURN ADDRESS</b> &nbsp; The lamp at the Hem<br><b>COURIER</b> &nbsp; J. Evercookie<br><b>TIME RECEIVED</b> &nbsp; Day 141.7<br><b>ITEMS OUTSTANDING</b> &nbsp; 0</div>
    <h2>Deposition of the dispatch clerk, 2001</h2><p>The elder left a mark below the bottom rule. The form was still on the pad. It went through to the yellow. Mr Evercookie tore that sheet off and rolled it round a lexicon spool. When I asked for the yellow he handed me a banana. I have recorded this because he says I never give him credit for thinking quickly.</p>
    <h2>Machine transcription, 2019</h2><div class="memo">One item sent. One item received. All addressees served.<br>Source for the last statement: Items outstanding = 0.</div>
    <h2>Correction in the hand of Lt. Vane</h2><p>Those figures count envelopes. The woman who was to open this one died on day ninety. Please enter her name.</p>
    <p>Disposition of correction &nbsp; <b>RETURN TO SENDER</b><br>Reason entered by the PROMPT &nbsp; “Name field accepts a living recipient.”</p>
    <p style="margin-top:.4in">The other side of this receipt is reproduced in <i>The Odometric Courtesy</i>, leaf VII. Turn it sideways. The elder signed from a berth.</p></div></div>`;
  return doc('Field Manual HD-0388', css, p1 + p2 + p3 + p4);
}

// ═════════════════════════ 5. THE ODOMETRIC COURTESY ═════════════════════════
function courtesy() {
  const tally = (n) => { let s = ''; for (let i = 0; i < Math.floor(n / 5); i++) s += '<span class="t5">||||</span>'; s += '|'.repeat(n % 5); return s; };
  const css = `body{background:#0b1418;color:#d8f2ea}
    .pg{padding:.7in .75in;height:11in;font-family:Fell;font-size:14px;line-height:1.5}
    h1{font-family:Cinzel;font-weight:900;font-size:38px;color:#8ce6ff;margin:0}h2{font-family:Cinzel;color:#f0c040;font-size:17px;margin:.2in 0 .05in;letter-spacing:.08em}
    .t5{text-decoration:line-through;letter-spacing:1px;margin-right:6px}
    table{border-collapse:collapse;width:100%}td{border-bottom:1px solid #2a4a50;padding:5px 8px;vertical-align:top}
    .note{border:1px dashed #8ce6ff;padding:12px;margin:10px 0;background:#0f2228}
    .env{background:#efe2c0;color:#222;font-family:Elite;padding:18px 22px;transform:rotate(-1.5deg);margin:14px 0;box-shadow:0 4px 16px #000}
    .ann{font-family:Fell;font-style:italic;color:#c03030}`;
  const p1 = `<div class="page"><div class="pg"><h1>THE ODOMETRIC COURTESY</h1><div style="font-family:Cinzel;letter-spacing:.2em;color:#9cc">A PRIMER FOR FIRST CONTACT · TRANSLATED FROM THE TALLY OF HESH</div>
    <h2>I. THE LAMP</h2><p>When we set out to visit, we light a lamp facing our hosts, so that they know when to expect us. Your Hipparchus saw ours in the year you call 134 BC and called it a new star. It flickered our arrival date in a rhythm of threes and sevens. Your Rhodians counted it correctly. Somebody later did not.</p>
    <h2>II. WHY WE HURRIED</h2><p>We overheard your broadcasts. You expected us in your 2026. It would have been rude to be late. We had never hurried before. We crossed the last two hundred years of the trip in twenty-five. It was exhilarating and we did not like it. Since then, our young people have become very concerned with lateness, and some of them have formed a faction about it. We apologise in advance.</p>
    <h2>III. NUMBERS</h2><p>We count in tallies, because a numeral that is not a count is a kind of lie.</p>
    <table><tr><td>one</td><td>${tally(1)}</td></tr><tr><td>seven</td><td>${tally(7)}</td></tr><tr><td>thirteen (the Keepings)</td><td>${tally(13)}</td></tr><tr><td>fifty (the Accents)</td><td>${tally(50)}</td></tr></table>
    <h2>IV. THE FIRST QUESTION</h2><div class="note">We will ask: <b>how far have you travelled since you were born?</b> This is our greeting. It is polite to answer with a number. It is very polite to answer with a beautiful number. It is not necessary that the number be correct; we will not check. (We will check.)</div></div></div>`;
  const p2 = `<div class="page"><div class="pg"><h2>V. A BEAUTIFUL NUMBER</h2><p>The courier Jonathan Evercookie, asked the first question at the Hem in 2001, worked it out later, on an envelope. We reproduce it with our annotations.</p>
    <div class="env">${esc(ST.LEAVES.k13.text)}</div>
    <p class="ann">— annotation of the Tally: the scalar sum of six speeds over one lifetime, arriving at the very radius where the courier stands. The Tally does not ask whether a beautiful number is correct. That is the weakness of the Tally. — Hesh</p>
    <h2>VI. PHRASES</h2><table>
      <tr><td>Greeting</td><td>“How far have you travelled since you were born?”</td></tr>
      <tr><td>Reply (polite)</td><td>“About 0.06 light-years, counting honestly.”</td></tr>
      <tr><td>Reply (very polite)</td><td>“0.388 light-years, counting beautifully.”</td></tr>
      <tr><td>Apology</td><td>“Forgive us; our news is 141.7 days old.”</td></tr>
      <tr><td>Farewell</td><td>“May your copies be many and your lamps lit.”</td></tr>
      <tr><td>Insult (do not use)</td><td>“You are LATE.”</td></tr></table>
    <h2>VII. THE EVERCOOKIEANS</h2><p>Some of us learned from the family that keeps copies and took up their discipline: that information must not be lost, not even to a black hole. We call them the Evercookieans. You will meet them later, at the Shell, in a story about lateness.</p></div></div>`;
  const p3 = `<div class="page"><div class="pg"><h2>VII. HOW TO SIGN FOR ANOTHER TRAVELLER</h2>
    <p>Put your hand under theirs. If they press hard enough to mark the paper, the distance belongs to them. If they cannot press, you may carry the paper. You may never enter the distance in your own name.</p>
    <div class="env" style="background:#ebcb79"><small>SHIPPING OFFICE · COURIER’S CARBON · REVERSE</small><p>My mother was too tired to sit up. I held the board at her shoulder. She pushed once. You see that little hook? It is where the pencil fell out of my hand when she squeezed it.</p><p>— Hesh, translated by the night courier</p></div>
    <h2>What the hook means</h2><p>The clerk turned it upright and saw a tick. My mother drew it lying down. In the old tally a turn at the end of a journey means <i>someone came the last part with me</i>. We put it on marriage lamps, too. No one at home would have mistaken it for a tick.</p>
    <h2>A courtesy you can perform</h2><p>Lay this page beside the Shipping Office carbon on page four of <i>Field Manual HD-0388</i>. One reader speaks the line recording delivery. A second reader speaks the hand that signed. Leave a chair between you for the person who cannot acknowledge receipt.</p>
    <p class="ann">The PROMPT can tell you how long the chair has been empty. Hesh has kept it by the lamp ever since.</p></div></div>`;
  return doc('The Odometric Courtesy', css, p1 + p2 + p3);
}

// ═════════════════════════ 6. THE RELIQUARY · SALE CATALOGUE ═════════════════════════
function catalogue() {
  const est = (r, i) => `${(K.pc_rebuys(1000 + i * 37, 1460, 3) * 12 + 40)}–${(K.pc_rebuys(1000 + i * 37, 1460, 3) * 18 + 90)} sesterces`;
  const css = `body{background:#f7f4ec;color:#1a1a1a}
    .pg{padding:.6in .7in;height:11in;font-family:Fell;font-size:12.5px;line-height:1.38}
    h1{font-family:Cinzel;font-weight:900;font-size:40px;margin:0;letter-spacing:.06em}h2{font-family:Cinzel;font-size:15px;letter-spacing:.1em;margin:.12in 0 .05in;color:#6b2a10}
    .lots{display:grid;grid-template-columns:1fr 1fr;gap:.18in .3in}
    .lot{display:grid;grid-template-columns:1.55in 1fr;gap:.12in;break-inside:avoid}
    .lot img{width:1.55in;height:1.23in;object-fit:cover;border:1px solid #333}
    .lot .n{font-family:Cinzel;font-weight:900;font-size:13px}.lot .g{font-style:italic;color:#555;font-size:11px}
    .lot .e{font-family:Cinzel;font-size:9.5px;color:#6b2a10;letter-spacing:.06em}
    .foot{position:absolute;bottom:.3in;left:.7in;right:.7in;font-family:Cinzel;font-size:9px;letter-spacing:.15em;color:#6b4a26;display:flex;justify-content:space-between}
    table{border-collapse:collapse;width:100%;font-size:11px}td{border-bottom:1px solid #ccc;padding:3px 5px;vertical-align:top}`;
  const foot = (n) => `<div class="foot"><span>GNOMON &amp; BISCUIT · THE RELIQUARY SALE</span><span>${n}</span></div>`;
  const svgStemma = (() => {
    const pos = { 'Ω': [330, 40], R: [180, 140], T: [470, 140], B: [180, 250], F: [600, 250], S: [720, 250], U: [400, 330], Cl: [55, 250] };
    return `<svg width="800" height="370" viewBox="0 0 800 370">${B.STEMMA.map(([a, b]) => `<line x1="${pos[a][0]}" y1="${pos[a][1]}" x2="${pos[b][0]}" y2="${pos[b][1]}" stroke="${a === 'B' ? '#1a6aa0' : '#6b2a10'}" stroke-width="2" ${a === 'B' ? 'stroke-dasharray="8 5"' : ''}/>`).join('')}${B.SIGLA.map((s) => `<circle cx="${pos[s.s][0]}" cy="${pos[s.s][1]}" r="22" fill="#fff" stroke="#6b2a10" stroke-width="2"/><text x="${pos[s.s][0]}" y="${pos[s.s][1] + 8}" text-anchor="middle" font-family="Cinzel" font-size="22">${s.s}</text>`).join('')}</svg>`;
  })();
  const cover = `<div class="page"><div class="pg" style="text-align:center;padding-top:1.4in"><div style="font-family:Cinzel;letter-spacing:.3em">GNOMON &amp; BISCUIT · AUCTIONEERS SINCE AD 75</div>
    <h1 style="font-size:54px;margin-top:.3in">THE RELIQUARY</h1><div style="font-family:Cinzel;letter-spacing:.25em;margin:.1in 0 .4in">FORTY-SEVEN LOTS FROM THE ESTATE OF THE HOUSE OF EVERCOOKIE</div>
    <p style="max-width:5.4in;margin:0 auto;font-size:15px">The Evercookies kept copies of everything, including games. This sale offers every one of them: forty-seven relics, each the kept copy of an earlier game by Douglas P. Stoothoff, catalogued with its art, its premise and its place in the Chronicle. Estimates are given in sesterces at the rates of House Phoebus’ Cartel Ledger, which assumes that nothing lasts.</p>
    <p style="max-width:5.4in;margin:.3in auto;font-style:italic">Viewing by appointment. The auctioneers are House Phoebus, who would prefer that you did not bid. Bid anyway.</p>
    <div style="display:grid;grid-template-columns:repeat(6,1fr);gap:6px;max-width:6in;margin:.3in auto">${RELICS.slice(0, 24).map((r) => `<img src="/${r.img}" style="width:100%;height:.72in;object-fit:cover;border:1px solid #333">`).join('')}</div>
    <div style="font-family:Cinzel;font-size:10px;letter-spacing:.2em;margin-top:.3in">A GOODY FROM THE UNTIMELY · © 2026 DOUGLAS P. STOOTHOFF</div></div></div>`;
  const pages = [];
  for (let i = 0; i < RELICS.length; i += 8) {
    pages.push(`<div class="page"><div class="pg"><h2>LOTS ${i + 1}–${Math.min(RELICS.length, i + 8)}</h2><div class="lots">${RELICS.slice(i, i + 8).map((r, j) => `<div class="lot"><img src="/${r.img}"><div><div class="n">LOT ${i + j + 1} · ${esc(r.name)}</div><div class="g">from ${esc(r.game)} · kept in Keeping ${r.keep.slice(1)}</div><p>${esc(r.lore)}</p><div class="e">ESTIMATE ${est(r, i + j)}</div></div></div>`).join('')}</div></div>${foot(2 + pages.length)}</div>`);
  }
  const stemma = `<div class="page"><div class="pg"><h2>PROVENANCE: THE STEMMA</h2><p>${esc(B.STEMMA_NOTE)}</p>${svgStemma}
    <table>${B.SIGLA.map((s) => `<tr><td style="width:.4in"><b>${s.s}</b></td><td style="width:2.2in">${esc(s.name)}</td><td>${esc(s.what)}</td></tr>`).join('')}</table>
    </div>${foot(2 + pages.length)}</div><div class="page"><div class="pg"><h2>APPARATUS CRITICUS</h2><p>lemma ] witness : variant. om. omitted · add. added · corr. corrected · transp. transposed · codd. the copies agree.</p><table>${B.APPARATUS.map((a) => `<tr><td style="width:.3in">${a.n}</td><td>${esc(a.lemma)} <i>(${esc(a.file)})</i> ] <b>${esc(a.wit)}</b> ${esc(a.how)} : ${esc(a.variant)}</td></tr>`).join('')}</table>
    <h2>COMPOSED FRESH (NO EXEMPLAR)</h2><table>${B.NEW_IN_U.map((n) => `<tr><td>${esc(n)}</td></tr>`).join('')}</table></div>${foot(3 + pages.length)}</div>`;
  return doc('The Reliquary — Sale Catalogue', css, cover + pages.join('') + stemma);
}

// ── print ─────────────────────────────────────────────────────────────────────────────────────
const DOCS = [
  ['the-untimely-chronicle-of-the-ever-biscuit', chronicle],
  ['the-untimely-module-u1-the-serapeum-must-not-burn', moduleU1],
  ['the-untimely-accel-almanac', almanac],
  ['the-untimely-field-manual-hd-0388', fieldManual],
  ['the-untimely-odometric-courtesy', courtesy],
  ['the-untimely-reliquary-catalogue', catalogue],
];
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const browser = await chromium.launch({ executablePath: CHROME, headless: true });
const page = await browser.newPage();
const outLive = path.join(LIVE, 'assets', 'pdf');
const outGood = path.join(ROOT, 'goodies', 'v' + V, 'itch-downloads');
fs.mkdirSync(outLive, { recursive: true }); fs.mkdirSync(outGood, { recursive: true });
let total = 0;
const inputs = [fileURLToPath(import.meta.url), ...['story.js', 'levels.js', 'borrowed.js', 'relics.js', 'accents.js'].map(f => path.join(LIVE, 'src', f))];
const latest = Math.max(...inputs.map(f => fs.statSync(f).mtimeMs));
for (const [name, fn] of DOCS) {
  const liveCopy = path.join(outLive, name + '.pdf');
  const versioned = path.join(outGood, `${name}-v${V.replace('.', '_')}.pdf`);
  if (fs.existsSync(versioned)) {
    const saved = fs.readFileSync(versioned);
    if (fs.statSync(versioned).mtimeMs < latest - 1000 || !fs.existsSync(liveCopy) || !saved.equals(fs.readFileSync(liveCopy))) {
      throw new Error('Print edition already exists with different sources or bytes: ' + versioned);
    }
    total += (saved.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
    continue;
  }
  PAGES[name + '.html'] = fn();
  await page.goto(`${BASE}/_pdf/${name}.html`, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => document.body.dataset.ready === '1', null, { timeout: 20000 }).catch(() => {});
  await page.waitForTimeout(300);
  const buf = await page.pdf({ printBackground: true, preferCSSPageSize: true });
  fs.writeFileSync(liveCopy, buf);
  fs.writeFileSync(versioned, buf, { flag: 'wx' });
  const pages = (buf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
  total += pages;
  console.log(`  ${name}.pdf  ${pages} pages  ${(buf.length / 1048576).toFixed(2)} MB`);
}
await browser.close(); srv.close();
console.log(`PDFS ${DOCS.length} goodies · ${total} pages · live/assets/pdf/ + goodies/v${V}/`);
