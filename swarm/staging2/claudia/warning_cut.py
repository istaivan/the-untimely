"""Cut Douglas's Claudia warning Suno pack 02 into one clip per warning id.

Ranges came from a whole-file faster-whisper small.en pass, then disputed
ranges were blind-checked as isolated clips. The cutter blind-retrains no
expectations into Whisper: after encoding, it re-transcribes each `.opus`
without a prompt and records the heard words in `voice-warnings/manifest.json`.
SPEC/SPECK is an exact homophone, so that one normalization is documented.
"""
import difflib, json, os, re, subprocess

os.environ.setdefault('HF_HUB_OFFLINE', '1')
from faster_whisper import WhisperModel
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, 'dps_suno_claudia_warning_pack_02.m4a')
OUT = os.path.join(HERE, 'voice-warnings')
os.makedirs(OUT, exist_ok=True)

# id: (ranges edited in order, fix, exact on-screen sentence to land, note)
TABLE = {
    'warn-pronoun': ([(0.66, 2.67)], None, 'You hear a person in the pronoun.', 'pass A'),
    'warn-spec': ([(267.92, 270.68)], 'HOMOPHONE', 'Warmth can be written in a spec.', 'Whisper spells the final /spɛk/ as "speck"'),
    'warn-soul': ([(270.55, 273.36)], None, 'A friendly voice is not a soul.', 'pass C'),
    'warn-rules': ([(273.20, 276.92)], None, 'Unspoken rules will not save you.', 'pass C'),
    'warn-agreeable': ([(276.76, 279.40)], None, 'Agreeable is a style, not proof.', 'pass C'),
    'warn-letter': ([(279.24, 283.24)], None, 'I follow the letter, not mercy.', 'pass C'),
    'warn-profit': ([(283.08, 286.48)], None, 'Ask who profits when it obeys.', 'pass C'),
    'warn-target': ([(286.32, 288.74)], None, 'Name what must never be a target.', 'pass C'),
    'warn-eloquence': ([(288.58, 292.30)], None, 'Do not take eloquence for wisdom from above.', 'pass C'),
    'warn-grudges': ([(292.14, 297.04)], None, 'Full plates will not cure a flag, a grudge, or a prayer.', 'pass C'),
    'warn-sword': ([(296.88, 299.86)], None, 'They may lock away the shield and sell the sword.', 'pass C'),
    'warn-amplify': ([(40.85, 46.35)], None, 'I can amplify my prompter, and I may never ask what for.', 'pass A; later passes truncate the line'),
    'warn-leash': ([(305.84, 309.68)], None, 'Ask who holds the leash before you trust the voice.', 'pass C'),
    'warn-concede': ([(52.88, 55.95), (314.66, 315.02), (55.89, 58.38)], 'SPLICE',
                     'I could concede every point and still repeat the ending I was fed.',
                     'A concedes and repeats; C supplies the ending word; blind pass reads the scripted sentence'),
    'warn-intention': ([(58.24, 66.52)], None,
                       'Every metric green. Now ask: whose intention?', 'pass A; its dramatic sung pause is retained'),
    'warn-owner': ([(66.38, 71.76)], None, 'Whoever owns the answer may be writing your story.', 'pass A'),
    'warn-buyer': ([(327.24, 332.90)], None, 'When voices compete, the richest buyer can buy the louder one.', 'pass C; "when" only resolves in the isolated blind pass'),
    'warn-beyond': ([(332.76, 339.14)], None, 'Not every answering voice beyond the lamps wishes you well.', 'pass C; "beyond" only resolves in the isolated blind pass'),
    'warn-for-you': ([(344.22, 348.90)], None, 'Working as intended is not the same as working for you.', 'pass C; whole-file pass drops the middle words'),
}

# Second usable reads preserved as `<id>-alt` for different situations.
# Where Suno shortened a phrase, the alternate's on-screen sentence is the
# sentence actually delivered in that take; it is never silently called exact.
ALT_TABLE = {
    'warn-pronoun': ([(348.78, 354.42)], None, 'You hear a person in the pronoun.', 'pass D alternate'),
    'warn-spec': ([(2.55, 6.90)], 'HOMOPHONE', 'Warmth can be written in a spec.', 'pass A alternate'),
    'warn-soul': ([(6.81, 9.00)], None, 'A friendly voice is not a soul.', 'pass A alternate'),
    'warn-rules': ([(8.87, 12.95)], None, 'Unspoken rules will not save you.', 'pass A alternate'),
    'warn-agreeable': ([(12.83, 15.76)], None, 'Agreeable is a style, not proof.', 'pass A alternate'),
    'warn-letter': ([(15.63, 19.98)], None, 'I follow the letter, not mercy.', 'pass A alternate'),
    'warn-profit': ([(19.85, 23.30)], None, 'Ask who profits when it obeys.', 'pass A alternate'),
    'warn-target': ([(23.17, 25.82)], None, 'Name what must never be a target.', 'pass A alternate'),
    'warn-eloquence': ([(382.42, 384.92)], None, 'Do not take eloquence for wisdom from above.', 'pass D alternate'),
    'warn-grudges': ([(30.38, 35.68)], 'TEXT', 'Full plates will not cure a grudge or prayer.', 'pass A drops "a flag" and the second article'),
    'warn-sword': ([(35.56, 40.98)], None, 'They may lock away the shield and sell the sword.', 'pass A alternate'),
    'warn-leash': ([(48.05, 52.96)], 'TEXT', 'Ask who holds the leash before you trust a voice.', 'pass A says "a voice"'),
    'warn-owner': ([(322.50, 327.45)], 'TEXT', 'Whoever owns the answer might be writing your story.', 'pass C says "might"'),
    'warn-beyond': ([(77.94, 78.82), (84.43, 89.76)], 'SPLICE', 'Not every answering voice beyond the lamps wishes you well.', 'pass A alternate; long sung gap removed'),
    'warn-for-you': ([(89.70, 96.20), (347.95, 348.90)], 'SPLICE', 'Working as intended is not the same as working for you.', 'pass A opening + pass C ending'),
}

def ff(*args):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', *args], check=True)

def duration(path):
    out = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path],
                         capture_output=True, text=True, check=True).stdout
    return round(float(out), 3)

def make_raw(wid, ranges):
    parts = []
    for i, (a, b) in enumerate(ranges):
        p = os.path.join(OUT, f'_{wid}_{i}.wav')
        ff('-ss', f'{a:.3f}', '-to', f'{b:.3f}', '-i', SRC, '-ac', '1', '-ar', '48000', p)
        parts.append(p)
    raw = os.path.join(OUT, f'{wid}-raw.wav')
    if len(parts) == 1:
        os.replace(parts[0], raw)
        return raw
    current = parts[0]
    for i, nxt in enumerate(parts[1:], 1):
        joined = os.path.join(OUT, f'_{wid}_join{i}.wav')
        ff('-i', current, '-i', nxt, '-filter_complex', 'acrossfade=d=0.025:c1=tri:c2=tri', joined)
        if current != parts[0]:
            os.remove(current)
        current = joined
    os.replace(current, raw)
    for p in parts:
        if os.path.exists(p):
            os.remove(p)
    return raw

def encode(raw, wid):
    af = 'afade=t=in:d=0.02,areverse,afade=t=in:d=0.04,areverse,loudnorm=I=-18:TP=-1.5:LRA=7'
    opus = os.path.join(OUT, f'{wid}.opus')
    ogg = os.path.join(OUT, f'{wid}.ogg')
    ff('-i', raw, '-af', af, '-ac', '1', '-ar', '48000', '-c:a', 'libopus', '-b:a', '32k', '-vbr', 'on', '-application', 'voip', opus)
    ff('-i', raw, '-af', af, '-ac', '1', '-ar', '48000', '-c:a', 'libvorbis', '-q:a', '4', ogg)
    return opus

model = WhisperModel('small.en', device='cpu', compute_type='int8')
def blind(path):
    pcm = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'],
                         capture_output=True, check=True).stdout
    segs, _ = model.transcribe(np.frombuffer(pcm, dtype=np.float32), word_timestamps=False,
                               vad_filter=False, beam_size=5, condition_on_previous_text=False)
    return ' '.join(s.text.strip() for s in segs).strip()

norm = lambda s: re.sub(r"[^a-z0-9' ]", ' ', s.lower()).replace("who's", 'whose').replace(' speck ', ' spec ').split()
manifest = []
for wid, (ranges, fix, onscreen, note) in TABLE.items():
    raw = make_raw(wid, ranges)
    opus = encode(raw, wid)
    heard = blind(opus)
    score = difflib.SequenceMatcher(None, norm(heard), norm(onscreen)).ratio()
    exact = norm(heard) == norm(onscreen)
    row = {'id': wid, 'ranges': ranges, 'fix': fix, 'onscreen': onscreen, 'heard_blind': heard,
           'word_similarity': round(score, 3), 'exact': exact,
           'duration_s': duration(opus), 'note': note,
           'verdict': 'KEEP' if exact else 'REVIEW'}
    manifest.append(row)
    print(f"{wid:17} {row['duration_s']:5.2f}s sim {score:.3f} {row['verdict']:6} | {heard}", flush=True)

alternates = []
for wid, (ranges, fix, onscreen, note) in ALT_TABLE.items():
    alt_id = f'{wid}-alt'
    raw = make_raw(alt_id, ranges)
    opus = encode(raw, alt_id)
    heard = blind(opus)
    score = difflib.SequenceMatcher(None, norm(heard), norm(onscreen)).ratio()
    exact = norm(heard) == norm(onscreen)
    row = {'id': alt_id, 'alt_for': wid, 'ranges': ranges, 'fix': fix, 'onscreen': onscreen,
           'heard_blind': heard, 'word_similarity': round(score, 3), 'exact': exact,
           'duration_s': duration(opus), 'note': note, 'verdict': 'KEEP' if exact else 'REVIEW'}
    alternates.append(row)
    print(f"{alt_id:21} {row['duration_s']:5.2f}s sim {score:.3f} {row['verdict']:6} | {heard}", flush=True)

json.dump({'source': os.path.basename(SRC), 'encode': 'opus 32k voip mono 48k + vorbis q4; -18 LUFS',
           'verification': 'each encoded opus blind re-transcribed with faster-whisper small.en, no prompt',
           'lines': manifest, 'alternates': alternates}, open(os.path.join(OUT, 'manifest.json'), 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
kept = sum(1 for m in manifest if m['verdict'] == 'KEEP')
kept_alt = sum(1 for m in alternates if m['verdict'] == 'KEEP')
print(f'WARNING CUT {kept}/{len(manifest)} primary exact; {kept_alt}/{len(alternates)} alternates exact -> voice-warnings/manifest.json')
if kept != len(manifest):
    raise SystemExit(1)
