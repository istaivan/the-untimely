"""make-sara-tile.py: claude. Replace ONLY atlas tile 91 (SARA) with a tight head-and-shoulders crop of PROPER-SARA-01 r2c1
(face fills the tile like the other 91 sitters; the landed tile is the wide half-body crop, tiny at 140 px). Reads the
live atlas at run time, writes portraits-photo-sara91.webp beside this file (Muse copies it to live/assets/tex/).
  python make-sara-tile.py
"""
from pathlib import Path
import numpy as np
from PIL import Image
HERE = Path(__file__).resolve().parent; ROOT = HERE.parents[2]
LIVE = ROOT / "live" / "assets" / "tex" / "portraits-photo.webp"
tile = Image.open(HERE / "sara-r2c1-tight-256.png").convert("RGB")
A = Image.open(LIVE).convert("RGB"); assert A.size == (1024, 5888), A.size
N = A.copy(); N.paste(tile, ((91 % 4) * 256, (91 // 4) * 256))
out = HERE / "portraits-photo-sara91.webp"; N.save(out, "WEBP", quality=95, method=6)
a, b = np.asarray(A).astype(int), np.asarray(Image.open(out).convert("RGB")).astype(int)
drift = [np.abs(a[(i//4)*256:(i//4)*256+256, (i%4)*256:(i%4)*256+256] - b[(i//4)*256:(i//4)*256+256, (i%4)*256:(i%4)*256+256]).mean() for i in range(91)]
print(f"SARA-TILE {out.name} 1024x5888 · tile 91 = r2c1 tight · untouched tiles 0..90 drift mean {np.mean(drift):.2f} max {np.max(drift):.2f} (0-255) · {out.stat().st_size} bytes")
