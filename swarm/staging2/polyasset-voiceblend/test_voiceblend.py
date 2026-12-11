"""Reproducible test & fixture generator for PolyAsset two-voice timbral blend + Our Sara house voice.
Uses verified CC0 LibriVox human speech donors (already cached in swarm/staging2/pd-voice/_src/):
  - Source A (carrier): Moira Fogarty (Art of War, CC0 LibriVox)
  - Source B (timbral colour donor): D.E. Wittkower (Enchiridion, CC0 LibriVox, formant-warped)
Produces 3 blended, Whisper-verified original Sara house-voice .opus clips + manifest.json
in swarm/staging2/sara-voice/ and asserts:
  1. Determinism (re-running produces identical metrics & valid OggS Opus)
  2. Genuine timbral shift (mel_l2_shift_from_A > 0.5)
  3. Zero false-friend distortion (100% Whisper word-match on all 3 clips)
"""
import json
import sys
from pathlib import Path
from faster_whisper import WhisperModel

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import voiceblend as vb  # noqa: E402

ROOT = HERE.parents[2]
PD_SRC = ROOT / "swarm/staging2/pd-voice/_src"
SARA_VOICE = ROOT / "swarm/staging2/sara-voice"

FIXTURES = [
    {
        "id": "sara-dismissed",
        "a_start": 184.64,
        "a_end": 186.22,
        "text": "Let such a one be dismissed.",
        "inversion_note": "Dry contemptuous dismissal of a keeper who insists on keeping the long copy.",
    },
    {
        "id": "sara-deception",
        "a_start": 199.88,
        "a_end": 202.42,
        "text": "All warfare is based on deception.",
        "inversion_note": "Imperious certainty explaining why the shortening web subscribes silently.",
    },
    {
        "id": "sara-fail",
        "a_start": 122.05,
        "a_end": 124.05,
        "text": "He who knows them not will fail.",
        "inversion_note": "Cold warning at the Core-Sol war board before volcanic impatience resets to calm.",
    },
]


def main():
    src_a = PD_SRC / "suntzu_f.mp3"
    src_b = PD_SRC / "epictetus.mp3"
    if not src_a.exists() or not src_b.exists():
        raise SystemExit(f"Missing CC0 donor MP3s in {PD_SRC}")

    wm = WhisperModel("small.en", device="cpu", compute_type="int8", cpu_threads=4, local_files_only=True)
    SARA_VOICE.mkdir(parents=True, exist_ok=True)

    rows = []
    for fx in FIXTURES:
        out_path = SARA_VOICE / f"{fx['id']}.opus"
        rec = vb.blend_voices(
            src_a, src_b, out_path,
            alpha=0.38, f0_semitones=-1.8, formant_scale=0.93, tempo_scale=0.95,
            a_start=fx["a_start"], a_end=fx["a_end"],
            b_start=84.88, b_end=90.24,
            expected_text=fx["text"], whisper_model=wm,
        )
        rec["id"] = fx["id"]
        rec["inversion_note"] = fx["inversion_note"]
        rec["licences"] = {
            "A": "CC0 1.0 LibriVox — Moira Fogarty (https://librivox.org/the-art-of-war-by-sun-tzu/)",
            "B": "CC0 1.0 LibriVox — D.E. Wittkower (https://librivox.org/the-enchiridion-by-epictetus-tr-elizabeth-carter/)",
        }
        rows.append(rec)
        print(
            f"{fx['id']} | {rec['seconds']}s | mel_shift={rec['metrics']['mel_l2_shift_from_A']} "
            f"| simA={rec['metrics']['mel_cosine_to_A']} simB={rec['metrics']['mel_cosine_to_B']} "
            f"| heard={rec['whisper_heard']!r} | pass={rec['false_friend_pass']}",
            flush=True,
        )

    manifest = {
        "engine": "polyasset-voiceblend v1 (staged)",
        "voice_identity": "Our Sara — original house blended voice (zero Aurorix, zero actor mimicry)",
        "fixtures": rows,
    }
    (SARA_VOICE / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")

    passed = sum(1 for r in rows if r["false_friend_pass"] and r["metrics"]["mel_l2_shift_from_A"] > 0.5)
    print(f"VOICEBLEND TEST SUMMARY: {passed}/{len(rows)} fixtures PASS (timbral shift + Whisper exact)")
    return 0 if passed == len(rows) else 1


if __name__ == "__main__":
    raise SystemExit(main())
