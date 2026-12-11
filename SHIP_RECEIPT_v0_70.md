# SHIP RECEIPT — v0.70

Cut v0_70 on 2026-12-08 14:55 from `D:\DPS Phaser Projects\EARLY transmedia jam 12-08-2026`.

| artifact | bytes | sha256 |
|---|---|---|
| `the-untimely-v0_70-itch.zip` | 174780706 | `df45af1a8e5deebbd146b1a142898b0141c2151d352d7f7a54eb1877f0ccf71c` |
| `the-untimely-v0_70_FULL.zip` | 175086637 | `919e2f9c37c46ab92ba7def43f025a7a97f439dccb986d90209a288f7c382f7e` |
| `the-untimely-v0_70_ARCHIVE_FULL.zip` | 637801908 | `2cfff32b3470d77c72a10a698b35ec904150d8cb73a0acea128bfd148a4cdd8b` |
| `the-untimely-v0_70-win-unpacked.zip` | 325941710 | `a058f084f642527b698023afb6097feb9e50f9a5636cc225e2bff315fb9b044b` |
| `the-untimely-v0_70-win64.exe` | 274298419 | `463caef9058254cccc1e10321e5a08e438c9a299a066642ba8ada2ca4c957b1e` |

## Gates actually run

- `bash tools/battery.sh` — syntax, kernel parity (7 modules vs JS twins), the headless campaign sim (13 Keepings, autopilot and idle), content audit, polyasset gameplay, line count, the PDF goodies, the UE5 native build, browser smoke
- `tools/package_zips.py` — itch / FULL within itch's 1000-file / 500 MB Kind=HTML ceilings
- `node tools/verify_asar.mjs` — what electron-builder packed
- packaged `win-unpacked` EXE probe (muted, offline): UNTIMELY_SMOKE_SUCCESS

  - ok  version 0.70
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
  - ok  goodies 6/6 PDFs inside the package
  - ok  listen_ipc streaming services; javascript: refused
  - Managed host probe flags: --mute-audio --no-sandbox --use-angle=swiftshader --enable-unsafe-swiftshader. Player launch defaults are unchanged.

## Honest limits

- The EXE is unsigned; SmartScreen will warn on first run.
- Windows only on the desktop side; the itch HTML zip is the portable path.
- Opus everywhere (the house call since 2026-11-20): a browser without Ogg Opus plays the game silently (the music bar says so).
- The six PDF goodies are separate itch downloads in `goodies/v0.70/itch-downloads/` (also inside the game's Archive).
- Nothing was uploaded. Douglas uploads.
