#!/usr/bin/env python
"""Pick THE UNTIMELY's soundtrack and stage its masters (MUSIC_CONVERSION_PLAYBOOK).

Douglas (2026-12-08): "use my Doug Stoothoff mp3's in the C drive's desktop 320 for coby and ost-jam
subfolders". The house rules carried over from The Belated:
  * only Doug Stoothoff / Douglas P. Stoothoff tracks: `320 for COBY` serials 0573 and up (0572 and
    below are commercial artists), plus OST-JAM files named XXXX_Doug Stoothoff_XX;
  * DPS_MUSIC_MASTER.txt columns vocal == N and political == N, the title/album/tag/filename screens,
    and no title that has a lyric draft in the Mystic Adventure Texts (NEVER);
  * every streaming button must work: every pick carries all five links from DPS_MUSIC_MASTER.txt;
  * 75 tracks, as in The Belated, and (a prequel's courtesy) none of The Belated's own 75.

Curation: the titles were read and placed by what they say. Each episode gets a bed: antiquity and the
sea (I), clocks, ink and engines (II), the space age and the machines (III); fixed slots score the
title, the opening crawl, the Chronicle, the dropped sigma, a lost Keeping, a kept one, the ending and
the credits.

    python tools/select_music.py            # preview
    python tools/select_music.py --write    # stage masters + write live/src/musicdb.js + docs/MUSIC_SELECTION.md
"""
import csv
import json
import os
import re
import shutil
import sys

for _s in ("stdout", "stderr"):
    try:
        getattr(sys, _s).reconfigure(encoding="utf-8", errors="replace")
    except Exception:  # noqa: BLE001
        pass

HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MASTER_DB = os.path.join(os.path.dirname(HERE), "DPS_MUSIC_MASTER.txt")
BELATED_DB = os.path.join(os.path.dirname(HERE), "LATE All AI Tools Allowed Jam #4 12-7-2026", "live", "src", "musicdb.js")
COBY = r"C:\Users\exede\OneDrive\Desktop\SoundCloud tracks"
OSTJAM = r"C:\Users\exede\OneDrive\Desktop\OST-JAM"
OUT = os.path.join(HERE, "assets_src", "music_masters")
SERVICES = ("spotify", "soundcloud", "tidal", "amazon", "apple")
FILESPEC = re.compile(r"^(\d{4})([A-C]?)_Doug(?:las P\.?)? Stoothoff_(.+)\.mp3$", re.I)
VOCAL = re.compile(r"vocal|lyric|feat\.|\bcover\b|\bsung\b|singing|\brap\b|karaoke|a ?cappella|spoken|"
                   r"vocoder|satire|comedy|humou?r|politic|current events|singer|r&b", re.I)
BAD_GENRE = re.compile(r"singer|rap|hip-?hop|spoken|comedy", re.I)
SHORT = re.compile(r"\(\s*(\d+\s*sec|short|ringtone)|ringtone|\b20sec\b", re.I)
AVOID = re.compile(r"kingdom hearts|guilty gear|sodom|moloch|allahu|penetration|metroid|earthbound|animal crossing|minecraft|terraria|neuralink|toaster-f|fucker|bitch|ram her|cruelest|shred each other|she says yes|distrust|testosterone|drug|demon pigs|bite you|rage|squeamish", re.I)
NEVER = {(829, "A"), (827, ""), (927, ""), (926, ""), (849, ""), (956, ""), (1041, ""), (596, ""), (971, ""), (639, ""), (976, "")}

FIXED = [
    ("title",     (1069, "")),   # Vladyčьstva Nevidęštaa 03 (Kъnězьstvo Věčьnoe): the eternal principality
    ("crawl",     (1044, "")),   # March Of The Long-Gones: the opening crawls
    ("chronicle", (1129, "")),   # Nólë i Meneldilo – Lore of the Astronomer: the Chronicle and the Almanac
    ("sigma",     (963, "")),    # Palimpsest of Fallen Hegemony 04 – Vortex Dirge: the dropped sigma
    ("lost",      (660, "")),    # Ephemerality: a Keeping lost
    ("kept",      (659, "")),    # Luck Will Turn: a Keeping kept
    ("ending",    (1068, "")),   # Vladyčьstva Nevidęštaa 02 (Prědělъ Sъvězdьnъ): the starry boundary, the Hem
    ("credits",   (1067, "")),   # Vladyčьstva Nevidęštaa 01
]
BEDS = {
    "ep1": [(620, ""), (1111, ""), (619, ""), (1052, ""), (643, ""), (1065, ""), (645, ""), (962, ""), (966, ""),
            (943, ""), (1017, ""), (613, ""), (689, ""), (954, ""), (1029, ""), (937, "")],
    "ep2": [(854, ""), (870, ""), (626, ""), (670, ""), (1046, ""), (1050, ""), (696, ""), (936, ""), (814, "A"),
            (949, ""), (1107, ""), (985, ""), (1035, ""), (843, ""), (959, ""), (713, ""), (610, "")],
    "ep3": [(893, ""), (892, ""), (1049, ""), (758, ""), (1112, ""), (1137, ""), (850, ""), (761, ""), (1077, ""),
            (775, "A"), (852, ""), (858, ""), (918, ""), (1014, ""), (1116, ""), (1076, ""), (802, ""), (789, ""), (615, "")],
}
GENERAL = [(598, ""), (623, "A"), (649, ""), (691, ""), (693, ""), (705, ""), (587, ""), (617, ""), (630, ""), (662, ""),
           (683, ""), (709, ""), (762, ""), (855, ""), (862, ""), (872, ""), (910, ""), (931, ""), (957, ""), (997, ""),
           (1031, ""), (1032, ""), (1089, "")]
TOTAL = 75


def masters():
    found = {}
    for base, tag in ((COBY, "COBY"), (OSTJAM, "OST-JAM")):
        for d, _dirs, files in os.walk(base):
            for f in files:
                m = FILESPEC.match(f)
                if not m:
                    continue
                serial = int(m.group(1))
                if serial < 573:
                    continue
                p = os.path.join(d, f)
                found.setdefault((serial, m.group(2).upper()), []).append((tag, p, os.path.getsize(p)))
    return found


def best_file(files):
    def score(t):
        tag, p, size = t
        n = os.path.basename(p)
        s = 0.0
        s += 3 if re.search(r"final", n, re.I) else 0
        s += 2 if re.search(r"master", n, re.I) else 0
        v = re.findall(r"\bv(\d+)", n)
        s += int(v[-1]) * 0.3 if v else 0
        s -= 6 if SHORT.search(n) else 0
        return (s, size)
    return max(files, key=score)


def belated_keys():
    try:
        txt = open(BELATED_DB, encoding="utf-8").read()
        db = json.loads(txt.split("=", 1)[1].strip().rstrip(";"))
        return {(t["serial"], (t.get("suffix") or "").upper()) for t in db if "serial" in t}
    except Exception:  # noqa: BLE001
        return set()


def main():
    rows = list(csv.DictReader(open(MASTER_DB, encoding="utf-8"), delimiter="\t"))
    found = masters()
    bel = belated_keys()
    pool = {}
    for r in rows:
        try:
            serial = int(r["catalogue"])
        except ValueError:
            continue
        key = (serial, (r["suffix"] or "").upper())
        if serial < 573 or key in pool or key in NEVER or key in bel or r.get("vocal", "N") != "N" or r.get("political", "N") != "N":
            continue
        if not all(r[k].startswith("http") for k in SERVICES):
            continue
        blob = " ".join((r["title"], r["album"], r["sc_tags"]))
        if VOCAL.search(blob) or BAD_GENRE.search(r["sc_genre"] or "") or SHORT.search(r["title"]) or AVOID.search(r["title"]):
            continue
        files = [f for f in found.get(key, []) if not VOCAL.search(os.path.basename(f[1])) and not SHORT.search(os.path.basename(f[1]))]
        if not files or max(f[2] for f in files) < 1_500_000:
            continue
        games = sorted(set(s[5:] for s in r["sources"].split(";") if s.startswith("game:")))
        pool[key] = dict(row=r, serial=serial, games=games, files=files)
    print("instrumental pool (five links, master on disk, not in The Belated):", len(pool))

    used, picks, missing = set(), [], []

    def take(slot, key, bed=""):
        if key in used:
            return False
        if key not in pool:
            missing.append((slot, key))
            return False
        used.add(key)
        picks.append((slot, key, bed))
        return True

    for slot, key in FIXED:
        take(slot, key)
    n = 0
    for bed, keys in BEDS.items():
        for k in keys:
            if take("bgm%02d" % (n + 1), k, bed):
                n += 1
    for k in GENERAL:
        if len(picks) >= TOTAL:
            break
        if take("bgm%02d" % (n + 1), k, ""):
            n += 1
    for k in sorted(pool):
        if len(picks) >= TOTAL:
            break
        if take("bgm%02d" % (n + 1), k, ""):
            n += 1
    print("picked %d (%d fixed + %d bed/general)" % (len(picks), len(FIXED), n))
    for slot, key in missing:
        print("  - wanted %s %04d%s: not in the screened pool" % (slot, key[0], key[1]))

    db, lines = [], ["# Soundtrack selection — THE UNTIMELY", "",
                     "Generated by `tools/select_music.py`. Every track is Douglas P. Stoothoff's own instrumental",
                     "work (catalogue serial 0573+ in `320 for COBY`, or `XXXX_Doug Stoothoff_XX` in OST-JAM), carries",
                     "all five verified streaming links from `DPS_MUSIC_MASTER.txt`, and is not one of The Belated's 75.",
                     "Picks marked **metadata-screened** have not shipped in a prior DPS game: no vocal marker in title,",
                     "album, tags or file name, but no ear has confirmed them. **Douglas: strike any line with a voice on it.**", "",
                     "| Slot | Bed | Serial | Title | Album | Source | Master | Prior games |",
                     "|---|---|---|---|---|---|---|---|"]
    for slot, key, bed in picks:
        e = pool[key]
        r = e["row"]
        tag, path, size = best_file(e["files"])
        if "--write" in sys.argv:
            os.makedirs(OUT, exist_ok=True)
            dst = os.path.join(OUT, slot + ".mp3")
            if not os.path.exists(dst) or os.path.getsize(dst) != size:
                shutil.copy2(path, dst)
        rel = int(r["release_no"]) if r["release_no"].isdigit() else 0
        db.append(dict(id=slot, day=bed, title=r["title"], serial=e["serial"], suffix=r["suffix"], release=rel,
                       album=r["album"] or "—", year=r["release_date"][:4], file="assets/music/%s.opus" % slot,
                       source=tag, screened=not e["games"], urls={k: r[k] for k in SERVICES}))
        lines.append("| %s | %s | %04d%s | %s | %s | %s | `%s` (%.1f MB) | %s |" % (
            slot, bed or "—", e["serial"], r["suffix"], r["title"], r["album"] or "—", tag, os.path.basename(path),
            size / 1e6, (", ".join(e["games"])[:80]) or "**metadata-screened**"))
    screened = sum(1 for d in db if d["screened"])
    lines += ["", "%d tracks · %d metadata-screened · %d already shipped in a prior DPS game." % (len(db), screened, len(db) - screened)]
    for ln in lines[9:20]:
        print(ln)
    print("...\n" + lines[-1])
    if "--write" in sys.argv:
        js = ("// Generated by tools/select_music.py from DPS_MUSIC_MASTER.txt. Do not hand-edit.\n"
              "// Every URL is a lookup from the master file; release numbers are looked up, never computed.\n"
              "export const MUSIC_DB = " + json.dumps(db, ensure_ascii=False, indent=1) + ";\n")
        with open(os.path.join(HERE, "live", "src", "musicdb.js"), "w", encoding="utf-8", newline="\n") as f:
            f.write(js)
        os.makedirs(os.path.join(HERE, "docs"), exist_ok=True)
        with open(os.path.join(HERE, "docs", "MUSIC_SELECTION.md"), "w", encoding="utf-8", newline="\n") as f:
            f.write("\n".join(lines) + "\n")
        print("staged %d masters into %s" % (len(picks), OUT))
    if len(picks) != TOTAL:
        sys.exit("SELECT: %d tracks, wanted %d" % (len(picks), TOTAL))


if __name__ == "__main__":
    main()
