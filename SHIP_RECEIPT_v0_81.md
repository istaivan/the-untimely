# SHIP RECEIPT — v0.81

Cut v0_81 on 2026-12-08 22:33 from `D:\DPS Phaser Projects\EARLY transmedia jam 12-08-2026`.

| artifact | bytes | sha256 |
|---|---|---|
| `the-untimely-v0_81-itch.zip` | 207836833 | `668c491fd9890bbe7e6abb21d64ea6de2d7f4361ad0f091bdea4a8a67e2b2408` |
| `the-untimely-v0_81_FULL.zip` | 208146452 | `87dcf5a90c14433d0d1efbe181accf7e44787e7fbaeab0433fe8ceaeeffed817` |
| `the-untimely-v0_81_ARCHIVE_FULL.zip` | 894167967 | `3b2bb9a3a9f9379773affd85f46773d0968fa7646666d05f7dab6c8cf48a83a6` |
| `the-untimely-v0_81-win-unpacked.zip` | 358911649 | `94c54aeb5d8a728997e95302cd8f21c120320549de3469bca956a0b8111a0290` |
| `the-untimely-v0_81-win64.exe` | 306665916 | `3703c216f089a0d1256a178d7cef1894c374924b3c74f982daf5b8de5b26640c` |

## Gates actually run

- `bash tools/battery.sh` — syntax, kernel parity (7 modules vs JS twins), the headless campaign sim (13 Keepings, autopilot and idle), content audit, polyasset gameplay, line count, the PDF goodies, the UE5 native build, browser smoke
- `tools/package_zips.py` — itch / FULL within itch's 1000-file / 500 MB Kind=HTML ceilings
- `node tools/verify_asar.mjs` — what electron-builder packed
- packaged `win-unpacked` EXE probe (muted, offline): UNTIMELY_SMOKE_SUCCESS

  - ok  version 0.81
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
- The six PDF goodies are separate itch downloads in `goodies/v0.81/itch-downloads/` (also inside the game's Archive).
- Nothing was uploaded. Douglas uploads.
