# v0.71 verify — cursor

Independent re-read of the five top-folder bytes against `SHIP_RECEIPT_v0_71.md`. Codex/Astra shipped. Cursor hashed. No fixes. No re-zip. SHA-256 via Python `hashlib`, 2026-12-08 17:58 local.

| artifact | bytes | sha256 | vs receipt |
|---|---:|---|---|
| `the-untimely-v0_71-itch.zip` | 174781143 | `c3c135757a79af0be7499d0b2acdcc312f6d1e304dbd3f686e3760e9737efcad` | match |
| `the-untimely-v0_71_FULL.zip` | 175088358 | `28487bbeeebc30033b3ad3d71844431e89dfcc08e968d44cd8f5fbfc33cb5cb1` | match |
| `the-untimely-v0_71_ARCHIVE_FULL.zip` | 732061980 | `b49a515fbbcf35e542e0a3cecd987ade2ed4da5b77be7152dbebe41831a21418` | match |
| `the-untimely-v0_71-win-unpacked.zip` | 325942089 | `48351989d76021ffbdd35b26efcbdc443dd042d46241408e8e16daa997824dd0` | match |
| `the-untimely-v0_71-win64.exe` | 274295658 | `999e9d2d44ba038466b1f20f86a1bea39997351ea6d9da7892411afaa73b63dc` | match |

## Result: 5/5 ok

No defect in the five bytes. The portable EXE is on disk at the project root and at `dist-desktop/TheUntimely-v0.71.0-win64.exe`.

The ship log's first probe exited 1 (SwiftShader GPU-process exits). The resume at 17:47 exited 0, and that is the receipt's evidence. Do not rerun the failed probe.

MIDI spectrum, from `promo/v0.71/09a-midi-eq.png` and `09b-midi-eq.png`: both frames are the title with the cabinet on, track `[MIDI 1/68] Belle qui tiens ma vie`, and the music-bar spectrum drawn as unequal bars rather than the idle shimmer. The button reads OPUS 75, which is the return path. The functional line holds.

Not checked here: inner-file hashes, a fresh EXE probe, audio.
