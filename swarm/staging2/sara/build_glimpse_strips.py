"""Generate the 5 clean 1344x896 (3x2) Sara historical glimpse strips referenced by
swarm/staging4-freebuff-v090/sara/sara-v090.js directly from PROPER-SARA-01.png's
verified clean crop boxes (manifest.json): r1c2, r1c3, r1c4, r2c2, r5c3.
Each 3x2 strip creates a smooth 6-frame Ken-Burns zoom-in/hold/pan sequence (zero seams, zero text).
"""
import json
from pathlib import Path
import cv2
import numpy as np

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
OUT = HERE / "glimpses"
OUT.mkdir(parents=True, exist_ok=True)

GLIMPSES = [
    ("sara-glimpse-capri", "r1c2"),
    ("sara-glimpse-alexandria", "r1c3"),
    ("sara-glimpse-kaifeng", "r1c4"),
    ("sara-glimpse-london", "r2c2"),
    ("sara-glimpse-last-station", "r5c3"),
]


def make_ken_burns_3x2(cell):
    h, w = cell.shape[:2]
    base = min(h, w)
    # 6 progressive framing zooms (wide -> subtle slow push-in toward upper-center face -> hold)
    zooms = [1.00, 0.96, 0.92, 0.88, 0.84, 0.88]
    tiles = []
    for z in zooms:
        side = max(64, int(base * z))
        x0 = (w - side) // 2
        y0 = max(0, int((h - side) * 0.08))
        crop = cell[y0:y0 + side, x0:x0 + side]
        tiles.append(cv2.resize(crop, (448, 448), interpolation=cv2.INTER_LANCZOS4))
    return np.vstack([np.hstack(tiles[:3]), np.hstack(tiles[3:])])


def main():
    img = cv2.imread(str(ROOT / "PROPER-SARA-01.png"))
    manifest = json.loads((ROOT / "swarm/staging2/sara-tiles/manifest.json").read_text(encoding="utf-8"))
    by_grid = {c["grid"]: c["crop_box_y0_y1_x0_x1"] for c in manifest["cells"]}
    for name, grid in GLIMPSES:
        y0, y1, x0, x1 = by_grid[grid]
        strip = make_ken_burns_3x2(img[y0:y1, x0:x1])
        dst = OUT / f"{name}.jpg"
        cv2.imwrite(str(dst), strip, [int(cv2.IMWRITE_JPEG_QUALITY), 88])
        print(f"GLIMPSE STRIP OK: {dst.name} ({strip.shape[1]}x{strip.shape[0]}, {dst.stat().st_size // 1024} KB) <- {grid}")


if __name__ == "__main__":
    main()
