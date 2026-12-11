"""Pass 4: chapters 3-4 of the same CC0 Fogarty reading (same blend law)."""
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
sys.path.insert(0, str(ROOT / "swarm/staging2/polyasset-voiceblend"))
import voiceblend as vb  # noqa: E402
from faster_whisper import WhisperModel  # noqa: E402

PD = ROOT / "swarm/staging2/pd-voice/_src"
SRC_A, SRC_B = PD / "suntzu_f_03-04.mp3", PD / "epictetus.mp3"
segs = json.loads((HERE / "carrier34_segments.json").read_text(encoding="utf-8"))["segments"]
man = {r["id"]: r for r in json.loads((HERE / "corpus_manifest.json").read_text(encoding="utf-8"))}
wm = WhisperModel("small.en", device="cpu", compute_type="int8", cpu_threads=4,
                  local_files_only=True)
JOBS = [(8, 8), (9, 9), (11, 11), (19, 19), (20, 20), (21, 21), (24, 24), (32, 32),
        (34, 34), (78, 78), (84, 84), (91, 91), (22, 23), (87, 88)]
used = set(man)
for a, b in JOBS:
    t = " ".join(segs[i - 1]["text"] for i in range(a, b + 1)).strip()
    w = [x for x in re.findall(r"[a-z0-9]+", t.lower())
         if x not in ("the", "a", "an", "of", "to", "in", "is", "it")][:4]
    cid, base, n = "sara-" + "-".join(w), None, 2
    base = cid
    while cid in used:
        cid, n = f"{base}-{n}", n + 1
    used.add(cid)
    s0 = max(0.0, segs[a - 1]["start"] - 0.35)
    s1 = segs[b - 1]["end"] - 0.10
    rec = vb.blend_voices(SRC_A, SRC_B, HERE / "clips" / f"{cid}.opus", alpha=0.38,
                          f0_semitones=-1.8, formant_scale=0.93, tempo_scale=0.95,
                          a_start=s0, a_end=s1, b_start=84.88, b_end=90.24,
                          expected_text=t, whisper_model=wm)
    rec.update({"id": cid, "text": t, "seg": [a, b], "carrier": "suntzu_f_03-04.mp3"})
    man[cid] = rec
    print(f"{cid} pass={rec.get('false_friend_pass')} heard={rec.get('whisper_heard')!r}",
          flush=True)
(HERE / "corpus_manifest.json").write_text(json.dumps(list(man.values()), indent=1),
                                           encoding="utf-8")
print("manifest:", len(man))
