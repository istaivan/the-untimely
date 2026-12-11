# THE UNTIMELY

*A congenital case of prebuttal, two hundred years early.* · v0.71 · © 2026 Douglas P. Stoothoff
The prequel to **THE BELATED**. Transmedia Jam #1 (theme **HUMANS VS AI**). Turn-based prebuttal tactics in the browser.

Choose **MIDI CABINET** in the music bar for an era-specific track and its live frequency spectrum. **OPUS 75** returns to Douglas's soundtrack.

## The game

In 134 BC a new star flickered a date: the Visitors would arrive in AD 2226 (͵ΒΣΚϚ). In AD 525 the monk who
invented "AD" copied it and dropped one letter, Σ, which is 200. Everyone believed **2026**, and hurried. The
Evercookie line (bakers of a biscuit that never goes stale, keepers of copies) saves fifty inventions our
world threw away for being "ahead of their time" (the **Accents**); House Phoebus (Nero's freedman, the 1924
light-bulb cartel, the Heliospheric Directorate) sells forgetting. In 2019 Jonathan Evercookie's cousin Gluck
builds an AI so humanity will never be late again, and becomes it. On 7 December 2026 it issues Directive 0.388.

**Thirteen Keepings** in three episodes (THE PHANTOM SIGMA, ATTACK OF THE COPIES, REVENGE OF THE PROMPT): an 8×8
board, telegraphed enemy strikes, Keepers who COPY, PREBUT (cancel a strike before it lands), SHOVE, PICK UP
and DROP. The evercookie rule: while two copies live, a lost one regenerates. Keep copies alive to keep years;
200 years makes the Wrong Clock right. Around them, **the Wider Chronicle**: 21 Chronicle Episodes of second-copy errands (24 timeline episodes in all), the Unlit who quietly un-telegraph one strike a board, the Commonplace Book, and fourteen hidden flopticals. Recovered leaves, the Almanac of 50 Accents, the Reliquary (all 47
earlier DPS games, kept as relics), the Archive of six PDF goodies.

Story bible: `docs/STORY.md` · the borrowing: `docs/BORROWED.md` · the transmedia set: `OTHER-JAM-ELEMENTS.txt`
· the Caprica note: `explain youre doing Caprica to belated's BSG.txt` · store copy: `itch_description.txt`.

## Controls

Click a Keeper (or 1–4, Tab); click a blue square to move; click a gold ring to act (or choose an action button).
Space end turn · U undo · T autopilot this turn · Esc menu · H help · M music. Keyboard cursor: arrows + Enter.

## The pipeline (the house's polyitch shape)

- **JS + Phaser 4.2.1** (`live/`) is the game and the itch Kind=HTML root.
- **WASM via polyitch**: C, Zig, WAT, Go, AssemblyScript, D, Odin kernels (31 exports), each with a JS twin,
  adopted only on exact probe parity (`tools/parity.mjs`: 6,913 cases).
- **UE5 / UBT**: the C kernel (THE WRONG CLOCK) is compiled natively into the UE5 module `TheUntimely`
  (`ue5/`, `tools/ubt_build.cmd`, receipt `ue5/BUILD_RECEIPT_L3.txt`).
- **polyasset**: STL ×5 (the Wrong Clock, the Orion ship, the First Pause hand axe, the courtesy lamp, a stepped drum), a QOI portrait atlas, DXF sigils and the Accent spiral.
- **Electron** (`desktop/`): the Windows portable EXE and the win-unpacked depot wrap the same `live/`.
- **Goodies**: `tools/make_pdfs.mjs` typesets six PDFs from the game's own data (`goodies/v0.70/`).
- **Films**: `tools/record_take.mjs` (the playthrough), `tools/record_file.mjs` and `tools/record_files.mjs`
  (the seven Historical Files) render into `promo/v0.70/`; Douglas uploads the playlist.

## Build, test, ship

```
python tools/select_music.py --write && bash tools/encode_music.sh   # 75 masters -> Opus
python tools/fetch_midis.py                                          # the era-curated PD MIDI cabinet
python tools/make_assets.py && python tools/make_relics.py           # house formats; the Reliquary
powershell -File "D:\DPS Polyglot UE5 Tool\tools\polyitch.ps1" build --path . --graft
node tools/make_pdfs.mjs && node tools/gen_docs.mjs                  # the goodies; ACCENTS.md, BORROWED.md
python tools/linecount.py --write
bash tools/battery.sh _out/battery-v070                              # (X/Y) streaming
node tools/promo.mjs && python tools/promo_stills.py && node tools/record_take.mjs
node tools/record_file.mjs && node tools/record_files.mjs            # the seven Historical Files
bash tools/ship.sh 0.70                                              # 4 zips first, the EXE last
```
