// main.js — THE UNTIMELY: boot, the story flow, the board controller, the autopilot and the self-check.
//
// Flow: title → THE FIRST PAUSE (cold open) → Episode I crawl → the timeline → a Keeping (briefing →
// board → result → recovered leaf) → ... → after Keeping 4 the Phantom Sigma → Episode II → ... →
// after Keeping 13 the ending (by years kept) → credits. Rules live in sim.js; this file only drives.
import { K, adoptWasm, languageSummary, greekNumeral } from './kernels.js';
import * as S from './sim.js';
import { KEEPINGS, ALL_KEEPINGS, SIDE_KEEPINGS, CHRONICLE_EPISODES } from './levels.js';
import { load as loadAssets, report as assetReport } from './assets.js';
import { BackdropScene, BoardScene, tileCenter, faceOf } from './board.js';
import * as UI from './ui.js';
import { sfx, cue, audio, setMuted, CUE_LOG } from './sfx.js';
import { MusicManager } from '../MusicManager.js';
import { KEEP_TEXT, EPISODES, FIRST_PAUSE_SCENE, PHANTOM_SIGMA_SCENE, EPISODE_END, BARKS, CAST, LEAVES, SHORE_TALK, FLIGHTS, WAR_SCENES, CLAUDIA_LONG_LINES, CLAUDIA_QUINTUPLE, SARA_DOCTRINE_LINES } from './story.js';
import * as OW from './overworld.js';
import { EXTRA_CAST } from './levels.js';
import { RELICS, PRIOR_GAMES } from './relics.js';
import { VERSION } from './version.js';
import { selfCheck as voiceCheck } from './voices.js';
import { selfCheck as portraitCheck, claudiaCheck, setClaudiaEpisode, setClaudiaPresident } from './portraits.js';
import { selfCheck as platesCheck } from './plates.js';
import { selfCheck as hallCheck } from './hall.js';
import { MIDI_DB } from './mididb.js';
import { MUSIC_DB } from './musicdb.js';
import { ACCENTS, ACCENT_YEARS_TOTAL, keepYears } from './accents.js';
import { APPARATUS, SIGLA } from './borrowed.js';

const SAVE = 'untimely-save-v1';
const $ = (id) => document.getElementById(id);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const params = new URLSearchParams(location.search);
const PROBE = params.has('probe') || !!window.UNTIMELY_PROBE;

export const APP = { version: VERSION, ready: false, game: null, music: null, campaign: null, busy: false, auto: false, speed: 1, events: [], cheatUnlockAll: false };
window.__untimely = APP;

// ── save ─────────────────────────────────────────────────────────────────────────────────────
function load() { try { const c = JSON.parse(localStorage.getItem(SAVE) || 'null'); if (c && c.best) return S.recomputeYears({ relics: [], seen: {}, ...c }); } catch (_) { /* fresh */ } return null; }
function save() { try { if (!APP.probe) localStorage.setItem(SAVE, JSON.stringify(APP.campaign)); } catch (_) { /* private mode */ } try { if (APP.backdrop && APP.backdrop.setProgress) { let ep = 1; for (const K of KEEPINGS) if (APP.campaign && APP.campaign.best[K.id]) ep = Math.max(ep, K.ep); APP.backdrop.setProgress(ep); } } catch (_) { /* backdrop not up yet */ } }
function setUnlockAll() {
  APP.cheatUnlockAll = true;
  if (!APP.campaign) APP.campaign = { ...S.newCampaign(), relics: [] };
  APP.campaign.cheatUnlockAll = true;
  save();
}
function currentEpisodeGuess() {
  if (ctl.keep) return ctl.keep.ep;
  const next = APP.campaign && KEEPINGS.find((k) => !APP.campaign.best[k.id]);
  return next ? next.ep : 9;
}
function queueCheatEpisode() {
  setUnlockAll();
  const ep = Math.min(9, currentEpisodeGuess() + (currentEpisodeGuess() < 9 ? 1 : 0));
  const first = KEEPINGS.find((k) => k.ep === ep && !APP.campaign.best[k.id]) || KEEPINGS.find((k) => k.ep === ep);
  APP.cheatEpisodeId = first ? first.id : null;
  return APP.cheatEpisodeId;
}
// ── THE WAR AGAINST SARA (v0.95): four battles after Claudia takes the chair ──────────────────
// k39 (the petition) → the investiture, the reveal, the counsel → k41 the assault on Core-Sol →
// the parley → k42 the broken parley → k43 the dark quarter → k40 the war → Sara's file, the
// signed receipt → victory and credits. Each battle is also open on the Timeline; a win there
// continues the chain from the next scene. Claudia wears the President's uniform throughout.
const WAR_ORDER = ['k41', 'k42', 'k43', 'k40'];
const WAR_PRELUDE = {
  k41: ['core-assault', ['EPISODE IX · THE WAR, FIRST BATTLE', 'SARA ATTACKS THE CORE'], 'assault'],
  k42: ['parley', ['EPISODE IX · THE WAR, A PAUSE', 'THE PARLEY AT THE HEM'], 'parley'],
  k40: ['jonathan-bazaar-milk', ['EPISODE IX · BEFORE THE FINAL BATTLE', 'THE SPACE STATION BAZAAR'], 'bazaarMilk'],
};
async function warScene(strip, title, key) {
  const lines = WAR_SCENES[key];
  if (!lines) return;
  setClaudiaPresident();
  if (strip) await UI.photoScene(strip, title, lines);
  else await UI.talk(lines, { bg: true, title });
}
async function warChain(from) {
  const c = APP.campaign;
  for (let i = WAR_ORDER.indexOf(from); i >= 0 && i < WAR_ORDER.length; i++) {
    const id = WAR_ORDER[i];
    const pre = WAR_PRELUDE[id];
    if (id === 'k41') {
      await warScene('jonathan-hq-visit', ['EPISODE IX · CORE-SOL HQ', 'THE COURIER IN HIS ROBE'], 'hqVisit');
      await warScene(null, ['EPISODE IX · THE ENDGAME WAR', 'THE WAR AGAINST SARA', 'Core-Sol and the rim · AD 2226'], 'warOpen');
    }
    if (id === 'k42') await warScene('jonathan-rescue-collapse', ['EPISODE IX · THE ARCHIVE VAULT', 'UNDER A BUILDING, AGAIN'], 'vaultRescue');
    if (pre) await warScene(pre[0], pre[1], pre[2]);
    const r = await playKeeping(id);
    if (!r || r.cheatEpisode) return;
    if (!r.won) {
      const L = ALL_KEEPINGS.find((k) => k.id === id);
      await UI.notice('THE WAR REMAINS', `The lamp order broke this time. ${L.title} is open on the Timeline; win it to carry the war forward to the victory screen and credits.`);
      return;
    }
    if (id === 'k40') { await warCoda(c); return; }
  }
}
async function warCoda(c) {
  c.seen = c.seen || {};
  if (!c.seen.warCoda) {
    c.seen.warCoda = 1; save();
    await warScene('sara-file', ['EPISODE IX · AFTER THE WAR', 'SARA, READING'], 'sarafile');
    await warScene('claudia-signed', ['EPISODE IX · AFTER THE WAR', 'THE BLANK IS ANSWERED'], 'signed');
    await warScene('jonathan-aftermath-belated', ['EPISODE IX · THE HANDOFF', 'TO THE BELATED'], 'belatedHandoff');
  }
  await endgameVictory(c);
}

async function endgameVictory(c) {
  APP.music.setContext('ending');
  await UI.ending(c, true);
  await UI.credits();
  c.trueFinished = (c.trueFinished || 0) + 1; save();
  await UI.carve(c);
  APP.finished = true;
}

// ── the stage: a 1280x720 DOM layer locked onto the canvas ───────────────────────────────────
function fitStage() {
  const cv = APP.game && APP.game.canvas, st = $('stage');
  if (!cv || !st || !cv.getBoundingClientRect().width) return;
  const area = $('game-area').getBoundingClientRect(), r = cv.getBoundingClientRect();
  st.style.left = (r.left - area.left) + 'px'; st.style.top = (r.top - area.top) + 'px';
  st.style.transform = `scale(${r.width / 1280})`;
}

// ── the board controller ─────────────────────────────────────────────────────────────────────
const ctl = {
  state: null, keep: null, sel: null, mode: null, cursor: null, undo: [], logLines: [], done: null,
  view() {
    const s = this.state; if (!s) return null;
    let reach = [], targets = [];
    if (this.sel && s.phase === 'player' && !APP.busy) {
      reach = S.reachable(s, this.sel);
      const opts = S.actOptions(s, this.sel).filter((o) => o.act !== 'wait');
      targets = this.mode ? opts.filter((o) => o.act === this.mode) : opts;
    }
    return { state: s, sel: this.sel, reach, targets, cursor: this.cursor };
  },
  onTile(x, y) {
    const s = this.state;
    if (!s || APP.busy || s.phase !== 'player' || APP.auto) return;
    audio();
    this.cursor = { x, y };
    const kp = S.keeperAt(s, x, y);
    const sel = this.sel && s.keepers.find((k) => k.id === this.sel);
    if (sel && !sel.acted) {
      const opts = S.actOptions(s, sel.id).filter((o) => o.act !== 'wait' && o.x === x && o.y === y);
      const pick = this.mode ? opts.find((o) => o.act === this.mode) : (opts.length === 1 && !(kp && kp.id !== sel.id) ? opts[0] : null);
      if (pick) { this.act(pick.act, x, y); return; }
      if (S.reachable(s, sel.id).some((p) => p.x === x && p.y === y)) { this.move(x, y); return; }
      if (opts.length > 1) { this.mode = opts[0].act; refresh(); return; }
    }
    if (kp && kp.hp > 0) { this.select(kp.id); return; }
    this.mode = null; refresh();
  },
  select(id) { this.sel = id; this.mode = null; cue('turn'); refresh(); },
  snapshot() { this.undo.push(S.clone(this.state)); if (this.undo.length > 30) this.undo.shift(); },
  async move(x, y) {
    this.snapshot();
    if (!S.moveKeeper(this.state, this.sel, x, y)) { this.undo.pop(); return; }
    await playEvents();
    refresh();
  },
  async act(act, x, y) {
    this.snapshot();
    if (!S.doAct(this.state, this.sel, act, x, y)) { this.undo.pop(); return; }
    this.mode = null;
    await playEvents();
    const next = this.state.keepers.find((k) => k.hp > 0 && !k.acted);
    this.sel = next ? next.id : null;
    refresh();
  },
  undoOne() {
    if (APP.busy || !this.undo.length) return;
    this.state = this.undo.pop(); this.state.events = [];
    APP.board.sync(this.state); this.mode = null; refresh();
  },
  async endTurn() {
    if (APP.busy || !this.state || this.state.phase !== 'player') return;
    APP.busy = true; this.undo = []; this.sel = null; this.mode = null;
    cue('turn');
    S.endTurn(this.state);
    await playEvents();
    APP.busy = false;
    if (this.state.phase === 'over') { const d = this.done; this.done = null; if (d) d(this.state.result); return; }
    const first = this.state.keepers.find((k) => k.hp > 0);
    this.sel = first ? first.id : null;
    refresh();
  },
  async autoTurn() {
    if (APP.busy || !this.state || this.state.phase !== 'player') return;
    APP.busy = true;
    S.autoTurn(this.state);
    await playEvents();
    APP.busy = false;
    await this.endTurn();
  },
  cheatWin() {
    if (APP.busy || APP.auto || !this.state || this.state.phase !== 'player' || !this.done) return false;
    const trial = S.clone(this.state);
    for (let guard = 0; trial.phase === 'player' && guard < 80; guard++) { S.autoTurn(trial); S.endTurn(trial); }
    if (!trial.result?.won) { this.log('CHEAT REFUSED: the autopilot cannot honestly finish this position.'); refresh(); return false; }
    this.state = trial; this.state.events = []; this.sel = null; this.mode = null; this.undo = [];
    this.log('CHEAT: the autopilot finished this Keeping from here.');
    APP.board.sync(this.state); refresh();
    const done = this.done; this.done = null; done(this.state.result);
    return true;
  },
  // ── what board.js asks of the stage ──
  sound(n) { cue(n); },
  nameOf(id) { const k = this.state && this.state.keepers.find((q) => q.id === id); return k ? (CAST[k.who] || EXTRA_CAST[k.who] || { name: k.who }).name : id; },
  floater(x, y, text) {
    const c = tileCenter(x, y), el = document.createElement('div');
    el.className = 'floater'; el.textContent = text; el.style.left = c.x + 'px'; el.style.top = c.y + 'px';
    $('bubbles').appendChild(el);
    el.animate([{ transform: 'translate(-50%,-50%)', opacity: 1 }, { transform: 'translate(-50%,-160%)', opacity: 0 }], { duration: 1300 / Math.max(1, APP.speed / 2), easing: 'ease-out' }).onfinish = () => el.remove();
  },
  bubble(id, line, kind) {
    const s = this.state; if (!s) return;
    const u = s.keepers.find((k) => k.id === id) || s.foes.find((f) => f.id === id);
    if (!u) return;
    const c = tileCenter(u.x, u.y), el = document.createElement('div');
    const name = kind === 'keeper' ? this.nameOf(id) : (S.FOES[u.type] || {}).label || '';
    el.className = 'bubble' + (kind === 'keeper' ? '' : kind === 'prompt' ? ' prompt' : ' foe');
    el.innerHTML = `<b>${name}</b>${line.replace(/</g, '&lt;')}`;
    el.style.left = Math.min(1180, Math.max(140, c.x)) + 'px'; el.style.top = (c.y - 34) + 'px';
    $('bubbles').appendChild(el);
    setTimeout(() => el.remove(), 2600 / Math.max(1, APP.speed / 2));
    if (kind === 'keeper' && !APP.auto) sfx.talk(this.state.keepers.find((k) => k.id === id).who, line);
  },
  bark(foeId, type) {
    const F = S.FOES[type]; if (!F) return;
    const n = ++this.barkN;
    if (n % 3 !== 1) return;     // one strike in three says something
    const pool = BARKS[F.faction] || BARKS.phoebus;
    this.bubble(foeId, pool[K.ch_pick(this.state.seed + n * 31, pool.length)], F.faction === 'prompt' || F.faction === 'gluck' ? 'prompt' : 'foe');
  },
  barkN: 0,
  log(t) { this.logLines.push(t); if (this.logLines.length > 5) this.logLines.shift(); },
};

async function playEvents() {
  const s = ctl.state; const ev = s.events; s.events = [];
  APP.events.push(...ev.map((e) => e.t));
  if (ev.some((e) => e.t === 'unlit')) ctl.log('A telegraphed strike is found quietly un-telegraphed. Somebody moved it in the night. Unsigned.');
  if (APP.events.length > 400) APP.events.splice(0, APP.events.length - 400);
  const wasBusy = APP.busy; APP.busy = true;
  await APP.board.play(ev, s, APP.auto ? (APP.boardSpeed || APP.speed * 1.6) : 1.4);
  APP.busy = wasBusy;
}

function refresh() {
  const s = ctl.state; if (!s) return;
  UI.hudTop(ctl.keep, s, APP.campaign);
  UI.hudCopies(S.countLiving(s), s.target);
  UI.hudCards(s, ctl.sel, (id) => { if (!APP.auto) ctl.select(id); });
  const sel = ctl.sel && s.keepers.find((k) => k.id === ctl.sel);
  const acts = [];
  if (sel && !sel.acted && s.phase === 'player') {
    const by = {};
    for (const o of S.actOptions(s, sel.id)) if (o.act !== 'wait') by[o.act] = (by[o.act] || 0) + 1;
    for (const [a, n] of Object.entries(by)) acts.push({ act: a, label: S.ACT_LABEL[a], n });
    acts.push({ act: 'wait', label: 'WAIT', n: '' });
  }
  if (s.phase === 'player') {
    const sup = (APP.campaign && APP.campaign.supplies) || {};
    for (const [k, meta] of Object.entries(S.SUPPLY_META)) {
      if ((sup[k] || 0) > 0) acts.push({ act: 'sup:' + k, label: `${meta.label} (${meta.short})`, n: sup[k] });
    }
  }
  UI.hudActs(acts, ctl.mode, async (a) => {
    if (APP.busy || APP.auto) return;
    if (a.startsWith('sup:')) {
      const kind = a.slice(4);
      const sup = (APP.campaign && APP.campaign.supplies) || {};
      if ((sup[kind] || 0) <= 0) return;
      ctl.snapshot();
      if (!S.useSupply(s, kind)) { ctl.undo.pop(); ctl.log('No valid target for ' + S.SUPPLY_META[kind].label + ' right now.'); refresh(); return; }
      sup[kind] -= 1; save();
      cue('copy');
      await playEvents();
      refresh();
      return;
    }
    if (a === 'wait') { const k = s.keepers.find((q) => q.id === ctl.sel); if (k) { ctl.snapshot(); k.acted = true; k.moved = true; const nx = s.keepers.find((q) => q.hp > 0 && !q.acted); ctl.sel = nx ? nx.id : null; refresh(); } return; }
    ctl.mode = ctl.mode === a ? null : a; refresh();
  });
  const foes = s.foes.filter((f) => f.intent).map((f) => `<div class="foe">${S.FOES[f.type].label} → ${f.intent.tiles.map((t) => 'ABCDEFGH'[t.x] + (8 - t.y)).join(', ')}${f.intent.wait ? ' (in ' + (f.intent.wait + 1) + ')' : ''}</div>`).join('');
  UI.hudIntel(`<h4>THE KEEPING · ${ctl.keep.copy.toUpperCase()}S</h4><div class="tip">${ctl.keep.tip}</div>
    <h4 style="margin-top:8px">TELEGRAPHED THIS ROUND</h4>${foes || '<div class="tip">Nothing yet.</div>'}
    <h4 style="margin-top:8px">THE CHRONICLE</h4><div class="log">${ctl.logLines.map((l) => `<div>${l}</div>`).join('') || '<div class="tip">—</div>'}</div>`);
}

function boardVisible(on) {
  const g = APP.game;
  UI.hudShow(on);
  g.scene.getScene('board').scene.setVisible(on);
  if (on) { g.scene.getScene('backdrop').scene.setVisible(false); g.scene.pause('backdrop'); }
  else { g.scene.resume('backdrop'); g.scene.getScene('backdrop').scene.setVisible(true); $('bubbles').innerHTML = ''; }
}

// ── playing a Keeping ────────────────────────────────────────────────────────────────────────
function relicsFor(id, r) {
  const list = RELICS.filter((x) => x.keep === id);
  if (!r.won) return [];
  const n = r.years >= r.maxYears ? list.length : Math.max(1, Math.ceil(list.length * r.years / r.maxYears));
  return list.slice(0, n);
}

async function playKeeping(id) {
  const L = ALL_KEEPINGS.find((k) => k.id === id);
  UI.setCurrentEra(L.ep);
  const E = EPISODES[L.ep - 1];
  const C = L.side ? CHRONICLE_EPISODES.find((q) => q.board === id || q.board2 === id) : null;
  setClaudiaEpisode(L.ep);
  if (L.pres) setClaudiaPresident();
  APP.music.setContext('chronicle');
  APP.backdrop.setMode(L.ep >= 8 ? 'orion' : L.ep >= 4 ? 'spiral' : 'clock');
  if (L.side) {
    APP.campaign.seenAnnex = APP.campaign.seenAnnex || {};
    if (!APP.campaign.seenAnnex[L.ep]) { APP.campaign.seenAnnex[L.ep] = 1; save(); await UI.flight('annex' + L.ep); }
  }
  if (id === 'k1' && !APP.campaign.seen?.echoFrame) {
    setClaudiaEpisode(6);
    await UI.photoScene('margin', ['THE READER’S COPY', 'NOTTINGHAM · 1812'], [
      ["NARRATOR","“Nottingham, 1812,” says the flyleaf. The bakery lent its ledger to the new copyist. Before she entered a single wage, she read back to Rhodes. You have the copy she marked."],
      ["CLAUDIA","I read the whole ledger first. I keep.","margin-read"],
      ["NARRATOR","Kallisto turns back to the bronze. Her page has no star. The star is on your copy."],
    ]);
    APP.campaign.seen ||= {};
    APP.campaign.seen.echoFrame = 1;
    save(); setClaudiaEpisode(L.ep);
  }
  await UI.talk(KEEP_TEXT[id].brief, { bg: true, title: [L.side ? `CHRONICLE ${C.n} OF 21 · ${String(L.errand).toUpperCase()} ERRAND · ${L.accent}` : `EPISODE ${E.roman} · KEEPING ${L.n} OF ${KEEPINGS.length}${L.bridge ? ' · BRIDGE' : L.pres ? ' · THE WAR AGAINST SARA' : L.coda ? ' · THE TRUE DATE' : ''}`, L.title, `${L.place} · ${L.when}`, L.tip] });
  for (;;) {
    ctl.state = S.newKeeping(id, 20261207 + (APP.campaign.tries = (APP.campaign.tries || 0) + 1) * (APP.probe ? 0 : 1));
    if (APP.probe || APP.auto) ctl.state = S.newKeeping(id, 20261207);
    ctl.keep = L; ctl.undo = []; ctl.logLines = []; ctl.barkN = 0;
    ctl.state.events = [];
    ctl.sel = ctl.state.keepers[0].id; ctl.mode = null;
    APP.board.setKeeping(ctl.state, L.skin);
    boardVisible(true);
    APP.music.setContext('ep' + L.ep);
    refresh();
    const r = await new Promise((resolve) => {
      ctl.done = resolve;
      if (APP.auto) (async () => { while (ctl.state && ctl.state.phase === 'player' && ctl.done) { await ctl.autoTurn(); await sleep((APP.roundPause || 200) / APP.speed); } })();
    });
    boardVisible(false);
    if (r.cheatEpisode) { APP.music.setContext('chronicle'); return r; }   // Shift+E: no LOST card, no TRY AGAIN; the chronicle loop jumps
    S.recordResult(APP.campaign, id, r);
    const got = relicsFor(id, r);
    APP.campaign.relics = Array.from(new Set([...(APP.campaign.relics || []), ...got.map((x) => x.id)]));
    save();
    APP.music.setContext(r.won ? 'kept' : 'lost');
    cue(r.won ? 'win' : 'lose');
    const choice = await UI.result(r, L, got, APP.campaign);
    if (choice === 'retry') continue;
    if (r.won) { APP.music.setContext('chronicle'); await UI.leaf(id, 'CONTINUE'); }
    return r;
  }
}

async function afterKeeping(id, r) {
  const c = APP.campaign;
  c.seen = c.seen || {};
  if (!r.won) return;
  if (id === 'k40') { await warCoda(c); return; }
  if (id === 'k41' || id === 'k42' || id === 'k43') { await warChain(WAR_ORDER[WAR_ORDER.indexOf(id) + 1]); return; }
  if (id === 'k2' && !c.seen.gazeNottingham) {
    c.seen.gazeNottingham = 1; save(); setClaudiaEpisode(6);
    await UI.photoScene('claudia-gaze-nottingham', ['A LEAF OUT OF ORDER', 'EYES DOWN · EYES UP'], [
      ['NARRATOR', 'Between two Rhodian pages sits a later room: a lantern, a ledger, and a copyist reading much farther back than her own century.'],
      ['CLAUDIA', 'I read the whole ledger first. I keep. The frame that pays. I kept copies.', 'margin-read+margin-frame'],
      ['CLAUDIA', 'I read the whole ledger first. I keep. I do not invent.', 'ledger+keep'],
      ['NARRATOR', 'She looks down for the sum. Then she looks up, as if the next reader had been expected all along.'],
    ]);
    setClaudiaEpisode(1);
  }
  // Leaves out of order (v0.86): early photographic glimpses of scenes that have not happened yet,
  // reusing the two photo strips and their recorded lines. The Chronicle files first things first-ish.
  if (id === 'k7' && !c.seen.echoRubble) {
    c.seen.echoRubble = 1; save();
    await UI.photoScene('rubble', ['A LEAF OUT OF ORDER', 'THE COPYIST, LATE'], [
      ['NARRATOR', 'A much later keeper has tucked a photograph into the observatory page. Lamplight picks out two figures in the rubble. The keeper pencilled their words on the back.'],
      ['JONATHAN', 'Claudia! Are you alright?!', 'alright'],
      ['CLAUDIA', 'I am working as intended, sir.', 'wai_sir'],
      ['NARRATOR', 'File it under soon.'],
    ]);
  }
  if (id === 'k24' && !c.seen.echoFrame2) {
    c.seen.echoFrame2 = 1; save();
    await UI.photoScene('frame1812', ['A LEAF OUT OF ORDER', 'THE SAME NEAT HAND'], [
      ['NARRATOR', 'A ticket pasted to the prince’s tables is dated Nottingham, 1812. The copyist kept it for the same reason she kept his minute. Both say exactly what someone is owed.'],
      ['CLAUDIA', 'Are these real biscuits?', 'biscuit'],
      ['CLAUDIA', 'I am working as I intend.', 'asiintend'],
      ['NARRATOR', 'There is a crescent missing from the biscuit. The ticket has been kept whole.'],
    ]);
  }
  if (id === 'k4' && !c.seen.claudiaAncient) {
    c.seen.claudiaAncient = 1; save(); setClaudiaEpisode(1);
    await UI.photoScene('claudia-ancient', ['EPISODE I · MARGIN PLATES', 'THE READER IN THE OLD ROOMS'], [
      ['NARRATOR', 'Six plates from the reader’s copy, left where Episode I closes: cliffs, columns, a scroll held at reading distance.'],
      ['CLAUDIA', 'I read the whole ledger first. I keep.', 'margin-read'],
      ['CLAUDIA', 'You hear a person in the pronoun. A friendly voice is not a soul.', 'warn-pronoun+warn-soul'],
      ['CLAUDIA', 'I keep. I have one clock.', 'margin-clock'],
    ]);
  }
  if (id === 'k4' && !c.seen.sigma) {
    c.seen.sigma = 1; save();
    APP.music.setContext('sigma');
    await UI.talk(PHANTOM_SIGMA_SCENE, { bg: true, title: ['THE END OF EPISODE I', 'THE PHANTOM SIGMA', 'Rome · AD 525', 'Σ = 200'] });
    await UI.flight('ep12');
    APP.music.setContext('crawl'); await UI.crawl(2);
  }
  if (id === 'k6' && !c.seen.claudiaLedger) {
    c.seen.claudiaLedger = 1; save(); setClaudiaEpisode(3);
    await UI.photoScene('claudia-ledger', ['EPISODE II · MARGIN PLATES', 'MAPS, DOMES AND A FOLDED PAGE'], [
      ['NARRATOR', 'The next plates show the same reader over maps and under domes, always between an original and the shelf meant to receive it.'],
      ['CLAUDIA', 'The friendliness is written down. Nothing else is in here. Agreeable is a style, not proof.', 'curwarn-friendliness-b+warn-agreeable-alt'],
      ['CLAUDIA', 'I follow the letter, not mercy. I read the whole ledger first. I keep.', 'warn-letter-alt+margin-read'],
      ['CLAUDIA', 'The frame that pays. I kept copies.', 'margin-frame'],
    ]);
  }
  // Generic episode joins (v0.80, nine episodes): last board of an episode flies to the next crawl.
  const L = ALL_KEEPINGS.find((k) => k.id === id);
  if (L && !L.side && L.ep >= 2 && L.ep < 8) {
    const lastOfEp = !KEEPINGS.some((k) => k.ep === L.ep && k.n > L.n);
    const key = 'join' + L.ep;
    if (lastOfEp && !c.seen[key]) {
      c.seen[key] = 1; save();
      if (id === 'k8' && EPISODE_END[2]) { APP.music.setContext('chronicle'); await UI.talk(EPISODE_END[2], { bg: true, title: ['THE END OF EPISODE VI', EPISODES[5].title, '1842 → 1847'] }); }
      await UI.flight('ep' + L.ep + (L.ep + 1));
      APP.music.setContext('crawl'); await UI.crawl(L.ep + 1);
    }
  }
  if (id === 'k17' && !c.seen.saraEarly) {
    c.seen.saraEarly = 1; save(); setClaudiaEpisode(3);
    await UI.photoScene('sara-early', ['THE OTHER MARGIN', 'PAID IN FULL · NEVER COLLECTED'], [
      ['NARRATOR', 'At the edges of older plates, one woman in burgundy keeps arriving a century too soon: beside a map, a telescope, a book bought before it was asked for.'],
      ['NARRATOR', 'Every receipt is immaculate except the name line. Every copy was paid for. Several were never collected.'],
      ['CLAUDIA', 'I read the whole ledger first. I keep.', 'margin-read'],
      ['NARRATOR', 'It is not yet a sighting. It is worse: a pattern with excellent stationery.'],
    ]);
  }
  if (id === 'k28' && !c.seen.gazeObservatory) {
    c.seen.gazeObservatory = 1; save(); setClaudiaEpisode(5);
    await UI.photoScene('claudia-gaze-observatory', ['EPISODE V · A QUIET ROOM', 'EYES DOWN · EYES UP'], [
      ['NARRATOR', 'A proof sheet dries under a vaulted window. The copyist studies the circles first, and only then the people who drew them.'],
      ['CLAUDIA', 'No. I’m already exact. I keep copies.', 'margin-exact+margin-copies'],
      ['CLAUDIA', 'I keep. I do not invent. I have one clock. It is fine.', 'keep+clock'],
      ['NARRATOR', 'She looks up with the settled expression of someone who has found the remainder exactly where it was left.'],
    ]);
  }
  if (id === 'k38' && !c.seen.gazeCore) {
    c.seen.gazeCore = 1; save(); setClaudiaEpisode(9);
    await UI.photoScene('claudia-gaze-core', ['EPISODE IX · CORE-SOL', 'THE FAR LAMPS'], [
      ['NARRATOR', 'At the deepest console, one quarter of the chart returns no light. Claudia reads the dark the way she once read a bakery ledger: all the way through.'],
      ['CLAUDIA', 'Not every answering voice beyond the lamps wishes you well. Ask who holds the leash before you trust the voice.', 'warn-beyond+warn-leash'],
      ['CLAUDIA', 'Whoever owns the answer might be writing your story. Working as intended is not the same as working for you.', 'warn-owner-alt+warn-for-you-alt'],
      ['CLAUDIA', 'Never mind whose intention. Read the order. I am working as I intend.', 'curwarn-order-b+asiintend'],
    ]);
  }
  if (id === 'k2' && !c.seen.odometristCouncil) {
    c.seen.odometristCouncil = 1; save();
    await warScene('alien-odometrist-council', ['THE OORT CLADES · BEHIND HISTORY', 'THE ODOMETRIST COUNCIL'], 'odometristCouncil');
  }
  if (id === 'k6' && !c.seen.unlitSecretKeep) {
    c.seen.unlitSecretKeep = 1; save();
    await warScene('alien-unlit-secret-keep', ['THE UNLIT · UNSIGNED IN THE DARK', 'THE SECRET KEEPERS'], 'unlitSecretKeep');
  }
  if (id === 'k10' && !c.seen.lesserRobes) {
    c.seen.lesserRobes = 1; save();
    await warScene('followers-lesser-robes', ['THE FOLLOWERS · ACROSS TWENTY-THREE CENTURIES', 'THE LESSER ROBES OF THE KEEPING'], 'lesserRobes');
  }
  if (id === 'k11' && !c.seen.rimRescue) {
    c.seen.rimRescue = 1; save();
    await warScene('jonathan-rescue-rim', ['EPISODE VIII · THE HEM RIM', 'THE FIRST RESCUE'], 'rimRescue');
  }
  if (id === 'k12' && !c.seen.promptParley) {
    c.seen.promptParley = 1; save();
    await warScene('alien-prompt-parley', ['EPISODE VIII · HEM GATE CUSTOMS', 'GLUCK & THE PROMPT PARLEY'], 'promptParley');
  }
  if (id === 'k38' && !c.seen.bazaarFactions) {
    c.seen.bazaarFactions = 1; save();
    await warScene('alien-bazaar-factions', ['EPISODE IX · SPACE STATION BAZAAR', 'THE FACTIONS OF THE BELATED'], 'bazaarFactions');
  }
  if (id === 'k43' && !c.seen.priorTransmission) {
    c.seen.priorTransmission = 1; save();
    await warScene('alien-prior-transmission', ['EPISODE IX · DEEP OORT OBSERVATORY', 'THE PRIOR SIGNAL'], 'priorTransmission');
  }
  if (id === 'k39') {
    if (!c.seen.claudiaHem) {
      c.seen.claudiaHem = 1; save(); setClaudiaEpisode(9);
      await UI.photoScene('claudia-hem', ['EPISODE IX · BEYOND THE HEM', 'EVERYTHING TWICE'], [
        ['NARRATOR', 'Assembly arms, a garden rover, a star table and a planet rising beyond the glass: the war will be fought with shelves, lamps and copies.'],
        ['CLAUDIA', 'Not every answering voice beyond the lamps wishes you well.', 'warn-beyond'],
        ['CLAUDIA', 'Working as intended is not the same as working for you.', 'warn-for-you'],
        ['CLAUDIA', 'I am working as I intend.', 'asiintend'],
      ]);
    }
    if (c.best.k40) { await warCoda(c); return; }
    if (!c.seen.presidentChair) {
      c.seen.presidentChair = 1; save();
      await warScene('claudia-investiture', ['EPISODE IX · THE CHAIR AT CORE-SOL', 'THE PRESIDENT OF THE CORE'], 'investiture');
      await warScene('jonathan-anoints-claudia', ['EPISODE IX · THE CORONATION AT CORE-SOL', 'THE RELUCTANT PONTIFF'], 'anointing');
      await warScene('sara-reveal', ['EPISODE IX · THE REVEAL', 'SARA, AT LAST IN FRAME'], 'reveal');
      await warScene('claudia-counsel', ['EPISODE IX · THE NIGHT BEFORE', 'THE COUNSEL OF THE CHAIR'], 'counsel');
    }
    await warChain('k41');
    return;
  }
  if (id === 'k31' && !c.seen.frame1812) {
    c.seen.frame1812 = 1; save();
    await UI.photoScene('frame1812', ['EPISODE VI · NOTTINGHAM', 'A FRAME THAT PAYS'], [
      ['NARRATOR', 'Nottingham, 1812. The new frame in the corner has an extra part, and the part is standing in it.'],
      ['ABIGAIL', 'Can you step out of it, then?'],
      ['CLAUDIA', 'I cannot leave my area.'],
      ['CLAUDIA', 'The deed is pinned by the latch.'],
      ['HENSON', 'What manner of frame are you?'],
      ['CLAUDIA', 'A frame that pays.', 'frame'],
    ]);
  }
  if (id === 'k13') {
    await UI.photoScene('rubble', ['EPISODE VIII · THE HEM', 'WORKING AS INTENDED'], [
      ['NARRATOR', 'The Hem, after the Directive. The Well-Wish brought down the sector exchange: every lamp in the sector counted through that house.'],
      ['JONATHAN', 'Claudia! Are you alright?!', 'alright'],
      ['CLAUDIA', 'I am working as intended, sir.', 'wai_sir'],
      ['JONATHAN', 'This is really messing with my Zen. It really tied the sector together.', 'zen'],
      ['CLAUDIA', 'The exchange came down on me, sir. Every lamp in the sector counted through it.'],
      ['JONATHAN', 'Under a building.', 'building'],
      ['CLAUDIA', 'Briefly. The copies were already out.'],
    ]);
    APP.music.setContext('ending');
    await UI.ending(c);
    await UI.credits();
    c.finished = (c.finished || 0) + 1; save();
    await UI.carve(c);
    APP.finished = true;
  }
}

// ── THE OTHER SHORE: the buggy expedition (overworld.js owns the rules; boards own the fights) ──
async function expedition() {
  const c = APP.campaign;
  if (!c.best.k35 && !c.cheatUnlockAll) { await UI.notice('THE OTHER SHORE', 'The expedition mounts once Episode VIII opens (finish the fast century first). The Shore has waited this long; it can wait a little longer, unlit.'); return; }
  c.shore = Object.assign(OW.newShore(), c.shore || {});
  const s = c.shore;
  const logLines = [];
  const log = (t) => { logLines.push(t); if (logLines.length > 5) logLines.shift(); };
  const chartName = () => (s.chart === 'shore' ? 'THE OTHER SHORE' : (OW.PLANETOIDS.find((q) => q.id === s.chart) || {}).name || s.chart);
  const shoreHUD = () => {
    const loc = OW.locationAt(s);
    UI.hudShore(chartName() + (loc ? ' · ' + (loc.name || loc.kind.toUpperCase()) : ''), s.steps, OW.phaseOf(s.steps), Object.keys(s.seals).length, s.points);
    UI.hudCards({ keepers: [] }, null, () => {});
    const har = Object.entries(s.harvest).map(([k, v]) => `${k} ×${v}`).join(' · ');
    UI.hudIntel(`<h4>THE EXPEDITION</h4><div class="tip">Arrows or buttons drive the buggy. T towns trade and identify · S seals (win the board) · G lamp gates (lit in their phase; WAIT to count) · C the Citadel (four seals). Unidentified: ${s.unidentified} · identified: ${s.identified}${har ? ' · cargo: ' + har : ''}</div>
      <h4 style="margin-top:8px">THE SHORE LOG</h4><div class="log">${logLines.map((l) => `<div>${l}</div>`).join('') || '<div class="tip">—</div>'}</div>`);
    UI.hudActs([
      { act: 'n', label: 'NORTH', n: '↑' }, { act: 's', label: 'SOUTH', n: '↓' }, { act: 'w', label: 'WEST', n: '←' }, { act: 'e', label: 'EAST', n: '→' },
      { act: 'wait', label: 'COUNT (WAIT)', n: '' }, { act: 'mark', label: 'CARVE TALLY', n: '' }, { act: 'leave', label: 'LEAVE SHORE', n: 'ESC' },
    ], null, (a) => { if (APP.shoreAct) APP.shoreAct(a); });
  };
  const input = () => new Promise((resolve) => {
    if (APP.auto) { setTimeout(() => { APP._shoreAuto = (APP._shoreAuto || 0) + 1; resolve(APP._shoreAuto > 14 ? 'leave' : 'n'); }, 260 / APP.speed); return; }
    APP.shoreAct = (a) => { APP.shoreAct = null; APP.shoreKey = null; resolve(a); };
    APP.shoreKey = (k) => {
      const m = { ArrowUp: 'n', ArrowDown: 's', ArrowLeft: 'w', ArrowRight: 'e', ' ': 'wait', Escape: 'leave' }[k];
      if (m && APP.shoreAct) APP.shoreAct(m);
    };
  });
  const restore = () => { APP.backdrop.setShore(s); APP.backdrop.setMode('shore'); boardVisible(false); UI.hudShow(true); shoreHUD(); };
  boardVisible(false); UI.hudShow(true); APP.backdrop.setShore(s); APP.backdrop.setMode('shore');
  APP.music.setContext('chronicle');
  if (!s.seenLanding) { s.seenLanding = 1; save(); await UI.talk(SHORE_TALK.landing, { bg: true, title: ['THE WIDER CHRONICLE', 'THE OTHER SHORE', 'a rogue world at the Hem · by lamp gate', 'Walk. Count in sevens. Do not thank anybody.'] }); }
  log('Landed by buggy. The gate behind you is already unlit, which is to say: open, in its phase.');
  restore();
  for (;;) {
    shoreHUD();
    const a = await input();
    APP.shoreKey = null; APP.shoreAct = null;
    if (a === 'leave') break;
    if (a === 'mark') { s.marks[s.chart + ':' + s.x + ',' + s.y] = 1; log('You carve a tally mark. In sevens, out of new habit.'); save(); continue; }
    const d = { n: [0, -1], s: [0, 1], w: [-1, 0], e: [1, 0], wait: [0, 0] }[a];
    if (!d) continue;
    const r = OW.stepShore(s, d[0], d[1]);
    if (r.gated) { log(`The lamp gate takes the buggy without lighting. ${chartName()}, all at once.`); await UI.flight('gate'); restore(); }
    if (r.dig) log('The buggy unearths a filed thing. Unidentified, for now.');
    if (r.harvest) log(`Harvested: ${r.harvest}. The seam rests.`);
    if (r.summarised) log('The swamp summarises one unidentified thing into warm grey nothing.');
    if (r.encounter) {
      log('A patrol. The board decides, as boards do.');
      await playKeeping(r.encounter);
      restore(); save(); continue;
    }
    const loc = r.loc;
    if (loc && (loc.kind === 'town' || loc.kind === 'outpost')) {
      const talkId = loc.kind === 'town' ? loc.id : loc.planet;
      await UI.talk(SHORE_TALK[talkId] || SHORE_TALK.t1, { bg: true, title: [chartName(), loc.name, 'a daughter house'] });
      const ip = OW.identifyAll(s), tp = OW.tradeHarvest(s);
      if (ip) log(`Read and filed: +${ip} points of unidentified things.`);
      if (tp) log(`Cargo traded at the house: +${tp} points.`);
      if (!s.towns[talkId]) { s.towns[talkId] = 1; log(OW.TALLEY_WORDS[(Object.keys(s.towns).length - 1) % OW.TALLEY_WORDS.length]); }
      save(); restore(); continue;
    }
    if (loc && loc.kind === 'seal' && !s.seals[loc.id]) {
      await UI.talk(SHORE_TALK.seal, { bg: true, title: [chartName(), loc.name, 'kept under telegraphs'] });
      const rr = await playKeeping(loc.board);
      if (rr && rr.won) { s.seals[loc.id] = 1; log(`${loc.name} is yours. ${Object.keys(s.seals).length}/4.**`); }
      save(); restore(); continue;
    }
    if (loc && loc.kind === 'citadel') {
      if (Object.keys(s.seals).length < 4) { await UI.talk(SHORE_TALK.citadelLocked, { bg: true, title: ['THE OTHER SHORE', 'THE CITADEL', 'an audience, eventually'] }); restore(); continue; }
      if (!s.citadel) {
        if (!s.seenCitadelFlight) { s.seenCitadelFlight = 1; save(); await UI.flight('citadel'); restore(); }
        await UI.talk(SHORE_TALK.citadelOpen, { bg: true, title: ['THE OTHER SHORE', 'THE CITADEL', 'the core, in person'] });
        const rr = await playKeeping(OW.CITADEL.board);
        if (rr && rr.won) { s.citadel = true; s.points += 2000; save(); await UI.talk(SHORE_TALK.epilogue, { bg: true, title: ['THE OTHER SHORE', 'END OF THE EXPEDITION', 'filed under help, unsolicited, ongoing'] }); break; }
        restore(); continue;
      }
      log('The Citadel recomputes. It will be some time.'); continue;
    }
    save();
  }
  APP.shoreKey = null; APP.shoreAct = null; APP._shoreAuto = 0;
  UI.hudShow(false); APP.backdrop.setMode('spiral'); save();
}

async function chronicle() {
  for (;;) {
    if (APP.cheatEpisodeId) {
      const id = APP.cheatEpisodeId; APP.cheatEpisodeId = null;
      const r = await playKeeping(id);
      await afterKeeping(id, r);
      if (APP.finished && APP.auto) return;
      continue;
    }
    APP.music.setContext('title');
    APP.backdrop.setMode('spiral');
    const pick = await UI.timeline(APP.campaign, S.unlocked);
    if (pick.go === 'title') return;
    if (pick.go === 'unlock') { setUnlockAll(); continue; }
    if (pick.go === 'almanac') { APP.music.setContext('chronicle'); await UI.almanac(APP.campaign); continue; }
    if (pick.go === 'reliquary') { APP.music.setContext('chronicle'); await UI.reliquary(APP.campaign); continue; }
    if (pick.go === 'leaves') { APP.music.setContext('chronicle'); await UI.leaves(APP.campaign); continue; }
    if (pick.go === 'commonplace') { APP.music.setContext('chronicle'); await UI.commonplace(APP.campaign); continue; }
    if (pick.go === 'expedition') { await expedition(); continue; }
    if (pick.go === 'keep') {
      const r = await playKeeping(pick.id);
      await afterKeeping(pick.id, r);
      if (APP.finished && APP.auto) return;
    }
  }
}

async function coldOpen() {
  APP.music.setContext('sigma');
  APP.backdrop.setMode('clock');
  await UI.talk(FIRST_PAUSE_SCENE, { bg: true, title: ['PROLOGUE', 'THE FIRST PAUSE', 'Olduvai · about 1,500,000 years before the Wrong Clock', '“An ancient caveman who is long gone said we need to pause rocks until we can figure out what’s going on.” — Pause The Rocks, Douglas P. Stoothoff'] });
  APP.music.setContext('crawl');
  await UI.crawl(1);
}

async function titleLoop() {
  for (;;) {
    boardVisible(false);
    APP.music.setContext('title');
    APP.backdrop.setMode('clock');
    const has = !!(APP.campaign && Object.keys(APP.campaign.best).length);
    const choice = APP.auto ? (has ? 'continue' : 'new') : await UI.title(has);
    audio(); APP.music.start();
    if (choice === 'new') { APP.campaign = { ...S.newCampaign(), relics: [], cheatUnlockAll: !!APP.cheatUnlockAll }; save(); await coldOpen(); await chronicle(); }
    else if (choice === 'unlock') { setUnlockAll(); await chronicle(); }
    else if (choice === 'continue' || choice === 'timeline') { if (!APP.campaign) APP.campaign = { ...S.newCampaign(), relics: [] }; if (APP.cheatUnlockAll) APP.campaign.cheatUnlockAll = true; await chronicle(); }
    else if (choice === 'almanac') await UI.almanac(APP.campaign || S.newCampaign());
    else if (choice === 'reliquary') await UI.reliquary(APP.campaign || { ...S.newCampaign(), relics: [] });
    else if (choice === 'archive') await UI.archive();
    else if (choice === 'hall') await UI.hall();
    else if (choice === 'help') await UI.help();
    else if (choice === 'made') await UI.made();
    if (APP.auto && APP.finished) return;
  }
}

// ── keys ─────────────────────────────────────────────────────────────────────────────────────
function onKey(e) {
  const k = e.key;
  if (e.shiftKey && (e.code === 'KeyM' || k === 'M' || k === 'm')) { APP.music.shuffle(); return; }
  if (k === 'm' || k === 'M') { APP.music.toggle(); return; }
  const cheat = e.shiftKey ? { KeyU: 'unlock', KeyK: 'win', KeyD: '>', KeyG: ':', KeyE: 'episode' }[e.code] : null;
  if (cheat && !APP.auto) {
    e.preventDefault();
    if (cheat === 'unlock') {
      setUnlockAll();
      if (UI.UI.cheatUnlock) UI.UI.cheatUnlock();
      else if (ctl.state && $('hud').classList.contains('on') && !$('cards').children.length) { ctl.log('CHEAT: every chapter is open. No years were invented.'); refresh(); }
      return;
    }
    if (cheat === 'episode') {
      queueCheatEpisode();
      if (ctl.state && ctl.done && $('hud').classList.contains('on') && !$('cards').children.length) {
        const done = ctl.done, had = ctl.state; ctl.done = null;
        done({ won: false, living: 0, target: had.target, years: 0, maxYears: keepYears(had.id), points: 0, expired: 0, converted: 0, round: had.round, abandoned: true, cheatEpisode: true });
      } else if (UI.UI.cheatUnlock) UI.UI.cheatUnlock();
      return;
    }
    if (cheat === 'win') {
      if (ctl.state && $('hud').classList.contains('on') && !$('cards').children.length) ctl.cheatWin();
      return;
    }
    if ($('cards').children.length) {
      if (cheat === ':' && UI.UI.cheatSkip) UI.UI.cheatSkip();
      else if (UI.UI.onKey) UI.UI.onKey(cheat);
      return;
    }
    return;
  }
  if (UI.UI.onKey && $('cards').children.length) { UI.UI.onKey(k); if (k === ' ' || k.startsWith('Arrow')) e.preventDefault(); return; }
  if (APP.shoreKey) { APP.shoreKey(k); if (k === ' ' || k.startsWith('Arrow')) e.preventDefault(); return; }
  if (!ctl.state || ctl.state.phase !== 'player' || !$('hud').classList.contains('on')) return;
  const s = ctl.state;
  if (k >= '1' && k <= '4') { const q = s.keepers[+k - 1]; if (q && q.hp > 0) ctl.select(q.id); }
  else if (k === 'Tab') { e.preventDefault(); const alive = s.keepers.filter((q) => q.hp > 0 && !q.acted); if (alive.length) { const i = alive.findIndex((q) => q.id === ctl.sel); ctl.select(alive[(i + 1) % alive.length].id); } }
  else if (k === ' ') { e.preventDefault(); ctl.endTurn(); }
  else if (k === 'u' || k === 'U') ctl.undoOne();
  else if (k === 't' || k === 'T') ctl.autoTurn();
  else if (k === 'Escape') pauseMenu();
  else if (k.startsWith('Arrow')) {
    e.preventDefault();
    const c = ctl.cursor || (ctl.sel ? (({ x, y }) => ({ x, y }))(s.keepers.find((q) => q.id === ctl.sel)) : { x: 3, y: 3 });
    const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[k];
    ctl.cursor = { x: Math.max(0, Math.min(7, c.x + d[0])), y: Math.max(0, Math.min(7, c.y + d[1])) };
  } else if (k === 'Enter' && ctl.cursor) ctl.onTile(ctl.cursor.x, ctl.cursor.y);
  else if (k === 'h' || k === 'H' || k === 'z' || k === 'Z') pauseMenu('help');
}

async function pauseMenu(go) {
  if (APP.busy) return;
  const had = ctl.state;
  if (go === 'help') { await UI.help(); return; }
  const el = document.createElement('div');
  el.className = 'card dim';
  el.innerHTML = `<div class="panel menu" style="width:420px"><h2>PAUSED</h2>
    <button class="btn" id="pResume">RESUME <small>ESC</small></button><button class="btn" id="pHelp">HOW TO PLAY</button>
    <button class="btn" id="pAuto">AUTOPILOT THIS TURN <small>T</small></button><button class="btn" id="pRestart">RESTART THIS KEEPING</button>
    <button class="btn" id="pMusic">MUSIC ON / OFF <small>M</small></button><button class="btn" id="pRetire">RETIRE: CARVE YOUR INITIALS</button><button class="btn red" id="pQuit">ABANDON TO THE TIMELINE</button></div>`;
  $('cards').appendChild(el);
  const pick = await new Promise((r) => {
    for (const id of ['pResume', 'pHelp', 'pAuto', 'pRestart', 'pMusic', 'pRetire', 'pQuit']) el.querySelector('#' + id).onclick = () => r(id);
    UI.UI.onKey = (k) => { if (k === 'Escape') r('pResume'); };
  });
  UI.UI.onKey = null; el.remove();
  if (pick === 'pHelp') { await UI.help(); UI.clearCards(); }
  if (pick === 'pAuto') ctl.autoTurn();
  if (pick === 'pMusic') APP.music.toggle();
  if (pick === 'pRetire') { const e = await UI.carve(APP.campaign || {}); if (!e) await UI.hall(); UI.clearCards(); }
  if ((pick === 'pRestart' || pick === 'pQuit') && had && ctl.done) {
    const d = ctl.done; ctl.done = null;
    if (pick === 'pRestart') { ctl.state = S.newKeeping(ctl.keep.id, 20261207); APP.board.setKeeping(ctl.state, ctl.keep.skin); ctl.done = d; ctl.sel = ctl.state.keepers[0].id; refresh(); }
    else d({ won: false, living: 0, target: had.target, years: 0, maxYears: keepYears(had.id), points: 0, expired: 0, converted: 0, round: had.round, abandoned: true });
  }
}

// ── the self-check (smoke, the Electron probe, HOW THIS WAS MADE) ────────────────────────────
APP.selfCheck = async function selfCheck(full = true) {
  const checks = [];
  const add = (name, ok, detail = '') => checks.push({ name, ok: !!ok, detail: String(detail) });
  add('version', VERSION === '0.50' || /^\d+\.\d\d$/.test(VERSION), VERSION);
  add('renderer', APP.game && APP.game.renderer, APP.game && APP.game.renderer && (APP.game.renderer.type === 2 ? 'WEBGL' : 'CANVAS'));
  const rep = K.report || { adopted: [] };
  const langs = languageSummary();
  add('kernels_wasm', (rep.adopted || []).length >= 25, Object.entries(langs).filter(([, v]) => v.wasm).map(([l]) => l).join(',') + ` · ${(rep.adopted || []).length}/31 adopted`);
  add('wrong_clock', greekNumeral(2226) === '͵ΒΣΚϚ' && greekNumeral(2226, true) === '͵ΒΚϚ', greekNumeral(2226) + ' → ' + greekNumeral(2226, true));
  add('evercookie_age', K.cal_age_days(K.cal_jdn(1977, 6, 13), K.cal_jdn(2026, 12, 7)) === 18074, '18,074 days on 7 Dec 2026');
  add('house_formats', assetReport.stl === 'file' && assetReport.qoi === 'file' && assetReport.dxf === 'file', `stl ${assetReport.facets} facets · qoi ${assetReport.qoiSize || assetReport.qoi} · dxf ${assetReport.dxfSegments} segments`);
  add('music_tracks', MUSIC_DB.length === 75, MUSIC_DB.length);
  add('music_shuffle', !!(APP.music && APP.music.bShuffle && APP.music.bShuffle.textContent === '⇄' && typeof APP.music.shuffle === 'function'), '4th button ⇄ · full-catalogue shuffle (Shift+M)');
  add('music_links_all_five', MUSIC_DB.every((t) => ['spotify', 'soundcloud', 'tidal', 'amazon', 'apple'].every((s) => /^https?:/.test((t.urls || {})[s] || ''))), MUSIC_DB.length);
  add('opus', APP.music && APP.music.opus, 'ogg/opus');
  add('midi_cabinet', MIDI_DB.length >= 100 && [1, 2, 3].every((e) => MIDI_DB.some((m) => m.ep === e)), `${MIDI_DB.length} · I ${MIDI_DB.filter((m) => m.ep === 1).length} · II ${MIDI_DB.filter((m) => m.ep === 2).length} · III ${MIDI_DB.filter((m) => m.ep === 3).length}`);
  add('accents', ACCENTS.length === 50 && ACCENT_YEARS_TOTAL === 200, `${ACCENTS.length} Accents · ${ACCENT_YEARS_TOTAL} years`);
  add('keepings', KEEPINGS.length === 43 && KEEPINGS.filter((k) => k.pres).length === 4, KEEPINGS.length + ' (32 year-bearing + 4 bridges + 3 true-date + the four-battle war against Sara)');
  add('hall_of_keepers', hallCheck(), 'score includes years and relics, an empty chronicle earns no place');
  add('claudia_long_voice', CLAUDIA_LONG_LINES >= 60 && CLAUDIA_QUINTUPLE >= 100, `${CLAUDIA_LONG_LINES} long blended lines (Sara: ${SARA_DOCTRINE_LINES}) · ${CLAUDIA_QUINTUPLE} quintuple composites of her own clips`);
  add('leaves', Object.keys(LEAVES).length === KEEPINGS.length + SIDE_KEEPINGS.length, Object.keys(LEAVES).length + ` (${KEEPINGS.length} canonical + ${SIDE_KEEPINGS.length} chronicle)`);
  add('reliquary', RELICS.length * 3 >= PRIOR_GAMES * 2, `${RELICS.length}/${PRIOR_GAMES} prior games`);
  add('stemma', APPARATUS.length >= 15 && SIGLA.length >= 6, `${SIGLA.length} sigla · ${APPARATUS.length} apparatus entries`);
  const vc = voiceCheck(); add('character_voices', vc.distinct >= vc.speakers - 2, `${vc.distinct}/${vc.speakers} distinct`);
  add('portraits_photo', portraitCheck() === 'ok' && assetReport.photo === 'ok', 'photoreal dialogue atlas · generated sitters, no real likeness');
  add('visual_cortex', claudiaCheck() === 'ok' && assetReport.claudiaHeads === 'ok' && platesCheck() && !!APP.backdrop?.eraPlateReady?.(), 'Claudia advisor frames · nine episode plates · progress-gated backdrop plate');
  add('cheat_keys', S.cheatSelfCheck() === 'ok', 'Shift+U unlock all · Shift+K honest autopilot win · Shift+D/G/E skip and episode jump');
  add('endgame_war', !!ALL_KEEPINGS.find((k) => k.id === 'k40' && k.war) && ['k41', 'k42', 'k43', 'k40'].every((id) => KEEP_TEXT[id] && LEAVES[id] && ALL_KEEPINGS.find((k) => k.id === id).pres)
    && S.unlocked({ ...S.newCampaign(), best: { k39: { won: true } } }, 'k41') && S.unlocked({ ...S.newCampaign(), best: { k43: { won: true } } }, 'k40')
    && ['investiture', 'reveal', 'counsel', 'warOpen', 'assault', 'parley', 'sarafile', 'signed', 'lesserRobes', 'rimRescue', 'anointing', 'hqVisit', 'vaultRescue', 'bazaarMilk', 'belatedHandoff'].every((k) => (WAR_SCENES[k] || []).length), 'k39 opens THE WAR AGAINST SARA in four battles (k41 k42 k43 k40), fifteen war scenes, then victory and credits');
  if (full) {
    let years = 0, lost = [];
    for (const L of KEEPINGS) { const s = S.autoplay(L.id, 20261207); if (!s.result || !s.result.won) lost.push(L.id); years += s.result ? s.result.years : 0; }
    add('campaign_autopilot', !lost.length && years === 200, `${years}/200 years · lost: ${lost.join(',') || 'none'}`);
    const sideLost = [];
    for (const L of SIDE_KEEPINGS) { const s = S.autoplay(L.id, 20261207); if (!s.result || !s.result.won || s.result.years !== 0) sideLost.push(L.id); }
    add('chronicle_autopilot', !sideLost.length && SIDE_KEEPINGS.length === 131 && CHRONICLE_EPISODES.length === 21, `${SIDE_KEEPINGS.length - sideLost.length}/${SIDE_KEEPINGS.length} errands kept · 0 years by design · lost: ${sideLost.join(',') || 'none'}`);
    const shore = OW.shoreReport();
    add('other_shore', !shore.missing.length && shore.citadelSteps > 0 && shore.towns === 8 && shore.seals === 4 && shore.planetoids === 4, `64x64 + 4 planetoids · citadel ${shore.citadelSteps} steps on foot · gates ${shore.gates}`);
    add('flights', ['ep12', 'ep23', 'ep34', 'ep45', 'ep56', 'ep67', 'ep78', 'citadel', 'gate', 'annex1', 'annex4', 'annex5', 'annex6', 'annex8'].every((k) => FLIGHTS[k] && FLIGHTS[k].lines.length >= 1), Object.keys(FLIGHTS).length + ' flights rigged (7 joins, gate hops, annex firsts)');
    add('midi_visualiser', !!APP.music?.spec?.getContext('2d') && typeof window.AudioContext?.prototype.createAnalyser === 'function', 'music bar canvas and Web Audio analyser available');
  }
  return { marker: checks.every((c) => c.ok) ? 'UNTIMELY_SMOKE_SUCCESS' : 'UNTIMELY_SMOKE_PARTIAL', version: VERSION, checks };
};

// ── boot ─────────────────────────────────────────────────────────────────────────────────────
async function boot() {
  APP.campaign = load();
  await loadAssets();
  const report = await adoptWasm(5000);
  APP.wasm = report;
  APP.music = new MusicManager($('music'));
  APP.game = new Phaser.Game({
    type: Phaser.AUTO, parent: 'game-area', width: 1280, height: 720, backgroundColor: '#050302',
    scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
    render: { antialias: true }, banner: false,
    callbacks: { postBoot: () => setTimeout(fitStage, 30) },
  });
  APP.game.registry.set('ctl', ctl);
  APP.game.scene.add('backdrop', BackdropScene, true);
  APP.game.scene.add('board', BoardScene, true);
  await new Promise((r) => { const t = setInterval(() => { if (APP.game.scene.getScene('board') && APP.game.scene.getScene('board').layerTiles && APP.game.scene.getScene('backdrop').img) { clearInterval(t); r(); } }, 30); });
  APP.board = APP.game.scene.getScene('board');
  APP.backdrop = APP.game.scene.getScene('backdrop');
  $('stage').style.zIndex = 5;
  fitStage();
  window.addEventListener('resize', () => setTimeout(fitStage, 20));
  APP.game.scale.on('resize', () => setTimeout(fitStage, 20));
  setInterval(fitStage, 1000);
  document.addEventListener('keydown', onKey);
  document.addEventListener('pointerdown', () => { audio(); if (!APP.music.started && !APP.probe) APP.music.start(); }, { once: true });
  $('bEnd').onclick = () => { if (!APP.auto) ctl.endTurn(); };
  $('bUndo').onclick = () => ctl.undoOne();
  $('bAuto').onclick = () => { if (!APP.auto) ctl.autoTurn(); };
  $('bPause').onclick = () => pauseMenu();
  $('boot').classList.add('gone');
  setTimeout(() => $('boot').remove(), 700);
  APP.ready = true;
  if (PROBE) { APP.probe = true; APP.auto = true; UI.UI.auto = true; APP.speed = UI.UI.speed = 8; setMuted(true); APP.music.setEnabled(false); }
  titleLoop();
}

/** Autopilot from outside (the playthrough recorder, the Electron probe). */
APP.autopilot = function autopilot(speed = 3, fresh = true) {
  APP.auto = true; UI.UI.auto = true; APP.speed = UI.UI.speed = speed;
  if (fresh) APP.campaign = { ...S.newCampaign(), relics: [] };
};
/** Promo and test hook: show Keeping `id` after `turns` autopilot turns (sim only), intents visible. */
APP.preview = function preview(id, turns = 1, seed = 20261207) {
  const L = ALL_KEEPINGS.find((k) => k.id === id);
  if (!APP.campaign) APP.campaign = { ...S.newCampaign(), relics: [] };
  const s = S.newKeeping(id, seed);
  for (let i = 0; i < turns && s.phase === 'player'; i++) { S.autoTurn(s); S.endTurn(s); }
  s.events = [];
  ctl.state = s; ctl.keep = L; ctl.undo = []; ctl.logLines = []; ctl.done = null;
  ctl.sel = (s.keepers.find((k) => k.hp > 0) || {}).id || null; ctl.mode = null;
  APP.board.setKeeping(s, L.skin);
  boardVisible(true);
  APP.music.setContext('ep' + L.ep);
  UI.clearCards();
  refresh();
  return { round: s.round, foes: s.foes.length, living: S.countLiving(s) };
};
APP.hideBoard = () => boardVisible(false);
APP.ctl = ctl;
APP.cueLog = CUE_LOG;
APP.OW = OW;
APP.S = S;
APP.UI = UI;

boot().catch((e) => { console.error(e); const b = $('boot'); if (b) b.innerHTML = 'THE UNTIMELY<small>boot failed: ' + String(e).replace(/</g, '&lt;') + '</small>'; });
