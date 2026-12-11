"""Pass 2: re-render boundary failures with adjusted spans (same blend law)."""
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
OUT = HERE / "clips"
segs = json.loads((HERE / "carrier_segments.json").read_text(encoding="utf-8"))["segments"]
man = {r["id"]: r for r in json.loads((HERE / "corpus_manifest.json").read_text(encoding="utf-8"))}

# id -> (start_delta, end_delta) relative to pass-1 span (seg start-0.05, seg end+0.15)
RETRY = {
    "sara-sun-tzu-said-art": (-0.45, -0.10),
    "sara-hence-subject-inquiry-which": (-0.45, -0.10),
    "sara-method-and-discipline": (-0.45, -0.10),
    "sara-heaven-signifies-night-and": (-0.45, -0.55),
    "sara-which-two-sovereigns-imbued": (-0.45, -0.10),
    "sara-by-means-these-seven": (0.0, -0.45),
    "sara-general-that-harkens-my": (0.0, -0.45),
    "sara-let-such-one-be": (0.0, -0.45),
    "sara-general-that-harkens-not": (0.0, -0.45),
    "sara-when-we-are-near": (0.0, -0.45),
    "sara-when-far-away-we": (-0.45, -0.10),
    "sara-hold-out-baits-entice": (-0.45, -0.40),
    "sara-feign-disorder-and-crush": (-0.45, -0.40),
    "sara-attack-him-where-he": (-0.45, -0.40),
    "sara-appear-where-you-are": (-0.45, -0.10),
    "sara-general-who-loses-battle": (0.0, -0.45),
    "sara-such-cost-raising-army": (-0.45, -0.40),
    "sara-then-no-man-however": (-0.45, -0.10),
    "sara-skillful-soldier-does-not": (0.0, -0.45),
    "sara-neither-are-his-supply": (-0.45, -0.10),
    "sara-contributing-maintain-army-at": (-0.45, -0.40),
    "sara-war-then-let-your": (-0.45, -0.10),
    "sara-earth-comprises-distances-great": (0.20, -0.10),
    "sara-therefore-your-deliberations-when": (-0.45, -0.10),
    "sara-now-when-your-weapons": (0.0, -0.45),
    "sara-bring-war-material-with": (0.0, -0.45),
    "sara-while-government-expenses-for": (-0.45, -0.10),
    "sara-now-order-kill-enemy": (0.0, -0.45),
    "sara-therefore-chariot-fighting-when": (-0.45, -0.10),
}

wm = WhisperModel("small.en", device="cpu", compute_type="int8", cpu_threads=4,
                  local_files_only=True)
for cid, (ds, de) in RETRY.items():
    r = man[cid]
    a, b = r["seg"]
    s0 = max(0.0, segs[a - 1]["start"] - 0.05 + ds)
    s1 = segs[b - 1]["end"] + 0.15 + de
    try:
        rec = vb.blend_voices(SRC_A, SRC_B, OUT / f"{cid}.opus", alpha=0.38,
                              f0_semitones=-1.8, formant_scale=0.93, tempo_scale=0.95,
                              a_start=s0, a_end=s1, b_start=84.88, b_end=90.24,
                              expected_text=r["text"], whisper_model=wm)
        rec.update({"id": cid, "text": r["text"], "seg": [a, b], "pass2": [ds, de]})
        man[cid] = rec
    except Exception as e:
        print(f"{cid} ERROR {e}", flush=True)
        continue
    print(f"{cid} pass={rec.get('false_friend_pass')} heard={rec.get('whisper_heard')!r}",
          flush=True)
rows = list(man.values())
(HERE / "corpus_manifest.json").write_text(json.dumps(rows, indent=1), encoding="utf-8")
ok = [r for r in rows if r.get("false_friend_pass")]
print(f"CORPUS2 {len(ok)}/{len(rows)} pass · {sum(r.get('seconds', 0) for r in ok):.1f}s")
