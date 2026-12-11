"""Jonathan Evercookie's long lines (v1.10 augmentation, claude), PolyAsset two-voice blend.

Carrier A (the words): Nick Bulka's solo LibriVox reading of Jerome K. Jerome, Three Men in a Boat (version 3, CC0/PD),
  F0 ~119 Hz against Jonathan's own Suno lines at ~112 Hz. (The v1.00 'twain' carrier was a woman reader at ~203 Hz;
  an envelope blend moves timbre, never pitch, so those 19 clips spoke in a woman's register.)
Timbre B: Jonathan himself, Douglas's Suno pack 01, silences trimmed (_jon/timbre.wav).
Law: alpha 0.95 toward Jonathan, envelope clamp +-2.5 neper (Jonathan's envelope sits far from any carrier; at 1.4 the
  clamp saturates and the line stays the reader), f0 0, formant 1.0, tempo 0.98.
Gates: Whisper small.en word-for-word against the on-screen text (false_friend_pass), AND output pitch 95-150 Hz.
usage: python -B jonathan_blend.py jobs.json out_manifest.json
jobs: [{"id": "jon-tmb-01", "file": "tmb3_01.mp3", "find": "exact words of the sentence"}, ...]
"""
import json, re, subprocess, sys
from pathlib import Path
import numpy as np
HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
sys.path.insert(0, str(ROOT / "swarm/staging2/polyasset-voiceblend"))
sys.path.insert(0, str(ROOT / "swarm/staging3-claude-v095/voice"))
import claudia_vb as cv  # noqa: E402
from faster_whisper import WhisperModel  # noqa: E402
import librosa  # noqa: E402

LAW = dict(alpha=0.95, clamp=2.5, f0_semitones=0.0, formant_scale=1.0, tempo_scale=0.98)
B = HERE / "_jon" / "timbre.wav"
OUT = HERE / "clips"; OUT.mkdir(exist_ok=True)
F0_LO, F0_HI = 95.0, 150.0
F0_TARGET, F0_SHIFT_ABOVE = 120.0, 132.0   # a carrier span pitched above 132 Hz is lowered to ~120 Hz before blending
TMP = HERE / "_tmp"; TMP.mkdir(exist_ok=True)

def carrier_span(f, s0, s1, cid, target=None):
    """Cut the carrier span to wav; if its median F0 is above Jonathan's range, lower it with rubberband
    (duration kept, formants preserved; the blend then replaces the envelope with Jonathan's anyway)."""
    raw = TMP / f"{cid}-raw.wav"
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-ss", f"{s0:.3f}", "-to", f"{s1:.3f}", "-i", str(HERE / "_src" / f),
                    "-ac", "1", "-ar", "24000", str(raw)], check=True)
    y, sr = librosa.load(str(raw), sr=22050)
    fz, _, _ = librosa.pyin(y, fmin=60, fmax=400, sr=22050)
    med = float(np.nanmedian(fz))
    if med <= F0_SHIFT_ABOVE:
        return raw, med, 1.0
    ratio = (target or F0_TARGET) / med
    shifted = TMP / f"{cid}-shift.wav"
    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", str(raw), "-af", f"rubberband=pitch={ratio:.4f}:formant=preserved",
                    "-ar", "24000", str(shifted)], check=True)
    return shifted, med, ratio

def seg_index():
    S = {}
    for p in sorted(HERE.glob("seg_*.json")):
        S.update(json.loads(p.read_text(encoding="utf-8")))
    return S

def f0_median(opus):
    raw = subprocess.check_output(["ffmpeg", "-loglevel", "error", "-i", str(opus), "-ac", "1", "-ar", "22050", "-f", "f32le", "-"])
    y = np.frombuffer(raw, dtype=np.float32)
    f, _, _ = librosa.pyin(y, fmin=60, fmax=400, sr=22050)
    return float(np.nanmedian(f))

norm = lambda t: re.findall(r"[a-z0-9]+", t.lower())

def locate(S, f, text):
    W = [w for r in S[f] for w in r["words"]]
    flat = []
    for k, w in enumerate(W):
        for piece in norm(w[2]):
            flat.append((piece, k))
    want = norm(text)
    for st in range(len(flat) - len(want) + 1):
        if [x[0] for x in flat[st:st + len(want)]] == want:
            return W[flat[st][1]][0], W[flat[st + len(want) - 1][1]][1]
    return None

def main():
    jobs = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    wm = WhisperModel("small.en", device="cpu", compute_type="int8", cpu_threads=4, local_files_only=True)
    S = seg_index()
    rows = []
    for j in jobs:
        cid, f, text = j["id"], j["file"], j["find"]
        if f not in S:
            rows.append({"id": cid, "text": text, "error": f"{f} not transcribed", "false_friend_pass": False}); print("NOT  " + cid, "untranscribed"); continue
        span = locate(S, f, text)
        if not span:
            rows.append({"id": cid, "text": text, "error": "sentence not found in carrier transcript", "false_friend_pass": False}); print("NOT  " + cid, "not found"); continue
        s0, s1 = span
        law = dict(LAW); law.update(j.get("law", {}))
        out = OUT / f"{cid}.opus"
        try:
            src, car_f0, ratio = carrier_span(f, max(0.0, s0 - j.get("lead", 0.12)), s1 + 0.18, cid, j.get("f0_target"))
            rec = cv.blend_voices_clamp(src, B, out, expected_text=j.get("say", text), whisper_model=wm, **law)
            rec["carrier_f0_hz"], rec["pitch_ratio"] = round(car_f0, 1), round(ratio, 4)
            rec.update({"id": cid, "text": j.get("say", text), "carrier": "bulka", "file": f, "span": [round(s0, 2), round(s1, 2)]})
            rec["f0_median_hz"] = round(f0_median(out), 1) if out.exists() else None
            rec["pitch_pass"] = rec["f0_median_hz"] is not None and F0_LO <= rec["f0_median_hz"] <= F0_HI
            rec["pass"] = bool(rec.get("false_friend_pass") and rec["pitch_pass"])
        except Exception as e:
            rec = {"id": cid, "text": text, "file": f, "error": str(e)[:200], "false_friend_pass": False, "pass": False}
        rows.append(rec)
        print(("PASS " if rec.get("pass") else "NOT  ") + cid, rec.get("seconds"), "| toJon", rec.get("metrics", {}).get("mel_cosine_to_B"),
              "| F0", rec.get("f0_median_hz"), "|", rec.get("whisper_heard", rec.get("error")), flush=True)
        Path(sys.argv[2]).write_text(json.dumps(rows, indent=1), encoding="utf-8")
    print(f"BLEND DONE {sum(1 for r in rows if r.get('pass'))}/{len(rows)} pass")

if __name__ == "__main__":
    main()
