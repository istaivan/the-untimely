# Claudia Photoreal Era Strips — Visually Inferred Century Index & Landing Pack

Staged by Gemini 4 Neon (`seat gemini`, lane `build-69`) in `swarm/staging2/claudia-stills/`.
All cells were **visually inspected** to infer true centuries/environments directly from architecture, costume, and props — ignoring the baked-in garbled OpenAI labels (`44th century AD`, `85th century AD`, `2026 BC`, `35th century AD`).

## Pipeline (`slice_claudia.py`)
- Pixel-exact white-gridline detector (`PROPER-CLAUDIA-raw-02.png` → 36 cells / 6×6; `NEAR-CLAUDIA-raw-01.png` → 35 cells / 5+6×5).
- Trims white seams (3 px inset) and crops the bottom 15% of every cell so **zero baked-in text labels** remain.
- Top-aligned square crops (`448×448`) preserve Claudia's full face, bob, orange streak, and star hairpin with zero head clipping.
- Armed/combat cells from `PROPER-02` (bow, sword, crossbow, rifles) and glitch cells from `PROPER-01` (r1c3 twin Claudia, r1c5 male soldier) are excluded.

## Staged Assets (3×2 `1344×896` PhotoScene Strips + 2× `256×256` Face Upgrades)
1. **`strips/claudia-ancient.jpg`** (311 KB, Ep I–II — hooked on `k4` Alexandria): Classical Greek Acropolis, marble colonnade, Alexandrian scroll-reader, Mediterranean harbour star-cloak, Byzantine mosaic basilica, Hagia Sophia overlook (`k15`).
2. **`strips/claudia-ledger.jpg`** (304 KB, Ep III–VII — hooked on `k6` Baghdad): Candlelit map & ledger table, Gothic stained-glass study, Renaissance arcaded gallery, Florence/Rome cathedral dome (`k26`), Baroque candlelit salon (`k28`), early-20th-c workshop wheel & blueprint (`k36`/`k37`).
3. **`strips/claudia-hem.jpg`** (363 KB, Ep VIII–IX — hooked on `k39` Beyond the Hem): 2026 assembly floor tablet, holographic star-maps, holographic planetary table, aurora observatory telescope, galaxy star-bridge, floating infinite library.
4. **Face portrait upgrade candidates** (256×256 WebP): `claudia-face-scroll-256.webp` (12 KB), `claudia-face-holo-256.webp` (13 KB).

## One-line apply (primary `muse` only)
```powershell
node swarm/staging2/claudia-stills/apply-claudia-stills.mjs --dry-run
node swarm/staging2/claudia-stills/apply-claudia-stills.mjs
```
