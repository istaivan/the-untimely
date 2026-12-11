# SHIP RECEIPT — v0.50

Cut v0_50 on 2026-12-08 10:40 from `D:\dps phaser projects\EARLY transmedia jam 12-08-2026`.

| artifact | bytes | sha256 |
|---|---|---|
| `the-untimely-v0_50-itch.zip` | 174709402 | `4b4e721fcdc6f02931b33a7d436965e0a63788d9f1aa7a03fdac40b7aaa73502` |
| `the-untimely-v0_50_FULL.zip` | 175000649 | `45bbf81ee7cfaed42fa2872c90a5c54625ff523d8cb3e7126537a41978365fc9` |
| `the-untimely-v0_50_ARCHIVE_FULL.zip` | 278374458 | `0bc17fbb52533f4c35f26221c471d5387a840c9b3a0f310f02a79e431dcf03d9` |
| `the-untimely-v0_50-win-unpacked.zip` | 325870318 | `64abb191e43ff301f4518b77d085cf025f219f004998bdaa1182d63a2dfe21b7` |
| `the-untimely-v0_50-win64.exe` | 274252525 | `aa33671803da18d27f48a873e848cab25301a7f810eb224e3a4ce2ef04ea4d68` |

## Gates actually run

- `bash tools/battery.sh` — syntax, kernel parity (7 modules vs JS twins), the headless campaign sim (13 Keepings, autopilot and idle), content audit, polyasset gameplay, line count, the PDF goodies, the UE5 native build, browser smoke
- `tools/package_zips.py` — itch / FULL within itch's 1000-file / 500 MB Kind=HTML ceilings
- `node tools/verify_asar.mjs` — what electron-builder packed
- packaged `win-unpacked` EXE probe (muted, offline): UNTIMELY_SMOKE_SUCCESS

  - ok  version 0.50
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
  - ok  stemma 7 sigla · 21 apparatus entries
  - ok  character_voices 46/47 distinct
  - ok  campaign_autopilot 200/200 years · lost: none
  - ok  goodies 6/6 PDFs inside the package
  - ok  listen_ipc streaming services; javascript: refused
- Native verification used the successful cold link, the present DLL and identical C twins, and the current UBT graph with zero outstanding actions. The incremental executor failed during shutdown.
  - Managed host probe flags: --mute-audio --no-sandbox --use-angle=swiftshader --enable-unsafe-swiftshader. Player launch defaults are unchanged.

## Honest limits

- The EXE is unsigned; SmartScreen will warn on first run.
- Windows only on the desktop side; the itch HTML zip is the portable path.
- Opus everywhere (the house call since 2026-11-20): a browser without Ogg Opus plays the game silently (the music bar says so).
- The six PDF goodies are separate itch downloads in `goodies/v0.50/itch-downloads/` (also inside the game's Archive).
- Nothing was uploaded. Douglas uploads.
