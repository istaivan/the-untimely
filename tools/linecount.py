#!/usr/bin/env python
"""Line-count block — house convention for every DPS game (POLYGLOT_ITCH_PLAYBOOK §12),
in exactly the shape Riders of the Nine Planes carries it. Adapted from Supa Dupa AI Jam 2026-11-20.

ONE TALLY, TWO PLACES, IN TANDEM (Douglas, 2026-11-20): the ROADMAP.md block
between <!-- LINECOUNT:START --> / <!-- LINECOUNT:END --> and the last splash
page (live/src/linecount.js, "which languages have how many") are written by
the SAME run from the SAME tally, stamped with the same VERSION and the same
TALLY_HASH. Every version bump regenerates both; `--check` fails the battery
and the ship preflight when either is stale or when they disagree.

Non-blank lines of authored code. CSS is counted out of index.html.

    python tools/linecount.py            # preview
    python tools/linecount.py --write    # splice ROADMAP.md + write live/src/linecount.js
    python tools/linecount.py --check    # exit 1 if stale or out of tandem
"""
import hashlib
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ROADMAP = os.path.join(ROOT, "ROADMAP.md")
JS_OUT = os.path.join(ROOT, "live", "src", "linecount.js")

# (label, test(rel), what it is) — order is the table's order
LANGS = [
    ("JavaScript", lambda r: r.endswith((".js", ".mjs", ".cjs")), "the Phaser board and backdrop, the tactics rules and the autopilot, the cards and the Chronicle, the fifty Accents, the kernel twins, the music bar, the desktop wrap, the PDF goodies, the harnesses"),
    ("C99", lambda r: r.endswith(".c"), "THE WRONG CLOCK: Greek numerals and the dropped sigma, years secured, the Hem year (wasm + UE5)"),
    ("C++", lambda r: r.startswith("ue5/") and r.endswith((".cpp", ".h")), "the UE5 native module: THE WRONG CLOCK for Blueprints"),
    ("C#", lambda r: r.startswith("ue5/") and r.endswith(".cs"), "UnrealBuildTool rules: the module and its two targets"),
    ("Zig", lambda r: r.endswith(".zig"), "THE SCRIPTORIUM: copies surviving, the evercookie respawn, quorum and drift (wasm)"),
    ("WAT", lambda r: r.endswith(".wat"), "THE CALENDAR: Julian day numbers, AUC, Olympiads, ages, hand-written (wasm)"),
    ("Go", lambda r: r.endswith(".go"), "THE CHRONICLER: the spoken lines, the leaves' hands and their burns (TinyGo wasm)"),
    ("AssemblyScript", lambda r: r.startswith("assembly/") and r.endswith(".ts"), "THE CARTEL LEDGER: House Phoebus' planned obsolescence (wasm)"),
    ("D", lambda r: r.endswith(".d") and r.startswith("d/"), "THE PUSHER PLATE: pulse propulsion in integers, asserted by the compiler (wasm)"),
    ("Odin", lambda r: r.endswith(".odin"), "THE LAMP: the Odometrists' courtesy lamp (wasm)"),
    ("Python", lambda r: r.endswith(".py"), "the soundtrack and MIDI selectors, the Reliquary, the house-format maker, the packager and receipts"),
    ("Bash", lambda r: r.endswith(".sh"), "the battery, the ship and the encoder"),
    ("Batch", lambda r: r.endswith(".cmd"), "the UnrealBuildTool call"),
    ("HTML", lambda r: r.endswith(".html"), "the shell"),
    ("CSS", None, "the stage, the cards, the side panel and the music bar"),
]
DOC_EXT = (".md",)
DATA_EXT = (".json", ".toml", ".csv", ".mod", ".sum")
GENERATED = {"live/src/musicdb.js", "live/src/mididb.js", "live/src/linecount.js", "live/src/relics.js", "live/polyitch/polyitch_glue.js"}
# the UE5 copy of the C kernel is byte-identical to tools/wasm/untimely_kernel.c: counted once
SYNCED = {"ue5/Source/TheUntimely/Private/untimely_kernel.c"}
SKIP_DIRS = {"node_modules", "dist-desktop", "__pycache__", ".git", "_playbooks", "_out", "build", "target", "prior versions", "promo", "assets_src", "goodies", "Intermediate", "Binaries", "Saved", "DerivedDataCache", ".vs"}
SKIP_PREFIX = ("live/vendor/", "live/polyasset/", "live/assets/", "live/polyitch/pkg-")
SKIP_FILES = {"package-lock.json", "polyitch-audio.json", "self-test.json"}
IGNORE_EXT = {".zip", ".exe", ".wasm", ".o", ".gro", ".png", ".jpg", ".ico", ".mp4", ".txt", ".sha256", ".log", "", ".uproject", ".ini", ".mp3", ".ogg", ".opus"}


SKIP_DIRS.add("swarm")  # Shared agent mail and tooling are outside the shipped game.


def walk():
    out = []
    for base, dirs, files in os.walk(ROOT):
        dirs[:] = sorted(d for d in dirs if d not in SKIP_DIRS and not d.startswith("."))
        for name in sorted(files):
            full = os.path.join(base, name)
            rel = os.path.relpath(full, ROOT).replace("\\", "/")
            if rel in SKIP_FILES or rel in SYNCED or rel.startswith(SKIP_PREFIX):
                continue
            out.append((full, rel))
    return out


def lines_of(path):
    try:
        with open(path, encoding="utf-8") as f:
            return [ln for ln in f if ln.strip()]
    except (UnicodeDecodeError, OSError):
        return []


def embedded(path, start_re, end_re):
    """Non-blank lines inside start/end markers (GLSL in render.js, CSS in index.html)."""
    n, inside = 0, False
    for ln in lines_of(path):
        if not inside and re.search(start_re, ln):
            inside = True
            continue
        if inside and re.search(end_re, ln):
            inside = False
            if ln.strip() not in ("`;", "</style>"):
                n += 1
            continue
        if inside:
            n += 1
    return n


def tally():
    files = walk()
    rows = {label: dict(lang=label, lines=0, files=0, job=job) for label, _, job in LANGS}
    gen = dict(lines=0, files=0)
    docs = dict(lines=0, files=0)
    data = dict(lines=0, files=0)
    claimed = set()
    for full, rel in files:
        if rel in GENERATED:
            gen["lines"] += len(lines_of(full)); gen["files"] += 1; claimed.add(rel)
            continue
        for label, test, _ in LANGS:
            if test and test(rel):
                rows[label]["lines"] += len(lines_of(full)); rows[label]["files"] += 1; claimed.add(rel)
                break
        else:
            if rel.endswith(DOC_EXT):
                docs["lines"] += len(lines_of(full)); docs["files"] += 1; claimed.add(rel)
            elif rel.endswith(DATA_EXT):
                data["lines"] += len(lines_of(full)); data["files"] += 1; claimed.add(rel)
    # GLSL out of render.js, CSS out of index.html — moved, not double-counted
    html = os.path.join(ROOT, "live", "index.html")
    css = embedded(html, r"<style>", r"</style>") if os.path.exists(html) else 0
    rows["CSS"]["lines"], rows["CSS"]["files"] = css, 1 if css else 0
    rows["HTML"]["lines"] -= css
    # standalone .css files (v1.15: live/src/conversation.css) join the CSS row
    for full, rel in files:
        if rel.lower().endswith(".css"):
            rows["CSS"]["lines"] += len(lines_of(full)); rows["CSS"]["files"] += 1; claimed.add(rel)
    unclaimed = {}
    for full, rel in files:
        ext = os.path.splitext(rel)[1].lower()
        if rel not in claimed and ext not in IGNORE_EXT and not os.path.basename(rel).startswith("Premise"):
            unclaimed[ext] = unclaimed.get(ext, 0) + 1
    code = [rows[label] for label, _, _ in LANGS if rows[label]["files"]]
    return code, gen, docs, data, unclaimed


def version():
    return open(os.path.join(ROOT, "VERSION"), encoding="utf-8").read().strip()


def tally_hash(code):
    return hashlib.sha256(json.dumps([(r["lang"], r["lines"], r["files"]) for r in code]).encode()).hexdigest()[:12]


def fmt(n):
    return "{:,}".format(n)


def block(code, gen, docs, data, unclaimed):
    v = version()
    cl, cf = sum(r["lines"] for r in code), sum(r["files"] for r in code)
    L = ["<!-- LINECOUNT:START -->", "", "## Line count — v%s" % v, "",
         "*Regenerated every version by `tools/linecount.py`, in this spot — and the last splash page "
         "(LINE COUNT) is regenerated by the same run from the same tally, so the two never disagree.*", "",
         "| Language | Lines | Files | What it is |", "|---|---:|---:|---|"]
    for r in code:
        L.append("| **%s** | %s | %d | %s |" % (r["lang"], fmt(r["lines"]), r["files"], r["job"]))
    L += ["| | | | |", "| **HAND-WRITTEN CODE** | **%s** | **%d** | every language above |" % (fmt(cl), cf), "",
          "| Also in the tree | Lines | Files | |", "|---|---:|---:|---|",
          "| Generated source | %s | %d | the music DB (tools/select_music.py), this tally's JS twin, polyitch's glue |" % (fmt(gen["lines"]), gen["files"]),
          "| Documentation | %s | %d | this roadmap, AGENTS, README, HANDOFF, CHECKLIST, docs/ |" % (fmt(docs["lines"]), docs["files"]),
          "| Data & config | %s | %d | package.json, polyitch.toml, go.mod, the listen policy, the faces' metrics |" % (fmt(data["lines"]), data["files"]), "",
          "**GRAND TOTAL: %s lines** across %d files." % (fmt(cl + gen["lines"] + docs["lines"] + data["lines"]), cf + gen["files"] + docs["files"] + data["files"]), "",
          "Not counted: `live/vendor/` (Phaser 4.2.1, vendored verbatim), `live/polyasset/` (polyasset's own "
          "browser decoders, grafted verbatim), the compiled `live/polyitch/pkg-*` modules, `live/assets/` "
          "(music, MIDIs, house-format files), `_playbooks/` (carried copies of the shared DPS playbooks), and the UE5 "
          "copy of the C kernel (byte-identical to tools/wasm/untimely_kernel.c). CSS is counted out of `index.html`, so it is not double-counted.",
          "", "<!-- TALLY_HASH %s -->" % tally_hash(code)]
    if unclaimed:
        L += ["", "> ⚠ **UNCOUNTED SOURCE IN THE TREE.** These extensions are present but no language row claims them. Add a row to `LANGS` in `tools/linecount.py`:", ">"]
        for ext, n in sorted(unclaimed.items(), key=lambda kv: -kv[1]):
            L.append("> - `%s` — %d file%s" % (ext, n, "" if n == 1 else "s"))
    L.append("<!-- LINECOUNT:END -->")
    return "\n".join(L)


def js(code):
    cl = sum(r["lines"] for r in code)
    _c, gen, docs, data, _u = tally()
    grand = cl + gen["lines"] + docs["lines"] + data["lines"]
    obj = dict(version=version(), rows=[dict(lang=r["lang"], lines=r["lines"], files=r["files"]) for r in code],
               hand=cl, grand=grand, code=cl, total=grand, files=sum(r['files'] for r in code) + gen['files'] + docs['files'] + data['files'], hash=tally_hash(code))
    return ("// Generated by tools/linecount.py from the same tally as the ROADMAP block. Do not hand-edit.\n"
            "// The LINE COUNT splash (the last page of the deck) reads this.\n"
            "export const TALLY_VERSION = '%s';\n" % version() +
            "export const TALLY_HASH = '%s';\n" % tally_hash(code) +
            "export const TALLY = " + json.dumps(obj, ensure_ascii=False) + ";\n")


def splice(src, blk):
    a, b = "<!-- LINECOUNT:START -->", "<!-- LINECOUNT:END -->"
    if a in src and b in src:
        return src.split(a)[0] + blk + src.split(b, 1)[1]
    idx = src.find("\n## ")
    return src + "\n\n" + blk + "\n" if idx < 0 else src[:idx] + "\n\n" + blk + "\n" + src[idx:]


def write_all():
    # The ROADMAP counts itself (Documentation) and linecount.js is generated,
    # so iterate until the block is a fixed point — two passes in practice.
    for _ in range(4):
        code, gen, docs, data, unc = tally()
        blk = block(code, gen, docs, data, unc)
        text = js(code)  # tally BEFORE opening: "w" truncates the very file being counted
        with open(JS_OUT, "w", encoding="utf-8", newline="\n") as f:
            f.write(text)
        if os.path.exists(ROADMAP):
            cur = open(ROADMAP, encoding="utf-8").read()
            new = splice(cur, blk)
            if new == cur:
                break
            with open(ROADMAP, "w", encoding="utf-8", newline="\n") as f:
                f.write(new)
    # the splash file is rewritten LAST, from the settled tally, so its grand total is the ROADMAP's to the line
    # (its own line count never changes, so writing it cannot move the tally)
    code, gen, docs, data, unc = tally()
    text = js(code)  # tally BEFORE opening: "w" truncates the very file being counted
    with open(JS_OUT, "w", encoding="utf-8", newline="\n") as f:
        f.write(text)
    return blk


def check():
    code, gen, docs, data, unc = tally()
    h, v = tally_hash(code), version()
    problems = []
    cur = open(ROADMAP, encoding="utf-8").read() if os.path.exists(ROADMAP) else ""
    if ("## Line count — v%s" % v) not in cur:
        problems.append("ROADMAP block is not v%s" % v)
    m = re.search(r"<!-- TALLY_HASH (\w+) -->", cur)
    if not m or m.group(1) != h:
        problems.append("ROADMAP tally hash %s != live tally %s" % (m.group(1) if m else "none", h))
    src = open(JS_OUT, encoding="utf-8").read() if os.path.exists(JS_OUT) else ""
    if "TALLY_VERSION = '%s'" % v not in src:
        problems.append("splash linecount.js is not v%s" % v)
    if "TALLY_HASH = '%s'" % h not in src:
        problems.append("splash linecount.js tally hash != live tally")
    print("LINECOUNT " + ("IN TANDEM v%s hash %s" % (v, h) if not problems else "STALE: " + "; ".join(problems)))
    return not problems


def main():
    try:
        sys.stdout.reconfigure(encoding='utf-8')
    except Exception:  # noqa: BLE001
        pass
    if "--check" in sys.argv:
        sys.exit(0 if check() else 1)
    if "--write" in sys.argv:
        print(write_all())
        print("\nROADMAP.md block and live/src/linecount.js written from one tally.")
    else:
        print(block(*tally()))


if __name__ == "__main__":
    main()
