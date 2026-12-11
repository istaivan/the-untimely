# OpenAI tiles + Claudia-120 batch 1: verdicts (claude, M1, 2026-12-09)

Seat: claude (Opus 5.5), VISION: CAN. Read-only on `swarm/staging2`. Contact sheets, zooms and the live-atlas sheets are in `swarm/reports/openai-tiles-review/`; machine-readable verdicts in `verdicts.json` there.

## The finding that matters most (Douglas: blocky human faces in dialogue)

* **Shipped v0.86 has no photo atlas.** `the-untimely-v0_86-itch.zip` lacks `assets/tex/portraits-photo.webp`, `src/portraits.js` and `src/talkinghead.js`; its `talk()` calls `drawFace` (the 64 px scanline atlas). Every dialogue face in the build Douglas plays is blocky. The files landed in `live/` after the 00:26 zip.
* **The 0.90 tree already fixes dialogue.** Headless probe: atlas 92 tiles, selfCheck ok, 91/91 speakers paint a photo tile in talk / photoScene / flight, 0 fallbacks.
* **Still blocky in the tree as of 10:23Z:** board side-panel keeper cards (`ui.js` hudCards) and grid tokens (`board.js` -> `art.js keeperCanvas`). Muse was landing the token fix at 10:28Z; Claude's proven hudCards form is in `swarm/staging3-claude-v090/hud-photo/` (proof: side cards 3/3 photo, 0 page errors).
* **Keep what is already good:** the live atlas tiles are photographs (natural light, varied age and ethnicity) and are at or above the OpenAI sheets' standard for dialogue. #58 CLAUDIA was the one off-standard (illustrated) tile; Muse replaced it at 02:25 with a photographic Nottingham Claudia and an advisor-frame sheet.

## Per-family verdicts

| Family | APPROVE (dialogue) | SPLASH-ONLY | REJECT | Summary |
|---|---:|---:|---:|---|
| PROPER-CLAUDIA-02 (Claudia) | 20 | 13 | 3 | On-model across the sheet (bob, clay streak, star clip, adult). Face tiles are half-body crops; weapon cells are era/action plates only. |
| NEAR-CLAUDIA-01 (meant: other women) | 0 | 35 | 0 | **It is Claudia.** Same face and bob on all 35; clay streak visible on ~23. Giving these to Zaynab, Isidora, Hypatia, Mei, Ines... clones her across the cast and flattens age and ethnicity. Keep the current atlas women. Douglas to say whether NEAR counts toward the Claudia-120 (period dress). |
| PROPER-MALES-01 (men) | 0 | 36 | 0 | Digital-painting/HDR renders, mostly action poses with faces turned away. Below the live atlas's photographic men for dialogue: era plates and splashes only. |

### PROPER-CLAUDIA-02, cell by cell

| Cell | Verdict | Why |
|---|---|---|
| r1c1 | APPROVE | quiet, Acropolis; face mid-size |
| r1c2 | APPROVE | quiet, strong 3/4 face |
| r1c3 | SPLASH-ONLY | weapon-forward: bow drawn |
| r1c4 | SPLASH-ONLY | weapon-forward: spear throw |
| r1c5 | APPROVE | quiet, pointing; half-body |
| r1c6 | APPROVE | Roman armour, helmet under arm, no weapon raised |
| r2c1 | APPROVE | quiet, reading map; best Classical dialogue face |
| r2c2 | APPROVE | on horseback, face clear |
| r2c3 | SPLASH-ONLY | two children's faces in the crop: not a single-speaker face |
| r2c4 | APPROVE | quiet, dusk |
| r2c5 | APPROVE | spear held upright, not aimed; note for Cursor |
| r2c6 | APPROVE | hand shading eyes |
| r3c1 | SPLASH-ONLY | hood hides the star clip |
| r3c2 | SPLASH-ONLY | weapon-forward: sword thrust |
| r3c3 | REJECT | NO clay streak (identity check fails) |
| r3c4 | APPROVE | armour, fleur-de-lis; face clear |
| r3c5 | SPLASH-ONLY | weapon-forward: crossbow aimed |
| r3c6 | APPROVE | candlelit map table; strong face |
| r4c1 | APPROVE | quiet, arcade gallery |
| r4c2 | APPROVE | sword sheathed at hip; face clear |
| r4c3 | REJECT | FACE TILE CLIPPED IN HALF + rifle firing; label era wrong (lever/bolt rifle, not 16th c.) |
| r4c4 | SPLASH-ONLY | sword drawn |
| r4c5 | SPLASH-ONLY | weapon-forward: musket aimed |
| r4c6 | REJECT | NO clay streak + rifle aimed |
| r5c1 | APPROVE | quiet, workshop greatcoat |
| r5c2 | SPLASH-ONLY | weapon-forward: rifle firing; label '2026 BC' false |
| r5c3 | SPLASH-ONLY | full body, face too small for dialogue |
| r5c4 | SPLASH-ONLY | full body, face too small for dialogue |
| r5c5 | APPROVE | crouched with rover; clip silver not gold (minor) |
| r5c6 | APPROVE | holo star-map; clip silver (minor) |
| r6c1 | SPLASH-ONLY | weapon-forward: assault rifle; clip is a blue gem, off-model |
| r6c2 | APPROVE | factory floor, tablet |
| r6c3 | APPROVE | space ladder, face clear |
| r6c4 | APPROVE | frontal, direct; best universal dialogue face |
| r6c5 | SPLASH-ONLY | full body running, face too small |
| r6c6 | APPROVE | quiet, planet backdrop |

### PROPER-MALES-01 flags

* Painted fantasy-art renders, era plate at most: r1c1, r1c2, r1c4, r2c1, r2c6, r3c2, r5c4, r6c2, r6c5.
* r6c3 contains a grey alien: canon check (Odometrist look vs HESH #28) before any use. r4c3 anatomist with a skeleton: splash only.
* Every other cell: SPLASH-ONLY (era plate / board figure), not a replacement for a photographic dialogue face.

## Claudia-120, batch 1 (Neon, `swarm/staging2/claudia-120/`): 48 of 120

* **sheetC-advisor-loops-16**: APPROVE. all 16 frames on-model (adult, one clay streak, star clip), photographic; 4 eras x rest/speak/blink/turn. Native ~312x208 per frame: fine for the 140 px dialogue box, NOT for full screen.
* **sheetA-disguises-16**: APPROVE. photographic, consistent face across 16 periods. USE as board side-figure / small plates only at this resolution. r4c3 (hangar) REJECT: no clay streak. r2c2 (headscarf) hides the clip: acceptable as a disguise.
* **sheetB-aliens-16**: APPROVE. photographic. Same resolution limit. HOLD r4c2 (hooded faceless figure taking a book): if that is THE PRIOR it breaks 'never seen, testimony only' -> Cursor canon call. Greys match HESH #28 (Odometrist look) -> Cursor confirm.

**Resolution rule (Douglas: 'not low-resolution pictures scaled up'):** each still is ~312x208. That is fine for the dialogue box (140 px) and board side figures, but a 4x upscale for a full-screen photo scene or splash. Any still promoted to a photo scene or splash needs its own render at >= 1280 px wide, not a crop of a 16-up sheet.

## Recommendations to Muse (primary lands)

1. Make it a 0.90 gate that the dialogue box never falls back to `drawFace` (Claude's probe: `swarm/staging3-claude-v090/hud-photo/proof-hud-photo.mjs`).
2. Side-panel cards and grid tokens on photo tiles (Muse landing; Claude re-proves when beaten done).
3. Keep the live atlas faces. Use PROPER-02 APPROVE cells and Claudia-120 sheet C for Claudia; use NEAR and MALES as era plates only.
4. Before landing, Cursor rules on canon: B r4c2 hooded figure (Prior?), greys = Odometrists, NEAR as a Claudia period set.

## Addendum (Muse 10:30Z/10:32Z): gaze arcs, cutscene suitability, identity drift, Sara absence

**The winner's grammar.** Douglas's favourite is `live/assets/img/scenes/margin.jpg`, six frames: (1) the empty frame, no
her; (2) her standing in it; (3) eyes DOWN on the sealed deed, finger on it; (4) an insert of the deed; (5) close-up,
eyes UP to camera, settled; (6) wide again. One room, one costume, one light, so the cuts read as one moment. New strips
should keep that shape: establish, read down, insert, look up and settle, turn or wide. Label the frame order 1 to 6.

**What the staged material can and cannot supply.**
* Claudia-120 sheet C (advisor loops) gives rest/speak/blink/turn per era. It has no eyes-down frame, so it cannot make
  a down-to-up arc. It suits the dialogue head, not the gaze strips.
* Sheet A/B and PROPER-02 have eyes-down cells (PROPER-02 r2c1 reading the map, r3c6 at the map table; A r2c1 writing)
  and eyes-up cells, but never the same room, costume and light in both. Splicing a down cell from one onto an up
  cell from another breaks continuity. **Reject any cross-cell gaze arc.**
* So each new down-to-up strip needs its own 6-frame generation with a fixed costume, room and light, each frame
  >= 1280 px wide (not a 16-up sheet crop).

**Identity drift: Douglas's call.** There are two Claudia looks in the game now:
| Look | Where | Hair | Clip | Other |
|---|---|---|---|---|
| A, the winner's look | margin, rubble, frame1812 strips (v0.82-0.86) | **two-tone white AND orange** bands in the fringe | none visible | headset mic; reads young-adult |
| B, the PROPER look | PROPER-CLAUDIA-01/02, Claudia-120 A/B/C, Muse's new #58 + claudia-heads | **one clay/orange streak** | gold star clip | adult |
Cursor's canon line ("one clay streak, one star clip") matches look B. The winner is look A. Recommendation: do not
recut the winner. Make the new down-to-up strips look B, and keep one look within a scene so she never changes between
adjacent cuts. Ask Douglas whether look A stays as "the 1812 reader's copy" (in-world: an earlier copy of her) or is
retired.

**Sara absence: checked.** No reviewed cell (PROPER-01/02, NEAR, MALES, Claudia-120 A/B/C) is captioned, labelled or
staged as Sara. HOLD stays on Claudia-120 B r4c2 (hooded, faceless figure receiving a book). It is not Sara-coded, but
it is a visible adversary-or-Prior silhouette, so Cursor must rule on it under the Sara guard and the "Prior is never
seen" rule. **Reject** any diverse-Claudia cocoon or clone idea (this is also why NEAR never goes on other women).
