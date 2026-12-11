"""v1.15 PRIMARY BLING: Build 3 photorealistic ethereal reversed-color, wispy, iridescent
animated Claudia backdrop strips (2560x512 RGBA WebP, 4 large 640x512 poses each)
inspired by Rome: Total War / Shogun: Total War front screens and Faithful or Fickle's
faded atmospheric backings.
  - live/assets/img/ethereal-president.webp  (Core-President midnight-blue uniform: striding & action)
  - live/assets/img/ethereal-ancient.webp    (Ancient-era robes: Rhodes / Alexandria)
  - live/assets/img/ethereal-medieval.webp   (Medieval & Early-Modern: scriptorium / observatory / action)
"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parents[3]
SCENES = ROOT / "live" / "assets" / "img" / "scenes"
STILLS = ROOT / "assets_src" / "claudia" / "stills"
OUT = ROOT / "live" / "assets" / "img"

FW, FH = 640, 512

def crop_3x2(path: Path, r0: int, c0: int) -> Image.Image:
    im = Image.open(path).convert("RGB")
    w, h = im.size
    cw, ch = w / 3.0, h / 2.0
    # Slight 3% inset to exclude black 3x2 grid dividers
    mx, my = cw * 0.03, ch * 0.03
    box = (int(c0 * cw + mx), int(r0 * ch + my), int((c0 + 1) * cw - mx), int((r0 + 1) * ch - my))
    return im.crop(box).resize((FW, FH), Image.Resampling.LANCZOS)

def crop_full(path: Path) -> Image.Image:
    im = Image.open(path).convert("RGB")
    w, h = im.size
    # Center-crop to FW:FH aspect ratio
    target_ar = FW / FH
    cur_ar = w / h
    if cur_ar > target_ar:
        nw = int(h * target_ar)
        x0 = (w - nw) // 2
        im = im.crop((x0, 0, x0 + nw, h))
    else:
        nh = int(w / target_ar)
        y0 = max(0, int((h - nh) * 0.2))
        im = im.crop((0, y0, w, min(h, y0 + nh)))
    return im.resize((FW, FH), Image.Resampling.LANCZOS)

def crop_grid(path: Path, rows: int, cols: int, r0: int, c0: int) -> Image.Image:
    im = Image.open(path).convert("RGB")
    w, h = im.size
    cw, ch = w / cols, h / rows
    mx, my = cw * 0.06, ch * 0.08
    box = (int(c0 * cw + mx), int(r0 * ch + my), int((c0 + 1) * cw - mx), int((r0 + 1) * ch - my))
    return im.crop(box).resize((FW, FH), Image.Resampling.LANCZOS)

def ethereal_shader(img: Image.Image, palette: str, seed: int) -> Image.Image:
    """Photorealistic reversed-color ethereal silhouette with iridescent prismatic shimmer
    and billowing wispy smoke-feathered alpha edges."""
    arr = np.asarray(img, dtype=np.float32) / 255.0
    lum = 0.299 * arr[:, :, 0] + 0.587 * arr[:, :, 1] + 0.114 * arr[:, :, 2]

    # Fine photographic edge/filigree extraction
    blur = np.asarray(img.filter(ImageFilter.GaussianBlur(radius=2.0)).convert("L"), dtype=np.float32) / 255.0
    edges = np.clip(np.abs(lum - blur) * 5.2, 0.0, 1.0)

    # Reversed-color ethereal intensity (dark uniform/hair/robes glow like luminous negative silver)
    inv = np.clip(1.0 - lum, 0.0, 1.0)
    inv_curve = np.clip((inv - 0.18) * 1.35, 0.0, 1.0) ** 1.15
    intensity = np.clip(inv_curve * 0.78 + edges * 0.55, 0.0, 1.0)

    # Smooth spatial iridescence field (diagonal prismatic wave across the figure)
    yy, xx = np.mgrid[0:FH, 0:FW].astype(np.float32)
    nx = xx / FW
    ny = yy / FH
    wave = 0.5 + 0.5 * np.sin((nx * 2.6 + ny * 1.9 + seed * 0.7) * np.pi)
    wave2 = 0.5 + 0.5 * np.cos((nx * 1.8 - ny * 2.4 + seed * 0.4) * np.pi)

    if palette == "president":
        # Iridescent silver-cyan -> opal-violet -> faint rose-gold (Core-President majesty)
        r = 0.58 + 0.34 * wave + 0.12 * edges
        g = 0.72 + 0.20 * wave2 + 0.10 * edges
        b = 0.94 + 0.06 * (1.0 - wave)
    elif palette == "ancient":
        # Iridescent antique pearl-gold -> moon-aqua -> warm rose-amber (Antiquity)
        r = 0.88 + 0.10 * wave
        g = 0.78 + 0.18 * wave2
        b = 0.62 + 0.32 * (1.0 - wave)
    elif palette == "sara":
        # Contrasting forceful crimson-burgundy -> ember-magenta -> cold violet (House-Original Sara)
        r = 0.96 + 0.04 * wave
        g = 0.30 + 0.24 * wave2 + 0.10 * edges
        b = 0.52 + 0.38 * (1.0 - wave)
    elif palette == "jonathan":
        # Warm amber-sepia relaxed Dude-stroll wisps (Jonathan Evercookie)
        r = 0.95 + 0.05 * wave
        g = 0.72 + 0.18 * wave2
        b = 0.34 + 0.22 * (1.0 - wave)
    else:
        # Iridescent opal-indigo -> emerald-silver -> soft terracotta-rose (Medieval / Early Modern)
        r = 0.72 + 0.22 * wave
        g = 0.80 + 0.16 * wave2
        b = 0.86 + 0.12 * (1.0 - wave2)

    rgb = np.stack([
        np.clip(r * intensity * 1.18, 0.0, 1.0),
        np.clip(g * intensity * 1.18, 0.0, 1.0),
        np.clip(b * intensity * 1.18, 0.0, 1.0),
    ], axis=-1)

    # Organic wispy smoke-feathered alpha mask (zero hard edges!)
    dx = (nx - 0.5) * 2.0
    dy = (ny - 0.48) * 2.0
    radial = np.clip(1.0 - (dx * dx * 0.95 + dy * dy * 0.85), 0.0, 1.0) ** 1.45
    wisp = 0.65 + 0.35 * (
        0.5 + 0.25 * np.sin(nx * 7.5 + ny * 3.2 + seed)
            + 0.25 * np.cos(nx * 4.3 - ny * 6.8 + seed * 1.7)
    )
    alpha = np.clip(radial * wisp * (0.28 + 0.72 * intensity), 0.0, 1.0)
    # Soft feather at extreme borders
    border = np.minimum(np.minimum(nx, 1.0 - nx), np.minimum(ny, 1.0 - ny))
    alpha *= np.clip(border * 9.0, 0.0, 1.0)

    rgba = np.concatenate([rgb, alpha[:, :, None]], axis=-1)
    return Image.fromarray((rgba * 255.0).round().astype(np.uint8), "RGBA")

def build_strip(frames, palette: str, out_name: str):
    strip = Image.new("RGBA", (FW * len(frames), FH), (0, 0, 0, 0))
    for i, fr in enumerate(frames):
        ef = ethereal_shader(fr, palette, seed=i + 1)
        strip.paste(ef, (i * FW, 0))
    dst = OUT / out_name
    strip.save(dst, "WEBP", quality=86, method=5)
    print(f"ETHEREAL OK {out_name} {strip.size} ({dst.stat().st_size // 1024} KB)")

# 1. President of the Core (6 majestic midnight-blue military uniform striding & action poses)
build_strip([
    crop_3x2(SCENES / "claudia-investiture.jpg",     0, 1),
    crop_3x2(SCENES / "core-assault.jpg",            0, 2),
    crop_3x2(SCENES / "jonathan-rescue-rim.jpg",     0, 2),
    crop_3x2(SCENES / "jonathan-rescue-collapse.jpg",1, 0),
    crop_3x2(SCENES / "claudia-counsel.jpg",         0, 1),
    crop_3x2(SCENES / "claudia-signed.jpg",          1, 1),
], "president", "ethereal-president.webp")

# 2. Ancient-Era Robes (6 pure Rhodes / Alexandria antiquity Claudia poses)
build_strip([
    crop_3x2(SCENES / "claudia-ancient.jpg", 0, 0),
    crop_3x2(SCENES / "claudia-ancient.jpg", 0, 1),
    crop_3x2(SCENES / "claudia-ancient.jpg", 0, 2),
    crop_3x2(SCENES / "claudia-ancient.jpg", 1, 0),
    crop_3x2(SCENES / "claudia-ancient.jpg", 1, 1),
    crop_3x2(SCENES / "claudia-ancient.jpg", 1, 2),
], "ancient", "ethereal-ancient.webp")

# 3. Medieval & Early-Modern Era (6 zero-text scriptorium / observatory / Nottingham Claudia poses)
build_strip([
    crop_3x2(SCENES / "claudia-ledger.jpg",           0, 0),
    crop_3x2(SCENES / "claudia-ledger.jpg",           0, 1),
    crop_3x2(SCENES / "claudia-ledger.jpg",           0, 2),
    crop_3x2(SCENES / "claudia-ledger.jpg",           1, 0),
    crop_3x2(SCENES / "claudia-gaze-observatory.jpg", 0, 1),
    crop_3x2(SCENES / "claudia-gaze-nottingham.jpg",  1, 1),
], "medieval", "ethereal-medieval.webp")

# 5. Jonathan Evercookie (6 relaxed amber-sepia Dude-strolling poses)
build_strip([
    crop_3x2(SCENES / "jonathan-bazaar-milk.jpg",      0, 1),
    crop_3x2(SCENES / "jonathan-hq-visit.jpg",         0, 1),
    crop_3x2(SCENES / "jonathan-hq-visit.jpg",         1, 0),
    crop_3x2(SCENES / "jonathan-anoints-claudia.jpg",  0, 1),
    crop_3x2(SCENES / "jonathan-aftermath-belated.jpg",1, 0),
    crop_3x2(SCENES / "jonathan-aftermath-belated.jpg",1, 2),
], "jonathan", "ethereal-jonathan.webp")
