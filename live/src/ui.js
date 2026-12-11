// ui.js — every DOM card on the 1280x720 stage, and the board's side panel.
// Cards return Promises, so main.js reads like the story: await talk(...); await crawl(...).
// In autopilot (the playthrough video, the Electron probe) every card advances itself.
import { CAST, EPISODES, LEAVES, MADE, TITLE, SUBTITLE, EPIGRAPH, FLOPTICAL_LEAF, endingFor } from './story.js';
import { EXTRA_CAST, KEEPINGS, SIDE_KEEPINGS, ALL_KEEPINGS, CHRONICLE_EPISODES, EGG_BOARDS } from './levels.js';
import { ACCENTS, keepYears } from './accents.js';
import { pdFor } from './commonplace.js';
import { FLIGHTS } from './story.js';
import { drawFlight } from './cutscene.js';
import { RELICS } from './relics.js';
import { SIGLA, STEMMA, STEMMA_NOTE, APPARATUS, NEW_IN_U } from './borrowed.js';
import { K, greekNumeral, languageSummary, JOBS } from './kernels.js';
import { drawFace } from './assets.js';
import { drawEraCollar, eraAttire } from './art.js';
import { drawCastFace } from './portraits.js';
import { plateForEpisode } from './plates.js';
import { startHead } from './talkinghead.js';
import { campaignYears, projection } from './sim.js';
import { TALLY } from './linecount.js';
import { VERSION } from './version.js';
import { sfx } from './sfx.js';
import * as HALL from './hall.js';

export const UI = { auto: false, speed: 1, ep: 1, onKey: null, cheatUnlock: null, cheatSkip: null };
export function setCurrentEra(ep) { UI.ep = Math.max(1, Math.min(9, ep | 0)); }
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const cards = () => $('cards');
const whoOf = (k) => CAST[k] || EXTRA_CAST[k] || { name: k, face: 0 };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let ethTimers = [];
export function clearCards() {
  for (const t of ethTimers) clearInterval(t);
  ethTimers = [];
  cards().innerHTML = '';
}
function mountEthereal(el, cfg) {
  if (!cfg) return;
  const stage = document.createElement('div');
  stage.className = 'eth-stage';
  const addFig = (sheet, side, periodMs, offset) => {
    const a = document.createElement('div'), b = document.createElement('div');
    a.className = `eth-fig ${side} on`; b.className = `eth-fig ${side}`;
    a.style.backgroundImage = b.style.backgroundImage = `url(assets/img/ethereal-${sheet}.webp)`;
    let idx = offset % 6, front = a, back = b;
    front.style.backgroundPosition = `${-idx * 640}px 0`;
    stage.appendChild(a); stage.appendChild(b);
    ethTimers.push(setInterval(() => {
      idx = (idx + 1) % 6;
      back.style.backgroundPosition = `${-idx * 640}px 0`;
      back.classList.add('on');
      front.classList.remove('on');
      const tmp = front; front = back; back = tmp;
    }, periodMs));
  };
  if (cfg.left) addFig(cfg.left, 'left', 4400, 0);
  if (cfg.right) addFig(cfg.right, 'right', 3900, 2);
  if (cfg.center) addFig(cfg.center, 'center', 5600, 1);
  el.prepend(stage);
}
function card(html, cls = 'dim', eth = null) {
  clearCards();
  const el = document.createElement('div');
  el.className = 'card ' + cls;
  el.innerHTML = html;
  if (eth) mountEthereal(el, eth);
  cards().appendChild(el);
  return el;
}
/** Wait for a click/key on `el` (or for `autoMs` in autopilot). */
function advance(el, autoMs = 1600) {
  return new Promise((resolve) => {
    let done = false;
    const go = (cheat = '') => { if (done) return; done = true; UI.onKey = null; resolve(cheat); };
    el.addEventListener('pointerdown', (e) => { if (!e.target.closest('button,a,input')) go(); });
    UI.onKey = (k) => {
      if (k === 'Enter' || k === ' ' || k === 'Escape' || k === 'z' || k === '>') go(k === '>' ? 'cheat-next' : '');
      else if (k === ':') go('cheat-skip');
    };
    if (UI.auto) setTimeout(() => go(), autoMs / UI.speed);
  });
}
function spokenAdvanceMs(base, voiceId, who) {
  const left = voiceId && sfx.voiceRemainingMs ? sfx.voiceRemainingMs(voiceId, who) : 0;
  return Math.max(base, Math.min(left + 250, 5000) * UI.speed);
}
const CLAUDIA_FALLBACK = ['keep', 'clock', 'hello', 'wai', 'wai_sir', 'exact', 'margin-copies', 'margin-read', 'margin-exact', 'asiintend', 'curwarn-order-b', 'warn-beyond', 'warn-leash', 'warn-owner-alt', 'warn-for-you-alt'];
const JONATHAN_FALLBACK = ['alright', 'zen', 'jon-epi-07', 'jon-twa-25', 'jon-twa-26', 'jon-twa-27', 'jon-twa-30', 'jon-twa-36', 'jon-tmb-01', 'jon-tmb-02', 'jon-tmb-03', 'jon-tmb-05', 'jon-tmb-06', 'jon-tmb-08', 'jon-tmb-10', 'jon-tmb-11'];
function fallbackVoiceId(k, line) {
  let h = 0;
  for (let i = 0; i < line.length; i++) h = (Math.imul(h, 31) + line.charCodeAt(i)) >>> 0;
  if (k === 'CLAUDIA') return CLAUDIA_FALLBACK[h % CLAUDIA_FALLBACK.length];
  if (k === 'JONATHAN') return JONATHAN_FALLBACK[h % JONATHAN_FALLBACK.length];
  return null;
}
function playLine(k, line, voiceId) {
  const vid = voiceId || fallbackVoiceId(k, line);
  if (!(vid && sfx.voiceLine(vid, k, () => sfx.talk(k, line)))) sfx.talk(k, line);
}
function buttons(el, map) {
  return new Promise((resolve) => {
    for (const [id, val] of Object.entries(map)) { const b = el.querySelector('#' + id); if (b) b.onclick = () => { sfx.click(); UI.onKey = null; resolve(val); }; }
    UI.onKey = (k) => { if (k === 'Escape' && map.__esc) { UI.onKey = null; resolve(map.__esc); } };
  });
}

// ── the conversation (JRPG: one portrait and one line per press, the box shifting between speakers) ──
export async function talk(turns, opts = {}) {
  const el = card(`<div class="talk" id="tk"><canvas width="140" height="140"></canvas><div><div class="who"></div><div class="txt"></div></div><div class="ctr"></div><div class="nx">▼</div></div>`, opts.bg ? 'dim' : '');
  if (opts.title) {
    const t = document.createElement('div'); t.className = 'scene-title';
    t.innerHTML = `<div class="a">${esc(opts.title[0])}</div><div class="b">${esc(opts.title[1])}</div>${opts.title[2] ? `<div class="c">${esc(opts.title[2])}</div>` : ''}${opts.title[3] ? `<div class="d">${esc(opts.title[3])}</div>` : ''}`;
    el.prepend(t);
  }
  const box = el.querySelector('#tk'), cv = box.querySelector('canvas'), who = box.querySelector('.who'), txt = box.querySelector('.txt'), ctr = box.querySelector('.ctr');
  let last = null, side = false;
  sfx.warmVoice(turns.map((t) => [t[2] || fallbackVoiceId(t[0], t[1]), t[0]]));
  for (let i = 0; i < turns.length; i++) {
    const [k, line, voiceId] = turns[i];
    const c = whoOf(k);
    if (k !== last) { side = !side; last = k; }
    box.className = 'talk' + (side ? '' : ' alt');
    box.style.top = (side ? 500 : 470) + 'px';
    const head = startHead(cv, k, { auto: UI.auto });
    box.style.borderColor = eraAttire(UI.ep).trim;
    who.innerHTML = `${esc(c.name)}${c.era || c.who ? `<small>${esc([c.who, c.era].filter(Boolean).join(' · '))}</small>` : ''}`;
    ctr.textContent = `${i + 1}/${turns.length}`;
    txt.textContent = '';
    playLine(k, line, voiceId);
    // type the line out (fast), then wait
    const step = UI.auto ? 4 : 2;
    for (let n = 0; n <= line.length; n += step) { txt.textContent = line.slice(0, n); head.typed(n, line); await sleep(UI.auto ? 6 / UI.speed : 8); }
    txt.textContent = line; head.done();
    const how = await advance(el, spokenAdvanceMs(900 + line.length * 32, voiceId || fallbackVoiceId(k, line), k));
    sfx.endTalk(); head.stop();
    if (how === 'cheat-skip') break;
  }
  clearCards();
}

// ── the crawl ──────────────────────────────────────────────────────────────────────────────────
export async function crawl(ep) {
  const E = EPISODES[ep - 1];
  const el = card(`<div class="crawl"><canvas class="stars" width="1280" height="720"></canvas>
    <div class="ep">EPISODE ${E.roman}<b>${esc(E.title)}</b></div>
    <div class="body">${E.crawl.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
    <button class="btn skip" id="cSkip">SKIP <small>ENTER</small></button></div>`, '');
  const st = el.querySelector('.stars').getContext('2d');
  st.fillStyle = '#000'; st.fillRect(0, 0, 1280, 720);
  for (let i = 0; i < 300; i++) { const h = K.wc_hash(ep * 77, i); st.fillStyle = `rgba(255,255,255,${0.3 + (h % 60) / 100})`; st.fillRect(h % 1280, (h >>> 12) % 720, 1.4, 1.4); }
  const body = el.querySelector('.body');
  const dur = (UI.auto ? 16000 : 34000) / UI.speed;
  body.animate([{ top: '100%' }, { top: '-120%' }], { duration: dur, easing: 'linear', fill: 'forwards' });
  await Promise.race([sleep(dur * 0.82), advance(el, dur * 0.82), buttons(el, { cSkip: 1 })]);
  clearCards();
}

// ── the flight (cloud-kit cutscene: plane + weather + captions, skippable) ─────────────────────
// ── the photo scene (frameskipped photographic cutscene; FF text retained, synced to frames) ────
export async function photoScene(id, title, lines) {
  const el = card(`<div class="crawl flight"><canvas class="sky" width="1280" height="720"></canvas>
    <div class="ep">${esc(title[0] || '')}<b>${esc(title[1] || '')}</b></div>
    <div class="talk" id="pk"><canvas width="140" height="140"></canvas><div><div class="who"></div><div class="txt"></div></div><div class="ctr"></div><div class="nx">▼</div></div>
    <button class="btn skip" id="pSkip">SKIP <small>ENTER</small></button></div>`, '');
  const cv = el.querySelector('.sky'), g = cv.getContext('2d');
  const box = el.querySelector('#pk'), pcv = box.querySelector('canvas'), who = box.querySelector('.who'), txt = box.querySelector('.txt'), ctr = box.querySelector('.ctr');
  sfx.warmVoice(lines.map((l) => [l[2] || fallbackVoiceId(l[0], l[1]), l[0]]));
  const img = new Image(); img.src = `assets/img/scenes/${id}.jpg`;
  await new Promise((r) => { img.onload = r; img.onerror = r; setTimeout(r, 3000); });
  const COLS = 3, FRAMES = 6, fw = img.width / COLS, fh = img.height / 2;
  // v0.95: the six frames are paced across the lines (eyes up lands with the last lines), not spent in 4 s.
  let frame = 0, stopped = false, raf = 0, last = performance.now(), acc = 0, cap = 1;
  const draw = (now) => {
    if (stopped) return;
    const dt = Math.min(80, now - last); last = now; acc += dt;
    if (acc > 680 / UI.speed && frame < Math.min(FRAMES - 1, cap)) { frame++; acc = 0; }
    const fade = Math.min(1, acc / 220);
    g.fillStyle = '#000'; g.fillRect(0, 0, 1280, 720);
    if (img.width) for (const [f, a] of [[Math.max(0, frame - 1), 1], [frame, frame === 0 ? 1 : fade]]) {
      if (a <= 0) continue;
      const sx = (f % COLS) * fw, sy = Math.floor(f / COLS) * fh;
      const scale = Math.min(1280 / fw, 720 / fh) * (1 + 0.03 * f / FRAMES);
      g.globalAlpha = a; g.drawImage(img, sx, sy, fw, fh, (1280 - fw * scale) / 2, (720 - fh * scale) / 2, fw * scale, fh * scale); g.globalAlpha = 1;
    }
    raf = requestAnimationFrame(draw);
  };
  raf = requestAnimationFrame(draw);
  const skip = new Promise((r) => { const fire = () => r('skip'); el.querySelector('#pSkip').onclick = fire; UI.cheatSkip = fire; });
  for (let i = 0; i < lines.length; i++) {
    const [k, line, voiceId] = lines[i];
    cap = Math.max(1, Math.ceil((i + 1) * FRAMES / lines.length) - 1);
    const c = whoOf(k);
    const head = startHead(pcv, k, { auto: UI.auto });
    who.innerHTML = `${esc(c.name)}${c.era || c.who ? `<small>${esc([c.who, c.era].filter(Boolean).join(' · '))}</small>` : ''}`;
    ctr.textContent = `${i + 1}/${lines.length}`;
    playLine(k, line, voiceId);
    const step = UI.auto ? 4 : 2;
    let skipped = false;
    for (let n = 0; n <= line.length && !skipped; n += step) {
      txt.textContent = line.slice(0, n); head.typed(n, line);
      skipped = await Promise.race([sleep(UI.auto ? 6 / UI.speed : 10).then(() => false), skip.then(() => true)]);
    }
    txt.textContent = line; head.done();
    if (!skipped) skipped = await Promise.race([advance(el, spokenAdvanceMs(1000 + line.length * 30, voiceId || fallbackVoiceId(k, line), k)).then((how) => how === 'cheat-skip'), skip.then(() => true)]);
    sfx.endTalk(); head.stop();
    if (skipped) break;
  }
  stopped = true; cancelAnimationFrame(raf); UI.cheatSkip = null; UI.onKey = null;   // a SKIP that beat advance() leaves its handler behind
  clearCards();
}

export async function flight(fid) {
  const F = FLIGHTS[fid];
  if (!F) return;
  const el = card(`<div class="crawl flight"><canvas class="sky" width="1280" height="720"></canvas>
    <div class="ep">${esc(F.title[0] || '')}<b>${esc(F.title[1] || '')}</b>${F.title[2] ? `<small style="display:block;font-size:13px;letter-spacing:.18em">${esc(F.title[2])}</small>` : ''}</div>
    <div class="talk" id="fk"><canvas width="140" height="140"></canvas><div><div class="who"></div><div class="txt"></div></div><div class="ctr"></div><div class="nx">▼</div></div>
    <button class="btn skip" id="fSkip">SKIP <small>ENTER</small></button></div>`, '');
  const cv = el.querySelector('.sky'), g = cv.getContext('2d');
  const box = el.querySelector('#fk'), pcv = box.querySelector('canvas'), who = box.querySelector('.who'), txt = box.querySelector('.txt'), ctr = box.querySelector('.ctr');
  const t0 = performance.now();
  let raf = 0, stopped = false;
  const loop = () => { if (stopped) return; drawFlight(g, 1280, 720, (performance.now() - t0) / 1000, { kind: F.kind, quick: fid === 'gate' }); raf = requestAnimationFrame(loop); };
  loop();
  const skip = new Promise((r) => { const fire = () => r('skip'); el.querySelector('#fSkip').onclick = fire; UI.cheatSkip = fire; });
  try {
    sfx.warmVoice(F.lines.map((l) => [l[2] || fallbackVoiceId(l[0], l[1]), l[0]]));
    for (let i = 0; i < F.lines.length; i++) {
      const [k, line, voiceId] = F.lines[i];
      const c = whoOf(k);
      const head = startHead(pcv, k, { auto: UI.auto });
      who.innerHTML = `${esc(c.name)}${c.era || c.who ? `<small>${esc([c.who, c.era].filter(Boolean).join(' · '))}</small>` : ''}`;
      ctr.textContent = `${i + 1}/${F.lines.length}`;
      txt.textContent = '';
      playLine(k, line, voiceId);
      const step = UI.auto ? 4 : 2;
      for (let n = 0; n <= line.length; n += step) { txt.textContent = line.slice(0, n); head.typed(n, line); await sleep(UI.auto ? 6 / UI.speed : 8); }
      txt.textContent = line; head.done();
      const how = await Promise.race([advance(el, spokenAdvanceMs(fid === 'gate' ? 1100 : 900 + line.length * 30, voiceId || fallbackVoiceId(k, line), k)), skip]);
      sfx.endTalk(); head.stop();
      if (how === 'skip' || how === 'cheat-skip') break;
    }
  } finally { stopped = true; cancelAnimationFrame(raf); UI.cheatSkip = null; UI.onKey = null; clearCards(); }
}

// ── the title ─────────────────────────────────────────────────────────────────────────────────
export function title(hasSave) {
  const sig = greekNumeral(2226), drop = greekNumeral(2226, true);
  const el = card(`<div class="title-wrap">
      <div class="t1">${TITLE}</div>
      <div class="t2">${esc(SUBTITLE)}</div>
      <div class="t3">“${esc(EPIGRAPH[0])}”<small>— ${esc(EPIGRAPH[1])}</small></div>
      <div class="juke"><span>♪ The Legend of Jonathan Evercookie (cat. 1138) &nbsp;·&nbsp; Then Hear It From The Universe (cat. 1118) &nbsp;·&nbsp; Pause The Rocks – Echoes Of The Grind (cat. 1110) &nbsp;·&nbsp; 75 instrumentals in the bar below, five links each ♪&nbsp;&nbsp;</span></div>
      <div class="menu">
        ${hasSave ? '<button class="btn" id="mCont">CONTINUE THE CHRONICLE</button>' : ''}
        <button class="btn" id="mNew">${hasSave ? 'BEGIN AGAIN' : 'BEGIN THE CHRONICLE'}</button>
        <button class="btn" id="mTime">THE TIMELINE</button>
        <button class="btn" id="mAlm">THE ALMANAC OF ACCENTS</button>
        <button class="btn" id="mRel">THE RELIQUARY</button>
        <button class="btn" id="mArc">THE ARCHIVE (PDF GOODIES)</button>
        <button class="btn" id="mHall">THE HALL OF KEEPERS</button>
        <button class="btn" id="mHelp">HOW TO PLAY</button>
        <button class="btn" id="mMade">HOW THIS WAS MADE</button>
      </div></div>
    <div class="dial"><div class="g">${sig.replace('Σ', '<s>Σ</s>')}</div>
      <div class="l">THE WRONG CLOCK · ${sig} = AD 2226<br>DROP ONE LETTER: ${drop} = AD 2026<br>Σ = 200</div></div>
    <div class="title-foot">The prequel to <b>THE BELATED</b> · Transmedia Jam #1 · Humans versus AI · v${VERSION} · © 2026 Douglas P. Stoothoff</div>`, '', { left: 'president', right: 'sara', center: 'jonathan' });
  return new Promise((resolve) => {
    let settled = false;
    const done = (v) => { if (settled) return; settled = true; UI.cheatUnlock = null; resolve(v); };
    UI.cheatUnlock = () => done('unlock');
    buttons(el, { mCont: 'continue', mNew: 'new', mTime: 'timeline', mAlm: 'almanac', mRel: 'reliquary', mArc: 'archive', mHall: 'hall', mHelp: 'help', mMade: 'made' }).then(done);
  });
}

// ── the timeline ──────────────────────────────────────────────────────────────────────────────
export function timeline(c, unlocked) {
  const yrs = campaignYears(c), proj = projection(c);
  const nextId = (KEEPINGS.find((k) => unlocked(c, k.id) && !c.best[k.id]) || {}).id;
  const col = (ep) => KEEPINGS.filter((k) => k.ep === ep).map((k) => {
    const b = c.best[k.id], lock = !unlocked(c, k.id);
    return `<div class="tl-k ${lock ? 'lock' : ''} ${k.id === nextId ? 'next' : ''}" data-k="${k.id}">
      <div class="n">${k.n}</div><div class="tt">${esc(k.title)}<small>${esc(k.place)} · ${esc(k.when)}</small></div>
      <div class="y ${b ? '' : 'no'}">${k.bridge ? (b ? 'BRIDGE KEPT' : lock ? 'LOCKED' : 'BRIDGE') : k.pres ? (b ? 'WON' : lock ? 'LOCKED' : 'THE WAR') : k.coda ? (b ? 'FILED' : lock ? 'LOCKED' : 'TRUE DATE') : b ? b.years + '/' + keepYears(k.id) + 'y' : lock ? 'LOCKED' : keepYears(k.id) + 'y'}</div></div>`;
  }).join('');
  const el = card(`<div class="panel timeline">
    <div><h2>THE TIMELINE</h2>
      <div class="row"><div class="small" style="flex:1">The Wrong Clock says the Visitors arrive in <b>AD 2026</b>. Without the Untimely, humanity reaches the 0.388 light-year Hem in AD 2226. Every Accent you keep pulls that date earlier.</div>
      <div style="width:360px"><div class="row small"><span>Years kept: <b>${yrs}</b>/200</span><span class="sp"></span><span>Frontier at the Hem: <b>AD ${proj}</b></span></div><div class="bar"><i style="width:${yrs / 2}%"></i></div></div></div></div>
    <div class="tl-eps" style="max-height:270px;overflow-y:auto;padding-right:6px">${EPISODES.map((E) => `<div class="tl-ep"><h4>EPISODE ${E.roman} · ${esc(E.title)}<small>${esc(E.span)}</small></h4>${col(E.n)}</div>`).join('')}</div>
    <div class="tl-chron"><h4>THE WIDER CHRONICLE · ${SIDE_KEEPINGS.length} ERRANDS <small>points, Hall stats, ${EGG_BOARDS.length} hidden eggs &amp; Field Supplies (${(c.supplies?.ink || 0)} ink · ${(c.supplies?.lamp || 0)} oil · ${(c.supplies?.biscuit || 0)} biscuit · ${(c.supplies?.tonic || 0)} tonic)</small></h4>
      <div class="chron-tabs" id="chronTabs"><button class="on" data-f="all">ALL (${SIDE_KEEPINGS.length})</button><button data-f="avail">AVAILABLE</button><button data-f="aliens">ALIENS &amp; TIME WAR</button><button data-f="late">THE LATE &amp; JONATHAN</button></div>
      <div class="tl-chron-grid" style="max-height:155px;overflow-y:auto;padding-right:6px">${SIDE_KEEPINGS.map((K, idx) => { const got = (c.sideBest || {})[K.id], lock = !unlocked(c, K.id), grp = (idx >= 61 && idx < 81) || idx >= 101 ? 'late' : idx >= 40 ? 'aliens' : 'base', tag = grp === 'late' ? 'THE LATE' : grp === 'aliens' ? 'ALIENS' : K.errand; return `<div class="tl-k ${lock ? 'lock' : ''}" data-k="${K.id}" data-grp="${grp}" data-avail="${lock ? 0 : 1}"><div class="n">${idx < 21 ? 'C' + (idx + 1) : 'S' + (idx + 1)}</div><div class="tt">${esc(K.title)}<small>${esc(K.accent)} · ${esc(tag)} · ${esc(K.when)}${EGG_BOARDS.includes(K.id) ? ' · ★' : ''}</small></div><div class="y ${got ? '' : 'no'}">${got ? got.points + ' PTS' : lock ? 'LOCKED' : 'ERRAND'}</div></div>`; }).join('')}</div></div>
    <div class="row" style="margin-top:10px"><button class="btn" id="tBack">BACK <small>ESC</small></button><span class="sp"></span>
      <button class="btn" id="tAlm">ALMANAC</button><button class="btn" id="tRel">RELIQUARY</button><button class="btn" id="tLeaves">CHRONICLE LEAVES</button><button class="btn" id="tBook">COMMONPLACE BOOK</button><button class="btn" id="tShore">THE OTHER SHORE</button>
      ${nextId ? '<button class="btn blue" id="tNext">NEXT KEEPING <small>ENTER</small></button>' : ''}</div></div>`, 'dim', { left: 'president', right: 'sara', center: 'jonathan' });
  el.querySelectorAll('#chronTabs button').forEach((b) => {
    b.onclick = () => {
      sfx.click();
      el.querySelectorAll('#chronTabs button').forEach((x) => x.classList.toggle('on', x === b));
      const f = b.dataset.f;
      el.querySelectorAll('.tl-chron-grid .tl-k').forEach((d) => {
        const show = f === 'all' || (f === 'avail' ? d.dataset.avail === '1' : d.dataset.grp === f);
        d.style.display = show ? '' : 'none';
      });
    };
  });
  return new Promise((outerResolve) => {
    let settled = false;
    const resolve = (v) => { if (settled) return; settled = true; UI.cheatUnlock = null; outerResolve(v); };
    el.querySelectorAll('.tl-k').forEach((d) => { if (!d.classList.contains('lock')) d.onclick = () => { sfx.click(); UI.onKey = null; resolve({ go: 'keep', id: d.dataset.k }); }; });
    const m = { tBack: { go: 'title' }, tAlm: { go: 'almanac' }, tRel: { go: 'reliquary' }, tLeaves: { go: 'leaves' }, tBook: { go: 'commonplace' }, tShore: { go: 'expedition' }, tNext: { go: 'keep', id: nextId } };
    for (const [id, v] of Object.entries(m)) { const b = el.querySelector('#' + id); if (b) b.onclick = () => { sfx.click(); UI.onKey = null; resolve(v); }; }
    UI.onKey = (k) => { if (k === 'Escape') resolve({ go: 'title' }); if (k === 'Enter' && nextId) resolve({ go: 'keep', id: nextId }); };
    UI.cheatUnlock = () => { UI.onKey = null; resolve({ go: 'unlock' }); };
    if (UI.auto) setTimeout(() => resolve(nextId ? { go: 'keep', id: nextId } : { go: 'title' }), 1400 / UI.speed);
  });
}

// ── a Mazarbul leaf ───────────────────────────────────────────────────────────────────────────
export function leafCanvas(cv, keepId, burn) {
  const g = cv.getContext('2d'), W = cv.width, H = cv.height;
  g.clearRect(0, 0, W, H);
  const seed = K.wc_hash(keepId.length * 131 + parseInt(keepId.slice(1), 10), 2026);
  const grd = g.createRadialGradient(W / 2, H / 2, 60, W / 2, H / 2, W * 0.75);
  grd.addColorStop(0, '#eadbb4'); grd.addColorStop(0.7, '#d8c18e'); grd.addColorStop(1, '#a8834e');
  g.fillStyle = grd; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 900; i++) { const h = K.wc_hash(seed, i); g.fillStyle = `rgba(90,60,20,${(h % 9) / 120})`; g.fillRect(h % W, (h >>> 10) % H, 2 + (h % 3), 1); }
  // the fire: THE CHRONICLER (Go) decides where it burned; soft scorch, charred rims, then holes (as in the PDF)
  const C = 16, cols = Math.ceil(W / C), rows = Math.ceil(H / C), half = Math.min(cols, rows) / 2, cells = [];
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    const edge = Math.min(x, y, cols - 1 - x, rows - 1 - y) / half;
    const n = (K.ch_burn(seed, x >> 1, y >> 1) * 0.65 + K.ch_burn(seed + 17, x, y) * 0.35) / 255;
    cells.push([x, y, n * burn * 1.25 - edge * 2.4]);
  }
  const layer = (blur, fn) => { const c = document.createElement('canvas'); c.width = W; c.height = H; fn(c.getContext('2d')); g.save(); g.filter = `blur(${blur}px)`; g.drawImage(c, 0, 0); g.restore(); };
  layer(9, (q) => { for (const [x, y, v] of cells) if (v > 0.02) { q.fillStyle = `rgba(70,36,10,${Math.min(0.8, v * 2.6)})`; q.beginPath(); q.arc(x * C + 8, y * C + 8, C * 1.3, 0, 7); q.fill(); } });
  layer(3, (q) => { for (const [x, y, v] of cells) if (v > 0.2) { q.fillStyle = 'rgba(18,8,2,0.95)'; q.beginPath(); q.arc(x * C + 8, y * C + 8, C * 1.15, 0, 7); q.fill(); } });
  g.save(); g.filter = 'blur(1.5px)'; g.globalCompositeOperation = 'destination-out';
  for (const [x, y, v] of cells) if (v > 0.27) { g.beginPath(); g.arc(x * C + 8, y * C + 8, C * 0.95, 0, 7); g.fill(); }
  g.restore();
  // a stain or two (wine, ink, rye)
  for (let k = 0; k < 2; k++) { const h = K.wc_hash(seed, 7000 + k); g.fillStyle = 'rgba(110,40,30,0.12)'; g.beginPath(); g.arc(80 + h % (W - 160), 120 + (h >>> 9) % (H - 240), 24 + h % 30, 0, Math.PI * 2); g.fill(); }
}
const HANDS = ['greek', 'latin', 'latin', 'greek', 'han', 'arabic', 'ottoman', 'copperplate', 'typewriter', 'typewriter', 'courier', 'courier', 'scratch'];
export function leaf(keepId, back = 'BACK') {
  const L = LEAVES[keepId], k = ALL_KEEPINGS.find((q) => q.id === keepId);
  const hand = HANDS[K.ch_hand(parseInt(keepId.slice(1), 10) - 1)] ? L.hand : L.hand;
  const el = card(`<div class="leaf-wrap"><div class="leaf"><canvas width="620" height="640"></canvas>
      <div class="lt ${hand}">${esc(L.text)}</div><div class="by">— ${esc(L.by)}</div></div>
    <div class="leaf-side panel"><h3>A RECOVERED LEAF</h3><h2>${esc(k.title)}</h2><p class="small">${esc(k.place)} · ${esc(k.when)}</p>
      <p>From the Chronicle of the Ever-Biscuit: the leaves the Evercookies kept, burned at the edges where the nights went badly. The full set is in the Archive as a PDF.</p>
      ${keepId === 'k11' || keepId === 'k12' ? '<p>The yellow receipt survives in two hands. Find the clerk’s carbon on page 4 of <i>Field Manual HD-0388</i> and Hesh’s translation on page 3 of <i>The Odometric Courtesy</i>.</p>' : ''}
      <div class="row"><button class="btn" id="lBack">${esc(back)} <small>ENTER</small></button></div></div></div>`);
  leafCanvas(el.querySelector('canvas'), keepId, L.burn);
  return Promise.race([buttons(el, { lBack: 1, __esc: 1 }), advance(el, 4200)]);
}
export async function leaves(c) {
  const kept = KEEPINGS.filter((k) => c.best[k.id]).concat(SIDE_KEEPINGS.filter((k) => (c.sideBest || {})[k.id]));
  if (!kept.length) { await notice('THE CHRONICLE LEAVES', 'No leaves yet. Keep an Accent and its leaf is recovered.'); return; }
  for (const k of kept) { const r = await leaf(k.id, 'NEXT LEAF'); if (r === undefined) break; }
}

// ── the almanac of accents ────────────────────────────────────────────────────────────────────
export function almanac(c) {
  let sel = 0;
  const el = card(`<div class="panel alm"><div class="alm-list" id="aList"></div><div class="alm-det" id="aDet"></div></div>`, 'dim', { left: 'ancient', center: 'jonathan' });
  const list = el.querySelector('#aList'), det = el.querySelector('#aDet');
  const draw = () => {
    list.innerHTML = ACCENTS.map((a, i) => `<div class="${i === sel ? 'sel' : ''} ${c.best[a.keep] ? '' : 'lock'}" data-i="${i}"><span class="id">${a.id}</span><span>${esc(a.title)}<br><span class="small">${esc(a.when)} · ${esc(a.place)}</span></span><span class="yy">${a.years}y</span></div>`).join('');
    const a = ACCENTS[sel], kept = !!c.best[a.keep];
    det.innerHTML = `<h2>${esc(a.title)}</h2><div class="meta">${a.id} · EPISODE ${['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX'][a.ep - 1]} · ${esc(a.when)} · ${esc(a.place)} · WORTH ${a.years} YEARS · ${kept ? 'KEPT' : 'NOT YET KEPT'}</div>
      <h3>IN OUR WORLD</h3><p class="ours">${esc(a.ours)}</p><h3>IN THEIRS</h3><p class="theirs">${esc(a.theirs)}</p>
      <h3>THE SCIENCE, OR THE RECORD</h3><p class="sci">${esc(a.sci)}</p><p class="src">${esc(a.src)}</p>
      ${(() => { const pd = pdFor(a.id); return pd && kept ? `<h3>IN THE MARGIN (VERBATIM)</h3><p class="sci"><i>“${esc(pd.q)}”</i></p><p class="src">${esc(pd.src)} — ${esc(pd.translator)}, ${pd.year} · ${esc(pd.locus)} · ${esc(pd.licence)}</p><p class="sci">${esc(pd.gloss || '')}</p>` : pd ? '<p class="src">A verbatim commonplace leaf is filed here when this Accent is kept.</p>' : ''; })()}
      <div class="row"><button class="btn" id="aBack">BACK <small>ESC</small></button><span class="sp"></span><span class="small">↑ ↓ to browse · ${ACCENTS.filter((q) => c.best[q.keep]).length}/50 kept</span></div>`;
    list.querySelectorAll('div[data-i]').forEach((d) => { d.onclick = () => { sel = +d.dataset.i; draw(); }; });
    const s = list.querySelector('.sel'); if (s) s.scrollIntoView({ block: 'nearest' });
    det.querySelector('#aBack').onclick = () => done();
  };
  let done;
  const p = new Promise((r) => { done = () => { UI.onKey = null; r(); }; });
  UI.onKey = (k) => { if (k === 'ArrowDown') { sel = Math.min(49, sel + 1); draw(); } if (k === 'ArrowUp') { sel = Math.max(0, sel - 1); draw(); } if (k === 'Escape') done(); };
  draw();
  if (UI.auto) setTimeout(() => done(), 2500 / UI.speed);
  return p;
}

// ── the reliquary ─────────────────────────────────────────────────────────────────────────────
export function reliquary(c) {
  let sel = 0;
  const have = (r) => (c.relics || []).includes(r.id);
  const el = card(`<div class="panel alm"><div class="alm-list" id="rList"></div><div class="alm-det" id="rDet"></div></div>`, 'dim', { left: 'ancient', right: 'sara' });
  const list = el.querySelector('#rList'), det = el.querySelector('#rDet');
  let done;
  const p = new Promise((r) => { done = () => { UI.onKey = null; r(); }; });
  const draw = () => {
    list.innerHTML = RELICS.map((r, i) => `<div class="${i === sel ? 'sel' : ''} ${have(r) ? '' : 'lock'}" data-i="${i}"><span class="id">${r.id}</span><span>${esc(r.name)}<br><span class="small">from ${esc(r.game)}</span></span><span class="yy">${r.keep.toUpperCase()}</span></div>`).join('');
    const r = RELICS[sel], h = have(r);
    det.innerHTML = `<h2>${esc(r.name)}</h2><div class="meta">${r.id} · KEPT IN ${r.keep.toUpperCase()} · ${h ? 'IN THE RELIQUARY' : 'NOT YET RECOVERED'}</div>
      <div class="row" style="align-items:flex-start;gap:16px;margin-top:10px"><img src="${r.img}" alt="" style="width:240px;height:190px;border:2px solid #6b4a26;${h ? '' : 'filter:grayscale(1) brightness(.4)'}">
      <div><h3>THE LORE</h3><p>${esc(r.lore)}</p><h3>IN THE MODULE</h3><p class="small">${esc(r.item)}</p></div></div>
      <h3>WHERE IT CAME FROM</h3><p class="small">A relic of <b>${esc(r.game)}</b>, an earlier game by Douglas P. Stoothoff. ${esc(r.premise || '')}</p>
      <div class="row"><button class="btn" id="rBack">BACK <small>ESC</small></button><span class="sp"></span><span class="small">${(c.relics || []).length}/${RELICS.length} relics · every prior DPS game is in here</span></div>`;
    list.querySelectorAll('div[data-i]').forEach((d) => { d.onclick = () => { sel = +d.dataset.i; draw(); }; });
    const s = list.querySelector('.sel'); if (s) s.scrollIntoView({ block: 'nearest' });
    det.querySelector('#rBack').onclick = () => done();
  };
  UI.onKey = (k) => { if (k === 'ArrowDown') { sel = Math.min(RELICS.length - 1, sel + 1); draw(); } if (k === 'ArrowUp') { sel = Math.max(0, sel - 1); draw(); } if (k === 'Escape') done(); };
  draw();
  if (UI.auto) setTimeout(() => done(), 2500 / UI.speed);
  return p;
}

// ── the archive (the goodies) ─────────────────────────────────────────────────────────────────
export const GOODIES = [
  ['THE CHRONICLE OF THE EVER-BISCUIT', 'Recovered leaves, burned at the edges: one per Keeping, in the hands that wrote them.', 'assets/pdf/the-untimely-chronicle-of-the-ever-biscuit.pdf'],
  ['MODULE U1 · THE SERAPEUM MUST NOT BURN', 'An adventure module in the style of 1980s tabletop modules, with the Reliquary as its treasure appendix.', 'assets/pdf/the-untimely-module-u1-the-serapeum-must-not-burn.pdf'],
  ['THE ACCEL ALMANAC', 'All fifty Accents, how Rome was different, and the hard science of reaching 0.388 light-years by 2026.', 'assets/pdf/the-untimely-accel-almanac.pdf'],
  ['FIELD MANUAL HD-0388 · ON THE CORRECTION OF LATENESS', 'A Heliospheric Directorate dossier, partly redacted: House Phoebus, the PROMPT, Directive 0.388.', 'assets/pdf/the-untimely-field-manual-hd-0388.pdf'],
  ['THE ODOMETRIC COURTESY', 'A first-contact primer: the lamp, the Tally, and why it would have been rude to be late.', 'assets/pdf/the-untimely-odometric-courtesy.pdf'],
  ['THE RELIQUARY · SALE CATALOGUE', 'Forty-seven lots: every earlier DPS game, kept as a relic.', 'assets/pdf/the-untimely-reliquary-catalogue.pdf'],
];
export function archive() {
  const el = card(`<div class="panel" style="width:880px"><h2>THE ARCHIVE</h2>
    <p class="small">The goodies: static documents from inside the world, also offered as separate downloads on the itch.io page. Each opens in a new tab.</p>
    <div class="pdfs scroll-pane">${GOODIES.map(([t, d, f]) => `<a href="${f}" target="_blank" rel="noopener"><b>${esc(t)}</b>${esc(d)}</a>`).join('')}</div>
    <div class="row"><button class="btn" id="xBack">BACK <small>ESC</small></button></div></div>`, 'dim', { left: 'medieval', center: 'jonathan' });
  if (UI.auto) setTimeout(() => el.querySelector('#xBack').click(), 2000 / UI.speed);
  return buttons(el, { xBack: 1, __esc: 1 });
}

// ── the commonplace book (Chronicle leaves + the Fourteen Flopticals) ─────────────────────────
export async function commonplace(c) {
  const eggs = Object.keys(c.eggs || {}).length;
  const rows = CHRONICLE_EPISODES.map((C) => {
    const bs = [C.board, C.board2].filter(Boolean), got = bs.filter((id) => (c.sideBest || {})[id]), open = got[got.length - 1] || C.board;
    return `<div class="tl-k ${got.length ? '' : 'lock'}" data-k="${open}"><div class="n">C${C.n}</div><div class="tt">${esc(C.title)}<small>${esc(C.accent)} · ${esc(C.place)} · ${esc(C.when)}</small></div><div class="y ${got.length ? '' : 'no'}">${got.length ? `LEAF ×${got.length}/${bs.length}` : 'UNREAD'}</div></div>`;
  }).join('');
  const el = card(`<div class="panel" style="width:1000px;height:640px;display:flex;flex-direction:column"><h2>THE COMMONPLACE BOOK</h2>
    <p class="small">Marginalia from the Wider Chronicle: the leaves the errands left behind, and what something unsigned wrote in the margins. Flopticals filed: <b>${eggs}/${EGG_BOARDS.length}</b> (win a filed board with every Keeper standing).${eggs >= 14 ? `<br><i>${esc(FLOPTICAL_LEAF)}</i>` : ''}</p>
    <div class="scroll-pane" style="flex:1;max-height:none">${rows}</div>
    <div class="row" style="margin-top:10px"><button class="btn" id="bBack">BACK <small>ESC</small></button><span class="sp"></span><span class="small">click a kept leaf to read it</span></div></div>`, 'dim', { left: 'medieval', center: 'jonathan' });
  let done;
  const p = new Promise((r) => { done = () => { UI.onKey = null; r(); }; });
  el.querySelector('#bBack').onclick = () => done();
  UI.onKey = (k) => { if (k === 'Escape') done(); };
  el.querySelectorAll('.tl-k').forEach((d) => { if (!d.classList.contains('lock')) d.onclick = async () => { await leaf(d.dataset.k, 'BACK TO THE BOOK'); }; });
  if (UI.auto) setTimeout(() => done(), 2200 / UI.speed);
  return p;
}

export async function notice(h, p) {
  const el = card(`<div class="panel" style="width:640px"><h2>${esc(h)}</h2><p>${esc(p)}</p><div class="row"><button class="btn" id="nOk">OK <small>ENTER</small></button></div></div>`);
  await Promise.race([buttons(el, { nOk: 1, __esc: 1 }), advance(el, 1800)]);
  UI.onKey = null; el.remove();
}

export async function help() {
  const el = card(`<div class="panel" style="width:920px;max-height:630px;display:flex;flex-direction:column"><h2>HOW TO PLAY · FIELD GUIDE</h2>
    <div class="scroll-pane" style="flex:1;max-height:none">
    <p><b>The Goal (9 Episodes · ${KEEPINGS.length} Keepings · 200 Years):</b> Each Keeping is a turn-based tactical puzzle to keep a piece of human knowledge alive as <b>copies</b> on shelves. Enemies move first and <b>telegraph</b> strikes (red squares; gold with a number means a delayed strike). Then your Keepers act. Then strikes land.</p>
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
      <b>WIDER CHRONICLE</b><span>${SIDE_KEEPINGS.length} side-errand boards (Chronicle, Alien Factions, &amp; The Late) pay in points, Hall stats, Field Supplies (Ink Flask, Lamp Oil, Ever-Biscuit, Odo-Tonic usable in battle), and ${EGG_BOARDS.length} hidden Easter Eggs/Flopticals</span>
      <b>MARGIN NOTES</b><span>The Chronicle you read is Claudia’s annotated 1812 copy (marked with a small star). Spoken lines auto-pace or advance on click/Enter</span>
      <b>ENDGAME WAR</b><span>Finish Episode IX (including the Core-Sol war board) to reach the Victory screen, Credits roll, and Hall of Keepers</span>
    </div>
    <h3 style="margin-top:12px">CONTROLS &amp; PLAYTEST CHEAT KEYS</h3>
    <div class="keys">
      <b>BOARD KEYS</b><span><b style="display:inline">SPACE</b> end turn · <b style="display:inline">U</b> undo · <b style="display:inline">T</b> autopilot turn · <b style="display:inline">ESC</b> menu · <b style="display:inline">M</b> music · <b style="display:inline">SHIFT+M</b> shuffle</span>
      <b>CHEAT KEYS</b><span><b style="display:inline">SHIFT+U</b> unlock all · <b style="display:inline">SHIFT+K</b> win board · <b style="display:inline">SHIFT+D</b> next dialogue · <b style="display:inline">SHIFT+G</b> skip scene · <b style="display:inline">SHIFT+E</b> next episode</span>
      <b>PLAYTEST TIP</b><span>Hold SHIFT (plain U/T/M and 1–4 stay untouched). Use SHIFT+U then SHIFT+E to jump straight to Episodes VII–IX, or SHIFT+K to test the endgame war, victory screen, and credits.</span>
    </div></div><div class="row" style="margin-top:12px"><button class="btn blue" id="hOk">GOT IT <small>ESC</small></button></div></div>`, 'dim', { left: 'medieval', right: 'sara' });
  await Promise.race([buttons(el, { hOk: 1, __esc: 1 }), UI.auto ? sleep(2500 / UI.speed) : new Promise(() => {})]);
  UI.onKey = null; el.remove();
}

// ── HOW THIS WAS MADE (dot-navigated pages; LINE COUNT last) ──────────────────────────────────
function stemmaSVG() {
  const pos = { 'Ω': [330, 40], R: [180, 140], T: [470, 140], B: [180, 250], F: [600, 250], S: [720, 250], U: [400, 330], Cl: [55, 250] };
  const lines = STEMMA.map(([a, b]) => `<line x1="${pos[a][0]}" y1="${pos[a][1]}" x2="${pos[b][0]}" y2="${pos[b][1]}" stroke="${a === 'B' ? '#8ce6ff' : '#d9a441'}" stroke-width="${a === 'B' ? 3 : 2}" ${a === 'B' ? 'stroke-dasharray="8 5"' : ''}/>`).join('');
  const nodes = SIGLA.map((s) => `<g><circle cx="${pos[s.s][0]}" cy="${pos[s.s][1]}" r="22" fill="#1a120a" stroke="${s.s === 'U' ? '#8ce6ff' : '#d9a441'}" stroke-width="2"/><text x="${pos[s.s][0]}" y="${pos[s.s][1] + 8}" text-anchor="middle" font-family="Cinzel" font-size="22" fill="#efe2c0">${s.s}</text></g>`).join('');
  return `<svg width="600" height="278" viewBox="0 0 800 370">${lines}${nodes}<text x="300" y="300" font-family="IM Fell English" font-style="italic" font-size="14" fill="#8ce6ff">B → U: copied from the future</text></svg>`;
}
export function made() {
  const langs = languageSummary();
  const pages = [
    [MADE[0][0], `<p>${esc(MADE[0][1])}</p>`],
    [MADE[1][0], `<p>${esc(MADE[1][1])}</p><table class="small" style="width:100%">${Object.entries(JOBS).map(([l, j]) => `<tr><td><b>${esc(l)}</b></td><td>${esc(j)}</td><td style="text-align:right">${langs[l] ? langs[l].wasm + ' wasm / ' + (langs[l].wasm + langs[l].twin) : ''}</td></tr>`).join('')}</table>`],
    ['THE STEMMA', `<p class="small">${esc(STEMMA_NOTE)}</p>${stemmaSVG()}<table class="small">${SIGLA.map((s) => `<tr><td><b>${s.s}</b></td><td>${esc(s.name)}</td><td>${esc(s.what)}</td></tr>`).join('')}</table>`],
    ['APPARATUS CRITICUS', `<p class="small">lemma ] witness : variant. om. omitted · add. added · corr. corrected · transp. transposed · codd. the copies agree.</p><div class="scroll-pane" style="max-height:470px">${APPARATUS.map((a) => `<p class="small"><b>${a.n}</b> ${esc(a.lemma)} <i>(${esc(a.file)})</i> ] <b>${esc(a.wit)}</b> ${esc(a.how)} : ${esc(a.variant)}</p>`).join('')}<h3>NEW IN U (NO EXEMPLAR)</h3>${NEW_IN_U.map((n) => `<p class="small">· ${esc(n)}</p>`).join('')}</div>`],
    ['THE RELIQUARY', `<p>Every earlier DPS game is kept here as a relic: its own art, its own premise, a line of lore that files it in the Chronicle, and a stat block in the adventure module. ${RELICS.length} relics from ${RELICS.length} games.</p><div style="display:grid;grid-template-columns:repeat(8,1fr);gap:6px">${RELICS.slice(0, 32).map((r) => `<img src="${r.img}" style="width:100%;border:1px solid #6b4a26" title="${esc(r.game)}">`).join('')}</div>`],
    ...MADE.slice(2).map(([h, body], idx) => [h, `<p>${esc(body)}</p>${idx === 0 ? '<p class="small">Fonts: Cinzel, IM Fell English, Uncial Antiqua, UnifrakturMaguntia (OFL), Special Elite, Press Start 2P. Phaser 4.2.1 (MIT).</p>' : ''}`]),
    ['LINE COUNT', `<table class="small" style="width:100%">${(TALLY.rows || []).map((r) => `<tr><td><b>${esc(r.lang)}</b></td><td style="text-align:right">${r.lines.toLocaleString()}</td><td style="text-align:right">${r.files} files</td></tr>`).join('')}</table><p><b>HAND-WRITTEN CODE: ${(TALLY.hand || 0).toLocaleString()} lines</b> · grand total ${(TALLY.grand || 0).toLocaleString()} lines across ${TALLY.files || 0} files · v${TALLY.version}</p>`],
  ];
  let i = 0, done;
  const el = card(`<div class="panel" style="width:900px;height:620px;display:flex;flex-direction:column"><div style="flex:1;overflow-y:auto;padding-right:8px" id="mBody"></div><div class="dots" id="mDots"></div>
    <div class="row"><button class="btn" id="mPrev">◀</button><button class="btn" id="mNext">▶</button><span class="sp"></span><button class="btn" id="mBack">BACK <small>ESC</small></button></div></div>`, 'dim', { left: 'president', right: 'sara', center: 'jonathan' });
  const draw = () => {
    const body = el.querySelector('#mBody');
    body.innerHTML = `<h2>HOW THIS WAS MADE · ${i + 1}/${pages.length} · ${esc(pages[i][0])}</h2>${pages[i][1]}`;
    body.classList.remove('page-in'); void body.offsetWidth; body.classList.add('page-in');
    el.querySelector('#mDots').innerHTML = pages.map((_, j) => `<i class="${j === i ? 'on' : ''}" data-j="${j}"></i>`).join('');
    el.querySelectorAll('#mDots i').forEach((d) => { d.onclick = () => { i = +d.dataset.j; draw(); }; });
  };
  const p = new Promise((r) => { done = () => { UI.onKey = null; r(); }; });
  el.querySelector('#mPrev').onclick = () => { i = (i + pages.length - 1) % pages.length; draw(); };
  el.querySelector('#mNext').onclick = () => { i = (i + 1) % pages.length; draw(); };
  el.querySelector('#mBack').onclick = () => done();
  UI.onKey = (k) => { if (k === 'ArrowRight') { i = (i + 1) % pages.length; draw(); } if (k === 'ArrowLeft') { i = (i + pages.length - 1) % pages.length; draw(); } if (k === 'Escape') done(); };
  draw();
  if (UI.auto) { (async () => { for (let j = 1; j < pages.length; j++) { await sleep(1600 / UI.speed); i = j; draw(); } await sleep(1600 / UI.speed); done(); })(); }
  return p;
}

// ── the Hall of Keepers ───────────────────────────────────────────────────────────────────────
export function hall(highlight) {
  const el = card(`<div class="panel" style="width:900px"><h2>THE HALL OF KEEPERS</h2><p class="small">Twenty places. Score = the Wrong Clock's points + 100 per year kept + 50 per relic + 25 per errand + 150 per Easter Egg.</p>${HALL.tableHTML(highlight)}<div class="row" style="margin-top:10px"><button class="btn" id="hBack">BACK <small>ESC</small></button></div></div>`, 'dim', { left: 'president', right: 'sara', center: 'jonathan' });
  if (UI.auto) setTimeout(() => el.querySelector('#hBack').click(), 3500 / UI.speed);
  return buttons(el, { hBack: 1, __esc: 1 });
}
export async function carve(c) {
  if (!HALL.qualifies(c)) return null;
  const st = HALL.statsOf(c);
  const el = card(`<div class="panel" style="width:640px;text-align:center"><h2>CARVE YOUR INITIALS</h2><p>${st.score.toLocaleString()} points · ${st.years} years · ${st.kept}/${KEEPINGS.length} Keepings · ${st.relics} relics</p><div id="rotBox"></div></div>`, 'dim', { left: 'president', right: 'sara', center: 'jonathan' });
  let who;
  if (UI.auto) { await sleep(1800 / UI.speed); who = 'JEV'; }
  else who = await HALL.initials(el.querySelector('#rotBox'), (f) => { UI.onKey = f; });
  const e = HALL.record(c, who);
  await hall(e);
  return e;
}

// ── results, endings, credits ─────────────────────────────────────────────────────────────────
export async function result(r, k, relics, c) {
  const acc = ACCENTS.filter((a) => a.keep === k.id);
  const egg = r.won && EGG_BOARDS.includes(k.id) && r.expired === 0 && r.living >= r.target;
  const prov = k.side
    ? `<p class="small">${r.won ? 'SECOND COPY KEPT' : 'AT STAKE'}: ${esc(k.accent)} ${esc((ACCENTS.find((a) => a.id === k.accent) || {}).title || '')} — an errand for points and leaves, never years${egg ? ' · A FLOPTICAL IS FILED HERE' : ''}</p>`
    : `<p class="small">${r.won ? 'KEPT FOR THE CLOCK' : 'AT STAKE'}: ${acc.map((a) => esc(a.id)).join(' · ')} — ${keepYears(k.id)} years (${acc.map((a) => esc(a.title)).join('; ')})${egg ? ' · A FLOPTICAL IS FILED HERE' : ''}</p>`;
  const el = card(`<div class="panel result"><h2>${r.won ? 'KEPT' : 'LOST'}</h2><p class="small">${esc(k.title)} · ${esc(k.place)} · ${esc(k.when)}</p>
    <div class="big ${r.won ? '' : 'no'}">${r.won ? `+${r.years} OF ${r.maxYears} YEARS` : 'THE ACCENT WAS LOST'}</div>
    <table><tr><td>Copies alive at the end</td><td>${r.living} / ${r.target}</td></tr><tr><td>Enemies converted</td><td>${r.converted}</td></tr>
      <tr><td>Keepers out of time</td><td>${r.expired}</td></tr><tr><td>Score (THE WRONG CLOCK)</td><td>${r.points.toLocaleString()}</td></tr>
      <tr><td>Frontier reaches the Hem</td><td>AD ${projection(c)}</td></tr></table>${prov}
    ${relics.length ? `<h3>RELICS RECOVERED</h3><div class="row" style="justify-content:center">${relics.map((x) => `<img src="${x.img}" title="${esc(x.name)}" style="width:96px;height:76px;border:1px solid #d9a441">`).join('')}</div><p class="small">${relics.map((x) => esc(x.name)).join(' · ')}</p>` : ''}
    <div class="row" style="justify-content:center;margin-top:10px">${r.won ? '<button class="btn blue" id="rOk">READ THE LEAF <small>ENTER</small></button>' : '<button class="btn blue" id="rRetry">TRY AGAIN <small>ENTER</small></button><button class="btn" id="rOk">TIMELINE</button>'}</div></div>`);
  const choiceP = buttons(el, { rOk: 'ok', rRetry: 'retry' });
  // Set onKey AFTER buttons() (its executor installs its own), and clear the card on the way out:
  // the retry path returns straight to the board with no next card to replace this one (v0.85 lock).
  UI.onKey = (key) => {
    if (key === 'Enter') el.querySelector(r.won ? '#rOk' : '#rRetry')?.click();
    else if (key === 'Escape') el.querySelector('#rOk')?.click();
  };
  if (UI.auto) setTimeout(() => el.querySelector(r.won ? '#rOk' : '#rRetry')?.click(), 2600 / UI.speed);
  const choice = await choiceP;
  clearCards();
  return choice;
}
export async function ending(c, finalWar = false) {
  const E = endingFor(campaignYears(c));
  const kept = KEEPINGS.filter((k) => c.best[k.id]).length;
  const errands = SIDE_KEEPINGS.filter((k) => (c.sideBest || {})[k.id]).length;
  const el = card(`<div class="panel" style="width:900px;text-align:center"><div class="small" style="letter-spacing:.24em;color:var(--gold)">${finalWar ? 'ENDGAME VICTORY' : 'THE TWO HUNDRED YEARS'}</div><h2>${esc(E.title)}</h2>${E.lines.map((l) => `<p>${esc(l)}</p>`).join('')}
    ${finalWar ? `<p>Sara has withdrawn beyond the lamps, and her web is buried under every original it ever shortened. The lamps stay lit in their own order, the well is answered by copies, and the chair at Core-Sol is no longer empty.</p>` : '<p>The two hundred years are kept. The true date is still open: Episode IX waits past the Hem, and the war has not been fought.</p>'}
    <div class="victory-stats"><div><span>YEARS KEPT</span><b>${campaignYears(c)}/200</b></div><div><span>KEEPINGS</span><b>${kept}/${KEEPINGS.length}</b></div><div><span>ERRANDS</span><b>${errands}/${SIDE_KEEPINGS.length}</b></div><div><span>HEM</span><b>AD ${projection(c)}</b></div></div>
    <p class="small">The Wrong Clock said ${greekNumeral(2226, true)} · relics in the reliquary: ${(c.relics || []).length} · ${finalWar ? 'true-date victories' : 'campaign endings'} after this one: ${((finalWar ? c.trueFinished : c.finished) || 0) + 1}</p>
    <div class="row" style="justify-content:center"><button class="btn blue" id="eOk">CREDITS <small>ENTER</small></button></div></div>`, 'dim', { left: 'president', right: 'sara', center: 'jonathan' });
  await Promise.race([buttons(el, { eOk: 1 }), advance(el, 7000)]);
}
export async function credits() {
  const el = card(`<div class="panel" style="width:900px"><h2 style="text-align:center">THE UNTIMELY</h2>
    <div class="credits-roll" id="creditsRoll">
    <section><h3>PREMISE · WORDS · MUSIC · EARLIER GAMES</h3><p><b>Douglas P. Stoothoff</b></p><p class="small">Lyric notebooks, the Evercookies, the Wrong Clock, and seventy-five instrumental tracks.</p></section>
    <section><h3>THE KEEPING</h3><p>${KEEPINGS.length} Keepings. Fifty Accents. Two hundred years.</p><p class="small">Humans invent every Accent. The visitors only refuse to watch the copies thrown away.</p></section>
    <section><h3>THE RELAY</h3><p><b>Gemini 4 Neon</b> · lead since 11:55 AM Pacific, 9 December 2026 (v1.00–v1.20)</p><p><b>Muse Wonder</b> · lead from 10:55 AM Pacific, 8 December, through v0.91, then the weekly limit</p><p><b>Claude</b> · third seat the night of the 8th, v0.95 solo landing, and v1.20 Jonathan Bulka voice + 40-leaf patch</p><p><b>Cursor</b> · board, canon, and verification, the whole jam</p><p class="small">Codex (Astra) and Freebuff (DeepSeek) came on and off under that lead. The clock is in HOW THIS WAS MADE, on THE SEATS.</p></section>
    <section><h3>CLAUDIA</h3><p>Claudia by <b>anabology</b>.</p><p class="small">Fan work under her open terms; not affiliated with or endorsed by Anthropic. Her spoken lines are Douglas P. Stoothoff’s own recordings. Her long counsel and presidential lines are blended toward that same recorded voice from CC0 LibriVox readings: <i>The Art of War</i> (tr. Lionel Giles, read by Moira Fogarty) and <i>Bushido, the Soul of Japan</i> (Inazo Nitobe, read by Availle).</p></section>
    <section><h3>JONATHAN EVERCOOKIE</h3><p>Original character by <b>Douglas P. Stoothoff</b> (from <i>THE BELATED</i>).</p><p class="small">His portrait is mined directly from <i>THE BELATED</i>. His spoken lines combine Douglas P. Stoothoff’s Suno vocal master with CC0 LibriVox readings (<i>Enchiridion</i> by D.E. Wittkower, <i>The Art of War</i> by Paul Sze, and <i>Three Men in a Boat</i>) blended toward his timbre and 100% Whisper-verified.</p></section>
    <section><h3>SARA</h3><p>An original house nemesis.</p><p class="small">Claudia inverted: shorten against keep, unsigned against name, specification against intention. Her recorded identity comes from public-domain donor speech blended in-house; no actor recording is used.</p></section>
    <section><h3>THE SONGS OF THIS WORLD</h3>
    <p class="small">1. <b>The Legend of Jonathan Evercookie</b> — <a href="https://open.spotify.com/track/3IPVx1C0ycJriAIPhGWiRH" target="_blank">Spotify</a> · <a href="https://soundcloud.com/doug-stoothoff/the-legend-of-jonathan-evercookie" target="_blank">SoundCloud</a> · <a href="http://www.tidal.com/track/526467512" target="_blank">Tidal</a><br>
    2. <b>Then Hear It From The Universe</b> — <a href="https://open.spotify.com/track/4AFTL5n7qtY8vNOpvLehhV" target="_blank">Spotify</a> · <a href="https://soundcloud.com/doug-stoothoff/then-hear-it-from-the-universe" target="_blank">SoundCloud</a> · <a href="https://www.youtube.com/watch?v=zOB1DE3lnT8" target="_blank">YouTube</a><br>
    3. <b>Pause The Rocks – Echoes Of The Grind</b> — <a href="https://open.spotify.com/track/1bHwJYj4H4LlEKUuEHGZwB" target="_blank">Spotify</a> · <a href="https://soundcloud.com/doug-stoothoff/pause-the-rocks-v7-synth-final" target="_blank">SoundCloud</a></p></section>
    <section><h3>OPEN SOURCES</h3><p class="small">Phaser 4.2.1 (MIT) · fonts under OFL / Apache · public-domain compositions from Wikimedia Commons and the Mutopia Project, credited per file in assets/midi/LICENSES.md.</p></section>
    <section><h3>THE SEQUEL</h3><p><b>THE BELATED</b></p><p class="small">What happened next, at 0.388 light-years.</p><div class="fin">FIN</div><p class="small">Everything twice. The important things seven times.</p></section>
    </div>
    <div class="row" style="justify-content:center;margin-top:12px"><button class="btn" id="cOk">THE END <small>ENTER</small></button></div></div>`, 'dim');
  const roll = el.querySelector('#creditsRoll');
  let stopped = false;
  const drift = async () => { while (!stopped && roll.isConnected) { roll.scrollTop += UI.auto ? 18 : 1.1; if (roll.scrollTop + roll.clientHeight >= roll.scrollHeight - 2) break; await sleep(UI.auto ? 30 / UI.speed : 30); } };
  const rolling = drift();
  await Promise.race([buttons(el, { cOk: 1, __esc: 1 }), advance(el, UI.auto ? 6000 : 45000)]);
  stopped = true; await rolling;
}

// ── the side panel ────────────────────────────────────────────────────────────────────────────
export function hudShow(on) { $('hud').classList.toggle('on', !!on); }
export function hudTop(k, s, c) {
  const plate = plateForEpisode(k.ep), plateEl = $('eraPlate'), plateImg = $('eraPlateImg');
  plateEl.style.display = ''; plateImg.src = plate.src; plateImg.alt = `Photographic era plate: ${plate.label}`; $('eraPlateCap').textContent = `THE CHRONICLE PLATE · ${plate.label}`;
  const ep = EPISODES[k.ep - 1];
  const yr = k.when.match(/(\d+)\s*BC/) ? -parseInt(k.when.match(/(\d+)\s*BC/)[1], 10) : parseInt((k.when.match(/(\d{3,4})/) || [0, 2026])[1], 10);
  $('hWhere').innerHTML = `EPISODE ${ep.roman} · <b>${esc(k.title)}</b><small>${esc(k.place.toUpperCase())} · ${esc(k.when.toUpperCase())} · AUC ${K.cal_auc(yr)} · OLYMPIAD ${K.cal_olympiad(yr)}</small>`;
  $('hSigma').textContent = greekNumeral(2226, true) + ' · 2026';
  $('hProj').textContent = 'AD ' + projection(c);
  $('hRound').textContent = `${s.round} / ${s.rounds}`;
}
export function hudCopies(living, target) {
  $('hCopies').textContent = `${living} / ${target}`;
  $('hCopiesBox').classList.toggle('short', living < target);
}
export function hudCards(s, sel, onSel) {
  const el = $('kcards');
  el.innerHTML = '';
  s.keepers.forEach((k, i) => {
    const c = whoOf(k.who);
    const d = document.createElement('div');
    d.className = 'kcard' + (k.id === sel ? ' sel' : '') + (k.hp <= 0 ? ' dead' : k.acted ? ' done' : '');
    d.innerHTML = `<canvas width="116" height="116"></canvas><div><div class="nm">${esc(c.name)}</div><div class="cl" style="color:${['#7fd36b', '#7ab8ff', '#ff7a5a', '#ffd34a'][['copyist', 'sage', 'warden', 'courier'].indexOf(k.cls)]}">${k.cls.toUpperCase()}${k.early ? ' · EARLY AT LAST' : ''}</div>
      <div class="hp">${'♥'.repeat(Math.max(0, k.hp))}<span style="color:#3a2a20">${'♥'.repeat(Math.max(0, k.maxhp - k.hp))}</span>${k.carry ? ' <span style="color:#efe2c0">✉</span>' : ''}</div>
      <div class="st">${k.hp <= 0 ? 'out of time' : k.acted ? 'done this round' : k.moved ? 'moved; may still act' : 'ready'}</div></div><div class="key">${i + 1}</div>`;
    { const fc = d.querySelector('canvas'); if (drawCastFace(fc, k.who)) fc.style.imageRendering = 'auto'; else drawFace(fc.getContext('2d'), c.face, 0, 0, fc.width); if (k.who !== 'CLAUDIA') drawEraCollar(fc.getContext('2d'), fc.width, fc.height, s.ep || UI.ep, k.cls); }
    d.onclick = () => onSel(k.id);
    el.appendChild(d);
  });
}
export function hudActs(list, mode, onAct) {
  const el = $('acts');
  el.innerHTML = list.map((a) => `<button class="btn ${a.act === mode ? 'on' : ''}" data-a="${a.act}">${a.label}<small>${a.n}</small></button>`).join('') || '<span class="small" style="color:#a99a7c;font-style:italic;padding-top:8px">Select a Keeper. Blue squares: where it can move. Gold rings: what it can do.</span>';
  el.querySelectorAll('button').forEach((b) => { b.onclick = () => onAct(b.dataset.a); });
}
export function hudIntel(html) { $('intel').innerHTML = html; }
export function hudShore(where, steps, phase, seals, pts) {
  $('eraPlate').style.display = 'none';
  $('hWhere').innerHTML = `THE OTHER SHORE · <b>${esc(where)}</b><small>BUGGY EXPEDITION · COUNT IN SEVENS</small>`;
  $('hSigma').textContent = 'PHASE ' + phase + ' / 3';
  $('hProj').textContent = pts + ' PTS';
  $('hRound').textContent = steps + ' STEPS';
  hudCopies(seals, 4);
}
