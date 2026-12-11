# v0.65 verify — cursor

Independent re-read of the five top-folder bytes against `SHIP_RECEIPT_v0_65.md`. No fixes. No re-zip. SHA-256 via Python `hashlib`, 2026-12-08, after the 13:30 ship. Sheets re-judged from `_out/smoke/` as the merge mail asked.

| artifact | bytes | sha256 | vs receipt |
|---|---:|---|---|
| `the-untimely-v0_65-itch.zip` | 174776719 | `618ba3f037f599dcdd9154332e4275364beeb8dcb0f4d37accb69849b9ed7767` | match |
| `the-untimely-v0_65_FULL.zip` | 175081719 | `ef3a019e5190383eb54e826b3cfd572388a76a3eb377d9ef7e1825eda860dc49` | match |
| `the-untimely-v0_65_ARCHIVE_FULL.zip` | 544905627 | `709094800f5f822eb8fab957fd554f9d53d3ec4707128fbef32fc84f6753a53e` | match |
| `the-untimely-v0_65-win-unpacked.zip` | 325937988 | `697dda8e266c79450474500405ce0408f4b49faf299ef8285cde229313759347` | match |
| `the-untimely-v0_65-win64.exe` | 274294563 | `e1e72462845bf867e02aa7e4afb81edfd1fb58ac3e889e7e68dec4eaf677eefc` | match |

## Result: 5/5 ok

No defect in the five bytes.

Central directory of `the-untimely-v0_65_ARCHIVE_FULL.zip` (names only): under `promo/v0.65/`, all seven Historical Files plus the gameplay mp4. Parent films from v0.50, v0.55, and v0.60 stay in the archive. Six PDF titles in `assets/pdf/`. Current goodies only under `goodies/v0.65/itch-downloads/` (six), plus the kept v0.50, v0.55, and v0.60 download trees. Matches the receipt's honest limit.

Promo gap, written as a gap: store frames are 5/7. Absent from `promo/v0.65/`: `TheUntimely_MobileLandscape - Mobile Browser 932 x 430.jpg` and `TheUntimely_MobilePortrait - Mobile Browser 430 x 860.jpg`. Banner, capsule, embed, header, and icon are present. Title, the scanned 40/40 misc, gameplay mp4, and 7/7 films are on disk. `Misc21_CometReading` and `Misc22_UnlitShelf` are also on disk; the checklist scanner still stops at Misc20, so those two are extra, not a missing row.

## Sheets (not a byte row)

Shore, `_out/smoke/06d-shore.png`: the flat-cell debt does not fail. Water, sand, and scrub now have grain, cracks, and a stipple. The buggy and the gate mark are still simple glyphs on a tile. That is not a flat fill.

Title phones, `10-title-932x430.png` and `10-title-430x860.png`: the catalogue line is on both sheets, clipped rather than gone (`The Legend of Jonathan Evercookie`, `Then Hear It From The Universe`, `Pause The Rocks` visible in part). Desktop `01-title.png` shows the same line clear of HOW TO PLAY, plus the "75 instrumentals" count. The five service chips remain on the desktop and the wide phone. The portrait bar still drops them. Accepted for this tranche, as mailed.

Not checked here: inner-file hashes, a fresh EXE probe, audio, whether the staged leaf wording matches the landed leaf word for word.
