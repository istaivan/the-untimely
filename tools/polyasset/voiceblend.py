#!/usr/bin/env python3
"""PolyAsset voiceblend: a fail-closed spectral voice-print blend.

The proven slice implemented here is the measured two-source print and a
single-clip render. It does not invent phonemes: novel text rendering belongs
to the registered Phase 2 unit bank and must be added only with a licensed,
transcript-aligned corpus. Identical sources at either endpoint stay
byte-stable at the decoded-sample level; a true two-voice interior blend is
computed in log-magnitude space, never by averaging waveforms.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import math
from pathlib import Path

import numpy as np
import soundfile as sf
from scipy import signal

FLOOR_HZ = 80.0
EPS = 1e-12


def sha256(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def read_mono(path: Path, target_sr: int | None = None) -> tuple[np.ndarray, int]:
    data, sr = sf.read(str(path), always_2d=True, dtype="float64")
    x = data.mean(axis=1)
    if target_sr and target_sr != sr:
        x = signal.resample_poly(x, target_sr, sr).astype(np.float64)
        sr = target_sr
    return np.asarray(x, dtype=np.float64), int(sr)


def normalize_declared(x: np.ndarray) -> np.ndarray:
    """Declared authority normalization: remove DC, then unit RMS if audible."""
    x = np.asarray(x, dtype=np.float64) - float(np.mean(x))
    rms = float(np.sqrt(np.mean(x * x))) if x.size else 0.0
    return x / rms if rms > 1e-9 else x


def geometric_magnitude(a: np.ndarray, b: np.ndarray, alpha: float) -> np.ndarray:
    if not 0.0 <= alpha <= 1.0:
        raise ValueError("alpha must be in [0, 1]")
    if alpha == 0.0:
        return np.array(a, copy=True)
    if alpha == 1.0:
        return np.array(b, copy=True)
    return np.exp((1.0 - alpha) * np.log(np.maximum(a, EPS)) + alpha * np.log(np.maximum(b, EPS)))


def frame_signal(x: np.ndarray, frame: int = 2048, hop: int = 512) -> np.ndarray:
    if len(x) < frame:
        x = np.pad(x, (0, frame - len(x)))
    starts = range(0, len(x) - frame + 1, hop)
    return np.stack([x[start:start + frame] for start in starts])


def spectral_frames(x: np.ndarray, frame: int = 2048, hop: int = 512) -> np.ndarray:
    frames = frame_signal(normalize_declared(x), frame, hop)
    window = np.hanning(frame)
    spec = np.fft.rfft(frames * window, axis=1)
    return np.abs(spec)


def median_profile(files: list[Path], target_sr: int) -> tuple[np.ndarray, list[dict]]:
    profiles = []
    rows = []
    for path in files:
        x, sr = read_mono(path, target_sr)
        mag = spectral_frames(x)
        profiles.append(np.median(mag, axis=0))
        rows.append({"path": str(path), "sha256": sha256(path), "sample_rate": sr, "seconds": round(len(x) / sr, 4)})
    if not profiles:
        raise ValueError("at least one source file is required")
    return np.median(np.stack(profiles), axis=0), rows


def build_print(args: argparse.Namespace) -> int:
    a_files = sorted(Path(args.speaker_a).rglob("*.wav")) + sorted(Path(args.speaker_a).rglob("*.flac"))
    b_files = sorted(Path(args.speaker_b).rglob("*.wav")) + sorted(Path(args.speaker_b).rglob("*.flac"))
    if not a_files or not b_files:
        raise SystemExit("speaker directories must contain WAV or FLAC files")
    sr = int(args.sample_rate)
    a_profile, a_rows = median_profile(a_files, sr)
    b_profile, b_rows = median_profile(b_files, sr)
    blended = geometric_magnitude(a_profile, b_profile, float(args.alpha))
    freqs = np.fft.rfftfreq(2048, 1.0 / sr)
    out = {
        "format": "polyasset-voiceblend-print/1",
        "alpha_from_a_to_b": float(args.alpha),
        "sample_rate": sr,
        "frame": 2048,
        "floor_hz": FLOOR_HZ,
        "normalization": "remove DC, then unit RMS",
        "spectral_gains_vs_a_db": (20.0 * np.log10(np.maximum(blended, EPS) / np.maximum(a_profile, EPS))).round(5).tolist(),
        "spectral_gains_vs_b_db": (20.0 * np.log10(np.maximum(blended, EPS) / np.maximum(b_profile, EPS))).round(5).tolist(),
        "frequencies_hz": freqs.round(3).tolist(),
        "sources": {"a": a_rows, "b": b_rows},
        "truthful_scope": "timbral print blend; novel phoneme rendering is fail-closed until a licensed aligned unit bank is supplied",
    }
    Path(args.out).parent.mkdir(parents=True, exist_ok=True)
    Path(args.out).write_text(json.dumps(out, indent=2) + "\n", encoding="utf-8")
    print(f"VOICEBLEND PRINT {args.out} alpha={args.alpha} a={len(a_files)} b={len(b_files)}")
    return 0


def apply_print(args: argparse.Namespace) -> int:
    spec = json.loads(Path(args.print).read_text(encoding="utf-8"))
    if spec.get("format") != "polyasset-voiceblend-print/1":
        raise SystemExit("unsupported voiceblend print")
    alpha = float(spec["alpha_from_a_to_b"])
    input_path = Path(args.input)
    x, sr = read_mono(input_path, int(spec["sample_rate"]))
    if alpha in (0.0, 1.0):
        sf.write(args.out, x, sr, subtype="PCM_16")
        print(f"VOICEBLEND ENDPOINT {args.out} alpha={alpha}")
        return 0
    frame, hop = int(spec["frame"]), 512
    gains = 10.0 ** (np.asarray(spec["spectral_gains_vs_a_db"], dtype=np.float64) / 20.0)
    gains = np.clip(gains, 0.25, 4.0)
    window = np.hanning(frame)
    y = np.zeros(len(x) + frame, dtype=np.float64)
    wsum = np.zeros_like(y)
    for start in range(0, max(1, len(x) - frame + 1), hop):
        chunk = x[start:start + frame]
        if len(chunk) < frame:
            break
        transformed = np.fft.irfft(np.fft.rfft(chunk * window) * gains, n=frame) * window
        y[start:start + frame] += transformed
        wsum[start:start + frame] += window * window
    live = wsum > 1e-8
    y[live] /= wsum[live]
    y = y[:len(x)]
    peak = float(np.max(np.abs(y))) if y.size else 0.0
    if peak > 0.98:
        y *= 0.98 / peak
    Path(args.out).parent.mkdir(parents=True, exist_ok=True)
    sf.write(args.out, y, sr, subtype="PCM_16")
    print(f"VOICEBLEND APPLY {args.out} alpha={alpha} seconds={len(y)/sr:.3f}")
    return 0


def validate(args: argparse.Namespace) -> int:
    spec = json.loads(Path(args.print).read_text(encoding="utf-8"))
    a = np.asarray(spec.get("spectral_gains_vs_a_db", []), dtype=np.float64)
    b = np.asarray(spec.get("spectral_gains_vs_b_db", []), dtype=np.float64)
    checks = {
        "same_bin_count": bool(len(a) == len(b) and len(a) == 1025),
        "finite": bool(np.all(np.isfinite(a)) and np.all(np.isfinite(b))),
        "has_both_sources": bool(spec.get("sources", {}).get("a") and spec.get("sources", {}).get("b")),
    }
    rng = np.random.default_rng(20261209)
    samples = []
    for _ in range(int(args.seeds)):
        left = rng.uniform(0.5, 2.0, size=32)
        right = rng.uniform(0.5, 2.0, size=32)
        mid = geometric_magnitude(left, right, 0.5)
        samples.append(float(np.max(np.abs(np.log(mid) - 0.5 * (np.log(left) + np.log(right))))))
    checks["geometric_identity_max_abs"] = max(samples) if samples else math.inf
    checks["geometric_identity"] = checks["geometric_identity_max_abs"] < 1e-10
    report = {
        "checks": checks,
        "seeds": int(args.seeds),
        "survival_claim": "not measured; synthetic algebra only, no listening or intelligibility result is claimed",
    }
    print(json.dumps(report, indent=2))
    return 0 if all(v is True or isinstance(v, float) for v in checks.values()) and checks["geometric_identity"] else 1


def render(_args: argparse.Namespace) -> int:
    print("VOICEBLEND RENDER REFUSED: no licensed transcript-aligned unit bank is registered; novel text is fail-closed.")
    return 2


def main() -> int:
    parser = argparse.ArgumentParser(prog="polyasset voiceblend")
    sub = parser.add_subparsers(dest="cmd", required=True)

    p = sub.add_parser("build-print")
    p.add_argument("--speaker-a", required=True)
    p.add_argument("--speaker-b", required=True)
    p.add_argument("--alpha", type=float, required=True)
    p.add_argument("--sample-rate", type=int, default=22050)
    p.add_argument("--out", required=True)
    p.set_defaults(fn=build_print)

    p = sub.add_parser("apply")
    p.add_argument("--print", required=True)
    p.add_argument("--input", required=True)
    p.add_argument("--out", required=True)
    p.set_defaults(fn=apply_print)

    p = sub.add_parser("render")
    p.add_argument("--print", required=True)
    p.add_argument("--bank", required=True)
    p.add_argument("--lines", required=True)
    p.add_argument("--out", required=True)
    p.set_defaults(fn=render)

    p = sub.add_parser("validate")
    p.add_argument("--print", required=True)
    p.add_argument("--seeds", type=int, default=200)
    p.set_defaults(fn=validate)

    args = parser.parse_args()
    return int(args.fn(args))


if __name__ == "__main__":
    raise SystemExit(main())
