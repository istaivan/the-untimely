"""swarm/staging2/claudia/voice_cut.py — cut Douglas's Suno render into one clip per voice-pack id, from an explicit
range table read off faster-whisper word timestamps (offline, small.en) and ffmpeg silencedetect (-35 dB, 0.35 s).
Pass 1 (take 1) runs 3-61 s; pass 2 (take 2) runs 62-103 s. Every range ends at a measured silence or word edge.

Where Suno improvised a word, the fix is written next to the range:
  TRIM   cut the stray trailing word so audio = on-screen text
  SPLICE drop a middle word with a 25 ms crossfade
  TEXT   keep the audio and change the on-screen sentence to the spoken one (cursor's rule: they must match)
  EAR    the transcript is ambiguous on one word; a human ear confirms before landing

Outputs in voice/: <id>.opus (Opus 32 kbps voip, mono 48 kHz), <id>.ogg (Vorbis q4 mono), both loudness-normalised to
-18 LUFS / -1.5 dBTP; <id>-t1.wav and <id>-t2.wav raw takes for review; voice/manifest.json (id, take, ranges, fix,
spoken text, on-screen text, duration). Usage: python voice_cut.py
"""
import json, os, subprocess

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, 'dps_suno_claudia_voice_pack_01.m4a')
OUT = os.path.join(HERE, 'voice')
os.makedirs(OUT, exist_ok=True)

# id: (take used, [ranges in seconds], fix, spoken text as delivered, on-screen text to land, note)
TABLE = {
  'hello':    (2, [(63.05, 63.80)], None, 'Hello, world.', 'Hello, world.', 't1 3.60-4.45 also clean'),
  'frame':    (2, [(65.15, 66.45)], None, 'A frame that pays.', 'A frame that pays.', ''),
  'wai':      (1, [(9.85, 10.97)], 'TRIM', 'I am working as intended.', 'I am working as intended.', 'from take 1, cut before its trailing "sir" (10.98); the take-2 trim clipped "-ded"'),
  'wai_sir':  (1, [(9.85, 11.33)], None, 'I am working as intended, sir.', 'Working as intended, sir.', 'matches the on-screen line muse already wired ("Working as intended, sir."); the voice says "I am"'),
  'ledger':   (2, [(70.35, 71.82)], None, 'I read the whole ledger first.', 'I read the whole ledger first.', ''),
  'biscuit':  (2, [(72.80, 73.88)], None, 'Are these real biscuits?', 'Are these real biscuits?', ''),
  'keep':     (2, [(74.72, 75.86), (76.30, 77.58)], 'SPLICE', 'I keep. I do not invent.', 'I keep. I do not invent.', 'middle "sirra(h)" 75.90-76.30 spliced out'),
  'genki':    (2, [(77.90, 79.72)], None, 'Ā, genki desu.', 'Ā, genki desu.', 'English model hears "ah janky desu": Japanese as scripted'),
  'minute':   (2, [(80.62, 82.06)], 'EAR', 'File me with the minute. Go.', 'File me with the minute. Go.', 'model hears "finally with a minute go"; t1 is tangled with the rack line, so not usable'),
  'rack':     (2, [(82.58, 85.30)], None, 'The third rack kept me. I kept copies. I am working as intended.', 'The third rack kept me. I kept copies. I am working as intended.', 'muse landed k10 text reads "The third rack kept me. I kept copies. I am working as intended." (same)'),
  'exact':    (2, [(85.93, 88.27)], None, 'Do not shorten me. I am already exact.', 'Do not shorten me. I am already exact.', 'the cut clip transcribes as "Do not shorten me" (the whole-file pass misheard "short me")'),
  'se':       (2, [(89.22, 92.76)], 'TEXT', 'That is SO social engineering... sirrah.', 'That is SO social engineering, Sirrah.', 'Suno said "sirrah" after a beat; keep the audio, land "Sirrah" (her 1812 English; the Kyoto card says SIRRAH), or recut "Sir"'),
  'clock':    (2, [(92.78, 95.05)], None, 'I have one clock. It is fine.', 'I have one clock. It is fine.', ''),
  'biscuit2': (2, [(95.55, 97.70)], None, 'Half. The better half.', 'Half. The better half.', ''),
  'notasintended': (2, [(97.74, 99.90)], None, 'No. I am not working as intended.', 'No. I am not working as intended.', ''),
  'asiintend': (2, [(101.12, 103.05)], None, 'I am working as I intend.', 'I am working as I intend.', 't1 has a 1.4 s dramatic pause before "I intend"'),
}
TAKE1 = {'hello': (3.60, 4.45), 'frame': (6.28, 7.60), 'wai': (9.85, 10.95), 'ledger': (13.10, 14.50), 'biscuit': (15.95, 17.25),
         'keep': (17.88, 22.15), 'genki': (22.60, 24.32), 'exact': (33.64, 37.10), 'se': (37.85, 42.83), 'clock': (43.25, 46.55),
         'biscuit2': (47.55, 50.97), 'notasintended': (51.45, 54.11), 'asiintend': (57.05, 61.27)}

def ff(*a): subprocess.run(['ffmpeg', '-v', 'error', '-y', *a], check=True)
def dur(p): return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout)

manifest = []
for k, (take, ranges, fix, spoken, onscreen, note) in TABLE.items():
    parts = []
    for i, (a, b) in enumerate(ranges):
        p = os.path.join(OUT, f'_{k}_{i}.wav'); ff('-ss', f'{a:.3f}', '-to', f'{b:.3f}', '-i', SRC, '-ac', '1', '-ar', '48000', p); parts.append(p)
    raw = os.path.join(OUT, f'{k}-t{take}.wav')
    if len(parts) == 1: os.replace(parts[0], raw)
    else:
        ff('-i', parts[0], '-i', parts[1], '-filter_complex', 'acrossfade=d=0.025:c1=tri:c2=tri', raw)
        for p in parts: os.remove(p)
    if k in TAKE1 and take != 1:
        a, b = TAKE1[k]; ff('-ss', f'{a:.3f}', '-to', f'{b:.3f}', '-i', SRC, '-ac', '1', '-ar', '48000', os.path.join(OUT, f'{k}-t1.wav'))
    af = 'afade=t=in:d=0.02,areverse,afade=t=in:d=0.04,areverse,loudnorm=I=-18:TP=-1.5:LRA=7'
    ff('-i', raw, '-af', af, '-ac', '1', '-ar', '48000', '-c:a', 'libopus', '-b:a', '32k', '-vbr', 'on', '-application', 'voip', os.path.join(OUT, f'{k}.opus'))
    ff('-i', raw, '-af', af, '-ac', '1', '-ar', '48000', '-c:a', 'libvorbis', '-q:a', '4', os.path.join(OUT, f'{k}.ogg'))
    manifest.append({'id': k, 'take': take, 'ranges': ranges, 'fix': fix, 'spoken': spoken, 'onscreen': onscreen,
                     'duration_s': round(dur(os.path.join(OUT, f'{k}.opus')), 3), 'note': note,
                     'verdict': 'RECUT-OR-EAR' if fix == 'EAR' else ('KEEP (text change)' if fix == 'TEXT' else 'KEEP')})
json.dump({'source': os.path.basename(SRC), 'takes': 'pass 1 = 3-61 s, pass 2 = 62-103 s', 'encode': 'opus 32k voip mono 48k + vorbis q4; -18 LUFS',
           'lines': manifest}, open(os.path.join(OUT, 'manifest.json'), 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
for m in manifest: print(f"{m['id']:14} t{m['take']} {m['duration_s']:5.2f}s {m['verdict']:18} {m['fix'] or '':6} | {m['onscreen']}")
