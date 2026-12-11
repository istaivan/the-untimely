"""Build the v0.90 visual-cortex assets from the staged OpenAI tiles.

Inputs are Gemini's indexed, text-free tiles plus the Claudia advisor-loop
sheet. Outputs are the small shipped atlases/plates used by dialogue, the
board HUD, PhotoScene strips and the title backdrop. The current 91-speaker
portrait atlas is preserved except Claudia's tile, which is replaced by the
frontal Nottingham advisor frame so static fallbacks match the animated head.
"""
from pathlib import Path
import hashlib
import shutil

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
TILES = ROOT / "swarm/staging2/openai-tiles"
ADVISOR = ROOT / "swarm/staging2/claudia-120/sheetC-advisor-loops-16.jpg"
STRIPS = ROOT / "swarm/staging2/claudia-stills/strips"
LIVE = ROOT / "live"

# Episode triptychs: anonymous era tableaux, not named-character likenesses.
EPISODE_TILES = {
    1: [("near-claudia-01", "r1c1"), ("proper-claudia-02", "r1c1"), ("proper-males-01", "r1c3")],
    2: [("near-claudia-01", "r2c4"), ("proper-claudia-02", "r2c5"), ("proper-males-01", "r2c4")],
    3: [("near-claudia-01", "r3c3"), ("proper-claudia-02", "r2c3"), ("proper-males-01", "r3c3")],
    4: [("near-claudia-01", "r3c5"), ("proper-claudia-02", "r3c6"), ("proper-males-01", "r3c5")],
    5: [("near-claudia-01", "r4c2"), ("proper-claudia-02", "r4c2"), ("proper-males-01", "r4c2")],
    6: [("near-claudia-01", "r4c4"), ("proper-claudia-02", "r4c4"), ("proper-males-01", "r4c4")],
    7: [("near-claudia-01", "r5c1"), ("proper-claudia-02", "r5c1"), ("proper-males-01", "r5c1")],
    8: [("near-claudia-01", "r5c2"), ("proper-claudia-02", "r6c4"), ("proper-males-01", "r5c2")],
    9: [("near-claudia-01", "r6c5"), ("proper-claudia-02", "r5c3"), ("proper-males-01", "r6c5")],
}
BACKDROP_TILES = [EPISODE_TILES[ep][1] for ep in range(1, 10)]


def tile_path(family, grid):
    p = TILES / family / "full" / f"{grid}.webp"
    if not p.exists():
        raise SystemExit(f"missing staged tile: {p}")
    return p


def save_webp(img, path, quality=88):
    path.parent.mkdir(parents=True, exist_ok=True)
    img.save(path, "WEBP", quality=quality, method=6)
    digest = hashlib.sha256(path.read_bytes()).hexdigest()[:12]
    print(f"{path.relative_to(ROOT)} {img.width}x{img.height} {path.stat().st_size} sha256:{digest}")


def build_sara_assets(atlas):
    portrait_path = ROOT / "swarm/staging2/sara/sara-portrait-256.webp"
    strip_path = ROOT / "swarm/staging2/sara/sara-endgame.jpg"
    if not portrait_path.exists() or not strip_path.exists():
        raise SystemExit("missing staged Sara portrait or endgame strip")
    portrait = Image.open(portrait_path).convert("RGB")
    if portrait.size != (256, 256):
        raise SystemExit(f"unexpected Sara portrait size: {portrait.size}")
    # CAST appends SARA after the existing 91 speakers: tile 91, the last cell.
    atlas.paste(portrait, (768, 5632))
    early = Image.new("RGB", (1344, 896))
    picks = ["r1c1", "r1c2", "r1c3", "r1c4", "r1c5", "r1c6"]
    for i, grid in enumerate(picks):
        src = ROOT / f"swarm/staging2/sara/full/{grid}.webp"
        img = Image.open(src).convert("RGB").resize((448, 448), Image.Resampling.LANCZOS)
        early.paste(img, ((i % 3) * 448, (i // 3) * 448))
    early_path = LIVE / "assets/img/scenes/sara-early.jpg"
    early_path.parent.mkdir(parents=True, exist_ok=True)
    early.save(early_path, "JPEG", quality=88)
    digest = hashlib.sha256(early_path.read_bytes()).hexdigest()[:12]
    print(f"{early_path.relative_to(ROOT)} {early.width}x{early.height} {early_path.stat().st_size} sha256:{digest}")
    end_path = LIVE / "assets/img/scenes/sara-endgame.jpg"
    shutil.copyfile(strip_path, end_path)
    img = Image.open(end_path)
    digest = hashlib.sha256(end_path.read_bytes()).hexdigest()[:12]
    print(f"{end_path.relative_to(ROOT)} {img.width}x{img.height} {end_path.stat().st_size} sha256:{digest}")


def build_advisor_heads():
    if not ADVISOR.exists():
        raise SystemExit(f"missing advisor sheet: {ADVISOR}")
    sheet = Image.open(ADVISOR).convert("RGB")
    if sheet.size != (1248, 832):
        raise SystemExit(f"unexpected advisor sheet size: {sheet.size}")
    out = Image.new("RGB", (1024, 1024))
    cells = []
    for row in range(4):
        for col in range(4):
            x = col * 312 + 52
            y = row * 208
            cell = sheet.crop((x, y, x + 208, y + 208)).resize((256, 256), Image.Resampling.LANCZOS)
            cells.append(cell)
            out.paste(cell, (col * 256, row * 256))
    save_webp(out, LIVE / "assets/tex/claudia-heads.webp", quality=90)

    atlas_path = LIVE / "assets/tex/portraits-photo.webp"
    atlas = Image.open(atlas_path).convert("RGB")
    if atlas.size != (1024, 5888):
        raise SystemExit(f"unexpected portrait atlas size: {atlas.size}")
    # PORTRAIT_ORDER tile 58 is Claudia; row 2/col 0 is the Nottingham rest frame.
    atlas.paste(cells[8], (512, 3584))
    build_sara_assets(atlas)
    save_webp(atlas, atlas_path, quality=88)


def build_plates():
    for ep, picks in EPISODE_TILES.items():
        plate = Image.new("RGB", (960, 320))
        for i, (family, grid) in enumerate(picks):
            img = Image.open(tile_path(family, grid)).convert("RGB")
            if img.size != (320, 320):
                raise SystemExit(f"unexpected tile size {family}/{grid}: {img.size}")
            plate.paste(img, (i * 320, 0))
        save_webp(plate, LIVE / f"assets/img/plates/ep{ep}.webp")

    backdrop = Image.new("RGB", (960, 960))
    for i, (family, grid) in enumerate(BACKDROP_TILES):
        img = Image.open(tile_path(family, grid)).convert("RGB")
        backdrop.paste(img, ((i % 3) * 320, (i // 3) * 320))
    save_webp(backdrop, LIVE / "assets/img/backdrop-plates.webp")


def copy_strips():
    dst = LIVE / "assets/img/scenes"
    dst.mkdir(parents=True, exist_ok=True)
    gaze = ROOT / "swarm/staging2/claudia-gaze"
    for src_name, dst_name in (
        ("gaze-nottingham-3x2.jpg", "claudia-gaze-nottingham.jpg"),
        ("gaze-observatory-3x2.jpg", "claudia-gaze-observatory.jpg"),
        ("gaze-core-3x2.jpg", "claudia-gaze-core.jpg"),
    ):
        src = gaze / src_name
        if not src.exists():
            raise SystemExit(f"missing staged gaze strip: {src}")
        target = dst / dst_name
        shutil.copyfile(src, target)
        img = Image.open(target)
        if img.size != (1248, 832):
            raise SystemExit(f"unexpected gaze strip size {target}: {img.size}")
        digest = hashlib.sha256(target.read_bytes()).hexdigest()[:12]
        print(f"{target.relative_to(ROOT)} {img.width}x{img.height} {target.stat().st_size} sha256:{digest}")
    for name in ("claudia-ancient.jpg", "claudia-ledger.jpg", "claudia-hem.jpg"):
        src = STRIPS / name
        if not src.exists():
            raise SystemExit(f"missing staged strip: {src}")
        target = dst / name
        shutil.copyfile(src, target)
        img = Image.open(target)
        digest = hashlib.sha256(target.read_bytes()).hexdigest()[:12]
        print(f"{target.relative_to(ROOT)} {img.width}x{img.height} {target.stat().st_size} sha256:{digest}")


def main():
    build_advisor_heads()
    build_plates()
    copy_strips()
    print("VISUAL TILES OK")


if __name__ == "__main__":
    main()
