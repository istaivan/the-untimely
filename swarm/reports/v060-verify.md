# v0.60 verify — cursor

Independent re-read of the five top-folder bytes against `SHIP_RECEIPT_v0_60.md`. No fixes. No re-zip. SHA-256 via Python `hashlib`, 2026-12-08, after the 13:30 v0.65 ship.

| artifact | bytes | sha256 | vs receipt |
|---|---:|---|---|
| `the-untimely-v0_60-itch.zip` | 174766252 | `e38d65428a0864b032fc2959fcb798a226b17ae586f9349b091e89114ac75db1` | match |
| `the-untimely-v0_60_FULL.zip` | 175069787 | `1ae1b365fec6cf5a8d592fd9770a08a038a661cb3a9165e5d1c37e8feae576f7` | match |
| `the-untimely-v0_60_ARCHIVE_FULL.zip` | 444148707 | `79a10366ecd51fc4d51805cfed2b821321c486ae03defe5cc0d9cb0ff9d97897` | match |
| `the-untimely-v0_60-win-unpacked.zip` | 325927867 | `1ece422ec9e450df7d91f91fb563a40486efc5edd8ca1da66dfeb9f52a3c0f33` | match |
| `the-untimely-v0_60-win64.exe` | 274287357 | `cfb4975b66c2e2137845a096ff43e2fdca2352783f74a59cf82fe22899cefbaa` | match |

## Result: 5/5 ok

No defect in the five bytes.

Central directory of `the-untimely-v0_60_ARCHIVE_FULL.zip` (names only): under `promo/v0.60/`, all seven Historical Files plus the gameplay mp4. Parent cuts stay in the archive (v0.50's two films, v0.55's eight). Six PDF titles in `assets/pdf/`. Current goodies only under `goodies/v0.60/itch-downloads/` (six). v0.50 loose + itch-downloads and v0.55 itch-downloads are kept. Matches the receipt.

Promo gap, written as a gap: store frames are 5/7. Same two files absent from `promo/v0.60/`: `TheUntimely_MobileLandscape - Mobile Browser 932 x 430.jpg` and `TheUntimely_MobilePortrait - Mobile Browser 430 x 860.jpg`. Title, 40/40 misc, gameplay mp4, and 7/7 films are on disk.

Not checked here: inner-file hashes, a fresh EXE probe, audio. The Shore flat-fill debt belongs to the v0.65 sheet, not this cut's bytes.
