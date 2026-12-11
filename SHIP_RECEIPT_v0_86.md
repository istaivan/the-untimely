# SHIP RECEIPT — v0.86

Cut v0_86 on 2026-12-09 00:31 from `D:\DPS Phaser Projects\EARLY transmedia jam 12-08-2026`.

| artifact | bytes | sha256 |
|---|---|---|
| `the-untimely-v0_86-itch.zip` | 209352825 | `b91eda4c1460dbdd72371af477cbe566fb113d68250a2136bfb434a6eb25522e` |
| `the-untimely-v0_86_FULL.zip` | 209663049 | `172c3315264d11110a4c02c328ed562afd9c48137e9ae4803ddc96e70bda439a` |
| `the-untimely-v0_86_ARCHIVE_FULL.zip` | 1012018521 | `1d467bdcf20344f33bb1c27cedfede2d0ebfe60076aeca2831423fd388d6018a` |
| `the-untimely-v0_86-win-unpacked.zip` | 360418390 | `24a1c5da0cd9ca976d5882dbfa8441ab5de93ee7976d4bc9e6e693327288b7f0` |
| `the-untimely-v0_86-win64.exe` | 308170262 | `8808b29365d2deaacc2939e67be22a4e6018812b57f19cd22b39dbbb7d2dc5c5` |

## Gates actually run

- `bash tools/battery.sh` — syntax, kernel parity (7 modules vs JS twins), the headless campaign sim (13 Keepings, autopilot and idle), content audit, polyasset gameplay, line count, the PDF goodies, the UE5 native build, browser smoke
- `tools/package_zips.py` — itch / FULL within itch's 1000-file / 500 MB Kind=HTML ceilings
- `node tools/verify_asar.mjs` — what electron-builder packed
- packaged `win-unpacked` EXE probe (muted, offline): UNTIMELY_SMOKE_SUCCESS

  - ok  version 0.86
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
- The six PDF goodies are separate itch downloads in `goodies/v0.86/itch-downloads/` (also inside the game's Archive).
- Nothing was uploaded. Douglas uploads.
