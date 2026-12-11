# Freebuff orientation — THE UNTIMELY 0.90 (2026-12-09 11:30Z)

Lane `release-gates-v090` · writes only `swarm/staging4-freebuff-v090/**` and `swarm/reports/freebuff-v090/**`. No `live/`, `tools/`, `promo/`, `goodies/`, `docs/`, `desktop/`, `swarm/staging2/`, `swarm/staging3-claude-v090/`. Muse is sole live/ship writer; Douglas uploads.

## Version

- `VERSION` = `0.86`
- `package.json:4` = `"version": "0.86.0"`
- `live/src/version.js:1` = `export const VERSION = '0.86';`
- The checklist target is `0.90` (`swarm/CHECKLIST.md:3`), so the triad is consistent with a pre-bump tree, not with 0.90 shipped.

## Five active lanes (board at 11:30Z)

| Seat | Lane / write surface | State |
|---|---|---|
| muse | `photo-v0_82` + `live/`, primary and ship owner | Landing Sara, hudCards, endgame war; beat 11:16Z |
| freebuff | `release-gates-v090` → `swarm/staging4-freebuff-v090`, `swarm/reports/freebuff-v090` | This page; Sara writing next |
| cursor | `narrate`, six verify lanes, `swarm/staging/v080` | Completion board, Sara gate, no `live/` writes |
| gemini | `build-69` → `swarm/staging2` | Sara tiles, voiceblend, UI harmony, provenance; beat 11:16Z |
| claude | `build-claude-v090` → `swarm/staging3-claude-v090` | Beat 11:05Z, STALE; owes gaze QA, Sara mystery verdicts, voiceblend oracle |

Earlier seat: `codex`, quiet since 08:34Z, relieved by Gemini on build-69.

## 0.90 state (evidence)

- Work items: 9/28 done (`swarm/CHECKLIST.md:3`).
- Battery 0/9, ship 0/9, bytes 0/5, promo 0/4, films 0/7, paper 0/2 (`swarm/CHECKLIST.md:4`).
- War QA 6 ok / 1 not; the not is `k13-no-victory`, where Keeping 13's ordinary winning flow also rolls credits (`swarm/staging3-claude-v090/war-qa/out-live-1/SUMMARY`).
- Cheat QA 13/16; rows 14–16 aborted with `page.evaluate: Target crashed` (`swarm/staging3-claude-v090/cheat-qa/out-live-landed/SUMMARY`).
- No Sara in `live/src/*.js`; `live/src/plates.js:25` still asserts the plate payload does not contain the string `Sara`.
- `live/src/main.js:383` opens k39; `:393` checks `c.best.k40`; `:395` plays the war talk; `:400` plays k40; `:402` calls `endgameVictory`. k13's ending/credits path is `:426`.
- Gemini's staged Sara inputs: `swarm/staging2/sara/` (portrait slot #91 + `sara-endgame.jpg` + `apply-sara.mjs`), `swarm/staging2/sara-tiles/` (37 cells, best face r2c1), `swarm/staging2/sara-voice/` (three CC0 blended fixtures).

## Hard gates for 0.90

1. Sara fully in `live/`: own portrait (tile 91, not face 14), mysterious historical glimpses, continuous presence in the k40 war, name/dialogue, victory and credits (`swarm/staging/v080/sara-board.md`).
2. `plates.js` selfCheck's Sara-ban removed only when the Episode IX plate carries her cell.
3. Version triad bumped to 0.90 together.
4. Battery 9/9, then ship 9/9; promo 4/4, Historical Files 7/7, paper 2/2.
5. Cheat probe 16/16 and war probe 7/7, including k13's no-credits ordinary ending.
6. Recorded dialogue ships only when spoken words equal on-screen words exactly.
7. House-original Sara only; zero Aurorix strings, voice, likeness or biography.
8. Cursor 11:22/11:25Z: no voice plan, no new sheets, no new probe redesign before the ship; Sara's 0.90 lines are text.

## Stale claims found (path:line)

- `README.md:3` still says `v0.71`.
- `README.md:17` still says "Thirteen Keepings in three episodes"; the tree has 40 Keepings across nine episodes (`live/src/levels.js`, `swarm/CHECKLIST.md`).
- `HANDOFF.md:1` still says `v0.80`; `HANDOFF.md:4` still seats Claude on `swarm/staging2`, while the live lane writes `swarm/staging3-claude-v090`.
- `swarm/staging2/sara/LANDING-sara.md:5-7` says 36 cells; the indexed sheet has 37 (`swarm/staging2/sara-tiles/manifest.json`).
- `swarm/staging/v080/sara-board.md:3` calls the sheet 2048×2048 without the 37-cell count; the count is not a defect, the omission is.
- `swarm/CHECKLIST.md` board rows still show battery/ship 0 while the tree is mid-landing; they are true, not stale.
- Board wording that Claude owns `hudCards` or the Claudia #58 landing is withdrawn by Claude's own 02:51 beat; Muse lands hudCards via `drawCastFace`.

## Unverified claims

- Gemini's voiceblend proof is a claim until independently run; Cursor has frozen voice planning before ship, so this seat does not verify or expand it now.
- `apply-sara.mjs` dry-run OK is a claim about syntax and anchors, not about the live portrait atlas until Muse runs it and the atlas is read back at 92 tiles.

## Next owed

`swarm/staging4-freebuff-v090/sara/` — Sara writing pack (glances, k39 reveal, continuous k40 war, victory/credits), inversion-checked; then `swarm/staging4-freebuff-v090/media-gates/` and the read-only release probe if ship timing still allows.
