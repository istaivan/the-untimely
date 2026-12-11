"""Pair take 1 against take 2 on each warning master and score crispness.

Crispness here is measured, not assumed. For each speech island:
  centroid  median spectral centroid of voiced frames (Hz). Higher is brighter.
  consonant share of energy from 2 to 8 kHz. Higher is clearer consonants.
  flux      median frame-to-frame spectral change. Higher is sharper articulation.
The take boundary is the longest silence in the middle third of the file,
not a cut at half the duration. Islands are paired in order. A take wins a
line when it leads on at least two of the three measures.
"""
import json
import subprocess
import wave
from pathlib import Path

import numpy as np

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
SRC = ROOT / "swarm" / "staging2" / "claudia"
SR = 16000
N = 1024
HOP = 512


def load(name):
    out = HERE / f"_{name}.wav"
    if not out.exists():
        subprocess.check_call(
            ["ffmpeg", "-y", "-i", str(SRC / name), "-ac", "1", "-ar", str(SR), str(out)],
            stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
        )
    with wave.open(str(out), "rb") as w:
        raw = w.readframes(w.getnframes())
    return np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0


def islands(x, gap_s=0.45, rms_min=0.02):
    hop = int(0.02 * SR)
    loud = []
    for i in range(0, len(x) - hop, hop):
        frame = x[i:i + hop]
        loud.append(np.sqrt(np.mean(frame * frame)) >= rms_min)
    spans = []
    start = None
    for i, on in enumerate(loud):
        if on and start is None:
            start = i
        if not on and start is not None:
            if i - start >= 8:
                spans.append((start * hop, i * hop))
            start = None
    if start is not None:
        spans.append((start * hop, len(x)))
    merged = []
    for a, b in spans:
        if merged and a - merged[-1][1] < int(gap_s * SR):
            merged[-1] = (merged[-1][0], b)
        else:
            merged.append((a, b))
    return [(a, b) for a, b in merged if b - a > int(0.35 * SR)]


def measures(x):
    window = np.hanning(N)
    freqs = np.fft.rfftfreq(N, 1 / SR)
    hi = (freqs >= 2000) & (freqs <= 8000)
    cents, cons, flux = [], [], []
    prev = None
    for i in range(0, len(x) - N, HOP):
        frame = x[i:i + N]
        if np.sqrt(np.mean(frame * frame)) < 0.02:
            prev = None
            continue
        spec = np.abs(np.fft.rfft(frame * window))
        weight = spec.sum()
        if weight <= 0:
            continue
        cents.append((freqs * spec).sum() / weight)
        cons.append(spec[hi].sum() / weight)
        if prev is not None:
            flux.append(np.mean(np.abs(spec - prev)))
        prev = spec
    if not cents:
        return None
    return {
        "centroid": float(np.median(cents)),
        "consonant": float(np.median(cons)),
        "flux": float(np.median(flux)) if flux else 0.0,
    }


def analyze(name):
    x = load(name)
    spans = islands(x)
    gaps = [(spans[i + 1][0] - spans[i][1], i) for i in range(len(spans) - 1)]
    mid = len(x) / 2
    band = [g for g in gaps if abs(((spans[g[1]][1] + spans[g[1] + 1][0]) / 2) - mid) < len(x) * 0.2]
    split_after = max(band or gaps, key=lambda g: g[0])[1]
    left, right = spans[:split_after + 1], spans[split_after + 1:]
    rows = []
    for n, (a, b) in enumerate(zip(left, right), 1):
        m1, m2 = measures(x[a[0]:a[1]]), measures(x[b[0]:b[1]])
        if not m1 or not m2:
            continue
        votes = sum(m2[k] > m1[k] for k in m1)
        rows.append({
            "n": n,
            "t1": round(a[0] / SR, 2),
            "t2": round(b[0] / SR, 2),
            "winner": 2 if votes >= 2 else 1,
            "centroid": [round(m1["centroid"]), round(m2["centroid"])],
            "consonant": [round(m1["consonant"], 3), round(m2["consonant"], 3)],
            "flux": [round(m1["flux"], 1), round(m2["flux"], 1)],
        })
    return {
        "file": name,
        "islands": len(spans),
        "paired": len(rows),
        "unpaired_left": max(0, len(left) - len(right)),
        "unpaired_right": max(0, len(right) - len(left)),
        "take2_wins": sum(r["winner"] == 2 for r in rows),
        "rows": rows,
    }


def main():
    reports = []
    for name in (
        "dps_suno_claudia_warning_pack_02.m4a",
        "dps_suno_claudia_warning_pack_03.m4a",
    ):
        report = analyze(name)
        reports.append(report)
        print(
            f"{name}: paired {report['paired']}  "
            f"take2 {report['take2_wins']}  take1 {report['paired'] - report['take2_wins']}  "
            f"unpaired L{report['unpaired_left']} R{report['unpaired_right']}"
        )
        for row in report["rows"]:
            print(
                f"  {row['n']:02d} winner t{row['winner']}  "
                f"cent {row['centroid'][0]}/{row['centroid'][1]}  "
                f"cons {row['consonant'][0]}/{row['consonant'][1]}  "
                f"flux {row['flux'][0]}/{row['flux'][1]}"
            )
    (HERE / "warning-stress.json").write_text(json.dumps(reports, indent=1), encoding="utf-8")


if __name__ == "__main__":
    main()
