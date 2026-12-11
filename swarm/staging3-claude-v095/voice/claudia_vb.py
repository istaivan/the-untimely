# Claudia's variant of the house voiceblend law: same DSP, the envelope clamp is a parameter (v0.95).
import sys, math, re, subprocess
import numpy as np
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'staging2/polyasset-voiceblend'))
from voiceblend import *  # noqa

def blend_voices_clamp(src_a: Path, src_b: Path, out_opus: Path,
                 alpha: float = 0.35, f0_semitones: float = -1.6,
                 formant_scale: float = 0.94, tempo_scale: float = 0.96,
                 a_start: float = None, a_end: float = None,
                 b_start: float = None, b_end: float = None, clamp: float = 0.70,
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
    delta_env = np.clip(delta_env, -clamp, clamp)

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
