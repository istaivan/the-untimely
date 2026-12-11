import json, sys
from pathlib import Path
import claudia_vb as cv
from faster_whisper import WhisperModel
wm = WhisperModel("small.en", device="cpu", compute_type="int8", cpu_threads=6, local_files_only=True)
S = json.loads(Path('fogarty_segments.json').read_text(encoding='utf-8'))['fogarty_03-04.mp3']
a = S[8]; t = a['text']
for alpha, clamp in [(0.55, 0.7), (0.85, 1.2), (1.0, 1.6)]:
    out = Path(f'trial-balk-{alpha}-{clamp}.opus')
    r = cv.blend_voices_clamp(Path('_src/fogarty_03-04.mp3'), Path('_claudia/timbre.wav'), out, alpha=alpha, clamp=clamp, f0_semitones=0.0, formant_scale=1.03, tempo_scale=0.97,
                              a_start=a['start'] - 0.05, a_end=a['end'] + 0.15, expected_text=t, whisper_model=wm)
    print(alpha, clamp, r['false_friend_pass'], r['whisper_heard'])
