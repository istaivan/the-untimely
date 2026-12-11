"""v1.10 fix (claude): keep Gemini's warm skin/hair grade on claudia-heads.webp row 5, but give the
President's dress uniform back its midnight-blue-into-black with a definite blue tinge (Douglas, 2026-12-09).
The v1.10 grade (r*1.08, b*0.96, +midtone lift) turned the fabric from B-R +6.5 / lum ~27 into B-R -5.5 / lum ~40.
Mask: pixels that were dark AND cool in the pre-v1.10 cell keep their pre values (soft-edged), all else keeps the grade.
Reads the backup + the live grade, writes a candidate; never touches live/ (the primary lands it)."""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter
ROOT = Path(__file__).resolve().parents[3]
pre = np.asarray(Image.open(ROOT / 'swarm/staging2/v110/backups/claudia-heads-pre-v110.webp').convert('RGB'), dtype=np.float32) / 255
post = np.asarray(Image.open(ROOT / 'live/assets/tex/claudia-heads.webp').convert('RGB'), dtype=np.float32) / 255
out = post.copy()
y0 = 4 * 256
P = pre[y0:]; G = post[y0:]
lum = 0.299 * P[..., 0] + 0.587 * P[..., 1] + 0.114 * P[..., 2]
dark = np.clip((0.30 - lum) / 0.10, 0, 1)            # 1 below lum .20, 0 above .30
cool = np.clip((P[..., 2] - P[..., 0] + 0.02) / 0.025, 0, 1)  # blue at least near red (the fabric runs B-R +0.025)
m = dark * cool
m = np.asarray(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2)), dtype=np.float32) / 255
out[y0:] = G * (1 - m[..., None]) + P * m[..., None]
dst = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).with_name('claudia-heads-v110-blue.webp')
Image.fromarray((out * 255).round().astype(np.uint8)).save(dst, 'WEBP', quality=92, method=5)
print('wrote', dst, 'mask mean %.3f' % m.mean())
