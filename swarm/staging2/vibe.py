"""swarm/staging2/vibe.py — a vibe read of Claudia's three themes (claude, build-69).

Douglas: "use a vibe analyser of the audio to triangulate that cat-like aspect of her". This measures each
master (librosa, mono 22.05 kHz) and maps the numbers onto four cat traits with stated formulas, so anyone can
disagree with a number rather than an adjective:

  POUNCE   sudden attacks: share of onsets stronger than mean + 2 standard deviations of the onset envelope
  PROWL    soft stretches: share of frames quieter than a quarter of the loud (95th-percentile) RMS
  SWAY     rhythmic looseness: coefficient of variation of inter-onset intervals (swing, rubato)
  GLINT    brightness against warmth: median spectral centroid in Hz

It also derives the 'claudia' synth voice stanza for voices.js (instrument, pitch Hz, mouth Hz, syllable s)
from the same numbers, so her voice comes from her themes instead of from a guess.
Usage: python swarm/staging2/vibe.py  (writes swarm/staging2/vibe.json and prints a table)
"""
import json, os, sys
import numpy as np
import librosa

COBY = r"C:\Users\exede\OneDrive\Desktop\SoundCloud tracks\320 for COBY"
TRACKS = [
    ("0772", "Into The Mousy Girls", "DoDeka", "0772_Doug Stoothoff_Into The Mousy Girls.mp3", "intro theme (k31)"),
    ("0790", "Your Surface Reasons Are Hilarious", "TreDeka", "0790_Doug Stoothoff_Your Surface Reasons Are Hilarious.mp3", "sleuth theme (mid-game)"),
    ("0785", "Raw-Dogging The Transactionalism", "TreDeka", "0785_Doug Stoothoff_Raw-Dogging The Transactionalism.mp3", "the chair (k39)"),
]


def read(path):
    y, sr = librosa.load(path, sr=22050, mono=True)
    hop = 512
    rms = librosa.feature.rms(y=y, hop_length=hop)[0]
    env = librosa.onset.onset_strength(y=y, sr=sr, hop_length=hop)
    onsets = librosa.onset.onset_detect(onset_envelope=env, sr=sr, hop_length=hop, units="time")
    tempo = float(np.atleast_1d(librosa.beat.beat_track(onset_envelope=env, sr=sr, hop_length=hop)[0])[0])
    cent = librosa.feature.spectral_centroid(y=y, sr=sr, hop_length=hop)[0]
    chroma = librosa.feature.chroma_cqt(y=y, sr=sr, hop_length=hop).mean(axis=1)
    keys = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"]
    ioi = np.diff(onsets) if len(onsets) > 2 else np.array([1.0])
    strengths = env[librosa.time_to_frames(onsets, sr=sr, hop_length=hop).clip(0, len(env) - 1)] if len(onsets) else np.array([0.0])
    dur = len(y) / sr
    return {
        "seconds": round(dur, 1),
        "tempo_bpm": round(tempo, 1),
        "onsets_per_s": round(len(onsets) / dur, 2),
        "pounce": round(float((strengths > env.mean() + 2 * env.std()).mean()), 3),
        "prowl": round(float((rms < 0.25 * np.percentile(rms, 95)).mean()), 3),
        "sway": round(float(np.std(ioi) / max(np.mean(ioi), 1e-6)), 3),
        "glint_hz": round(float(np.median(cent)), 0),
        "dynamics_db": round(float(20 * np.log10(np.percentile(rms, 95) / max(np.percentile(rms, 10), 1e-9))), 1),
        "tonal_centre": keys[int(np.argmax(chroma))],
    }


def main():
    out = []
    for cat, title, album, fn, role in TRACKS:
        p = os.path.join(COBY, fn)
        r = read(p)
        r.update({"catalogue": cat, "title": title, "album": album, "role": role})
        out.append(r)
    # the voice stanza: pitch rides the tonal centre in her speaking octave, mouth rides brightness,
    # syllable length is one sixteenth note at the themes' mean tempo (canon: "clipped ... every word crisp")
    m = {k: float(np.mean([r[k] for r in out])) for k in ("tempo_bpm", "glint_hz", "sway", "pounce")}
    centre = max(set(r["tonal_centre"] for r in out), key=lambda k: sum(r["tonal_centre"] == k for r in out))
    pitch = round(float(librosa.note_to_hz(centre + "3")) * (1.0 if librosa.note_to_hz(centre + "3") > 175 else 2.0), 0)
    mouth = int(round(min(2200, max(1400, m["glint_hz"] * 0.9)), -1))
    syl = round(60 / max(m["tempo_bpm"], 60) / 4, 3)   # one sixteenth note at her themes' mean tempo: clipped
    voice = {"tone": "claudia", "instrument": "purr",  # an existing voices.js family; the cat read "pitch_hz": pitch, "mouth_hz": mouth, "syllable_s": syl,
             "basis": f"tonal centre {centre}, mean centroid {m['glint_hz']:.0f} Hz, mean tempo {m['tempo_bpm']:.0f} bpm, mean sway {m['sway']:.2f}"}
    json.dump({"tracks": out, "voice": voice}, open(os.path.join(os.path.dirname(__file__), "vibe.json"), "w"), indent=1)
    print(f"{'cat':5} {'title':36} {'bpm':>6} {'pounce':>7} {'prowl':>6} {'sway':>6} {'glint':>7} {'dyn dB':>7} key")
    for r in out:
        print(f"{r['catalogue']:5} {r['title'][:36]:36} {r['tempo_bpm']:6} {r['pounce']:7} {r['prowl']:6} {r['sway']:6} {r['glint_hz']:7} {r['dynamics_db']:7} {r['tonal_centre']}")
    print("voice:", voice)


if __name__ == "__main__":
    main()
