"""Transcribe each silence-bounded stretch of Jonathan's pack on its own."""
import subprocess
from pathlib import Path

import numpy as np
import faster_whisper.audio as fw_audio
import faster_whisper.transcribe as fw_tr
from faster_whisper import WhisperModel

HERE = Path(__file__).resolve().parent
WAV = HERE / "_src.wav"

def _decode_wav(audio, sampling_rate=16000):
    if isinstance(audio, np.ndarray):
        return audio
    import wave
    with wave.open(str(audio), "rb") as w:
        raw = w.readframes(w.getnframes())
        return np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0

fw_audio.decode_audio = _decode_wav
fw_tr.decode_audio = _decode_wav

# speech between the -35 dB silences
ISLANDS = [
    (1.40, 2.10), (3.35, 4.05), (5.65, 7.25), (8.90, 10.50),
    (12.45, 13.45), (14.15, 14.70), (15.10, 17.70), (18.85, 20.15),
    (22.40, 23.35), (24.45, 25.35), (26.90, 27.75), (28.45, 29.45),
    (30.40, 32.10), (33.90, 35.70), (37.20, 38.30), (39.00, 40.15),
]

model = WhisperModel("small.en", device="cpu", compute_type="int8")
for i, (a, b) in enumerate(ISLANDS, 1):
    clip = HERE / f"_island_{i:02d}.wav"
    subprocess.check_call(
        ["ffmpeg", "-y", "-ss", f"{a:.3f}", "-to", f"{b:.3f}", "-i", str(WAV), str(clip)],
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
    )
    bits = []
    segs, _ = model.transcribe(str(clip), word_timestamps=False, vad_filter=False, language="en")
    for seg in segs:
        bits.append(seg.text.strip())
    print(f"{i:02d} {a:6.2f}-{b:6.2f}  {' '.join(bits) or '(silence)'}")
