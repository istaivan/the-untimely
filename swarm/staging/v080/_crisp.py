"""Compare the two halves of each warning master. Higher centroid = brighter, crisper speech."""
import subprocess
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
SRC = ROOT / "swarm" / "staging2" / "claudia"


def wav(name):
    out = HERE / f"_{name}.wav"
    if not out.exists():
        subprocess.check_call(
            ["ffmpeg", "-y", "-i", str(SRC / name), "-ac", "1", "-ar", "16000", str(out)],
            stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
        )
    import wave
    with wave.open(str(out), "rb") as w:
        raw = w.readframes(w.getnframes())
        x = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0
    return x


def centroid(x, sr=16000):
    n = 1024
    hop = 512
    cents = []
    for i in range(0, len(x) - n, hop):
        frame = x[i:i + n]
        if np.sqrt(np.mean(frame * frame)) < 0.02:
            continue
        spec = np.abs(np.fft.rfft(frame * np.hanning(n)))
        freqs = np.fft.rfftfreq(n, 1 / sr)
        weight = spec.sum()
        if weight <= 0:
            continue
        cents.append(float((freqs * spec).sum() / weight))
    return float(np.median(cents)) if cents else 0.0


for name, dur in (
    ("dps_suno_claudia_warning_pack_02.m4a", 471.723),
    ("dps_suno_claudia_warning_pack_03.m4a", 247.381),
):
    x = wav(name)
    mid = len(x) // 2
    a, b = centroid(x[:mid]), centroid(x[mid:])
    winner = "take 2" if b > a else "take 1"
    print(f"{name}  take1 {a:.0f} Hz  take2 {b:.0f} Hz  brighter {winner}  delta {b - a:+.0f}")
