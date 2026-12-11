"""swarm/staging2/jonathan/jonathan_cut.py — Jonathan's Suno pack, cut the way Claudia's was (claude, build-69).

Master (read-only, cursor's lane): swarm/staging/v080/jonathan-voice/dps_jonathan_evercookie_suno_pack_01.m4a, 43.6 s.
Finding: ONE pass, not two. Between alright and building Douglas ADDED a line that is not in the paste block (5.3-10.3 s,
"This is really messing with my Zen. It really tied the sector together."). Douglas's rule: lines he adds get a reason
in the game. It is clip 'zen', and swarm/staging2/jonathan/zen-reason.md gives it one. A short laugh after the last
line (39.1-40.1 s) is kept as an optional extra.
Ranges are read off ffmpeg silencedetect (-35 dB, 0.3 s) and faster-whisper word times (offline small.en). Each
FINISHED clip is then transcribed again with NO script prompt, so the check is honest. Outputs (this folder):
<id>.opus (32k voip mono 48k), <id>.ogg (Vorbis q4), -18 LUFS / -1.5 dBTP, manifest.json.
"""
import json, os, subprocess, numpy as np
os.environ.setdefault('HF_HUB_OFFLINE', '1')
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
SRC = os.path.join(ROOT, 'swarm', 'staging', 'v080', 'jonathan-voice', 'dps_jonathan_evercookie_suno_pack_01.m4a')

TABLE = {   # id: (ranges, script line)
    'alright':  ([(1.28, 4.00)], 'Claudia! Are you alright?!'),
    'zen':      ([(5.25, 10.32)], 'This is really messing with my Zen. It really tied the sector together.'),
    'building': ([(12.40, 13.40)], 'You were under a building.'),
    'chair':    ([(14.20, 20.10)], 'Gus, they’ve been travelling for two thousand years. Maybe lead with a chair.'),
    'yellow':   ([(22.45, 25.30)], 'On the yellow copy. I keep that one.'),
    'early':    ([(26.98, 29.45)], 'I know. That’s why I came early.'),
    'late':     ([(30.36, 32.16)], 'Then I’m late. I’ve had practice.'),
    'messiah':  ([(33.98, 38.26)], 'I’m not a messiah. I play one on TV.'),
    'laugh':    ([(39.05, 40.12)], '(a short laugh, optional)'),
}
def ff(*a): subprocess.run(['ffmpeg', '-v', 'error', '-y', *a], check=True)
from faster_whisper import WhisperModel
model = WhisperModel('small.en', device='cpu', compute_type='int8')
af = 'afade=t=in:d=0.02,areverse,afade=t=in:d=0.04,areverse,loudnorm=I=-18:TP=-1.5:LRA=7'
out = []
for k, (ranges, line) in TABLE.items():
    (a, b), = ranges
    wav = os.path.join(HERE, f'{k}.wav')
    ff('-ss', f'{a:.3f}', '-to', f'{b:.3f}', '-i', SRC, '-ac', '1', '-ar', '48000', wav)
    ff('-i', wav, '-af', af, '-ac', '1', '-ar', '48000', '-c:a', 'libopus', '-b:a', '32k', '-vbr', 'on', '-application', 'voip', os.path.join(HERE, f'{k}.opus'))
    ff('-i', wav, '-af', af, '-ac', '1', '-ar', '48000', '-c:a', 'libvorbis', '-q:a', '4', os.path.join(HERE, f'{k}.ogg'))
    pcm = subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(HERE, f'{k}.opus'), '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    segs, _ = model.transcribe(np.frombuffer(pcm, dtype=np.float32), beam_size=5)
    heard = ' '.join(s.text.strip() for s in segs)
    out.append({'id': k, 'range': [a, b], 'script': line, 'heard_blind': heard, 'duration_s': round(b - a, 2)})
    os.remove(wav)
json.dump({'master': os.path.relpath(SRC, ROOT).replace('\\', '/'), 'passes': 1, 'added_by_douglas': [[5.25, 10.32, 'zen: given a reason in zen-reason.md']],
           'encode': 'opus 32k voip mono 48k + vorbis q4; -18 LUFS', 'lines': out}, open(os.path.join(HERE, 'manifest.json'), 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
for o in out: print(f"{o['id']:9} {o['range'][0]:5.2f}-{o['range'][1]:5.2f}  heard: {o['heard_blind']}\n          script: {o['script']}")
