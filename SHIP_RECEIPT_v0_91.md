# SHIP RECEIPT — v0.91

Cut v0_91 on 2026-12-09 05:33 from `D:\DPS Phaser Projects\EARLY transmedia jam 12-08-2026`.

| artifact | bytes | sha256 |
|---|---|---|
| `the-untimely-v0_91-itch.zip` | 219362261 | `6718fce949e00391d964267a15a30027e2ab283f28d4d37e07d5f34142653213` |
| `the-untimely-v0_91_FULL.zip` | 219692902 | `42d3f847dadcc2ff3268b1365d0cd9ac873d4683a967b8278877247650d5a943` |
| `the-untimely-v0_91_ARCHIVE_FULL.zip` | 1301999289 | `7046816738af4b21a26961e9a7d7dbcaa82bbd74910b265318522a976525efb7` |
| `the-untimely-v0_91-win-unpacked.zip` | 370392530 | `f1752cbce3b3af43ea6dfae7d8f4775cf3125ad38ecb6c9ffce0b1bffe85c54e` |
| `the-untimely-v0_91-win64.exe` | 318124062 | `feaad993190bade823e84d74d3d8d4ab52092646ef3dcade1512f26978f43109` |

## Gates actually run

- `bash tools/battery.sh` — syntax, kernel parity (7 modules vs JS twins), the headless campaign sim (13 Keepings, autopilot and idle), content audit, polyasset gameplay, line count, the PDF goodies, the UE5 native build, browser smoke
- `tools/package_zips.py` — itch / FULL within itch's 1000-file / 500 MB Kind=HTML ceilings
- `node tools/verify_asar.mjs` — what electron-builder packed
- packaged `win-unpacked` EXE probe (muted, offline): UNTIMELY_SMOKE_SUCCESS

  - ok  version 0.91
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
- The six PDF goodies are separate itch downloads in `goodies/v0.91/itch-downloads/` (also inside the game's Archive).
- Nothing was uploaded. Douglas uploads.
