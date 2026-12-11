# SHIP RECEIPT — v0.90

Cut v0_90 on 2026-12-09 04:36 from `D:\DPS Phaser Projects\EARLY transmedia jam 12-08-2026`.

| artifact | bytes | sha256 |
|---|---|---|
| `the-untimely-v0_90-itch.zip` | 217376194 | `fbd323bbb61d83b5c6c2faf98395480b7811ff499f16007e3b88226e90f8c435` |
| `the-untimely-v0_90_FULL.zip` | 217706769 | `dec8807ff7b9731581f2ce8ab61c7c56986fc78c62ea72749950a07b3cb4ce35` |
| `the-untimely-v0_90_ARCHIVE_FULL.zip` | 1161336900 | `f39c485100693f785ca5f2ac4e7c8d788824f5a096c81b4b405a76e3ab8e5c7e` |
| `the-untimely-v0_90-win-unpacked.zip` | 368422678 | `f81020c4f711c4b2354d70f3cf8a3064cde2e89d91e4f88e42595b543e2091f7` |
| `the-untimely-v0_90-win64.exe` | 316148413 | `2ea6be7364b3d85e98cbb914f00287d943bbbecdf95ddbe9d866c0f4e0c1f62c` |

## Gates actually run

- `bash tools/battery.sh` — syntax, kernel parity (7 modules vs JS twins), the headless campaign sim (13 Keepings, autopilot and idle), content audit, polyasset gameplay, line count, the PDF goodies, the UE5 native build, browser smoke
- `tools/package_zips.py` — itch / FULL within itch's 1000-file / 500 MB Kind=HTML ceilings
- `node tools/verify_asar.mjs` — what electron-builder packed
- packaged `win-unpacked` EXE probe (muted, offline): UNTIMELY_SMOKE_SUCCESS

  - ok  version 0.90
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
  - ok  keepings 40 (32 year-bearing + 4 bridges + 3 true-date + the endgame war)
  - ok  hall_of_keepers score includes years and relics, an empty chronicle earns no place
  - ok  leaves 68 (40 canonical + 28 chronicle)
  - ok  reliquary 47/47 prior games
  - ok  stemma 8 sigla · 29 apparatus entries
  - ok  character_voices 91/92 distinct
  - ok  portraits_photo photoreal dialogue atlas · generated sitters, no real likeness
  - ok  visual_cortex Claudia advisor frames · nine episode plates · progress-gated backdrop plate
  - ok  cheat_keys Shift+U unlock all · Shift+K honest autopilot win · Shift+D/G/E skip and episode jump
  - ok  endgame_war k39 opens THE WAR AGAINST SARA, then victory and credits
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
- The six PDF goodies are separate itch downloads in `goodies/v0.90/itch-downloads/` (also inside the game's Archive).
- Nothing was uploaded. Douglas uploads.
