# SHIP RECEIPT — v0.85

Cut v0_85 on 2026-12-09 00:04 from `D:\DPS Phaser Projects\EARLY transmedia jam 12-08-2026`.

| artifact | bytes | sha256 |
|---|---|---|
| `the-untimely-v0_85-itch.zip` | 209351176 | `ba06414477f5883639bacfa899c8876d3eb4fd786a680c4d2d456450f24564b0` |
| `the-untimely-v0_85_FULL.zip` | 209660791 | `53ba8dfc36c1af5b7f50b9741acd54be5fd21ad2e27a4ca11eb69fd3479cc668` |
| `the-untimely-v0_85_ARCHIVE_FULL.zip` | 953849298 | `d132500557a5bc499d5c05809f019b7af87acc9d48d06ab71ab3d34d2c749ea2` |
| `the-untimely-v0_85-win-unpacked.zip` | 360416772 | `3c3a9b145ee59310a9c9a20260ae2872249cb5f6faebd425402eb8db33d9ec53` |
| `the-untimely-v0_85-win64.exe` | 308176467 | `e051b51f5d942161bf6e18f5a12e9332e647dabebce985bdee62792ee283d861` |

## Gates actually run

- `bash tools/battery.sh` — syntax, kernel parity (7 modules vs JS twins), the headless campaign sim (13 Keepings, autopilot and idle), content audit, polyasset gameplay, line count, the PDF goodies, the UE5 native build, browser smoke
- `tools/package_zips.py` — itch / FULL within itch's 1000-file / 500 MB Kind=HTML ceilings
- `node tools/verify_asar.mjs` — what electron-builder packed
- packaged `win-unpacked` EXE probe (muted, offline): UNTIMELY_SMOKE_SUCCESS

  - ok  version 0.85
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
  - ok  keepings 39 (32 year-bearing + 4 bridges + 3 true-date)
  - ok  hall_of_keepers score includes years and relics, an empty chronicle earns no place
  - ok  leaves 67 (39 canonical + 28 chronicle)
  - ok  reliquary 47/47 prior games
  - ok  stemma 8 sigla · 25 apparatus entries
  - ok  character_voices 90/91 distinct
  - ok  campaign_autopilot 200/200 years · lost: none
  - ok  chronicle_autopilot 28/28 errands kept · 0 years by design · lost: none
  - ok  other_shore 64x64 + 4 planetoids · citadel 54 steps on foot · gates 12
  - ok  flights 16 flights rigged (7 joins, gate hops, annex firsts)
  - ok  midi_visualiser music bar canvas and Web Audio analyser available
  - ok  goodies 6/6 PDFs inside the package
  - ok  listen_ipc streaming services; javascript: refused

## Honest limits

- The EXE is unsigned; SmartScreen will warn on first run.
- Windows only on the desktop side; the itch HTML zip is the portable path.
- Opus everywhere (the house call since 2026-11-20): a browser without Ogg Opus plays the game silently (the music bar says so).
- The six PDF goodies are separate itch downloads in `goodies/v0.85/itch-downloads/` (also inside the game's Archive).
- Nothing was uploaded. Douglas uploads.
