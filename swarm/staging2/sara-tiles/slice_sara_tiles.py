"""Pixel-exact 37-cell slicer for PROPER-SARA-01.png (rows 1-5 x 6 cols + irregular row 6 x 7 cols).
Outputs swarm/staging2/sara-tiles/full/r{r}c{c}.webp, manifest.json, and contact-sheet.jpg.
Classifies every cell: TRACE-OBJECT/BACK-AT-DISTANCE, END-GATED IDENTITY, or REJECT.
Staging-only; zero live/ writes.
"""
import json
from pathlib import Path
import cv2
import numpy as np

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]

CLASSIFICATIONS = {
    # Row 1: 500 BC -> 15th c. AD
    "r1c1": ("END-GATED IDENTITY", "500 BC Acropolis overlooking classical ruins"),
    "r1c2": ("END-GATED IDENTITY", "1st c. AD kneeling beside armillary & scroll map"),
    "r1c3": ("TRACE-OBJECT/BACK-AT-DISTANCE", "5th c. AD cloaked back-turn in misty colonnade"),
    "r1c4": ("END-GATED IDENTITY", "10th c. AD examining vial beside archive chest"),
    "r1c5": ("TRACE-OBJECT/BACK-AT-DISTANCE", "12th c. AD profile at brass telescope under stars"),
    "r1c6": ("END-GATED IDENTITY", "15th c. AD holding open ledger in gilded hall"),
    # Row 2: 17th c. -> 2050s AD
    "r2c1": ("END-GATED IDENTITY", "17th c. AD hands over chessboard in candlelit room"),
    "r2c2": ("END-GATED IDENTITY", "19th c. AD Victorian train platform in dark coat"),
    "r2c3": ("TRACE-OBJECT/BACK-AT-DISTANCE", "20th c. AD back-turn on rain-slicked city street"),
    "r2c4": ("END-GATED IDENTITY", "2026 AD striding through glass hall with holo-display"),
    "r2c5": ("END-GATED IDENTITY", "2030s AD holding tablet beside holographic network sphere"),
    "r2c6": ("TRACE-OBJECT/BACK-AT-DISTANCE", "2050s AD back-turn on balcony overlooking drone skyline"),
    # Row 3: 2080s -> 2180s AD
    "r3c1": ("END-GATED IDENTITY", "2080s AD kneeling beside dark mechanical quadruped"),
    "r3c2": ("REJECT", "2100s AD weapon-forward (aiming energy pistol)"),
    "r3c3": ("END-GATED IDENTITY", "2120s AD projecting blue orbital web rings"),
    "r3c4": ("END-GATED IDENTITY", "2140s AD standing in lightning storm"),
    "r3c5": ("REJECT", "2160s AD weapon-forward (wielding glowing energy sword)"),
    "r3c6": ("END-GATED IDENTITY", "2180s AD kneeling beside glowing brass sphere mechanism"),
    # Row 4: 2200s AD
    "r4c1": ("END-GATED IDENTITY", "2200s AD descending grand hall steps"),
    "r4c2": ("END-GATED IDENTITY", "2200s AD palace command hall with hovering rings"),
    "r4c3": ("END-GATED IDENTITY", "2200s AD orbital court beneath planet viewport"),
    "r4c4": ("TRACE-OBJECT/BACK-AT-DISTANCE", "2200s AD distant figure in drone botanical garden"),
    "r4c5": ("END-GATED IDENTITY", "2200s AD starship bridge over holographic star-map"),
    "r4c6": ("REJECT", "2200s AD weapon-forward (weapons vault with missiles/spears)"),
    # Row 5: 2200s AD -> outerspace C
    "r5c1": ("END-GATED IDENTITY", "2200s AD treaty chamber addressing assembly"),
    "r5c2": ("END-GATED IDENTITY", "2200s AD Black Archive holding glowing tablet"),
    "r5c3": ("TRACE-OBJECT/BACK-AT-DISTANCE", "2200s AD back-turn on cliff overlooking rival-house citadel"),
    "r5c4": ("END-GATED IDENTITY", "outerspace A seated on throne overlooking ringed planet"),
    "r5c5": ("END-GATED IDENTITY", "outerspace B striding down crystalline starship corridor"),
    "r5c6": ("TRACE-OBJECT/BACK-AT-DISTANCE", "outerspace C standing among crystalline spires under moon"),
    # Row 6 (irregular 7-cell row): outerspace D -> J
    "r6c1": ("END-GATED IDENTITY", "outerspace D projecting purple-blue web rings"),
    "r6c2": ("TRACE-OBJECT/BACK-AT-DISTANCE", "outerspace E profile on floating garden bridge"),
    "r6c3": ("TRACE-OBJECT/BACK-AT-DISTANCE", "outerspace F back-turn on asteroid cliff"),
    "r6c4": ("END-GATED IDENTITY", "outerspace G striding through golden ring hall"),
    "r6c5": ("TRACE-OBJECT/BACK-AT-DISTANCE", "outerspace H profile reaching toward floating archive cubes"),
    "r6c6": ("TRACE-OBJECT/BACK-AT-DISTANCE", "outerspace I profile beside solar-sail masts"),
    "r6c7": ("TRACE-OBJECT/BACK-AT-DISTANCE", "outerspace J back-turn facing black hole / Erasure Well"),
}


def find_runs(mask, min_gap=150):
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


def main():
    img = cv2.imread(str(ROOT / "PROPER-SARA-01.png"))
    if img is None:
        raise SystemExit("Missing PROPER-SARA-01.png")
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    h_white = (gray >= 230).mean(axis=1) > 0.70
    rows = find_runs(h_white, min_gap=180)
    full_dir = HERE / "full"
    full_dir.mkdir(parents=True, exist_ok=True)

    cells = []
    thumbs = []
    for r, (ry0, ry1) in enumerate(rows, start=1):
        # Row 6 has 7 narrower columns (~290px each) -> min_gap=150 catches all 7 cleanly
        v_white = (gray[ry0:ry1, :] >= 230).mean(axis=0) > 0.65
        cols = find_runs(v_white, min_gap=150)
        for c, (cx0, cx1) in enumerate(cols, start=1):
            y0, y1_full = ry0 + 3, ry1 - 3
            x0, x1 = cx0 + 3, cx1 - 3
            y1 = y0 + int((y1_full - y0) * 0.85)  # trim baked text label
            crop = img[y0:y1, x0:x1]
            h, w = crop.shape[:2]
            side = min(h, w)
            sq = cv2.resize(crop[0:side, (w - side) // 2:(w - side) // 2 + side], (320, 320), interpolation=cv2.INTER_AREA)
            key = f"r{r}c{c}"
            cv2.imwrite(str(full_dir / f"{key}.webp"), sq, [int(cv2.IMWRITE_WEBP_QUALITY), 88])
            thumbs.append(cv2.resize(sq, (160, 160), interpolation=cv2.INTER_AREA))
            cls, desc = CLASSIFICATIONS.get(key, ("END-GATED IDENTITY", "unclassified"))
            cells.append({
                "grid": key,
                "crop_box_y0_y1_x0_x1": [y0, y1, x0, x1],
                "classification": cls,
                "description": desc,
                "file": f"full/{key}.webp",
            })

    # Build 7x6 contact sheet proof (37 cells + 5 blank pads)
    while len(thumbs) < 42:
        thumbs.append(np.zeros((160, 160, 3), dtype=np.uint8))
    sheet = np.vstack([np.hstack(thumbs[i:i + 7]) for i in range(0, 42, 7)])
    cv2.imwrite(str(HERE / "contact-sheet.jpg"), sheet, [int(cv2.IMWRITE_JPEG_QUALITY), 88])

    counts = {}
    for x in cells:
        counts[x["classification"]] = counts.get(x["classification"], 0) + 1
    manifest = {
        "source": "PROPER-SARA-01.png",
        "status": "FUTURE/BELATED-PERMISSION-GATED (staging basis only; no live/ writes)",
        "identity_consistency": "CONSISTENT — single adult dark-haired regal woman in dark crimson-lined cloak across all 37 cells; coherent future nemesis basis.",
        "total_cells": len(cells),
        "counts": counts,
        "cells": cells,
    }
    (HERE / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    print(f"SARA-TILES OK: {len(cells)} cells (rows={len(rows)}), counts={counts}")


if __name__ == "__main__":
    main()
