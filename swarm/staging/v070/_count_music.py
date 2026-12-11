import re
import pathlib
root = pathlib.Path(__file__).resolve().parents[3]
db = (root / "live/src/musicdb.js").read_text(encoding="utf-8")
ids = re.findall(r'"id": "([^"]+)"', db)
titles = re.findall(r'"title": "([^"]*)"', db)
serials = re.findall(r'"serial": (\d+)', db)
sc = re.findall(r'"screened": (true|false)', db)
print("ids", len(ids), "titles", len(titles), "serials", len(serials))
print("screened true", sc.count("true"), "false", sc.count("false"))
# pair
parts = db.split('"id":')[1:]
unscreened = []
for p in parts:
    m = re.search(r'"([^"]+)"', p)
    t = re.search(r'"title": "([^"]*)"', p)
    s = re.search(r'"serial": (\d+)', p)
    flag = re.search(r'"screened": (true|false)', p)
    if not m or not flag:
        continue
    if flag.group(1) == "false":
        unscreened.append(f"{m.group(1)}\t{s.group(1) if s else '?'}\t{t.group(1) if t else '?'}")
print("UNSCREENED", len(unscreened))
for line in unscreened:
    print(line)
md = (root / "docs/MUSIC_SELECTION.md").read_text(encoding="utf-8")
lines = md.splitlines()
pipes = [l for l in lines if l.startswith("|")]
sep = [l for l in pipes if re.match(r"^\|\s*-+", l)]
body = [l for l in pipes if l not in sep and not re.search(r"serial|title|track", l, re.I)]
out = root / "swarm/staging/v070/listening-queue.md"
phrase = md.count("metadata-screened")
lines_out = []
lines_out.append("# Listening queue — v0.70 (cursor)")
lines_out.append("")
lines_out.append("For Douglas. Metadata only. No ear. File sizes are the cheap stand-in for duration; nothing was probed.")
lines_out.append("")
lines_out.append("## The 61 versus 62 count")
lines_out.append("")
lines_out.append(f"`live/src/musicdb.js` has {len(ids)} tracks. `screened: true` is {sc.count('true')}. `screened: false` is {sc.count('false')} (a prior game is named in the selection table).")
lines_out.append(f"`docs/MUSIC_SELECTION.md` has {len(pipes) - len(sep) - 1} data rows under one header. The phrase **metadata-screened** occurs {phrase} times: once in the introductory sentence, and once per screened row.")
lines_out.append("61 + that one legend sentence = 62. There is no 62nd track. HANDOFF's 61 is the flag. The 62 was the phrase, counted with its explanation.")
lines_out.append("")
lines_out.append("## Listen first — the 14 already shipped in a prior game")
lines_out.append("")
lines_out.append("These are the ones a previous game already put in front of an ear. Strike only if this game should not share them.")
lines_out.append("")
# rebuild rows properly
data = []
for l in pipes[2:]:
    cells = [c.strip() for c in l.strip().strip("|").split("|")]
    if len(cells) < 8:
        continue
    data.append(cells)
prior = [c for c in data if "metadata-screened" not in c[-1]]
fresh = [c for c in data if "metadata-screened" in c[-1]]
lines_out.append("| order | slot | bed | serial | title | prior | master size |")
lines_out.append("|---|---|---|---|---|---|---|")
for i, c in enumerate(prior, 1):
    size = re.search(r"\(([0-9.]+ MB)\)", c[6])
    lines_out.append(f"| {i} | {c[0]} | {c[1]} | {c[2]} | {c[3]} | {c[7]} | {size.group(1) if size else ''} |")
lines_out.append("")
lines_out.append("## Then the 61 never shipped in a prior DPS game")
lines_out.append("")
lines_out.append("In table order, which is play order: title, crawl, chronicle, the episode beds. `bed` is the column in the selection. Title, crawl, chronicle, sigma, kept, ending, and credits are their own cards. `ep1` / `ep2` / `ep3` beds play under that episode's boards.")
lines_out.append("")
lines_out.append("| order | slot | bed | serial | title | master size |")
lines_out.append("|---|---|---|---|---|---|")
for i, c in enumerate(fresh, 1):
    size = re.search(r"\(([0-9.]+ MB)\)", c[6])
    lines_out.append(f"| {i} | {c[0]} | {c[1]} | {c[2]} | {c[3]} | {size.group(1) if size else ''} |")
lines_out.append("")
lines_out.append(f"Counts written: prior {len(prior)}, screened {len(fresh)}.")
out.write_text("\n".join(lines_out) + "\n", encoding="utf-8")
print("wrote", out, "prior", len(prior), "fresh", len(fresh), "phrase", phrase)
