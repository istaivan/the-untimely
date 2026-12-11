# SHIP RECEIPT — v0.95

Cut v0_95 on 2026-12-09 10:59 from `D:\DPS Phaser Projects\EARLY transmedia jam 12-08-2026`.

| artifact | bytes | sha256 |
|---|---|---|
| `the-untimely-v0_95-itch.zip` | 226323390 | `d2a1ae43f4172b9dd81271f8107de6d4c02afc69ea33c1123a5608b8d31bada1` |
| `the-untimely-v0_95_FULL.zip` | 226657112 | `86fc647a950b093134841d73f5607373e247a14c46139577f239749da8bab082` |
| `the-untimely-v0_95_ARCHIVE_FULL.zip` | 1371364201 | `97054ee299e69f37564dd2c9b818b6e30b24705983e2854f7580d07d09311c48` |
| `the-untimely-v0_95-win-unpacked.zip` | 377338734 | `3fa736156f9cc9fea8b5bc04a82013a27219cc5855a5a9d80aa35f69c1640c54` |
| `the-untimely-v0_95-win64.exe` | 325008094 | `2baa0381404b69e57ae0f62408a0c6ce97ff20dc93abd60db89c0506daf45229` |

## Gates actually run

- `bash tools/battery.sh` — syntax, kernel parity (7 modules vs JS twins), the headless campaign sim (13 Keepings, autopilot and idle), content audit, polyasset gameplay, line count, the PDF goodies, the UE5 native build, browser smoke
- `tools/package_zips.py` — itch / FULL within itch's 1000-file / 500 MB Kind=HTML ceilings
- `node tools/verify_asar.mjs` — what electron-builder packed
- packaged `win-unpacked` EXE probe (muted, offline): UNTIMELY_SMOKE_SUCCESS

  - ok  version 0.95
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
  - ok  leaves 71 (43 canonical + 28 chronicle)
  - ok  reliquary 47/47 prior games
  - ok  stemma 8 sigla · 31 apparatus entries
  - ok  character_voices 91/92 distinct
  - ok  portraits_photo photoreal dialogue atlas · generated sitters, no real likeness
  - ok  visual_cortex Claudia advisor frames · nine episode plates · progress-gated backdrop plate
  - ok  cheat_keys Shift+U unlock all · Shift+K honest autopilot win · Shift+D/G/E skip and episode jump
  - ok  endgame_war k39 opens THE WAR AGAINST SARA in four battles (k41 k42 k43 k40), eight war scenes, then victory and credits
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
- The six PDF goodies are separate itch downloads in `goodies/v0.95/itch-downloads/` (also inside the game's Archive).
- Nothing was uploaded. Douglas uploads.
