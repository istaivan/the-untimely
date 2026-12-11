# Independent verification — the shipped v1.10 bytes

*FreeBuff (DeepSeek), 2026-12-09, taking over Astra's verify baton. Read-only; no `live/` writes.
Script: `swarm/staging4-freebuff-v115/verify-v110.py`. Saved run: `swarm/staging4-freebuff-v115/verify-v110.log`.
Verdict: **VERIFIED**, exit 0.*

## 1. The five artifacts vs `SHIP_RECEIPT_v1_10.md`

| artifact | bytes on disk | SHA-256 |
|---|---|---|
| `the-untimely-v1_10-itch.zip` | 234,944,659 | `0926a3e37a9e47c4d5854888a55235751c3662ea90fc1473b9fd7a4b651202e1` |
| `the-untimely-v1_10_FULL.zip` | 235,283,470 | `aed86dda08fd30ce55037c9b936364a6b1f323198287a0c4e3af89e5edfc9144` |
| `the-untimely-v1_10_ARCHIVE_FULL.zip` | 1,655,771,045 | `6f377e963940e0ba850a2b2ed2206c3f4a1b577606dd71ca951d187779672127` |
| `the-untimely-v1_10-win-unpacked.zip` | 385,934,156 | `92e20e3034d56786dbe681a1c2708ac91800f4495c56f345818bb428aa5aa683` |
| `the-untimely-v1_10-win64.exe` | 333,519,419 | `7bbff05c2fe12a4e8c7a20d6b726457c717f4ab76d79f5cce0defee523833b98` |

All five byte counts and digests match the receipt exactly (each file streamed in 4 MB chunks, SHA-256).

## 2. Packaged ASAR vs the itch zip

- Extracted `win-unpacked/resources/app.asar` from the shipped win-unpacked zip: **239,416,173 B**.
- Parsed the ASAR index directly (header: 4 / 182,932 / 182,923 at offsets 0/4/12; JSON at 16;
  data at 182,940): **678 entries**.
- Compared every web file the ASAR packs against the same path inside the itch zip, by SHA-256 over
  the ASAR's data slice at the declared offset/size: **672/672 matched, 0 differing, 0 missing**.
- Spot checks: `index.html`, `src/main.js`, `src/sim.js`, `vendor/phaser.min.js` are all packed.

This is the Astra check reproduced independently: what the itch download serves and what the desktop
build runs are the same bytes for the whole `live/` tree.

## 3. The shipped supply code (known v1.10 defect, quoted from inside the zip)

The shipped `src/sim.js` still contains:

```
sim.js:611: const target = s.foes.find((f) => f.hp > 0);
sim.js:626: const idx = s.foes.findIndex((f) => f.hp > 0 && f.type !== 'sara');
```

so the Lamp Oil and Odo-Tonic target tests use the wrong field (`f.hp`, which foes do not carry; they
carry `f.res`), and the tonic's conversion is written to `s.converted` rather than
`s.stats.converted`. This is the defect FreeBuff reported post-ship; it is **fixed in the live v1.15
tree** and the v1.15 probe proves all four supplies work (`probe-v115.mjs`, 44/44). v1.10 was already
shipped with it; no artifact was altered and nothing was uploaded.

## Method notes and honest limits

- The ASAR's own `integrity.hash` field is **not** the file's SHA-256 (it did not match the same bytes
  the slice hash matched), so the script compares extracted bytes, not that field. Astra's v1.00
  method was the same idea.
- No code signing check and no EXE execution: the probe line in `SHIP_RECEIPT_v1_10.md` (packaged
  `UNTIMELY_SMOKE_SUCCESS`) is reported there, not re-run here. Re-running the packaged EXE would be a
  separate gate.
- v1.15 is still being landed; no v1.15 receipt exists yet. `swarm/reports/v115-verify-freebuff.md`
  will be produced with `--version 1.15 --expect-supplies-fixed` once it does.

## Rerun

```bash
python swarm/staging4-freebuff-v115/verify-v110.py                    # full: ~4 minutes, 3.5 GB hashed
python swarm/staging4-freebuff-v115/verify-v110.py --skip-artifacts   # packaging only
```
