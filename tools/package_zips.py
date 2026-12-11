#!/usr/bin/env python
"""The three HTML-side zips (house naming, keep-forever, forward slashes).

    the-untimely-v0_50-itch.zip          Kind=HTML: live/ at the zip root, lean (the PDF goodies ride inside, in the Archive)
    the-untimely-v0_50_FULL.zip          Kind=HTML: the same playable + authored source (<= ~1000 files)
    the-untimely-v0_50_ARCHIVE_FULL.zip  the full blossoming: + playbooks, promo, goodies, logs, build config (not Kind=HTML)

The fourth zip (win-unpacked) and the portable EXE come after electron-builder,
from tools/depot.py, last of all. Opus everywhere (Douglas, 2026-11-20): no
zip carries the mp3 masters or the ogg twins. Never Compress-Archive; never
overwrite an existing artifact.

    python tools/package_zips.py
"""
import os
import sys
import zipfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SLUG = "the-untimely"
LIVE = os.path.join(ROOT, "live")
SKIP_DIRS = {"node_modules", "dist-desktop", "__pycache__", ".git", "target", "Intermediate", "Saved", "DerivedDataCache", ".vs", "Binaries"}
SKIP_EXT = {".zip", ".exe", ".7z", ".blockmap", ".mp3", ".ogg", ".o"}
SOURCE = ["README.md", "ROADMAP.md", "AGENTS.md", "HANDOFF.md", "CHECKLIST.md", "VERSION", "polyitch.toml", "package.json",
          "EARLY transmedia jam premise 12-08-2026.txt", "explain youre doing Caprica to belated's BSG.txt", "OTHER-JAM-ELEMENTS.txt", "itch_description.txt",
          "docs", "tools", "desktop", "zig", "wat", "go", "assembly", "d", "odin", "build", "ue5"]
ARCHIVE_EXTRA = ["_playbooks", "package-lock.json", "ue5/BUILD_RECEIPT_L3.txt", "promo", "goodies", "assets_src/midi_cache"] + sorted(
    f for f in os.listdir(ROOT) if f.startswith("SHIP_RECEIPT_") and f.endswith(".md"))   # every earlier receipt rides along


def version():
    raw = open(os.path.join(ROOT, "VERSION"), encoding="utf-8").read().strip()
    major, minor = raw.split(".")[:2]
    return raw, "v%s_%s" % (major, minor)


def walk(base, rel_root, exclude_dirs=()):
    for b, dirs, files in os.walk(base):
        dirs[:] = sorted(d for d in dirs if d not in SKIP_DIRS and d not in exclude_dirs)
        for name in sorted(files):
            if os.path.splitext(name)[1].lower() in SKIP_EXT:
                continue
            full = os.path.join(b, name)
            yield full, os.path.relpath(full, rel_root).replace("\\", "/")


def entries_live():
    return list(walk(LIVE, LIVE))


def entries_source(names):
    out = []
    for n in names:
        p = os.path.join(ROOT, n)
        if os.path.isfile(p):
            out.append((p, n.replace("\\", "/")))
        elif os.path.isdir(p):
            out += [(f, a) for f, a in walk(p, ROOT, exclude_dirs=("smoke",))]
    return out


def write_zip(name, entries, cap=None):
    out = os.path.join(ROOT, name)
    if os.path.exists(out):
        sys.exit("KEEP-FOREVER: %s already exists; bump VERSION instead" % name)
    seen = set()
    raw = 0
    with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED, compresslevel=6) as z:
        for full, arc in entries:
            if arc in seen:
                continue
            seen.add(arc)
            assert "\\" not in arc
            # opus is already compressed: store it, deflate the rest
            z.write(full, arc, compress_type=zipfile.ZIP_STORED if arc.endswith((".opus", ".wasm", ".png")) else zipfile.ZIP_DEFLATED)
            raw += os.path.getsize(full)
    size = os.path.getsize(out)
    print("  %-48s %5d files  %7.1f MB  (%.1f MB unpacked)" % (name, len(seen), size / 1048576, raw / 1048576))
    if cap and (len(seen) > cap[0] or raw > cap[1]):
        sys.exit("BUDGET: %s exceeds itch Kind=HTML ceilings (%d files / %.0f MB)" % (name, cap[0], cap[1] / 1048576))
    if cap and (len(seen) > 800 or raw > 400 * 1048576):
        print("  ! near itch ceilings (warn at 800 files / 400 MB)")
    return out, len(seen), raw


def main():
    v, tag = version()
    print("zips for v%s" % v)
    live = entries_live()
    if not any(a == "index.html" for _, a in live):
        sys.exit("no index.html in live/")
    cap = (1000, 500 * 1048576)
    write_zip("%s-%s-itch.zip" % (SLUG, tag), live, cap)
    full = live + entries_source(SOURCE)
    write_zip("%s-%s_FULL.zip" % (SLUG, tag), full, cap)
    evidence = []
    battery = "battery-v" + v.replace(".", "")
    rechecks = sorted(name for name in os.listdir(os.path.join(ROOT, "_out")) if name.startswith(battery + "-recheck"))
    for folder in ["ubt", battery] + rechecks:
        evidence += [(f, a) for f, a in walk(os.path.join(ROOT, "_out", folder), ROOT)
                     if a.endswith((".log", ".json", ".txt", "/SUMMARY"))]
    write_zip("%s-%s_ARCHIVE_FULL.zip" % (SLUG, tag), full + entries_source(ARCHIVE_EXTRA) + evidence)
    print("3 zip(s) now on disk")


if __name__ == "__main__":
    main()
