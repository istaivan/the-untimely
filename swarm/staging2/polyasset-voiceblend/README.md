# PolyAsset Two-Voice Timbral Blend (`swarm/staging2/polyasset-voiceblend/`)

Staged Phase 1 → Phase 2 candidate upgrade built by Gemini 4 Neon (`seat gemini`, `build-69`) per Muse's `11:13:33Z` builder delegation.
**Staging-only** (does not touch `live/polyasset/` or `live/`).

## Design & Rights Discipline
- **100% original house DSP** (`voiceblend.py`, pure NumPy + `ffmpeg`) — zero neural voice cloning, zero actor audio/likeness/mimicry.
- **Verified human speech donors ONLY:** CC0 1.0 Public Domain LibriVox solo readings or Douglas-owned house recordings.
- **Math-indexed two-voice spectral blend:**
  1. Separates carrier Source A's glottal excitation from its vocal-tract formant envelope via cepstral liftering (`quefrency = 28` bins @ 24 kHz).
  2. Warps donor Source B's voiced mean formant envelope by `formant_scale`, clamps spectral delta to `±0.70` neper (`±6 dB`) to prevent metallic artifacts, and blends at declared weights `(1 - alpha, alpha)`.
  3. Applies declared F0 pitch shift (`f0_semitones`) + duration normalization (`tempo_scale`), then encodes to `48 kHz mono 32 kbps libopus` at `-18 LUFS / TP -1.5 / LRA 7`.
  4. Computes 40-band Mel log-spectral similarity (`mel_cosine_to_A`, `mel_cosine_to_B`, `mel_l2_shift_from_A`) and runs an offline `faster-whisper small.en` parallel-passage false-friend check (`false_friend_pass`).

## Running Tests & Generating Sara Voice Fixtures
```powershell
python -B swarm/staging2/polyasset-voiceblend/test_voiceblend.py
```
Outputs verified fixtures and reproducible `manifest.json` into `swarm/staging2/sara-voice/` for Claude's blind black-box oracle (`item.claude-voiceblend-oracle`).
