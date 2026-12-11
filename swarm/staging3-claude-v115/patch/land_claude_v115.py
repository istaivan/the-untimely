"""v1.15 claude patch: Jonathan's voice (Sun Tzu retired, own Jerome lines on his scenes + missions) and the
40 s82-s121 leaves in the filer's own hand. Exact-text edits only: every `old` must occur exactly once in the
live file or NOTHING is written. Run from the game root:  python -B swarm/staging3-claude-v115/patch/land_claude_v115.py [--dry]
Copies jon-tmb-*.opus (and the same-id jon-twa drop-ins) into live/assets/voice/jonathan/."""
import json, re, shutil, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[3]
HERE = Path(__file__).resolve().parent
STORY = ROOT / "live/src/story.js"
BORROWED = ROOT / "live/src/borrowed.js"
VOICE = ROOT / "live/assets/voice/jonathan"
CLIPS = HERE.parent / "voice" / "clips"          # jon-tmb-*.opus, all gate-passed
DROPIN = HERE.parent / "voice" / "dropin"        # jon-twa-*.opus, same-id
PLAN = json.loads((HERE / "plan.json").read_text(encoding="utf-8"))
LEAVES = json.loads((HERE.parent / "leaves" / "leaves_v115.json").read_text(encoding="utf-8"))
DRY = "--dry" in sys.argv

def js(s):  # a JS double-quoted string literal
    return json.dumps(s, ensure_ascii=False)

def edits_story(src):
    E = []
    # 1. scene lines: replace whole dialogue rows (Sun Tzu out, Jerome in)
    for sc in PLAN["scenes"]:
        E.append((sc["old"], sc["new"]))
    # 2. mission rows led by Jonathan: swap the voiced id + text on that row only
    for row in PLAN["rows"]:
        m = re.search(r"^(\s*\['%s',\s*'JONATHAN',.*?)'(%s)', '((?:[^'\\]|\\.)*)'((?:, '(?:[^'\\]|\\.)*')?\],?)$" % (re.escape(row["sid"]), re.escape(row["old_id"])), src, re.M)
        if not m:
            raise SystemExit(f"row {row['sid']} with {row['old_id']} not found")
        old = m.group(0)   # group 4 keeps a v1.10 row's own leaf text, if it has one
        new = m.group(1) + "'" + row["id"] + "', '" + row["text"].replace("'", "\\'") + "'" + m.group(4)
        E.append((old, new))
    # 3. win-line extras (Jonathan quips after a win), appended after the v1.15 builder loop
    pushes = "\n".join(f"KEEP_TEXT.{w['sid']}.win.push(['JONATHAN', {js(w['text'])}, '{w['id']}']);" for w in PLAN["wins"])
    anchor = "// ── CLAUDIA, OUT OF ORDER (v0.86)"
    E.append((anchor, "// v1.15 (claude): Jonathan's own Jerome lines after his wins (Nick Bulka's reading, blended toward his Suno master).\n" + pushes + "\n\n" + anchor))
    # 4. leaves: the 40 s82-s121 leaves in the filer's own hand
    loop = "for (const [id, a, b, l2, l3, win, lose, hand, by, vid, vtext] of SIDE_ROWS_V115) {"
    table = "// v1.15 (claude): each leaf in its filer's own hand, one copyist voice (FreeBuff lore QA: 40/40 were pasted dialogue).\nconst LEAF_TEXT_V115 = {\n" + "".join(f"  {k}: {js(v)},\n" for k, v in LEAVES.items()) + "};\n"
    E.append((loop, table + loop))
    E.append(("LEAVES[id] = { hand, burn: 0.13, by, text: `${l2} ${l3} ${win} Filed in the Deeper Chronicle by ${by} so that neither the Prompt nor Sara can shorten a single margin across two thousand years.` };",
              "LEAVES[id] = { hand, burn: 0.13, by, text: LEAF_TEXT_V115[id] || `${l2} ${l3} ${win}` };"))
    return E

def apply(path, edits):
    s = path.read_text(encoding="utf-8")
    for old, new in edits:
        n = s.count(old)
        if n != 1:
            raise SystemExit(f"ABORT {path.name}: expected 1 match, found {n}: {old[:90]!r}")
        s = s.replace(old, new)
    return s

def main():
    story = STORY.read_text(encoding="utf-8")
    new_story = apply(STORY, edits_story(story))
    new_borrowed = apply(BORROWED, [(PLAN["stemma"]["old"], PLAN["stemma"]["new"])])
    needed = sorted({p for sc in PLAN["scenes"] for p in re.findall(r"jon-tmb-\d+", sc["new"])} |
                    {p for r in PLAN["rows"] for p in r["id"].split("+")} | {p for w in PLAN["wins"] for p in w["id"].split("+")})
    missing = [c for c in needed if not (CLIPS / f"{c}.opus").exists()]
    if missing:
        raise SystemExit(f"ABORT: staged clips missing: {missing}")
    if DRY:
        print(f"DRY OK: {len(edits_story(story))} story edits + stemma; {len(needed)} new clips; {len(list(DROPIN.glob('jon-twa-*.opus')))} drop-ins"); return
    STORY.write_text(new_story, encoding="utf-8"); BORROWED.write_text(new_borrowed, encoding="utf-8")
    for c in needed: shutil.copy2(CLIPS / f"{c}.opus", VOICE / f"{c}.opus")
    for f in DROPIN.glob("jon-twa-*.opus"): shutil.copy2(f, VOICE / f.name)
    print(f"LANDED: story.js + borrowed.js edited; {len(needed)} jon-tmb clips + drop-ins copied to {VOICE}")

if __name__ == "__main__":
    main()
