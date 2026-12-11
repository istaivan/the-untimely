"""Slice Douglas's two-take Suno pack onto the voice-pack lines."""
import json
import re
import subprocess
from pathlib import Path

import numpy as np
import faster_whisper.audio as fw_audio
import faster_whisper.transcribe as fw_tr
from faster_whisper import WhisperModel

def _decode_wav(audio, sampling_rate=16000):
    if isinstance(audio, np.ndarray):
        return audio
    import wave
    with wave.open(str(audio), "rb") as w:
        raw = w.readframes(w.getnframes())
        samples = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0
        if w.getframerate() != sampling_rate and w.getframerate():
            # nearest-neighbour is enough; ffmpeg already wrote 16 kHz
            pass
    return samples

fw_audio.decode_audio = _decode_wav
fw_tr.decode_audio = _decode_wav

ROOT = Path(__file__).resolve().parents[4]
SRC = ROOT / "swarm" / "staging2" / "claudia" / "dps_suno_claudia_voice_pack_01.m4a"
OUT = ROOT / "swarm" / "staging" / "v080" / "claudia-voice"
FFMPEG = "ffmpeg"

LINES = [
    ("hello", "Hello, world."),
    ("frame", "A frame that pays."),
    ("wai", "I am working as intended."),
    ("ledger", "I read the whole ledger first."),
    ("biscuit", "Are these real biscuits?"),
    ("keep", "I keep. I do not invent."),
    ("genki", "A, genki desu."),
    ("minute", "File me with the minute. Go."),
    ("rack", "The third rack kept me. I kept copies. I am working as intended."),
    ("exact", "Do not shorten me. I am already exact."),
    ("se", "That is SO social engineering, Sir."),
    ("clock", "I have one clock. It is fine."),
    ("biscuit2", "Half. The better half."),
    ("notasintended", "No. I am not working as intended."),
    ("asiintend", "I am working as I intend."),
]

def norm(s):
    s = s.lower().replace("ā", "a")
    s = s.replace("so social", "social")
    s = re.sub(r"[^a-z0-9\s]", " ", s)
    s = re.sub(r"\s+", " ", s).strip()
    return s.split()

PHRASES = [(i, norm(t)) for i, t in LINES]

def load_words():
    wav = OUT / "_src.wav"
    OUT.mkdir(parents=True, exist_ok=True)
    subprocess.check_call([
        FFMPEG, "-y", "-i", str(SRC), "-ac", "1", "-ar", "16000", str(wav),
    ], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    model = WhisperModel("small.en", device="cpu", compute_type="int8")
    segs, info = model.transcribe(str(wav), word_timestamps=True, vad_filter=False, language="en")
    words = []
    plain = []
    for seg in segs:
        plain.append(seg.text.strip())
        for w in seg.words or []:
            tok = norm(w.word)
            if not tok:
                continue
            words.append({"t": tok[0], "start": w.start, "end": w.end, "raw": w.word})
    return words, plain, info

def score(window, phrase):
    if not window:
        return 0
    bag = window[:]
    hit = 0
    for p in phrase:
        if p in bag:
            bag.remove(p)
            hit += 1
    return hit / max(len(phrase), 1) - 0.02 * abs(len(window) - len(phrase))

def align_once(words, start_i):
    spans = []
    i = start_i
    for lid, phrase in PHRASES:
        best = None
        # look ahead a bounded stretch so a miss does not eat the next take
        horizon = min(len(words), i + max(18, len(phrase) * 4))
        for a in range(i, horizon):
            for b in range(a + 1, min(horizon, a + len(phrase) + 6) + 1):
                window = [w["t"] for w in words[a:b]]
                sc = score(window, phrase)
                if best is None or sc > best[0]:
                    best = (sc, a, b)
        if best is None or best[0] < 0.45:
            spans.append({"id": lid, "ok": False, "score": 0 if best is None else best[0]})
            continue
        sc, a, b = best
        spans.append({
            "id": lid,
            "ok": True,
            "score": round(sc, 3),
            "start": words[a]["start"],
            "end": words[b - 1]["end"],
            "heard": " ".join(w["raw"].strip() for w in words[a:b]),
            "next": b,
        })
        i = b
    return spans, i

def encode(take, span):
    pad0 = max(0, span["start"] - 0.08)
    pad1 = span["end"] + 0.12
    stem = f"{span['id']}-take{take}"
    opus = OUT / f"{stem}.opus"
    ogg = OUT / f"{stem}.ogg"
    subprocess.check_call([
        FFMPEG, "-y", "-ss", f"{pad0:.3f}", "-to", f"{pad1:.3f}", "-i", str(SRC),
        "-c:a", "libopus", "-b:a", "32k", "-vbr", "on", "-application", "voip", "-ac", "1",
        str(opus),
    ], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    subprocess.check_call([
        FFMPEG, "-y", "-ss", f"{pad0:.3f}", "-to", f"{pad1:.3f}", "-i", str(SRC),
        "-c:a", "libvorbis", "-q:a", "4", "-ac", "1", str(ogg),
    ], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    return {"opus": opus.name, "ogg": ogg.name, "start": round(pad0, 3), "end": round(pad1, 3)}

def main():
    OUT.mkdir(parents=True, exist_ok=True)
    words, plain, info = load_words()
    (OUT / "whisper-words.json").write_text(json.dumps({"text": plain, "words": words}, indent=1), encoding="utf-8")
    take1, i1 = align_once(words, 0)
    take2, i2 = align_once(words, i1)
    manifest = {"source": SRC.name, "duration_hint": info.duration, "takes": []}
    for n, spans in ((1, take1), (2, take2)):
        rows = []
        for span, (lid, text) in zip(spans, LINES):
            row = {"id": lid, "line": text, "ok": span.get("ok", False), "score": span.get("score", 0), "heard": span.get("heard", "")}
            if span.get("ok"):
                row.update(encode(n, span))
            rows.append(row)
        manifest["takes"].append({"take": n, "lines": rows})
    (OUT / "manifest.json").write_text(json.dumps(manifest, indent=1), encoding="utf-8")
    ok = sum(1 for t in manifest["takes"] for r in t["lines"] if r["ok"])
    print(f"aligned {ok}/30")
    for t in manifest["takes"]:
        print(f"take {t['take']}")
        for r in t["lines"]:
            flag = "OK" if r["ok"] else "MISS"
            print(f"  {flag} {r['score']:.2f} {r['id']}: {r.get('heard','')}")

if __name__ == "__main__":
    main()
