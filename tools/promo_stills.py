#!/usr/bin/env python
"""Compose promo/v<V>/ from _out/promo-raw (PLATFORM_PRESENTATION_PLAYBOOK §Filespecs, one folder per release).

    TheUntimely_Misc01_Title - Steam 1920 x 1080.jpg  +  ... - Itch GameJolt 1280 x 720.jpg   (every misc frame)
    TheUntimely_Title - ItchSize 630 x 500.jpg        the mandatory itch cover: the title screen fit + padded on black
    TheUntimely_Header - GameJolt 2000 x 500.jpg      TheUntimely_Banner - Itch 960 x 300.jpg
    TheUntimely_Embed - Itch 640 x 360.jpg            TheUntimely_Capsule - Steam 616 x 353.jpg
    TheUntimely_Icon - Windows 256 x 256.png          TheUntimely_MobileLandscape - Mobile Browser 932 x 430.jpg ...

Keep-forever: an existing file is never overwritten (a re-shoot gets " take 2").
    python tools/promo_stills.py
"""
import os
import sys
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW = os.path.join(ROOT, "_out", "promo-raw")
V = open(os.path.join(ROOT, "VERSION"), encoding="utf-8").read().strip()
OUT = os.path.join(ROOT, "promo", "v" + V)
SERIF = os.path.join(ROOT, "live", "assets", "fonts", "Cinzel.ttf")
MONO = "C:/Windows/Fonts/consola.ttf"
written = []


def save(img, name, q=93):
    base, ext = os.path.splitext(name)
    head, tail = base.split(" - ", 1)
    path = os.path.join(OUT, name)
    k = 2
    while os.path.exists(path):          # keep-forever: a re-shoot is "take k"
        path = os.path.join(OUT, "%s take %d - %s%s" % (head, k, tail, ext))
        k += 1
    if ext == ".png":
        img.save(path)
    else:
        img.convert("RGB").save(path, quality=q, subsampling=0)
    written.append(os.path.basename(path))


def fit_pad(img, w, h):
    s = min(w / img.width, h / img.height)
    r = img.resize((round(img.width * s), round(img.height * s)), Image.LANCZOS)
    c = Image.new("RGB", (w, h), (0, 0, 0))
    c.paste(r, ((w - r.width) // 2, (h - r.height) // 2))
    return c


def cover_crop(img, w, h, cx=0.5, cy=0.5):
    s = max(w / img.width, h / img.height)
    r = img.resize((round(img.width * s), round(img.height * s)), Image.LANCZOS)
    x = int(max(0, min(r.width - w, r.width * cx - w / 2)))
    y = int(max(0, min(r.height - h, r.height * cy - h / 2)))
    return r.crop((x, y, x + w, y + h))


def titled(img, w, h, big, small, cx=0.5, cy=0.5):
    c = cover_crop(img, w, h, cx, cy).convert("RGBA")
    shade = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(shade)
    for x in range(w):
        a = int(170 * max(0.0, 1 - x / (w * 0.62)))
        d.line([(x, 0), (x, h)], fill=(4, 5, 10, a))
    c.alpha_composite(shade)
    d = ImageDraw.Draw(c)
    fb = ImageFont.truetype(SERIF, max(18, int(h * 0.2)))
    fs = ImageFont.truetype(MONO, max(10, int(h * 0.055)))
    pad = int(h * 0.12)
    d.text((pad, int(h * 0.30)), big, font=fb, fill=(239, 226, 192, 255))
    d.text((pad + 2, int(h * 0.30) + int(h * 0.24)), small, font=fs, fill=(200, 190, 170, 255))
    return c.convert("RGB")


def cover(title):
    """The itch cover: the Wrong Clock (the title screen's right half) behind the name, the sigma, the line."""
    bg = title.crop((1000, 10, 1920, 740)).resize((630, 500), Image.LANCZOS).convert("RGBA")
    shade = Image.new("RGBA", bg.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(shade)
    for y in range(500):
        a = int(120 + 110 * abs(y - 250) / 250)
        d.line([(0, y), (630, y)], fill=(6, 4, 2, min(235, a) if y > 300 or y < 170 else 120))
    bg.alpha_composite(shade)
    d = ImageDraw.Draw(bg)
    big = ImageFont.truetype(SERIF, 78)
    mid = ImageFont.truetype(SERIF, 20)
    sm = ImageFont.truetype(os.path.join(ROOT, "live", "assets", "fonts", "IMFellEnglish-Italic.ttf"), 22)
    def centred(y, text, font, fill):
        w = d.textlength(text, font=font)
        d.text(((630 - w) / 2, y), text, font=font, fill=fill)
    centred(22, "THE", mid, (217, 164, 65, 255))
    centred(44, "UNTIMELY", big, (239, 226, 192, 255))
    centred(140, "TWO HUNDRED YEARS EARLY", mid, (217, 164, 65, 255))
    centred(392, "the prequel to The Belated", sm, (220, 205, 170, 255))
    centred(420, "Σ = 200", ImageFont.truetype("C:/Windows/Fonts/georgia.ttf", 24), (140, 230, 255, 255))
    centred(458, "TRANSMEDIA JAM #1 · HUMANS VS AI", ImageFont.truetype(SERIF, 14), (180, 165, 130, 255))
    return bg.convert("RGB")


def main():
    if not os.path.isdir(RAW):
        sys.exit("no _out/promo-raw — run: node tools/promo.mjs")
    os.makedirs(OUT, exist_ok=True)
    frames = sorted(f for f in os.listdir(RAW) if f.startswith("Misc") and f.endswith(".png"))
    for f in frames:
        img = Image.open(os.path.join(RAW, f)).convert("RGB")
        subj = f[:-4]
        save(img.resize((1920, 1080), Image.LANCZOS) if img.size != (1920, 1080) else img, "TheUntimely_%s - Steam 1920 x 1080.jpg" % subj)
        save(img.resize((1280, 720), Image.LANCZOS), "TheUntimely_%s - Itch GameJolt 1280 x 720.jpg" % subj)
    ct = os.path.join(RAW, "Cover_Title.png")
    title = Image.open(ct if os.path.exists(ct) else os.path.join(RAW, "Misc01_Title.png")).convert("RGB")
    save(cover(title), "TheUntimely_Title - ItchSize 630 x 500.jpg")
    hp = os.path.join(RAW, "Hero_Board.png")
    hero = Image.open(hp if os.path.exists(hp) else os.path.join(RAW, "Misc06_Serapeum.png")).convert("RGB")
    small = "A CONGENITAL CASE OF PREBUTTAL, TWO HUNDRED YEARS EARLY"
    save(titled(hero, 2000, 500, "THE UNTIMELY", small, 0.5, 0.55), "TheUntimely_Header - GameJolt 2000 x 500.jpg")
    save(titled(hero, 960, 300, "THE UNTIMELY", small, 0.5, 0.55), "TheUntimely_Banner - Itch 960 x 300.jpg")
    save(titled(hero, 640, 360, "THE UNTIMELY", "THE PREQUEL TO THE BELATED", 0.55, 0.5), "TheUntimely_Embed - Itch 640 x 360.jpg")
    save(titled(hero, 616, 353, "THE UNTIMELY", "THE PREQUEL TO THE BELATED", 0.55, 0.5), "TheUntimely_Capsule - Steam 616 x 353.jpg")
    save(Image.open(os.path.join(ROOT, "build", "icon.png")), "TheUntimely_Icon - Windows 256 x 256.png")
    for nm, w, h in (("MobileLandscape", 932, 430), ("MobilePortrait", 430, 860)):
        p = os.path.join(RAW, nm + ".png")
        if os.path.exists(p):
            save(Image.open(p).convert("RGB"), "TheUntimely_%s - Mobile Browser %d x %d.jpg" % (nm, w, h))
    print("promo/v%s: %d files" % (V, len(written)))
    for w in written:
        print("  " + w)


if __name__ == "__main__":
    main()
