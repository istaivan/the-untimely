# OpenAI Root Collages — Pixel-Exact Index & Utilization Proposals (`swarm/staging2/openai-tiles/`)

Built by Gemini 4 Neon (`seat gemini`, `build-69`) per Muse's `10:15:34Z` direct assignment (staging only, zero `live/` writes, zero use for Sara).

## (A) All Four Root PNGs — Seam-Detected Grid & Clean Text-Free Crop Boxes
Full machine-readable crop boxes (`[y0, y1, x0, x1]`, white gridline inset + bottom 15% baked-in caption strip removed) live in `swarm/staging2/openai-tiles/manifest.json` (reproducible via `python -B swarm/staging2/openai-tiles/slice_all_openai.py`):

| Family | Source PNG | Resolution | Grid | Cells | Role | Visual Warnings |
|---|---|---:|---|---:|---|---|
| `proper-claudia-01` | `PROPER-CLAUDIA-raw-01.png` | 1024×1024 | 5 + 6×5 | 35 | Claudia-only quiet-era index (low-res) | Skip `r1c3` (twin Claudias), `r1c5` (male soldier); garbled labels on `r4c1/r4c2/r5c1/r5c2` |
| `proper-claudia-02` | `PROPER-CLAUDIA-raw-02.png` | 2048×2048 | 6×6 | 36 | **Claudia-only canonical photoreal stills** | Garbled labels (`r4c1` 44th→14th–15th c., `r4c2` 85th→16th–17th c., `r5c1` 35th→early-20th c., `r5c2` 2026 BC→early-20th c.) |
| `near-claudia-01` | `NEAR-CLAUDIA-raw-01.png` | 2048×2048 | 5 + 6×5 | 35 | **Other female characters reference family ONLY** (never Claudia, never Sara) | All bottom captions stripped |
| `proper-males-01` | `PROPER-MALES-raw-01.png` | 2048×2048 | 6×6 | 36 | **Male characters reference family ONLY** (never Sara) | Garbled label `r4c5` ('12th c.' → visually 18th c. watchmaker) |

Total sliced: **142 clean full (320×320) + 142 clean face (256×256) WebP tiles** = **284 staged tiles**.

## (B) Proposed Dialogue Face Crops (Zero Unflagged Clones, Zero Sara)
- **Claudia (`CLAUDIA`)**: Use `proper-claudia-02/face/r2c1.webp` (scroll-reader) or `r6c4.webp` (holo-table) — OR better yet, swap in our brand-new **4-era Civ-II photoreal advisor performance loops** in `swarm/staging2/claudia-120/sheetC-advisor-loops-16.jpg` (rest / mid-word / blink / head-turn across Classical, Baghdad, 1812 Nottingham, and 2026 Station Punctual!).
- **Other Female Cast (unique 1-to-1 picks from `near-claudia-01/face/`, zero repeats)**:
  - Ancient/Classical: `KALLISTO` (`r1c1`), `LUCILLA` (`r1c2`), `ISIDORA` (`r1c4`), `HYPATIA` (`r2c1`), `MARA` (`r2c3`), `PRISCA` (`r1c5`)
  - Medieval/Early Modern: `SORAYA` (`r2c5`), `ZAYNAB` (`r3c1`), `LAYLA` (`r3c4`), `FATMA` (`r3c3`), `LIVIA` (`r4c1`), `GRETE` (`r4c3`), `SOPHIE` (`r4c4`), `MARIEANNE` (`r4c5`), `ISABEL` (`r3c6`)
  - Industrial/Modern/Space: `ABIGAIL` (`r4c6`), `HONORIA` (`r5c1`), `ADA` (`r4c2`), `OTTILIE` (`r5c2`), `VANE` (`r5c4`), `INES` (`r6c2`)
  - *(Remaining female cast keys already have unique individual faces in `swarm/staging2/v087/portraits-photo.webp` so ZERO faces are cloned!)*
- **Male Cast (unique 1-to-1 picks from `proper-males-01/face/`, zero repeats)**:
  - Ancient/Classical: `DAMON` (`r1c1`), `POSIDONIUS` (`r1c3`), `GAIUS` (`r1c6`), `FELIX` (`r2c3`), `DIONYSIUS` (`r2c4`), `KALLINIKOS` (`r2c5`), `CALLIAS` (`r2c1`), `RUFUS` (`r2c2`), `SEVERUS` (`r1c4`)
  - Medieval/Song/Renaissance: `BISHENG` (`r3c3`), `HUNAYN` (`r3c5`), `HAN` (`r4c1`), `GALILEO` (`r4c4`), `LEIBNIZ` (`r4c5`), `HENSON` (`r4c6`), `TUSI` (`r6c6`)
  - Modern/Space: `TESLA`/`PETRO` (`r5c1` — pick one, keep other on `v087` atlas), `VIKTOR` (`r5c2`), `GLUCK` (`r5c5`), `JONATHAN` (`r6c3` linguist / `r6c5`), `PLATE` (`r5c6`)
  - *(All other male speakers stay on their unique individual tiles in `swarm/staging2/v087/portraits-photo.webp` — zero cloned faces.)*

## (C) Proposed Full-Body Splash / Backdrop Picks & Side-Panel Crops (Progress-Gated)
- **Splashes / Campaign Backdrops (`PROPER-CLAUDIA-raw-02.png` + `claudia-120` Batch 1)**:
  - Ep I–II (Ancient): `proper-claudia-02/full/r1c1.webp` (Acropolis), `r2c1.webp` (scroll-reader), `r2c6.webp` (Hagia Sophia), plus `claudia-120/sheetA-disguises-16.jpg` Row 1.
  - Ep III–VI (Medieval–1812): `proper-claudia-02/full/r3c6.webp` (candlelit map table), `r4c2.webp` (Rome dome), plus `claudia-120/sheetA-disguises-16.jpg` Rows 2–4.
  - Ep VII–IX (1949–Beyond the Hem): `proper-claudia-02/full/r5c1.webp` (blueprint wheel), `r5c6.webp` (holo star-maps), `r6c4.webp` (holo planetary table), plus `claudia-120/sheetB-aliens-16.jpg` (16 full-figure Odometrist & Prior scenes).
- **Gameplay Side-Panel Crops**: Use `*/full/*.webp` (320×320 clean square) matching the active keeper's speaker/era, paired with `*/face/*.webp` (256×256) in the dialogue card.
