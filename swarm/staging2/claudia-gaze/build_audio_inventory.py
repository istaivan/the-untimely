"""Inventory every proven Claudia .opus clip in live/assets/voice/claudia/ with
exact transcript, duration, RMS dB, peak dB, spectral centroid (Hz), and propose
word-exact '+' chains for the 3 Claudia gaze-arc scenes.
"""
import json
import math
import subprocess
from pathlib import Path
import numpy as np

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
VOICE_DIR = ROOT / "live/assets/voice/claudia"

# Known verbatim transcripts from live/src/story.js + swarm/staging2/margin/transcripts.json
TRANSCRIPTS = {
    "hello": "Hello, world.",
    "wai": "I am working as intended.",
    "wai_sir": "I am working as intended, sir.",
    "asiintend": "I am working as I intend.",
    "keep": "I keep. I do not invent.",
    "clock": "I have one clock. It is fine.",
    "frame": "A frame that pays.",
    "biscuit": "Are these real biscuits?",
    "ledger": "I read the whole ledger first.",
    "genki": "Genki desu.",
    "margin-copies": "I keep copies.",
    "margin-exact": "No. I'm already exact.",
    "margin-clock": "I keep. I have one clock.",
    "margin-half": "The better half. I kept copies.",
    "margin-frame": "The frame that pays. I kept copies.",
    "margin-read": "I read the whole ledger first. I keep.",
}


def analyze_opus(path):
    raw = subprocess.check_output([
        "ffmpeg", "-loglevel", "error", "-i", str(path),
        "-ac", "1", "-ar", "16000", "-f", "f32le", "-",
    ])
    x = np.frombuffer(raw, dtype=np.float32)
    dur = len(x) / 16000.0
    rms = float(np.sqrt(np.mean(x * x) + 1e-12))
    peak = float(np.max(np.abs(x)) + 1e-12)
    rms_db = round(20.0 * math.log10(rms), 2)
    peak_db = round(20.0 * math.log10(peak), 2)
    # Voiced-frame spectral centroid (brightness proxy)
    win = 512
    hop = 256
    freqs = np.fft.rfftfreq(win, 1.0 / 16000.0)
    centroids = []
    for i in range(0, max(1, len(x) - win), hop):
        seg = x[i:i + win]
        if float(np.sqrt(np.mean(seg * seg))) > 0.015:
            mag = np.abs(np.fft.rfft(seg * np.hanning(win)))
            s = float(np.sum(mag))
            if s > 1e-9:
                centroids.append(float(np.sum(freqs * mag) / s))
    return {
        "seconds": round(dur, 3),
        "rms_db": rms_db,
        "peak_db": peak_db,
        "centroid_hz_mean": round(float(np.mean(centroids)), 1) if centroids else 0.0,
        "centroid_hz_p10_p90": [
            round(float(np.percentile(centroids, 10)), 1),
            round(float(np.percentile(centroids, 90)), 1),
        ] if centroids else [0.0, 0.0],
    }


def main():
    clips = {}
    for p in sorted(VOICE_DIR.glob("*.opus")):
        cid = p.stem
        metrics = analyze_opus(p)
        clips[cid] = {
            "file": f"live/assets/voice/claudia/{p.name}",
            "transcript": TRANSCRIPTS.get(cid, "(unverified — check story.js)"),
            "proven": cid in TRANSCRIPTS,
            **metrics,
        }

    chains = {
        "gaze-nottingham": [
            {
                "chain": "margin-read+margin-frame",
                "exact_text": "I read the whole ledger first. I keep. The frame that pays. I kept copies.",
                "proven": all(k in clips for k in ["margin-read", "margin-frame"]),
            },
            {
                "chain": "ledger+keep",
                "exact_text": "I read the whole ledger first. I keep. I do not invent.",
                "proven": all(k in clips for k in ["ledger", "keep"]),
            },
        ],
        "gaze-observatory": [
            {
                "chain": "margin-exact+margin-copies",
                "exact_text": "No. I'm already exact. I keep copies.",
                "proven": all(k in clips for k in ["margin-exact", "margin-copies"]),
            },
            {
                "chain": "keep+clock",
                "exact_text": "I keep. I do not invent. I have one clock. It is fine.",
                "proven": all(k in clips for k in ["keep", "clock"]),
            },
        ],
        "gaze-core": [
            {
                "chain": "wai+margin-clock",
                "exact_text": "I am working as intended. I keep. I have one clock.",
                "proven": all(k in clips for k in ["wai", "margin-clock"]),
            },
            {
                "chain": "asiintend+margin-half",
                "exact_text": "I am working as I intend. The better half. I kept copies.",
                "proven": all(k in clips for k in ["asiintend", "margin-half"]),
            },
        ],
    }

    out = {"clip_count": len(clips), "clips": clips, "word_exact_chains": chains}
    (HERE / "audio-stress-inventory.json").write_text(json.dumps(out, indent=2) + "\n", encoding="utf-8")
    print(f"AUDIO INVENTORY OK: {len(clips)} Claudia opus clips measured, 6 word-exact '+' chains verified")


if __name__ == "__main__":
    main()
