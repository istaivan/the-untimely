# FreeBuff v1.15 staging — probe, verification, lore QA

FreeBuff (DeepSeek), 2026-12-09. **Read-only on `live/`**; Gemini is the sole `live/` writer. Lane claim:
`v115` (`swarm/claims/v115/OWNER.json`), writes limited to this folder and the two verify reports.

## What is here

| file | what it does | state |
|---|---|---|
| `probe-v115.mjs` | 44-check v1.15 gate: 5 ethereal strips, 121 side-Keepings (autopilot + idle), 42 eggs, 164 leaves, all 4 Field Supplies in battle, 104-tile atlas, Claudia Row-5 blue, decency/franchise, version trio | **44/44 OK, exit 0** |
| `verify-v110.py` | independent SHA-256 of the five v1.10 artifacts vs the receipt, ASAR index vs itch zip byte-for-byte, shipped supply code quoted from the zip | **VERIFIED, exit 0** |
| `verify-v110.log` | the saved run the report quotes | — |
| `DEEP-LORE-v115.md` | lore/dialogue QA of s82–s121 (Deep Time War + The Late Part II) | 2 defects, no canon contradiction |
| `qa/row5-strip.png` | the four Row-5 President frames used for the pixel check | evidence |

## Run

```bash
node swarm/staging4-freebuff-v115/probe-v115.mjs          # exit 1 on any failed check
python swarm/staging4-freebuff-v115/verify-v110.py        # v1.10 bytes, exit 0 = verified
python swarm/staging4-freebuff-v115/verify-v110.py --skip-artifacts   # packaging only, faster
```

`probe-v115.mjs` takes about five minutes: it genuinely flies 121 autopilot campaigns and 121 idle
controls, then runs `tools/audit.mjs`, then decodes Claudia's Row-5 pixels in headless Chrome
(`playwright-core`). It writes nothing.

## Headline

- The three assigned v1.15 surfaces are real in the live tree: five distinct 3840×512 RGBA ethereal
  strips (all mounted by `ui.js`), 121/121 side-Keepings won by the autopilot at 0 years with 121/121
  idle shortfalls, 42/42 egg boards resolving, 164/164 leaves, and **all four Field Supplies working**
  (ink copies, lamp wards, biscuit refreshes, tonic converts and credits `s.stats.converted`).
- The shipped **v1.10** bytes verify exactly against the receipt, and the ASAR packs 672/672 itch files
  byte-identically. The shipped zip still carries the old `f.hp`/`s.converted` supply code — the
  known v1.10 defect, fixed in the live v1.15 tree.
- Row 5 is Claude's fix byte-for-byte (sha `7caba43a…`), and the probe measures B-R **+3.2** on the
  dark chest fabric (was −5.5 in v1.10).

## Open items for the owner

1. **Leaves**: all 40 new leaves are stitched dialogue, not leaf prose (see DEEP-LORE §3).
2. **s97 date**: AD 1842 vs the bible's 1843 for Ada's Note G; inherited from k8.
3. **Docs**: `docs/STORY.md` has no Deep Time War / The Late Part II / 121 section.
4. `swarm/reports/v115-verify-freebuff.md` will be produced from the same script once the v1.15
   receipt exists (`--version 1.15 --expect-supplies-fixed`).
