# SHIP RECEIPT — v1.23

Cut v1_23 on 2026-12-09 18:57 from `D:\dps phaser projects\EARLY transmedia jam 12-08-2026`.

| artifact | bytes | sha256 |
|---|---|---|
| `the-untimely-v1_23-itch.zip` | 240978469 | `21cc1ee26f036423e970c8df5036b0816f31850e7effc560b579ac3ce98d1b1d` |
| `the-untimely-v1_23_FULL.zip` | 241321830 | `7db30e9d1c3aa2e8c28b46ff25ff4397bcbb65623aa9f64c1c69a33db0fd55ea` |
| `the-untimely-v1_23_ARCHIVE_FULL.zip` | 1973833275 | `8d781a6188d9a3d1fcbfae275d1a8e65b30ab76a1c85f463b08df53caf05de18` |
| `the-untimely-v1_23-win-unpacked.zip` | 391951552 | `0cf96aa2dc6de6bf39b67efe839c52b70f9ca29d5cc1c13e8241b18399ec956a` |
| `the-untimely-v1_23-win64.exe` | 339548660 | `f671b666d1d55b6dff0e6b392f90b99725028263af8b27fc87464e63d313de8a` |

## Gates actually run

- `bash tools/battery.sh` — syntax, kernel parity (7 modules vs JS twins), the headless campaign sim (13 Keepings, autopilot and idle), content audit, polyasset gameplay, line count, the PDF goodies, the UE5 native build, browser smoke
- `tools/package_zips.py` — itch / FULL within itch's 1000-file / 500 MB Kind=HTML ceilings
- `node tools/verify_asar.mjs` — what electron-builder packed
- packaged `win-unpacked` EXE probe (muted, offline): UNTIMELY_SMOKE_SUCCESS

  - ok  version 1.23
  - ok  renderer WEBGL
  - ok  kernels_wasm C,Zig,WAT,Go,AssemblyScript,D,Odin · 31/31 adopted
  - ok  wrong_clock ͵ΒΣΚϚ → ͵ΒΚϚ
  - ok  evercookie_age 18,074 days on 7 Dec 2026
  - ok  house_formats stl 9592 facets · qoi 512x320 · dxf 333 segments
  - ok  music_tracks 75
  - ok  music_shuffle 4th button ⇄ · full-catalogue shuffle (Shift+M)
  - ok  music_links_all_five 75
  - ok  opus ogg/opus
  - ok  midi_cabinet 114 · I 9 · II 60 · III 45
  - ok  accents 50 Accents · 200 years
  - ok  keepings 43 (32 year-bearing + 4 bridges + 3 true-date + the four-battle war against Sara)
  - ok  hall_of_keepers score includes years and relics, an empty chronicle earns no place
  - ok  claudia_long_voice 70 long blended lines (Sara: 75) · 114 quintuple composites of her own clips
  - ok  leaves 174 (43 canonical + 131 chronicle)
  - ok  reliquary 47/47 prior games
  - ok  stemma 8 sigla · 38 apparatus entries
  - ok  character_voices 103/104 distinct
  - ok  portraits_photo photoreal dialogue atlas · generated sitters, no real likeness
  - ok  visual_cortex Claudia advisor frames · nine episode plates · progress-gated backdrop plate
  - ok  cheat_keys Shift+U unlock all · Shift+K honest autopilot win · Shift+D/G/E skip and episode jump
  - ok  endgame_war k39 opens THE WAR AGAINST SARA in four battles (k41 k42 k43 k40), fifteen war scenes, then victory and credits
  - ok  campaign_autopilot 200/200 years · lost: none
  - ok  chronicle_autopilot 131/131 errands kept · 0 years by design · lost: none
  - ok  other_shore 64x64 + 4 planetoids · citadel 54 steps on foot · gates 12
  - ok  flights 16 flights rigged (7 joins, gate hops, annex firsts)
  - ok  midi_visualiser music bar canvas and Web Audio analyser available
  - ok  goodies 6/6 PDFs inside the package
  - ok  listen_ipc streaming services; javascript: refused

## Honest limits

- The EXE is unsigned; SmartScreen will warn on first run.
- Windows only on the desktop side; the itch HTML zip is the portable path.
- Opus everywhere (the house call since 2026-11-20): a browser without Ogg Opus plays the game silently (the music bar says so).
- The six PDF goodies are separate itch downloads in `goodies/v1.23/itch-downloads/` (also inside the game's Archive).
- Nothing was uploaded. Douglas uploads.
