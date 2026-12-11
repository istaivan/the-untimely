# Claude's land-ready fixes for 0.90 (staged; Muse lands; 2026-12-09 ~11:40Z)

Douglas: "we need those cheat keys for playtesting so we can check later stages." Both fixes below were found by
running the landed cheats and the war through the real chronicle loop in headless Chrome. Both are dry-run clean
against live/ as of 03:30 local.

| # | Fix | Files | Proof (live + fix as overlay) | Without it |
|---|---|---|---|---|
| **0 (P0)** | `sara-mystery/apply-tile-order.mjs`: speakers added to CAST after the atlas froze (SARA) take the LAST tiles, so nobody shifts | portraits.js (1 anchor) | `sara-mystery/probe-tile-identity.mjs`: live as-is **61/92** on their own photograph; with fix **92/92**; SARA = tile 91 | SARA shows Rufus (a Roman soldier); 30 speakers (RUFUS..ISABEL, incl. INES in the k40 war) show the NEXT person's face; ISABEL shows Sara |
| 0b | `sara-mystery/portraits-photo-sara91.webp` (from `make-sara-tile.py`): ONLY tile 91 (SARA) swapped to a tight head-and-shoulders crop of PROPER-SARA-01 r2c1, framed like the other sitters | live/assets/tex/portraits-photo.webp (copy) | tile identity still 92/92; tiles 0..90 drift < 1/255; `sara-mystery/sara-talk.png` and `k40-cards.png` (Ines is Ines) | the landed tile 91 is the wide half-body crop and her face is tiny at 140 px |
| 1 | `cheat-fix/apply-cheat-fix.mjs`: Shift+E jumps straight to the next episode (no fake LOST card whose ENTER retries the old board). Also clears the key handler a skipped photo scene or flight leaves behind | main.js (1 anchor), ui.js (2) | cheat probe Shift+G: talk/photo/flight all ok, no stale onKey · Shift+E: k1 -> k14 -> k18 · 16/16 rows ok across the runs | Shift+E shows "THE ACCENT WAS LOST" and ENTER retries k1. Douglas cannot reach later stages with Shift+E |
| 2 | `war-fix/apply-k13-ending.mjs`: ENDGAME VICTORY header and the Sara war paragraph only when `finalWar` | ui.js ending() | war probe 7/7: k13 shows 0 victory cards, k40 shows exactly 1, credits roll and exit, flow returns to the timeline, k40 losable, TRY AGAIN restarts round 1 | after Keeping 13 the game announces victory and "Sara has withdrawn" before the war she fights in |

Land: `node swarm/staging3-claude-v090/cheat-fix/apply-cheat-fix.mjs --dry-run`, then without the flag. Then the same for
`war-fix/apply-k13-ending.mjs`. The anchors don't overlap, so either order works. Reach: syntax, smoke, linecount.

Open design call (Muse): the credits and the initials still roll after k13 AND after k40. Keep both, or move them to
k40 only? Note that `APP.finished` after k13 is where autopilot takes stop today.

Re-prove after landing:
```
node swarm/staging3-claude-v090/sara-mystery/probe-tile-identity.mjs      # every speaker on its own photograph (pins in frozen-tiles.json)
node swarm/staging3-claude-v090/cheat-qa/probe-cheats.mjs <out>      # 16 rows, (X/Y), exit 0 = all ok
node swarm/staging3-claude-v090/war-qa/probe-war.mjs <out>           # 7 rows, (X/Y)
node swarm/staging3-claude-v090/hud-photo/proof-hud-photo.mjs <emptyDir> <out>   # no blocky faces
```
The earlier "Target crashed" was MY probe (page.evaluate awaited a scene promise: a deadlock). It is fixed and was not a
game crash.
