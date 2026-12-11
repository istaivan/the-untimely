"""Re-edit Douglas's two-take recording and the existing Nottingham contact sheet."""
import json
import subprocess
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
VOICE = HERE.parent / "claudia" / "dps_suno_claudia_voice_pack_01.m4a"


def ffmpeg(*args):
    subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", *args], check=True)


def voices():
    out = HERE / "voice"
    out.mkdir(exist_ok=True)
    for name, line in json.loads((HERE / "composites.json").read_text()).items():
        filters = []
        for i, (start, end) in enumerate(line["pieces"]):
            # Tiny edge fades remove clicks without sacrificing the final consonant.
            filters.append(f"[0:a]atrim={start}:{end},asetpts=PTS-STARTPTS,"
                           f"afade=in:d=0.004,afade=out:st={end-start-0.005:.3f}:d=0.005[p{i}]")
        filters.append(f"[p0]apad=pad_dur={line['gap']}[pause]")
        filters.append("[pause][p1]concat=n=2:v=0:a=1,loudnorm=I=-18:TP=-1.5:LRA=7[a]")
        ffmpeg("-i", VOICE, "-filter_complex", ";".join(filters), "-map", "[a]",
               "-ac", "1", "-ar", "48000", "-c:a", "libopus", "-b:a", "32k",
               "-application", "voip", out / (name + ".opus"))


def strip():
    # Match the aspect of the game's 3 x 2 strip. Establish the desk, follow
    # her gaze to the ticket, let the reader see the writing, return to her face.
    shots = [(0, 0, 512), (512, 0, 512), (1024, 0, 512),
             (1310, 45, 221), (1080, 30, 325), (1024, 512, 512)]
    filters = [f"[0:v]crop={w}:{w}:{x}:{y},scale=448:448,setsar=1[s{i}]"
               for i, (x, y, w) in enumerate(shots)]
    filters.append("[s0][s1][s2][s3][s4][s5]xstack=inputs=6:"
                   "layout=0_0|448_0|896_0|0_448|448_448|896_448")
    ffmpeg("-i", ROOT / "live/assets/img/scenes/frame1812.jpg", "-filter_complex",
           ";".join(filters), "-frames:v", "1", "-q:v", "3", HERE / "margin.jpg")


if __name__ == "__main__":
    voices()
    strip()
