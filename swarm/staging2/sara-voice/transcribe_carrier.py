"""Transcribe the CC0 Fogarty Sun Tzu carrier with segment timestamps (offline)."""
import json
import subprocess
from pathlib import Path
import numpy as np
from faster_whisper import WhisperModel

import sys
HERE = Path(__file__).resolve().parent
SRC = Path(sys.argv[1]) if len(sys.argv) > 1 else HERE.parent / "pd-voice" / "_src" / "suntzu_f.mp3"
raw = subprocess.check_output(["ffmpeg", "-loglevel", "error", "-i", str(SRC),
                               "-ac", "1", "-ar", "16000", "-f", "f32le", "-"])
samples = np.frombuffer(raw, dtype=np.float32)
model = WhisperModel("small.en", device="cpu", compute_type="int8", cpu_threads=4,
                     local_files_only=True)
segments, info = model.transcribe(samples, language="en", temperature=0, beam_size=5,
                                  vad_filter=False, condition_on_previous_text=False)
rows = [{"start": round(s.start, 2), "end": round(s.end, 2), "text": s.text.strip()}
        for s in segments]
out = Path(sys.argv[2]) if len(sys.argv) > 2 else HERE / "carrier_segments.json"
out.write_text(json.dumps({"source": SRC.name, "duration": info.duration, "segments": rows},
                          indent=1), encoding="utf-8")
print(f"segments={len(rows)} duration={info.duration:.1f}s -> {out}")
