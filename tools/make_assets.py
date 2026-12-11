#!/usr/bin/env python
"""THE UNTIMELY's house-format assets (POLYASSET_PLAYBOOK), each with a PNG/procedural twin.

  live/assets/tex/portraits.qoi   33 raster portraits, 64x64 each (QOI; twin portraits.png)
  live/assets/models/wrongclock.stl  the Wrong Clock: a bronze case and its gear train (binary STL)
  live/assets/models/orion.stl       the Loma Yard's pulse ship: pusher plate, shock absorbers, hull
  live/assets/vec/sigils.dxf      the two houses: the Ever-Biscuit (Evercookie) and the Gnomon (Phoebus)
  live/assets/vec/accents.dxf     the fifty Accents on a spiral, one tick per Accent, length = years
  build/icon.png + build/icon.ico the bronze gear with the phantom sigma

    python tools/make_assets.py
"""
import json
import math
import os
import re
import struct
import subprocess
import sys

from PIL import Image, ImageDraw, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "live", "assets")


# ── STL ─────────────────────────────────────────────────────────────────────────────────────────
def normal(t):
    (ax, ay, az), (bx, by, bz), (cx, cy, cz) = t
    ux, uy, uz = bx - ax, by - ay, bz - az
    vx, vy, vz = cx - ax, cy - ay, cz - az
    nx, ny, nz = uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx
    l = math.sqrt(nx * nx + ny * ny + nz * nz) or 1.0
    return nx / l, ny / l, nz / l


def write_stl(path, tris, name):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "wb") as f:
        f.write(name.encode("ascii")[:80].ljust(80, b" "))
        f.write(struct.pack("<I", len(tris)))
        for t in tris:
            f.write(struct.pack("<3f", *normal(t)))
            for p in t:
                f.write(struct.pack("<3f", *p))
            f.write(b"\0\0")
    print("  %-38s %5d facets" % (os.path.relpath(path, ROOT), len(tris)))


def quad(a, b, c, d):
    return [(a, b, c), (a, c, d)]


def box(cx, cy, cz, sx, sy, sz):
    x0, x1, y0, y1, z0, z1 = cx - sx / 2, cx + sx / 2, cy - sy / 2, cy + sy / 2, cz - sz / 2, cz + sz / 2
    p = [(x0, y0, z0), (x1, y0, z0), (x1, y1, z0), (x0, y1, z0), (x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1)]
    t = []
    for a, b, c, d in ((0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (2, 3, 7, 6), (1, 2, 6, 5), (0, 4, 7, 3)):
        t += quad(p[a], p[b], p[c], p[d])
    return t


def gear(cx, cy, z, r, teeth, depth=0.18, thick=0.12):
    """A spur gear lying in the XY plane at height z: a toothed outline extruded by `thick`."""
    pts = []
    for i in range(teeth * 4):
        a = math.tau * i / (teeth * 4)
        rr = r + (depth if (i % 4) in (1, 2) else 0)
        pts.append((cx + rr * math.cos(a), cy + rr * math.sin(a)))
    t = []
    z0, z1 = z, z + thick
    c0, c1 = (cx, cy, z0), (cx, cy, z1)
    n = len(pts)
    for i in range(n):
        (ax, ay), (bx, by) = pts[i], pts[(i + 1) % n]
        t.append((c0, (bx, by, z0), (ax, ay, z0)))
        t.append((c1, (ax, ay, z1), (bx, by, z1)))
        t += quad((ax, ay, z0), (bx, by, z0), (bx, by, z1), (ax, ay, z1))
    return t


def ring(cx, cy, z, r0, r1, n=48, thick=0.06):
    t = []
    for i in range(n):
        a0, a1 = math.tau * i / n, math.tau * (i + 1) / n
        p = lambda r, a, zz: (cx + r * math.cos(a), cy + r * math.sin(a), zz)
        t += quad(p(r0, a0, z), p(r1, a0, z), p(r1, a1, z), p(r0, a1, z))
        t += quad(p(r0, a1, z + thick), p(r1, a1, z + thick), p(r1, a0, z + thick), p(r0, a0, z + thick))
    return t


def wrong_clock():
    t = []
    t += box(0, 0, -0.35, 6.2, 4.4, 0.25)              # the back plate of the case
    t += box(-3.05, 0, 0.3, 0.12, 4.4, 1.3) + box(3.05, 0, 0.3, 0.12, 4.4, 1.3)
    t += box(0, -2.15, 0.3, 6.2, 0.12, 1.3)
    # the great four-spoked drive wheel (b1 on the real mechanism has 223 teeth; ours has 64 for the glass)
    t += gear(-0.9, 0.1, 0.0, 1.55, 64)
    for k in range(4):
        a = math.tau * k / 4 + 0.4
        t += box(-0.9 + 0.78 * math.cos(a), 0.1 + 0.78 * math.sin(a), 0.06, 0.22 + abs(math.cos(a)) * 1.1, 0.22 + abs(math.sin(a)) * 1.1, 0.12)
    t += gear(1.35, 0.95, 0.18, 0.62, 24)               # the Metonic train
    t += gear(1.55, -0.8, 0.18, 0.48, 19)               # the Saros train
    t += gear(0.45, -1.35, 0.32, 0.34, 15)
    t += gear(2.35, 0.1, 0.32, 0.28, 12)                # the pin-and-slot pair
    t += gear(2.25, 1.65, 0.46, 0.22, 10)
    t += ring(-0.9, 0.1, 0.55, 1.75, 1.95, 64)          # the front dial ring
    t += ring(1.35, 0.95, 0.75, 0.68, 0.78, 40)         # THE VISITOR'S DIAL (the extra one)
    t += box(1.35 + 0.35, 0.95, 0.8, 0.7, 0.06, 0.05)   # its pointer
    return t


def handaxe():
    # THE FIRST PAUSE: an Acheulean biface — stacked discs swelling then tapering to the point.
    t = []
    prof = [(0.0, 0.55), (0.5, 0.95), (1.1, 1.25), (1.8, 1.35), (2.5, 1.1), (3.1, 0.7), (3.7, 0.3)]
    for z, r in prof:
        t += gear(0, 0, -1.8 + z, r, 18, depth=0.08, thick=0.42)
    t += box(0, 0, 2.15, 0.1, 0.3, 0.5)                       # the point
    return t


def courtesy_lamp():
    # The Odometrists' courtesy lamp: a dish, a stem, a caged flame that is never hurried.
    t = []
    t += gear(0, 0, -1.6, 1.5, 28, depth=0.04, thick=0.18)    # the dish
    t += box(0, 0, -0.7, 0.22, 0.22, 1.6)                     # the stem
    t += ring(0, 0, 0.35, 0.85, 1.0, 28)                      # the cage rim
    for k in range(6):
        a = math.tau * k / 6
        t += box(0.92 * math.cos(a), 0.92 * math.sin(a), 0.9, 0.09, 0.09, 1.1)
    t += gear(0, 0, 1.0, 0.38, 12, depth=0.12, thick=0.5)     # the flame, kept
    t += ring(0, 0, 1.55, 0.8, 0.95, 28)                      # the crown
    return t


def stepped_drum():
    # Leibniz's attic by way of the Grapefruit: one stepped drum of the Reckoner, teeth rising.
    t = []
    for k in range(6):
        t += gear(-1.5 + k * 0.6, 0, 0, 0.55 + k * 0.16, 10 + k * 2, depth=0.1, thick=0.34)
    t += box(0, 0, -0.55, 4.4, 0.5, 0.18)                     # the bed
    t += box(0, 0, 0.55, 4.4, 0.14, 0.1)                      # the carry rail
    return t


def orion():
    t = []
    t += gear(0, 0, -2.4, 2.2, 40, depth=0.05, thick=0.25)     # the pusher plate (a fat disc)
    for k in range(6):                                          # six shock absorbers
        a = math.tau * k / 6
        t += box(1.2 * math.cos(a), 1.2 * math.sin(a), -1.6, 0.28, 0.28, 1.4)
    t += gear(0, 0, -0.9, 1.6, 24, depth=0.0, thick=0.2)       # the upper absorber deck
    for k in range(4):                                          # hull stack
        t += gear(0, 0, -0.6 + k * 1.1, 1.1 - k * 0.12, 16, depth=0.0, thick=0.9)
    t += gear(0, 0, 3.9, 0.55, 12, depth=0.0, thick=0.6)
    t += box(0, 0, 4.9, 0.12, 0.12, 1.2)                        # the antenna
    return t


# ── QOI ─────────────────────────────────────────────────────────────────────────────────────────
def qoi_encode(w, h, rgba):
    out = bytearray(b"qoif" + struct.pack(">II", w, h) + bytes([4, 0]))
    index = [(0, 0, 0, 0)] * 64
    px_prev = (0, 0, 0, 255)
    run = 0
    n = w * h
    for i in range(n):
        px = tuple(rgba[i * 4:i * 4 + 4])
        if px == px_prev:
            run += 1
            if run == 62 or i == n - 1:
                out.append(0xC0 | (run - 1)); run = 0
            continue
        if run:
            out.append(0xC0 | (run - 1)); run = 0
        h_ = (px[0] * 3 + px[1] * 5 + px[2] * 7 + px[3] * 11) % 64
        if index[h_] == px:
            out.append(h_)
        else:
            index[h_] = px
            if px[3] == px_prev[3]:
                dr, dg, db = (px[0] - px_prev[0]), (px[1] - px_prev[1]), (px[2] - px_prev[2])
                dr = (dr + 128) % 256 - 128; dg = (dg + 128) % 256 - 128; db = (db + 128) % 256 - 128
                dr_dg, db_dg = dr - dg, db - dg
                if -2 <= dr <= 1 and -2 <= dg <= 1 and -2 <= db <= 1:
                    out.append(0x40 | ((dr + 2) << 4) | ((dg + 2) << 2) | (db + 2))
                elif -32 <= dg <= 31 and -8 <= dr_dg <= 7 and -8 <= db_dg <= 7:
                    out.append(0x80 | (dg + 32)); out.append(((dr_dg + 8) << 4) | (db_dg + 8))
                else:
                    out += bytes([0xFE, px[0], px[1], px[2]])
            else:
                out += bytes([0xFF, px[0], px[1], px[2], px[3]])
        px_prev = px
    out += bytes([0, 0, 0, 0, 0, 0, 0, 1])
    return bytes(out)


SKIN = [(241, 205, 170), (224, 180, 140), (198, 150, 110), (160, 112, 76), (120, 82, 56), (232, 196, 160)]
HAIR = [(40, 30, 24), (90, 60, 36), (150, 110, 60), (200, 200, 205), (30, 30, 34), (170, 70, 40), (230, 230, 230)]
# face index -> (skin, hair, hairstyle, headwear, garment colour, background, extras)
FACES = {
    0: ("scroll",), 1: (0, 1, "long", "kerchief", (200, 120, 60), (60, 40, 30), ""),
    2: (1, 3, "short", "", (230, 220, 200), (50, 45, 60), "beard"), 3: (2, 0, "short", "helmet", (150, 60, 50), (40, 40, 50), "stubble"),
    4: (0, 2, "bun", "", (180, 60, 70), (60, 30, 40), ""), 5: (1, 1, "short", "", (120, 140, 160), (40, 50, 60), "nervous"),
    6: (2, 0, "short", "", (160, 50, 40), (50, 30, 30), "stubble"), 7: (1, 3, "bald", "laurel", (120, 40, 110), (70, 30, 60), "jowls"),
    8: (0, 4, "slick", "sunrays", (220, 180, 40), (60, 40, 10), "smirk"), 9: (2, 0, "long", "kerchief", (220, 200, 160), (50, 40, 30), ""),
    10: (1, 0, "long", "", (240, 240, 250), (40, 50, 80), "wise"), 11: (0, 2, "tonsure", "", (110, 90, 70), (40, 35, 30), "nervous"),
    12: (1, 0, "bun", "", (40, 120, 110), (20, 50, 50), ""), 13: (2, 4, "topknot", "cap", (40, 60, 120), (20, 30, 50), "beard"),
    14: (2, 0, "long", "veil", (60, 40, 120), (30, 20, 50), ""), 15: (3, 3, "short", "turban", (230, 230, 230), (40, 50, 40), "beard"),
    16: (2, 0, "short", "fez", (180, 40, 40), (50, 20, 20), "moustache"), 17: (3, 3, "short", "turban", (60, 100, 70), (20, 40, 30), "beard"),
    18: (0, 2, "ringlets", "bonnet", (90, 60, 110), (40, 30, 50), ""), 19: (0, 1, "ringlets", "", (60, 40, 80), (30, 20, 40), "wise"),
    20: (0, 3, "sideburns", "", (40, 40, 50), (30, 30, 35), "frown"), 21: (0, 6, "slick", "tophat", (30, 30, 30), (50, 45, 20), "smirk"),
    22: (0, 6, "bun", "goggles", (90, 110, 80), (40, 45, 35), ""), 23: (0, 3, "slick", "", (60, 60, 70), (55, 50, 20), "smirk"),
    24: (0, 5, "bob", "", (180, 50, 60), (40, 30, 40), ""), 25: (0, 4, "short", "cap", (80, 90, 70), (30, 30, 25), "frown"),
    26: (1, 2, "shaggy", "", (150, 120, 90), (30, 35, 50), "goatee"), 27: (0, 2, "curly", "halo", (230, 210, 120), (40, 40, 70), "grin"),
    28: ("alien",), 29: (0, 6, "slick", "", (50, 50, 60), (60, 50, 20), "jowls"), 30: (1, 0, "bun", "cap", (40, 60, 90), (25, 30, 45), ""),
    31: (3, 4, "shaved", "hood", (150, 110, 60), (40, 30, 20), "grin"), 32: ("machine",),
    33: (3, 0, "shaggy", "", (120, 88, 50), (34, 28, 16), "beard"), 34: (2, 1, "long", "", (132, 96, 58), (38, 30, 18), "grin"),
}


def face(idx, S=64):
    spec = FACES.get(idx, FACES[1])
    im = Image.new("RGBA", (S, S), (0, 0, 0, 255))
    d = ImageDraw.Draw(im)
    if spec[0] == "scroll":
        d.rectangle([0, 0, S, S], fill=(46, 34, 22, 255))
        d.rounded_rectangle([12, 10, 52, 54], radius=4, fill=(232, 214, 170, 255), outline=(120, 90, 50, 255), width=2)
        for k in range(6):
            d.line([18, 18 + k * 6, 46 - (k % 3) * 4, 18 + k * 6], fill=(110, 80, 50, 255), width=2)
        d.ellipse([8, 6, 20, 14], fill=(160, 120, 70, 255)); d.ellipse([44, 50, 56, 58], fill=(160, 120, 70, 255))
        return im
    if spec[0] == "alien":
        d.rectangle([0, 0, S, S], fill=(14, 30, 34, 255))
        d.polygon([(32, 6), (54, 18), (54, 46), (32, 58), (10, 46), (10, 18)], fill=(70, 120, 110, 255), outline=(150, 220, 200, 255))
        for ex, ey in ((22, 24), (42, 24), (32, 38), (22, 46), (42, 46), (32, 16)):     # six hex eyes
            d.regular_polygon((ex, ey, 5), 6, fill=(250, 200, 80, 255), outline=(60, 30, 0, 255))
            d.ellipse([ex - 1, ey - 1, ex + 1, ey + 1], fill=(20, 10, 0, 255))
        return im
    if spec[0] == "machine":
        d.rectangle([0, 0, S, S], fill=(8, 10, 20, 255))
        d.ellipse([6, 6, 58, 58], fill=(210, 180, 60, 255), outline=(255, 230, 120, 255), width=2)   # a coin
        d.rounded_rectangle([16, 18, 48, 46], radius=4, fill=(10, 30, 40, 255))
        d.rectangle([22, 26, 28, 30], fill=(120, 255, 220, 255)); d.rectangle([36, 26, 42, 30], fill=(120, 255, 220, 255))
        d.arc([24, 30, 40, 42], 20, 160, fill=(120, 255, 220, 255), width=2)                        # Gluck's smile
        for k in range(0, S, 4):
            d.line([0, k, S, k], fill=(0, 0, 0, 60))
        return im
    skin, hair, style, head, garment, bg, extra = SKIN[spec[0]], HAIR[spec[1]], spec[2], spec[3], spec[4], spec[5], spec[6]
    d.rectangle([0, 0, S, S], fill=bg + (255,))
    for k in range(0, S, 2):                                    # a little dither in the backdrop
        d.line([0, k, S, k], fill=tuple(min(255, c + 8) for c in bg) + (255,))
    d.rectangle([10, 50, 54, 64], fill=garment + (255,))        # shoulders
    d.polygon([(26, 50), (32, 58), (38, 50)], fill=tuple(max(0, c - 40) for c in garment) + (255,))
    d.rectangle([27, 42, 37, 52], fill=skin + (255,))           # neck
    if style in ("long", "ringlets", "veil"):
        d.rounded_rectangle([12, 14, 52, 54], radius=12, fill=hair + (255,))
    d.ellipse([16, 12, 48, 48], fill=skin + (255,))             # head
    shade = tuple(max(0, c - 28) for c in skin)
    d.chord([16, 12, 48, 48], 60, 120, fill=shade + (255,))
    if style in ("short", "slick", "sideburns", "curly", "shaggy", "bob", "bun", "topknot", "long", "ringlets"):
        d.chord([15, 9, 49, 36], 180, 360, fill=hair + (255,))
        if style == "curly":
            for k in range(6):
                d.ellipse([15 + k * 6, 8, 23 + k * 6, 16], fill=hair + (255,))
        if style == "shaggy":
            d.polygon([(15, 22), (20, 30), (24, 22), (28, 28), (33, 21), (38, 28), (42, 22), (49, 26), (49, 18), (15, 18)], fill=hair + (255,))
        if style == "bun":
            d.ellipse([26, 2, 38, 14], fill=hair + (255,))
        if style == "topknot":
            d.rectangle([29, 2, 35, 12], fill=hair + (255,))
        if style == "sideburns":
            d.rectangle([16, 24, 20, 38], fill=hair + (255,)); d.rectangle([44, 24, 48, 38], fill=hair + (255,))
        if style == "bob":
            d.rectangle([14, 20, 20, 40], fill=hair + (255,)); d.rectangle([44, 20, 50, 40], fill=hair + (255,))
    if style == "tonsure":
        d.chord([15, 12, 49, 40], 200, 340, fill=hair + (255,)); d.ellipse([24, 11, 40, 19], fill=skin + (255,))
    # eyes, brows, mouth
    ey = 29
    for ex in (25, 39):
        d.ellipse([ex - 3, ey - 2, ex + 3, ey + 2], fill=(250, 250, 250, 255))
        d.ellipse([ex - 1, ey - 2, ex + 2, ey + 2], fill=(30, 30, 40, 255))
        by = ey - 5 if extra != "frown" else ey - 4
        d.line([ex - 4, by + (1 if extra == "frown" and ex < 32 else 0), ex + 4, by + (1 if extra == "frown" and ex > 32 else 0)], fill=tuple(max(0, c - 20) for c in hair) + (255,), width=2)
    d.line([32, 31, 31, 37], fill=shade + (255,), width=2)
    if extra in ("grin", "smirk"):
        d.arc([25, 34, 39, 44], 10, 170, fill=(120, 40, 40, 255), width=2)
    elif extra == "nervous":
        d.line([26, 41, 30, 40, 34, 42, 38, 40], fill=(120, 40, 40, 255), width=2)
    elif extra == "frown":
        d.arc([26, 40, 38, 48], 200, 340, fill=(120, 40, 40, 255), width=2)
    else:
        d.line([27, 41, 37, 41], fill=(130, 50, 50, 255), width=2)
    if extra == "beard":
        d.chord([18, 30, 46, 54], 20, 160, fill=hair + (255,)); d.line([27, 41, 37, 41], fill=(130, 50, 50, 255), width=2)
    if extra in ("stubble", "goatee"):
        for k in range(0, 18, 3):
            d.point((24 + k, 44 + (k % 2)), fill=tuple(max(0, c - 60) for c in skin) + (255,))
        if extra == "goatee":
            d.rectangle([29, 43, 35, 48], fill=hair + (255,))
    if extra == "moustache":
        d.line([26, 38, 38, 38], fill=hair + (255,), width=3)
    if extra == "jowls":
        d.arc([16, 30, 30, 48], 90, 180, fill=shade + (255,), width=2); d.arc([34, 30, 48, 48], 0, 90, fill=shade + (255,), width=2)
    if extra == "wise":
        d.line([20, 34, 23, 35], fill=shade + (255,)); d.line([41, 35, 44, 34], fill=shade + (255,))
    # headwear
    if head == "laurel":
        for k in range(7):
            a = math.pi * (0.95 + k * 0.17)
            x, y = 32 + 18 * math.cos(a), 26 + 16 * math.sin(a)
            d.ellipse([x - 3, y - 2, x + 3, y + 2], fill=(90, 150, 60, 255))
    elif head == "sunrays":
        for k in range(9):
            a = math.pi * (1.05 + k * 0.11)
            d.line([32 + 16 * math.cos(a), 28 + 16 * math.sin(a), 32 + 24 * math.cos(a), 28 + 24 * math.sin(a)], fill=(255, 210, 60, 255), width=2)
    elif head == "helmet":
        d.chord([14, 6, 50, 40], 180, 360, fill=(190, 160, 90, 255)); d.rectangle([30, 0, 34, 10], fill=(170, 40, 40, 255))
    elif head == "kerchief":
        d.chord([14, 8, 50, 36], 180, 360, fill=(220, 200, 150, 255))
    elif head == "turban":
        d.ellipse([12, 4, 52, 26], fill=(240, 236, 220, 255)); d.arc([12, 8, 52, 24], 0, 180, fill=(190, 180, 160, 255), width=2)
    elif head == "fez":
        d.polygon([(22, 18), (42, 18), (40, 4), (24, 4)], fill=(190, 30, 30, 255)); d.line([32, 4, 40, 12], fill=(20, 20, 20, 255), width=2)
    elif head == "veil":
        d.chord([12, 6, 52, 40], 180, 360, fill=(70, 50, 120, 255))
    elif head == "cap":
        d.chord([15, 8, 49, 30], 180, 360, fill=(60, 60, 80, 255)); d.rectangle([14, 18, 50, 21], fill=(40, 40, 55, 255))
    elif head == "bonnet":
        d.chord([10, 4, 54, 40], 180, 360, fill=(220, 200, 230, 255))
    elif head == "tophat":
        d.rectangle([20, 0, 44, 16], fill=(20, 20, 24, 255)); d.rectangle([14, 15, 50, 19], fill=(20, 20, 24, 255)); d.rectangle([20, 11, 44, 14], fill=(140, 20, 30, 255))
    elif head == "goggles":
        d.rectangle([16, 18, 48, 22], fill=(60, 50, 40, 255)); d.ellipse([19, 15, 29, 25], fill=(120, 200, 230, 255)); d.ellipse([35, 15, 45, 25], fill=(120, 200, 230, 255))
    elif head == "halo":
        d.ellipse([12, 0, 52, 10], outline=(255, 230, 120, 255), width=3)
    elif head == "hood":
        d.chord([10, 4, 54, 50], 180, 360, fill=(150, 110, 60, 255)); d.rectangle([10, 26, 16, 50], fill=(150, 110, 60, 255)); d.rectangle([48, 26, 54, 50], fill=(150, 110, 60, 255))
    # the raster look: scanlines and a soft vignette
    for k in range(0, S, 3):
        d.line([0, k, S, k], fill=(0, 0, 0, 34))
    return im


def portraits():
    cols, rows, S = 8, 5, 64
    atlas = Image.new("RGBA", (cols * S, rows * S), (0, 0, 0, 255))
    for i in range(35):
        atlas.paste(face(i, S), ((i % cols) * S, (i // cols) * S))
    os.makedirs(os.path.join(OUT, "tex"), exist_ok=True)
    atlas.save(os.path.join(OUT, "tex", "portraits.png"))
    raw = atlas.tobytes()
    q = qoi_encode(atlas.width, atlas.height, raw)
    with open(os.path.join(OUT, "tex", "portraits.qoi"), "wb") as f:
        f.write(q)
    print("  %-38s %dx%d, %d bytes (35 faces)" % ("live/assets/tex/portraits.qoi", atlas.width, atlas.height, len(q)))


# ── DXF ─────────────────────────────────────────────────────────────────────────────────────────
def dxf_doc(ents):
    return "0\nSECTION\n2\nHEADER\n9\n$INSUNITS\n70\n0\n0\nENDSEC\n0\nSECTION\n2\nENTITIES\n" + "".join(ents) + "0\nENDSEC\n0\nEOF\n"


def dxf_line(ents, x1, y1, x2, y2, layer):
    ents.append("0\nLINE\n8\n%s\n10\n%.3f\n20\n%.3f\n30\n0\n11\n%.3f\n21\n%.3f\n31\n0\n" % (layer, x1, y1, x2, y2))


def dxf_circle(ents, x, y, r, layer):
    ents.append("0\nCIRCLE\n8\n%s\n10\n%.3f\n20\n%.3f\n30\n0\n40\n%.3f\n" % (layer, x, y, r))


def sigils():
    e = []
    # THE EVER-BISCUIT (left): a round ship's biscuit, seven docking holes, and the sigma it never forgot
    cx = -30
    dxf_circle(e, cx, 0, 20, "EVERCOOKIE"); dxf_circle(e, cx, 0, 17, "EVERCOOKIE")
    for k in range(7):
        a = math.tau * k / 7
        dxf_circle(e, cx + 10 * math.cos(a), 10 * math.sin(a), 1.4, "EVERCOOKIE")
    pts = [(cx + 5, 7), (cx - 5, 7), (cx + 1, 0), (cx - 5, -7), (cx + 5, -7)]   # Σ
    for (x1, y1), (x2, y2) in zip(pts, pts[1:]):
        dxf_line(e, x1, y1, x2, y2, "EVERCOOKIE")
    # THE GNOMON (right): House Phoebus' sun with one clock hand. Omnia suo tempore.
    cx = 30
    dxf_circle(e, cx, 0, 9, "PHOEBUS")
    for k in range(16):
        a = math.tau * k / 16
        r1 = 12 if k % 2 else 15
        dxf_line(e, cx + 10 * math.cos(a), 10 * math.sin(a), cx + r1 * 1.3 * math.cos(a), r1 * 1.3 * math.sin(a), "PHOEBUS")
    dxf_line(e, cx, 0, cx + 6, 6, "PHOEBUS")
    dxf_line(e, cx - 12, -24, cx + 12, -24, "PHOEBUS")
    return dxf_doc(e)


def accents_spiral():
    src = open(os.path.join(ROOT, "live", "src", "accents.js"), encoding="utf-8").read()
    years = [int(m) for m in re.findall(r"\byears: (\d+),", src)]
    eps = [int(m) for m in re.findall(r"\bep: (\d), keep:", src)]
    e = []
    n = len(years)
    prev = None
    for i in range(n * 4 + 1):                       # the spiral itself (Archimedes' spiral, naturally)
        t = i / (n * 4)
        a = t * math.tau * 2.5
        r = 8 + 32 * t
        p = (r * math.cos(a), r * math.sin(a))
        if prev:
            dxf_line(e, prev[0], prev[1], p[0], p[1], "SPIRAL")
        prev = p
    for i, (y, ep) in enumerate(zip(years, eps)):     # one tick per Accent, as long as its years
        t = (i + 0.5) / n
        a = t * math.tau * 2.5
        r = 8 + 32 * t
        x0, y0 = r * math.cos(a), r * math.sin(a)
        x1, y1 = (r + 1.2 * y) * math.cos(a), (r + 1.2 * y) * math.sin(a)
        dxf_line(e, x0, y0, x1, y1, "EP%d" % ep)
        dxf_circle(e, x1, y1, 0.6, "EP%d" % ep)
    dxf_circle(e, 0, 0, 4, "SUN")
    return dxf_doc(e), n


def icon():
    S = 1024
    im = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle([40, 40, S - 40, S - 40], radius=180, fill=(20, 14, 10, 255))
    c = S / 2
    teeth = 32
    pts = []
    for i in range(teeth * 4):
        a = math.tau * i / (teeth * 4)
        r = 380 + (42 if i % 4 in (1, 2) else 0)
        pts.append((c + r * math.cos(a), c + r * math.sin(a)))
    d.polygon(pts, fill=(176, 120, 52, 255))
    d.ellipse([c - 330, c - 330, c + 330, c + 330], fill=(120, 76, 30, 255))
    d.ellipse([c - 300, c - 300, c + 300, c + 300], outline=(220, 170, 90, 255), width=10)
    for k in range(4):
        a = math.tau * k / 4 + 0.6
        d.line([c, c, c + 300 * math.cos(a), c + 300 * math.sin(a)], fill=(176, 120, 52, 255), width=46)
    glow = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    g = ImageDraw.Draw(glow)
    sig = [(c + 150, c - 190), (c - 150, c - 190), (c + 30, c), (c - 150, c + 190), (c + 150, c + 190)]
    g.line(sig, fill=(140, 230, 255, 255), width=70, joint="curve")
    glow = glow.filter(ImageFilter.GaussianBlur(26))
    im.alpha_composite(glow)
    d = ImageDraw.Draw(im)
    d.line(sig, fill=(235, 250, 255, 255), width=44, joint="curve")
    os.makedirs(os.path.join(ROOT, "build"), exist_ok=True)
    big = im.resize((256, 256), Image.LANCZOS)
    big.save(os.path.join(ROOT, "build", "icon.png"))
    big.save(os.path.join(ROOT, "build", "icon.ico"), sizes=[(16, 16), (24, 24), (32, 32), (48, 48), (64, 64), (128, 128), (256, 256)])
    im.resize((64, 64), Image.LANCZOS).save(os.path.join(ROOT, "live", "favicon.png"))
    print("  build/icon.png + build/icon.ico + live/favicon.png")


def main():
    print("house formats:")
    write_stl(os.path.join(OUT, "models", "wrongclock.stl"), wrong_clock(), "THE WRONG CLOCK (THE UNTIMELY)")
    write_stl(os.path.join(OUT, "models", "orion.stl"), orion(), "THE LOMA YARD PULSE SHIP (THE UNTIMELY)")
    write_stl(os.path.join(OUT, "models", "handaxe.stl"), handaxe(), "THE FIRST PAUSE, AN ACHEULEAN BIFACE (THE UNTIMELY)")
    write_stl(os.path.join(OUT, "models", "lamp.stl"), courtesy_lamp(), "THE COURTESY LAMP (THE UNTIMELY)")
    write_stl(os.path.join(OUT, "models", "drum.stl"), stepped_drum(), "ONE STEPPED DRUM OF THE RECKONER (THE UNTIMELY)")
    portraits()
    os.makedirs(os.path.join(OUT, "vec"), exist_ok=True)
    with open(os.path.join(OUT, "vec", "sigils.dxf"), "w", encoding="ascii", newline="\n") as f:
        f.write(sigils())
    doc, n = accents_spiral()
    with open(os.path.join(OUT, "vec", "accents.dxf"), "w", encoding="ascii", newline="\n") as f:
        f.write(doc)
    print("  live/assets/vec/sigils.dxf + accents.dxf (%d Accents on the spiral)" % n)
    icon()


if __name__ == "__main__":
    main()
