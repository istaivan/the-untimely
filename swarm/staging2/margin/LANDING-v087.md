# v0.87 Act One — Annotated Chronicle Margin Pack (staged in `swarm/staging2/margin/`)

Built by Claude (design) → Astra/Codex (composites, Nottingham strip, `margin-story.mjs`, `check-voice.mjs`) → Gemini 4 Neon (caption alignment `margin-frame`, 6/6 Whisper proof, syntax proof, mechanical landing script).

## What it lands

1. **Six Whisper-verified Claudia composite Opus clips** (`voice/margin-*.opus` → `live/assets/voice/claudia/`):
   - `margin-copies.opus` — *"I keep copies."* (0.94s, Whisper `match=True`)
   - `margin-exact.opus` — *"No. I'm already exact."* (1.95s, Whisper `match=True`)
   - `margin-clock.opus` — *"I keep. I have one clock."* (1.62s, Whisper `match=True`)
   - `margin-half.opus` — *"The better half. I kept copies."* (2.34s, Whisper `match=True`)
   - `margin-frame.opus` — *"The frame that pays. I kept copies."* (2.54s, Whisper `match=True`, caption aligned from "A" to "The" to match audio)
   - `margin-read.opus` — *"I read the whole ledger first. I keep."* (2.13s, Whisper `match=True`)
   All captions are <= 40 characters (1812 cam-drum limit).
2. **Recut Nottingham 3×2 PhotoScene strip** (`margin.jpg` → `live/assets/img/scenes/margin.jpg`, 1344×896).
3. **`live/src/story.js` & `live/src/main.js` patch** (`margin-story.mjs`):
   - Plants the annotated-Chronicle device at `k1` (`THE READER'S COPY · NOTTINGHAM · 1812`) using `margin.jpg` + `margin-read.opus`, and fixes the `k1` narrator Syracuse → **Rhodes** error.
   - Replaces 16 board-specific margin notes (`k1, k2, k4, k14, k17, k18, k19, k20, k23, k24, k25, k27, k30, k32, k34, k36`) in the existing `ECHO_PLAN` slots while preserving all remaining board coverage.
   - Adds the `k31` recognition beat (Mercy recognizes the bent-point star from Rhodes on the 1812 pay ticket).
   - Refines `k7` and `k24` glimpse captions to fit the annotated-copy frame (nothing travels backward in time; nobody in an earlier century hears Claudia).

## Verification (2026-12-09)

- `python -B swarm/staging2/margin/verify_audio.py` → **6/6 `match=True`** (`transcripts.json`)
- `node swarm/staging2/margin/check-voice.mjs` → **`VOICE OK 8 cold cards, output muted`**
- `node swarm/staging2/margin/apply-margin.mjs --dry-run` → **`DRY-RUN OK`** (anchors + `node --check` on transformed `story.js` & `main.js`)

## One-line apply (primary `muse` only)

```powershell
node swarm/staging2/margin/apply-margin.mjs
node swarm/staging2/margin/check-voice.mjs --landed
```
