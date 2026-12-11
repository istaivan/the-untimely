# Artifact learnings - The Untimely (recursive-improvement ledger)

Doctrine (Douglas): every playthrough video and every non-game transmedia
extra feeds recursive reflection - improve the utility AND the game from
what the struggle exposed, documented as felt. Sequel form:
The Belated `swarm/staging/VIDEO_RULE.md`. House form:
`TRANSMEDIA_PLAYBOOK.md` on the shelf. The narrator keeps this file
current each cut; the maker appends at artifact time, not from memory.

## v0.55 (2026-12-08, Muse primary)

- **Take length is a route property, not a hope.** DRY route at the
  recorder default SPEED 1.6 measured 248 s - short of the five-minute
  bar. Shipped at SPEED 1.2: 333.4 s. Utility fix owed: this game's
  recorder default should be 1.2, or holds lengthened until DRY >= 300 s.
- **Playwright's ffmpeg is a profile cache, not a repo asset.** Fresh
  profile had none; Codex's `_out/toolcache/ffmpeg-1013` copy exists
  (PLAYWRIGHT_BROWSERS_PATH can point there) and
  `node node_modules/playwright-core/cli.js install ffmpeg` restores it.
  Record which cache a take used.
- **Effects gap (OPEN).** This game's take muxes the music-bar timeline
  (soundtrack). The synthesized SFX/voice bus is not in the shipped mix.
  The sequel's rule demands both. Owed: log sfx calls against the frame
  clock in `record_take.mjs` and mix that bus under the beds; ffprobe
  duration alone cannot prove effects - listen, or spectrogram-check.
- **One film script became a films system.** `record_file.mjs` knew one
  film and refused politely; `record_files.mjs` renders the drawer from
  specs and verifies duration + both streams per film. Stills are a hard
  prerequisite; the error now says the two commands that make them.
- **Scores are credits, not vibes.** Two films carry Douglas's vocal
  masters (cat. 1110, 1138) from OST-JAM; the rest carry named in-game
  instrumentals. The film log prints which, every time.

## v0.60 (2026-12-08, Muse primary)

- **Print-edition guard bites mid-version typesets.** Regenerating
  goodies after further data edits refused (correctly). Rule learned:
  typeset PDFs once per version, after the last data edit; an unshipped
  same-session set may be deleted and re-typeset, a shipped one never.
- **Talk only auto-advances in auto mode.** Harnesses must press (smoke
  learned this at 40 s). Game behaviour is correct for humans; every new
  harness card-walk must budget presses per line.
- **Promo stills lag the game they advertise.** The v0.60 timeline and
  Shore shipped in smoke screens before promo had frames for them.
  Owed next cut: promo route gains Chronicle + Shore shots (preview
  hooks exist), so the deck shows the current game, not its parent.
- **The take exposed nothing broken in play** - route, leaf, ending held
  at 320.1 s, 0 page errors. Recorded so absence-of-findings is data,
  not silence.

## v0.65 splash tranche (2026-12-08, Muse primary, solo by direction)

- **The smoke click is a layout proof, not a formality.** Adding the
  title jukebox line pushed HOW TO PLAY under the absolutely-positioned
  footer; Playwright's intercept error named the exact subtree. Fixed in
  the game (compacted title measure, footer pointer-events off) and the
  smoke now guards it forever. Utility and game both improved, per rule.
- **A visualiser must tap the real element once.** MediaElementSource can
  be created exactly once per element; the analyser therefore lives behind
  a guarded lazy init on first play, with an idle shimmer that is honest
  about silence. MIDI cabinet mode has no tap yet (offline-rendered synth)
  - recorded, not disguised.

## v0.80 three-seat build, assignment milestone (2026-12-08, muse primary)

- **Learnings now land at milestone time, in two homes.** Douglas direction:
  the 3-LLM method goes into the playbooks throughout the process. Canonical
  home is SWARM_TANDEM_PLAYBOOK section 19 (living section, shelf + tree copy
  in hash step); this ledger carries the per-artifact entries as before.
  First entries filed at assignment time: watcher-only secondary trap and
  the stern production-staging remedy; primary-published id ledger when two
  drafts conflict (32 + 4 bridges + 3 coda = 39, accents repointed by an
  idempotent script printing 50/200); third seat builds staging-as-code in a
  non-intersecting root (`swarm/staging2`) because the broad ship lane owns
  `live`; sign the first post (`unknown` cost a round trip); crossed mail
  folds, never double-orders. Next entries owed at first landing, battery,
  and ship - appended then, not reconstructed later.

## Standing checks per artifact

ffprobe duration + both streams for every film; page counts + freshness
for every PDF (`tools/check_goodies.mjs`); a frame eyeballed per film;
a take's DRY timing printed before the real take; this file appended
before battery, never after ship.
