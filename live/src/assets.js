// assets.js — the house formats, decoded in the browser (POLYASSET_PLAYBOOK), each with a twin.
//   assets/tex/portraits.qoi             QOI via polyasset.still()   twin: portraits.png (same pixels)
//   assets/models/wrongclock.stl, orion.stl   binary STL, parsed here      twin: a procedural gear ring
//   assets/vec/sigils.dxf, accents.dxf   DXF via polyasset.vectors()  twin: drawn by code
// `report` says which came from the file and which from the twin, for the self-check.
import { loadPortraitAtlas, loadClaudiaHeads } from './portraits.js';

export const report = { qoi: 'twin', stl: 'twin', dxf: 'twin', facets: 0, edges: 0, dxfSegments: 0 };
export const store = { portraits: null, clock: null, orion: null, sigils: null, spiral: null };

export function parseSTL(buf) {
  const dv = new DataView(buf);
  const n = dv.getUint32(80, true);
  if (84 + n * 50 !== buf.byteLength) throw new Error('not a binary STL');
  // keep only the silhouette-ish edges: each triangle's edges, de-duplicated, for a wireframe
  const seen = new Set();
  const edges = [];
  const q = (v) => Math.round(v * 1000);
  for (let i = 0; i < n; i++) {
    const o = 84 + i * 50 + 12;
    const p = [];
    for (let v = 0; v < 3; v++) p.push([dv.getFloat32(o + v * 12, true), dv.getFloat32(o + v * 12 + 4, true), dv.getFloat32(o + v * 12 + 8, true)]);
    for (const [a, b] of [[0, 1], [1, 2], [2, 0]]) {
      const ka = p[a].map(q).join(','), kb = p[b].map(q).join(',');
      const k = ka < kb ? ka + '|' + kb : kb + '|' + ka;
      if (seen.has(k)) continue;
      seen.add(k);
      edges.push(p[a][0], p[a][1], p[a][2], p[b][0], p[b][1], p[b][2]);
    }
  }
  return { facets: n, edges: new Float32Array(edges) };
}

function twinGear() {
  const e = [];
  for (let i = 0; i < 64; i++) {
    const a0 = (i / 64) * Math.PI * 2, a1 = ((i + 1) / 64) * Math.PI * 2;
    const r0 = i % 2 ? 1.6 : 1.75, r1 = (i + 1) % 2 ? 1.6 : 1.75;
    e.push(r0 * Math.cos(a0), r0 * Math.sin(a0), 0, r1 * Math.cos(a1), r1 * Math.sin(a1), 0);
  }
  return { facets: 0, edges: new Float32Array(e) };
}

async function fetchBuf(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(url + ' ' + r.status);
  return r.arrayBuffer();
}

function loadImage(url) {
  return new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error(url)); i.src = url; });
}

export async function load() {
  report.photo = (await loadPortraitAtlas('assets/tex/portraits-photo.webp')) ? 'ok' : 'missing';
  report.claudiaHeads = (await loadClaudiaHeads('assets/tex/claudia-heads.webp')) ? 'ok' : 'missing';
  const pa = window.polyasset;
  // portraits: QOI first, PNG twin second, drawn initials last
  try {
    if (!pa) throw new Error('no polyasset');
    await pa.ready;
    const q = await pa.still('assets/tex/portraits.qoi');
    if (q && q.ok && q.canvas) { store.portraits = q.canvas; report.qoi = 'file'; report.qoiSize = q.decoded.width + 'x' + q.decoded.height; }
    else throw new Error('qoi not ok');
  } catch (e) {
    report.qoiError = String(e);
    try {
      const img = await loadImage('assets/tex/portraits.png');
      const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; c.getContext('2d').drawImage(img, 0, 0);
      store.portraits = c; report.qoi = 'png-twin';
    } catch (_) { store.portraits = null; }
  }
  try {
    const a = parseSTL(await fetchBuf('assets/models/wrongclock.stl'));
    const b = parseSTL(await fetchBuf('assets/models/orion.stl'));
    const hx = parseSTL(await fetchBuf('assets/models/handaxe.stl'));
    const lp = parseSTL(await fetchBuf('assets/models/lamp.stl'));
    const dr = parseSTL(await fetchBuf('assets/models/drum.stl'));
    store.clock = a; store.orion = b; store.handaxe = hx; store.lamp = lp; store.drum = dr;
    report.stl = 'file'; report.facets = a.facets + b.facets + hx.facets + lp.facets + dr.facets;
    report.edges = (a.edges.length + b.edges.length + hx.edges.length + lp.edges.length + dr.edges.length) / 6;
  } catch (e) { report.stlError = String(e); store.clock = twinGear(); store.orion = twinGear(); store.handaxe = twinGear(); store.lamp = twinGear(); store.drum = twinGear(); }
  if (pa) {
    try {
      const s = await pa.vectors('assets/vec/sigils.dxf');
      const t = await pa.vectors('assets/vec/accents.dxf');
      if (s && s.ok && s.paths) { store.sigils = s.paths; report.dxf = 'file'; report.dxfSegments += (s.paths.lines || []).length + (s.paths.circles || []).length; }
      if (t && t.ok && t.paths) { store.spiral = t.paths; report.dxfSegments += (t.paths.lines || []).length + (t.paths.circles || []).length; }
    } catch (e) { report.dxfError = String(e); }
  }
  return store;
}

/** Draw portrait `face` (index into the 8-column atlas) onto a 2D canvas context. */
export function drawFace(ctx, face, x, y, size) {
  ctx.imageSmoothingEnabled = false;
  if (store.portraits) {
    const sx = (face % 8) * 64, sy = Math.floor(face / 8) * 64;
    ctx.drawImage(store.portraits, sx, sy, 64, 64, x, y, size, size);
  } else {
    ctx.fillStyle = '#3a2a14'; ctx.fillRect(x, y, size, size);
    ctx.fillStyle = '#d9a441'; ctx.font = `${Math.round(size / 2)}px serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('?', x + size / 2, y + size / 2);
  }
}

/** Project and draw an STL wireframe into a 2D canvas context. */
export function drawWire(ctx, mesh, cx, cy, scale, ay, ax, color = '#d9a441', alpha = 0.55) {
  if (!mesh) return;
  const e = mesh.edges;
  const cy_ = Math.cos(ay), sy_ = Math.sin(ay), cx_ = Math.cos(ax), sx_ = Math.sin(ax);
  ctx.save();
  ctx.strokeStyle = color; ctx.globalAlpha = alpha; ctx.lineWidth = 1;
  ctx.beginPath();
  for (let i = 0; i < e.length; i += 6) {
    for (let k = 0; k < 2; k++) {
      let x = e[i + k * 3], y = e[i + k * 3 + 1], z = e[i + k * 3 + 2];
      const x1 = x * cy_ + z * sy_, z1 = -x * sy_ + z * cy_;
      const y1 = y * cx_ - z1 * sx_, z2 = y * sx_ + z1 * cx_;
      const p = 7 / (7 + z2);
      const px = cx + x1 * scale * p, py = cy - y1 * scale * p;
      if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
  }
  ctx.stroke();
  ctx.restore();
}

/** Draw DXF paths (lines + circles + polys) into a 2D context, centred, scaled, coloured by layer. */
export function drawDXF(ctx, paths, cx, cy, scale, colorFor) {
  if (!paths) return;
  const layers = paths.byLayer && Object.keys(paths.byLayer).length ? paths.byLayer : { 0: paths };
  ctx.save();
  ctx.lineWidth = 1.2;
  for (const [L, g] of Object.entries(layers)) {
    ctx.strokeStyle = colorFor ? colorFor(L) : '#d9a441';
    ctx.beginPath();
    for (const l of g.lines || []) { ctx.moveTo(cx + l[0] * scale, cy - l[1] * scale); ctx.lineTo(cx + l[2] * scale, cy - l[3] * scale); }
    ctx.stroke();
    for (const c of g.circles || []) { ctx.beginPath(); ctx.arc(cx + c[0] * scale, cy - c[1] * scale, Math.max(0.6, c[2] * scale), 0, Math.PI * 2); ctx.stroke(); }
    for (const p of g.polys || []) { ctx.beginPath(); p.forEach((q, i) => (i ? ctx.lineTo : ctx.moveTo).call(ctx, cx + q[0] * scale, cy - q[1] * scale)); ctx.stroke(); }
  }
  ctx.restore();
}
