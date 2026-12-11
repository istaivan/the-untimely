"""v1.10: transcribe CC0 LibriVox carriers for Jonathan (Nick Bulka, Three Men in a Boat v3) with word timestamps.
usage: python -B transcribe_carrier.py out.json file1.mp3 ..."""
import json, subprocess, sys, time
import numpy as np
from pathlib import Path
from faster_whisper import WhisperModel
HERE = Path(__file__).resolve().parent
SR = 16000
def dec(p):
    raw = subprocess.check_output(["ffmpeg", "-loglevel", "error", "-i", str(p), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"])
    return np.frombuffer(raw, dtype=np.float32)
try:
    wm = WhisperModel("small.en", device="cuda", compute_type="float16", local_files_only=True); dev = "cuda"
    list(wm.transcribe(np.random.randn(SR * 2).astype(np.float32) * 0.01, language="en")[0])
except Exception as e:
    print("cuda unavailable:", str(e)[:120]); wm = WhisperModel("small.en", device="cpu", compute_type="int8", cpu_threads=6, local_files_only=True); dev = "cpu"
print("device", dev, flush=True)
OUTF = sys.argv[1]
out = {}
for f in sys.argv[2:]:
    t = time.time(); x = dec(HERE / "_src" / f)
    segs, _ = wm.transcribe(x, language="en", beam_size=5, word_timestamps=True, vad_filter=False, condition_on_previous_text=True)
    rows = []
    for s in segs:
        rows.append({"start": round(s.start, 2), "end": round(s.end, 2), "text": s.text.strip(),
                     "words": [[round(w.start, 2), round(w.end, 2), w.word] for w in (s.words or [])]})
    out[f] = rows
    (HERE / OUTF).write_text(json.dumps(out, indent=0), encoding="utf-8")
    print(f"{f}: {len(rows)} segments, {len(x)/SR/60:.1f} min audio in {time.time()-t:.0f}s", flush=True)
print("TRANSCRIBE DONE")
