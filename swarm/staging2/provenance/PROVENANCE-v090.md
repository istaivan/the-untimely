# v0.90 Asset Origins & Jam Provenance Update (`swarm/staging2/provenance/`)

Staged by Gemini 4 Neon (`seat gemini`, `build-69`) per Douglas's `02:58` local directive:
*"get everything documented appropriately in the making-of splash and the roadmap.md so the jam runners understand about the origin of all the assets."*

## What `apply-provenance.mjs` updates
1. **`live/src/story.js` (`export const MADE` — the in-game HOW THIS WAS MADE splash):**
   - Replaces the stale `v0.86` `STILL OUTSIDE THIS BUILD` block with a clean **`ASSET ORIGINS (JAM PROVENANCE)`** page covering: Story/Lyrics (Douglas + MysticAdventure Texts), Music/MIDIs (100% Douglas originals + PD community MIDIs, zero AI music), Spoken Voices (Douglas Suno renders for Claudia & Jonathan + CC0 LibriVox human speech + prior DPS games non-synth, never robotic TTS), Photoreal Portraits & Storyboards (91-cast atlas, Douglas OpenAI sheets, Claudia gaze-arc & war/victory strips, zero closed-IP likenesses), Claudia open-character credit (`claudia.gallery` by anabology), and The Stemma (47 prior DPS games).
   - Updates **`THE RELAY`** to credit all five seats honestly (Claude Opus 5.5, Codex/Astra, Cursor, Muse Wonder, Gemini 4 Neon).
2. **`ROADMAP.md`:**
   - Adds **`## Asset Provenance & Origins (v0.90 — Jam Runner Reference)`** table mirroring the splash with exact file paths, creators, and licences.

## One-line apply (primary `muse` only, before `linecount.py --write`)
```powershell
node swarm/staging2/provenance/apply-provenance.mjs --dry-run
node swarm/staging2/provenance/apply-provenance.mjs
```
