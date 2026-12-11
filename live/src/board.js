// board.js — the two Phaser scenes.
//   BackdropScene: the Wrong Clock (STL, decoded by assets.js) turning as a wireframe behind the cards,
//                  a starfield, and the Accent spiral (DXF). Visible whenever the board is not.
//   BoardScene:    a Keeping: tiles, shelves and copies, Keepers and enemies, telegraphed intents,
//                  highlights, and the animations the sim's events ask for. It owns no rules: main.js
//                  holds the state and calls sync()/play(); the scene reports clicks through ctl.onTile.
import { TILE, SKINS, CLASS_COLOR, FACTION_COLOR, boardCanvas, copyCanvas, foeCanvas, keeperCanvas } from './art.js';
import { store, drawFace, drawWire, drawDXF } from './assets.js';
import { drawCastFace, claudiaHeadRow } from './portraits.js';
import { FOES, CLASSES, keeperAt } from './sim.js';
import { CAST } from './story.js';
import { EXTRA_CAST } from './levels.js';
import { chart as owChart, TOWNS, SEALS, GATES, CITADEL, LANDING, PLANETOIDS, phaseOf } from './overworld.js';

export const BX = 36, BY = 78;
export const tileCenter = (x, y) => ({ x: BX + x * TILE + TILE / 2, y: BY + y * TILE + TILE / 2 });
export const faceOf = (who) => (CAST[who] || EXTRA_CAST[who] || { face: 0 }).face;

export class BackdropScene extends Phaser.Scene {
  constructor() { super('backdrop'); }
  create() {
    this.t = 0;
    this.mode = 'clock';
    this.cv = document.createElement('canvas'); this.cv.width = 1280; this.cv.height = 720;
    this.textures.addCanvas('backdrop-cv', this.cv);
    this.img = this.add.image(0, 0, 'backdrop-cv').setOrigin(0, 0);
    this.stars = [];
    let h = 2166136261;
    for (let i = 0; i < 260; i++) { h = Math.imul(h ^ i, 16777619) >>> 0; this.stars.push([h % 1280, (h >>> 11) % 720, 0.3 + ((h >>> 3) % 70) / 100]); }
    this.clouds = [];
    for (let i = 0; i < 9; i++) { h = Math.imul(h ^ (i * 31 + 7), 16777619) >>> 0; this.clouds.push([h % 1400, 40 + (h >>> 9) % 300, 60 + (h >>> 5) % 90, 6 + (h % 9)]); }
    // Claudia walks the backdrop (photographic sheets, keyed at build time). Scenes unlock with
    // campaign progress and are drawn at random from the full set up to the player's stage.
    this.maxEp = 1;
    this.sheets = {};
    for (const [k, src] of [['walk', 'assets/img/claudia-walk.png'], ['ray', 'assets/img/claudia-ray.png'], ['plates', 'assets/img/backdrop-plates.webp']]) {
      const im = new Image(); im.onload = () => { this.sheets[k] = im; }; im.src = src;
    }
    this.wk = null;
  }
  setMode(m) { this.mode = m; }
  setProgress(ep) { this.maxEp = Math.max(1, Math.min(9, ep | 0)); }
  eraPlateIndex() { return this.maxEp - 1; }
  eraPlateReady() { return !!this.sheets.plates; }
  drawEraPlate(g) {
    const img = this.sheets.plates; if (!img) return;
    const i = this.eraPlateIndex(), sx = (i % 3) * 320, sy = Math.floor(i / 3) * 320;
    g.save();
    g.globalAlpha = 0.22;
    g.drawImage(img, sx, sy, 320, 320, 958, 66, 260, 260);
    g.globalAlpha = 0.62; g.strokeStyle = 'rgba(232,214,168,.55)'; g.lineWidth = 2; g.strokeRect(957, 65, 262, 262);
    g.restore();
  }
  pickScene() {
    const P = BackdropScene.SCENES.filter((s) => s.minEp <= this.maxEp);
    const s = P[Math.floor(Math.random() * P.length)] || BackdropScene.SCENES[0];
    const dir = s.fromRight ? -1 : 1;
    this.wk = { s, dir, x: dir > 0 ? (s.still ? 520 : -130) : 1280, phase: s.still ? 'hold' : 'enter', t: 0, step: Math.random() * 4 };
    if (s.still) this.wk.x = 520;
    if (!this._wkFirst) { this._wkFirst = 1; if (!s.still && dir > 0) this.wk.x = 240; }
  }
  drawProp(g, kind, cx, gy) {
    g.save(); g.strokeStyle = 'rgba(232,214,168,.55)'; g.lineWidth = 2; g.globalAlpha = 0.8;
    if (kind === 'gear') { for (const [r, ox] of [[26, -18], [17, 22]]) { g.beginPath(); g.arc(cx + ox, gy - 30, r, 0, 7); g.stroke(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + this.t * 0.4; g.beginPath(); g.moveTo(cx + ox + r * Math.cos(a), gy - 30 + r * Math.sin(a)); g.lineTo(cx + ox + (r + 6) * Math.cos(a), gy - 30 + (r + 6) * Math.sin(a)); g.stroke(); } } }
    else if (kind === 'arch') { g.beginPath(); g.arc(cx, gy - 70, 52, Math.PI, 0); g.stroke(); g.beginPath(); g.moveTo(cx - 52, gy - 70); g.lineTo(cx - 52, gy); g.moveTo(cx + 52, gy - 70); g.lineTo(cx + 52, gy); g.stroke(); }
    else if (kind === 'dome') { g.beginPath(); g.arc(cx, gy - 44, 58, Math.PI, 0); g.stroke(); g.beginPath(); g.moveTo(cx - 58, gy); g.lineTo(cx + 58, gy); g.moveTo(cx, gy - 102); g.lineTo(cx + 30, gy - 128); g.stroke(); }
    else if (kind === 'frame') { g.strokeRect(cx - 55, gy - 84, 110, 84); for (let i = 1; i < 5; i++) { g.beginPath(); g.moveTo(cx - 55 + i * 22, gy - 84); g.lineTo(cx - 55 + i * 22, gy); g.stroke(); } }
    else if (kind === 'drawer') { g.strokeRect(cx - 70, gy - 46, 140, 46); g.beginPath(); g.arc(cx, gy - 23, 7, 0, 7); g.stroke(); }
    else if (kind === 'rack') { for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(cx + i * 26, gy - 110); g.lineTo(cx + i * 26, gy); g.stroke(); g.fillStyle = 'rgba(140,230,255,.7)'; g.fillRect(cx + i * 26 - 2, gy - 96 + ((i + 2) % 3) * 22, 4, 4); } }
    else if (kind === 'lamp') { const gr = g.createRadialGradient(cx, gy - 90, 4, cx, gy - 90, 90); gr.addColorStop(0, 'rgba(255,211,74,.5)'); gr.addColorStop(1, 'rgba(255,211,74,0)'); g.fillStyle = gr; g.beginPath(); g.arc(cx, gy - 90, 90, 0, 7); g.fill(); g.beginPath(); g.arc(cx, gy - 90, 13, 0, 7); g.stroke(); }
    else if (kind === 'scrolls') { for (let i = 0; i < 3; i++) { g.strokeRect(cx - 60 + i * 44, gy - 58, 30, 58); g.beginPath(); g.moveTo(cx - 54 + i * 44, gy - 42); g.lineTo(cx - 36 + i * 44, gy - 42); g.moveTo(cx - 54 + i * 44, gy - 28); g.lineTo(cx - 36 + i * 44, gy - 28); g.stroke(); } }
    g.restore();
  }
  drawClaudia(g, dt) {
    const img0 = this.sheets.walk; if (!img0) return;
    if (!this.wk) this.pickScene();
    const W = this.wk, S = W.s, GY = 688, H = S.h || 188;
    const img = (S.sheet === 'ray' && this.sheets.ray) ? this.sheets.ray : img0;
    const FRAMES = (img === this.sheets.ray) ? 4 : 16;
    const fw = img.width / FRAMES, fh = img.height, dw = H * fw / fh;
    W.t += dt;
    if (S.still) {
      if (W.t > (S.hold || 6)) { this.pickScene(); return; }
    } else if (S.id === 'peek') {
      const target = 300;
      if (W.phase === 'enter') { W.x += S.speed * dt; if (W.x >= target) W.phase = 'hold'; }
      else if (W.phase === 'hold') { if (W.t > 2.2) W.phase = 'exit'; }
      else { W.x -= S.speed * dt; if (W.x < -dw - 20) { this.pickScene(); return; } }
    } else if (S.hold) {
      const c = 640 - dw / 2;
      if (W.phase === 'enter') { W.x += W.dir * S.speed * dt; if ((W.dir > 0 && W.x >= c) || (W.dir < 0 && W.x <= c)) { W.x = c; W.phase = 'hold'; W.t = 0; } }
      else if (W.phase === 'hold') { if (W.t > S.hold) W.phase = 'exit'; }
      else { W.x += W.dir * S.speed * dt; if (W.x < -dw - 30 || W.x > 1310) { this.pickScene(); return; } }
    } else {
      W.x += W.dir * S.speed * dt;
      if (W.x < -dw - 30 || W.x > 1310) { this.pickScene(); return; }
    }
    const moving = !S.still && W.phase !== 'hold';
    // Stride-locked stepping: one full walk cycle covers a fixed ground distance, so feet never skate.
    if (moving) W.step += dt * S.speed * FRAMES / (H * 0.9);
    let frame = Math.floor(W.step) % FRAMES;
    if (S.id === 'ray-aim') { const cyc = [0, 1, 2, 3, 3, 2]; frame = cyc[Math.floor(W.t * 1.6) % cyc.length]; }
    if (S.id === 'ray-walk' || S.id === 'return-walk') frame = 0;
    if (S.still && S.sheet === 'ray' && S.id !== 'ray-aim') frame = 0;
    if (!moving && !S.still) frame = 1;
    const bounce = moving ? (0.5 - 0.5 * Math.cos(W.step / FRAMES * Math.PI * 4)) * (S.bounce || 4) : Math.sin(this.t * 1.4) * 1.2;
    const duck = (S.id === 'duck' && W.phase === 'hold') ? 26 : 0;
    if (S.prop) this.drawProp(g, S.prop, 640, GY);
    g.save();
    g.globalAlpha = 0.96;
    const dy = GY - H - bounce + duck;
    if (W.dir < 0) { g.translate(W.x + dw, dy); g.scale(-1, 1); g.drawImage(img, frame * fw, 0, fw, fh, 0, 0, dw, H); }
    else g.drawImage(img, frame * fw, 0, fw, fh, W.x, dy, dw, H);
    g.restore();
    if (S.id === 'ray-aim' && frame >= 2) {
      const mx = W.x + dw * 0.94, my = dy + H * 0.30;
      g.save(); g.strokeStyle = `rgba(140,230,255,${0.55 + 0.35 * Math.sin(this.t * 40)})`; g.lineWidth = 2.5;
      g.beginPath(); g.moveTo(mx, my); g.lineTo(mx + 330, my - 6); g.stroke();
      g.fillStyle = 'rgba(255,242,208,.9)'; g.beginPath(); g.arc(mx + 330, my - 6, 3 + Math.sin(this.t * 30) * 1.2, 0, 7); g.fill(); g.restore();
    }
  }
  setShore(s) { this.shore = s; }
  shoreTiles() {
    if (this._shoreTiles) return this._shoreTiles;
    const TS = 88, BASE = ['#14354f', '#93a5ad', '#705a3e', '#c9a86a', '#3d5f4c', '#332619', '#cdbb96', '#c9a23a'];
    const hash = (a, b) => { let h = Math.imul(a ^ 2166136261, 16777619) >>> 0; h = Math.imul(h ^ b, 16777619) >>> 0; return h; };
    const sets = [];
    for (let t = 0; t < 8; t++) {
      sets[t] = [];
      for (let v = 0; v < 4; v++) {
        const cv = document.createElement('canvas'); cv.width = TS; cv.height = TS;
        const q = cv.getContext('2d');
        q.fillStyle = BASE[t]; q.fillRect(0, 0, TS, TS);
        const grdT = q.createLinearGradient(0, 0, TS, TS);
        grdT.addColorStop(0, 'rgba(255,245,214,.14)'); grdT.addColorStop(1, 'rgba(0,0,0,.22)');
        q.fillStyle = grdT; q.fillRect(0, 0, TS, TS);
        for (let i = 0; i < 120; i++) { const h = hash(t * 977 + v * 131, i * 17); q.fillStyle = `rgba(${h % 2 ? '255,242,208' : '8,5,2'},${0.10 + (h % 10) / 55})`; q.fillRect(h % TS, (h >>> 8) % TS, 3, 3); }
        q.lineWidth = 2.2;
        if (t === 0) { q.strokeStyle = 'rgba(205,235,255,.65)'; for (let i = 0; i < 4; i++) { const h = hash(v * 7 + 1, i * 29); q.beginPath(); q.moveTo(h % TS, (h >>> 6) % TS); q.lineTo((h >>> 4) % TS, (h >>> 11) % TS); q.lineTo((h >>> 3) % TS, (h >>> 13) % TS); q.stroke(); } }
        if (t === 1) { q.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < 14; i++) { const h = hash(v * 11 + 4, i * 31); q.fillRect(h % TS, (h >>> 8) % TS, 3, 2); } }
        if (t === 2 || t === 7) { q.strokeStyle = 'rgba(16,9,3,.6)'; for (let i = 0; i < 5; i++) { const yy = 12 + ((hash(v, i) >>> 5) % 62); q.beginPath(); q.moveTo(3, yy); q.lineTo(TS - 4, yy + ((hash(v, i * 3) % 13) - 6)); q.stroke(); } q.strokeStyle = 'rgba(255,240,200,.28)'; for (let i = 0; i < 3; i++) { const yy = 16 + ((hash(v, i * 7) >>> 5) % 56); q.beginPath(); q.moveTo(3, yy); q.lineTo(TS - 4, yy + 4); q.stroke(); } }
        if (t === 3) { q.fillStyle = 'rgba(255,211,74,.95)'; for (let i = 0; i < 7; i++) { const h = hash(v * 13 + 2, i * 37); q.beginPath(); q.arc(8 + h % 70, 8 + (h >>> 7) % 70, 3.2, 0, 7); q.fill(); } }
        if (t === 4) { q.fillStyle = 'rgba(185,225,195,.4)'; for (let i = 0; i < 9; i++) { const h = hash(v * 19 + 3, i * 41); q.beginPath(); q.arc(6 + h % 74, 6 + (h >>> 7) % 74, 3 + h % 5, 0, 7); q.fill(); } }
        if (t === 5) { q.strokeStyle = 'rgba(240,226,192,.4)'; q.lineWidth = 3; for (let i = 0; i < 5; i++) { q.beginPath(); q.moveTo(i * 19 + (v % 5), TS); q.lineTo(i * 19 + 14, 8); q.stroke(); } }
        if (t === 6) { q.fillStyle = 'rgba(90,64,32,.55)'; q.fillRect(TS / 2 - 9, 0, 18, TS); q.fillStyle = 'rgba(255,242,208,.22)'; q.fillRect(TS / 2 - 2, 0, 4, TS); q.fillStyle = 'rgba(20,12,4,.35)'; for (let i = 0; i < 5; i++) q.fillRect(6 + (hash(v, i * 53) % 70), (hash(v, i * 59) >>> 6) % TS, 5, 3); }
        if (t === 7) { q.fillStyle = '#fff2b0'; for (let i = 0; i < 5; i++) { const h = hash(v * 23 + 5, i * 43), x = 12 + h % 60, y = 12 + (h >>> 7) % 60; q.beginPath(); q.moveTo(x, y - 10); q.lineTo(x + 8, y + 8); q.lineTo(x - 8, y + 8); q.closePath(); q.fill(); } }
        q.fillStyle = 'rgba(255,245,214,.22)'; q.fillRect(0, 0, TS, 3); q.fillRect(0, 0, 3, TS);
        q.fillStyle = 'rgba(0,0,0,.34)'; q.fillRect(0, TS - 3, TS, 3); q.fillRect(TS - 3, 0, 3, TS);
        sets[t].push(cv);
      }
    }
    this._shoreTiles = sets;
    return sets;
  }
  drawShore(g) {
    const s = this.shore; if (!s) return;
    const c = owChart(s.chart), TS = 44, VW = 21, VH = 13, TILES = this.shoreTiles();
    const ox = Math.max(0, Math.min(c.w - VW, s.x - (VW >> 1))), oy = Math.max(0, Math.min(c.h - VH, s.y - (VH >> 1)));
    g.fillStyle = '#050302'; g.fillRect(0, 0, 1280, 720);
    const x0 = (1280 - VW * TS) / 2 - 90, y0 = (720 - VH * TS) / 2;
    const tid = (x, y) => (x >= 0 && y >= 0 && x < c.w && y < c.h ? c.tiles[y * c.w + x] : 0);
    for (let vy = 0; vy < VH; vy++) for (let vx = 0; vx < VW; vx++) {
      const x = ox + vx, y = oy + vy, t = tid(x, y), px = x0 + vx * TS, py = y0 + vy * TS;
      g.drawImage(TILES[t][(Math.imul(x ^ (y * 131), 2654435761) >>> 0) % 4], px, py, TS, TS);
      // edge transitions: shade toward unlike neighbours so shores and ridges read as landforms
      g.fillStyle = 'rgba(8,20,32,.4)';
      if (tid(x, y - 1) !== t) g.fillRect(px, py, TS, 3);
      if (tid(x - 1, y) !== t) g.fillRect(px, py, 3, TS);
      if (t === 4) { g.fillStyle = `rgba(190,235,205,${0.06 + 0.05 * Math.sin(this.t * 1.4 + x + y)})`; g.fillRect(px, py, TS, TS); }
      if (t === 7 && s.harvested[s.chart + ':' + x + ',' + y]) { g.fillStyle = 'rgba(20,12,4,.45)'; g.fillRect(px, py, TS, TS); }
    }
    const at = (x, y) => (x >= ox && y >= oy && x < ox + VW && y < oy + VH ? [x0 + (x - ox) * TS + TS / 2, y0 + (y - oy) * TS + TS / 2] : null);
    const icon = (x, y, kind, col) => {
      const p = at(x, y); if (!p) return; const [cx, cy] = p;
      g.fillStyle = col; g.strokeStyle = '#140d07'; g.lineWidth = 2;
      if (kind === 'town' || kind === 'outpost') { g.beginPath(); g.moveTo(cx - 11, cy + 2); g.lineTo(cx, cy - 11); g.lineTo(cx + 11, cy + 2); g.closePath(); g.fill(); g.stroke(); g.fillRect(cx - 8, cy + 2, 16, 10); g.strokeRect(cx - 8, cy + 2, 16, 10); }
      else if (kind === 'seal') { g.beginPath(); g.moveTo(cx, cy - 12); g.lineTo(cx + 9, cy); g.lineTo(cx, cy + 12); g.lineTo(cx - 9, cy); g.closePath(); g.fill(); g.stroke(); }
      else if (kind === 'citadel') { g.fillRect(cx - 8, cy - 14, 16, 26); g.strokeRect(cx - 8, cy - 14, 16, 26); g.beginPath(); g.moveTo(cx - 11, cy - 14); g.lineTo(cx, cy - 22); g.lineTo(cx + 11, cy - 14); g.closePath(); g.fill(); }
      else if (kind === 'gate') { g.beginPath(); g.arc(cx, cy, 12, 0, 7); g.strokeStyle = col; g.lineWidth = 3; g.stroke(); g.beginPath(); g.arc(cx, cy, 5, 0, 7); g.fill(); }
      else { g.beginPath(); g.moveTo(cx, cy - 12); g.lineTo(cx + 12, cy - 6); g.lineTo(cx, cy); g.closePath(); g.fill(); g.fillRect(cx - 1, cy - 12, 2, 20); }
    };
    if (s.chart === 'shore') {
      for (const t of TOWNS) icon(t.x, t.y, 'town', '#e8d6a8');
      for (const q of SEALS) icon(q.x, q.y, 'seal', s.seals[q.id] ? '#7fd36b' : '#d9a441');
      icon(CITADEL.x, CITADEL.y, 'citadel', '#c94a4a'); icon(LANDING.x, LANDING.y, 'flag', '#8ce6ff');
    } else {
      const P = PLANETOIDS.find((q) => q.id === s.chart);
      if (P) { icon(P.out.x, P.out.y, 'outpost', '#e8d6a8'); icon(P.home.x, P.home.y, 'flag', '#8ce6ff'); }
    }
    for (const gt of GATES.filter((q) => q.chart === s.chart)) icon(gt.x, gt.y, 'gate', phaseOf(s.steps) === gt.phase ? '#8ce6ff' : '#3d566b');
    g.font = 'bold 15px Cinzel, serif'; g.textAlign = 'center';
    for (const mk in s.marks) { const mc = mk.split(':')[0], xy = mk.split(':')[1]; if (mc === s.chart) { const [mx, my] = xy.split(',').map(Number), p = at(mx, my); if (p) { g.fillStyle = '#efe2c0'; g.fillText('|', p[0], p[1] + 5); } } }
    // the buggy: hull, canopy, wheels, lamp — facing from last movement
    const px = x0 + (s.x - ox) * TS + TS / 2, py = y0 + (s.y - oy) * TS + TS / 2;
    const face = this._shoreFace || 1;
    if (this._shorePrev && (this._shorePrev[0] !== s.x)) this._shoreFace = s.x > this._shorePrev[0] ? 1 : -1;
    this._shorePrev = [s.x, s.y];
    g.save(); g.translate(px, py); g.scale(this._shoreFace || face, 1);
    g.fillStyle = '#2a1d10'; g.fillRect(-13, -3, 26, 9);
    g.fillStyle = '#d9a441'; g.fillRect(-11, -6, 22, 6);
    g.fillStyle = '#8ce6ff'; g.fillRect(1, -11, 10, 6);
    g.fillStyle = '#140d07'; g.beginPath(); g.arc(-8, 8, 5, 0, 7); g.arc(9, 8, 5, 0, 7); g.fill();
    g.fillStyle = '#ffd34a'; g.beginPath(); g.arc(14, -3, 3, 0, 7); g.fill();
    g.restore();
    g.fillStyle = '#efe2c0'; g.font = '16px Cinzel, serif'; g.textAlign = 'left';
    g.fillText(s.chart === 'shore' ? 'THE OTHER SHORE · BUGGY EXPEDITION' : (PLANETOIDS.find((q) => q.id === s.chart) || {}).name || '', x0, y0 - 12);
    if (store.lamp) drawWire(g, store.lamp, 1140, 120, 40, this.t * 0.2, 0.35, '#ffd34a', 0.35);
  }
  update(_, dt) {
    this.t += dt / 1000;
    const g = this.cv.getContext('2d');
    if (this.mode === 'shore') { this.drawShore(g); this.textures.get('backdrop-cv').refresh(); return; }
    const grd = g.createRadialGradient(900, 300, 40, 760, 360, 900);
    grd.addColorStop(0, '#24180c'); grd.addColorStop(1, '#050302');
    g.fillStyle = grd; g.fillRect(0, 0, 1280, 720);
    for (const [x, y, a] of this.stars) { g.fillStyle = `rgba(240,226,192,${a * (0.6 + 0.4 * Math.sin(this.t * 1.3 + x))})`; g.fillRect(x, y, 1.5, 1.5); }
    // breathing transparency wash: two cloud layers at different rates (per-scanline alpha in spirit)
    for (let ci = 0; ci < this.clouds.length; ci++) {
      const [cx0, cy, cw, spd] = this.clouds[ci];
      const cx = ((cx0 + this.t * spd) % 1460) - 90;
      const grd2 = g.createRadialGradient(cx, cy, 4, cx, cy, cw);
      const a = ci % 2 ? 0.05 : 0.085;
      grd2.addColorStop(0, `rgba(232,214,168,${a})`); grd2.addColorStop(1, 'rgba(232,214,168,0)');
      g.fillStyle = grd2; g.beginPath(); g.ellipse(cx, cy, cw, cw * 0.32, 0, 0, 7); g.fill();
    }
    this.drawEraPlate(g);
    if (this.mode === 'orion') {
      drawWire(g, store.orion, 930, 330, 62, this.t * 0.35, 0.5, '#8ce6ff', 0.45);
      if (store.lamp) drawWire(g, store.lamp, 190, 170, 52, this.t * 0.2, 0.35, '#ffd34a', 0.4);
    } else if (this.mode === 'spiral') {
      drawDXF(g, store.spiral, 940, 340, 6.2, (L) => (L === 'EP1' ? '#c9733a' : L === 'EP2' ? '#3a8a7a' : L === 'EP3' ? '#4a6ad0' : L === 'SUN' ? '#ffd34a' : '#6b4a26'));
      if (store.drum) drawWire(g, store.drum, 190, 560, 54, this.t * 0.22, 0.45, '#c9733a', 0.4);
    } else {
      drawWire(g, store.clock, 930, 300, 78, this.t * 0.25, -0.5 + Math.sin(this.t * 0.2) * 0.25, '#d9a441', 0.42);
      drawDXF(g, store.sigils, 930, 610, 1.6, (L) => (L === 'PHOEBUS' ? '#f0c04088' : '#8ce6ffaa'));
      if (store.handaxe) drawWire(g, store.handaxe, 185, 545, 58, this.t * 0.18, 0.55, '#c9a86a', 0.42);
      // the flight plane in miniature under the dial: perspective strips scrolling to a horizon
      g.strokeStyle = 'rgba(217,164,65,0.28)'; g.lineWidth = 1;
      for (let i = 0; i < 11; i++) {
        const p = (i + (this.t * 0.55) % 1) / 11, yy = 586 + p * p * 128;
        g.globalAlpha = 0.12 + p * 0.5; g.beginPath(); g.moveTo(330 - p * 260, yy); g.lineTo(1030 + p * 180, yy); g.stroke();
      }
      g.globalAlpha = 1;
      for (let i = -4; i <= 4; i++) { g.globalAlpha = 0.16; g.beginPath(); g.moveTo(680 + i * 26, 586); g.lineTo(680 + i * 150, 714); g.stroke(); }
      g.globalAlpha = 1;
    }
    this.drawClaudia(g, Math.min(0.05, dt / 1000));
    this.textures.get('backdrop-cv').refresh();
  }
}
// Backdrop scenes by campaign stage: passive observer first (no carrier of her own yet, she
// informs and watches), then ever more physical, then combat, then the true date. The pool is
// always the full set up to the player's stage, picked at random per crossing.
BackdropScene.SCENES = [
  { id: 'walk', minEp: 1, speed: 52, bounce: 5 },
  { id: 'peek', minEp: 1, speed: 60, bounce: 5 },
  { id: 'glance', minEp: 1, speed: 52, bounce: 4, hold: 1.6 },
  { id: 'info', minEp: 1, speed: 52, bounce: 3, hold: 3.2, prop: 'scrolls' },
  { id: 'arch-walk', minEp: 2, speed: 54, bounce: 5, prop: 'arch' },
  { id: 'scroll-walk', minEp: 3, speed: 56, bounce: 5, prop: 'scrolls' },
  { id: 'gear-walk', minEp: 4, speed: 58, bounce: 5, prop: 'gear' },
  { id: 'dome-walk', minEp: 5, speed: 58, bounce: 5, prop: 'dome' },
  { id: 'stride', minEp: 6, speed: 84, bounce: 8, stepRate: 7.2 },
  { id: 'hop', minEp: 6, speed: 76, bounce: 14, stepRate: 8.4 },
  { id: 'frame-walk', minEp: 6, speed: 64, bounce: 6, prop: 'frame' },
  { id: 'duck', minEp: 7, speed: 60, bounce: 5, hold: 2.4, prop: 'drawer' },
  { id: 'ward-walk', minEp: 7, speed: 44, bounce: 4, prop: 'rack' },
  { id: 'ray-aim', minEp: 8, sheet: 'ray', still: true, hold: 7.5, prop: 'rack' },
  { id: 'ray-walk', minEp: 8, sheet: 'ray', speed: 66, bounce: 6, stepRate: 6.4 },
  { id: 'return-walk', minEp: 8, sheet: 'ray', speed: 62, bounce: 6, fromRight: true },
  { id: 'truedate', minEp: 9, speed: 30, bounce: 3, h: 224, prop: 'lamp' },
  { id: 'chair', minEp: 9, sheet: 'ray', still: true, hold: 6.5, h: 224, prop: 'lamp' },
];

export class BoardScene extends Phaser.Scene {
  constructor() { super('board'); }
  init() { this.ctl = this.registry.get('ctl'); }
  create() {
    this.layerTiles = this.add.image(BX, BY, '__DEFAULT').setOrigin(0, 0).setVisible(false);
    this.over = this.add.graphics();          // highlights and intents (redrawn each frame)
    this.copyLayer = this.add.container(0, 0);
    this.unitLayer = this.add.container(0, 0);
    this.fxLayer = this.add.container(0, 0);
    this.tokens = new Map();
    this.copies = new Map();
    this.skin = 'rhodes';
    this.input.on('pointerdown', (p) => {
      const x = Math.floor((p.x - BX) / TILE), y = Math.floor((p.y - BY) / TILE);
      if (x >= 0 && y >= 0 && x < 8 && y < 8 && this.ctl) this.ctl.onTile(x, y);
    });
    this.t = 0;
    this.events.emit('ready');
  }

  tex(key, make) { if (!this.textures.exists(key)) this.textures.addCanvas(key, make()); return key; }

  setKeeping(state, skin) {
    this.skin = skin;
    this.ep = state.ep || 1;
    const key = 'board-' + state.id;
    if (this.textures.exists(key)) this.textures.remove(key);
    this.textures.addCanvas(key, boardCanvas(state, skin));
    this.layerTiles.setTexture(key).setVisible(true);
    for (const t of this.tokens.values()) t.destroy();
    for (const c of this.copies.values()) c.destroy();
    this.tokens.clear(); this.copies.clear();
    this.sync(state);
  }

  keeperToken(k) {
    const face = faceOf(k.who);
    const ep = this.ep || 1;
    const key = this.tex('k-' + k.who + '-' + k.cls + '-e' + ep + (k.who === 'CLAUDIA' ? '-r' + claudiaHeadRow() : ''), () => keeperCanvas(k.cls, (canvas) => {
      if (!drawCastFace(canvas, k.who)) drawFace(canvas.getContext('2d'), face, 0, 0, canvas.width);
    }, ep));
    const ctr = this.add.container(0, 0);
    const img = this.add.image(0, -4, key).setDisplaySize(58, 58);
    const hp = this.add.graphics();
    ctr.add([img, hp]); ctr.hp = hp; ctr.kind = 'keeper';
    this.unitLayer.add(ctr);
    return ctr;
  }
  foeToken(f) {
    const F = FOES[f.type];
    const ep = this.ep || 1;
    // v0.95: Sara takes the field in person; her token is her photograph inside the burgundy ring.
    const key = f.type === 'sara'
      ? this.tex('f-sara-photo', () => { const c = foeCanvas(f.type, F.faction, ep); const g = c.getContext('2d'); const pc = document.createElement('canvas'); pc.width = pc.height = 128;
          if (drawCastFace(pc, 'SARA')) { g.save(); g.beginPath(); g.arc(32, 32, 24, 0, Math.PI * 2); g.clip(); g.drawImage(pc, 8, 8, 48, 48); g.restore(); g.strokeStyle = '#c23a5a'; g.lineWidth = 4; g.beginPath(); g.arc(32, 32, 26, 0, Math.PI * 2); g.stroke(); }
          return c; })
      : this.tex('f-' + f.type + '-e' + ep, () => foeCanvas(f.type, F.faction, ep));
    const ctr = this.add.container(0, 0);
    const img = this.add.image(0, -2, key).setDisplaySize(F.boss ? 66 : 56, F.boss ? 66 : 56);
    const res = this.add.graphics();
    ctr.add([img, res]); ctr.res = res; ctr.kind = 'foe';
    this.unitLayer.add(ctr);
    return ctr;
  }

  /** Put every token and copy exactly where the state says (after animations, or instantly). */
  sync(s) {
    const alive = new Set();
    for (const k of s.keepers) {
      if (k.hp <= 0) continue;
      alive.add(k.id);
      let t = this.tokens.get(k.id);
      if (!t) { t = this.keeperToken(k); this.tokens.set(k.id, t); }
      const c = tileCenter(k.x, k.y); t.setPosition(c.x, c.y);
      t.hp.clear();
      for (let i = 0; i < k.maxhp; i++) { t.hp.fillStyle(i < k.hp ? 0xe05a3a : 0x3a2a20, 1); t.hp.fillRect(-26 + i * 13, 26, 11, 6); }
      if (k.carry) { t.hp.fillStyle(0xefe2c0, 1); t.hp.fillRect(18, -32, 14, 12); t.hp.lineStyle(2, 0x5a3a18); t.hp.strokeRect(18, -32, 14, 12); }
      t.setAlpha(k.acted ? 0.72 : 1);
    }
    for (const f of s.foes) {
      alive.add(f.id);
      let t = this.tokens.get(f.id);
      if (!t) { t = this.foeToken(f); this.tokens.set(f.id, t); }
      const c = tileCenter(f.x, f.y); t.setPosition(c.x, c.y);
      t.res.clear();
      for (let i = 0; i < f.res; i++) { t.res.fillStyle(0xf0e0b0, 1); t.res.fillCircle(-20 + i * 9, 28, 3.5); }
    }
    for (const [id, t] of this.tokens) if (!alive.has(id)) { t.destroy(); this.tokens.delete(id); }
    const kind = (SKINS[this.skin] || SKINS.rhodes).copy;
    const want = new Set();
    for (const kk in s.shelves) {
      const sh = s.shelves[kk];
      if (!sh.copy && !sh.slop) continue;
      const id = kk + (sh.slop ? 's' : 'c');
      want.add(id);
      if (!this.copies.has(id)) {
        const key = this.tex('copy-' + kind + (sh.slop ? '-slop' : ''), () => copyCanvas(kind, sh.slop));
        const c = tileCenter(sh.x, sh.y);
        const img = this.add.image(c.x, c.y - 2, key).setDisplaySize(44, 44);
        this.copyLayer.add(img); this.copies.set(id, img);
      }
    }
    for (const [id, img] of this.copies) if (!want.has(id)) { img.destroy(); this.copies.delete(id); }
  }

  update(_, dt) {
    this.t += dt / 1000;
    const g = this.over; g.clear();
    const v = this.ctl && this.ctl.view ? this.ctl.view() : null;
    if (!v || !v.state) return;
    const s = v.state;
    // reachable tiles
    for (const p of v.reach || []) { g.fillStyle(0x5ab4ff, 0.22); g.fillRect(BX + p.x * TILE + 3, BY + p.y * TILE + 3, TILE - 6, TILE - 6); }
    // action targets
    for (const o of v.targets || []) {
      const c = tileCenter(o.x, o.y), r = 30 + Math.sin(this.t * 6) * 3;
      g.lineStyle(3, 0xffd34a, 0.9); g.strokeCircle(c.x, c.y, r);
    }
    // intents
    for (const f of s.foes) {
      if (!f.intent) continue;
      const col = Phaser.Display.Color.HexStringToColor(FACTION_COLOR[FOES[f.type].faction] || '#ff5a3a').color;
      const pulse = 0.25 + 0.12 * Math.sin(this.t * 5 + f.x);
      for (const t of f.intent.tiles) {
        g.fillStyle(f.intent.wait > 0 ? 0xf0c040 : 0xff3a1a, f.intent.wait > 0 ? 0.18 : pulse);
        g.fillRect(BX + t.x * TILE + 2, BY + t.y * TILE + 2, TILE - 4, TILE - 4);
        g.lineStyle(2, 0xff5a3a, 0.9); g.strokeRect(BX + t.x * TILE + 2, BY + t.y * TILE + 2, TILE - 4, TILE - 4);
      }
      const a = tileCenter(f.x, f.y), b = tileCenter(f.intent.primary.x, f.intent.primary.y);
      g.lineStyle(3, col, 0.85); g.lineBetween(a.x, a.y, b.x, b.y);
      const ang = Math.atan2(b.y - a.y, b.x - a.x);
      g.fillStyle(col, 0.95);
      g.fillTriangle(b.x - Math.cos(ang) * 10, b.y - Math.sin(ang) * 10, b.x - Math.cos(ang) * 22 - Math.sin(ang) * 7, b.y - Math.sin(ang) * 22 + Math.cos(ang) * 7, b.x - Math.cos(ang) * 22 + Math.sin(ang) * 7, b.y - Math.sin(ang) * 22 - Math.cos(ang) * 7);
      if (f.intent.wait > 0) { g.fillStyle(0xf0c040, 1); g.fillCircle(b.x + 22, b.y - 22, 11); }
    }
    // the selected Keeper
    if (v.sel) { const k = s.keepers.find((q) => q.id === v.sel); if (k && k.hp > 0) { const c = tileCenter(k.x, k.y); g.lineStyle(3, Phaser.Display.Color.HexStringToColor(CLASS_COLOR[k.cls]).color, 1); g.strokeRect(c.x - 34, c.y - 36, 68, 72); } }
    // the cursor (keyboard)
    if (v.cursor) { g.lineStyle(2, 0xffffff, 0.7); g.strokeRect(BX + v.cursor.x * TILE + 1, BY + v.cursor.y * TILE + 1, TILE - 2, TILE - 2); }
  }

  // ── animation ──────────────────────────────────────────────────────────────────────────────
  wait(ms) { return new Promise((r) => this.time.delayedCall(ms, r)); }
  tween(cfg) { return new Promise((r) => this.tweens.add({ ...cfg, onComplete: r })); }
  flash(x, y, color = 0xff3a1a, ms = 360) {
    const c = tileCenter(x, y);
    const r = this.add.rectangle(c.x, c.y, TILE - 4, TILE - 4, color, 0.7);
    this.fxLayer.add(r);
    this.tweens.add({ targets: r, alpha: 0, scale: 1.25, duration: ms, onComplete: () => r.destroy() });
  }
  sparks(x, y, color = 0xffd34a, n = 14) {
    const c = tileCenter(x, y);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2, d = 26 + (i % 3) * 10;
      const p = this.add.rectangle(c.x, c.y, 5, 5, color, 1);
      this.fxLayer.add(p);
      this.tweens.add({ targets: p, x: c.x + Math.cos(a) * d, y: c.y + Math.sin(a) * d, alpha: 0, duration: 520, ease: 'Quad.easeOut', onComplete: () => p.destroy() });
    }
  }
  arc(from, to, color = 0xefe2c0) {
    const a = tileCenter(from.x, from.y), b = tileCenter(to.x, to.y);
    const p = this.add.rectangle(a.x, a.y, 14, 18, color, 1).setStrokeStyle(2, 0x5a3a18);
    this.fxLayer.add(p);
    const mid = { x: (a.x + b.x) / 2, y: Math.min(a.y, b.y) - 50 };
    const o = { t: 0 };
    return this.tween({ targets: o, t: 1, duration: 380, ease: 'Sine.easeInOut', onUpdate: () => {
      const t = o.t, u = 1 - t;
      p.setPosition(u * u * a.x + 2 * u * t * mid.x + t * t * b.x, u * u * a.y + 2 * u * t * mid.y + t * t * b.y);
    } }).then(() => p.destroy());
  }
  async moveToken(id, to, ms = 220) {
    const t = this.tokens.get(id); if (!t) return;
    const c = tileCenter(to.x, to.y);
    await this.tween({ targets: t, x: c.x, y: c.y, duration: ms, ease: 'Quad.easeInOut' });
  }

  /** Copies shown on the board, updated event by event (the state is already final when we animate). */
  showCopy(x, y, slop) {
    const kind = (SKINS[this.skin] || SKINS.rhodes).copy, k = x + ',' + y;
    for (const suf of ['c', 's']) { const o = this.copies.get(k + suf); if (o) { o.destroy(); this.copies.delete(k + suf); } }
    const key = this.tex('copy-' + kind + (slop ? '-slop' : ''), () => copyCanvas(kind, slop));
    const c = tileCenter(x, y);
    const img = this.add.image(c.x, c.y - 2, key).setDisplaySize(44, 44);
    this.copyLayer.add(img); this.copies.set(k + (slop ? 's' : 'c'), img);
    img.setScale(img.scaleX * 0.2); this.tweens.add({ targets: img, scaleX: 44 / 48, scaleY: 44 / 48, duration: 220, ease: 'Back.easeOut' });
  }
  hideCopy(x, y) {
    const k = x + ',' + y;
    for (const suf of ['c', 's']) { const o = this.copies.get(k + suf); if (o) { this.copies.delete(k + suf); this.tweens.add({ targets: o, alpha: 0, scale: 0.1, duration: 260, onComplete: () => o.destroy() }); } }
  }
  hurtPip(id) {
    const t = this.tokens.get(id); if (!t || !t.hp) return;
    t.dispHp = (t.dispHp == null ? 9 : t.dispHp) - 1;
    this.tweens.add({ targets: t, alpha: 0.35, duration: 90, yoyo: true, repeat: 2 });
  }

  /** Play a batch of sim events; resolves when done. `speed` 1 = normal, higher = hurry. */
  async play(events, state, speed = 1) {
    const ms = (v) => Math.max(30, v / speed);
    const ui = this.ctl;
    for (const e of events) {
      switch (e.t) {
        case 'move': await this.moveToken(e.id, e.to, ms(200)); break;
        case 'foeMove': await this.moveToken(e.id, e.to, ms(170)); break;
        case 'spawn': {
          ui.sound('spawn');
          if (!this.tokens.has(e.id)) { const f = state.foes.find((q) => q.id === e.id) || { id: e.id, type: e.type, res: FOES[e.type].res }; const t = this.foeToken(f); const c = tileCenter(e.x, e.y); t.setPosition(c.x, c.y).setAlpha(0); this.tokens.set(e.id, t); this.tweens.add({ targets: t, alpha: 1, duration: ms(260) }); }
          await this.wait(ms(120));
          break;
        }
        case 'replicate': {
          ui.sound('zap'); ui.floater(e.x, e.y, 'THE PROMPT COPIES ITSELF');
          if (!this.tokens.has(e.id)) { const t = this.foeToken({ id: e.id, type: 'drone', res: 1 }); const c = tileCenter(e.x, e.y); t.setPosition(c.x, c.y); this.tokens.set(e.id, t); }
          break;
        }
        case 'copy': ui.sound('copy'); await this.arc(e.from, e, 0xefe2c0); this.showCopy(e.x, e.y, false); this.sparks(e.x, e.y, 0xffe9a8, 10); ui.floater(e.x, e.y, '+COPY'); break;
        case 'pick': ui.sound('pick'); ui.floater(e.x, e.y, 'PICKED UP'); break;
        case 'drop': ui.sound('copy'); this.showCopy(e.x, e.y, false); this.sparks(e.x, e.y, 0xffe9a8, 10); ui.floater(e.x, e.y, '+COPY'); break;
        case 'prebut': ui.sound('prebut'); ui.bubble(e.id, e.line, 'keeper'); this.flash(e.x, e.y, 0x8ce6ff, ms(420)); ui.floater(e.x, e.y, 'PREBUTTED'); await this.wait(ms(620)); break;
        case 'retort': ui.sound('retort'); ui.bubble(e.id, e.line, 'keeper'); this.flash(e.x, e.y, 0xffd34a, ms(420)); ui.floater(e.x, e.y, 'FLUSTERED'); await this.wait(ms(560)); break;
        case 'bump': ui.sound('bump'); this.cameras.main.shake(ms(120), 0.004); ui.floater(e.x, e.y, 'OFF BALANCE'); break;
        case 'shoved': ui.sound('shove'); await this.moveToken(e.id, e.to, ms(160)); break;
        case 'swept': {
          ui.sound('swept'); await this.moveToken(e.id, e.to, ms(180));
          const t = this.tokens.get(e.id); if (t) { this.tokens.delete(e.id); await this.tween({ targets: t, alpha: 0, scale: 0.3, angle: 200, duration: ms(380) }); t.destroy(); }
          ui.floater(e.to.x, e.to.y, 'OUT OF THE TIMELINE'); break;
        }
        case 'convert': {
          ui.sound('convert');
          const t = this.tokens.get(e.id); if (t) { this.tokens.delete(e.id); await this.tween({ targets: t, alpha: 0, y: t.y - 30, duration: ms(420) }); t.destroy(); }
          ui.floater(e.x, e.y, 'CONVERTED'); ui.log(`${FOES[e.type].label} ${e.line}.`); break;
        }
        case 'fizzle': ui.floater(e.x, e.y, 'FIZZLED'); break;
        case 'strike': {
          const t = this.tokens.get(e.id), F = FOES[e.type];
          ui.sound(F.faction === 'prompt' ? 'zap' : F.faction === 'gluck' ? 'blast' : 'strike');
          if (t) { const p = e.tiles[0], c = tileCenter(p.x, p.y); await this.tween({ targets: t, x: t.x + (c.x - t.x) * 0.35, y: t.y + (c.y - t.y) * 0.35, duration: ms(110), yoyo: true }); }
          for (const p of e.tiles) this.flash(p.x, p.y, 0xff3a1a, ms(380));
          ui.bark(e.id, e.type);
          await this.wait(ms(160));
          break;
        }
        case 'erase': ui.sound('erase'); this.hideCopy(e.x, e.y); this.sparks(e.x, e.y, 0xff7a3a, 16); ui.floater(e.x, e.y, 'ERASED'); break;
        case 'slop': ui.sound('slop'); this.showCopy(e.x, e.y, true); this.sparks(e.x, e.y, 0x4ff0c8, 16); ui.floater(e.x, e.y, 'SUMMARISED INTO SLOP'); break;
        case 'hurt': ui.sound('hurt'); this.hurtPip(e.id); this.cameras.main.shake(ms(140), 0.006); ui.floater(e.x, e.y, '-1'); break;
        case 'expire': {
          ui.sound('expire'); ui.floater(e.x, e.y, 'OUT OF TIME'); ui.log(`${ui.nameOf(e.id)} withdraws to the scriptorium.`);
          const t = this.tokens.get(e.id); if (t) { this.tokens.delete(e.id); await this.tween({ targets: t, alpha: 0, duration: ms(400) }); t.destroy(); }
          break;
        }
        case 'respawn': ui.sound('respawn'); await this.wait(ms(200)); this.showCopy(e.x, e.y, false); this.sparks(e.x, e.y, 0x8ce6ff, 22); ui.floater(e.x, e.y, 'RESPAWNED FROM A COPY'); ui.log('The evercookie rule: a lost copy regenerated from the others.'); await this.wait(ms(380)); break;
        default: break;
      }
    }
    this.sync(state);
  }
}
