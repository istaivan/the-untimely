# The Untimely — agent brief

Before changing this game, read the house playbooks on the shelf at `D:\DPS Phaser Projects\` (copies in
`_playbooks/`): at minimum `AGENTIC_SESSION_HYGIENE_PLAYBOOK.md` (the rerun-vetting rule), `POLYGLOT_ITCH_PLAYBOOK.md`,
`POLYASSET_PLAYBOOK.md`, `TANDEM_WINDOWS_BUILD_UE5_PLAYBOOK.md`, `ELECTRON_DESKTOP_PLAYBOOK.md`,
`PLATFORM_PRESENTATION_PLAYBOOK.md`, `PLAYTHROUGH_VIDEO_HARNESS_PLAYBOOK.md`.

## Shape

- `live/` is the game (JS + Phaser 4.2.1), the itch Kind=HTML root. `live/src/sim.js` is pure (no DOM): the
  rules and the autopilot; the harnesses fly it in Node. `live/src/kernels.js` holds the JS twins of the seven
  Wasm kernels. `live/src/accents.js`, `story.js`, `levels.js`, `relics.js`, `borrowed.js` are the data that the
  game, the PDFs and the docs all read.
- `tools/wasm/untimely_kernel.c` is THE WRONG CLOCK; `ue5/Source/TheUntimely/Private/untimely_kernel.c` must stay
  byte-identical (`tools/ue5_receipt.py` refuses a drift).
- `desktop/` is the Electron wrap of `live/` (privileged `untimely://` scheme; probe mode; PDFs open in the viewer).
- `docs/STORY.md` is the story bible. It must not contradict THE BELATED (`../LATE All AI Tools Allowed Jam #4 12-7-2026`).
- The borrowing is a stemma (`live/src/borrowed.js` → splashes, `docs/BORROWED.md`, the catalogue PDF). Add to it when you borrow.

## Commands

```
node tools/parity.mjs        # 7 Wasm modules vs their JS twins
node tools/simrun.mjs 3      # 13 Keepings on the autopilot (must total 200 years) + the idle control (must fall short)
node tools/audit.mjs         # content holds together; the decency gate
node tools/check_goodies.mjs # the six PDFs exist, are fresh, and have their pages
node tools/smoke.mjs         # headless Chrome: self-check, every card, Keeping 1 on the autopilot
bash tools/battery.sh _out/battery-v050      # all of the above + linecount + polyasset + UE5, (X/Y)
bash tools/ship.sh 0.50      # preflight -> budget -> zips -> dist -> portable -> asar -> depot -> probe -> receipt
```

## Release discipline

Keep-forever: never overwrite or delete a shipped zip, EXE, `promo/vX/` or `goodies/vX/`. Bump `VERSION`,
`package.json`, `live/src/version.js` together, then `python tools/linecount.py --write`. After a `not` row,
rerun only the failed rows plus what the fix can reach. Nothing is uploaded by an agent. Douglas uploads.
