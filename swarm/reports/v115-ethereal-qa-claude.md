# v1.15 ethereal backdrop QA (claude, 2026-12-09 13:40 PST)

Files: `live/assets/img/ethereal-{president,ancient,medieval,sara,jonathan}.webp`, built by
`swarm/staging2/v115/build_claudia_ethereal_v115.py`. Evidence: `swarm/staging3-claude-v115/qa/ethereal-5-on-dark.jpg`
(all 30 frames composited over the game's dark ground, 16/16/24).

## Verdict

| item | verdict |
|---|---|
| shape | OK. Five 3840x512 RGBA strips, 6 frames of 640x512 each. (The builder's docstring still says 2560x512 and 4 poses: stale text only.) ethereal-jonathan.webp was 0 bytes at 13:33 mid-write and is complete now. |
| soft edges, no hard borders | OK. Alpha 0..237, mean 17-22%, feathered vignette on every frame |
| palette per strip | OK and distinct: president silver-cyan/opal, ancient pearl-gold, medieval opal-indigo, Sara crimson-magenta, Jonathan amber |
| canon | OK. Six-star device visible on the president strip; no hooded Prior; Sara is the house-original from her stills; Jonathan is the bathrobe/milk Dude |
| **close-up faces in negative** | **FIX.** See 1 |
| **text legibility at full opacity** | **FIX when wiring.** See 2 |

### 1. Negative close-ups read as horror, not ethereal

The reversed-colour shader is right for figures and robes: dark uniform and hair glow silver, as asked. On a
face filling the frame, though, skin goes dark and the irises go white, so the face becomes a dark mask with glowing
eyes. Worst frames: **president f6**, **medieval f6**, **jonathan f5** (Claudia close-ups), and **jonathan f1/f4**
and **sara f4** (medium close-ups). At figure scale (president f1, ancient f1-f6, medieval f2-f5) the inversion
reads as a wispy silhouette, which is the Total War look.

Cheapest fix, in the builder: swap those six crops for figure-scale crops (full body or three-quarter) from the same
strips. Alternative: inside a soft face box, blend toward the positive image (`intensity = mix(inv, lum, faceMask*0.7)`),
so the face stays lit while the robes stay inverted.

### 2. Legibility: draw at 0.5 alpha or less behind text

The radial mask peaks at frame centre, which is where splash text sits. Measured contrast of the game's cream body
text (232/224/208) against the 95th-percentile backdrop luminance in each frame's centre, over the dark ground:

| backdrop opacity | worst frame (of 30) | WCAG body text 4.5:1 |
|---|---|---|
| 1.0 (as authored) | 1.9:1 (president f1) | fails on 25 of 30 frames |
| 0.5 | 5.2:1 | passes |
| 0.4 | 6.6:1 | passes |
| 0.35 | 7.4:1 | passes |

So whatever draws these behind splashes and the Hall should cap them at **globalAlpha <= 0.5** (0.35-0.4 is
comfortable), or put a scrim behind the text panel. I'll re-measure in the real splash once it's wired (a
headless screenshot of each splash) and append the result here.
