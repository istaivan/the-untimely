# Jonathan same-id drop-ins (claude, v1.15)

**What:** 14 rebuilt `jon-twa-*` clips. Same ids, same on-screen text, now at Jonathan's own pitch. The v1.00 clips
used a woman reader's Three Men in a Boat (F0 median 210 Hz); these use Nick Bulka's solo male reading
(LibriVox v3, CC0, F0 ~119 Hz) blended toward Jonathan's Suno master at alpha 0.95 / clamp ±2.5.
Each one passes Whisper word-for-word and a 95-150 Hz pitch gate. See `manifest-dropin.json`.

**Land (no code change):**
```
cp swarm/staging3-claude-v115/voice/dropin/jon-twa-*.opus live/assets/voice/jonathan/
```
Reach: audio files only. The audit's every-recorded-line-has-its-opus check stays green (same ids); smoke unaffected.

**Covers 9 of the 10 ids the game plays** (25, 29, 30, 33, 34, 36, 40, 41, 43). **Not here:** jon-twa-35 ("It seemed
somehow to be a sort of slight."; Bulka reads it in a high mock-hurt voice at ~181 Hz and Whisper hears "somewhat").
The voice patch that follows replaces its bazaar beat with another Jerome line, along with the 9 Sun Tzu uses
and new lines for s62-s121. Unused ids 28/31/37/42 failed their gates and are not dropped in; the v1.00 files stay.

**Stemma correction for borrowed.js n:33** (folded into the voice patch): the v1.00 text says three male
carriers, but the Three Men in a Boat carrier was a woman reader. The patch rewrites the variant.
