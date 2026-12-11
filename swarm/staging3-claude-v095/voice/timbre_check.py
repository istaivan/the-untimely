"""Shape similarity (mean-centred 40-band log-mel, voiced frames) of each clip to Claudia, Sara and its carrier."""
import sys, json, glob
from pathlib import Path
import numpy as np
HERE = Path(__file__).resolve().parent; ROOT = HERE.parents[2]
sys.path.insert(0, str(ROOT / "swarm/staging2/polyasset-voiceblend"))
import voiceblend as vb
def prof(x):
    p = vb.voiced_mel_profile(x); return p - p.mean()
def cos(a, b): return float(np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b) + 1e-12))
claudia = prof(vb.decode_audio(HERE / "_claudia/timbre.wav"))
sara = prof(np.concatenate([vb.decode_audio(Path(f)) for f in sorted(glob.glob(str(ROOT / "live/assets/voice/sara/*.opus")))[:40]]))
car = {"fogarty": prof(vb.decode_audio(HERE / "_src/fogarty_03-04.mp3", 20, 200)), "availle": prof(vb.decode_audio(HERE / "_src/availle_06.mp3", 30, 210))}
print("ref: claudia~sara %.3f  claudia~fogarty %.3f  claudia~availle %.3f" % (cos(claudia, sara), cos(claudia, car['fogarty']), cos(claudia, car['availle'])))
for f in sys.argv[1:]:
    p = prof(vb.decode_audio(Path(f)))
    c = 'availle' if 'counsel' in f else 'fogarty'
    print("%-40s ->claudia %.3f  ->sara %.3f  ->carrier %.3f" % (Path(f).stem, cos(p, claudia), cos(p, sara), cos(p, car[c])))
