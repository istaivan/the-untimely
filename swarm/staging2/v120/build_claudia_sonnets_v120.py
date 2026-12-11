"""v1.20: Build 10 Shakespearean Sonnets in Claudia's EXACT PRECISE TIMBRE.
Donor: CC0 1.0 Public Domain LibriVox 'The Sonnets' by William Shakespeare, read by Elizabeth Klett
(https://archive.org/details/sonnets_etk_librivox).
Timbre B: Claudia's own Suno master (swarm/staging3-claude-v095/voice/_claudia/timbre.wav).
Blend law: claudia_vb.blend_voices_clamp (alpha=0.90, clamp=1.4, -18 LUFS, 48 kHz mono 32k libopus).
All 10 Sonnets are specifically chosen for THE UNTIMELY's theme (Time, Copies, Ink, Preservation):
  18, 19, 55, 60, 63, 64, 65, 81, 107, 116.
"""
import json
import re
import subprocess
import sys
import urllib.request
from pathlib import Path
import numpy as np

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
sys.path.insert(0, str(ROOT / "swarm" / "staging3-claude-v095" / "voice"))
import claudia_vb

SRC_DIR = HERE / "sonnets" / "_src"
SRC_DIR.mkdir(parents=True, exist_ok=True)
OUT_DIR = ROOT / "live" / "assets" / "voice" / "claudia"
MANIFEST_OUT = HERE / "sonnets" / "manifest-sonnets-v120.json"
TIMBRE_B = ROOT / "swarm" / "staging3-claude-v095" / "voice" / "_claudia" / "timbre.wav"

CHAPTERS = {
    2:  "sonnets_02_shakespeare_64kb.mp3",
    6:  "sonnets_06_shakespeare_64kb.mp3",
    7:  "sonnets_07_shakespeare_64kb.mp3",
    9:  "sonnets_09_shakespeare_64kb.mp3",
    11: "sonnets_11_shakespeare_64kb.mp3",
    12: "sonnets_12_shakespeare_64kb.mp3",
}

# (sonnet_num, chapter_num, search_phrase_start_regex, search_phrase_end_regex, fallback_len_sec)
TARGETS = [
    (18,  2,  r"shall i compare thee",          r"temperate|rough winds|short a date"),
    (19,  2,  r"devouring time",                r"her own sweet brood|fleet-footed time"),
    (55,  6,  r"not marble.*gilded monuments",  r"powerful rhyme|unswept stone"),
    (60,  6,  r"like as the waves",             r"hasten to their end|sequent toil"),
    (63,  7,  r"his beauty shall in these black lines", r"still green|in them"),
    (64,  7,  r"when i have seen by time",      r"outworn buried age|brass eternal"),
    (65,  7,  r"since brass.*nor stone",        r"sad mortality|action is no stronger"),
    (81,  9,  r"your name from hence",          r"immortal life|each common grave|live.*my pen"),
    (107, 11, r"not mine own fears",            r"things to come|supposed forfeit"),
    (116, 12, r"let me not to the marriage",    r"admit impediments|alteration finds"),
]

# 1. Download the 6 CC0 LibriVox Elizabeth Klett MP3s
for ch, fname in CHAPTERS.items():
    dst = SRC_DIR / fname
    if not dst.exists() or dst.stat().st_size < 10000:
        url = f"https://archive.org/download/sonnets_etk_librivox/{fname}"
        print(f"Downloading {fname} ...")
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        dst.write_bytes(urllib.request.urlopen(req, timeout=60).read())

# 2. Transcribe each chapter once with faster-whisper small.en to locate exact sonnet spans
from faster_whisper import WhisperModel
model = WhisperModel("small.en", device="cpu", compute_type="int8")

def load_16k_mono(path: Path) -> np.ndarray:
    raw = subprocess.run(
        ["ffmpeg", "-hide_banner", "-loglevel", "error", "-i", str(path), "-f", "f32le", "-ac", "1", "-ar", "16000", "pipe:1"],
        check=True, capture_output=True
    ).stdout
    return np.frombuffer(raw, dtype=np.float32)

chapter_segs = {}
for ch, fname in CHAPTERS.items():
    cache = SRC_DIR / f"ch{ch}_segs.json"
    if cache.exists():
        chapter_segs[ch] = json.loads(cache.read_text(encoding="utf-8"))
        continue
    print(f"Transcribing chapter {ch} ({fname}) ...")
    audio = load_16k_mono(SRC_DIR / fname)
    segs_raw, _ = model.transcribe(audio, beam_size=3, vad_filter=True)
    segs = [{"start": round(s.start, 3), "end": round(s.end, 3), "text": s.text.strip()} for s in segs_raw]
    cache.write_text(json.dumps(segs, indent=2), encoding="utf-8")
    chapter_segs[ch] = segs

# 3. Extract and blend each of the 10 Sonnets into Claudia's exact precise timbre
manifest = []
for snum, ch, pat_start, pat_end in TARGETS:
    segs = chapter_segs[ch]
    start_idx = None
    for i, s in enumerate(segs):
        if re.search(pat_start, s["text"], re.I):
            start_idx = i
            break
    if start_idx is None:
        raise RuntimeError(f"Could not find Sonnet {snum} in chapter {ch}")
    # Take 2-3 crisp consecutive segments (~6-11 seconds)
    end_idx = start_idx
    total_dur = segs[start_idx]["end"] - segs[start_idx]["start"]
    while end_idx + 1 < len(segs) and total_dur < 6.5:
        end_idx += 1
        total_dur = segs[end_idx]["end"] - segs[start_idx]["start"]
        if re.search(pat_end, segs[end_idx]["text"], re.I) and total_dur >= 4.2:
            break
    t0 = max(0.0, segs[start_idx]["start"] - 0.05)
    t1 = segs[end_idx]["end"] + 0.08
    text = " ".join(segs[k]["text"] for k in range(start_idx, end_idx + 1)).strip()

    clip_id = f"sonnet-{snum}"
    out_opus = OUT_DIR / f"{clip_id}.opus"
    src_mp3 = SRC_DIR / CHAPTERS[ch]
    print(f"Blending {clip_id} ({t0:.2f}-{t1:.2f}s): {text}")
    res = claudia_vb.blend_voices_clamp(
        src_a=src_mp3,
        src_b=TIMBRE_B,
        out_opus=out_opus,
        alpha=0.90,
        f0_semitones=0.0,
        formant_scale=1.0,
        tempo_scale=0.98,
        a_start=t0,
        a_end=t1,
        clamp=1.4,
    )
    manifest.append({
        "sonnet": snum,
        "id": clip_id,
        "file": f"live/assets/voice/claudia/{clip_id}.opus",
        "donor": "sonnets_etk_librivox (Elizabeth Klett, CC0 1.0 Public Domain)",
        "chapter": CHAPTERS[ch],
        "span": [round(t0, 3), round(t1, 3)],
        "text": text,
        "bytes": out_opus.stat().st_size,
    })

MANIFEST_OUT.write_text(json.dumps(manifest, indent=2), encoding="utf-8")
print(f"CLAUDIA SONNETS v1.20 OK: {len(manifest)}/10 Sonnets blended into Claudia's exact timbre -> {MANIFEST_OUT}")
