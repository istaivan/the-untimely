"""make-atlas.py: staged by claude (lane build-claude-v090). Writes a candidate photo atlas with ONLY tile #58
(CLAUDIA) replaced by claudia-r6c4-256.png (PROPER-CLAUDIA-raw-02 r6c4, face-centred, 176 px native -> 256).
Every other tile is copied pixel-for-pixel from live/assets/tex/portraits-photo.webp, then the atlas is re-encoded
as WebP q95 (one lossy generation; per-tile drift is reported below).

  python make-atlas.py            -> portraits-photo-claudia58.webp next to this file (Muse copies it into live/)
"""
from pathlib import Path
import hashlib
import numpy as np
from PIL import Image

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
LIVE_ATLAS = ROOT / "live" / "assets" / "tex" / "portraits-photo.webp"
TILE = HERE / "claudia-r6c4-256.png"
OUT = HERE / "portraits-photo-claudia58.webp"
CELL, COLS, CLAUDIA = 256, 4, 58

atlas = Image.open(LIVE_ATLAS).convert("RGB")
assert atlas.width == COLS * CELL and atlas.height % CELL == 0, atlas.size
tile = Image.open(TILE).convert("RGB")
assert tile.size == (CELL, CELL), tile.size
x, y = (CLAUDIA % COLS) * CELL, (CLAUDIA // COLS) * CELL
new = atlas.copy()
new.paste(tile, (x, y))
new.save(OUT, "WEBP", quality=95, method=6)

# proof: shape, tile count, every tile distinct, drift of untouched tiles after re-encode
chk = Image.open(OUT).convert("RGB")
a0, a1 = np.asarray(atlas).astype(int), np.asarray(chk).astype(int)
n = COLS * (chk.height // CELL)
hashes, drift = set(), []
for t in range(n):
    tx, ty = (t % COLS) * CELL, (t // COLS) * CELL
    cell = a1[ty:ty + CELL, tx:tx + CELL]
    hashes.add(hashlib.sha1(cell[::8, ::8].astype(np.uint8).tobytes()).hexdigest())
    if t != CLAUDIA:
        drift.append(np.abs(cell - a0[ty:ty + CELL, tx:tx + CELL]).mean())
print(f"ATLAS {chk.width}x{chk.height} tiles={n} distinct={len(hashes)} claudia=#{CLAUDIA} at ({x},{y}) "
      f"bytes={OUT.stat().st_size} untouched-tile drift mean={np.mean(drift):.2f} max={np.max(drift):.2f} (0-255 scale)")
assert chk.width == 1024 and chk.height % CELL == 0 and len(hashes) == n
