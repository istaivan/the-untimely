# The Untimely — HANDOFF (v0.80, 2026-12-08)

Read `AGENTS.md` first, then `docs/STORY.md`, then `OTHER-JAM-ELEMENTS.txt`.
Swarm board: `swarm/` (primary `muse`, secondary `cursor` on production staging and independent verification, third seat `claude` builder on `swarm/staging2`).
Succession record: `swarm/reports/takeover-muse.md` and
`swarm/reports/belated-inversion-brief.md`.

## The relay so far (all 2026-12-08)

- Claude Code (Opus) built the game in one sitting and stopped at its limit
  at 10:15 with the Hall of Keepers added but un-smoked.
- Codex (gpt-6.2-astra) proved the Hall (smoke 31/31), re-typeset the six
  PDFs (47 pages), filmed the playthrough and *Arrival + 6*, and hit
  `usage_limit_exceeded` at 10:39 during ship step 4/9. Its detached ship
  finished v0.50 at 9/9, 10:40:54. Receipt `SHIP_RECEIPT_v0_50.md`.
- Cursor (Grok) kept the board, captured Codex's unfinished work in
  `swarm/reports/v050-codex-unfinished.md`, and verifies each cut read-only.
- Muse Code took the primary seat, re-hashed all five v0.50 artifacts
  against the receipt (exact), and cut v0.55 (this file). **v0.50 is
  closed. Do not rebuild it, re-zip it for `swarm/`, or rerun UBT to
  "finish" the incremental shutdown** — the cold DLL plus the empty UBT
  action graph is the accepted UE5 evidence, as the receipt records.

## v0.71 outage recovery

Muse shipped v0.70 at 14:55 Pacific. Cursor independently matched all five SHA-256 hashes after the outage (`swarm/reports/v070-verify.md`).
Muse started the MIDI cabinet equaliser and bumped the version at 15:25. Codex resumed the release. The title's MIDI CABINET button drives the same spectrum canvas as Opus. The browser smoke samples changing bar heights with the speakers muted, then returns to Opus.
The six PDF editions and the existing store and film set carry forward from v0.70. The new cabinet frames and measurements are in `_out/smoke/`. The release gates tick in `swarm/CHECKLIST.md` and Cursor's ship checklist canvas.

## What v0.80 adds (nine episodes, 39 boards)

Douglas direction after the v0.71 ship: triple the main game. Nine episodes, 39 canonical
boards (32 year-bearing + 4 named bridges at 0 years + 3 true-date boards at 0), built by
three seats at once. The 50 Accents redistributed at the same years (200 total; Cursor's
`swarm/staging/v080/redistribute-B.md` as folded by primary mail); old saves recompute years
on load (`sim.recomputeYears`). Intermediate eras fill AD 525-1127 and 1847-1949 and split
the old Episode II; Dionysius drops the sigma as a playable board (k14). Episode IX (AD
2226, dilation and old light only, locked behind k13) introduces THE PRIOR, a third people
farther out than Odometrists and Unlit both, present unseen since Olduvai, who value
precedence and never invent: no face, no human sighting, testimony only. Claudia (open
character by anabology, claudia.gallery; fan work, not official) joins as a keeper in 1812,
returns at Kyiv 1962, keeps in Episode IX, and walks the title backdrop as a photographic
figure whose scenes unlock with campaign progress (`board.js drawClaudia`). Roadmap and
what-does-not-fit ledger: `swarm/reports/v080-nine-episodes-roadmap.md`. Three-seat method
learnings are filed live in SWARM_TANDEM_PLAYBOOK section 19. Authorship: muse spine plus
Episodes II-IV, VII maps, IX; cursor Episodes V+VII text (landed verbatim), dossiers, year
map; claude Episode VI boards and text (landed verbatim), cameo lines. v0.50-v0.71 remain
closed; do not rebuild them. Nothing is uploaded by an agent. Douglas uploads personally.

## What v0.70 adds

- **Flight cutscenes** (`live/src/cutscene.js`, `FLIGHTS` in `live/src/story.js`, `UI.flight`):
  perspective plane + layered cloud weather, era silhouettes, typed captions; long forms at the two
  episode joins and the first Citadel approach, short hops on lamp-gate transits, first-entry flights
  per Chronicle era. Skippable; auto-advances in probe/autopilot. Smoke walks one; the packaged
  self-check counts all seven. **Promo mobile frames restored** (the verify gap on three cuts):
  `tools/promo.mjs` now shoots both phone sizes `promo_stills.py` always expected.
- Cursor verified v0.55, v0.60, and v0.65 at 5/5 hashes each (`swarm/reports/v0*-verify.md`) and its
  transmedia comments are merged into `TRANSMEDIA_PLAYBOOK.md` §6.

## What v0.65 added

- **Seven bespoke second boards** (28 Chronicle errands in all): THE PIN AND SLOT, THE GLASSBLOWER'S
  APPRENTICE, THE SIGNATURE (Cai Lun), THE ELLIPSE LECTURE (Hypatia), THE EIGHTH COPY, THE COMET
  READING (Taqi al-Din, A29), THE WARD ROUND — bespoke leaf + exchange each (Cursor's name-swap test).
- **Ten verbatim public-domain commonplace leaves** (`live/src/commonplace.js`, Almanac margins):
  Heath, Morgan, Dryden/Clough, Clarke, Bostock/Riley, Woodcroft, Thomson, Lovelace 1843 — 40–70 words
  each, translator/year/locus/licence on the leaf, audit-enforced.
- **The Shore tile repair** (ship-blocker from the co-plan): textured variants, edge transitions,
  drawn POI icons, the buggy sprite. **The sound-test splashes**: live spectrum in the music bar,
  eased cards, title jukebox. Take recorder logs every `cue()` (mix is next tranche). Co-plan record:
  `swarm/reports/v065-plan-draft.md` (CONFIRMED v1). Cursor stages next tranches from there.

## What v0.60 added

- **THE WIDER CHRONICLE**: 21 Chronicle Episodes (24 timeline episodes in all), one side-Keeping
  errand each (`SIDE_KEEPINGS` in `live/src/levels.js`, words in `live/src/story.js`), defending second
  copies for points and leaves, never years. Errands open when their Accent's canonical Keeping is won.
  Headliners: Zheng He's logs (A26), the codices of Maní (A28), Leibniz's attic (A34).
- **The Unlit** (`live/src/sim.js`): on side boards only, the first due strike on a copy is quietly
  un-telegraphed once. Full doctrine in `docs/STORY.md` (the Farther People). Canonical boards untouched.
- **The Commonplace Book** (`live/src/ui.js`): the 21 errand leaves plus the Fourteen Flopticals
  (`EGG_BOARDS`; win with every Keeper standing). **House formats STL ×5** (hand axe, courtesy lamp,
  stepped drum join the clock and the Orion in the backdrop; 9,592 facets). PDFs re-typeset to
  `goodies/v0.60/`. Plan + split: `swarm/reports/v060-expansion-plan.md`. Cursor stages the next
  tranches (second boards, verbatim PD leaves, kernel languages) under `swarm/staging/`.

## What v0.55 added

- **The six remaining Historical Files** (`tools/record_files.mjs` →
  `promo/v0.55/`): THE FIRST PAUSE (scored with the *Pause The Rocks* v7
  master), THE DROPPED SIGMA, THE INK RIVER, THE QUIET SKY ACCORD,
  GLUCK'S LAST GOOD MORNING, DIRECTIVE 0.388 (scored with *The Legend of
  Jonathan Evercookie* v4 master, ending on the sequel's first frame).
  With the playthrough and *Arrival + 6* re-rendered beside them, the
  YouTube playlist set is complete: playthrough, seven files in story
  order, three songs. Douglas uploads.
- **HOW THIS WAS MADE · THE RELAY / THE BOARD**: two new splash pages
  (9 total, LINE COUNT still last), borrowed from the sequel's last cut
  and recorded as apparatus entry 22.
- **Wrong Clock provenance** on the result card: the Accent ids, titles,
  and years each Keeping secures (display only; rules unchanged).
- PDFs re-typeset to `goodies/v0.55/`; this HANDOFF replaces the stale
  10:15 RESUME block (its four steps all finished in v0.50).

## What exists (unchanged rules)

- **The game** (`live/`): Phaser 4.2.1 + DOM cards. Cold open (THE FIRST
  PAUSE), three episodes, thirteen Keepings, endings by years kept,
  credits. JRPG dialogue, timeline, leaves, Almanac (50 Accents),
  Reliquary (47 relics), Archive (six PDFs), Hall of Keepers. Autopilot
  (T), undo (U), localStorage saves. `live/src/sim.js` is pure;
  `tools/simrun.mjs` proves 200/200 on the autopilot, idle short 13/13.
- **Kernels**: seven Wasm modules with JS twins, 31/31 adopted (6,913
  parity cases). UE5 twin `TheUntimely`, L3 receipt. polyasset STL ×2,
  QOI atlas, DXF ×2, "in play". Electron wrap (`untimely://`, probe).
- **Music**: 75 instrumentals (61 metadata-screened only — the listening
  pass is still a human ear's job), 114 PD MIDIs by era.

## Next (ROADMAP)

Second board for each Chronicle Episode (42 side boards in all); verbatim public-domain
commonplace leaves with checkable licences; polyitch 7 → 11 kernel languages on exact parity;
the human listening pass; optional page song *The Speed Of Dark* (cat. 1119). Zheng He's logs,
the codices of Maní, and Leibniz's attic shipped as Chronicle errands in v0.60.

## Not verified

- No human played it; autopilot in Node, headless Chrome, packaged probe.
- Audio unlistened (see above). No physical phone. Nothing uploaded.
