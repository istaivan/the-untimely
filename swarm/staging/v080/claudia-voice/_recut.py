"""Recut the Suno pack on silence, in script order. Two takes, fifteen lines."""
import json
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[4]
SRC = ROOT / "swarm" / "staging2" / "claudia" / "dps_suno_claudia_voice_pack_01.m4a"
OUT = Path(__file__).resolve().parent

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

# Speech edges from silencedetect, walked in script order. Take 1's minute/rack
# join sits inside one smeared whisper stretch; the pause at 29.0 is the cut.
TAKES = {
    1: [
        (3.55, 4.50), (5.35, 7.65), (9.20, 11.40), (12.85, 14.55), (15.75, 17.05),
        (17.80, 22.85), (23.30, 24.40), (25.45, 29.00), (29.75, 32.55), (33.55, 37.20),
        (37.75, 42.30), (42.40, 46.65), (47.45, 51.05), (51.05, 55.10), (56.95, 61.30),
    ],
    2: [
        (63.00, 63.90), (65.10, 66.50), (67.45, 69.15), (70.25, 71.90), (72.75, 73.95),
        (74.70, 77.20), (77.85, 79.80), (80.45, 81.80), (82.50, 85.40), (85.85, 88.35),
        (89.15, 92.75), (92.75, 95.15), (95.45, 97.80), (97.85, 99.95), (101.05, 103.15),
    ],
}

EAR = {"genki", "minute", "rack"}


def encode(take, lid, start, end):
    stem = f"{lid}-take{take}"
    subprocess.check_call([
        "ffmpeg", "-y", "-ss", f"{start:.3f}", "-to", f"{end:.3f}", "-i", str(SRC),
        "-c:a", "libopus", "-b:a", "32k", "-vbr", "on", "-application", "voip", "-ac", "1",
        str(OUT / f"{stem}.opus"),
    ], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    subprocess.check_call([
        "ffmpeg", "-y", "-ss", f"{start:.3f}", "-to", f"{end:.3f}", "-i", str(SRC),
        "-c:a", "libvorbis", "-q:a", "4", "-ac", "1", str(OUT / f"{stem}.ogg"),
    ], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def main():
    manifest = {"source": SRC.name, "method": "silence edges, script order", "takes": []}
    for take, spans in TAKES.items():
        rows = []
        for (lid, text), (start, end) in zip(LINES, spans):
            encode(take, lid, start, end)
            rows.append({
                "id": lid, "line": text, "start": start, "end": end,
                "opus": f"{lid}-take{take}.opus", "ogg": f"{lid}-take{take}.ogg",
                "ear": lid in EAR or (take == 2 and lid == "asiintend"),
            })
            print(f"take {take} {lid} {start:.2f}-{end:.2f}")
        manifest["takes"].append({"take": take, "lines": rows})
    (OUT / "manifest.json").write_text(json.dumps(manifest, indent=1), encoding="utf-8")
    print("recut 30/30")


if __name__ == "__main__":
    main()
