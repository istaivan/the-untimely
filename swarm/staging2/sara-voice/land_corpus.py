"""Land verified Sara clips into live/ and emit the SARA_DOCTRINE wiring rows.

Only clips whose independent verify.json row is match=True land. Rows deal the
clips across the 40 Keepings (brief first, then win) in segment order, so the
unsigned doctrine is heard through the whole chronicle and the war.
"""
import json
import shutil
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
man = {r["id"]: r for r in json.loads((HERE / "corpus_manifest.json").read_text(encoding="utf-8"))}
verify = json.loads((HERE / "verify.json").read_text(encoding="utf-8"))
passed = [cid for cid, v in verify.items() if v["match"]]
passed.sort(key=lambda c: (man[c].get("carrier", ""), man[c]["seg"][0]))
dst = ROOT / "live/assets/voice/sara"
dst.mkdir(parents=True, exist_ok=True)
for cid in passed:
    shutil.copyfile(HERE / "clips" / f"{cid}.opus", dst / f"{cid}.opus")

import sys
sys.path.insert(0, str(ROOT / "live/src"))
# keeping order without importing the game: parse ids from levels via node-free scan
import re
levels = (ROOT / "live/src/levels.js").read_text(encoding="utf-8")
keep_ids = []
for m in re.finditer(r"\{ id: '(k\d+)'", levels):
    if m.group(1) not in keep_ids:
        keep_ids.append(m.group(1))
keep_ids = keep_ids[:40]
slots = [(k, "brief") for k in keep_ids] + [(k, "win") for k in keep_ids]
rows = []
for (kid, part), cid in zip(slots, passed):
    text = man[cid]["text"].replace("\\", "\\\\").replace("'", "\\'")
    rows.append(f"  ['{kid}', '{part}', '{text}', '{cid}'],")
(HERE / "doctrine_rows.js").write_text("\n".join(rows) + "\n", encoding="utf-8")
secs = sum(verify[c]["seconds"] for c in passed)
print(f"LANDED {len(passed)} clips · {secs:.1f}s new · rows for {len(keep_ids)} keepings")
