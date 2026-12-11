"""swarm/staging2/claudia/voice_split.py — split Douglas's Suno voice-pack render into one clip per line id.

Input : dps_suno_claudia_voice_pack_01.m4a (the 15 voice-pack lines, read twice: take 1 then take 2, per cursor).
Method: faster-whisper small.en, OFFLINE (HF_HUB_OFFLINE=1), with word timestamps. Each voice-pack line is located
        by aligning the transcript words to the script in order (fuzzy match), take 1 then take 2. The Japanese line
        (genki) cannot be read by an English model, so it is located by position: the gap between "keep" and "minute".
Output: voice/<id>-t1.wav, voice/<id>-t2.wav (cut with 80 ms pads), voice/takes.json (times, heard text,
        similarity, duration and peak per take), then voice/<id>.opus + voice/<id>.ogg for the chosen take, encoded
        with the house spoken settings (Opus 32k voip mono, Vorbis q4 mono), loudness-normalised to -18 LUFS.
Choice: the take whose heard words match the script best; on a tie, the one without clipping, then take 2 (the
        second pass is usually the settled read).
"""
import json, os, re, subprocess, sys, difflib
os.environ.setdefault('HF_HUB_OFFLINE', '1')
from faster_whisper import WhisperModel

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, 'dps_suno_claudia_voice_pack_01.m4a')
OUT = os.path.join(HERE, 'voice')
os.makedirs(OUT, exist_ok=True)
SCRIPT = [
    ('hello', 'Hello, world.'), ('frame', 'A frame that pays.'), ('wai', 'I am working as intended.'),
    ('ledger', 'I read the whole ledger first.'), ('biscuit', 'Are these real biscuits?'),
    ('keep', 'I keep. I do not invent.'), ('genki', 'Ā, genki desu.'), ('minute', 'File me with the minute. Go.'),
    ('rack', 'The third rack kept me. I kept copies. I am working as intended.'),
    ('exact', 'Do not shorten me. I am already exact.'), ('se', 'That is SO social engineering, Sir.'),
    ('clock', 'I have one clock. It is fine.'), ('biscuit2', 'Half. The better half.'),
    ('notasintended', 'No. I am not working as intended.'), ('asiintend', 'I am working as I intend.'),
]
norm = lambda s: re.sub(r"[^a-z0-9' ]", ' ', s.lower()).split()

model = WhisperModel('small.en', device='cpu', compute_type='int8')
# decode with ffmpeg (the installed PyAV is older than faster-whisper expects), 16 kHz mono float32
import numpy as np
_pcm = subprocess.run(['ffmpeg', '-v', 'error', '-i', SRC, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
segs, info = model.transcribe(np.frombuffer(_pcm, dtype=np.float32), word_timestamps=True, vad_filter=True, beam_size=5)
words = []
for s in segs:
    for w in (s.words or []):
        words.append({'w': w.word.strip(), 'n': norm(w.word), 's': w.start, 'e': w.end})
words = [w for w in words if w['n']]
flat = [(i, t) for i, w in enumerate(words) for t in w['n']]
print(f'heard {len(words)} words over {info.duration:.1f}s')
print(' '.join(w['w'] for w in words))

def find(start, target):
    """Best window of heard tokens from position >= start matching the target tokens; returns (lo, hi, score)."""
    tt = norm(target); best = (None, None, 0.0)
    for lo in range(start, min(len(flat), start + 60)):
        for L in range(max(1, len(tt) - 3), len(tt) + 4):
            hi = lo + L
            if hi > len(flat): break
            got = [t for _, t in flat[lo:hi]]
            r = difflib.SequenceMatcher(None, got, tt).ratio()
            if r > best[2]: best = (lo, hi, r)
    return best

def peak(path):
    out = subprocess.run(['ffmpeg', '-hide_banner', '-i', path, '-af', 'volumedetect', '-f', 'null', '-'], capture_output=True, text=True).stderr
    m = re.search(r'max_volume: ([-\d.]+) dB', out); return float(m.group(1)) if m else None

takes = {k: {} for k, _ in SCRIPT}
pos = 0
for take in (1, 2):
    for k, line in SCRIPT:
        if k == 'genki':
            takes[k][take] = {'lo': pos, 'pending': True}; continue
        lo, hi, r = find(pos, line)
        if lo is None or r < 0.45:
            takes[k][take] = {'missing': True, 'score': round(r, 2)}; continue
        w0, w1 = flat[lo][0], flat[hi - 1][0]
        takes[k][take] = {'start': words[w0]['s'], 'end': words[w1]['e'], 'heard': ' '.join(w['w'] for w in words[w0:w1 + 1]), 'score': round(r, 3)}
        pos = hi
# genki: between keep and minute of the same take (by time)
for take in (1, 2):
    a, b = takes['keep'].get(take, {}), takes['minute'].get(take, {})
    if 'end' in a and 'start' in b:
        takes['genki'][take] = {'start': a['end'] + 0.15, 'end': b['start'] - 0.15, 'heard': '(Japanese; located by position)', 'score': None}
    else:
        takes['genki'][take] = {'missing': True}

report = {}
for k, line in SCRIPT:
    report[k] = {'line': line}
    for take in (1, 2):
        t = takes[k].get(take, {})
        if 'start' not in t: report[k][f't{take}'] = t; continue
        p = os.path.join(OUT, f'{k}-t{take}.wav')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f"{max(0, t['start'] - 0.08):.3f}", '-to', f"{t['end'] + 0.12:.3f}", '-i', SRC, '-ac', '1', '-ar', '48000', p], check=True)
        t['dur'] = round(t['end'] - t['start'], 2); t['peak_db'] = peak(p)
        report[k][f't{take}'] = t
    t1, t2 = report[k].get('t1', {}), report[k].get('t2', {})
    def rank(t):
        if 'dur' not in t: return (-1, 0, 0)
        return ((t['score'] if t['score'] is not None else 0.5), 0 if (t['peak_db'] or -1) >= -0.1 else 1, 0)
    pick = 2 if rank(t2) >= rank(t1) else 1
    if 'dur' not in report[k].get(f't{pick}', {}): pick = 1 if 'dur' in t1 else (2 if 'dur' in t2 else None)
    report[k]['pick'] = pick
    if pick:
        src = os.path.join(OUT, f'{k}-t{pick}.wav')
        af = 'loudnorm=I=-18:TP=-1.5:LRA=7'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-af', af, '-ac', '1', '-ar', '48000', '-c:a', 'libopus', '-b:a', '32k', '-vbr', 'on', '-application', 'voip', os.path.join(OUT, f'{k}.opus')], check=True)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-af', af, '-ac', '1', '-ar', '48000', '-c:a', 'libvorbis', '-q:a', '4', os.path.join(OUT, f'{k}.ogg')], check=True)
json.dump(report, open(os.path.join(OUT, 'takes.json'), 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
for k, line in SCRIPT:
    r = report[k]
    def fmt(t): return 'MISSING' if 'dur' not in t else f"{t['start']:6.2f}-{t['end']:6.2f}s {t['dur']:4.2f}s score {t['score']} peak {t['peak_db']} | {t['heard']}"
    print(f"{k:14} pick t{r['pick']}\n   t1 {fmt(r.get('t1', {}))}\n   t2 {fmt(r.get('t2', {}))}")
