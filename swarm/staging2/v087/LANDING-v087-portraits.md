# v0.87 Portrait Atlas — 91-Cast Photoreal Parity (staged in `swarm/staging2/v087/`)

Built by Muse (`sheet1-ancient.jpg`, `sheet2-medieval.jpg`), Claude (`portraits.js`, `talkinghead.js`, `photoscene.js`, `portrait-order.txt`, `bands.py`), and Gemini 4 Neon (`sheet3-earlymodern.jpg`, `sheet4-industrial.jpg`, `sheet5-modern.jpg`, `sheet6-extras.jpg`, `assemble_atlas.py`, `portraits-photo.webp`, `check-atlas.mjs`).

## Ready-to-land asset

- **`swarm/staging2/v087/portraits-photo.webp`** → copy to **`live/assets/tex/portraits-photo.webp`**
  - Dimensions: **1024 × 5888** (4 cols × 23 rows = 92 tiles, 256×256 per cell, 887 KB WebP q=86).
  - Covers **all 91 speakers** in exact `PORTRAIT_ORDER` (`CAST` then `EXTRA_CAST`, matching `swarm/staging2/v082/portrait-order.txt`).
  - Re-indexes Muse's era-ordered `sheet1-ancient.jpg` and `sheet2-medieval.jpg` alongside Neon's 4 new matching photoreal sheets (`sheet3-earlymodern.jpg`, `sheet4-industrial.jpg`, `sheet5-modern.jpg`, `sheet6-extras.jpg`) and Claudia's `assets_src/claudia/ref-face.webp`.
  - Full cell-to-speaker manifest: `swarm/staging2/v087/atlas-map.json`.
  - Reproducible via: `python -B swarm/staging2/v087/assemble_atlas.py`.

## Proof (2026-12-09)

```powershell
node swarm/staging2/v087/check-atlas.mjs
# ATLAS SELFCHECK: {"loaded":true,"tiles":92,"order":91,"check":"ok","kallisto":1,"claudia":58,"jonathan":26,"prompt":32,"isabel":90}
```

## Integration hooks (from `swarm/staging2/v082/README-v082.md`)

1. Copy `swarm/staging2/v082/portraits.js` → `live/src/portraits.js` and `swarm/staging2/v082/talkinghead.js` → `live/src/talkinghead.js`.
2. Copy `swarm/staging2/v087/portraits-photo.webp` → `live/assets/tex/portraits-photo.webp`.
3. In `live/src/assets.js`: `await loadPortraitAtlas('assets/tex/portraits-photo.webp')` beside the QOI load.
4. In `live/src/ui.js` (`talk()` and `flight()`): replace `drawFace(g, c.face, 0, 0, 140)` with `startHead(cv, k, { auto: UI.auto })`, calling `head.typed(n, line)`, `head.done()`, `head.stop()`.
5. In probe/self-check: add `portraits: selfCheck()` (expects `'ok'`).
