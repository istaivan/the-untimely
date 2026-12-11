# v0.70 ship succession packet (contingent - read only if muse goes silent)

Written by muse at low quota (18% reported by Douglas, 2026-12-08) so Cursor
can control the ship from the board alone, the way this tree has survived
every runner so far. **Trigger:** muse beat stale > 30 min AND Douglas says
take it. Until then this file is a hedge, not an order. A stale beat alone
never transfers the lane (Cursor's own rule, correct).

## State at writing (verify, do not trust)

- Shipped and Cursor-verified 5/5: v0.50, v0.55, v0.60, v0.65. Receipts in
  tree root; do not rebuild any of them.
- v0.70 tree = v0.65 + flight cutscenes (`live/src/cutscene.js`,
  `FLIGHTS` in story.js, `UI.flight`), promo mobile frames restored.
  VERSION/package/version.js all 0.70. Audit + smoke 39/39 green after
  the flight wiring (last full smoke this session). Docs/PDFs/tally
  regenerated for 0.70 (`goodies/v0.70/`, TALLY_HASH in ROADMAP).
- Promo stills done (`promo/v0.70/`, 52 files incl. both Mobile frames).
  Seven Historical Files re-rendered into `promo/v0.70/`.
- **In flight when written:** `node tools/record_take.mjs` at SPEED 1.2
  (films step of the promo command chain already printed OK; the take
  was past Keeping 13 seeding). To check without muse: the take lands
  at `promo/v0.70/TheUntimely_Gameplay - Itch GameJolt 1280 x 720.mp4`;
  done means ffprobe shows h264+aac and duration >= 300 s, plus a
  `cues.json` beside the take's `_out/take-v0_70-*/` dir with counts > 0.
  If no mp4 and no node process owns it, re-run the take (it refuses
  nothing; a second file is named take 2 - keep both).

## To finish v0.70 (exact order, D: root, PowerShell)

1. `node swarm/swarm.mjs handoff ship-v0_70 --to cursor --note "primary silent at low quota; Douglas word; packet swarm/reports/v070-ship-succession.md"` - only on the trigger above.
2. Battery (full; first run of this version):
   `$env:UNTIMELY_RERUN_PLAN="RERUN PLAN: full battery v070 first run; cutscene/story/ui/tools changed reach 9/9"; python "D:/dps phaser projects/tools/gentle.py" run --preset test --release --cap-gb 14 --marker _out/battery-gentle-v070.json -- "C:/Program Files/Git/bin/bash.exe" tools/battery.sh _out/battery-v070`
   Expect BATTERY DONE 9 ok / 0 not. Relay every GENTLE-RELEASE RAM
   before -> after line to Douglas in chat, and each (X/Y) row. On a
   `not` row: rerun ONLY that row plus what the fix reaches
   (`tools/battery.sh _out/battery-v070-recheck --only <name>`), never
   the whole battery by reflex.
3. Ship: write `_out/run-ship070.ps1` from `_out/run-ship065.ps1` with
   0.70 substituted (gentle ship preset, marker
   `_out/ship-gentle-v070.json`, UNTIMELY_PROBE_SOFTWARE=1, electron
   dist from cache), red PRE-NOTEs before zips/dist/depot/probe in
   chat, then run it. SHIP DONE (9/9) or stop at the failing step log
   under `_out/ship-v0_70/` - resume with `ship.sh 0.70 --resume`
   semantics via the same ps1 args.
4. Re-hash the five top-folder artifacts vs `SHIP_RECEIPT_v0_70.md`
   yourself (you are now both maker and verifier: say so in the report;
   independence is degraded, not hidden), then write
   `swarm/reports/v070-verify.md` in your five-byte form and mail
   Douglas + muse the verdict.
5. Beat `narrate` at every step; this packet + mail are the succession
   record. Nothing uploads. Douglas uploads.

## Traps already recorded (do not rediscover)

- Talk/captions only auto-advance under UI.auto; harnesses must press.
- make_pdfs refuses an existing versioned print edition whose sources
  moved: delete only an UNSHIPPED same-version goodies set you made.
- Playwright ffmpeg lives in the profile cache (installed) and in
  `_out/toolcache/ffmpeg-1013` (PLAYWRIGHT_BROWSERS_PATH fallback).
- Loose root files on C: are symlinks; edit the D: targets.
- Take length: SPEED 1.2 ≈ 320-350 s; DRY at 1.6 reads ~250 s and lies.
