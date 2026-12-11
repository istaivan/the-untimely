"""v1.05: Install the 5 photoreal 3x2 alien & Belated-faction cinema storyboards (1248x832)
into live/assets/img/scenes/.
- 3 generated 3x2 strips (Unlit/Ice-Monks, Bazaar Factions, Hem Gate Prompt Parley)
- 2 canonical practical-effects 3x2 clade/crew dossiers composed from THE BELATED's
  shell-clades.png & shell-crew.png (Odometrist Council + Deep Oort Prior Signal)
"""
from pathlib import Path
from PIL import Image, ImageEnhance

ROOT = Path(__file__).resolve().parents[3]
BRAIN = Path(r"C:\Users\exede\.gemini\antigravity-cli\brain\b8f9f80f-54b7-485e-8afb-dbaaf5cd2105")
BELATED = Path(r"D:\dps phaser projects\LATE All AI Tools Allowed Jam #4 12-7-2026\assets_src\portraits")
SCENES = ROOT / "live" / "assets" / "img" / "scenes"

W, H = 1248, 832

def install_gen(src_name: str, dst_name: str):
    im = Image.open(BRAIN / src_name).convert("RGB").resize((W, H), Image.Resampling.LANCZOS)
    im.save(SCENES / dst_name, "JPEG", quality=90, optimize=True)
    print(f"SCENE OK {dst_name} ({(SCENES/dst_name).stat().st_size//1024} KB)")

install_gen("unlit_icemonks_storyboard_3x2_1796848156900.jpg", "alien-unlit-secret-keep.jpg")
install_gen("untimely_bazaar_storyboard_3x2_1796848168028.jpg", "alien-bazaar-factions.jpg")
install_gen("hem_gate_parley_storyboard_3x2_1796848165344.jpg", "alien-prompt-parley.jpg")
install_gen("untimely_clade_council_storyboard_1796848181191.jpg", "alien-odometrist-council.jpg")

clades = Image.open(BELATED / "shell-clades.png").convert("RGB")
crew = Image.open(BELATED / "shell-crew.png").convert("RGB")

def crop_cell(sheet: Image.Image, r1: int, c1: int) -> Image.Image:
    cw, ch = sheet.width / 4.0, sheet.height / 4.0
    return sheet.crop((int((c1-1)*cw), int((r1-1)*ch), int(c1*cw), int(r1*ch)))

def make_3x2(cells, dst_name: str):
    canvas = Image.new("RGB", (W, H), (8, 8, 10))
    pad = 4
    cw = (W - pad * 4) // 3
    ch = (H - pad * 3) // 2
    for i, (sheet, r1, c1) in enumerate(cells):
        rr, cc = divmod(i, 3)
        tile = crop_cell(sheet, r1, c1).resize((cw, ch), Image.Resampling.LANCZOS)
        tile = ImageEnhance.Contrast(tile).enhance(1.06)
        canvas.paste(tile, (pad + cc * (cw + pad), pad + rr * (ch + pad)))
    canvas.save(SCENES / dst_name, "JPEG", quality=90, optimize=True)
    print(f"SCENE OK {dst_name} ({(SCENES/dst_name).stat().st_size//1024} KB)")

# 5. Deep Oort & Core-Sol Human/Alien Coalition (Choir, Hesh, Crunch, Vane, O'Malley, Lamplight)
make_3x2([
    (clades, 2, 1), (clades, 1, 1), (crew, 2, 1),
    (crew, 2, 2),   (crew, 2, 4),   (crew, 4, 3),
], "alien-prior-transmission.jpg")
