"""Assemble all 91 photoreal cast portraits into 1024x5888 portraits-photo.webp
in exact PORTRAIT_ORDER (swarm/staging2/v082/portrait-order.txt).

Sources:
  - assets_src/portraits/sheet1-ancient.jpg      (Muse, 16 Ancient)
  - assets_src/portraits/sheet2-medieval.jpg     (Muse, 16 Medieval)
  - swarm/staging2/v087/sheet3-earlymodern.jpg   (Neon, 16 Early Modern & Enlightenment)
  - swarm/staging2/v087/sheet4-industrial.jpg    (Neon, 16 Industrial & Victorian)
  - swarm/staging2/v087/sheet5-modern.jpg        (Neon, 16 Mid-Century to 2026)
  - swarm/staging2/v087/sheet6-extras.jpg        (Neon, 16 Remaining Ancient/Medieval EXTRA_CAST)
  - assets_src/claudia/ref-face.webp             (Claudia cameo reference)
"""
import json
import re
from pathlib import Path
import cv2
import numpy as np

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
ORDER_PATH = ROOT / "swarm/staging2/v082/portrait-order.txt"

SHEETS = {
    "s1": ROOT / "assets_src/portraits/sheet1-ancient.jpg",
    "s2": ROOT / "assets_src/portraits/sheet2-medieval.jpg",
    "s3": HERE / "sheet3-earlymodern.jpg",
    "s4": HERE / "sheet4-industrial.jpg",
    "s5": HERE / "sheet5-modern.jpg",
    "s6": HERE / "sheet6-extras.jpg",
}
CLAUDIA_REF = ROOT / "assets_src/claudia/ref-face.webp"

# Exact (sheet, row_1based, col_1based) for all 91 speakers in PORTRAIT_ORDER.
# Zero duplicate cells across all 91 speakers.
CELL_MAP = {
    # Sheet 1 (Ancient — Muse)
    "NARRATOR":   ("s1", 1, 1),
    "KALLISTO":   ("s1", 1, 2),
    "POSIDONIUS": ("s1", 1, 3),
    "DAMON":      ("s1", 1, 4),
    "LUCILLA":    ("s1", 2, 1),
    "FELIX":      ("s1", 2, 2),
    "GAIUS":      ("s1", 2, 3),
    "VESPASIAN":  ("s1", 2, 4),
    "PHOEBUS":    ("s1", 3, 1),
    "ISIDORA":    ("s1", 3, 2),
    "HYPATIA":    ("s1", 3, 3),
    "DIONYSIUS":  ("s1", 3, 4),
    "MARA":       ("s1", 4, 1),
    "SEVERUS":    ("s1", 4, 2),
    "CAVEMAN":    ("s1", 4, 3),
    "CAVEWOMAN":  ("s1", 4, 4),

    # Sheet 2 (Medieval — Muse)
    "KALLINIKOS": ("s2", 1, 1),
    "THEO":       ("s2", 1, 2),
    "SORAYA":     ("s2", 1, 3),
    "HUNAYN":     ("s2", 1, 4),
    "AHMAD":      ("s2", 2, 1),
    "BISHENG":    ("s2", 2, 3),
    "MEI":        ("s2", 2, 4),
    "SUSONG":     ("s2", 3, 1),
    "ZAYNAB":     ("s2", 4, 2),
    "KASIM":      ("s2", 4, 3),

    # Sheet 3 (Early Modern & Enlightenment — Neon)
    "PEKSIMET":   ("s3", 1, 1),
    "TAQI":       ("s3", 1, 2),
    "FATMA":      ("s3", 1, 3),
    "LANDA":      ("s3", 1, 4),
    "LEE":        ("s3", 2, 1),
    "ANN":        ("s3", 2, 2),
    "LIVIA":      ("s3", 2, 3),
    "GALILEO":    ("s3", 2, 4),
    "ORSO":       ("s3", 3, 1),
    "GRETE":      ("s3", 3, 2),
    "LEIBNIZ":    ("s3", 3, 3),
    "SOPHIE":     ("s3", 3, 4),
    "MARIEANNE":  ("s3", 4, 1),
    "LAVOISIER":  ("s3", 4, 2),
    "SEGUIN":     ("s3", 4, 3),
    "ISABEL":     ("s3", 4, 4),

    # Sheet 4 (Industrial & Victorian — Neon)
    "ABIGAIL":    ("s4", 1, 1),
    "HENSON":     ("s4", 1, 2),
    "MERCY":      ("s4", 1, 3),
    "HONORIA":    ("s4", 1, 4),
    "ADA":        ("s4", 2, 1),
    "BABBAGE":    ("s4", 2, 2),
    "AMBROSE":    ("s4", 2, 3),
    "SEMMELWEIS": ("s4", 2, 4),
    "ILSE":       ("s4", 3, 1),
    "MENDEL":     ("s4", 3, 2),
    "WENZEL":     ("s4", 3, 3),
    "TESLA":      ("s4", 3, 4),
    "GODDARD":    ("s4", 4, 1),
    "HESTER":     ("s4", 4, 2),
    "CLAUS":      ("s4", 4, 3),
    "TELLO":      ("s4", 4, 4),

    # Sheet 5 (Mid-Century to 2026 — Neon)
    "OTTILIE":    ("s5", 1, 1),
    "LUCIUS":     ("s5", 1, 2),
    "PLATE":      ("s5", 1, 3),
    "TOMAS":      ("s5", 1, 4),
    "YAROSLAVA":  ("s5", 2, 1),
    "ORLOV":      ("s5", 2, 2),
    "VIKTOR":     ("s5", 2, 3),
    "PETRO":      ("s5", 2, 4),
    "JONATHAN":   ("s5", 3, 1),
    "GLUCK":      ("s5", 3, 2),
    "HESH":       ("s5", 3, 3),
    "VANCE":      ("s5", 3, 4),
    "VANE":       ("s5", 4, 1),
    "MIKKA":      ("s5", 4, 2),
    "PROMPT":     ("s5", 4, 3),
    "INES":       ("s5", 4, 4),

    # Sheet 6 (Remaining Ancient/Medieval EXTRA_CAST & unambiguous Medieval — Neon)
    "RUFUS":      ("s6", 1, 1),
    "PRISCA":     ("s6", 1, 2),
    "CALLIAS":    ("s6", 1, 3),
    "AMMONIUS":   ("s6", 1, 4),
    "CAI":        ("s6", 2, 1),
    "ZHENG":      ("s6", 2, 2),
    "ULUGH":      ("s6", 2, 3),
    "NUR":        ("s6", 2, 4),
    "JAZARI":     ("s6", 3, 1),
    "TUSI":       ("s6", 3, 2),
    "FARID":      ("s6", 3, 3),
    "YUSUF":      ("s6", 3, 4),
    "WEI":        ("s6", 4, 1),
    "LAYLA":      ("s6", 4, 2),
    "HAN":        ("s6", 4, 3),
    "YONGBING":   ("s6", 4, 4),

    # Claudia reference portrait
    "CLAUDIA":    ("claudia", 1, 1),
}


def center_square_256(img):
    h, w = img.shape[:2]
    side = min(h, w)
    # Slight top bias (15% from top) preserves head/hairroom on portrait crops
    y0 = max(0, min(h - side, int((h - side) * 0.15)))
    x0 = (w - side) // 2
    crop = img[y0:y0 + side, x0:x0 + side]
    interp = cv2.INTER_AREA if side >= 256 else cv2.INTER_LANCZOS4
    return cv2.resize(crop, (256, 256), interpolation=interp)


def main():
    keys = [
        re.split(r"\s+", line.strip())[4]
        for line in ORDER_PATH.read_text(encoding="utf-8").splitlines()
        if re.match(r"^\s*\d+\s+", line)
    ]
    missing = [k for k in keys if k not in CELL_MAP]
    if missing:
        raise SystemExit(f"Missing keys in CELL_MAP: {missing}")
    used = list(CELL_MAP.values())
    if len(used) != len(set(used)):
        raise SystemExit("Duplicate source cell in CELL_MAP!")

    loaded = {}
    for sid, p in SHEETS.items():
        img = cv2.imread(str(p))
        if img is None:
            raise SystemExit(f"Cannot read sheet {sid}: {p}")
        loaded[sid] = img
    claudia_img = cv2.imread(str(CLAUDIA_REF))
    if claudia_img is None:
        raise SystemExit(f"Cannot read Claudia ref: {CLAUDIA_REF}")

    rows = (len(keys) + 3) // 4
    atlas = np.zeros((rows * 256, 4 * 256, 3), dtype=np.uint8)
    manifest = []
    for idx, k in enumerate(keys):
        sid, r, c = CELL_MAP[k]
        if sid == "claudia":
            tile = center_square_256(claudia_img)
        else:
            sh = loaded[sid]
            ch, cw = sh.shape[0] // 4, sh.shape[1] // 4
            # Inset 2px from grid seam so neighbor edges never bleed
            y0, x0 = (r - 1) * ch + 2, (c - 1) * cw + 2
            cell = sh[y0:r * ch - 2, x0:c * cw - 2]
            tile = center_square_256(cell)
        ar, ac = divmod(idx, 4)
        atlas[ar * 256:(ar + 1) * 256, ac * 256:(ac + 1) * 256] = tile
        manifest.append({"index": idx, "key": k, "source": sid, "row": r, "col": c})

    out_webp = HERE / "portraits-photo.webp"
    cv2.imwrite(str(out_webp), atlas, [int(cv2.IMWRITE_WEBP_QUALITY), 86])
    (HERE / "atlas-map.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    print(f"ATLAS OK: {len(keys)} speakers -> {out_webp.name} ({atlas.shape[1]}x{atlas.shape[0]}, {out_webp.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
