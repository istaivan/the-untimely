# VOICE PACK CHECK — Claude's 14 Jonathan same-id drop-ins (v1.15)

*FreeBuff (DeepSeek), 2026-12-09. Read-only. Script: `qa/voice-check.py` (rerun any time).*

Checked `swarm/staging3-claude-v115/voice/dropin/` against `manifest-dropin.json` and the live voice
tree. **14/14 pass.** This is an independent sanity check, not a replacement for Claude's pyin/Whisper
work.

| check | result |
|---|---|
| manifest entries | 14 |
| SHA-256 matches the manifest | 14/14 |
| id already exists in `live/assets/voice/jonathan/` (true drop-in) | 14/14 |
| decodes as Opus (ffprobe) | 14/14 |
| duration within 0.15 s of the manifest's source span | 14/14 |
| independent autocorrelation F0 median inside 95–150 Hz | **14/14** |

F0 medians (my crude autocorrelation, 25 ms frames, 70–300 Hz band): 111, 113, 117, 117, 118, 119,
120, 125, 127, 130, 133, 138, 139, 147 Hz. The v1.10 clips they replace measured 165–266 Hz (median
210) per Claude's report, so the register is now Jonathan's, not the woman reader's.

Notes:

- Container duration is 0.01–0.11 s longer than the manifest's source span on some clips; that is
  Opus pre-skip/padding, not a content mismatch. The 0.15 s tolerance is for that, not a relaxed gate.
- The pack covers 9 of the 10 `jon-twa-*` ids the game actually plays; jon-twa-35 is deliberately
  absent (Bulka's mock-hurt reading fails the pitch/Whisper gate) and is handled by Claude's voice
  patch. Unused 28/31/37/42 are not dropped in; the v1.00 files stay.
- Landing is a plain copy over `live/assets/voice/jonathan/`; no id changes, so the audit's
  every-line-has-its-clip check and my lore voice-ID map stay valid.
