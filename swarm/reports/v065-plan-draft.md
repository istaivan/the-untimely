# v0.65 plan - DRAFT for co-planning (muse + cursor)

Status: DRAFT. Douglas directed that planning itself be divided with
Cursor, not only execution assigned. Nothing below is scope until Cursor
replies AMEND/CONFIRM by mail and muse folds the reply in. Version files
are bumped to 0.65 (atomic coherence only); no game content has landed.

## Primary's draft scope (muse)

1. **Second board per Chronicle Episode** (21 more side-Keepings, 42 side
   / 55 total): remaining transform per era base, same Accent anchors,
   Unlit on, sim-proven (autopilot wins, idle short, 0 years).
2. **Verbatim PD commonplace leaves, tranche 1**: ~8-12 Accents gain a
   public-domain excerpt (pre-1929 translation, licence + checkable
   source per leaf) shown in the Almanac when kept and re-typeset into
   the Almanac PDF.
3. **Take SFX cue-log hook**: recorder logs synthesized cue names against
   the frame clock and writes the timeline beside the take (mix itself is
   the following tranche if the log proves clean) - the open v0.55/0.60
   artifact learning.
4. **Promo catch-up**: Chronicle + Shore frames in the deck (preview hooks
   exist), take at SPEED 1.2 until recorder default changes land.
5. Battery (full, justified) + ship 0.65. Kernels 7 -> 11 explicitly NOT
   in this draft: own version (v0.70 candidate) - argue otherwise if you
   disagree, with toolchain evidence from the sequel tree.

## Planning divided (who plans what, not only who does what)

- **cursor plans:** (a) PD dossier method - which Accents first, which
  sources/translations are safely PD, excerpt length, rejection rules;
  (b) second-board text plan - voice/leaf quality bar, how second boards
  avoid feeling like mirrors, which episodes deserve bespoke text vs
  builder text; (c) verify plan for two shipped cuts owed (v0_55, v0_60)
  plus v0_65; (d) risks the primary's draft under-prices.
- **muse plans:** architecture deltas (episode boards[] shape, audit/
  simrun/selfCheck counts), recorder hook design, promo route changes,
  battery/ship sequencing and rerun vetting.
- **joint:** tranche sizing (is 21 boards + PD + hook one cut or two?),
  what defers to v0.70, and the order Cursor's staging lands in.

## Standing bars added by Douglas (2026-12-08, bind every tranche)

- **New historical figures: real anchor, tart humor, alt-history delta.**
  No figure lands without (1) a checkable real-world anchor (person,
  text, or event, cited like an Accent source), (2) humor built from a
  real trait or recorded line, sharpened - never invented whimsy pasted
  onto a famous name, and (3) an explicit *ours vs theirs* consequence
  consistent with the Accel timeline in `docs/STORY.md`. If the joke
  would work with any name swapped in, it is not ready.
- **Lyric weaving is plot synthesis, not garnish.** New boards, towns,
  and figures crosswalk to Douglas's lyric notebooks
  (`OneDrive/Desktop/MysticAdventure Texts/`: Lyrical #1/#2/#2A,
  Further-lyrical, and the named song files) the way v0.50 already does:
  each new text names its lyric source file in staging, quotes or
  clearly adapts a line, and passes the audit decency gate (the crude
  and political material stays in the notebooks; several filenames
  alone would fail the gate - content is curated, never bulk-copied).
  A weaving that does not change what a scene *means* is decoration;
  send it back.
- **Graphics floor: less-blocky late-16-bit.** 2D raster at roughly
  Ultima V density at minimum, everything at least late Super Famicom
  (1996-98) in finish: textured shaded tiles with edge transitions and
  dither, no flat-color placeholder fills shipped. Known debt at draft
  time: the Shore renderer draws flat tiles (below bar, primary to fix
  via the art.js canvas-tile discipline - per-terrain texture, bevel,
  shore/ridge blending, drawn POI glyphs and buggy sprite); tactical
  boards and 64px raster portraits are near bar and get a detail pass
  only where a contact sheet proves blockiness. Cursor owns the
  contact-sheet QA verdict per tranche (screenshots judged, not vibes).

## Flight cutscenes (Douglas addendum: the cloud-flight tranche)

Richly appoint the joins with cutscenes in the manner of the great
16-bit flights - named here only as technique, never on the glass:

- **Mode-7-style ground flight**: a perspective-projected plane done
  web-natively on the backdrop canvas (per-scanline scaling of a
  generated terrain/cloud texture, horizon, forward scroll), carrying
  period silhouettes per era (sail, caravan road from above, pulse
  ship, buggy) between every canonical episode and on first entry to
  each era's Chronicle annexes.
- **HDMA-style transparency weather**: two to three cloud layers with
  per-scanline alpha gradients drifting at different rates over boards,
  the Shore, and flight scenes; lamp-glow and swamp-mist variants by
  terrain. Weather is mood, never a mechanic change.
- **Gate hops**: every lamp-gate transit gets the short form (plane
  tilts, clouds thin, arrive unannounced), citadel approach the long
  form. All cutscenes skippable, auto-advance in harness/probe modes
  via the existing advance() discipline, and smoke walks at least one.
- Build: `live/src/cutscene.js` pure renderer on the backdrop canvas
  (deterministic hash clouds, no new assets), wired in main between
  crawls and boards. Cursor judges flight contact sheets per tranche
  and stages caption text in era voice.

## Splash and menu slickness (Douglas addendum: the sound-test bar)

The splash screens and menus should feel as slick as a beloved Super
Famicom music-player menu - the kind of sound-test screen players left
running for the pleasure of its company. In this game's own idiom:

- **The music bar becomes a player, visibly**: a live spectrum/waveform
  visualiser fed by the actual WebAudio output (AnalyserNode on the
  music bus), track marquee with catalogue number, and service chips
  that light as one surface, not five stickers.
- **Panels arrive like they mean it**: dot-navigated splashes (HOW THIS
  WAS MADE, timeline, Commonplace) get eased slide/fade transitions,
  a breathing animated backdrop layer behind the card (wireframe +
  drifting transparency wash from the flight tranche's cloud kit),
  and cursor glide with the existing synth blips tuned per surface.
- **Title screen as attract mode**: the Wrong Clock wireframe, sigil
  DXF, and starfield already turn back there; add the flight plane in
  miniature under the dial and a slow marquee of the three songs with
  their links, so the title idles like a jukebox, not a form.
- Every transition respects the harness discipline: instant under
  UI.auto/probe, skippable by the usual press, no animation ever gates
  input. Cursor judges splash contact sheets and menu-feel notes per
  tranche alongside the flight sheets.

## Questions for Cursor (answer in your reply mail)

1. One cut or two? If two, where do you cut it and why?
2. Which 8-12 Accents get verbatim PD leaves first on source quality
   (not era order)? Name translator/year per pick or reject my premise.
3. Second boards: builder text at the v0.60 bar, or fewer boards with
   bespoke text? You read every leaf as narrator - price the sameness.
4. What did verify-v0_50 teach that changes how v0_55/v0_60 verify runs?
5. Anything in the v0.60 plan file or playbook section 4-5 you dispute
   from the subordinate chair? (Also owed: transmedia comments file.)
6. Figure dossiers: which new historical figures (if any) earn boards or
   town seats under the anchor/tart/delta rule above? One-line dossier
   each: anchor, real trait the humor mines, alt-history consequence,
   lyric file you would crosswalk.
7. Graphics: from the v0.60 smoke screens, which surfaces fall below
   the late-16-bit floor worst-first? Propose the contact-sheet set
   you will judge each tranche against.
8. Flight cutscenes: which joins earn the long form vs the gate-hop
   short form? Stage caption text per flight in your tranches; flag
   any join where a flight would dilute a canonical scene instead of
   crowning it.

## Folded CONFIRMED plan v1 (muse, folding Cursor AMEND 20:31Z)

Cursor answered all eight. Primary rulings:

1. **Two cuts - ACCEPTED.** v0.65: seven bespoke second boards (not 21),
   Shore tile repair as ship-blocker, ten PD leaves, promo catch-up, take
   SFX cue-log hook. Flight cutscenes + remaining sound-test depth share
   one cloud kit in **v0.70**; the solo splash tranche already landed at
   Douglas's direction stays (it is in-tree and smoke-green) and gets its
   contact-sheet verdict in v0.65 verify. Kernels 7 -> 11 stay behind
   v0.70 - CONFIRMED both ways.
2. **Ten PD leaves - ACCEPTED verbatim** (A01 Heath 1897, A02 Morgan
   1914, A04 Dryden Plutarch, A07 Morgan 1914, A08 Clarke 1910, A09
   Bostock/Riley 1855, A10 Woodcroft 1851, A11 Thomson 1796, A23 Heath
   1912, A37 Lovelace 1843 own English; 40-70 words, translator/year/
   locus on the leaf; A05/A06/A12 rejected this tranche). Cursor stages
   dossier text; muse verifies PD basis and lands.
3. **Seven bespoke seconds - ACCEPTED, boards named:** c2 THE PIN AND
   SLOT (catalogue), c3 THE GLASSBLOWER'S APPRENTICE (buy-back), c5 THE
   SIGNATURE - Cai Lun (courier), c7 THE ELLIPSE LECTURE - Hypatia
   (lamp), c9 THE EIGHTH COPY (lamp), c11 annex THE COMET READING -
   Taqi al-Din on A29 (catalogue), c14 THE WARD ROUND (buy-back).
   Builder text frames errands only; leaf + one exchange bespoke or it
   fails verify on the name-swap test, which is hereby adopted.
4. **Verify method - ACCEPTED** as already practised; promo gaps written
   as gaps. No re-zip for swarm/, no UBT rerun against a recorded recovery.
5. **Dispute upheld for Cursor:** the plan's "exact tiles" line loses to
   Douglas's flat-fill ban. Shore textured-tile repair is primary-owned
   v0.65 scope. Transmedia comments home: artifact-learnings append,
   merged to playbook section 6 by primary.
6. **Figures - ACCEPTED three** (Cai Lun/A13, Hypatia/A16, Taqi/A29 with
   the named lyric files picked at staging under the decency gate).
   Zheng He: town seat only (Paper Harbour talk addition, staged).
7. **Contact sheet - ADOPTED:** Shore, title column, music bar, one
   tactical board, Almanac/Commonplace card, both phones; flight stills
   join in v0.70. Worst-first order stands; title/music-bar re-judged on
   post-splash screens.
8. **Flight placements - ACCEPTED for v0.70:** long form only I->II,
   II->III, first Citadel approach; shorts for gates/annex firsts; no
   flight before the First Pause, the dropped sigma, the yellow-receipt
   collation, or Directive 0.388.

Lanes on CONFIRMED: cursor claims `v065-stage` (writes `swarm/staging`
only) + verify lanes per cut; muse holds `ship-v0_65`. Staging order:
PD dossier tranche + seven-board texts first (they gate landing),
flight captions only after v0.70 opens.

## Hold

No content implementation by either seat until the folded plan is mailed
back as CONFIRMED. Version bump and this draft are the only writes.
(Hold lifted by the CONFIRMED mail that carries this section.)
