"""Blind transcript of the six held Jonathan clips. No script prompt."""
import subprocess
from pathlib import Path

import numpy as np
import faster_whisper.audio as fw_audio
import faster_whisper.transcribe as fw_tr
from faster_whisper import WhisperModel

SRC = Path(__file__).resolve().parents[2] / "staging2" / "jonathan"
OUT = Path(__file__).resolve().parent / "_held"


def _decode_wav(audio, sampling_rate=16000):
    if isinstance(audio, np.ndarray):
        return audio
    import wave
    with wave.open(str(audio), "rb") as w:
        raw = w.readframes(w.getnframes())
        return np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0


fw_audio.decode_audio = _decode_wav
fw_tr.decode_audio = _decode_wav
OUT.mkdir(exist_ok=True)
model = WhisperModel("small.en", device="cpu", compute_type="int8")
for name in ("chair", "yellow", "late", "laugh", "early", "messiah"):
    opus = SRC / f"{name}.opus"
    wav = OUT / f"{name}.wav"
    subprocess.check_call(
        ["ffmpeg", "-y", "-i", str(opus), "-ac", "1", "-ar", "16000", str(wav)],
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    bits = []
    segs, _ = model.transcribe(str(wav), vad_filter=False, language="en")
    for seg in segs:
        bits.append(seg.text.strip())
    print(f"{name}: {' '.join(bits) or '(silence)'}")
