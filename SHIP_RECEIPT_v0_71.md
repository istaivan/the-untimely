# SHIP RECEIPT — v0.71

Cut v0_71 on 2026-12-08 17:47 from `D:\dps phaser projects\EARLY transmedia jam 12-08-2026`.

| artifact | bytes | sha256 |
|---|---|---|
| `the-untimely-v0_71-itch.zip` | 174781143 | `c3c135757a79af0be7499d0b2acdcc312f6d1e304dbd3f686e3760e9737efcad` |
| `the-untimely-v0_71_FULL.zip` | 175088358 | `28487bbeeebc30033b3ad3d71844431e89dfcc08e968d44cd8f5fbfc33cb5cb1` |
| `the-untimely-v0_71_ARCHIVE_FULL.zip` | 732061980 | `b49a515fbbcf35e542e0a3cecd987ade2ed4da5b77be7152dbebe41831a21418` |
| `the-untimely-v0_71-win-unpacked.zip` | 325942089 | `48351989d76021ffbdd35b26efcbdc443dd042d46241408e8e16daa997824dd0` |
| `the-untimely-v0_71-win64.exe` | 274295658 | `999e9d2d44ba038466b1f20f86a1bea39997351ea6d9da7892411afaa73b63dc` |

## Gates actually run

- `bash tools/battery.sh` — syntax, kernel parity (7 modules vs JS twins), the headless campaign sim (13 Keepings, autopilot and idle), content audit, polyasset gameplay, line count, the PDF goodies, the UE5 native build, browser smoke
- `tools/package_zips.py` — itch / FULL within itch's 1000-file / 500 MB Kind=HTML ceilings
- `node tools/verify_asar.mjs` — what electron-builder packed
- packaged `win-unpacked` EXE probe (muted, offline): UNTIMELY_SMOKE_SUCCESS

  - ok  version 0.71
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
  - ok  flights 7 flights rigged (3 long, gate hops, annex firsts)
  - ok  midi_visualiser music bar canvas and Web Audio analyser available
  - ok  goodies 6/6 PDFs inside the package
  - ok  listen_ipc streaming services; javascript: refused

## Honest limits

- The EXE is unsigned; SmartScreen will warn on first run.
- Windows only on the desktop side; the itch HTML zip is the portable path.
- Opus everywhere (the house call since 2026-11-20): a browser without Ogg Opus plays the game silently (the music bar says so).
- The six PDF goodies are separate itch downloads in `goodies/v0.71/itch-downloads/` (also inside the game's Archive).
- Nothing was uploaded. Douglas uploads.
