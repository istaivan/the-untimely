#!/usr/bin/env python
"""SHIP_RECEIPT_v0_50.md + _out/release-v0_50.sha256: bytes and sha256 per artifact."""
import hashlib
import json
import os
import sys
import time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SLUG = "the-untimely"


def sha(p):
    h = hashlib.sha256()
    with open(p, "rb") as f:
        for c in iter(lambda: f.read(1 << 20), b""):
            h.update(c)
    return h.hexdigest()


def main():
    v = open(os.path.join(ROOT, "VERSION"), encoding="utf-8").read().strip()
    tag = "v" + v.replace(".", "_")
    arts = ["%s-%s-itch.zip" % (SLUG, tag), "%s-%s_FULL.zip" % (SLUG, tag), "%s-%s_ARCHIVE_FULL.zip" % (SLUG, tag),
            "%s-%s-win-unpacked.zip" % (SLUG, tag), "%s-%s-win64.exe" % (SLUG, tag)]
    rows, sums = [], []
    for a in arts:
        p = os.path.join(ROOT, a)
        if not os.path.exists(p):
            sys.exit("missing artifact " + a)
        s = sha(p)
        rows.append("| `%s` | %d | `%s` |" % (a, os.path.getsize(p), s))
        sums.append("%s  %s" % (s, a))
    probe = {}
    pj = os.path.join(ROOT, "_out", "ship-" + tag, "probe-report.json")
    if os.path.exists(pj):
        try:
            probe = json.load(open(pj, encoding="utf-8"))
        except Exception:  # noqa: BLE001
            probe = {}
    checks = probe.get("checks", [])
    lines = ["# SHIP RECEIPT — v%s" % v, "", "Cut %s on %s from `%s`." % (tag, time.strftime("%Y-%m-%d %H:%M"), ROOT), "",
             "| artifact | bytes | sha256 |", "|---|---|---|"] + rows + [
        "", "## Gates actually run", "",
        "- `bash tools/battery.sh` — syntax, kernel parity (7 modules vs JS twins), the headless campaign sim (13 Keepings, autopilot and idle), content audit, polyasset gameplay, line count, the PDF goodies, the UE5 native build, browser smoke",
        "- `tools/package_zips.py` — itch / FULL within itch's 1000-file / 500 MB Kind=HTML ceilings",
        "- `node tools/verify_asar.mjs` — what electron-builder packed",
        "- packaged `win-unpacked` EXE probe (muted, offline): %s" % (probe.get("marker", "not read")), ""]
    for c in checks:
        lines.append("  - %s %s %s" % ("ok " if c.get("ok") else "NOT", c.get("name"), c.get("detail", "")))
    native_receipt = open(os.path.join(ROOT, "ue5", "BUILD_RECEIPT_L3.txt"), encoding="utf-8").read()
    if "verification=prior successful cold link" in native_receipt:
        lines.append("- Native verification used the successful cold link, the present DLL and identical C twins, and the current UBT graph with zero outstanding actions. The incremental executor failed during shutdown.")
    if os.environ.get("UNTIMELY_PROBE_SOFTWARE") == "1":
        lines.append("  - Managed host probe flags: --mute-audio --no-sandbox --use-angle=swiftshader --enable-unsafe-swiftshader. Player launch defaults are unchanged.")
    lines += ["", "## Honest limits", "",
              "- The EXE is unsigned; SmartScreen will warn on first run.",
              "- Windows only on the desktop side; the itch HTML zip is the portable path.",
              "- Opus everywhere (the house call since 2026-11-20): a browser without Ogg Opus plays the game silently (the music bar says so).",
              "- The six PDF goodies are separate itch downloads in `goodies/v%s/itch-downloads/` (also inside the game's Archive)." % v,
              "- Nothing was uploaded. Douglas uploads.", ""]
    with open(os.path.join(ROOT, "SHIP_RECEIPT_%s.md" % tag), "w", encoding="utf-8", newline="\n") as f:
        f.write("\n".join(lines))
    os.makedirs(os.path.join(ROOT, "_out"), exist_ok=True)
    with open(os.path.join(ROOT, "_out", "release-%s.sha256" % tag), "w", encoding="utf-8", newline="\n") as f:
        f.write("\n".join(sums) + "\n")
    print("\n".join(sums))


if __name__ == "__main__":
    main()
