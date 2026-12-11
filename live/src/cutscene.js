// cutscene.js — the cloud kit: a perspective flight plane + transparency weather, in the manner
// of the great 16-bit joins (technique only; nothing named, nothing copied). Pure canvas 2D:
// per-scanline scaled ground strips to a horizon, three cloud layers with gradient alpha at
// different rates, and period silhouettes. Deterministic (hash-seeded), no assets, no DOM state
// beyond the canvas it is handed. ui.js owns the card and captions; main.js owns placement.
const hash = (a, b) => { let h = Math.imul(a ^ 2166136261, 16777619) >>> 0; return (Math.imul(h ^ b, 16777619) >>> 0); };

let TEX = null;
function groundTexture(palette) {
  const key = palette.join(',');
  if (TEX && TEX.key === key) return TEX.cv;
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 256;
  const q = cv.getContext('2d');
  const cell = 32;
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
    const h = hash(x * 977, y * 131);
    // Micro-subdivision at Shore density: 4x4 jittered patches per cell, never one flat fill.
    for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) {
      const mh = hash(h, i * 7 + j * 31);
      q.fillStyle = palette[(h + (mh % 3)) % palette.length];
      q.globalAlpha = 0.55 + (mh % 45) / 100;
      q.fillRect(x * cell + i * 8, y * cell + j * 8, 8, 8);
    }
    q.globalAlpha = 1;
    for (let i = 0; i < 40; i++) { const s = hash(h, i * 17); q.fillStyle = `rgba(${s % 2 ? '255,242,208' : '8,5,2'},${0.07 + (s % 9) / 70})`; q.fillRect(x * cell + s % cell, y * cell + ((s >>> 8) % cell), 2, 2); }
    q.strokeStyle = 'rgba(8,5,2,.18)'; q.lineWidth = 1;
    for (let f = 0; f < 3; f++) { q.beginPath(); q.moveTo(x * cell, y * cell + 6 + f * 10 + (h % 3)); q.lineTo(x * cell + cell, y * cell + 2 + f * 10); q.stroke(); }
    q.fillStyle = 'rgba(255,245,214,.08)'; q.fillRect(x * cell, y * cell, cell, 1);
    q.fillStyle = 'rgba(0,0,0,.16)'; q.fillRect(x * cell, y * cell + cell - 1, cell, 1);
  }
  // the road the copies travel: a worn center band
  q.fillStyle = 'rgba(120,90,50,.55)'; q.fillRect(112, 0, 32, 256);
  q.fillStyle = 'rgba(255,242,208,.2)'; q.fillRect(126, 0, 4, 256);
  TEX = { key, cv };
  return cv;
}
export const FLIGHT_PALETTES = {
  sail: ['#7d8b96', '#6b543a', '#93a5ad', '#3d5f4c'],
  caravan: ['#c9a86a', '#8a6a3e', '#b98f66', '#705a3e'],
  pulse: ['#14354f', '#8fa0a8', '#3d5f4c', '#cdbb96'],
  buggy: ['#14354f', '#93a5ad', '#705a3e', '#c9a86a'],
  lamp: ['#93a5ad', '#c9a86a', '#14354f', '#705a3e'],
};
function silhouette(g, kind, cx, cy, s, t) {
  g.save(); g.translate(cx, cy + Math.sin(t * 1.6) * 4 * s); g.scale(s, s);
  g.fillStyle = 'rgba(16,10,4,.92)'; g.strokeStyle = 'rgba(232,214,168,.85)'; g.lineWidth = 1.6;
  if (kind === 'sail') {
    g.beginPath(); g.moveTo(-34, 14); g.lineTo(34, 14); g.lineTo(22, 24); g.lineTo(-22, 24); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(0, -30); g.lineTo(0, 14); g.stroke();
    g.beginPath(); g.moveTo(2, -28); g.lineTo(26, 10); g.lineTo(2, 10); g.closePath(); g.fill();
  } else if (kind === 'pulse') {
    g.beginPath(); g.ellipse(0, 12, 30, 7, 0, 0, 7); g.fill();
    g.fillRect(-7, -14, 14, 24); g.beginPath(); g.moveTo(-7, -14); g.lineTo(0, -24); g.lineTo(7, -14); g.closePath(); g.fill();
    g.fillStyle = 'rgba(140,230,255,.9)'; g.beginPath(); g.arc(0, 17 + Math.sin(t * 9) * 2, 4, 0, 7); g.fill();
  } else if (kind === 'lamp') {
    g.beginPath(); g.arc(0, 0, 13, 0, 7); g.stroke();
    g.fillStyle = '#ffd34a'; g.beginPath(); g.arc(0, 0, 5 + Math.sin(t * 3) * 1.2, 0, 7); g.fill();
    g.strokeStyle = 'rgba(16,10,4,.9)'; g.beginPath(); g.moveTo(0, -20); g.lineTo(0, -13); g.stroke();
  } else if (kind === 'caravan') {
    for (let i = 0; i < 5; i++) { const x = -44 + i * 22, y = 10 + (i % 2) * 4; g.fillRect(x, y, 13, 7); g.beginPath(); g.arc(x + 3, y + 9, 3, 0, 7); g.arc(x + 10, y + 9, 3, 0, 7); g.fill(); }
  } else { // buggy
    g.fillRect(-15, -4, 30, 10); g.fillRect(-12, -10, 20, 7);
    g.fillStyle = '#8ce6ff'; g.fillRect(0, -9, 8, 5);
    g.fillStyle = 'rgba(16,10,4,.95)'; g.beginPath(); g.arc(-9, 9, 5, 0, 7); g.arc(10, 9, 5, 0, 7); g.fill();
    g.fillStyle = '#ffd34a'; g.beginPath(); g.arc(16, -2, 3, 0, 7); g.fill();
  }
  g.restore();
}
/** Draw one flight frame. t in seconds; o: {kind, scroll, sway, haze} */
export function drawFlight(g, W, H, t, o = {}) {
  const kind = o.kind || 'sail';
  const tex = groundTexture(FLIGHT_PALETTES[kind] || FLIGHT_PALETTES.sail);
  const horizon = Math.floor(H * (o.horizon ?? 0.44));
  const sky = g.createLinearGradient(0, 0, 0, horizon + 30);
  sky.addColorStop(0, '#0a1626'); sky.addColorStop(0.7, '#27435e'); sky.addColorStop(1, '#c9a86a');
  g.fillStyle = sky; g.fillRect(0, 0, W, horizon + 30);
  for (let i = 0; i < 70; i++) { const h = hash(i * 31, 7); g.fillStyle = `rgba(240,226,192,${0.25 + (h % 50) / 90})`; g.fillRect(h % W, (h >>> 9) % Math.max(10, horizon - 30), 1.6, 1.6); }
  const sunx = W * 0.72, suny = horizon * 0.52;
  const glow = g.createRadialGradient(sunx, suny, 4, sunx, suny, 130);
  glow.addColorStop(0, 'rgba(255,211,74,.85)'); glow.addColorStop(1, 'rgba(255,211,74,0)');
  g.fillStyle = glow; g.beginPath(); g.arc(sunx, suny, 130, 0, 7); g.fill();
  // the plane: per-scanline strips, expanding toward the viewer, scrolling forward
  const scroll = (o.scroll ?? t * 46);
  const sway = Math.sin(t * 0.35) * (o.sway ?? 26);
  for (let y = horizon; y < H; y++) {
    const p = (y - horizon) / (H - horizon);
    const d = 1 / (0.12 + p * 1.5);
    const srcY = ((scroll * d) % 256 + 256) % 256;
    const wdt = W * (0.22 + p * 1.75);
    const cx = W / 2 + sway * p;
    g.drawImage(tex, 0, srcY, 256, 1, cx - wdt / 2, y, wdt, 1.6);
    if (p < 0.25) { g.fillStyle = `rgba(201,168,106,${(0.25 - p) * 1.4})`; g.fillRect(0, y, W, 1); }
  }
  // weather: three cloud layers, per-layer alpha gradients, different drift rates
  for (let layer = 0; layer < 3; layer++) {
    const n = 5 + layer * 2, sp = 7 + layer * 9, baseY = horizon * (0.25 + layer * 0.28);
    for (let i = 0; i < n; i++) {
      const h = hash(layer * 977 + 5, i * 131);
      const cx = ((h % (W + 300)) + t * sp) % (W + 300) - 150;
      const cy = baseY + ((h >>> 8) % 44) - 22, cw = 90 + (h % 130);
      const cg = g.createRadialGradient(cx, cy, 4, cx, cy, cw);
      const a = (o.haze ?? 0.16) * (1 - layer * 0.22);
      cg.addColorStop(0, `rgba(238,230,205,${a})`); cg.addColorStop(1, 'rgba(238,230,205,0)');
      g.fillStyle = cg; g.beginPath(); g.ellipse(cx, cy, cw, cw * 0.26, 0, 0, 7); g.fill();
    }
  }
  silhouette(g, kind, W / 2 + sway * 0.4, horizon + (H - horizon) * 0.34, o.scale ?? 2.1, t);
}
