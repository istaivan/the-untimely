# SHIP RECEIPT — v0.65

Cut v0_65 on 2026-12-08 13:30 from `D:\DPS Phaser Projects\EARLY transmedia jam 12-08-2026`.

| artifact | bytes | sha256 |
|---|---|---|
| `the-untimely-v0_65-itch.zip` | 174776719 | `618ba3f037f599dcdd9154332e4275364beeb8dcb0f4d37accb69849b9ed7767` |
| `the-untimely-v0_65_FULL.zip` | 175081719 | `ef3a019e5190383eb54e826b3cfd572388a76a3eb377d9ef7e1825eda860dc49` |
| `the-untimely-v0_65_ARCHIVE_FULL.zip` | 544905627 | `709094800f5f822eb8fab957fd554f9d53d3ec4707128fbef32fc84f6753a53e` |
| `the-untimely-v0_65-win-unpacked.zip` | 325937988 | `697dda8e266c79450474500405ce0408f4b49faf299ef8285cde229313759347` |
| `the-untimely-v0_65-win64.exe` | 274294563 | `e1e72462845bf867e02aa7e4afb81edfd1fb58ac3e889e7e68dec4eaf677eefc` |

## Gates actually run

- `bash tools/battery.sh` — syntax, kernel parity (7 modules vs JS twins), the headless campaign sim (13 Keepings, autopilot and idle), content audit, polyasset gameplay, line count, the PDF goodies, the UE5 native build, browser smoke
- `tools/package_zips.py` — itch / FULL within itch's 1000-file / 500 MB Kind=HTML ceilings
- `node tools/verify_asar.mjs` — what electron-builder packed
- packaged `win-unpacked` EXE probe (muted, offline): UNTIMELY_SMOKE_SUCCESS

  - ok  version 0.65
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
  - ok  leaves 41 (13 canonical + 28 chronicle)
  - ok  reliquary 47/47 prior games
  - ok  stemma 7 sigla · 24 apparatus entries
  - ok  character_voices 48/49 distinct
  - ok  campaign_autopilot 200/200 years · lost: none
  - ok  chronicle_autopilot 28/28 errands kept · 0 years by design · lost: none
  - ok  other_shore 64x64 + 4 planetoids · citadel 54 steps on foot · gates 12
  - ok  goodies 6/6 PDFs inside the package
  - ok  listen_ipc streaming services; javascript: refused
  - Managed host probe flags: --mute-audio --no-sandbox --use-angle=swiftshader --enable-unsafe-swiftshader. Player launch defaults are unchanged.

## Honest limits

- The EXE is unsigned; SmartScreen will warn on first run.
- Windows only on the desktop side; the itch HTML zip is the portable path.
- Opus everywhere (the house call since 2026-11-20): a browser without Ogg Opus plays the game silently (the music bar says so).
- The six PDF goodies are separate itch downloads in `goodies/v0.65/itch-downloads/` (also inside the game's Archive).
- Nothing was uploaded. Douglas uploads.
