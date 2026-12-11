#!/usr/bin/env python3
"""Independent check of Claude's v1.15 Jonathan same-id drop-ins.

For each jon-twa-*.opus in swarm/staging3-claude-v115/voice/dropin:
  - the id already exists in live/assets/voice/jonathan (a true drop-in, no new ids)
  - the file's SHA-256 matches manifest-dropin.json
  - ffprobe decodes it as Opus and the duration is within 0.15 s of the manifest's source span
    (Opus container duration includes encoder pre-skip/padding, so it is never identical)
  - a crude autocorrelation F0 median sits inside Claude's 95-150 Hz gate
    (independent of her pyin; a sanity band, not a replacement)

Read-only; decodes into qa/tmp/ then removes it.
"""
import hashlib
import json
import os
import subprocess
import sys
import wave

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
DROP = os.path.join(ROOT, 'swarm', 'staging3-claude-v115', 'voice', 'dropin')
LIVE = os.path.join(ROOT, 'live', 'assets', 'voice', 'jonathan')
TMP = os.path.join(HERE, 'tmp')
os.makedirs(TMP, exist_ok=True)

with open(os.path.join(DROP, 'manifest-dropin.json'), encoding='utf-8') as f:
    manifest = {m['id']: m for m in json.load(f)}

fails = []
def check(ok, label, detail=''):
    print(('  ok  ' if ok else '  NOT ') + label + ((' · ' + detail) if detail else ''))
    if not ok:
        fails.append(label)

def f0_median(wav_path):
    with wave.open(wav_path, 'rb') as w:
        sr = w.getframerate()
        n = w.getnframes()
        raw = w.readframes(n)
    y = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0
    frame, hop = int(0.025 * sr), int(0.010 * sr)
    lo, hi = int(sr / 300), int(sr / 70)
    vals = []
    for i in range(0, max(0, len(y) - frame), hop):
        x = y[i:i + frame]
        if np.sqrt(np.mean(x * x)) < 0.01:
            continue
        x = x - x.mean()
        ac = np.correlate(x, x, 'full')[frame - 1:]
        if ac[0] <= 0:
            continue
        seg = ac[lo:hi]
        if not len(seg):
            continue
        lag = lo + int(np.argmax(seg))
        if ac[lag] < 0.30 * ac[0]:
            continue
        vals.append(sr / lag)
    return float(np.median(vals)) if vals else None

ids = sorted(m for m in manifest)
check(len(ids) == 14, 'manifest lists 14 drop-ins', str(len(ids)))
for tid in ids:
    m = manifest[tid]
    src = os.path.join(DROP, tid + '.opus')
    live = os.path.join(LIVE, tid + '.opus')
    if not os.path.exists(src):
        check(False, tid, 'file missing')
        continue
    sha = hashlib.sha256(open(src, 'rb').read()).hexdigest()
    check(sha == m['sha256'], f'{tid} sha256 matches manifest', sha[:12])
    check(os.path.exists(live), f'{tid} already exists in live (same-id drop-in)')
    probe = subprocess.run(['ffprobe', '-v', 'quiet', '-print_format', 'json', '-show_format', '-show_streams', src],
                           capture_output=True, text=True, encoding='utf-8', errors='replace')
    if probe.returncode != 0:
        check(False, f'{tid} decodes', (probe.stderr or '')[-80:])
        continue
    info = json.loads(probe.stdout)
    st = (info.get('streams') or [{}])[0]
    dur = float(info.get('format', {}).get('duration', 0))
    check(st.get('codec_name') == 'opus', f'{tid} is Opus', st.get('codec_name', '?'))
    check(abs(dur - m['seconds']) <= 0.15, f'{tid} duration matches', f"{dur:.2f}s vs {m['seconds']:.2f}s")
    wav = os.path.join(TMP, tid + '.wav')
    subprocess.run(['ffmpeg', '-v', 'quiet', '-y', '-i', src, '-ac', '1', '-ar', '16000', wav], check=True)
    f0 = f0_median(wav)
    os.remove(wav)
    check(f0 is not None and 95 <= f0 <= 150, f'{tid} pitch inside 95-150 Hz', f'{f0:.0f} Hz' if f0 else 'unvoiced')

try:
    os.rmdir(TMP)
except OSError:
    pass
print('\nVOICE', 'OK' if not fails else 'FAIL', f'· {len(ids) - len(fails)}/{len(ids)}')
sys.exit(1 if fails else 0)
