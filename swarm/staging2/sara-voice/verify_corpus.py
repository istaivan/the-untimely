"""Independent ship gate: re-transcribe every candidate clip and word-match
against its on-screen text, normalizing only recognizer spellings of the
same sound (homophones, numerals, hyphenation). Anything else fails."""
import json
import re
import subprocess
from pathlib import Path
import numpy as np
from faster_whisper import WhisperModel

HERE = Path(__file__).resolve().parent
HOMOPHONES = {"council": "counsel", "hearkens": "harkens", "levee": "levy",
              "armour": "armor", "male": "mail", "fane": "feign"}
NUMBERS = {"20": "twenty", "100": "hundred", "1000": "thousand", "100000": "hundred thousand"}


MERGES = {"cartload": "cart load", "breastplates": "breast plates"}


def words(text):
    text = text.lower().replace(",", "")
    out = []
    for tok in re.findall(r"[a-z0-9]+", text):
        tok = NUMBERS.get(tok, tok)
        tok = MERGES.get(tok, tok)
        for part in tok.split():
            out.append(HOMOPHONES.get(part, part))
    # recognizer numeral forms drop the article: "of 100,000 men" == "of a hundred thousand men"
    return [w for i, w in enumerate(out)
            if not (w == "a" and i + 1 < len(out) and out[i + 1] in ("hundred", "thousand"))]


def main():
    man = json.loads((HERE / "corpus_manifest.json").read_text(encoding="utf-8"))
    model = WhisperModel("small.en", device="cpu", compute_type="int8", cpu_threads=4,
                         local_files_only=True)
    rows = {}
    for rec in man:
        p = HERE / "clips" / f"{rec['id']}.opus"
        if not p.exists():
            continue
        raw = subprocess.check_output(["ffmpeg", "-loglevel", "error", "-i", str(p),
                                       "-ac", "1", "-ar", "16000", "-f", "f32le", "-"])
        samples = np.frombuffer(raw, dtype=np.float32)
        segs, _ = model.transcribe(np.pad(samples, (3200, 8000)), language="en",
                                   temperature=0, beam_size=5, vad_filter=False,
                                   condition_on_previous_text=False)
        heard = " ".join(s.text.strip() for s in segs).strip()
        rows[rec["id"]] = {"text": rec["text"], "heard": heard,
                           "seconds": round(len(samples) / 16000, 3),
                           "match": words(heard) == words(rec["text"])}
        print(f"{rec['id']} match={rows[rec['id']]['match']} heard={heard!r}", flush=True)
    (HERE / "verify.json").write_text(json.dumps(rows, indent=1), encoding="utf-8")
    ok = [r for r in rows.values() if r["match"]]
    print(f"VERIFY {len(ok)}/{len(rows)} match · {sum(r['seconds'] for r in ok):.1f}s")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
