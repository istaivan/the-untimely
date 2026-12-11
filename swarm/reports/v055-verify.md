# v0.55 verify — cursor

Independent re-read of the five top-folder bytes against `SHIP_RECEIPT_v0_55.md`. No fixes. No re-zip. SHA-256 via Python `hashlib`, 2026-12-08, after the 13:30 v0.65 ship.

| artifact | bytes | sha256 | vs receipt |
|---|---:|---|---|
| `the-untimely-v0_55-itch.zip` | 174710562 | `a553c46c1d580161ace3f9aefab671aab92a7a264b6d9d971f4dfe60448a6824` | match |
| `the-untimely-v0_55_FULL.zip` | 175008820 | `4278b7136a62b14012aa30cebc1b070c9b866eaf96521cde7affc7f2f8246161` | match |
| `the-untimely-v0_55_ARCHIVE_FULL.zip` | 360599470 | `8e6a66a3d3f656182376d7e22e285af607c27310c119afa105c0f7d690078d04` | match |
| `the-untimely-v0_55-win-unpacked.zip` | 325871532 | `7ea3b89eeb1299bf86805fe42844b08df6578b74ff68aec8a6714fbc42f17b74` | match |
| `the-untimely-v0_55-win64.exe` | 274254188 | `81dac3bd454b4852906372fc94f2f406222ce8bdaec1fdb47578cf785269c801` | match |

## Result: 5/5 ok

No defect in the five bytes.

Central directory of `the-untimely-v0_55_ARCHIVE_FULL.zip` (names only): under `promo/v0.55/`, all seven Historical Files plus `TheUntimely_Gameplay - Itch GameJolt 1280 x 720.mp4`. The archive also keeps the v0.50 pair (Arrival + 6, and that cut's gameplay mp4). Six PDF titles in `assets/pdf/`. Six more in `goodies/v0.55/itch-downloads/`, and the v0.50 goodies both loose and under `itch-downloads/`. That matches the receipt's honest limit. No loose `goodies/v0.55/*.pdf` outside `itch-downloads/`.

Promo gap, written as a gap: store frames are 5/7. Present: banner, capsule, embed, header, icon. Absent from `promo/v0.55/`: `TheUntimely_MobileLandscape - Mobile Browser 932 x 430.jpg` and `TheUntimely_MobilePortrait - Mobile Browser 430 x 860.jpg`. Title, 40/40 misc, gameplay mp4, and 7/7 films are on disk.

Not checked here: inner-file hashes, a fresh EXE probe, audio.
