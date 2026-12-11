"""Slice & loudnorm (-18 LUFS, 48kHz mono 32k libopus) 8 CC0 LibriVox PD human speech clips
for Episodes I-IV speakers, and verify every clip offline with faster-whisper small.en.
"""
import hashlib
import json
import re
import subprocess
from pathlib import Path
import numpy as np
from faster_whisper import WhisperModel

HERE = Path(__file__).resolve().parent
SRC = HERE / "_src"
OUT = HERE / "voice"

CLIPS = [
    {
        "speaker": "posidonius",
        "id": "will",
        "board": "k1",
        "donor": "epictetus",
        "start": 84.88,
        "end": 86.54,
        "text": "You will do nothing against your will.",
        "librivox": "https://librivox.org/the-enchiridion-by-epictetus-tr-elizabeth-carter/",
        "archive": "https://www.archive.org/details/enchiridion_librivox",
        "reader": "D.E. Wittkower",
        "licence": "CC0 1.0 Public Domain (LibriVox)",
        "plotReason": "Posidonius answers Damon's refusal to guard six shelves alone by affirming Stoic agency: choose the one door you can hold.",
    },
    {
        "speaker": "vespasian",
        "id": "desire",
        "board": "k3",
        "donor": "epictetus",
        "start": 201.74,
        "end": 204.64,
        "text": "But for the present, totally suppress desire.",
        "librivox": "https://librivox.org/the-enchiridion-by-epictetus-tr-elizabeth-carter/",
        "archive": "https://www.archive.org/details/enchiridion_librivox",
        "reader": "D.E. Wittkower",
        "licence": "CC0 1.0 Public Domain (LibriVox)",
        "plotReason": "Vespasian cuts off Phoebus's pitch to burn the hoist plans with a dry Stoic jab at the freedman's appetite for control.",
    },
    {
        "speaker": "hypatia",
        "id": "modify",
        "board": "k4",
        "donor": "suntzu_f",
        "start": 195.12,
        "end": 198.84,
        "text": "According as circumstances are favorable, one should modify one's plans.",
        "librivox": "https://librivox.org/the-art-of-war-by-sun-tzu/",
        "archive": "https://www.archive.org/details/art_of_war_librivox",
        "reader": "Moira Fogarty",
        "licence": "CC0 1.0 Public Domain (LibriVox)",
        "plotReason": "Hypatia explains why they must abandon the Serapeum colonnade and hide the scrolls under the rye instead of fighting the mob head-on.",
    },
    {
        "speaker": "isidora",
        "id": "deception",
        "board": "k4",
        "donor": "suntzu_f",
        "start": 199.88,
        "end": 202.42,
        "text": "All warfare is based on deception.",
        "librivox": "https://librivox.org/the-art-of-war-by-sun-tzu/",
        "archive": "https://www.archive.org/details/art_of_war_librivox",
        "reader": "Moira Fogarty",
        "licence": "CC0 1.0 Public Domain (LibriVox)",
        "plotReason": "Isidora justifies hiding Archimedes and Hipparchus under rye loaves so Phoebus's torchbearers walk right past the bakery cellar.",
    },
    {
        "speaker": "soraya",
        "id": "dismissed",
        "board": "k18",
        "donor": "suntzu_f",
        "start": 184.64,
        "end": 186.22,
        "text": "Let such a one be dismissed.",
        "librivox": "https://librivox.org/the-art-of-war-by-sun-tzu/",
        "archive": "https://www.archive.org/details/art_of_war_librivox",
        "reader": "Moira Fogarty",
        "licence": "CC0 1.0 Public Domain (LibriVox)",
        "plotReason": "Soraya rejects the household accountant's attempt to classify Ahmad's self-playing flute barrel as a meltable toy.",
    },
    {
        "speaker": "susong",
        "id": "victorious",
        "board": "k20",
        "donor": "suntzu_m",
        "start": 177.56,
        "end": 179.98,
        "text": "He who knows them will be victorious.",
        "librivox": "https://librivox.org/the-art-of-war-by-sun-tzu-2/",
        "archive": "https://www.archive.org/details/art_war_ps_librivox",
        "reader": "Paul Sze",
        "licence": "CC0 1.0 Public Domain (LibriVox)",
        "plotReason": "Su Song defends publishing the tower's engineering manual ahead of construction so its escapement principles outlive any siege.",
    },
    {
        "speaker": "han",
        "id": "fail",
        "board": "k5",
        "donor": "suntzu_m",
        "start": 181.02,
        "end": 183.44,
        "text": "He who knows them not will fail.",
        "librivox": "https://librivox.org/the-art-of-war-by-sun-tzu-2/",
        "archive": "https://www.archive.org/details/art_war_ps_librivox",
        "reader": "Paul Sze",
        "licence": "CC0 1.0 Public Domain (LibriVox)",
        "plotReason": "Han predicts the invaders hauling off the bronze tower will be unable to reassemble the Cosmic Engine without the copied escapement drawings.",
    },
    {
        "speaker": "zaynab",
        "id": "command",
        "board": "k6",
        "donor": "suntzu_f",
        "start": 176.44,
        "end": 178.78,
        "text": "Let such a one be retained in command.",
        "librivox": "https://librivox.org/the-art-of-war-by-sun-tzu/",
        "archive": "https://www.archive.org/details/art_of_war_librivox",
        "reader": "Moira Fogarty",
        "licence": "CC0 1.0 Public Domain (LibriVox)",
        "plotReason": "Zaynab endorses Al-Tusi staying inside Hulagu's observatory service long enough to route the real treatises to Maragheh while decoys float down the Tigris.",
    },
]


def words(t):
    return re.findall(r"[a-z]+", t.lower())


def main():
    model = WhisperModel("small.en", device="cpu", compute_type="int8", cpu_threads=4, local_files_only=True)
    results = []
    for c in CLIPS:
        sp_dir = OUT / c["speaker"]
        sp_dir.mkdir(parents=True, exist_ok=True)
        dst = sp_dir / f"{c['id']}.opus"
        mp3 = SRC / f"{c['donor']}.mp3"
        dur = c["end"] - c["start"]
        flt = f"atrim={c['start']}:{c['end']},asetpts=PTS-STARTPTS,afade=in:d=0.008,afade=out:st={dur-0.012:.3f}:d=0.012,loudnorm=I=-18:TP=-1.5:LRA=7"
        subprocess.run([
            "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
            "-i", str(mp3), "-af", flt,
            "-ac", "1", "-ar", "48000", "-c:a", "libopus", "-b:a", "32k", "-application", "voip",
            str(dst),
        ], check=True)
        raw = subprocess.check_output(["ffmpeg", "-loglevel", "error", "-i", str(dst), "-ac", "1", "-ar", "16000", "-f", "f32le", "-"])
        samples = np.frombuffer(raw, dtype=np.float32)
        segs, _ = model.transcribe(np.pad(samples, (3200, 8000)), language="en", temperature=0, beam_size=5, vad_filter=False, condition_on_previous_text=False)
        heard = " ".join(s.text.strip() for s in segs).strip()
        ok = words(heard) == words(c["text"])
        row = {
            **c,
            "file": f"voice/{c['speaker']}/{c['id']}.opus",
            "seconds": round(len(samples) / 16000, 3),
            "bytes": dst.stat().st_size,
            "sha256": hashlib.sha256(dst.read_bytes()).hexdigest(),
            "heard": heard,
            "match": ok,
        }
        results.append(row)
        print(f"{c['speaker']}/{c['id']} ({row['seconds']}s) | heard={heard!r} | match={ok}", flush=True)
    (HERE / "manifest-i-iv.json").write_text(json.dumps(results, indent=2) + "\n", encoding="utf-8")
    passed = sum(1 for r in results if r["match"])
    print(f"PD-VOICE SUMMARY: {passed}/{len(results)} Whisper match=True")
    return 0 if passed == len(results) else 1


if __name__ == "__main__":
    raise SystemExit(main())
