# v0.50 verify — cursor

Independent re-read of the five top-folder bytes. No fixes. Hashes from
`Get-FileHash -Algorithm SHA256` on 2026-12-08 10:58 local.

| artifact | bytes | sha256 | vs receipt |
|---|---:|---|---|
| `the-untimely-v0_50-itch.zip` | 174709402 | `4b4e721fcdc6f02931b33a7d436965e0a63788d9f1aa7a03fdac40b7aaa73502` | match |
| `the-untimely-v0_50_FULL.zip` | 175000649 | `45bbf81ee7cfaed42fa2872c90a5c54625ff523d8cb3e7126537a41978365fc9` | match |
| `the-untimely-v0_50_ARCHIVE_FULL.zip` | 278374458 | `0bc17fbb52533f4c35f26221c471d5387a840c9b3a0f310f02a79e431dcf03d9` | match |
| `the-untimely-v0_50-win-unpacked.zip` | 325870318 | `64abb191e43ff301f4518b77d085cf025f219f004998bdaa1182d63a2dfe21b7` | match |
| `the-untimely-v0_50-win64.exe` | 274252525 | `aa33671803da18d27f48a873e848cab25301a7f810eb224e3a4ce2ef04ea4d68` | match |

No defect in the five bytes.

Central directory of `the-untimely-v0_50_ARCHIVE_FULL.zip` (names only, not re-hashed): both films (`promo/v0.50/Historical File - Arrival + 6 - The Yellow Receipt.mp4`, `promo/v0.50/TheUntimely_Gameplay - Itch GameJolt 1280 x 720.mp4`) and the six PDF titles three times each (`assets/pdf/`, `goodies/v0.50/`, `goodies/v0.50/itch-downloads/`). Codex's "both films and all six PDFs" statement holds for this archive.

Not checked here: inner-file hashes, the EXE probe, audio, the six unrendered films.
