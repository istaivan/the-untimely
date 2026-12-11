"""Claudia's long lines (v0.95), PolyAsset two-voice blend, house law.

Carrier A (the words): CC0 LibriVox readings.
  fogarty  — The Art of War, tr. Giles, read by Moira Fogarty (the chapters Sara never quotes)
  availle  — Bushido, the Soul of Japan, Nitobe, read by Availle (counsel, in the Mariko spirit)
Law (v0.95 trial): alpha 0.9 toward Claudia, envelope clamp ±1.4 neper (house default ±0.7) so the lines sit
nearer Claudia than the carrier and far from Sara (timbre_check.py). Timbre B: Claudia herself — every live clip of Douglas's Suno renders, silences trimmed (_claudia/timbre.wav).
Every clip is whisper-verified word-for-word against the on-screen text; failures are named, never landed.
usage: python -B claudia_blend.py jobs.json out_manifest.json
"""
import json, re, sys
from pathlib import Path
HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
sys.path.insert(0, str(ROOT / "swarm/staging2/polyasset-voiceblend"))
import voiceblend as vb  # noqa: E402
sys.path.insert(0, str(HERE))
import claudia_vb as cv  # noqa: E402
from faster_whisper import WhisperModel  # noqa: E402

LAW = {  # carrier -> blend law toward Claudia
    "fogarty": dict(alpha=0.9, clamp=1.4, f0_semitones=0.0, formant_scale=1.03, tempo_scale=0.97),
    "availle": dict(alpha=0.9, clamp=1.4, f0_semitones=0.0, formant_scale=1.0, tempo_scale=0.94),
}
SEGFILE = {"fogarty": "fogarty_segments.json", "availle": "carrier_segments.json"}
B = HERE / "_claudia" / "timbre.wav"
OUT = HERE / "clips"; OUT.mkdir(exist_ok=True)

def main():
    jobs = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    wm = WhisperModel("small.en", device="cpu", compute_type="int8", cpu_threads=3, local_files_only=True)
    segs = {k: json.loads((HERE / v).read_text(encoding="utf-8")) for k, v in SEGFILE.items() if (HERE / v).exists()}
    rows = []
    for j in jobs:
        car, f, cid = j["carrier"], j["file"], j["id"]
        S = segs[car][f]
        if "find" in j:   # locate the sentence by its words (segments may split mid-sentence)
            text = j["find"]
            W = [w for r in S for w in r["words"]]
            norm = lambda t: re.findall(r"[a-z0-9]+", t.lower())
            toks = [(" ".join(norm(w[2])), w) for w in W]
            want = norm(text); a = b = None
            flat = []
            for k, (t, w) in enumerate(toks):
                for piece in t.split():
                    flat.append((piece, k))
            for st in range(len(flat) - len(want) + 1):
                if [x[0] for x in flat[st:st + len(want)]] == want:
                    a, b = flat[st][1], flat[st + len(want) - 1][1]; break
            if a is None:
                rows.append({"id": cid, "text": text, "error": "sentence not found in carrier transcript", "false_friend_pass": False}); print("NOT  " + cid, "not found"); continue
            s0, s1 = W[a][0], W[b][1]
        else:
            a, b = j["a"], j["b"]
            text = j.get("text") or " ".join(S[i]["text"] for i in range(a, b + 1)).strip()
            s0, s1 = S[a]["start"], S[b]["end"]
        law = dict(LAW[car]); law.update(j.get("law", {}))
        try:
            lead = j.get("lead", 0.05)
            rec = cv.blend_voices_clamp(HERE / "_src" / f, B, OUT / f"{cid}.opus", a_start=max(0.0, s0 - lead), a_end=s1 + 0.15,
                                  expected_text=text, whisper_model=wm, **law)
            rec.update({"id": cid, "text": text, "carrier": car, "seg": [f, a, b]})
        except Exception as e:
            rec = {"id": cid, "text": text, "carrier": car, "seg": [f, a, b], "error": str(e)[:200], "false_friend_pass": False}
        rows.append(rec)
        print(("PASS " if rec.get("false_friend_pass") else "NOT  ") + cid, rec.get("seconds"), "| B", rec.get("metrics", {}).get("mel_cosine_to_B"), "|", rec.get("whisper_heard", rec.get("error")), flush=True)
    Path(sys.argv[2]).write_text(json.dumps(rows, indent=1), encoding="utf-8")
    print(f"BLEND DONE {sum(1 for r in rows if r.get('false_friend_pass'))}/{len(rows)} pass")

if __name__ == "__main__":
    main()
