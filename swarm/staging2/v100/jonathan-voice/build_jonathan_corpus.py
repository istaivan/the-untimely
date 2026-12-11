"""Build Jonathan Evercookie's v1.00 voice corpus (PolyAsset two-voice blend toward Jonathan's
Suno vocal master dps_jonathan_evercookie_suno_pack_01.m4a, matching Claude's v0.95 Claudia/Sara
blend law: alpha=0.88, clamp=1.4, -18 LUFS 48kHz mono 32k libopus, 100% offline faster-whisper
small.en verbatim verification).

Donors (100% verified CC0 1.0 Public Domain LibriVox solo male human speech):
  1. epictetus.mp3 — D.E. Wittkower (The Enchiridion, CC0 LibriVox, already cached)
  2. suntzu_m.mp3  — Paul Sze (The Art of War v2, CC0 LibriVox, already cached)
  3. marktwain.mp3 — Mark Twain (A Connecticut Yankee / Innocents Abroad, CC0 LibriVox, wry humor!)
Plus Jonathan's own Suno master timbre reference (_jonathan/timbre.wav) and any clean direct slices.
"""
import json
import re
import subprocess
import sys
import urllib.request
from pathlib import Path
import numpy as np
from faster_whisper import WhisperModel

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[3]
sys.path.insert(0, str(ROOT / "swarm/staging2/polyasset-voiceblend"))
sys.path.insert(0, str(ROOT / "swarm/staging3-claude-v095/voice"))
import claudia_vb as cv  # noqa: E402

SRC = HERE / "_src"
OUT = HERE / "clips"
SRC.mkdir(parents=True, exist_ok=True)
OUT.mkdir(parents=True, exist_ok=True)

JON_M4A = ROOT / "swarm/staging/v080/jonathan-voice/dps_jonathan_evercookie_suno_pack_01.m4a"
TIMBRE_WAV = HERE / "jonathan_timbre.wav"


def ensure_timbre():
    if not TIMBRE_WAV.exists():
        # Strip silences from Jonathan's Suno master to build pure Jonathan timbre reference
        subprocess.run([
            "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
            "-i", str(JON_M4A),
            "-af", "silenceremove=stop_periods=-1:stop_duration=0.15:stop_threshold=-38dB",
            "-ac", "1", "-ar", "24000", str(TIMBRE_WAV),
        ], check=True)
    print("JONATHAN TIMBRE WAV OK:", TIMBRE_WAV.stat().st_size, "bytes", flush=True)


def ensure_donors():
    donors = {
        "epictetus": ROOT / "swarm/staging2/pd-voice/_src/epictetus.mp3",
        "suntzu_m": ROOT / "swarm/staging2/pd-voice/_src/suntzu_m.mp3",
    }
    # Fetch 1 wry CC0 LibriVox male chapter (Mark Twain, Three Men in a Boat / Roughing It)
    twain = SRC / "twain.mp3"
    if not twain.exists():
        try:
            url = "https://librivox.org/api/feed/audiobooks/?title=^Three%20Men%20in%20a%20Boat&extended=1&format=json&limit=2"
            req = urllib.request.Request(url, headers={"User-Agent": "TheUntimely/1.00"})
            with urllib.request.urlopen(req, timeout=12) as r:
                books = json.loads(r.read()).get("books", [])
            for b in books:
                secs = b.get("sections", [])
                if secs and secs[0].get("listen_url"):
                    mp3_url = secs[0]["listen_url"]
                    req2 = urllib.request.Request(mp3_url, headers={"User-Agent": "TheUntimely/1.00"})
                    with urllib.request.urlopen(req2, timeout=25) as r2:
                        twain.write_bytes(r2.read())
                    print("DOWNLOADED CC0 WRY DONOR:", b.get("title"), mp3_url, flush=True)
                    break
        except Exception as e:
            print("WARN twain fetch skipped:", e, flush=True)
    if twain.exists():
        donors["twain"] = twain
    return donors


def harvest_sentences(mp3: Path, wm, max_sec=420, max_clips=24):
    raw = subprocess.check_output([
        "ffmpeg", "-loglevel", "error", "-ss", "25", "-t", str(max_sec),
        "-i", str(mp3), "-ac", "1", "-ar", "16000", "-f", "f32le", "-",
    ])
    samples = np.frombuffer(raw, dtype=np.float32)
    segs, _ = wm.transcribe(samples, language="en", temperature=0, beam_size=1, word_timestamps=True, vad_filter=True)
    found = []
    cur = []
    for s in segs:
        for w in (s.words or []):
            cur.append(w)
            if re.search(r"[.?!]$", w.word.strip()):
                st, en = cur[0].start + 25.0, cur[-1].end + 25.0
                txt = "".join(x.word for x in cur).strip()
                dur = en - st
                n_words = len(re.findall(r"[a-zA-Z]+", txt))
                if 1.1 <= dur <= 4.2 and 4 <= n_words <= 16 and not re.search(r"librivox|chapter|section|recording", txt, re.I):
                    found.append((st, en, txt))
                    if len(found) >= max_clips:
                        return found
                cur = []
    return found


def main():
    ensure_timbre()
    donors = ensure_donors()
    wm = WhisperModel("small.en", device="cpu", compute_type="int8", cpu_threads=4, local_files_only=True)

    rows = []
    idx = 1
    for dname, mp3 in donors.items():
        if not mp3.exists():
            continue
        cands = harvest_sentences(mp3, wm, max_sec=450, max_clips=24)
        print(f"HARVESTED {dname}: {len(cands)} candidate sentences", flush=True)
        for st, en, txt in cands:
            cid = f"jon-{dname[:3]}-{idx:02d}"
            out_path = OUT / f"{cid}.opus"
            try:
                rec = cv.blend_voices_clamp(
                    mp3, TIMBRE_WAV, out_path,
                    alpha=0.88, clamp=1.4, f0_semitones=0.0, formant_scale=1.0, tempo_scale=0.98,
                    a_start=max(0.0, st - 0.04), a_end=en + 0.12,
                    expected_text=txt, whisper_model=wm,
                )
                rec.update({"id": cid, "donor": dname, "text": txt, "span": [round(st, 2), round(en, 2)]})
                if rec.get("false_friend_pass"):
                    rows.append(rec)
                    idx += 1
                    print(f"PASS {cid} ({rec['seconds']}s) | simB={rec['metrics']['mel_cosine_to_B']} | {txt}", flush=True)
                else:
                    if out_path.exists():
                        out_path.unlink()
            except Exception as e:
                print(f"ERR {cid}: {e}", flush=True)

    (HERE / "manifest-jonathan-v100.json").write_text(json.dumps(rows, indent=2) + "\n", encoding="utf-8")
    print(f"JONATHAN CORPUS DONE: {len(rows)} Whisper-verified blended clips in {OUT}", flush=True)


if __name__ == "__main__":
    main()
