# SHIP RECEIPT — v0.60

Cut v0_60 on 2026-12-08 12:18 from `D:\DPS Phaser Projects\EARLY transmedia jam 12-08-2026`.

| artifact | bytes | sha256 |
|---|---|---|
| `the-untimely-v0_60-itch.zip` | 174766252 | `e38d65428a0864b032fc2959fcb798a226b17ae586f9349b091e89114ac75db1` |
| `the-untimely-v0_60_FULL.zip` | 175069787 | `1ae1b365fec6cf5a8d592fd9770a08a038a661cb3a9165e5d1c37e8feae576f7` |
| `the-untimely-v0_60_ARCHIVE_FULL.zip` | 444148707 | `79a10366ecd51fc4d51805cfed2b821321c486ae03defe5cc0d9cb0ff9d97897` |
| `the-untimely-v0_60-win-unpacked.zip` | 325927867 | `1ece422ec9e450df7d91f91fb563a40486efc5edd8ca1da66dfeb9f52a3c0f33` |
| `the-untimely-v0_60-win64.exe` | 274287357 | `cfb4975b66c2e2137845a096ff43e2fdca2352783f74a59cf82fe22899cefbaa` |

## Gates actually run

- `bash tools/battery.sh` — syntax, kernel parity (7 modules vs JS twins), the headless campaign sim (13 Keepings, autopilot and idle), content audit, polyasset gameplay, line count, the PDF goodies, the UE5 native build, browser smoke
- `tools/package_zips.py` — itch / FULL within itch's 1000-file / 500 MB Kind=HTML ceilings
- `node tools/verify_asar.mjs` — what electron-builder packed
- packaged `win-unpacked` EXE probe (muted, offline): UNTIMELY_SMOKE_SUCCESS

  - ok  version 0.60
  - ok  renderer WEBGL
  - ok  kernels_wasm C,Zig,WAT,Go,AssemblyScript,D,Odin · 31/31 adopted
  - ok  wrong_clock ͵ΒΣΚϚ → ͵ΒΚϚ
  - ok  evercookie_age 18,074 days on 7 Dec 2026
  - ok  house_formats stl 9592 facets · qoi 512x320 · dxf 333 segments
  - ok  music_tracks 75
  - ok  music_links_all_five 75
  - ok  opus ogg/opus
  - ok  midi_cabinet 114 · I 9 · II 60 · III 45
  - ok  accents 50 Accents · 200 years
  - ok  keepings 13
  - ok  hall_of_keepers score includes years and relics, an empty chronicle earns no place
  - ok  leaves 34 (13 canonical + 21 chronicle)
  - ok  reliquary 47/47 prior games
  - ok  stemma 7 sigla · 24 apparatus entries
  - ok  character_voices 46/47 distinct
  - ok  campaign_autopilot 200/200 years · lost: none
  - ok  chronicle_autopilot 21/21 errands kept · 0 years by design · lost: none
  - ok  other_shore 64x64 + 4 planetoids · citadel 54 steps on foot · gates 12
  - ok  goodies 6/6 PDFs inside the package
  - ok  listen_ipc streaming services; javascript: refused
  - Managed host probe flags: --mute-audio --no-sandbox --use-angle=swiftshader --enable-unsafe-swiftshader. Player launch defaults are unchanged.

## Honest limits

- The EXE is unsigned; SmartScreen will warn on first run.
- Windows only on the desktop side; the itch HTML zip is the portable path.
- Opus everywhere (the house call since 2026-11-20): a browser without Ogg Opus plays the game silently (the music bar says so).
- The six PDF goodies are separate itch downloads in `goodies/v0.60/itch-downloads/` (also inside the game's Archive).
- Nothing was uploaded. Douglas uploads.
