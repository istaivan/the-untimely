"""v1.05: Upgrade Belated-overlapping cast tiles (27..32) and append 12 Belated Alien Clades
& Diverse Humans (tiles 92..103) into live/assets/tex/portraits-photo.webp (1024x6656, 104 tiles).
Direct canonical mining from THE BELATED (shell-clades.png & shell-crew.png).
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[3]
BELATED = Path(r"D:\dps phaser projects\LATE All AI Tools Allowed Jam #4 12-7-2026\assets_src\portraits")
ATLAS_PATH = ROOT / "live" / "assets" / "tex" / "portraits-photo.webp"

clades = Image.open(BELATED / "shell-clades.png").convert("RGB")
crew = Image.open(BELATED / "shell-crew.png").convert("RGB")
atlas = Image.open(ATLAS_PATH).convert("RGB")

CELL = 256
COLS = 4

def crop_cell(sheet: Image.Image, row1: int, col1: int) -> Image.Image:
    cw = sheet.width / 4.0
    ch = sheet.height / 4.0
    x0 = int(round((col1 - 1) * cw))
    y0 = int(round((row1 - 1) * ch))
    x1 = int(round(col1 * cw))
    y1 = int(round(row1 * ch))
    return sheet.crop((x0, y0, x1, y1)).resize((CELL, CELL), Image.Resampling.LANCZOS)

# Expand atlas from 92 tiles (23 rows = 5888px) to 104 tiles (26 rows = 6656px)
new_rows = 26
new_atlas = Image.new("RGB", (COLS * CELL, new_rows * CELL), (14, 12, 10))
new_atlas.paste(atlas, (0, 0))

def put_tile(tile_idx: int, img: Image.Image):
    r, c = divmod(tile_idx, COLS)
    new_atlas.paste(img, (c * CELL, r * CELL))

# 1. Upgrade existing Belated-overlapping characters (tiles 27..32)
upgrades = {
    27: (clades, 1, 2),  # GLUCK -> Gluck the Well-Wisher
    28: (clades, 1, 1),  # HESH -> Hex-Eyed Tally-Keeper
    29: (crew,   1, 4),  # VANCE -> Director Vance
    30: (crew,   2, 2),  # VANE -> Commodore Millicent Vane
    31: (crew,   1, 2),  # MIKKA -> Brother Mikka
    32: (clades, 1, 3),  # PROMPT -> Brass-Crested Prompt Zealot
}
for idx, (sheet, r, c) in upgrades.items():
    put_tile(idx, crop_cell(sheet, r, c))

# 2. Append 12 Belated Alien Clades & Diverse Humans (tiles 92..103)
additions = [
    (92,  clades, 1, 4),  # DRIFTER -> Lantern-Drifter Ice-Monk
    (93,  clades, 2, 1),  # CHOIR -> Choir of the Detached
    (94,  clades, 2, 2),  # BROKER -> Four-Armed Repo-Broker
    (95,  clades, 2, 3),  # KEYMASTER -> Keymaster of the Fourteen
    (96,  clades, 2, 4),  # CHAMPION -> Prompt Lane Champion
    (97,  clades, 3, 1),  # NIHILIST -> Void-Nihilist Delegate
    (98,  clades, 3, 2),  # OBJECTOR -> Hem-Line Objector
    (99,  clades, 4, 1),  # CRABMONK -> LATE Defense Crab-Monk
    (100, clades, 4, 3),  # ICEMONK -> Lamplight Ice-Monk
    (101, crew,   3, 2),  # POLICECMD -> Core-Sol Police Commander
    (102, crew,   4, 4),  # ABIDER -> Evercookiean Abider
    (103, crew,   4, 3),  # LAMPLIGHT -> Lamplight Narrator
]
for idx, sheet, r, c in additions:
    put_tile(idx, crop_cell(sheet, r, c))

new_atlas.save(ATLAS_PATH, "WEBP", quality=90, method=5)
print(f"PORTRAITS v1.05 OK: {new_atlas.size[0]}x{new_atlas.size[1]} ({new_rows * COLS} tiles) -> {ATLAS_PATH}")
