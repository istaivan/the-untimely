"""Word times and silences for Jonathan's two-pass Suno pack. Does not cut."""
import json
import subprocess
from pathlib import Path

import numpy as np
import faster_whisper.audio as fw_audio
import faster_whisper.transcribe as fw_tr
from faster_whisper import WhisperModel

HERE = Path(__file__).resolve().parent
SRC = HERE / "dps_jonathan_evercookie_suno_pack_01.m4a"
WAV = HERE / "_src.wav"


def _decode_wav(audio, sampling_rate=16000):
    if isinstance(audio, np.ndarray):
        return audio
    import wave
    with wave.open(str(audio), "rb") as w:
        raw = w.readframes(w.getnframes())
        samples = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0
    return samples


fw_audio.decode_audio = _decode_wav
fw_tr.decode_audio = _decode_wav

subprocess.check_call(
    ["ffmpeg", "-y", "-i", str(SRC), "-ac", "1", "-ar", "16000", str(WAV)],
    stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
)
model = WhisperModel("small.en", device="cpu", compute_type="int8")
segs, info = model.transcribe(str(WAV), word_timestamps=True, vad_filter=False, language="en")
words = []
for seg in segs:
    for w in seg.words or []:
        words.append({"t": w.word.strip(), "start": round(w.start, 3), "end": round(w.end, 3)})
(HERE / "whisper-words.json").write_text(json.dumps(words, indent=1), encoding="utf-8")
print("words", len(words), "duration", round(info.duration, 2))
for w in words:
    print(f"{w['start']:7.2f}-{w['end']:7.2f} {w['t']}")
print("--- silence ---")
subprocess.check_call([
    "ffmpeg", "-i", str(WAV), "-af", "silencedetect=noise=-35dB:d=0.25", "-f", "null", "-",
])
