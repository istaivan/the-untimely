"""Pixel-exact white-gridline slicer for all three 2048x2048 root OpenAI collages:
  - PROPER-CLAUDIA-raw-02.png (36 cells -> Claudia ONLY)
  - NEAR-CLAUDIA-raw-01.png   (35 cells -> OTHER female cast ONLY, never Claudia, never Sara)
  - PROPER-MALES-raw-01.png   (36 cells -> male cast ONLY, never Sara)

Produces clean text-free full cells (320x320 top-aligned square) AND crisp 256x256 face crops
under swarm/staging2/openai-tiles/<family>/ plus manifest.json with visually verified corrections.
"""
import json
from pathlib import Path
import cv2

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]

SHEETS = [
    ("proper-claudia-01", "PROPER-CLAUDIA-raw-01.png", "claudia-only-index-1024", 35),
    ("proper-claudia-02", "PROPER-CLAUDIA-raw-02.png", "claudia-only", 36),
    ("near-claudia-01",   "NEAR-CLAUDIA-raw-01.png",   "other-female-only", 35),
    ("proper-males-01",   "PROPER-MALES-raw-01.png",   "male-only", 36),
]

# Visually detected garbled baked-in labels & glitch cells (for Muse/Cursor index verification)
VISUAL_CORRECTIONS = {
    "proper-claudia-01": {
        "r1c3": "GLITCH_SKIP: duplicate twin Claudias side by side",
        "r1c5": "GLITCH_SKIP: male Roman soldier, not Claudia",
        "r4c1": "Label says '44th century AD' -> visually 14th-15th c. gown",
        "r4c2": "Label says '85th century AD' -> visually 15th-16th c. gown",
        "r5c1": "Label says '35th century AD' -> visually silver android chassis in 20th c. hall",
        "r5c2": "Label says '2026 BC' -> visually silver android chassis + gown in 2026 hall",
    },
    "proper-claudia-02": {
        "r4c1": "Label says '44th century AD' -> visually 14th-15th c. Renaissance arcaded gallery",
        "r4c2": "Label says '85th century AD' -> visually 16th-17th c. Florence/Rome cathedral dome",
        "r5c1": "Label says '35th century AD' -> visually early-20th c. workshop wheel + folded blueprint",
        "r5c2": "Label says '2026 BC' -> visually early-20th c. soldier firing bolt-action rifle",
    },
    "proper-males-01": {
        "r4c5": "Label says '12th century AD - watchmaker' -> visually 18th c. watchmaker with wall clock & brass gears",
    },
}


def find_runs(mask, min_gap=100):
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
    is_small = img.shape[0] <= 1024
    min_gap = max(100, img.shape[0] // 10)
    inset = 2 if is_small else 3
    thr = 205 if is_small else 230
    frac = 0.50 if is_small else 0.70
    h_white = (gray >= thr).mean(axis=1) > frac
    rows = find_runs(h_white, min_gap=min_gap)
    boxes = {}
    for r, (ry0, ry1) in enumerate(rows, start=1):
        v_white = (gray[ry0:ry1, :] >= thr).mean(axis=0) > frac
        cols = find_runs(v_white, min_gap=min_gap)
        for c, (cx0, cx1) in enumerate(cols, start=1):
            y0, y1_full = ry0 + inset, ry1 - inset
            x0, x1 = cx0 + inset, cx1 - inset
            # Strip bottom 15% baked-in caption band cleanly
            y1 = y0 + int((y1_full - y0) * 0.85)
            boxes[(r, c)] = (y0, y1, x0, x1)
    return boxes


def crop_square(img, size, zoom=1.0):
    h, w = img.shape[:2]
    side = max(32, int(min(h, w) * zoom))
    x0 = (w - side) // 2
    y0 = 0  # top-aligned preserves head/hairpin/hat
    sq = img[y0:y0 + side, x0:x0 + side]
    interp = cv2.INTER_AREA if side >= size else cv2.INTER_LANCZOS4
    return cv2.resize(sq, (size, size), interpolation=interp)


def main():
    summary = {}
    for family, filename, role, expected in SHEETS:
        img = cv2.imread(str(ROOT / filename))
        if img is None:
            raise SystemExit(f"Missing {filename}")
        boxes = detect_cells(img)
        if len(boxes) != expected:
            print(f"WARN {family}: detected {len(boxes)} cells (expected {expected})")
        full_dir = HERE / family / "full"
        face_dir = HERE / family / "face"
        full_dir.mkdir(parents=True, exist_ok=True)
        face_dir.mkdir(parents=True, exist_ok=True)
        entries = []
        for (r, c), (y0, y1, x0, x1) in sorted(boxes.items()):
            cell = img[y0:y1, x0:x1]
            key = f"r{r}c{c}"
            full_img = crop_square(cell, 320, zoom=1.0)
            face_img = crop_square(cell, 256, zoom=0.70)
            f_path = full_dir / f"{key}.webp"
            p_path = face_dir / f"{key}.webp"
            cv2.imwrite(str(f_path), full_img, [int(cv2.IMWRITE_WEBP_QUALITY), 86])
            cv2.imwrite(str(p_path), face_img, [int(cv2.IMWRITE_WEBP_QUALITY), 88])
            entry = {
                "grid": key,
                "crop_box_y0_y1_x0_x1": [y0, y1, x0, x1],
                "full": f"{family}/full/{key}.webp",
                "face": f"{family}/face/{key}.webp",
            }
            if key in VISUAL_CORRECTIONS.get(family, {}):
                entry["visual_correction"] = VISUAL_CORRECTIONS[family][key]
            entries.append(entry)
        summary[family] = {
            "source": filename,
            "role": role,
            "count": len(entries),
            "cells": entries,
        }
        print(f"SLICED {family}: {len(entries)} full (320px) + {len(entries)} face (256px) WebP tiles")
    (HERE / "manifest.json").write_text(json.dumps(summary, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
