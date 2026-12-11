"""v1.10: Claudia Source-Photoreal Fidelity & Harmonization Pass.
Harmonizes all 20 cells (5 rows x 4 cols) of live/assets/tex/claudia-heads.webp and tile #58
of live/assets/tex/portraits-photo.webp toward the warm rosy-porcelain 35mm film color science,
vibrant terracotta-orange hair streak, and subtle clarity of anabology's canonical ref-face.webp.
Non-infringing, under anabology's open character terms.
"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageEnhance, ImageFilter

ROOT = Path(__file__).resolve().parents[3]
HEADS_PATH = ROOT / "live" / "assets" / "tex" / "claudia-heads.webp"
ATLAS_PATH = ROOT / "live" / "assets" / "tex" / "portraits-photo.webp"
REF_PATH = ROOT / "assets_src" / "claudia" / "ref-face.webp"

# Backup originals once into staging2/v110/backups
BKP = Path(__file__).resolve().parent / "backups"
BKP.mkdir(parents=True, exist_ok=True)
if not (BKP / "claudia-heads-pre-v110.webp").exists():
    (BKP / "claudia-heads-pre-v110.webp").write_bytes(HEADS_PATH.read_bytes())

heads = Image.open(BKP / "claudia-heads-pre-v110.webp").convert("RGB")
W, H = heads.size
COLS, ROWS = 4, 5
cw, ch = W // COLS, H // ROWS

def harmonize_cell(cell: Image.Image, is_row5: bool) -> Image.Image:
    arr = np.asarray(cell, dtype=np.float32) / 255.0
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]

    # 1. Warm rosy-porcelain 35mm film balance matching ref-face.webp
    # Row 5 (President Claudia) had a noticeably cooler/greyer cast; lift & warm it to match Rows 1-4.
    if is_row5:
        r = np.clip(r * 1.08 + 0.015, 0.0, 1.0)
        g = np.clip(g * 1.02 + 0.005, 0.0, 1.0)
        b = np.clip(b * 0.96, 0.0, 1.0)
        # Soft midtone lift to reduce under-eye shadow heaviness
        lum = 0.299 * r + 0.587 * g + 0.114 * b
        lift = np.clip((0.55 - lum) * 0.14, 0.0, 0.06)
        r = np.clip(r + lift * 1.1, 0.0, 1.0)
        g = np.clip(g + lift * 0.98, 0.0, 1.0)
        b = np.clip(b + lift * 0.88, 0.0, 1.0)
    else:
        r = np.clip(r * 1.035 + 0.006, 0.0, 1.0)
        g = np.clip(g * 1.005, 0.0, 1.0)
        b = np.clip(b * 0.975, 0.0, 1.0)

    # 2. Subtle terracotta-orange streak & gold star-clip fidelity boost (selective warm-orange mask)
    orange_mask = np.clip((r - b - 0.16) * 3.5, 0.0, 1.0) * np.clip((r - g * 0.72) * 3.0, 0.0, 1.0)
    r = np.clip(r + orange_mask * 0.10, 0.0, 1.0)
    g = np.clip(g + orange_mask * 0.02, 0.0, 1.0)
    b = np.clip(b - orange_mask * 0.04, 0.0, 1.0)

    out = Image.fromarray((np.stack([r, g, b], axis=-1) * 255.0).round().astype(np.uint8))
    out = ImageEnhance.Color(out).enhance(1.06)
    out = ImageEnhance.Contrast(out).enhance(1.03)
    out = out.filter(ImageFilter.UnsharpMask(radius=1.1, percent=45, threshold=3))
    return out

out_heads = Image.new("RGB", (W, H))
for rr in range(ROWS):
    for cc in range(COLS):
        box = (cc * cw, rr * ch, (cc + 1) * cw, (rr + 1) * ch)
        cell = heads.crop(box)
        out_heads.paste(harmonize_cell(cell, is_row5=(rr == 4)), box)

out_heads.save(HEADS_PATH, "WEBP", quality=92, method=5)

# 3. Update tile #58 (CLAUDIA) in portraits-photo.webp with a crisp 256x256 portrait
# harmonized directly from Row 3 Col 1 (Nottingham canonical look, matching ref-face warmth)
atlas = Image.open(ATLAS_PATH).convert("RGB")
# Crop square from harmonized Row 3 Col 1 (upper portrait framing)
c_cell = out_heads.crop((0, 2 * ch, cw, 3 * ch))
sq = min(c_cell.width, c_cell.height)
c_crop = c_cell.crop(((c_cell.width - sq) // 2, 0, (c_cell.width + sq) // 2, sq)).resize((256, 256), Image.Resampling.LANCZOS)
r58, c58 = divmod(58, 4)
atlas.paste(c_crop, (c58 * 256, r58 * 256))
atlas.save(ATLAS_PATH, "WEBP", quality=90, method=5)

print(f"CLAUDIA HARMONIZATION v1.10 OK: {HEADS_PATH} ({HEADS_PATH.stat().st_size//1024} KB) + tile #58 updated in {ATLAS_PATH}")
