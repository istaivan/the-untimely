// hall.js — THE HALL OF KEEPERS: a 20-place arcade table with rotary-letter initials entry.
// Borrowed from The Belated's hiscores.js (its 20 positions, its Namco-style pixel rebus icons, its rotary
// initials in Press Start 2P; live/src/borrowed.js apparatus 21) and re-cut for this game's stats: score,
// years kept, Keepings kept, relics, enemies converted, Keepers out of time.
import { campaignYears, campaignPoints, KEEPINGS, SIDE_KEEPINGS } from './sim.js';
import { EGG_BOARDS } from './levels.js';

export const STORAGE_KEY = 'untimely.hallOfKeepers.v1';
export const MAX = 20;
const ROTARY = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-.Σ';
const px = (rects) => `<svg viewBox="0 0 12 12" width="13" height="13" shape-rendering="crispEdges" style="vertical-align:-2px;margin-right:3px">${rects}</svg>`;
export const REBUS = {
  yrs: px('<rect x="2" y="2" width="8" height="2" fill="#8ce6ff"/><rect x="5" y="4" width="3" height="2" fill="#8ce6ff"/><rect x="2" y="8" width="8" height="2" fill="#8ce6ff"/><rect x="4" y="6" width="3" height="2" fill="#8ce6ff"/>'),
  kept: px('<rect x="2" y="2" width="8" height="8" fill="#efe2c0"/><rect x="1" y="1" width="2" height="10" fill="#b08850"/><rect x="9" y="1" width="2" height="10" fill="#b08850"/><rect x="4" y="4" width="4" height="1" fill="#5a3a18"/><rect x="4" y="6" width="4" height="1" fill="#5a3a18"/>'),
  rel: px('<rect x="3" y="2" width="6" height="8" fill="#d9a441"/><rect x="4" y="3" width="4" height="3" fill="#2a1d10"/><rect x="2" y="9" width="8" height="2" fill="#8a6420"/>'),
  conv: px('<rect x="3" y="3" width="6" height="6" fill="#ff8a3a"/><rect x="4" y="4" width="4" height="4" fill="#ffe9a8"/><rect x="5" y="1" width="2" height="2" fill="#ff3a1a"/>'),
  exp: px('<rect x="2" y="2" width="8" height="8" fill="#3a2a20"/><rect x="5" y="3" width="2" height="4" fill="#e05a3a"/><rect x="5" y="8" width="2" height="1" fill="#e05a3a"/>'),
  err: px('<rect x="2" y="2" width="8" height="8" fill="#2a4a3a"/><rect x="4" y="4" width="4" height="4" fill="#8ce6a0"/>'),
  egg: px('<rect x="3" y="2" width="6" height="8" fill="#d9a441"/><rect x="4" y="4" width="4" height="4" fill="#8ce6ff"/>'),
};
export const SEED = [
  ['KAL', 1840000, 200, 43, 47, 58, 0, 24, 8], ['HYP', 1610000, 188, 39, 40, 51, 1, 18, 6], ['ADA', 1420000, 172, 35, 36, 44, 2, 14, 5], ['TAQ', 1190000, 150, 31, 31, 40, 3, 10, 4],
  ['HAN', 990000, 131, 27, 27, 33, 3, 8, 3], ['ZAY', 860000, 118, 22, 24, 29, 4, 6, 2], ['OTT', 700000, 96, 18, 20, 22, 4, 5, 2], ['YAR', 560000, 80, 14, 16, 19, 5, 3, 1],
  ['VES', 420000, 62, 10, 12, 15, 5, 2, 1], ['PHB', 1000, 0, 0, 0, 0, 9, 0, 0],
].map(([who, score, years, kept, relics, conv, exp, errands, eggs]) => ({ who, score, years, kept, relics, conv, exp, errands, eggs, date: '2026-12-09' }));

export function load() {
  try { const l = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null'); if (Array.isArray(l) && l.length) return l; } catch (_) { /* fresh */ }
  return SEED.slice();
}
function save(list) { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, MAX))); } catch (_) { /* private mode */ } }
export function statsOf(c) {
  c = { ...c, best: c?.best || {}, sideBest: c?.sideBest || {}, eggs: c?.eggs || {} };
  const best = Object.values(c.best);
  const side = Object.values(c.sideBest);
  const all = best.concat(side);
  const years = campaignYears(c);
  const errands = side.length;
  const eggs = Object.keys(c.eggs).length;
  const relics = (c.relics || []).length;
  return {
    score: campaignPoints(c) + years * 100 + relics * 50 + errands * 25 + eggs * 150,
    years, kept: best.length, errands, eggs, relics,
    conv: all.reduce((s, b) => s + (b.converted || 0), 0),
    exp: all.reduce((s, b) => s + (b.expired || 0), 0),
  };
}
export function qualifies(c) { const l = load(); const s = statsOf(c).score; return s > 0 && (l.length < MAX || s > l[l.length - 1].score); }
export function selfCheck() {
  const entry = statsOf({ best: { k1: { points: 900, years: 27, converted: 3, expired: 1 } }, relics: ['r1'] });
  const boosted = statsOf({ best: { k1: { points: 900, years: 27, converted: 3, expired: 1 } }, sideBest: { s1: { points: 400, converted: 2, expired: 0 } }, eggs: { s1: 1 }, relics: ['r1'] });
  return entry.score === 3650 && entry.kept === 1 && entry.conv === 3 && entry.exp === 1
    && boosted.score === 3650 + 400 + 25 + 150 && boosted.errands === 1 && boosted.eggs === 1 && boosted.conv === 5
    && !qualifies({});
}
export function record(c, who) {
  const e = { who, ...statsOf(c), date: new Date().toISOString().slice(0, 10) };
  const l = load().concat([e]).sort((a, b) => b.score - a.score).slice(0, MAX);
  save(l);
  return e;
}
export function tableHTML(highlight) {
  const l = load();
  const rows = l.map((e, i) => `<tr class="${highlight && e.who === highlight.who && e.score === highlight.score ? 'hi' : ''}"><td>${String(i + 1).padStart(2, '0')}</td><td>${e.who}</td><td>${e.score.toLocaleString()}</td>
    <td>${REBUS.yrs}${e.years}</td><td>${REBUS.kept}${e.kept}/${KEEPINGS.length}</td><td>${REBUS.err}${e.errands || 0}/${SIDE_KEEPINGS.length}</td><td>${REBUS.egg}${e.eggs || 0}/${EGG_BOARDS.length}</td><td>${REBUS.rel}${e.relics}</td><td>${REBUS.conv}${e.conv}</td><td>${REBUS.exp}${e.exp}</td></tr>`).join('');
  return `<table class="hall"><tr><th>#</th><th>KEEPER</th><th>SCORE</th><th>YEARS</th><th>KEPT</th><th>ERRANDS</th><th>EGGS</th><th>RELICS</th><th>CONV</th><th>OUT</th></tr>${rows}</table>`;
}
/** Rotary initials: ↑↓ change the letter, ←→ move, Enter confirms (or click the arrows). Resolves the 3 letters. */
export function initials(container, onKeyHook) {
  const idx = [0, 0, 0];
  let pos = 0;
  container.innerHTML = `<div class="rot">${[0, 1, 2].map((i) => `<div class="slot" data-i="${i}"><button data-d="1">▲</button><b></b><button data-d="-1">▼</button></div>`).join('')}</div><div class="small" style="text-align:center;margin-top:8px">↑ ↓ letter · ← → slot · ENTER to carve it</div><div style="text-align:center;margin-top:10px"><button class="btn blue" id="iOk">CARVE <small>ENTER</small></button></div>`;
  const draw = () => container.querySelectorAll('.slot').forEach((el, i) => { el.querySelector('b').textContent = ROTARY[idx[i]]; el.classList.toggle('on', i === pos); });
  return new Promise((resolve) => {
    container.querySelectorAll('.slot button').forEach((b) => { b.onclick = () => { const i = +b.parentElement.dataset.i; pos = i; idx[i] = (idx[i] + (+b.dataset.d) + ROTARY.length) % ROTARY.length; draw(); }; });
    const done = () => { onKeyHook(null); resolve(idx.map((i) => ROTARY[i]).join('')); };
    container.querySelector('#iOk').onclick = done;
    onKeyHook((k) => {
      if (k === 'ArrowUp') idx[pos] = (idx[pos] + 1) % ROTARY.length;
      else if (k === 'ArrowDown') idx[pos] = (idx[pos] - 1 + ROTARY.length) % ROTARY.length;
      else if (k === 'ArrowLeft') pos = (pos + 2) % 3;
      else if (k === 'ArrowRight') pos = (pos + 1) % 3;
      else if (k === 'Enter') { done(); return; }
      draw();
    });
    draw();
  });
}
