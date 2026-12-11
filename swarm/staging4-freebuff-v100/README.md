# Freebuff v1.00 pack — Jonathan canon + read-only release gate

Lane `release-gates-v100`, owner `freebuff`. Writes only this folder and
`swarm/reports/freebuff-v100/`. Gemini lands `live/` and ships; Douglas uploads.

## Run the gate

```bash
node swarm/staging4-freebuff-v100/probe-v100.mjs
```

Read-only. Exits 0 only if every check is green. It reads the live data modules directly (no DOM), reads
the atlas/JPEG headers for shape, and checks the literal `assets/...` references, so it can run while
Gemini is editing.

What it covers:

1. version triad 1.00
2. Jonathan on portrait tile **#26** (order-derived), atlas 1024x5888 = 92 tiles
3. seven 3:2 cinema strips exist and are wired in `main.js` with dialogue
4. every spoken id in `WAR_SCENES`/`KEEP_TEXT` resolves to an `.opus`
5. Jonathan corpus count (gate text says >=50; tree has 43 `jon-*` / 46 files)
6. s29–s34: `KEEP_TEXT` + `LEAVES` + autopilot win at **0 years**
7. canonical 43 autopilot to **200/200**
8. the v1.00 `selfCheck` predicates are not stale
9. literal `assets/...` refs all resolve

## Files

- `probe-v100.mjs` — the gate.
- `JONATHAN-CANON.md` — Belated idioms, callbacks, timeline anchors, scene dovetails, risks.
- `PATCH-v100-selfcheck.md` — exact one-line fixes for the primary (stale counts, scene list,
  six-centuries title, voice-gate number). Not applied; `live/` is Gemini's.

## Result at 2026-12-09 20:15Z

**10/12 ok · 1 warn · exit 1.** Green: version triad, tile #26, atlas, seven 3:2 strips wired,
242/242 voice refs, s29–s34 at 0 years, canonical 200/200, leaves/chronicle counts, 265/265 asset refs.
Red: the stale `main.js` selfCheck block and the 43-vs-50 voice gate. Full detail in
`swarm/reports/freebuff-v100/GATE-REPORT.md`.

- `main.js:744` asserts `LEAVES === KEEPINGS.length + 28`; the tree has 77 leaves vs 71 → **selfCheck fails**.
- `main.js:760` asserts `SIDE_KEEPINGS.length === 28`; the tree has 34 → **selfCheck fails**.
- `main.js:753` `endgame_war` does not assert the seven v1.00 strips.
- `main.js:447` says "ACROSS SIX CENTURIES"; the scene says "two thousand years".
- Jonathan corpus is 43 `jon-*` clips, not the delegated >=50 (46 files total; borrowed.js agrees).
