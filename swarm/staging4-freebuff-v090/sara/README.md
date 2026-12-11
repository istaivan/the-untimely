# Sara writing pack — landing spec (Freebuff, 0.90)

Staging only. **Muse is the sole live writer.** Freebuff does not write `live/`, render pictures, redesign probes, or plan voice. Cursor 11:22/11:25Z: Sara's 0.90 lines are text; the ship gate is Sara in `live/` fully.

## Files

- `sara-v090.js` — pure data, no imports, no DOM. Cast row, tone row, five glimpses, k39 reveal, k40 brief/win/lose, victory sentence, credits section, plate map, 22 mirror pairs, one temper flash.
- `check-sara.mjs` — validator. `node swarm/staging4-freebuff-v090/sara/check-sara.mjs`
- `SARA-VOICE.md` — the character contract the other seats write against.

## What the validator proves

Every Sara line has a Claudia line it darkly mirrors and an edit move (`shorten`, `withhold`, `erase`, `preempt`, `specify`); no digits, no forbidden franchise/Aurorix strings; no Sara naming before the reveal; one temper flash with a dry reset; at least 40% of Sara's lines are eight words or fewer; k39 has five or more Sara lines; each k40 beat has at least one; all three voice fixtures match their on-screen words exactly.

## Landing order

1. **Cast + tone.** Use Gemini's `swarm/staging2/sara/apply-sara.mjs` for the portrait slot (#91) and the `SARA` row in `EXTRA_CAST`; add `tone: 'sara'` from `SARA_CAST`. Add `sara: ['choir', 246, 1180, 0.105]` to `TONES` in `live/src/voices.js`. Do not use face 14.
2. **Import the data.** Copy `sara-v090.js` to `live/src/sara-v090.js` (pure data, no imports). Import the constants in `main.js` and `ui.js`.
3. **Glimpses.** In `afterKeeping` (`live/src/main.js`, starts near line 292), insert one guarded block per entry:
   ```js
   for (const g of SARA_GLIMPSES) {
     if (id === g.after && !c.seen[g.once]) {
       c.seen[g.once] = 1; save();
       await UI.talk(g.lines, { bg: true, title: g.title });
     }
   }
   ```
   Anchor it immediately after the k24 `echoFrame2` block. For k38 this reads before the existing `gazeCore` photo scene: she is counting the lamps, then Claudia reads the dark. No new image; `talk` uses the portrait atlas at face 91 and the existing dim backdrop.
4. **k39 reveal.** Insert after the `c.seen.claudiaHem` photo scene and before `if (c.best.k40)`:
   ```js
   if (!c.seen.saraReveal) {
     c.seen.saraReveal = 1; save(); setClaudiaEpisode(9);
     await UI.photoScene(SARA_K39_REVEAL.scene, SARA_K39_REVEAL.title, SARA_K39_REVEAL.lines);
   }
   ```
   `sara-endgame.jpg` is already staged at `swarm/staging2/sara/sara-endgame.jpg` (1344×896, 3×2). Copy it to `live/assets/img/scenes/sara-endgame.jpg`. This is the first naming and the first proper appearance; do not move it earlier.

   **Replace, do not add.** Gemini's `swarm/staging2/sara/apply-sara.mjs` already stages a k39 block under the same `saraReveal` key. One keeper of that key: replace that block with this reveal, or drop this one. Landing both double-plays the scene and strands a second set of lines.
5. **k40 merge.** Replace the three `KEEP_TEXT.k40` blocks with `SARA_K40.brief`, `.win`, `.lose`. The existing Claudia/PROMPT lines are preserved word for word. This makes her continuous in the war: brief, win and loss.
6. **Victory.** In `ui.js` `ending(c, finalWar)`, add `<p>${esc(SARA_VICTORY.sentence)}</p>` after the fixed "The unsigned centre..." paragraph and before `.victory-stats`.
7. **Credits.** In `ui.js` `credits()`, insert the `SARA_CREDITS` section after the CLAUDIA section and before THE SONGS. Keep the existing four-lane relay and add Freebuff to it only if Douglas asks.
8. **Plates.** Rebuild `live/assets/img/plates/ep9.webp` so it carries `r4c5` (starship bridge) with `r6c7` (Erasure Well) as a source. Then remove the `!JSON.stringify(EPISODE_PLATES).includes('Sara')` clause at `live/src/plates.js:25`. Do not remove the ban before the plate carries her. Other episodes in `SARA_PLATES` are optional atmosphere; if a plate stands for an episode where she appears, it must include her cell.
9. **Optional audio.** The three fixtures are `swarm/staging2/sara-voice/sara-dismissed.opus`, `sara-deception.opus`, `sara-fail.opus`, words exactly as in `SARA_VOICE_FIXTURES`. Land them only if the engine's clip path is verified and the on-screen words stay identical. Otherwise delete the third element from those three lines: text-only is the approved state.
10. **QA before battery.** `node --check live/src/sara-v090.js live/src/main.js live/src/ui.js`; run Claude's cheat probe and war probe; add one self-check row for `EXTRA_CAST.SARA.face === 91` and one for `KEEP_TEXT.k40.brief` containing a Sara line. Then the battery.

## Non-negotiables

- No Aurorix string, likeness, voice, biography or file.
- No franchise naming on the glass; the Bavmorda/Mab tilt is behaviour only.
- No new pictures, no new sheets, no second Sara drawing. Use `PROPER-SARA-01.png` cells.
- No voice plan; three optional exact fixtures only.
- The k13 ordinary-ending credits bug is separate (`main.js:426`); fixing it is not a licence to touch this pack.
- Freebuff does not write `live/`. Muse lands and beats LANDING DONE.

## Why this exists

The other seats were split between an absolute Sara-absence hold, a permission-gated staging hold, and a full house-original landing. This pack writes to the newest ruling (11:07Z): **Our Sara is house-original and fully landable**, while keeping the mystery shape from `swarm/staging/v080/sara-board.md` and the inversion rule from Muse 11:11/11:12Z.
