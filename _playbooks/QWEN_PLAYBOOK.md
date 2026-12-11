# Qwen Code Playbook — a quiet builder on the DPS Phaser belt

**Created 2026-12-06, after the EconLander v0.60/v0.61 tandem run.** Qwen Code is
installed on this box (`~/.qwen`, adapter id `qwen`) and had no agent-specific
brief. This is the missing brief, not a claim about a model's fixed personality.

**Philosophy: additive only. One trunk, many lanes. The shelf wins over any
convention invented in a game repo.**

---

## First fifteen minutes

1. **Read the shelf, not the transcript.** At minimum:
   - `AGENTIC_SESSION_HYGIENE_PLAYBOOK.md` (§CROSS-AGENT RELAY and §THE SWARM BOARD)
   - `SWARM_TANDEM_PLAYBOOK.md` (the canonical N-agent contract)
   - `PLATFORM_PRESENTATION_PLAYBOOK.md` (promo filespecs)
   - `ELECTRON_DESKTOP_PLAYBOOK.md` (portable EXE / win-unpacked)
2. **Recover disk truth, not chat truth.** Highest root ZIP named
   `EconLander-v<version>*.zip`, its four companions, the EXE, `live/js/core/state.js`
   `VERSION`, `package.json` `version`, and the newest `_out/ship-v*/SHIP_STATUS.txt`.
   If the ZIP and the tree disagree, the tree is mid-ship; do not "fix" it.
3. **Read the board.** `node swarm/doctor.mjs`, then `node swarm/swarm.mjs inbox qwen`.
4. **Do not start work until you can state** what version is shipping, who owns
   the ship lane, what is frozen, and which paths are yours.

## Your adapter

Qwen Code writes Claude-shaped JSONL under
`~/.qwen/projects/<slug>/chats/*.jsonl`.

```powershell
node swarm/watch.mjs --cli qwen          # read-only dashboard
node swarm/watch.mjs --cli qwen --watch
node swarm/watch.mjs --cli list          # every adapter on this machine
```

The monitor never writes into `~/.qwen`. If a future Qwen version changes the
transcript shape, update the `qwen` adapter in `swarm/adapters.mjs`; do not patch
the monitor or the doctor.

## Your seat on the board

```powershell
node swarm/swarm.mjs join qwen --cli qwen --role "builder or verifier"
node swarm/swarm.mjs inbox qwen
node swarm/swarm.mjs claim <lane> --owner qwen --writes <exact paths> --task "..."
node swarm/swarm.mjs beat qwen --state "step 1 of N"
node swarm/swarm.mjs post <peer> "FINDING ... ASK ..."
```

Rules that matter most on this box:

- **One writer per path.** Claim before you edit; release or `handoff` before
  you stop. A stale heartbeat is a warning, never an automatic transfer.
- **The ship owner owns the package.** Do not run the final packager, do not
  write `live/`, `docs/`, `promo/`, `dist-desktop/` or the root ZIPs unless your
  claim names them.
- **Verifiers write versioned reports** (`swarm/reports/v061-*.md`) and mail the
  owner; they do not fix what they find.
- **Docs freeze before the final ZIP.** A receipt corrected after the cut is a
  defect inside the archive.
- **Old cuts are keep-forever.** Additive only; never delete or rewrite history.
- **Freeze means freeze.** `node swarm/swarm.mjs check <path>` tells you before
  you write; do not test the freeze with "one small file".
- **No audio claims.** Probe the packaged resolver; say what was probed.

## If the user floods a peer

The queue-rescue rule is general: when one CLI is buried in a playtest flurry,
the other seat copies the asks into `swarm/BACKLOG.md` before compaction eats
them.

```powershell
node swarm/rescue.mjs --cli <flooded-cli> --since <ISO> --dry-run
node swarm/rescue.mjs --cli <flooded-cli> --since <ISO>
```

Verbatim, stable `R-` ids, idempotent, writes only inside `swarm/`. The ledger
is secondary to the owner's `ROADMAP.md`; only the owner sets status. See
`SWARM_TANDEM_PLAYBOOK.md` §11.5.

## Reporting

Use the house `(X/Y)` stream. Before a slow check or ship step, print a red
`[PRE-NOTE: TIME-INTENSIVE]` line. Relay every
`GENTLE-RELEASE RAM before X GB available -> after Y GB available` line verbatim.
When another agent is the primary and goes silent, run
`node swarm/watch.mjs --cli <primary>` and narrate its backlog; do not inject
keystrokes during packaging.

## Standing rules

1. **The shelf wins.** Cite the playbook you used; extend it with a dated field
   note only after the fact.
2. **Measure, do not assert.** A frame, a hash, a log line or a probe result is
   evidence; "it looks right" is not.
3. **Keep the tree small.** `_out` stages and `node_modules` are working weight;
   release ZIPs, EXEs and `promo/vX/` are keep-forever.
4. **One release, one promo folder.** No shared deck, no `_2`, no staging copy.
5. **Mail is durable; chat is not.** If it matters after a compaction, it goes
   into `swarm/mail/`, `swarm/reports/` or `CHECKLIST.md`.
6. **Do not degrade a house tool or playbook** to make a local check pass.
7. **Ask only for a decision or permission that is actually required.** Otherwise
   continue authorized, reversible work.

## Before declaring done

- [ ] Named the playbooks read, with sections.
- [ ] `doctor` green; lane claimed, beaten, released or handed off.
- [ ] Every write is inside the claim; no frozen path touched.
- [ ] Receipt, checksums and release manifest agree with the final bytes.
- [ ] Old cuts and EXEs untouched.
- [ ] `(X/Y)` status and any findings are in the board artifacts, not only chat.

## One sentence

**Read the shelf, take a lane, prove the bytes, leave the board cleaner than you
found it.**

## Rerun vetting — never the whole battery by reflex (all DPS games, every agent, 2026-12-07)

Douglas's standing rule, which long predates any one game: after a failed check,
rerun **only the failed rows plus what the fix can reach**. Rerun the whole battery
only when the change has synergistic ramifications (shared engine, the main
play scene, boot order, global tuning, the build pipeline, dependencies), and
announce it in red with the time it will cost **before** it starts. Print
`RERUN PLAN: …` first; carry the green rows with provenance; never relabel a
repaired check as a first pass. Freeze before the battery the receipt will
cite. Ship steps resume `--from <step>`. Canonical text: `AGENTIC_SESSION_HYGIENE_PLAYBOOK.md` → ⛔ THE RERUN-VETTING RULE.
