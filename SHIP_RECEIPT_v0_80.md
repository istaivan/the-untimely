# SHIP RECEIPT — v0.80

Cut v0_80 on 2026-12-08 22:02 from `D:\DPS Phaser Projects\EARLY transmedia jam 12-08-2026`.

| artifact | bytes | sha256 |
|---|---|---|
| `the-untimely-v0_80-itch.zip` | 207836821 | `c91215c7b7366f7567ba6efb648b4a3e4d61e1a5f4b67f1b6d81b6e88e4bc780` |
| `the-untimely-v0_80_FULL.zip` | 208146448 | `632766305bf07d773cbfd0d16b777edf8fe67a1188a3fd6cfe48629f04505a89` |
| `the-untimely-v0_80_ARCHIVE_FULL.zip` | 836007023 | `d94723798194f97ad4923eff042894b656ac6dfc1ca89ad5b77c72a78618bb31` |
| `the-untimely-v0_80-win-unpacked.zip` | 358911702 | `1fbb2c14aa727b14f5ae3055f36d7c5df70d23d1b33d1ff6fc2428b474fb11a7` |
| `the-untimely-v0_80-win64.exe` | 306663199 | `b772acf6a9d801513c1c2239d71259d1e4e5f9c29e7e3900e76d5e4882e2df3c` |

## Gates actually run

- `bash tools/battery.sh` — syntax, kernel parity (7 modules vs JS twins), the headless campaign sim (13 Keepings, autopilot and idle), content audit, polyasset gameplay, line count, the PDF goodies, the UE5 native build, browser smoke
- `tools/package_zips.py` — itch / FULL within itch's 1000-file / 500 MB Kind=HTML ceilings
- `node tools/verify_asar.mjs` — what electron-builder packed
- packaged `win-unpacked` EXE probe (muted, offline): UNTIMELY_SMOKE_SUCCESS

  - ok  version 0.80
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
- The six PDF goodies are separate itch downloads in `goodies/v0.80/itch-downloads/` (also inside the game's Archive).
- Nothing was uploaded. Douglas uploads.
