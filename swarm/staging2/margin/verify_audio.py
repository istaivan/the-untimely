"""Check the finished Opus files against their captions using an offline recognizer."""
import hashlib
import json
import re
import subprocess
from pathlib import Path

import numpy as np
from faster_whisper import WhisperModel

HERE = Path(__file__).resolve().parent


def words(text):
    return re.findall(r"[a-z]+", text.lower())


def main():
    model = WhisperModel("small.en", device="cpu", compute_type="int8", cpu_threads=2,
                         local_files_only=True)
    manifest = json.loads((HERE / "composites.json").read_text(encoding="utf-8"))
    rows = {}
    for name, clip in manifest.items():
        path = HERE / "voice" / f"{name}.opus"
        raw = subprocess.check_output(["ffmpeg", "-loglevel", "error", "-i", str(path),
                                       "-ac", "1", "-ar", "16000", "-f", "f32le", "-"])
        samples = np.frombuffer(raw, dtype=np.float32)
        # Restore a little room around the tight game cues. Supply no script or hint.
        segments, _ = model.transcribe(np.pad(samples, (3200, 8000)), language="en",
                                       temperature=0, beam_size=5, vad_filter=False,
                                       condition_on_previous_text=False)
        heard = " ".join(segment.text.strip() for segment in segments).strip()
        rows[name] = {"caption": clip["text"], "heard": heard,
                      "seconds": round(len(samples) / 16000, 3),
                      "sha256": hashlib.sha256(path.read_bytes()).hexdigest(),
                      "match": words(heard) == words(clip["text"])}
        print(f"{name}  {heard}  match={rows[name]['match']}", flush=True)
    evidence = {"model": "faster-whisper small.en, local CPU int8", "clips": rows}
    (HERE / "transcripts.json").write_text(json.dumps(evidence, indent=2) + "\n", encoding="utf-8")
    return 0 if all(row["match"] for row in rows.values()) else 1


if __name__ == "__main__":
    raise SystemExit(main())
