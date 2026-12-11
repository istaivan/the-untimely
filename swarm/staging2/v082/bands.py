"""swarm/staging2/v082/bands.py — measure talking-head BANDS for every speaker tile automatically (claude, build-69).

Muse's demand: "talkinghead BANDS for CLAUDIA + JONATHAN measured". The photo sheets do not exist yet, so this measures
them the moment they do: MediaPipe FaceLandmarker (478 landmarks, offline; model path in $FACE_LANDMARKER) on each 256 px
cell of the atlas, or on any single image. Output: a BANDS object for talkinghead.js, as fractions of the cell:
  eyeY   mean height of both eye centres     eyeDX  half the distance between eye centres
  eyeRX  half an eye's width                 eyeRY  half the eye opening plus lid margin
  mouthY lip seam (inner-lip midline)        mouthRX half the mouth width
  jaw    0.035 default (a gentle drop); 0.03 for tight framing
Cells where no face is found are skipped (talkinghead falls back to DEFAULT_BANDS).
Usage: python bands.py --atlas portraits-photo.webp --order portrait-order.txt > bands.json
       python bands.py --image some.png --key CLAUDIA
"""
import argparse, json, re, sys
import numpy as np
import cv2
import mediapipe as mp

# FaceMesh landmark ids
L_EYE, R_EYE = [33, 133, 159, 145], [362, 263, 386, 374]   # outer, inner, upper lid, lower lid
LIPS = [61, 291, 13, 14]                                     # left corner, right corner, upper inner, lower inner

MODEL = None
def _landmarker():
    global MODEL
    if MODEL is None:
        from mediapipe.tasks import python as mpt
        from mediapipe.tasks.python import vision
        import os
        path = os.environ.get('FACE_LANDMARKER', os.path.join(os.path.dirname(__file__), 'face_landmarker.task'))
        MODEL = vision.FaceLandmarker.create_from_options(vision.FaceLandmarkerOptions(base_options=mpt.BaseOptions(model_asset_path=path), num_faces=1))
    return MODEL

def measure(img):
    h, w = img.shape[:2]
    r = _landmarker().detect(mp.Image(image_format=mp.ImageFormat.SRGB, data=cv2.cvtColor(img, cv2.COLOR_BGR2RGB)))
    if not r.face_landmarks: return None
    p = np.array([[q.x, q.y] for q in r.face_landmarks[0]])
    def eye(ix): o, i, u, d = (p[k] for k in ix); return ((o + i) / 2, abs(i[0] - o[0]) / 2, abs(d[1] - u[1]) / 2)
    (lc, lrx, lry), (rc, rrx, rry) = eye(L_EYE), eye(R_EYE)
    lcorner, rcorner, ui, li = (p[k] for k in LIPS)
    return {
        'eyeY': round(float((lc[1] + rc[1]) / 2), 3), 'eyeDX': round(float(abs(rc[0] - lc[0]) / 2), 3),
        'eyeRX': round(float(max(lrx, rrx) * 1.15), 3), 'eyeRY': round(float(max(lry, rry) + 0.012), 3),
        'mouthY': round(float((ui[1] + li[1]) / 2), 3), 'mouthRX': round(float(abs(rcorner[0] - lcorner[0]) / 2), 3),
        'jaw': 0.035, 'centreX': round(float((lc[0] + rc[0]) / 2), 3),
    }

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--atlas'); ap.add_argument('--order'); ap.add_argument('--image'); ap.add_argument('--key', default='TILE')
    a = ap.parse_args()
    out = {}
    if a.image:
        img = cv2.imread(a.image)
        if img is None: sys.exit('cannot read ' + a.image)
        m = measure(img)
        if m: out[a.key] = m
    else:
        atlas = cv2.imread(a.atlas)
        keys = [re.split(r'\s+', l.strip())[4] for l in open(a.order, encoding='utf-8') if re.match(r'\s*\d+\s', l)]
        rows = atlas.shape[0] // 256
        for i, k in enumerate(keys):
            if i >= rows * 4: break
            cell = atlas[(i // 4) * 256 + 2:(i // 4) * 256 + 254, (i % 4) * 256 + 2:(i % 4) * 256 + 254]
            m = measure(cell)
            if m: out[k] = m
    json.dump(out, sys.stdout, indent=1)

if __name__ == '__main__':
    main()
