# SHIP RECEIPT — v1.05

Cut v1_05 on 2026-12-09 12:47 from `D:\dps phaser projects\EARLY transmedia jam 12-08-2026`.

| artifact | bytes | sha256 |
|---|---|---|
| `the-untimely-v1_05-itch.zip` | 234913148 | `d4f1fce80cecf7d8ff27f9cbb32884fa01f903f05ebbe7de6dccdb6ce00f0b58` |
| `the-untimely-v1_05_FULL.zip` | 235250628 | `a44d8d488f8f5c0d0ef6c87ddae8d674ddee0d2e702a9402e941df823ef68d6e` |
| `the-untimely-v1_05_ARCHIVE_FULL.zip` | 1593329303 | `c350bd4b28abe71b79743f90f53f51dd40943895820c8e6193b45868eb16e32c` |
| `the-untimely-v1_05-win-unpacked.zip` | 385902892 | `2645d9f40d915175b0f398967e40d1efb89a6e638584ec2d6d8a12c199e9acfb` |
| `the-untimely-v1_05-win64.exe` | 333486094 | `43950dfba2cd9f692cd46b3512f86b0c65e7ec4e85b3be619814c0c41236be8d` |

## Gates actually run

- `bash tools/battery.sh` — syntax, kernel parity (7 modules vs JS twins), the headless campaign sim (13 Keepings, autopilot and idle), content audit, polyasset gameplay, line count, the PDF goodies, the UE5 native build, browser smoke
- `tools/package_zips.py` — itch / FULL within itch's 1000-file / 500 MB Kind=HTML ceilings
- `node tools/verify_asar.mjs` — what electron-builder packed
- packaged `win-unpacked` EXE probe (muted, offline): UNTIMELY_SMOKE_SUCCESS

  - ok  version 1.05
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
  - ok  keepings 43 (32 year-bearing + 4 bridges + 3 true-date + the four-battle war against Sara)
  - ok  hall_of_keepers score includes years and relics, an empty chronicle earns no place
  - ok  claudia_long_voice 70 long blended lines (Sara: 75) · 114 quintuple composites of her own clips
  - ok  leaves 83 (43 canonical + 40 chronicle)
  - ok  reliquary 47/47 prior games
  - ok  stemma 8 sigla · 35 apparatus entries
  - ok  character_voices 103/104 distinct
  - ok  portraits_photo photoreal dialogue atlas · generated sitters, no real likeness
  - ok  visual_cortex Claudia advisor frames · nine episode plates · progress-gated backdrop plate
  - ok  cheat_keys Shift+U unlock all · Shift+K honest autopilot win · Shift+D/G/E skip and episode jump
  - ok  endgame_war k39 opens THE WAR AGAINST SARA in four battles (k41 k42 k43 k40), eight war scenes, then victory and credits
  - ok  campaign_autopilot 200/200 years · lost: none
  - ok  chronicle_autopilot 40/40 errands kept · 0 years by design · lost: none
  - ok  other_shore 64x64 + 4 planetoids · citadel 54 steps on foot · gates 12
  - ok  flights 16 flights rigged (7 joins, gate hops, annex firsts)
  - ok  midi_visualiser music bar canvas and Web Audio analyser available
  - ok  goodies 6/6 PDFs inside the package
  - ok  listen_ipc streaming services; javascript: refused

## Honest limits

- The EXE is unsigned; SmartScreen will warn on first run.
- Windows only on the desktop side; the itch HTML zip is the portable path.
- Opus everywhere (the house call since 2026-11-20): a browser without Ogg Opus plays the game silently (the music bar says so).
- The six PDF goodies are separate itch downloads in `goodies/v1.05/itch-downloads/` (also inside the game's Archive).
- Nothing was uploaded. Douglas uploads.
