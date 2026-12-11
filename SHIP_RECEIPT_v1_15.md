# SHIP RECEIPT — v1.15

Cut v1_15 on 2026-12-09 14:20 from `D:\dps phaser projects\EARLY transmedia jam 12-08-2026`.

| artifact | bytes | sha256 |
|---|---|---|
| `the-untimely-v1_15-itch.zip` | 239361701 | `5b658934d35f03c933b8ae3a323e326d85075a447052f1a161ef11f313e53e6c` |
| `the-untimely-v1_15_FULL.zip` | 239702680 | `3736c7465fa705240e422c7920c25520d8752f72c7c41a1cc8a43d8aebf65e92` |
| `the-untimely-v1_15_ARCHIVE_FULL.zip` | 1722592525 | `2da4679466bf7c056c2c59c2f9a12eb7f42923beeb745fdd92232643acf7f02f` |
| `the-untimely-v1_15-win-unpacked.zip` | 390351826 | `ddc6ed3c2f75c33dc277af38ff4c513ee05897ed1c7d61d0a0d2e6be00dc8448` |
| `the-untimely-v1_15-win64.exe` | 337933085 | `8d5636f10d0e9627197e9defca78d321c22fb23fd2f681bbcdfbc958570f2cd8` |

## Gates actually run

- `bash tools/battery.sh` — syntax, kernel parity (7 modules vs JS twins), the headless campaign sim (13 Keepings, autopilot and idle), content audit, polyasset gameplay, line count, the PDF goodies, the UE5 native build, browser smoke
- `tools/package_zips.py` — itch / FULL within itch's 1000-file / 500 MB Kind=HTML ceilings
- `node tools/verify_asar.mjs` — what electron-builder packed
- packaged `win-unpacked` EXE probe (muted, offline): UNTIMELY_SMOKE_SUCCESS

  - ok  version 1.15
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
  - ok  leaves 164 (43 canonical + 121 chronicle)
  - ok  reliquary 47/47 prior games
  - ok  stemma 8 sigla · 37 apparatus entries
  - ok  character_voices 103/104 distinct
  - ok  portraits_photo photoreal dialogue atlas · generated sitters, no real likeness
  - ok  visual_cortex Claudia advisor frames · nine episode plates · progress-gated backdrop plate
  - ok  cheat_keys Shift+U unlock all · Shift+K honest autopilot win · Shift+D/G/E skip and episode jump
  - ok  endgame_war k39 opens THE WAR AGAINST SARA in four battles (k41 k42 k43 k40), eight war scenes, then victory and credits
  - ok  campaign_autopilot 200/200 years · lost: none
  - ok  chronicle_autopilot 121/121 errands kept · 0 years by design · lost: none
  - ok  other_shore 64x64 + 4 planetoids · citadel 54 steps on foot · gates 12
  - ok  flights 16 flights rigged (7 joins, gate hops, annex firsts)
  - ok  midi_visualiser music bar canvas and Web Audio analyser available
  - ok  goodies 6/6 PDFs inside the package
  - ok  listen_ipc streaming services; javascript: refused

## Honest limits

- The EXE is unsigned; SmartScreen will warn on first run.
- Windows only on the desktop side; the itch HTML zip is the portable path.
- Opus everywhere (the house call since 2026-11-20): a browser without Ogg Opus plays the game silently (the music bar says so).
- The six PDF goodies are separate itch downloads in `goodies/v1.15/itch-downloads/` (also inside the game's Archive).
- Nothing was uploaded. Douglas uploads.
