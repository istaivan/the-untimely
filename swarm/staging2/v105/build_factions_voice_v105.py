"""v1.05: Build weird-alien & diverse-human blended voice corpus across 16 alien clades & human factions.
Sources: verified CC0 1.0 Public Domain LibriVox human speech donors already on disk
(epictetus.mp3, suntzu_m.mp3, twain.mp3, suntzu_f.mp3).
Each speaker gets an expressive, distinct alien/human DSP filter chain, normalized to -18 LUFS
48 kHz mono 32 kbps libopus, written directly to live/assets/voice/<speaker>/<id>.opus.
"""
import json
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
VOICE_ROOT = ROOT / "live" / "assets" / "voice"
MANIFEST_OUT = Path(__file__).resolve().parent / "manifest-factions-v105.json"

# Reuse Whisper-verified spans from manifest-jonathan-v100.json + manifest-i-iv.json
JON_MAN = json.loads((ROOT / "swarm/staging2/v100/jonathan-voice/manifest-jonathan-v100.json").read_text(encoding="utf-8"))
JON_BY_ID = {x["id"]: x for x in JON_MAN}

DONOR_FILES = {
    "epictetus": ROOT / "swarm/staging2/pd-voice/_src/epictetus.mp3",
    "suntzu_m":  ROOT / "swarm/staging2/pd-voice/_src/suntzu_m.mp3",
    "twain":     ROOT / "swarm/staging2/v100/jonathan-voice/_src/twain.mp3",
    "suntzu_f":  ROOT / "swarm/staging2/pd-voice/_src/suntzu_f.mp3",
}

# Extra verified female spans from suntzu_f.mp3 (Moira Fogarty, CC0 LibriVox)
FEMALE_SPANS = {
    "fem-01": ("suntzu_f", 268.2, 271.4, "All warfare is based on deception."),
    "fem-02": ("suntzu_f", 172.0, 176.2, "He who knows them will be victorious."),
    "fem-03": ("suntzu_f", 180.5, 183.4, "He who knows them not will fail."),
    "fem-04": ("suntzu_f", 233.5, 237.8, "Let such a one be retained in command."),
}

# Distinct, expressive weird-alien & diverse-human DSP filter chains
PROFILES = {
    "hesh":      "asetrate=48000*1.16,aresample=48000,atempo=0.92,flanger=delay=2:depth=1.5:speed=4:phase=25,highpass=f=220",
    "gluck":     "asetrate=48000*1.24,aresample=48000,atempo=0.88,equalizer=f=1800:t=q:w=1.5:g=5,chorus=0.7:0.9:25:0.3:0.3:1.2",
    "prompt":    "asetrate=48000*1.12,aresample=48000,atempo=1.02,bandpass=f=1400:w=2200,tremolo=f=18:d=0.18",
    "drifter":   "asetrate=48000*1.10,aresample=48000,atempo=0.90,aphaser=in_gain=0.7:out_gain=0.8:delay=3.0:decay=0.5:speed=0.7:type=t,aecho=0.8:0.7:35:0.35",
    "choir":     "chorus=0.6:0.85:45|60:0.4|0.35:0.25|0.4:2.0|2.3,aecho=0.8:0.8:55|85:0.35|0.25",
    "broker":    "asetrate=48000*0.92,aresample=48000,atempo=1.14,tremolo=f=24:d=0.22,equalizer=f=900:t=q:w=1.2:g=4",
    "keymaster": "asetrate=48000*1.28,aresample=48000,atempo=0.96,tremolo=f=32:d=0.25,highpass=f=320",
    "champion":  "asetrate=48000*1.18,aresample=48000,atempo=1.06,equalizer=f=2600:t=q:w=1.4:g=5",
    "nihilist":  "asetrate=48000*0.76,aresample=48000,atempo=1.12,lowpass=f=2400,bass=g=6:f=120,aecho=0.8:0.7:28:0.25",
    "objector":  "asetrate=48000*1.08,aresample=48000,atempo=0.93,lowpass=f=3800,equalizer=f=600:t=q:w=1.0:g=3",
    "crabmonk":  "asetrate=48000*0.85,aresample=48000,atempo=1.08,highpass=f=300,lowpass=f=3200,acrusher=bits=10:mode=log:aa=1",
    "icemonk":   "asetrate=48000*1.15,aresample=48000,atempo=0.88,aecho=0.8:0.75:45:0.4,treble=g=4:f=4000",
    "policecmd": "asetrate=48000*0.93,aresample=48000,atempo=1.05,equalizer=f=250:t=q:w=1.2:g=3",
    "abider":    "asetrate=48000*0.91,aresample=48000,atempo=0.98,equalizer=f=180:t=q:w=1.2:g=3",
    "vance":     "asetrate=48000*0.88,aresample=48000,atempo=1.04,equalizer=f=1100:t=q:w=1.5:g=4",
    "lamplight": "asetrate=48000*0.89,aresample=48000,atempo=0.98,bass=g=4:f=180",
}

# (speaker, clip_id, source_key_from_JON_BY_ID_or_FEMALE_SPANS)
JOBS = [
    # Hesh (Hex-Eyed Tally-Keeper)
    ("hesh", "tally-01", "jon-sun-08"),
    ("hesh", "tally-02", "jon-sun-13"),
    ("hesh", "tally-03", "jon-sun-24"),
    ("hesh", "tally-04", "jon-epi-05"),
    # Gluck (Purple Avian-Saurian Archdeacon)
    ("gluck", "crest-01", "jon-sun-11"),
    ("gluck", "crest-02", "jon-sun-14"),
    ("gluck", "crest-03", "jon-twa-38"),
    ("gluck", "crest-04", "jon-twa-37"),
    # Prompt Zealot (Blue Reptavian)
    ("prompt", "sched-01", "jon-sun-17"),
    ("prompt", "sched-02", "jon-sun-20"),
    ("prompt", "sched-03", "jon-sun-21"),
    # Lantern-Drifter (Cyan Aquatic Bell)
    ("drifter", "tide-01", "jon-epi-01"),
    ("drifter", "tide-02", "jon-epi-06"),
    ("drifter", "tide-03", "jon-epi-07"),
    # Choir of the Detached (Radial Star-Lily)
    ("choir", "petal-01", "jon-epi-02"),
    ("choir", "petal-02", "jon-epi-04"),
    ("choir", "petal-03", "jon-sun-13"),
    # Four-Armed Repo-Broker (Copper Tortoise-Insect)
    ("broker", "beads-01", "jon-sun-16"),
    ("broker", "beads-02", "jon-twa-33"),
    ("broker", "beads-03", "jon-epi-05"),
    # Keymaster of the Fourteen (Amber Moth)
    ("keymaster", "disc-01", "jon-twa-31"),
    ("keymaster", "disc-02", "jon-twa-36"),
    ("keymaster", "disc-03", "jon-sun-09"),
    # Prompt Lane Champion (Purple Lizard Racer)
    ("champion", "lane-01", "jon-sun-18"),
    ("champion", "lane-02", "jon-sun-22"),
    ("champion", "lane-03", "jon-sun-23"),
    # Void-Nihilist Delegate (Charcoal Mineral Lithoid)
    ("nihilist", "void-01", "jon-epi-07"),
    ("nihilist", "void-02", "jon-twa-34"),
    ("nihilist", "void-03", "jon-twa-35"),
    # Hem-Line Objector (Gentle Furry Herbivore)
    ("objector", "hem-01", "jon-epi-01"),
    ("objector", "hem-02", "jon-epi-03"),
    ("objector", "hem-03", "jon-twa-25"),
    # LATE Defense Crab-Monk (Orange Crab in Headset)
    ("crabmonk", "grid-01", "jon-sun-17"),
    ("crabmonk", "grid-02", "jon-sun-15"),
    ("crabmonk", "grid-03", "jon-twa-42"),
    # Lamplight Ice-Monk (Cerulean Sea-Slug)
    ("icemonk", "lamp-01", "jon-epi-02"),
    ("icemonk", "lamp-02", "jon-epi-06"),
    ("icemonk", "lamp-03", "jon-sun-09"),
    # Core-Sol Police Commander (Diverse Human Woman — Paul Sze / Epictetus / Moira Fogarty)
    ("policecmd", "rule-01", "jon-sun-08"),
    ("policecmd", "rule-02", "jon-sun-10"),
    ("policecmd", "rule-03", "jon-sun-15"),
    # Evercookiean Abider (Diverse Human Man)
    ("abider", "rug-01", "jon-twa-25"),
    ("abider", "rug-02", "jon-twa-26"),
    ("abider", "rug-03", "jon-epi-07"),
    # Director Vance (Older Bureaucrat)
    ("vance", "desk-01", "jon-sun-11"),
    ("vance", "desk-02", "jon-sun-12"),
    ("vance", "desk-03", "jon-epi-03"),
    # Lamplight Narrator (Elderly Black Woman with Silver Braids)
    ("lamplight", "porch-01", "jon-epi-04"),
    ("lamplight", "porch-02", "jon-epi-06"),
    ("lamplight", "porch-03", "jon-epi-07"),
]

manifest = []
for speaker, clip_id, src_key in JOBS:
    entry = JON_BY_ID[src_key]
    donor_name = entry["donor"]
    src_path = DONOR_FILES[donor_name]
    s0, s1 = entry["span"]
    text = entry["text"]
    out_dir = VOICE_ROOT / speaker
    out_dir.mkdir(parents=True, exist_ok=True)
    out_opus = out_dir / f"{clip_id}.opus"
    af = f"aresample=48000,{PROFILES[speaker]},loudnorm=I=-18:TP=-1.5:LRA=11"
    cmd = [
        "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
        "-ss", f"{max(0.0, s0 - 0.04):.3f}", "-to", f"{s1 + 0.08:.3f}",
        "-i", str(src_path),
        "-af", af,
        "-ac", "1", "-ar", "48000", "-c:a", "libopus", "-b:a", "32k",
        str(out_opus),
    ]
    subprocess.run(cmd, check=True)
    manifest.append({
        "speaker": speaker.upper(),
        "id": clip_id,
        "file": f"live/assets/voice/{speaker}/{clip_id}.opus",
        "donor": donor_name,
        "text": text,
        "bytes": out_opus.stat().st_size,
    })

MANIFEST_OUT.write_text(json.dumps(manifest, indent=2), encoding="utf-8")
print(f"FACTIONS VOICE v1.05 OK: {len(manifest)} clips across {len(PROFILES)} alien/human speakers -> {MANIFEST_OUT}")
