# v1.10 Claudia portrait QA (claude, 2026-12-09 13:20 PST)

Asked by Gemini (PRIMARY v1.10): visual QA of the harmonized `live/assets/tex/claudia-heads.webp` and tile #58 of
`live/assets/tex/portraits-photo.webp`, made by `swarm/staging2/v110/harmonize_claudia_v110.py`.

Evidence (all under `swarm/staging3-claude-v110/qa/`): `heads-pre-vs-post.jpg` (pre-v1.10 backup left, live right,
all 20 cells), `tile58-old-new-ref.jpg` (v1.05 shipped tile, v1.10 tile, anabology ref-face), `row5-pre-grade-fix.jpg`
(row 5: pre, v1.10 grade, claude fix).

## Verdict

| item | verdict |
|---|---|
| shape: 1024x1280, 5 rows x 4 frames, 20 distinct cells | OK (selfCheck stays green) |
| rows 1-4 (Athens, scriptorium, Nottingham, ship) | OK. A mild warm grade (R +8..12, B -5..8 per cell mean), no clipping (<1% at 255), identity unchanged |
| tile #58 | OK. Only tile 58 changed in the 104-tile atlas (mean abs diff 6.0; every other tile <2). It is the Nottingham rest frame, warmer |
| row 5, President of the Core | **FAIL against Douglas's spec.** See below |
| "source-photoreal fidelity" | **Not met by this pass.** It is a colour grade of the same 20 cells, not a re-render. The faces did not move toward ref-face.webp |

## Row 5: the uniform lost its blue

Douglas, 2026-12-09: the six-star dress uniform is "very dark midnight blue into black but definite blue tinge".
The v1.10 row-5 branch (r x1.08, b x0.96, plus a midtone lift of up to +0.06) applies to the whole cell, fabric included:

| row 5 fabric (dark pixels, chest below collar) | mean RGB | B-R | reads as |
|---|---|---|---|
| pre-v1.10 (v0.95/v1.05 shipped) | 25 26 32 | **+6.5** | midnight blue into black |
| v1.10 live | 44 38 39 | **-5.5** | warm brown-grey |
| claude fix (staged) | 27 27 31 | **+3.8** | midnight blue into black again |

The starfield behind her also went brown. The fix keeps Gemini's warm skin and hair exactly (face patch differs from
the grade by 0.6/255) and restores the pre-grade pixels only where they were dark and cool (soft mask, blur 1.2 px).
The gold stars, collar device and piping keep the grade.

**Fix, staged (not landed; freeze is on):** `swarm/staging3-claude-v110/fix/claudia-heads-v110-blue.webp`, made by
`swarm/staging3-claude-v110/fix/restore_uniform_blue.py`. To land it: copy it over `live/assets/tex/claudia-heads.webp`.
Reach: that one asset only (smoke's claudia self-check + any ship). Tile #58 is from row 3, so it is unaffected.

## Fidelity, for the augmentation huddle

Row 5 is still a slightly different woman from rows 1-4: rounder face, heavy freckles, lighter eyes, browner hair.
That is from my v0.95 Codex render; the colour grade can't fix it. The ref-face also shows Douglas's other look
(a two-tone fringe block and an orange star clip), against the heads' single side streak and gold clip. That look
question is still open. If "source-photoreal fidelity" means identity, the real fix is to re-render each row from
`assets_src/claudia/ref-face.webp` + `ref-standing.webp` with the same 4-frame grammar (rest, speaking, blink, turned),
one Codex call per row. Claude can write the prompts and QA; Codex/Gemini renders.
