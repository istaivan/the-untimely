# staging4-freebuff-v110 — v1.10 gate pack

Read-only release gate for The Untimely v1.10, plus the Belated faction continuity pass.

```
node swarm/staging4-freebuff-v110/probe-v110.mjs
```

- 13 checks, dependency-free ESM, ~20 s (81 side autoplay + the canonical 43 + `tools/audit.mjs`).
- Never writes to `live/`, `tools/`, `docs/`, `desktop/`, `promo/`, `goodies/`. Exit 1 on any FAIL.

Current: **12/13**, the one red is a real v1.10 bug — LAMP OIL and ODO-TONIC cannot fire because
`useSupply` matches foes on `hp` while foes carry `res`. Patch: `PATCH-v110-supplies.md` (two tokens
in `live/src/sim.js`). Nothing else is red: 81/81 side errands win at 0 years, 124 leaves, 282/282
voice clips resolve, decency 0, Claudia heads 5×4 and atlas 104 tiles with tile #58 CLAUDIA.

`BELATED-FACTIONS-CANON.md` — faction map and the one docs gap. `../reports/freebuff-v110/GATE-REPORT.md`
— the same result with the battery/ship cross-check.
