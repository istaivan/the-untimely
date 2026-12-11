"""Pass 3: two span retries + two fresh candidates (same blend law)."""
import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
sys.path.insert(0, str(ROOT / "swarm/staging2/polyasset-voiceblend"))
import voiceblend as vb  # noqa: E402
from faster_whisper import WhisperModel  # noqa: E402

PD = ROOT / "swarm/staging2/pd-voice/_src"
SRC_A, SRC_B = PD / "suntzu_f.mp3", PD / "epictetus.mp3"
segs = json.loads((HERE / "carrier_segments.json").read_text(encoding="utf-8"))["segments"]
man = {r["id"]: r for r in json.loads((HERE / "corpus_manifest.json").read_text(encoding="utf-8"))}
wm = WhisperModel("small.en", device="cpu", compute_type="int8", cpu_threads=4,
                  local_files_only=True)

# (id, a, b, start_delta, end_delta, text)
JOBS = [
    ("sara-when-far-away-we", 53, 53, -0.50, -0.55,
     "When far away, we must make him believe we are near."),
    ("sara-earth-comprises-distances-great", 16, 17, -0.05, 0.15,
     "Earth comprises distances, great and small, danger and security, open ground and narrow passes, the chances of life and death."),
    ("sara-according-circumstances-are-favourable", 48, 48, -0.45, -0.05,
     "According as circumstances are favorable, one should modify one's plans."),
    ("sara-and-likewise-single-picul", 107, 107, -0.35, -0.05,
     "And likewise a single picul of his provender is equivalent to twenty from one's own store."),
]
for cid, a, b, ds, de, text in JOBS:
    s0 = max(0.0, segs[a - 1]["start"] + ds)
    s1 = segs[b - 1]["end"] + de
    rec = vb.blend_voices(SRC_A, SRC_B, HERE / "clips" / f"{cid}.opus", alpha=0.38,
                          f0_semitones=-1.8, formant_scale=0.93, tempo_scale=0.95,
                          a_start=s0, a_end=s1, b_start=84.88, b_end=90.24,
                          expected_text=text, whisper_model=wm)
    rec.update({"id": cid, "text": text, "seg": [a, b]})
    man[cid] = rec
    print(f"{cid} pass={rec.get('false_friend_pass')} heard={rec.get('whisper_heard')!r}",
          flush=True)
# on-screen Giles spelling for the mail-clad sentence (recognizer writes "male")
big = man.get("sara-sun-tzu-said-operations")
if big:
    big["text"] = big["text"].replace("male-clad", "mail-clad")
(HERE / "corpus_manifest.json").write_text(json.dumps(list(man.values()), indent=1),
                                           encoding="utf-8")
print("manifest updated:", len(man))
