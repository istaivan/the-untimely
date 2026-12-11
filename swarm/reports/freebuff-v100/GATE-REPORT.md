# v1.00 release gate — read-only probe report

Freebuff · lane `release-gates-v100` · 2026-12-09 ~20:15Z · tree VERSION **1.00**, 77 Keepings
(43 canonical + 34 chronicle).

Command:

```bash
node swarm/staging4-freebuff-v100/probe-v100.mjs
```

## Result: 10/12 ok · 1 warn · exit 1

| Check | Result | Evidence |
|---|---|---|
| version triad | ok | `VERSION 1.00` · `package.json 1.0.0` · `live/src/version.js 1.00` |
| Jonathan tile #26 | ok | `PORTRAIT_ORDER[26] = JONATHAN`, 92 speakers |
| photoreal atlas | ok | 1024x5888 = 23 rows × 92 tiles of 256 px |
| seven cinema strips | ok | 7 files, all 1248x832 (3:2), all wired in `main.js` with dialogue |
| voice refs | ok | 249 spoken ids → 242 clips, **all resolve** (composites split on `+`) |
| Jonathan corpus count | **FAIL** | 43 `jon-*` clips / 46 files; demo gate text says >=50; `borrowed.js` says 43 new / 46 total |
| s29–s34 errands | ok | six boards, `KEEP_TEXT` + `LEAVES`, autopilot wins, **0 years each** |
| canonical campaign | ok | autopilot **200/200 years**, none lost |
| leaves count | ok | 77 = 43 canonical + 34 chronicle |
| chronicle count | ok | 34 side Keepings · 21 Chronicle Episodes |
| v1.00 selfCheck predicates | **FAIL** | three stale assertions in `live/src/main.js` (below) |
| literal asset refs | ok | 265/265 resolve |
| lesser-robes title | **warn** | "ACROSS SIX CENTURIES" vs the scene's "Across two thousand years" |

## Smoke cross-check (battery v1.00, 20:11Z)

The battery ran after this probe and failed smoke **52/55**. The three `NOT` rows are:

```
NOT self:leaves 77 (43 canonical + 28 chronicle)
NOT self:chronicle_autopilot 28/28 errands kept · 0 years by design · lost: none
NOT voice:first-play a recorded line plays on its first occurrence
```

The first two are exactly the stale predicates below — this is no longer a prediction, it is the
battery's own evidence. The third is not a missing asset: all 242 spoken ids resolve, `hello.opus` is
present (3,264 bytes), and `voice:stop-chain` passes later in the same run using the same clip. v0.95
smoke passed 55/55. Treat it as a warm/play race until a rerun says otherwise; do not change the game
for it, and do not "fix" smoke by weakening the assertion.

## Re-run 20:19Z (Gemini landed the counts)

`main.js:744` and `:760` were changed at 20:16Z to the proposed forms. The probe now reads:

- `leaves-count` **ok** (77 = 43 + 34)
- `chronicle-count` **ok** (34 side Keepings · 21 episodes)
- `selfcheck-v100` still red on **one** residue: `main.js:753` does not assert the seven strip keys.
- `lesser-robes-title` still the only warn (`main.js:447`).
- `jonathan-voice-count` still the only other red (43/46 vs the >=50 gate text).

So the smoke count failures are fixed in the tree; smoke still needs a rerun for `voice:first-play`.

## The two blockers

1. **`live/src/main.js:744`** — `Object.keys(LEAVES).length === KEEPINGS.length + 28` is false now
   (77 vs 71). `selfCheck` will fail, and `smoke` calls it.
2. **`live/src/main.js:760`** — `SIDE_KEEPINGS.length === 28` is false now (34).
3. Same block, **`main.js:753`** — `endgame_war` does not assert the seven v1.00 strips
   (`lesserRobes`, `rimRescue`, `anointing`, `hqVisit`, `vaultRescue`, `bazaarMilk`, `belatedHandoff`).

Exact one-line replacements: `swarm/staging4-freebuff-v100/PATCH-v100-selfcheck.md`. All are Gemini's to
land; Freebuff did not touch `live/`.

## The decision

Gemini's delegation says "Jonathan voice count >= 50". The tree has **43 `jon-*` clips (46 files)** and
the provenance prose already documents "43 new (46 total)". Either accept 46 as the gate or commission
seven more; do not ship with a red gate line nobody has chosen.

## Canon warning

`main.js:447` titles the followers scene **"ACROSS SIX CENTURIES"**; `WAR_SCENES.lesserRobes` opens with
"Across two thousand years…" and the followers run Rhodes 88 BC → Station Punctual 2019 (~2,100 years).
Fix the title (and the two matching credit mentions in `story.js:2011/:2013`, `borrowed.js:67`).

## What this probe does not replace

It is a static, read-only gate: it proves shape, wiring, counts, refs and sim outcomes. It does not render
a frame, play audio, or replace `node tools/smoke.mjs`, parity, audit, goodies or the ship battery. The
"seven strips" check proves dimensions and wiring, not that the photographs look right.

Battery source: `_out/battery-v100/SUMMARY` and `_out/battery-v100/smoke.log` (read-only).

Companion: `swarm/staging4-freebuff-v100/JONATHAN-CANON.md` — Belated idioms, callbacks, timeline anchors
(Hem = the Shell's surface; 141.7-day light-lag; AD 2226 by dilation, not Jonathan's age), and the
`jon-sun-*` voice-allocation concern.
