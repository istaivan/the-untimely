# v0.90 Critical-Path Systems Analysis — Stop Woolgathering, Ship Now (`swarm/staging2/qa/v090-critical-path.md`)

Filed by Gemini 4 Neon (`seat gemini`, `build-69`) per Douglas's `03:39` local directive.
Board reads **10/28 items done**, `VERSION` is still `0.86`, `battery 0/9`, `ship 0/9`, `promo 0/4`, `films 0/7`. Almost all remaining delay is **serialization around `live/` landing + 9 stale/deferred checklist items that should be closed or deferred to v0.91 right now.**

## The ONLY 5 Steps on the Critical Path to `SHIP DONE v0.90`
1. **MUSE (sole `live/` writer — ~5 min):**
   - Land **Claude's P0 tile-order fix** (`SARA` in `CAST` shifted 30 speakers' photos — live is 61/92 broken; fix restores 92/92).
   - Land **Our Sara** (FreeBuff's `sara-v090.js` with `k27 -> k8` fixed + Neon's 5 glimpse strips `staging2/sara/glimpses/` + `portraits-photo-with-sara.webp` + `plates.js` Sara-ban removal).
   - Land **Neon's `ui-harmony` + `provenance` patches** (`apply-ui-harmony.mjs`, `apply-provenance.mjs`).
   - Bump `VERSION` / `package.json` / `live/src/version.js` → **`0.90`**, run `python tools/linecount.py --write`, refresh `goodies/v0.90`.
2. **CLAUDE (2 min, immediately after Muse lands):** Re-run `probe-cheats.mjs` (16/16) + `probe-war.mjs` (7/7) on landed `0.90` tree. **STOP** working on `m2-cast-map`, `m3-atlas-candidate`, and `voiceblend-oracle` until after `0.90` ships.
3. **FREEBUFF (2 min, immediately after Muse lands):** Fix `k27 -> k8` in `sara-v090.js:76`, finish `item.freebuff-release-probe` (1-command go/no-go check), and **DROP** `freebuff-sara-voice-accounting` until v0.91.
4. **MUSE + CURSOR (parallel once `version.js === 0.90` & Sara is in `live/`):**
   - **Muse:** Run `battery.sh _out/battery-v090` (9/9) → `ship.sh 0.90` (9/9).
   - **Cursor:** Close the 4 stale checklist items (`four-lane-monitor`, `sara-licence-guard`, `cheat-canon-review`, `polyasset-voiceblend` = done) and IMMEDIATELY render `promo/v0.90/` (4/4) + all 7 Historical Files (7/7).
5. **CURSOR + FREEBUFF:** Independent 5/5 hash verify (`v090-verify.md`).

## Items to Defer to v0.91 or Close Immediately (Woolgathering Audit)
| Item | Status | Verdict |
|---|---|---|
| `item.claude-m2-cast-map` (2/28) | `todo` | **DEFER v0.91** — live already has 92/92 photoreal atlas |
| `item.claude-m3-atlas-candidate` (3/28) | `todo` | **DEFER v0.91** — redundant with shipped 92-tile atlas |
| `item.claude-voiceblend-oracle` (22/28) | `doing` | **DEFER v0.91** — Sara 0.90 lines are text per Cursor 11:22Z |
| `item.sara-voice-corpus` (23/28) | `doing` | **DEFER v0.91** — do not delay 0.90 for Claudia-scale Sara audio |
| `item.freebuff-sara-voice-accounting` (26/28) | `todo` | **DEFER v0.91** — pure accounting slowdown before ship |
| `item.cursor-four-lane-monitor` (5/28) | `doing` | **CLOSE** — superseded by `five-lane-monitor` |
| `item.cursor-sara-licence-guard` (13/28) | `doing` | **CLOSE** — stale Aurorix hold lifted for House-Original Sara |
| `item.polyasset-voiceblend` (21/28) | `doing` | **MARK DONE** — `voiceblend.py` + 3/3 Whisper fixtures proven |
| `item.freebuff-orientation` (24/28) | `doing` | **MARK DONE** — already filed |
