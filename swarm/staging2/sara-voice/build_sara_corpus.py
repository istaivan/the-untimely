"""Build Sara's equal-scale blended corpus from CC0 LibriVox donors.

Carrier A: Fogarty, The Art of War tr. Giles (exact spoken sentences).
Timbre B: Wittkower, Epictetus tr. Carter, fixed print span (fixtures' span).
Same blend law as the 3 shipped fixtures. Every clip whisper-verified.
Outputs clips/*.opus + corpus_manifest.json; Muse lands passes into live/.
"""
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
SRC_A, SRC_B = PD / "suntzu_f.mp3", PD / "epictetus.mp3"
OUT = HERE / "clips"
OUT.mkdir(exist_ok=True)
segs = json.loads((HERE / "carrier_segments.json").read_text(encoding="utf-8"))["segments"]

# 1-based segment indices from carrier_segments.json; merges join adjacent segments.
SINGLES = [2, 3, 4, 12, 15, 18, 22, 23, 28, 30, 32, 34, 36, 38, 40, 41, 42, 43, 44,
           50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 67, 68, 71,
           77, 80, 85, 88, 91, 92, 96, 99, 105, 106, 114, 115, 116]
MERGES = [(5, 6), (13, 14), (16, 17), (19, 21), (25, 26), (46, 47), (65, 66),
          (69, 70), (72, 76), (78, 79), (81, 82), (83, 84), (86, 87), (89, 90),
          (93, 94), (97, 98), (100, 101), (102, 104), (108, 109), (110, 111),
          (112, 113), (117, 118)]
# Giles wording where the recognizer plainly misheard a same-sound word.
TEXT_FIX = {
    55: "Feign disorder, and crush him.",
    116: "In war, then, let your great object be victory, not lengthy campaigns.",
}


def span(a, b):
    return segs[a - 1]["start"], segs[b - 1]["end"]


def text(a, b):
    if a == b and a in TEXT_FIX:
        return TEXT_FIX[a]
    return " ".join(segs[i - 1]["text"] for i in range(a, b + 1)).strip()


def slug(t, used):
    w = [x for x in re.findall(r"[a-z0-9]+", t.lower())
         if x not in ("the", "a", "an", "of", "to", "in", "is", "it")][:4]
    s = "sara-" + "-".join(w)
    base, n = s, 2
    while s in used:
        s, n = f"{base}-{n}", n + 1
    used.add(s)
    return s


def main():
    wm = WhisperModel("small.en", device="cpu", compute_type="int8", cpu_threads=4,
                      local_files_only=True)
    jobs = [(i, i) for i in SINGLES] + MERGES
    used, rows = set(), []
    for a, b in jobs:
        t = text(a, b)
        cid = slug(t, used)
        s0, s1 = span(a, b)
        out = OUT / f"{cid}.opus"
        try:
            rec = vb.blend_voices(SRC_A, SRC_B, out, alpha=0.38, f0_semitones=-1.8,
                                  formant_scale=0.93, tempo_scale=0.95,
                                  a_start=max(0.0, s0 - 0.05), a_end=s1 + 0.15,
                                  b_start=84.88, b_end=90.24,
                                  expected_text=t, whisper_model=wm)
            rec.update({"id": cid, "text": t, "seg": [a, b]})
        except Exception as e:  # keep going; failures named in the manifest
            rec = {"id": cid, "text": t, "seg": [a, b], "error": str(e),
                   "false_friend_pass": False}
        rows.append(rec)
        print(f"{cid} pass={rec.get('false_friend_pass')} heard={rec.get('whisper_heard')!r}",
              flush=True)
    (HERE / "corpus_manifest.json").write_text(json.dumps(rows, indent=1), encoding="utf-8")
    ok = [r for r in rows if r.get("false_friend_pass")]
    secs = sum(r.get("seconds", 0) for r in ok)
    print(f"CORPUS {len(ok)}/{len(rows)} pass · {secs:.1f}s new")
    return 0 if len(ok) >= 71 else 1


if __name__ == "__main__":
    raise SystemExit(main())
