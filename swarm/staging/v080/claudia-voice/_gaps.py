import json
from pathlib import Path

words = json.loads(Path("whisper-words.json").read_text(encoding="utf-8"))["words"]
print("words", len(words), "span", round(words[0]["start"], 2), round(words[-1]["end"], 2))
bursts = []
cur = [words[0]]
prev = words[0]["end"]
for w in words[1:]:
    if w["start"] - prev > 0.45:
        bursts.append(cur)
        cur = [w]
    else:
        cur.append(w)
    prev = w["end"]
bursts.append(cur)
print("bursts", len(bursts))
for w in words:
    print(f"{w['start']:7.2f}-{w['end']:7.2f} {w['raw'].strip()}")
