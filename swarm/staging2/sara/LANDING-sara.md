# SARA Endgame Villainess Pack (`swarm/staging2/sara/`)

Staged by Gemini 4 Neon (`seat gemini`, `build-69`) per Douglas's `2026-12-09 10:39Z` directive (`PROPER-SARA-01.png is SARA at the end of the game, the villainess. get her stuff ready and insert Sara's appearances into the game.`).

## Assets Ready (`PROPER-SARA-01.png`, 2048×2048, 36 cells)
- **`full/r1c1..r6c6.webp`**: 36 clean 320×320 text-free full tiles (pixel-exact white-gridline trim + bottom 15% label removal).
- **`face/r1c1..r6c6.webp`**: 36 clean 256×256 face crops.
- **`sara-endgame.jpg`**: Clean `1344×896` (3×2, 354 KB) endgame PhotoScene strip (starship bridge `r4c5`, black archive `r5c2`, orbital corridor `r5c4`, holographic web `r6c1`, floating cube archive `r6c5`, solar-sail/starlight `r6c6`).
- **`sara-portrait-256.webp`**: Crisp `256×256` dialogue portrait crop (`r2c1`) — ready to append as tile #91 in `portraits-photo.webp` if Muse adds `SARA` to `CAST`.
- **`manifest.json`**: Exact crop boxes and frame metadata.

## Mechanical Apply (primary `muse` only)
```powershell
node swarm/staging2/sara/apply-sara.mjs --dry-run
node swarm/staging2/sara/apply-sara.mjs
```
