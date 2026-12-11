"""Sentence atoms from Claudia's live clips (Douglas's Suno renders): word timestamps per clip."""
import json, subprocess, glob, os
import numpy as np
from pathlib import Path
from faster_whisper import WhisperModel
ROOT = Path(__file__).resolve().parents[3]
SR = 16000
def dec(p):
    return np.frombuffer(subprocess.check_output(["ffmpeg", "-loglevel", "error", "-i", str(p), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"]), dtype=np.float32)
wm = WhisperModel("small.en", device="cpu", compute_type="int8", cpu_threads=4, local_files_only=True)
out = {}
for f in sorted(glob.glob(str(ROOT / "live/assets/voice/claudia/*.opus"))):
    x = dec(f); pad = 3200
    segs, _ = wm.transcribe(np.pad(x, (pad, 8000)), language="en", beam_size=5, word_timestamps=True, vad_filter=False, condition_on_previous_text=False)
    words = [[round(w.start - pad / SR, 3), round(w.end - pad / SR, 3), w.word.strip()] for s in segs for w in (s.words or [])]
    out[Path(f).stem] = {"dur": round(len(x) / SR, 3), "text": " ".join(w[2] for w in words), "words": words}
(Path(__file__).parent / "claudia_atoms.json").write_text(json.dumps(out, indent=1), encoding="utf-8")
print("ATOMS", len(out))
