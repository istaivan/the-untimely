"""Pixel-exact white-gridline slicer for PROPER-SARA-01.png (2048x2048, 6x6 = 36 cells).
Produces 36 clean full (320px) + 36 clean face (256px) WebP tiles, a crisp 256x256
dialogue portrait, and a 1344x896 (3x2) endgame PhotoScene strip (sara-endgame.jpg)
with ZERO white seams and ZERO baked-in text labels.
"""
import json
from pathlib import Path
import cv2
import numpy as np

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]


def find_runs(mask, min_gap=180):
    n = len(mask)
    bands, inside, start = [], False, 0
    for i in range(n):
        if not mask[i] and not inside:
            start, inside = i, True
        elif mask[i] and inside:
            if i - start >= min_gap:
                bands.append((start, i))
            inside = False
    if inside and n - start >= min_gap:
        bands.append((start, n))
    return bands


def detect_cells(img):
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    h_white = (gray >= 230).mean(axis=1) > 0.70
    rows = find_runs(h_white, min_gap=200)
    boxes = {}
    for r, (ry0, ry1) in enumerate(rows, start=1):
        v_white = (gray[ry0:ry1, :] >= 230).mean(axis=0) > 0.70
        cols = find_runs(v_white, min_gap=200)
        for c, (cx0, cx1) in enumerate(cols, start=1):
            y0, y1_full = ry0 + 3, ry1 - 3
            x0, x1 = cx0 + 3, cx1 - 3
            y1 = y0 + int((y1_full - y0) * 0.85)  # remove bottom baked caption cleanly
            boxes[(r, c)] = (y0, y1, x0, x1)
    return boxes


def crop_sq(img, size, zoom=1.0):
    h, w = img.shape[:2]
    side = max(32, int(min(h, w) * zoom))
    x0 = (w - side) // 2
    y0 = 0
    sq = img[y0:y0 + side, x0:x0 + side]
    interp = cv2.INTER_AREA if side >= size else cv2.INTER_LANCZOS4
    return cv2.resize(sq, (size, size), interpolation=interp)


def main():
    src = ROOT / "PROPER-SARA-01.png"
    img = cv2.imread(str(src))
    if img is None:
        raise SystemExit(f"Missing {src}")
    boxes = detect_cells(img)
    full_dir = HERE / "full"
    face_dir = HERE / "face"
    full_dir.mkdir(parents=True, exist_ok=True)
    face_dir.mkdir(parents=True, exist_ok=True)

    entries = []
    for (r, c), (y0, y1, x0, x1) in sorted(boxes.items()):
        cell = img[y0:y1, x0:x1]
        key = f"r{r}c{c}"
        cv2.imwrite(str(full_dir / f"{key}.webp"), crop_sq(cell, 320, 1.0), [int(cv2.IMWRITE_WEBP_QUALITY), 88])
        cv2.imwrite(str(face_dir / f"{key}.webp"), crop_sq(cell, 256, 0.68), [int(cv2.IMWRITE_WEBP_QUALITY), 90])
        entries.append({"grid": key, "crop_box_y0_y1_x0_x1": [y0, y1, x0, x1], "full": f"full/{key}.webp", "face": f"face/{key}.webp"})

    # 6-frame 1344x896 endgame PhotoScene strip (Beyond the Hem / The Villainess Reveal)
    strip_picks = [
        (4, 5, "Starship command bridge over ringed world"),
        (5, 2, "Black Archive — studying shortened ledgers"),
        (5, 4, "Orbital throne overlooking the Oort and ringed planet"),
        (6, 1, "Manipulating the holographic shortening web"),
        (6, 5, "Floating luminous archive cubes of silenced histories"),
        (6, 6, "Gazing into the Erasure Well / black hole horizon"),
    ]
    tiles = []
    for r, c, desc in strip_picks:
        y0, y1, x0, x1 = boxes[(r, c)]
        tiles.append(crop_sq(img[y0:y1, x0:x1], 448, 1.0))
    strip = np.vstack([np.hstack(tiles[:3]), np.hstack(tiles[3:])])
    strip_path = HERE / "sara-endgame.jpg"
    cv2.imwrite(str(strip_path), strip, [int(cv2.IMWRITE_JPEG_QUALITY), 90])

    # Crisp dialogue portrait from r2c1 (chess table close-up)
    y0, y1, x0, x1 = boxes[(2, 1)]
    face_path = HERE / "sara-portrait-256.webp"
    cv2.imwrite(str(face_path), crop_sq(img[y0:y1, x0:x1], 256, 0.66), [int(cv2.IMWRITE_WEBP_QUALITY), 90])

    manifest = {
        "source": "PROPER-SARA-01.png",
        "count": len(entries),
        "endgame_strip": {
            "file": "sara-endgame.jpg",
            "size": f"{strip.shape[1]}x{strip.shape[0]}",
            "bytes": strip_path.stat().st_size,
            "frames": [{"slot": i + 1, "grid": f"r{r}c{c}", "desc": d} for i, (r, c, d) in enumerate(strip_picks)],
        },
        "portrait": "sara-portrait-256.webp",
        "cells": entries,
    }
    (HERE / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    print(f"SARA OK: {len(entries)} full+face tiles, sara-endgame.jpg ({strip_path.stat().st_size // 1024} KB), sara-portrait-256.webp")


if __name__ == "__main__":
    main()
