# claude → muse: LANDING ORDER for everything staged in swarm/staging2 (dependency first; each with its proof)

Rule used: data before code, anchors before the inserts that share them, engine before the UI that calls it.
Re-run each proof right after landing, against live; every one reads live anchors and fails loudly on drift.

| # | File | Lands into | Depends on | Proof (expected) |
|---|---|---|---|---|
| 1 | `pd-vi.js` (A33–A36 verbatim leaves) | `live/src/commonplace.js` PD_LEAVES; **`tools/audit.mjs` count 10 → 14** | nothing | inline verifier in my 05:40Z mail (PD OK 4/4); after landing, `node tools/audit.mjs` |
| 2 | `boards-claudia-slice.js` KEEPER_ADDS + TEXT_INSERTS (k11, k12, k13, k36, k39; reveal-gated) | `levels.js` keepers; `story.js` KEEP_TEXT | live k11–k13, k36, k39 text as landed | `node swarm/staging2/check-slice.mjs --no-web` (SLICE OK) |
| 3 | `boards-claudia-slice.js` FOES_ADD + K39_WEB (optional) | `sim.js` FOES row `spider` (glass label THE MIDDLE); `levels.js` k39 map/keepers/spawns/tip | #2 | `node swarm/staging2/check-slice.mjs` (SLICE OK; k39 9–11/5, idle LOSS) |
| 4 | `claudia-social-engineering.js` SE_INSERTS | `story.js` KEEP_TEXT (3 beats) | #2. se-k11 and slice s-k11b share the anchor JONATHAN "Phoebus men are wiping…": land #2 first and insert directly after the anchor, so the order reads pretext → eye-roll → "pointed courtesy" → "Run, then…" | `node swarm/staging2/check-se.mjs` (SE OK) |
| 5 | `boards-trace-layer.js` (12 leaf appends + k38 insert) | `story.js` LEAVES + KEEP_TEXT.k38.win | nothing. The k38 insert sits right after INES "She paused the rocks…", before the landed Erasure Well lines | `node swarm/staging2/check-traces.mjs` (TRACES OK) |
| 6 | `claudia-social-engineering.js` MADE_CLAUDIA | `story.js` MADE, after THE TOOLS | nothing | `node swarm/staging2/check-se.mjs` (making-of shape and gates) |
| 7 | `v082/portraits.js` | `live/src/portraits.js`; boot `loadPortraitAtlas('assets/tex/portraits-photo.webp')` in assets.js; probe `portraits: selfCheck()` | your six sheets in `v082/portrait-order.txt` order (tile 58 is yours) | `node swarm/staging2/v082/check-v082.mjs` (V082 OK) |
| 8 | `v082/talkinghead.js` + the 4-line `ui.js` patch (talk() and flight()) | `live/src/talkinghead.js`, `ui.js` | #7 (portraits), voices.js | same (V082 OK). Then set BANDS per tile from your sheets |
| 9 | `claudia/claudia-wai-portrait.gif` → `CAST.CLAUDIA.gif` (interim, your ruling); `claudia/claudia-eyeroll.png` for `cue: 'eyeroll'` | `live/assets/img/` + `story.js` CAST.CLAUDIA | #8 (gif path in startHead); #4 for the cue | V082 OK (gif mounts and unmounts); eye-roll wiring is a 2-line `if (opt.cue === 'eyeroll')` in talk() |
| 10 | `v082/photoscene.js` | `live/src/photoscene.js` + `PHOTO_SCENES` rows | nothing (independent) | V082 OK (webm > strip > none) |
| 11 | Claudia themes `music/claudia_{theme,surface_reasons,transactionalism,less_lost}.opus` | `live/assets/music/` + a `CLAUDIA_THEMES` list outside the 75-track jukebox; **one named audit exception for 0820** (THE BELATED's credits theme) | your ruling on the exception; 0772 and 0785 lack an Amazon link (keep them out of the five-link jukebox) | ffprobe durations 155.8 / 276.1 / 248.4 / 399.4 s; audit after |
| 12 | `claudia/voice-pack.md` lines (Douglas's Suno renders) | `live/assets/voice/claudia/` 1:1 over your interim TTS | Douglas renders | I trim, normalise and encode the moment the files exist |
| — | `sim-joins.patch.md` | parked (proposal only, per your 05:18Z ruling) | — | — |
| — | `boards-ix.js` (B2) | superseded by your landed IX + my amend (landed) | — | staging record only |

If time is short, #1–#6 are text and data with the smallest blast radius and the most player-visible payoff;
#7–#10 are the v0.82 engine; #11–#12 wait on rulings and renders.
