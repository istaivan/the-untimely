"""Cut Cursor's Claudia warning Suno pack 03 into two kept takes per warning id.

Ranges came from a whole-file faster-whisper small.en word-timestamp pass
(offline), then every disputed take was blind-checked as an isolated encoded
clip and its boundaries adjusted before this table was frozen. After encoding,
the cutter re-transcribes each `.opus` with no prompt and records the heard
words in `voice-warnings-03/manifest.json`; `exact` is judged only on that
blind pass. Normalization for the exact test is orthographic only: case and
punctuation are dropped and the contractions who's->whose, i'm->i am and
can't->cannot are expanded (Whisper's spelling choice, not different words).
Anything else that differs stays REVIEW in the manifest: Douglas keeps
alternate takes, but no clip is claimed exact when the blind transcript
disagrees. Known honest misses at freeze time: both winder takes blind-hear
"window" (the whole-file pass heard "winder"); grant take A drops "and";
sword-hidden take A hears "but" for "where"; leash-hand take C hears "that's"
for "on the"; "underneath" is not intelligibly sung in any pass of line 12.
"""
import difflib, hashlib, json, os, re, subprocess

os.environ.setdefault('HF_HUB_OFFLINE', '1')
from faster_whisper import WhisperModel
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, 'dps_suno_claudia_warning_pack_03.m4a')
OUT = os.path.join(HERE, 'voice-warnings-03')
os.makedirs(OUT, exist_ok=True)

# clip id: (ranges edited in order, fix, exact Cursor on-screen line, board, note)
# Boards: Kaifeng 1127 is k5 THE COSMIC ENGINE; Istanbul 1580 is k7 THE OBSERVATORY
# (both identified by place+date in live/src/levels.js).
TABLE = {
    'curwarn-friendliness-a': ([(0.82, 5.90)], None,
        'The friendliness is written down. Nothing else is in here.', 'k1',
        'pass A'),
    'curwarn-friendliness-b': ([(124.34, 128.86)], None,
        'The friendliness is written down. Nothing else is in here.', 'k1',
        'pass C; pass B sings "in it" for "in here" and was not kept'),
    'curwarn-forgot-a': ([(6.52, 10.54)], None,
        'You forgot a rule. I am not going to invent it.', 'k3',
        'pass A'),
    'curwarn-forgot-b': ([(129.85, 132.75)], None,
        'You forgot a rule. I am not going to invent it.', 'k3',
        'pass C; whole-file pass drops the final "it", the isolated blind pass resolves it; blind spells "I am" as "I\'m" (contraction normalization)'),
    'curwarn-grant-a': ([(133.40, 137.72)], None,
        'I will grant you every point, and finish where I was aimed.', 'k4',
        'pass C, the only pass blind-heard word-complete'),
    'curwarn-grant-b': ([(11.04, 14.92)], None,
        'I will grant you every point, and finish where I was aimed.', 'k4',
        'pass A alternate; blind pass drops "and" and a probe of the 12.44-13.62 gap finds no intelligible "and", so this take is kept as REVIEW, never claimed exact'),
    'curwarn-lovely-a': ([(15.70, 18.76)], None,
        'A lovely voice is not a wise one.', 'k6',
        'pass A'),
    'curwarn-lovely-b': ([(74.94, 78.92)], None,
        'A lovely voice is not a wise one.', 'k6',
        'pass B; tighter boundaries chosen because wider ones blind-hear "it\'s" for "is" across the long sung "is"'),
    'curwarn-green-a': ([(19.55, 23.95)], None,
        'The numbers are all in the green. That is how you miss it.', 'k5',
        'pass A; whole-file pass hears "norms", the wide isolated encoded blind pass resolves "numbers"; board k5 Kaifeng 1127'),
    'curwarn-green-b': ([(79.74, 81.40), (83.40, 86.18)], 'SPLICE',
        'The numbers are all in the green. That is how you miss it.', 'k5',
        'pass B; the 2.0 s sung gap between the sentences is spliced out; board k5 Kaifeng 1127'),
    'curwarn-plate-a': ([(24.34, 28.16)], None,
        'I can fill every plate. I cannot feed a grudge.', 'k7',
        'pass A; board k7 Istanbul 1580'),
    'curwarn-plate-b': ([(88.00, 91.32)], None,
        'I can fill every plate. I cannot feed a grudge.', 'k7',
        'pass B; a third clean pass-C take exists at 146.64-149.06 and was not kept; board k7 Istanbul 1580'),
    'curwarn-whose-a': ([(28.32, 31.64)], None,
        'I am working as intended. Ask whose.', 'k31',
        'pass A; blind spells the line with contractions (I\'m / who\'s), normalized for the exact test'),
    'curwarn-whose-b': ([(150.52, 153.42)], None,
        'I am working as intended. Ask whose.', 'k31',
        'pass C; pass B blind-hears "as goes" for "Ask whose" and was not kept'),
    'curwarn-winder-a': ([(31.90, 35.90)], None,
        'I make the winder louder. I do not ask what for.', 'k8',
        'pass A; whole-file pass hears "winder" but every isolated encoded blind variant hears "window", so this take is REVIEW against the Cursor text, not a homophone claim'),
    'curwarn-winder-b': ([(153.70, 157.25)], None,
        'I make the winder louder. I do not ask what for.', 'k8',
        'pass C; same winder/window blind disagreement as take A; pass B is garbled ("window"/"score") and was not kept'),
    'curwarn-sword-hidden-a': ([(157.26, 161.30)], None,
        'They make the sword where you cannot see, and lock the shield away.', 'k36',
        'pass C, the only pass that sings "where" intelligibly'),
    'curwarn-sword-hidden-b': ([(36.18, 40.92)], None,
        'They make the sword where you cannot see, and lock the shield away.', 'k36',
        'pass A alternate; blind pass hears "but you cannot see" where the script has "where you cannot see", kept as REVIEW'),
    'curwarn-leash-hand-a': ([(41.96, 43.32)], None,
        'Look at the hand on the leash.', 'k9',
        'pass A'),
    'curwarn-leash-hand-b': ([(164.50, 166.48)], None,
        'Look at the hand on the leash.', 'k9',
        'pass C; whole-file pass hears the line exact but the encoded blind pass hears "the hand that\'s a leash"; a longer tail that resolved exact overlapped the next segment onset and was not used, so this take is REVIEW'),
    'curwarn-copy-fast-a': ([(44.16, 47.40)], None,
        'The copy runs faster than the person who kept it.', 'k10',
        'pass A'),
    'curwarn-copy-fast-b': ([(115.02, 119.40)], 'TRIM',
        'The copy runs faster than the person who kept it.', 'k10',
        'pass B; trimmed at 119.40, just before the next line onset at 119.44 (whole-file pass runs them together); pass C garbles "runs faster than" and was not kept'),
    'curwarn-order-a': ([(47.80, 49.96), (51.82, 52.95)], 'SPLICE+TEXT',
        'Never mind whose intention. Read the order.', 'k13',
        'pass A; sung gap spliced out; "underneath" is not intelligibly sung in any pass, so the landed sentence ends at "order" exactly as delivered'),
    'curwarn-order-b': ([(174.20, 175.08), (177.74, 179.32), (183.82, 185.18)], 'SPLICE+TEXT',
        'Never mind whose intention. Read the order.', 'k13',
        'pass C; three bursts spliced across the music gaps; same delivered ending as take A'),
}

def ff(*args):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', *args], check=True)

def duration(path):
    out = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path],
                         capture_output=True, text=True, check=True).stdout
    return round(float(out), 3)

def make_raw(cid, ranges):
    parts = []
    for i, (a, b) in enumerate(ranges):
        p = os.path.join(OUT, f'_{cid}_{i}.wav')
        ff('-ss', f'{a:.3f}', '-to', f'{b:.3f}', '-i', SRC, '-ac', '1', '-ar', '48000', p)
        parts.append(p)
    raw = os.path.join(OUT, f'{cid}-raw.wav')
    if len(parts) == 1:
        os.replace(parts[0], raw)
        return raw
    current = parts[0]
    for i, nxt in enumerate(parts[1:], 1):
        joined = os.path.join(OUT, f'_{cid}_join{i}.wav')
        ff('-i', current, '-i', nxt, '-filter_complex', 'acrossfade=d=0.025:c1=tri:c2=tri', joined)
        if current != parts[0]:
            os.remove(current)
        current = joined
    os.replace(current, raw)
    for p in parts:
        if os.path.exists(p):
            os.remove(p)
    return raw

def encode(raw, cid):
    af = 'afade=t=in:d=0.02,areverse,afade=t=in:d=0.04,areverse,loudnorm=I=-18:TP=-1.5:LRA=7'
    opus = os.path.join(OUT, f'{cid}.opus')
    ogg = os.path.join(OUT, f'{cid}.ogg')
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

def norm(s):
    s = s.lower().replace('’', "'")
    s = s.replace("who's", 'whose').replace("i'm", 'i am').replace("can't", 'cannot')
    return re.sub(r"[^a-z0-9' ]", ' ', s).split()

src_hash = hashlib.sha256(open(SRC, 'rb').read()).hexdigest()
src_dur = duration(SRC)
manifest = []
for cid, (ranges, fix, onscreen, board, note) in TABLE.items():
    raw = make_raw(cid, ranges)
    opus = encode(raw, cid)
    heard = blind(opus)
    score = difflib.SequenceMatcher(None, norm(heard), norm(onscreen)).ratio()
    exact = norm(heard) == norm(onscreen)
    base, _, take = cid.rpartition('-')
    row = {'id': cid, 'base_id': base, 'take': take, 'board': board,
           'ranges': ranges, 'fix': fix, 'onscreen': onscreen, 'heard_blind': heard,
           'word_similarity': round(score, 3), 'exact': exact,
           'duration_s': duration(opus), 'note': note,
           'verdict': 'KEEP' if exact else 'REVIEW'}
    manifest.append(row)
    print(f"{cid:28} {row['duration_s']:5.2f}s sim {score:.3f} {row['verdict']:6} | {heard}", flush=True)

json.dump({'source': os.path.basename(SRC), 'source_sha256': src_hash, 'source_duration_s': src_dur,
           'encode': 'opus 32k voip mono 48k + vorbis q4; -18 LUFS',
           'verification': 'each encoded opus blind re-transcribed with faster-whisper small.en, no prompt; exact judged after orthographic normalization only (case/punctuation dropped, who\'s->whose, i\'m->i am, can\'t->cannot)',
           'board_identification': 'Kaifeng 1127 = k5 THE COSMIC ENGINE and Istanbul 1580 = k7 THE OBSERVATORY, by place+date in live/src/levels.js',
           'lines': manifest}, open(os.path.join(OUT, 'manifest.json'), 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
kept = sum(1 for m in manifest if m['verdict'] == 'KEEP')
print(f'WARNING CUT 03 {kept}/{len(manifest)} exact, {len(manifest) - kept} REVIEW kept as alternates -> voice-warnings-03/manifest.json')
