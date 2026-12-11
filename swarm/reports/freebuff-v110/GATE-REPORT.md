# Freebuff v1.10 gate report — 12/13, one real blocker

**When:** 2026-12-09 ~21:2xZ (13:2x local). **Tree:** v1.10, `VERSION 1.10` / `package.json 1.10.0` / `version.js 1.10`.
**Gate:** `node swarm/staging4-freebuff-v110/probe-v110.mjs` (read-only; no `live/`, `tools/`, `docs/`, `desktop/` writes).
**Writes:** `swarm/staging4-freebuff-v110/` and `swarm/reports/freebuff-v110/` only.

> **Post-ship note (13:20:31 local):** the v1.10 ship completed 9/9 before this patch landed. The defect below is
> therefore **in the built artifacts**, including the itch zip (`src/sim.js:611/626/629`, verified by reading the
> zip). Nothing is uploaded yet; Douglas uploads. Rebuild before upload, or record the defect for a 1.11 hotfix.

## Result: 12 / 13 ok

| # | Check | Result |
|---|---|---|
| 1 | version triad | ok — 1.10 / 1.10.0 / 1.10 |
| 2 | Chronicle shape | ok — 81 side (s1–s81, no gaps) + 43 = 124 · 21 Episodes · 28 eggs |
| 3 | side text + leaves | ok — 81 briefings/envois/losses + 81 leaves · 124 leaves total |
| 4 | 81 side autopilot | ok — 81/81 kept · 0 years by design |
| 5 | canonical 200 | ok — 200/200 years, none lost |
| 6 | voice refs | ok — 289 ids / 282 clips, all resolve |
| 7 | voice dirs | ok — claudia 144, jonathan 46, sara 78, 16 faction dirs |
| 8 | Claudia atlas parity | ok — heads 1024×1280 (5×4) · atlas 1024×6656 (104 tiles) · #58 CLAUDIA · sha256 heads `1736a58fa5f9`, atlas `22a464f852a2` |
| 9 | **Field Supplies** | **FAIL — LAMP OIL and ODO-TONIC can never fire; tonic also credits the wrong counter** (see below) |
| 10 | decency | ok — `tools/audit.mjs` exit 0, `decency 0` |
| 11 | Chronicle arcs | ok — s41–s61 alien-faction (21) · s62–s81 The Late at AD 2226 (20) · s81 → THE BELATED at Airlock 0.388 |
| 12 | v1.05 canon fixes | ok — four guards · two thousand years · rim rescue after k11 |
| 13 | asset refs | ok — 265/265 literal `assets/…` refs resolve |

## The blocker (exact patch staged)

`useSupply` targets foes by `f.hp > 0`, but `placeFoe` creates foes with **`res`**, never `hp`
(`sim.js:266`). Therefore:

- **LAMP OIL** (`sim.js:611`) always returns false.
- **ODO-TONIC** (`sim.js:626`) always returns false.

Separately, the tonic's success path increments `s.converted` (`sim.js:629`), but the result and score read
**`s.stats.converted`** (`sim.js:344`, `:489`, `:491`), so a conversion would not count even after the
foe lookup is fixed. Codex reproduced both independently.

INK FLASK and EVER-BISCUIT work. The charge is not consumed on failure (`main.js:278` returns before
the decrement), so it is a dead button with a "No valid target" toast, not lost inventory. The battery
cannot see it: no `selfCheck` row and no smoke check calls `useSupply`.

Patch and suggested selfCheck row: **`swarm/staging4-freebuff-v110/PATCH-v110-supplies.md`**.
Three tokens in `live/src/sim.js`: `f.hp > 0` → `f.res > 0` (both sites) and `s.converted…` → `s.stats.converted++`.

## Shipped bytes carry the defect

Read straight out of `the-untimely-v1_10-itch.zip`:

```
src/sim.js -> [(611, 'const target = s.foes.find((f) => f.hp > 0);'),
              (626, "const idx = s.foes.findIndex((f) => f.hp > 0 && f.type !== 'sara');"),
              (629, 's.converted = (s.converted || 0) + 1;')]
```

The same cut is inside `the-untimely-v1_10_FULL.zip`, the win-unpacked zip and the EXE. The receipt's gate
list never mentions Field Supplies, so it neither claims nor catches them; the ROADMAP v1.10 bullet does
promise "functional TTRPG Field Supplies".

## Battery / ship cross-check (read, not run — those write shared `_out/`)

- `_out/battery-v110/SUMMARY`: 8/9, smoke 54/55 — **stale**: that run predates the `tools/smoke.mjs:142`
  fix from 21 → 81.
- `_out/battery-v110-recheck1/SUMMARY` (13:06:45): linecount, syntax, **smoke exit 0 · 55/55**. The other six
  rows are unaffected by a smoke-only edit. The v1.10 smoke is green.
- `_out/ship-v1_10/SHIP_STATUS.txt`: **SHIP DONE v1.10 (9/9)** at 13:20:31, receipt written; per the receipt,
  nothing uploaded. Shipped artifact hashes are in `SHIP_RECEIPT_v1_10.md`.
- `swarm/checklists/CHECKLIST-v1.10.md` still says "stopped: smoke failed" — Cursor's generator should be
  re-run from `_out/battery-v110-recheck1` (or a fresh full battery) before the checklist is used as the
  ship gate.

## Canon

`BELATED-FACTIONS-CANON.md` in this staging folder: no contradiction across the ten factions, the Unlit
still have no atlas tile (doctrine held), s62–s81 are all AD 2226, s81 is the 0.388 ly handoff, and the
ivory-and-burgundy robes match the v1.00 scene. One docs gap for Gemini: `docs/STORY.md` "The Visitors"
still describes only the Odometrists and the Unlit; the eight newer factions are documented only in board
tips and `docs/BORROWED.md` entries 34–36.
