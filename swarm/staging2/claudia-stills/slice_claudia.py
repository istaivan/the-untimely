"""Pixel-exact white-gridline detector for NEAR-CLAUDIA-raw-01.png and PROPER-CLAUDIA-raw-02.png.
Trims exact white seams + bottom 14% baked-in text labels, top-aligns square crops so Claudia's
head/face/star-hairpin are NEVER clipped, and builds 3 clean 1344x896 (3x2) PhotoScene strips
plus 2 crisp 256x256 face portraits.
"""
import json
from pathlib import Path
import cv2
import numpy as np

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
CELLS_DIR = HERE / "cells"
STRIPS_DIR = HERE / "strips"
CELLS_DIR.mkdir(parents=True, exist_ok=True)
STRIPS_DIR.mkdir(parents=True, exist_ok=True)


def find_runs(mask, min_gap=150):
    """Find contiguous non-white intervals (content bands) from a 1D boolean white-line mask."""
    n = len(mask)
    # Find white separator runs
    bands = []
    in_content = False
    start = 0
    for i in range(n):
        if not mask[i] and not in_content:
            start = i
            in_content = True
        elif mask[i] and in_content:
            if i - start >= min_gap:
                bands.append((start, i))
            in_content = False
    if in_content and n - start >= min_gap:
        bands.append((start, n))
    return bands


def detect_cells(img):
    """Detect exact (y0, y1, x0, x1) for every cell by locating bright white separator lines."""
    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    # Horizontal white lines: rows where >= 70% of pixels are near-white (>= 230)
    h_white = (gray >= 230).mean(axis=1) > 0.70
    row_bands = find_runs(h_white, min_gap=200)
    boxes = {}
    for r_idx, (ry0, ry1) in enumerate(row_bands, start=1):
        strip = gray[ry0:ry1, :]
        v_white = (strip >= 230).mean(axis=0) > 0.70
        col_bands = find_runs(v_white, min_gap=200)
        for c_idx, (cx0, cx1) in enumerate(col_bands, start=1):
            # Inset 3px inside the detected cell to clear anti-aliased white seam
            y0 = ry0 + 3
            y1_full = ry1 - 3
            x0 = cx0 + 3
            x1 = cx1 - 3
            # Crop bottom 15% of cell height to guarantee ALL baked-in text labels are 100% gone
            y1 = y0 + int((y1_full - y0) * 0.85)
            boxes[(r_idx, c_idx)] = (y0, y1, x0, x1)
    return boxes, len(row_bands)


def top_square(crop, size=448):
    """Top-aligned center-X square crop so head/hairpin are never clipped and zero bottom text remains."""
    h, w = crop.shape[:2]
    side = min(h, w)
    y0 = 0
    x0 = (w - side) // 2
    sq = crop[y0:y0 + side, x0:x0 + side]
    interp = cv2.INTER_AREA if side >= size else cv2.INTER_LANCZOS4
    return cv2.resize(sq, (size, size), interpolation=interp)


def build_strip(tiles, out_path):
    assert len(tiles) == 6
    strip = np.vstack([np.hstack(tiles[:3]), np.hstack(tiles[3:])])
    cv2.imwrite(str(out_path), strip, [int(cv2.IMWRITE_JPEG_QUALITY), 90])
    return strip.shape


def main():
    p02 = cv2.imread(str(ROOT / "PROPER-CLAUDIA-raw-02.png"))
    n01 = cv2.imread(str(ROOT / "NEAR-CLAUDIA-raw-01.png"))
    if p02 is None or n01 is None:
        raise SystemExit("Missing top-dir Claudia PNGs")

    b_p02, r_p02 = detect_cells(p02)
    b_n01, r_n01 = detect_cells(n01)
    print(f"Detected grid: PROPER-02={len(b_p02)} cells ({r_p02} rows), NEAR-01={len(b_n01)} cells ({r_n01} rows)")

    # Visually verified Claudia-ONLY cells from PROPER-CLAUDIA-raw-02.png
    # (NEAR-CLAUDIA-raw-01.png is reserved for OTHER female characters per Muse 10:13Z rule)
    PICKS = {
        # Strip 1: Ancient & Classical Observer (Ep I-II: Rhodes 88 BC -> Constantinople 672)
        "claudia-ancient": [
            ("p02", 1, 1, "Classical Greek hillside & Acropolis (c. 5th-1st c. BC -> k1 Rhodes)"),
            ("p02", 1, 2, "Crouched classical observer on hillside (c. 4th-2nd c. BC -> k1/k2)"),
            ("p02", 1, 5, "Classical marble colonnade, pointing to archive (c. 2nd-1st c. BC -> k3)"),
            ("p02", 2, 1, "Reading scroll/ledger in Roman/Alexandrian colonnade (c. 1st-4th c. AD -> k4 Alexandria)"),
            ("p02", 2, 5, "Byzantine gold mosaic basilica (c. 6th c. AD -> k14/k15)"),
            ("p02", 2, 6, "Overlooking Hagia Sophia domes (c. 7th c. AD -> k15 Constantinople)"),
        ],
        # Strip 2: Medieval to Early-20th Ledger (Ep III-VII: Baghdad -> Rome 1633 -> 1924/1949)
        "claudia-ledger": [
            ("p02", 2, 3, "Sheltering refugees before Byzantine mural (late antiquity/medieval)"),
            ("p02", 2, 4, "Overlooking stone fortress at dusk (early medieval)"),
            ("p02", 3, 6, "Candlelit map & ledger table (c. 13th-14th c. -> k6 Baghdad / k23)"),
            ("p02", 4, 1, "Renaissance arcaded gallery (c. 14th-15th c. Italy -> k24/k25)"),
            ("p02", 4, 2, "Overlooking Florence/Rome cathedral dome (c. 16th-17th c. -> k26 Galileo)"),
            ("p02", 5, 1, "Holding folded blueprint beside workshop wheel (early 20th c. -> k36 Geneva / k37 Loma Yard)"),
        ],
        # Strip 3: 2026 & Beyond the Hem (Ep VIII-IX: Station Punctual / The PROMPT / Prior)
        "claudia-hem": [
            ("p02", 6, 2, "Industrial assembly floor holding diagnostic tablet (2026 -> k38)"),
            ("p02", 5, 5, "Botanical dome inspecting small autonomous rover (2026 -> Station Punctual)"),
            ("p02", 5, 6, "Projecting holographic star-maps in archive hall (2019-2026)"),
            ("p02", 6, 4, "Leaning over holographic planetary map table (2026 -> k39 climax)"),
            ("p02", 5, 3, "Orbital observatory deck overlooking blue planet (Beyond the Hem)"),
            ("p02", 6, 6, "Cloaked observer facing ringed planet & orbital station (The Chronicle complete)"),
        ],
    }

    manifest = {}
    for strip_name, items in PICKS.items():
        tiles = []
        rows = []
        for idx, (src_key, r, c, visual_era) in enumerate(items):
            img = p02 if src_key == "p02" else n01
            y0, y1, x0, x1 = (b_p02 if src_key == "p02" else b_n01)[(r, c)]
            sq = top_square(img[y0:y1, x0:x1], 448)
            cell_file = CELLS_DIR / f"{strip_name}_{idx+1}_{src_key}_r{r}c{c}.jpg"
            cv2.imwrite(str(cell_file), sq, [int(cv2.IMWRITE_JPEG_QUALITY), 90])
            tiles.append(sq)
            rows.append({
                "slot": idx + 1,
                "source": "PROPER-CLAUDIA-raw-02.png" if src_key == "p02" else "NEAR-CLAUDIA-raw-01.png",
                "grid": f"r{r}c{c}",
                "visual_era": visual_era,
                "cell_file": f"cells/{cell_file.name}",
            })
        out_strip = STRIPS_DIR / f"{strip_name}.jpg"
        shape = build_strip(tiles, out_strip)
        manifest[strip_name] = {
            "strip": f"strips/{out_strip.name}",
            "size": f"{shape[1]}x{shape[0]}",
            "bytes": out_strip.stat().st_size,
            "frames": rows,
        }
        print(f"STRIP OK: {out_strip.name} ({shape[1]}x{shape[0]}, {out_strip.stat().st_size // 1024} KB)")

    # Crisp 256x256 face-centered portrait upgrades (from pixel-exact detected cells)
    for tag, (r, c) in [("claudia-face-scroll", (2, 1)), ("claudia-face-holo", (6, 4))]:
        y0, y1, x0, x1 = b_p02[(r, c)]
        crop = p02[y0:y1, x0:x1]
        h, w = crop.shape[:2]
        side = int(min(h, w) * 0.72)
        fx0 = (w - side) // 2
        face = cv2.resize(crop[0:side, fx0:fx0 + side], (256, 256), interpolation=cv2.INTER_LANCZOS4)
        out_face = HERE / f"{tag}-256.webp"
        cv2.imwrite(str(out_face), face, [int(cv2.IMWRITE_WEBP_QUALITY), 90])
        print(f"FACE OK: {out_face.name} (256x256, {out_face.stat().st_size // 1024} KB)")

    (HERE / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
