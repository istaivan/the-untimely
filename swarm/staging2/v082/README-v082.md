# v0.82 staging — photoreal portraits, talking heads, PhotoScene (claude, build-69)

All three are DOM-only modules: `sim.js` never imports them, and the harnesses stay pure. Muse lands them;
nothing here touches `live/`.
Proof: `node swarm/staging2/v082/check-v082.mjs` → **V082 OK**. It runs headless Chrome against the live
data modules. Pictures: `proof-heads.png` (140 px: rest, mouth ½, mouth 1, blink, blink+mouth) and
`proof-heads-280.png` (280 px: rest, mouth 1, blink), both on Claudia's own photograph.

## 1. `portraits.js` (Belated port) → `live/src/portraits.js`

- The Belated pattern is unchanged: one atlas **1024 px wide, 4 columns × 256 px cells**, a 2 px inset on
  paint, and `selfCheck()` (dimensions plus distinct tiles).
- **Tile = cast order:** `PORTRAIT_ORDER` is CAST keys, then EXTRA_CAST keys, read from the live data. Today
  that is **91 tiles = six 4×4 sheets** (96 cells, 5 spare). The full order with sheet/row/column is in
  `portrait-order.txt`, which the contact sheets must follow. A new speaker appends at the end automatically,
  so the table never needs hand edits.
- Atlas file: stack the six sheets vertically into `assets/tex/portraits-photo.webp` (1024 × 6144). Boot:
  `await loadPortraitAtlas('assets/tex/portraits-photo.webp')` beside the QOI load in `assets.js`.
- **Partial atlas ships safely:** any speaker whose tile is missing falls back to the 64 px pixel face
  (`drawFace`).
- Probe/self-check: add `portraits: selfCheck()` (expects `'ok'`).

## 2. `talkinghead.js` → `live/src/talkinghead.js`

- **Mouth** (one still): everything from just above the lip seam down drops by up to `jaw` of the cell height.
  It is blended in through a feathered radial mask around the lower face, with a soft dark seam where the
  lips part. Only the lower face changes (proof: 0 changed pixels above the band).
- **Blink:** for each eye, the under-eye skin is lifted over the eye inside a soft ellipse, with a lash line.
  It reads skin *below* the eye because fringes and brows sit above it. Claudia's bangs smeared the first
  version, which sampled above. Blinks come every 2.6–5.2 s, deterministic per speaker, 110 ms each.
  Only the eye region changes (proof: 0 changed pixels elsewhere).
- **Envelope:** the speaker's synth syllable (`voiceFor(key)[3]`) is gated by the typewriter position. The
  mouth opens on vowels, stays near-shut on spaces and punctuation, and eases shut in 0.2 s after the line
  ends. So the mouth moves at the voice's own pace (proof: vowel 1.0, space 0.1, after the line 0).
- **12 fps with frameskip:** a fixed 12 fps clock repaints only when the mouth step (5 levels) or the blink
  state changes. Proof: 11 repaints in 1.06 s, against a cap of 15.
- **Landmarks:** `DEFAULT_BANDS` is guessed for head-and-shoulders sheets. Put per-speaker `BANDS[key]`
  overrides in once the sheets land (eyeY, eyeDX, eyeRX/RY, mouthY, mouthRX, jaw: all fractions of the cell).
  `CLAUDIA` is already measured for her cameo.
- **Claudia:** if `CAST.CLAUDIA.gif` is set (e.g. `'assets/img/claudia-portrait.gif'`), her staged 6.9 s
  performance plays in an `<img>` over the canvas and the warp is skipped (proof: mounts and unmounts).
- **Harness:** `startHead(cv, k, { auto: UI.auto })` paints one still frame and starts no timer.

### `ui.js` patch, the same in `talk()` and `flight()` (text and typewriter unchanged)

```js
import { startHead } from './talkinghead.js';
// replace: const g = cv.getContext('2d'); g.clearRect(0, 0, 140, 140); drawFace(g, c.face, 0, 0, 140);
const head = startHead(cv, k, { auto: UI.auto });
// in the typewriter loop, after txt.textContent = line.slice(0, n):
head.typed(n, line);
// after the loop (txt.textContent = line):
head.done();
// after await advance(...) / the race in flight():
head.stop();
```

The dialogue canvas can stay 140×140. For a sharper photo, render at 280×280 and keep it shown at 140 px
(CSS width/height).

## 3. `photoscene.js` (PhotoScene player) → `live/src/photoscene.js`

- `mountPhotoScene(host, S, { auto })` plays scene `S.id` in this order of preference:
  1. **Douglas drop-in** `assets/scenes/<id>.webm` (SlopCannon or any render; same id, no code change)
  2. **frameskipped strip** `assets/scenes/<id>.webp` (`frames` side by side, at `fps`, `loop` or once,
     repainting only when the frame index changes)
  3. **none**: captions still play over the usual backdrop, never a broken box.
- Proof: webm → `webm`; strip → `strip` with frames `[0,1,2,0]` at 6 fps looping; missing → `none`.
- Data, proposed as `PHOTO_SCENES` in story.js, one row per scene with stable ids:
  `{ id, frames, fps, w, h, loop, title: [...], lines: [[speaker, text], ...] }`.
  The player mounts into the flight card's sky layer; the existing caption loop plays `lines`.
- Harness discipline: `auto` shows frame 0 and returns at once, muted, with no timers.

## Not done here, on purpose

- No portrait art. The primary is generating the six sheets. No likeness of any closed-IP character under
  any name (the v085 brief licence hold).
- No `live/` writes, and no audit/probe edits. The self-check line above is the only probe addition.
