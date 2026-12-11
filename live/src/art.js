// art.js — every board texture is drawn by code at boot (no image files): thirteen era skins, the
// copies (a gear drawing in Rhodes, a codex in Baghdad, a lexicon tape at the Hem, a Long Count lamp at
// the Shell), the enemy tokens by faction, and the Keeper frames by class. Deterministic: the same
// pixels every boot (a seeded hash, never Math.random).

export const TILE = 74;
export const SKINS = {
  rhodes:     { floor: '#c9a27a', floor2: '#b98f66', wall: '#5e4126', water: '#1f5f8f', shelf: '#4a2f18', accent: '#e6c48c', copy: 'drawing', name: 'mosaic' },
  capri:      { floor: '#d8d2c4', floor2: '#cbc3b2', wall: '#7f7564', water: '#1b6aa0', shelf: '#4e4436', accent: '#ffffff', copy: 'tablet', name: 'marble' },
  rome:       { floor: '#cdbb98', floor2: '#bfac86', wall: '#8a4a30', water: '#2a5a7a', shelf: '#4e3220', accent: '#f0dcb0', copy: 'drawing', name: 'travertine' },
  alexandria: { floor: '#d6b37a', floor2: '#c7a167', wall: '#7a5a34', water: '#1d5a7a', shelf: '#4f3519', accent: '#f6dca6', copy: 'scroll', name: 'sandstone' },
  kaifeng:    { floor: '#7a4a2a', floor2: '#6c4024', wall: '#2a1e18', water: '#1e4a4a', shelf: '#3a2414', accent: '#d8a050', copy: 'drawing', name: 'lacquer' },
  baghdad:    { floor: '#cbb08a', floor2: '#b99d77', wall: '#5a4630', water: '#1a2a5a', shelf: '#3c2c1c', accent: '#3a7ab8', copy: 'codex', name: 'tile' },
  istanbul:   { floor: '#bfae92', floor2: '#ae9c80', wall: '#6e5444', water: '#22506a', shelf: '#3e2c22', accent: '#2a6fb0', copy: 'table', name: 'iznik' },
  london:     { floor: '#6a4a30', floor2: '#5c3f28', wall: '#6a3a2a', water: '#3a4a50', shelf: '#2a1c12', accent: '#e0c890', copy: 'drawing', name: 'boards' },
  loma:       { floor: '#8a8a84', floor2: '#7c7c76', wall: '#4a4e52', water: '#24445a', shelf: '#2e3236', accent: '#f0c040', copy: 'blueprint', name: 'concrete' },
  relay:      { floor: '#1f2a2a', floor2: '#1a2424', wall: '#0b1010', water: '#06141e', shelf: '#0a1a1a', accent: '#4ff0c8', copy: 'crystal', name: 'panel' },
  hem:        { floor: '#1a2030', floor2: '#161b29', wall: '#3a4050', water: '#020308', shelf: '#0c1018', accent: '#8ce6ff', copy: 'tape', name: 'hex' },
  punctual:   { floor: '#c8ccd0', floor2: '#bcc0c6', wall: '#6a7078', water: '#20262e', shelf: '#4a5058', accent: '#4ff0c8', copy: 'original', name: 'sterile' },
  shell:      { floor: '#121a2a', floor2: '#0f1624', wall: '#2a3242', water: '#010205', shelf: '#0a0e16', accent: '#ffb347', copy: 'lamp', name: 'lattice' },
  vernacular: { floor: '#b8653f', floor2: '#a95b38', wall: '#5a3a2a', water: '#28506a', shelf: '#3a2216', accent: '#e8c070', copy: 'codex', name: 'tile' },
  attic:      { floor: '#9a7a52', floor2: '#8c6e48', wall: '#4a3a2c', water: '#14181c', shelf: '#3a2a1c', accent: '#d8c49a', copy: 'drawing', name: 'boards' },
  arsenal:    { floor: '#a8a49a', floor2: '#9a968c', wall: '#4e4a44', water: '#2a3a48', shelf: '#2e2a26', accent: '#c8a050', copy: 'codex', name: 'flags' },
  frameshop:  { floor: '#7a5236', floor2: '#6e4930', wall: '#7a3a28', water: '#2c3c40', shelf: '#2e1e14', accent: '#e0b070', copy: 'tablet', name: 'boards' },
};
export const CLASS_COLOR = { copyist: '#7fd36b', sage: '#7ab8ff', warden: '#ff7a5a', courier: '#ffd34a' };
export const FACTION_COLOR = { mob: '#ff8a3a', phoebus: '#f0c040', prompt: '#4ff0c8', gluck: '#ffe27a', sara: '#c23a5a' };

// v1.20 PRIMARY: 9-Era Historical Attire Progression (88 BC -> AD 2226)
// Every battlefield token, HUD card, and dialogue portrait visibly evolves across history.
export const ERA_ATTIRE = {
  1: { id: 'antiquity',     label: 'ANTIQUITY · 88 BC',      trim: '#d9a441', robe: '#ede0c2', accent: '#9e3226', metal: '#c89b42' },
  2: { id: 'antiquity',     label: 'LATE ANTIQUITY · AD 525',trim: '#d4a852', robe: '#e6d8bc', accent: '#7c2f32', metal: '#b99348' },
  3: { id: 'medieval',      label: 'GOLDEN AGE · AD 850',    trim: '#2f8a98', robe: '#264654', accent: '#d9a441', metal: '#8aa0a8' },
  4: { id: 'medieval',      label: 'HIGH MEDIEVAL · AD 1258',trim: '#3a7ab8', robe: '#3a2232', accent: '#d8a050', metal: '#8e96a0' },
  5: { id: 'renaissance',   label: 'OBSERVATORIES · AD 1577',trim: '#4a88c8', robe: '#1f2e4a', accent: '#e0b054', metal: '#c8a85a' },
  6: { id: 'enlightenment', label: 'ENLIGHTENMENT · AD 1812',trim: '#8a8274', robe: '#262426', accent: '#f0ece2', metal: '#a8a49c' },
  7: { id: 'victorian',     label: 'FAST CENTURY · AD 1949', trim: '#b87a42', robe: '#22262e', accent: '#d8b46c', metal: '#b88e50' },
  8: { id: 'spaceage',      label: 'SPACE AGE · AD 2026',    trim: '#4ff0c8', robe: '#2c3c48', accent: '#ff8a3a', metal: '#98b4c4' },
  9: { id: 'coresol',       label: 'CORE-SOL · AD 2226',     trim: '#8ce6ff', robe: '#141d34', accent: '#ffd46a', metal: '#a8d8ff' },
};
export function eraAttire(ep = 1) { return ERA_ATTIRE[Math.max(1, Math.min(9, ep | 0))] || ERA_ATTIRE[1]; }

/** Draw era-authentic collar/attire trim onto the lower shoulders of a portrait/token canvas. */
export function drawEraCollar(g, w, h, ep = 1, cls = null) {
  const E = eraAttire(ep);
  g.save();
  const y0 = Math.round(h * 0.78);
  // Subtle lower-shoulder period wardrobe overlay (never covers the face!)
  g.fillStyle = E.robe;
  g.globalAlpha = 0.88;
  g.beginPath();
  g.moveTo(0, h); g.lineTo(0, y0 + 6);
  g.quadraticCurveTo(w * 0.25, y0 - 2, w * 0.5, y0 + 8);
  g.quadraticCurveTo(w * 0.75, y0 - 2, w, y0 + 6);
  g.lineTo(w, h); g.closePath(); g.fill();
  g.globalAlpha = 1;
  // Era-distinct lapel / fibula / cravat / pressure-ring / 6-star epaulet detailing
  g.strokeStyle = E.accent; g.lineWidth = Math.max(1.5, w * 0.022);
  if (E.id === 'antiquity') {
    // Classical diagonal chiton fold + bronze shoulder clasps
    g.beginPath(); g.moveTo(w * 0.14, y0 + 2); g.lineTo(w * 0.86, h); g.stroke();
    g.fillStyle = E.metal; g.beginPath(); g.arc(w * 0.2, y0 + 4, w * 0.038, 0, Math.PI * 2); g.arc(w * 0.8, y0 + 4, w * 0.038, 0, Math.PI * 2); g.fill();
  } else if (E.id === 'medieval' || E.id === 'renaissance') {
    // Embroidered scholar kaftan / velvet doublet V-trim
    g.beginPath(); g.moveTo(w * 0.22, y0); g.lineTo(w * 0.5, h - 2); g.lineTo(w * 0.78, y0); g.stroke();
  } else if (E.id === 'enlightenment' || E.id === 'victorian') {
    // Tailored coat lapels + crisp white linen cravat / tie
    g.fillStyle = '#f2ede0';
    g.beginPath(); g.moveTo(w * 0.42, y0 + 2); g.lineTo(w * 0.58, y0 + 2); g.lineTo(w * 0.5, h); g.closePath(); g.fill();
    g.strokeStyle = E.metal; g.beginPath(); g.moveTo(w * 0.34, y0); g.lineTo(w * 0.46, h); g.moveTo(w * 0.66, y0); g.lineTo(w * 0.54, h); g.stroke();
  } else if (E.id === 'spaceage') {
    // EVA flight-jacket pressure ring + high-vis courier stripe
    g.beginPath(); g.ellipse(w * 0.5, y0 + 8, w * 0.34, h * 0.07, 0, 0, Math.PI); g.stroke();
    g.fillStyle = E.trim; g.fillRect(w * 0.14, h - Math.max(4, h * 0.05), w * 0.72, Math.max(2, h * 0.025));
  } else {
    // Core-Sol AD 2226 midnight-blue dress uniform epaulets + silver-gold rank pips
    g.fillStyle = E.accent;
    g.fillRect(w * 0.08, y0 + 2, w * 0.22, Math.max(4, h * 0.045));
    g.fillRect(w * 0.70, y0 + 2, w * 0.22, Math.max(4, h * 0.045));
    g.strokeStyle = E.trim; g.beginPath(); g.moveTo(w * 0.35, y0 + 6); g.lineTo(w * 0.5, h - 1); g.lineTo(w * 0.65, y0 + 6); g.stroke();
  }
  if (cls) {
    // Tiny corner era pip
    g.fillStyle = E.trim;
    g.fillRect(w - 14, 6, 8, 8);
  }
  g.restore();
}

function hash(a, b) {
  let h = Math.imul((a >>> 0) ^ 0x9E3779B9, 0x85EBCA6B) >>> 0;
  h = (h ^ (b >>> 0)) >>> 0;
  h = Math.imul(h ^ (h >>> 16), 0x7FEB352D) >>> 0;
  return (h ^ (h >>> 15)) >>> 0;
}
function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.max(0, Math.min(255, Math.round(((n >> 16) & 255) * f)));
  const g = Math.max(0, Math.min(255, Math.round(((n >> 8) & 255) * f)));
  const b = Math.max(0, Math.min(255, Math.round((n & 255) * f)));
  return `rgb(${r},${g},${b})`;
}

/** The whole board as one canvas: 8x8 tiles of the skin, walls, water and shelves (without copies). */
export function boardCanvas(state, skinKey) {
  const S = SKINS[skinKey] || SKINS.rhodes, T = TILE;
  const c = canvas(T * 8, T * 8), g = c.getContext('2d');
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
    const t = state.grid[y][x];
    const X = x * T, Y = y * T, h = hash(x * 31 + y, skinKey.length * 977);
    if (t === '~') {
      g.fillStyle = S.water; g.fillRect(X, Y, T, T);
      if (skinKey === 'hem' || skinKey === 'shell' || skinKey === 'relay') {
        for (let k = 0; k < 6; k++) { const hh = hash(h, k); g.fillStyle = `rgba(220,230,255,${0.3 + (hh % 60) / 100})`; g.fillRect(X + (hh % T), Y + ((hh >>> 8) % T), 1 + (hh % 2), 1 + (hh % 2)); }
      } else {
        g.strokeStyle = 'rgba(255,255,255,0.12)'; g.lineWidth = 2;
        for (let k = 0; k < 3; k++) { g.beginPath(); const yy = Y + 16 + k * 20 + (h % 6); g.moveTo(X + 6, yy); g.quadraticCurveTo(X + T / 2, yy - 6, X + T - 6, yy); g.stroke(); }
      }
      continue;
    }
    // floor
    g.fillStyle = (x + y) % 2 ? S.floor : S.floor2; g.fillRect(X, Y, T, T);
    if (S.name === 'mosaic' || S.name === 'iznik' || S.name === 'tile') {
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) {
        const hh = hash(h, i * 4 + j);
        g.fillStyle = shade((hh & 1) ? S.floor : S.floor2, 0.9 + (hh % 20) / 100);
        g.fillRect(X + i * 18 + 2, Y + j * 18 + 2, 16, 16);
      }
      if (S.name !== 'mosaic') { g.strokeStyle = S.accent; g.globalAlpha = 0.35; g.lineWidth = 2; g.beginPath(); g.arc(X + T / 2, Y + T / 2, 14, 0, Math.PI * 2); g.stroke(); g.globalAlpha = 1; }
    } else if (S.name === 'boards' || S.name === 'lacquer') {
      for (let k = 0; k < 4; k++) { g.fillStyle = shade(S.floor, 0.88 + (hash(h, k) % 24) / 100); g.fillRect(X, Y + k * 18.5, T, 17); }
    } else if (S.name === 'panel' || S.name === 'hex' || S.name === 'lattice' || S.name === 'sterile') {
      // Dense grain so panel floors never read as flat squares (Unlit Shelf bar, v0.80).
      for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
        const hh = hash(h, i * 3 + j + 40);
        g.fillStyle = shade((hh & 1) ? S.floor : S.floor2, 0.9 + (hh % 18) / 100);
        g.fillRect(X + i * 24 + 1, Y + j * 24 + 1, 22, 22);
      }
      for (let k = 0; k < 14; k++) { const hh = hash(h, k + 60); g.fillStyle = `rgba(255,245,214,${0.03 + (hh % 5) / 100})`; g.fillRect(X + (hh % T), Y + ((hh >>> 7) % T), 2, 2); }
      g.fillStyle = S.accent; g.globalAlpha = 0.5;
      for (const [rx, ry] of [[6, 6], [T - 8, 6], [6, T - 8], [T - 8, T - 8]]) g.fillRect(X + rx, Y + ry, 2, 2);
      g.globalAlpha = 1;
      g.strokeStyle = S.accent; g.globalAlpha = 0.12; g.lineWidth = 1;
      g.strokeRect(X + 3, Y + 3, T - 6, T - 6);
      g.beginPath(); g.moveTo(X + 8, Y + T / 2); g.lineTo(X + T / 2, Y + T / 2); g.lineTo(X + T / 2, Y + T - 8); g.stroke();
      g.globalAlpha = 1;
    } else {
      for (let k = 0; k < 10; k++) { const hh = hash(h, k + 9); g.fillStyle = `rgba(0,0,0,${0.04 + (hh % 6) / 100})`; g.fillRect(X + (hh % T), Y + ((hh >>> 7) % T), 3, 2); }
    }
    g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 1; g.strokeRect(X + 0.5, Y + 0.5, T - 1, T - 1);
    if (t === '#') {
      g.fillStyle = S.wall; g.fillRect(X + 2, Y + 2, T - 4, T - 4);
      g.fillStyle = shade(S.wall, 1.25); g.fillRect(X + 2, Y + 2, T - 4, 8);
      g.strokeStyle = 'rgba(0,0,0,0.35)';
      for (let k = 1; k < 4; k++) { g.beginPath(); g.moveTo(X + 2, Y + k * 18); g.lineTo(X + T - 2, Y + k * 18); g.stroke(); }
    }
    if (t === 's') {
      g.fillStyle = S.shelf; g.fillRect(X + 8, Y + 8, T - 16, T - 16);
      g.strokeStyle = S.accent; g.globalAlpha = 0.6; g.lineWidth = 2; g.strokeRect(X + 8, Y + 8, T - 16, T - 16); g.globalAlpha = 1;
      g.fillStyle = shade(S.shelf, 1.4); g.fillRect(X + 10, Y + T - 22, T - 20, 4);
    }
  }
  return c;
}

/** The copy icon for a skin (drawn into a 48x48 canvas). slop=true draws it smeared. */
export function copyCanvas(kind, slop = false) {
  const c = canvas(48, 48), g = c.getContext('2d');
  const paper = slop ? '#7a8a82' : '#efe2c0', ink = slop ? '#3a4a44' : '#5a3a18';
  g.lineWidth = 2;
  if (kind === 'scroll') {
    g.fillStyle = paper; g.fillRect(10, 12, 28, 24); g.fillStyle = '#b08850'; g.fillRect(6, 10, 6, 28); g.fillRect(36, 10, 6, 28);
    g.strokeStyle = ink; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(14, 18 + k * 5); g.lineTo(34, 18 + k * 5); g.stroke(); }
  } else if (kind === 'codex') {
    g.fillStyle = '#3a6ab0'; g.fillRect(10, 8, 28, 32); g.fillStyle = paper; g.fillRect(14, 10, 22, 28);
    g.strokeStyle = '#d9a441'; g.strokeRect(10, 8, 28, 32); g.strokeStyle = ink; g.beginPath(); g.arc(25, 24, 6, 0, Math.PI * 2); g.stroke();
  } else if (kind === 'tablet') {
    g.fillStyle = slop ? '#6a6a6a' : '#b8b0a0'; g.fillRect(9, 9, 30, 30); g.strokeStyle = '#4a4436';
    for (let k = 0; k < 5; k++) { g.beginPath(); g.moveTo(13, 14 + k * 5); g.lineTo(35, 14 + k * 5); g.stroke(); }
  } else if (kind === 'table') {
    g.fillStyle = paper; g.fillRect(8, 10, 32, 28); g.strokeStyle = '#2a6fb0';
    for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(8, 14 + i * 7); g.lineTo(40, 14 + i * 7); g.stroke(); g.beginPath(); g.moveTo(12 + i * 8, 10); g.lineTo(12 + i * 8, 38); g.stroke(); }
  } else if (kind === 'blueprint') {
    g.fillStyle = slop ? '#4a5a6a' : '#2a5aa0'; g.fillRect(7, 9, 34, 30); g.strokeStyle = '#d8ecff';
    g.beginPath(); g.arc(24, 30, 10, Math.PI, 0); g.stroke(); g.beginPath(); g.moveTo(24, 30); g.lineTo(24, 14); g.stroke(); g.strokeRect(19, 12, 10, 6);
  } else if (kind === 'crystal') {
    g.fillStyle = slop ? '#3a4a44' : '#4ff0c8'; g.beginPath(); g.moveTo(24, 6); g.lineTo(38, 24); g.lineTo(24, 42); g.lineTo(10, 24); g.closePath(); g.fill();
    g.strokeStyle = '#0a2a22'; g.beginPath(); g.moveTo(24, 6); g.lineTo(24, 42); g.moveTo(10, 24); g.lineTo(38, 24); g.stroke();
  } else if (kind === 'tape') {
    g.fillStyle = '#2a2a30'; g.fillRect(6, 12, 36, 24); g.fillStyle = slop ? '#555' : '#d8d8d8'; g.beginPath(); g.arc(16, 24, 7, 0, Math.PI * 2); g.arc(32, 24, 7, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#2a2a30'; g.beginPath(); g.arc(16, 24, 2, 0, Math.PI * 2); g.arc(32, 24, 2, 0, Math.PI * 2); g.fill();
  } else if (kind === 'original') {
    g.fillStyle = paper; g.fillRect(12, 6, 24, 34); g.strokeStyle = ink;
    for (let k = 0; k < 6; k++) { g.beginPath(); g.moveTo(15, 12 + k * 4.5); g.lineTo(33 - (k % 3) * 3, 12 + k * 4.5); g.stroke(); }
    g.fillStyle = '#c03030'; g.beginPath(); g.arc(30, 36, 4, 0, Math.PI * 2); g.fill();
  } else if (kind === 'lamp') {
    const grd = g.createRadialGradient(24, 20, 2, 24, 20, 18); grd.addColorStop(0, slop ? '#666' : '#fff3c0'); grd.addColorStop(1, 'rgba(255,180,70,0)');
    g.fillStyle = grd; g.fillRect(0, 0, 48, 48); g.fillStyle = '#b8862a'; g.fillRect(17, 30, 14, 8); g.fillStyle = slop ? '#555' : '#ffcc66'; g.beginPath(); g.ellipse(24, 22, 6, 9, 0, 0, Math.PI * 2); g.fill();
  } else { // a drawing (gears)
    g.fillStyle = paper; g.fillRect(8, 8, 32, 32); g.strokeStyle = ink;
    for (const [cx, cy, r] of [[20, 22, 8], [32, 30, 5]]) { g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.stroke(); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; g.beginPath(); g.moveTo(cx + r * Math.cos(a), cy + r * Math.sin(a)); g.lineTo(cx + (r + 3) * Math.cos(a), cy + (r + 3) * Math.sin(a)); g.stroke(); } }
  }
  if (slop) { g.fillStyle = 'rgba(79,240,200,0.35)'; g.fillRect(0, 20, 48, 10); g.fillStyle = '#0a2a22'; g.font = 'bold 10px monospace'; g.fillText('SLOP', 12, 29); }
  return c;
}

const FOE_GLYPH = { torch: 'flame', rider: 'horse', scraper: 'blade', censor: 'hammer', assessor: 'coin', auditor: 'ledger', ambrose: 'tophat', lucius: 'sun', orlov: 'stamp', drone: 'eye', gluck: 'halo', sara: 'ledger' };

/** An enemy token (64x64), visibly evolving its rim/helm/visor by historical era (v1.20). */
export function foeCanvas(type, faction, ep = 1) {
  const c = canvas(64, 64), g = c.getContext('2d');
  const col = FACTION_COLOR[faction] || '#ff8a3a';
  const E = eraAttire(ep);
  g.fillStyle = ep >= 8 ? '#0a101c' : ep >= 6 ? '#141418' : '#140c08';
  g.beginPath(); g.arc(32, 32, 28, 0, Math.PI * 2); g.fill();
  // Outer era-ring (bronze antiquity -> iron medieval -> steel space-age -> glowing cyan/crimson Core-Sol)
  g.strokeStyle = E.metal; g.lineWidth = 2; g.beginPath(); g.arc(32, 32, 30, 0, Math.PI * 2); g.stroke();
  g.strokeStyle = col; g.lineWidth = 4; g.beginPath(); g.arc(32, 32, 26, 0, Math.PI * 2); g.stroke();
  g.fillStyle = col; g.strokeStyle = col; g.lineWidth = 3;
  const k = FOE_GLYPH[type] || 'flame';
  if (k === 'flame') { g.beginPath(); g.moveTo(32, 12); g.quadraticCurveTo(46, 30, 38, 46); g.quadraticCurveTo(32, 52, 26, 46); g.quadraticCurveTo(18, 30, 32, 12); g.fill(); g.fillStyle = '#fff2a0'; g.beginPath(); g.ellipse(32, 40, 5, 8, 0, 0, Math.PI * 2); g.fill(); }
  else if (k === 'horse') { g.beginPath(); g.moveTo(20, 46); g.lineTo(24, 22); g.lineTo(34, 14); g.lineTo(44, 22); g.lineTo(38, 26); g.lineTo(34, 24); g.lineTo(36, 46); g.closePath(); g.fill(); }
  else if (k === 'blade') { g.beginPath(); g.moveTo(18, 44); g.lineTo(44, 18); g.lineTo(48, 22); g.lineTo(22, 48); g.closePath(); g.fill(); g.fillRect(16, 42, 8, 8); }
  else if (k === 'hammer') { g.fillRect(20, 16, 24, 10); g.fillRect(29, 26, 6, 24); }
  else if (k === 'coin' || k === 'sun' || k === 'stamp') {
    g.beginPath(); g.arc(32, 32, 11, 0, Math.PI * 2); g.fill();
    if (k !== 'stamp') for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g.beginPath(); g.moveTo(32 + 14 * Math.cos(a), 32 + 14 * Math.sin(a)); g.lineTo(32 + 20 * Math.cos(a), 32 + 20 * Math.sin(a)); g.stroke(); }
    g.strokeStyle = '#140c08'; g.beginPath(); g.moveTo(32, 32); g.lineTo(38, 25); g.stroke();
  } else if (k === 'ledger') { g.fillRect(18, 16, 28, 32); g.fillStyle = '#140c08'; for (let i = 0; i < 4; i++) g.fillRect(22, 22 + i * 6, 20, 2); }
  else if (k === 'tophat') { g.fillRect(22, 14, 20, 22); g.fillRect(16, 34, 32, 5); g.fillStyle = '#9b2a1f'; g.fillRect(22, 30, 20, 4); }
  else if (k === 'eye') { g.beginPath(); g.ellipse(32, 32, 18, 10, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = '#062a24'; g.beginPath(); g.arc(32, 32, 6, 0, Math.PI * 2); g.fill(); }
  else if (k === 'halo') { g.lineWidth = 4; g.beginPath(); g.ellipse(32, 18, 16, 5, 0, 0, Math.PI * 2); g.stroke(); g.beginPath(); g.arc(32, 38, 12, 0, Math.PI * 2); g.fill(); g.fillStyle = '#140c08'; g.fillRect(26, 34, 4, 4); g.fillRect(34, 34, 4, 4); g.beginPath(); g.arc(32, 40, 5, 0.2, Math.PI - 0.2); g.stroke(); }
  return c;
}

/** A Keeper token: the portrait with era-authentic attire collar & class frame (v1.20). */
export function keeperCanvas(cls, paintFace, ep = 1) {
  const c = canvas(128, 128), g = c.getContext('2d');
  g.fillStyle = '#000'; g.fillRect(0, 0, 128, 128);
  paintFace(c);
  drawEraCollar(g, 128, 128, ep, cls);
  const E = eraAttire(ep);
  g.strokeStyle = CLASS_COLOR[cls] || '#fff'; g.lineWidth = 7; g.strokeRect(3, 3, 122, 122);
  g.strokeStyle = E.trim; g.lineWidth = 2; g.strokeRect(8, 8, 112, 112);
  return c;
}
