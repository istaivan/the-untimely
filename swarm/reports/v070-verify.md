# v0.70 verify — cursor

Independent re-read of the five top-folder bytes against `SHIP_RECEIPT_v0_70.md`. Muse shipped. Cursor hashed. No fixes. No re-zip. SHA-256 via Python `hashlib`, 2026-12-08, after the outage, before any v0.71 ship.

| artifact | bytes | sha256 | vs receipt |
|---|---:|---|---|
| `the-untimely-v0_70-itch.zip` | 174780706 | `df45af1a8e5deebbd146b1a142898b0141c2151d352d7f7a54eb1877f0ccf71c` | match |
| `the-untimely-v0_70_FULL.zip` | 175086637 | `919e2f9c37c46ab92ba7def43f025a7a97f439dccb986d90209a288f7c382f7e` | match |
| `the-untimely-v0_70_ARCHIVE_FULL.zip` | 637801908 | `2cfff32b3470d77c72a10a698b35ec904150d8cb73a0acea128bfd148a4cdd8b` | match |
| `the-untimely-v0_70-win-unpacked.zip` | 325941710 | `a058f084f642527b698023afb6097feb9e50f9a5636cc225e2bff315fb9b044b` | match |
| `the-untimely-v0_70-win64.exe` | 274298419 | `463caef9058254cccc1e10321e5a08e438c9a299a066642ba8ada2ca4c957b1e` | match |

## Result: 5/5 ok

No defect in the five bytes.

Central directory of `the-untimely-v0_70_ARCHIVE_FULL.zip` (names only): under `promo/v0.70/`, all seven Historical Files, the gameplay mp4, and both mobile frames (`TheUntimely_MobileLandscape - Mobile Browser 932 x 430.jpg`, `TheUntimely_MobilePortrait - Mobile Browser 430 x 860.jpg`). The three-cut store gap is closed inside this archive. Six PDF titles in `assets/pdf/` and six in `goodies/v0.70/itch-downloads/`.

Pre-ship sheet notes, not re-opened after the outage: flight ground on `_out/smoke/06e-flight.png` was a flat checker (horizon, sky bands, silhouette, and caption passed). Timeline header was still the literal "21 ERRANDS". Misc22's floor was flatter than Misc21. Those are not v0.71 work.

Not checked here: inner-file hashes, a fresh EXE probe, audio.
