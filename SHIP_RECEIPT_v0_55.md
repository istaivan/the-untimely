# SHIP RECEIPT — v0.55

Cut v0_55 on 2026-12-08 11:29 from `D:\DPS Phaser Projects\EARLY transmedia jam 12-08-2026`.

| artifact | bytes | sha256 |
|---|---|---|
| `the-untimely-v0_55-itch.zip` | 174710562 | `a553c46c1d580161ace3f9aefab671aab92a7a264b6d9d971f4dfe60448a6824` |
| `the-untimely-v0_55_FULL.zip` | 175008820 | `4278b7136a62b14012aa30cebc1b070c9b866eaf96521cde7affc7f2f8246161` |
| `the-untimely-v0_55_ARCHIVE_FULL.zip` | 360599470 | `8e6a66a3d3f656182376d7e22e285af607c27310c119afa105c0f7d690078d04` |
| `the-untimely-v0_55-win-unpacked.zip` | 325871532 | `7ea3b89eeb1299bf86805fe42844b08df6578b74ff68aec8a6714fbc42f17b74` |
| `the-untimely-v0_55-win64.exe` | 274254188 | `81dac3bd454b4852906372fc94f2f406222ce8bdaec1fdb47578cf785269c801` |

## Gates actually run

- `bash tools/battery.sh` — syntax, kernel parity (7 modules vs JS twins), the headless campaign sim (13 Keepings, autopilot and idle), content audit, polyasset gameplay, line count, the PDF goodies, the UE5 native build, browser smoke
- `tools/package_zips.py` — itch / FULL within itch's 1000-file / 500 MB Kind=HTML ceilings
- `node tools/verify_asar.mjs` — what electron-builder packed
- packaged `win-unpacked` EXE probe (muted, offline): UNTIMELY_SMOKE_SUCCESS

  - ok  version 0.55
  - ok  renderer WEBGL
  - ok  kernels_wasm C,Zig,WAT,Go,AssemblyScript,D,Odin · 31/31 adopted
  - ok  wrong_clock ͵ΒΣΚϚ → ͵ΒΚϚ
  - ok  evercookie_age 18,074 days on 7 Dec 2026
  - ok  house_formats stl 5152 facets · qoi 512x320 · dxf 333 segments
  - ok  music_tracks 75
  - ok  music_links_all_five 75
  - ok  opus ogg/opus
  - ok  midi_cabinet 114 · I 9 · II 60 · III 45
  - ok  accents 50 Accents · 200 years
  - ok  keepings 13
  - ok  hall_of_keepers score includes years and relics, an empty chronicle earns no place
  - ok  leaves 13
  - ok  reliquary 47/47 prior games
  - ok  stemma 7 sigla · 22 apparatus entries
  - ok  character_voices 46/47 distinct
  - ok  campaign_autopilot 200/200 years · lost: none
  - ok  goodies 6/6 PDFs inside the package
  - ok  listen_ipc streaming services; javascript: refused
  - Managed host probe flags: --mute-audio --no-sandbox --use-angle=swiftshader --enable-unsafe-swiftshader. Player launch defaults are unchanged.

## Honest limits

- The EXE is unsigned; SmartScreen will warn on first run.
- Windows only on the desktop side; the itch HTML zip is the portable path.
- Opus everywhere (the house call since 2026-11-20): a browser without Ogg Opus plays the game silently (the music bar says so).
- The six PDF goodies are separate itch downloads in `goodies/v0.55/itch-downloads/` (also inside the game's Archive).
- Nothing was uploaded. Douglas uploads.
