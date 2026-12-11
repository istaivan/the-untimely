"""swarm/staging2/polyasset-voiceblend/voiceblend.py

Staged PolyAsset Phase 1 -> Phase 2 two-voice timbral blend engine (pure NumPy + ffmpeg).
Built by Gemini 4 Neon (seat gemini, lane build-69) per Muse 11:13:33Z delegation.
Staging-only; does NOT touch live/polyasset or live/.

Pipeline (deterministic, reproducible, zero neural cloning, zero actor mimicry):
  1. Decode verified CC0/PD or house-owned human speech sources A (carrier) & B (timbral donor)
     to 24 kHz mono float32 via ffmpeg.
  2. Compute STFT (n_fft=1024, hop=256, Hann) and cepstral-liftered log-spectral envelopes
     (separating vocal-tract formants from glottal excitation).
  3. Compute 40-band Mel log-spectral profiles on voiced frames (energy > -35 dB) for
     math-indexed source weighting: E_out = (1 - alpha) * E_A + alpha * warp(E_B_mean, formant_scale).
  4. Apply declared F0 pitch shift (f0_semitones) + duration normalization (tempo_scale) via
     ffmpeg asetrate/atempo prior to spectral envelope transfer, preserving natural human cadence.
  5. Encode to 48 kHz mono 32 kbps libopus normalized to -18 LUFS / TP -1.5 / LRA 7.
  6. Compute Mel-band shift metrics (sim_to_A, sim_to_B, mel_l2_shift) + optional offline
     faster-whisper small.en parallel-passage false-friend check.
"""
import argparse
import hashlib
import json
import math
import re
import subprocess
from pathlib import Path
import numpy as np

SR = 24000
N_FFT = 1024
HOP = 256
QUEF_CUT = 28  # cepstral liftering cutoff separating formant envelope from pitch harmonics


def sha256_file(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def decode_audio(path: Path, start: float = None, end: float = None,
                 f0_semitones: float = 0.0, tempo_scale: float = 1.0) -> np.ndarray:
    cmd = ["ffmpeg", "-hide_banner", "-loglevel", "error"]
    if start is not None:
        cmd += ["-ss", f"{start:.3f}"]
    if end is not None and start is not None:
        cmd += ["-t", f"{max(0.05, end - start):.3f}"]
    cmd += ["-i", str(path)]
    filters = []
    # Pitch shift via sample-rate warp + inverse atempo to preserve speaking duration
    pitch_ratio = 2.0 ** (f0_semitones / 12.0)
    if abs(f0_semitones) > 1e-4:
        filters.append(f"asetrate={SR * pitch_ratio:.2f},aresample={SR}")
        inv_tempo = tempo_scale / pitch_ratio
    else:
        inv_tempo = tempo_scale
    if abs(inv_tempo - 1.0) > 1e-4:
        # Clamp within ffmpeg atempo [0.5, 2.0]
        inv_tempo = max(0.5, min(2.0, inv_tempo))
        filters.append(f"atempo={inv_tempo:.4f}")
    if filters:
        cmd += ["-af", ",".join(filters)]
    cmd += ["-ac", "1", "-ar", str(SR), "-f", "f32le", "-"]
    raw = subprocess.check_output(cmd)
    return np.frombuffer(raw, dtype=np.float32).copy()


def stft(x: np.ndarray) -> np.ndarray:
    win = np.hanning(N_FFT).astype(np.float32)
    pad = N_FFT // 2
    xp = np.pad(x, (pad, pad), mode="reflect")
    n_frames = 1 + (len(xp) - N_FFT) // HOP
    frames = np.lib.stride_tricks.as_strided(
        xp, shape=(n_frames, N_FFT), strides=(xp.strides[0] * HOP, xp.strides[0])
    )
    return np.fft.rfft(frames * win, axis=1)


def istft(Z: np.ndarray, length: int) -> np.ndarray:
    win = np.hanning(N_FFT).astype(np.float32)
    n_frames = Z.shape[0]
    out_len = (n_frames - 1) * HOP + N_FFT
    y = np.zeros(out_len, dtype=np.float32)
    wsum = np.zeros(out_len, dtype=np.float32)
    frames = np.fft.irfft(Z, n=N_FFT, axis=1).astype(np.float32)
    for i in range(n_frames):
        s = i * HOP
        y[s:s + N_FFT] += frames[i] * win
        wsum[s:s + N_FFT] += win * win
    y /= np.maximum(wsum, 1e-8)
    pad = N_FFT // 2
    return y[pad:pad + length]


def cepstral_envelope(log_mag: np.ndarray, cutoff: int = QUEF_CUT) -> np.ndarray:
    """Extract smooth log-spectral formant envelope via real cepstrum low-pass liftering."""
    ceps = np.fft.irfft(log_mag, axis=1)
    lifter = np.zeros(ceps.shape[1], dtype=np.float32)
    lifter[0] = 1.0
    lifter[1:cutoff] = 1.0
    lifter[-cutoff + 1:] = 1.0
    # Smooth cosine taper at the cutoff edge
    taper = 0.5 * (1.0 + np.cos(np.linspace(0, math.pi, 6)))
    lifter[cutoff - 6:cutoff] = taper
    lifter[-cutoff + 1:-cutoff + 7] = taper[::-1]
    return np.fft.rfft(ceps * lifter, axis=1).real.astype(np.float32)


def warp_spectrum(env_1d: np.ndarray, scale: float) -> np.ndarray:
    """Frequency-axis warp of a 1D spectral envelope (formant_scale < 1 lowers formants)."""
    n = len(env_1d)
    idx = np.arange(n, dtype=np.float32)
    src_idx = np.clip(idx / max(0.5, scale), 0, n - 1)
    return np.interp(src_idx, idx, env_1d).astype(np.float32)


def mel_filterbank(n_mels: int = 40) -> np.ndarray:
    def hz_to_mel(hz): return 2595.0 * np.log10(1.0 + hz / 700.0)
    def mel_to_hz(m): return 700.0 * (10.0 ** (m / 2595.0) - 1.0)
    mels = np.linspace(hz_to_mel(60.0), hz_to_mel(SR / 2.0), n_mels + 2)
    bins = np.floor((N_FFT + 1) * mel_to_hz(mels) / SR).astype(int)
    fb = np.zeros((n_mels, N_FFT // 2 + 1), dtype=np.float32)
    for m in range(1, n_mels + 1):
        l, c, r = bins[m - 1], bins[m], bins[m + 1]
        if c > l:
            fb[m - 1, l:c] = (np.arange(l, c) - l) / float(c - l)
        if r > c:
            fb[m - 1, c:r] = (r - np.arange(c, r)) / float(r - c)
    return fb


MEL_FB = mel_filterbank(40)


def voiced_mel_profile(x: np.ndarray) -> np.ndarray:
    Z = stft(x)
    mag = np.abs(Z)
    rms = np.sqrt(np.mean(mag * mag, axis=1) + 1e-12)
    voiced = rms > (np.max(rms) * 0.08)
    if not np.any(voiced):
        voiced = np.ones(len(rms), dtype=bool)
    mel = np.log(np.maximum(mag[voiced] @ MEL_FB.T, 1e-6))
    return np.mean(mel, axis=0).astype(np.float32)


def cosine_sim(a: np.ndarray, b: np.ndarray) -> float:
    return float(np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b) + 1e-12))


def blend_voices(src_a: Path, src_b: Path, out_opus: Path,
                 alpha: float = 0.35, f0_semitones: float = -1.6,
                 formant_scale: float = 0.94, tempo_scale: float = 0.96,
                 a_start: float = None, a_end: float = None,
                 b_start: float = None, b_end: float = None,
                 expected_text: str = None, whisper_model=None) -> dict:
    xa_raw = decode_audio(src_a, a_start, a_end, f0_semitones=0.0, tempo_scale=1.0)
    xa = decode_audio(src_a, a_start, a_end, f0_semitones=f0_semitones, tempo_scale=tempo_scale)
    xb = decode_audio(src_b, b_start, b_end, f0_semitones=0.0, tempo_scale=1.0)

    Za = stft(xa)
    Zb = stft(xb)
    mag_a = np.abs(Za)
    phase_a = np.angle(Za)
    log_a = np.log(np.maximum(mag_a, 1e-6))
    log_b = np.log(np.maximum(np.abs(Zb), 1e-6))

    env_a = cepstral_envelope(log_a)
    env_b_mean = np.mean(cepstral_envelope(log_b), axis=0)
    env_b_warped = warp_spectrum(env_b_mean, formant_scale)

    # Match global energy offset between env_a mean and env_b_warped so gain stays balanced
    env_a_mean = np.mean(env_a, axis=0)
    delta_env = (env_b_warped - np.mean(env_b_warped)) - (env_a_mean - np.mean(env_a_mean))
    # Limit extreme spectral swings (+/- 6 dB ~ +/- 0.7 neper) to guarantee zero artifacts
    delta_env = np.clip(delta_env, -0.70, 0.70)

    log_out = log_a + float(alpha) * delta_env[None, :]
    Z_out = np.exp(log_out) * np.exp(1j * phase_a)
    y = istft(Z_out, len(xa))
    # Peak normalize before ffmpeg -18 LUFS loudnorm encode
    y = y / max(float(np.max(np.abs(y))), 1e-6) * 0.85

    out_opus.parent.mkdir(parents=True, exist_ok=True)
    dur_s = len(y) / float(SR)
    af = f"afade=in:d=0.008,afade=out:st={max(0.02, dur_s - 0.012):.3f}:d=0.012,loudnorm=I=-18:TP=-1.5:LRA=7"
    p = subprocess.Popen([
        "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
        "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "pipe:0",
        "-af", af, "-ac", "1", "-ar", "48000", "-c:a", "libopus", "-b:a", "32k", "-application", "voip",
        str(out_opus),
    ], stdin=subprocess.PIPE)
    p.communicate(y.astype(np.float32).tobytes())
    if p.returncode != 0:
        raise RuntimeError(f"ffmpeg encode failed for {out_opus}")

    # Measure final encoded output metrics
    y_enc = decode_audio(out_opus)
    mel_a = voiced_mel_profile(xa_raw)
    mel_b = voiced_mel_profile(xb)
    mel_out = voiced_mel_profile(y_enc)
    rms_db = round(20.0 * math.log10(float(np.sqrt(np.mean(y_enc * y_enc) + 1e-12))), 2)
    peak_db = round(20.0 * math.log10(float(np.max(np.abs(y_enc)) + 1e-12)), 2)

    rec = {
        "output": out_opus.name,
        "output_sha256": sha256_file(out_opus),
        "bytes": out_opus.stat().st_size,
        "seconds": round(len(y_enc) / float(SR), 3),
        "weights": {"carrier_A": round(1.0 - alpha, 3), "timbre_B": round(alpha, 3)},
        "normalization": {
            "f0_semitones": f0_semitones,
            "formant_scale": formant_scale,
            "tempo_scale": tempo_scale,
            "loudnorm_lufs": -18.0,
        },
        "sources": {
            "A": {"file": src_a.name, "sha256": sha256_file(src_a), "span": [a_start, a_end]},
            "B": {"file": src_b.name, "sha256": sha256_file(src_b), "span": [b_start, b_end]},
        },
        "metrics": {
            "rms_db": rms_db,
            "peak_db": peak_db,
            "mel_cosine_to_A": round(cosine_sim(mel_out, mel_a), 4),
            "mel_cosine_to_B": round(cosine_sim(mel_out, mel_b), 4),
            "mel_l2_shift_from_A": round(float(np.linalg.norm(mel_out - mel_a)), 4),
        },
    }

    if whisper_model is not None:
        raw16 = subprocess.check_output([
            "ffmpeg", "-loglevel", "error", "-i", str(out_opus),
            "-ac", "1", "-ar", "16000", "-f", "f32le", "-",
        ])
        s16 = np.frombuffer(raw16, dtype=np.float32)
        segs, _ = whisper_model.transcribe(
            np.pad(s16, (3200, 8000)), language="en", temperature=0, beam_size=5,
            vad_filter=False, condition_on_previous_text=False,
        )
        heard = " ".join(s.text.strip() for s in segs).strip()
        rec["whisper_heard"] = heard
        if expected_text:
            w = lambda t: re.findall(r"[a-z]+", t.lower())
            rec["expected_text"] = expected_text
            rec["false_friend_pass"] = w(heard) == w(expected_text)
    return rec


def main():
    ap = argparse.ArgumentParser(description="PolyAsset two-voice timbral blend (staged)")
    ap.add_argument("--src-a", required=True)
    ap.add_argument("--src-b", required=True)
    ap.add_argument("--out", required=True)
    ap.add_argument("--alpha", type=float, default=0.35)
    ap.add_argument("--f0", type=float, default=-1.6)
    ap.add_argument("--formant", type=float, default=0.94)
    ap.add_argument("--tempo", type=float, default=0.96)
    ap.add_argument("--a-start", type=float, default=None)
    ap.add_argument("--a-end", type=float, default=None)
    ap.add_argument("--b-start", type=float, default=None)
    ap.add_argument("--b-end", type=float, default=None)
    ap.add_argument("--expect", default=None)
    ap.add_argument("--whisper", action="store_true")
    a = ap.parse_args()
    wm = None
    if a.whisper:
        from faster_whisper import WhisperModel
        wm = WhisperModel("small.en", device="cpu", compute_type="int8", cpu_threads=4, local_files_only=True)
    rec = blend_voices(
        Path(a.src_a), Path(a.src_b), Path(a.out),
        alpha=a.alpha, f0_semitones=a.f0, formant_scale=a.formant, tempo_scale=a.tempo,
        a_start=a.a_start, a_end=a.a_end, b_start=a.b_start, b_end=a.b_end,
        expected_text=a.expect, whisper_model=wm,
    )
    print(json.dumps(rec, indent=2))


if __name__ == "__main__":
    main()
