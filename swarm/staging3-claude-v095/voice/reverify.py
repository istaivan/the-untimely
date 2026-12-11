"""Re-verify already-blended clips (whisper word-for-word) and write their manifest rows."""
import json, re, sys, subprocess
from pathlib import Path
import numpy as np
from faster_whisper import WhisperModel
HERE = Path(__file__).resolve().parent
ids = json.load(open(HERE / 'done-ids.json'))
jobs = {j['id']: j for f in ['jobs-final-a.json', 'jobs-final-b.json'] for j in json.load(open(HERE / f))}
segs = {'fogarty': json.load(open(HERE / 'fogarty_segments.json', encoding='utf-8')), 'availle': json.load(open(HERE / 'carrier_segments.json', encoding='utf-8'))}
wm = WhisperModel("small.en", device="cpu", compute_type="int8", cpu_threads=3, local_files_only=True)
w = lambda t: re.findall(r"[a-z]+", t.lower())
rows = []
for cid in ids:
    j = jobs[cid]
    text = j.get('find') or j.get('text') or " ".join(segs[j['carrier']][j['file']][i]['text'] for i in range(j['a'], j['b'] + 1)).strip()
    f = HERE / 'clips' / f'{cid}.opus'
    s16 = np.frombuffer(subprocess.check_output(["ffmpeg", "-loglevel", "error", "-i", str(f), "-ac", "1", "-ar", "16000", "-f", "f32le", "-"]), dtype=np.float32)
    sg, _ = wm.transcribe(np.pad(s16, (3200, 8000)), language="en", temperature=0, beam_size=5, vad_filter=False, condition_on_previous_text=False)
    heard = " ".join(s.text.strip() for s in sg).strip()
    ok = w(heard) == w(text)
    rows.append({"id": cid, "text": text, "carrier": j['carrier'], "whisper_heard": heard, "expected_text": text, "false_friend_pass": ok, "seconds": round(len(s16) / 16000, 3), "law": "alpha 0.9 clamp 1.4"})
    print(("PASS " if ok else "NOT  ") + cid, heard, flush=True)
json.dump(rows, open(HERE / 'manifest-done.json', 'w'), indent=1)
print("REVERIFY DONE", sum(r['false_friend_pass'] for r in rows), "/", len(rows))
