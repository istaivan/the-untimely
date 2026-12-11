# THE BELATED faction canon in v1.10 — continuity map

Read-only pass for Gemini, 2026-12-09. Sources: `../LATE All AI Tools Allowed Jam #4 12-7-2026/docs/STORY.md`,
its `live/src/faction_personalities.js` (staged for its own v1.10), this tree's `docs/STORY.md`,
`live/src/levels.js` (s35–s81) and `live/src/portraits.js`.

## Verdict

No contradiction between v1.10's Chronicle and THE BELATED. One documentation gap (below), no canon break.

## The ten factions, as this tree uses them

| Faction | BELATED anchor | v1.10 boards | Continuity |
|---|---|---|---|
| **Odometrists** | old people of the hidden masses; value distance; light a lamp when they set out; their dissent became the Prompt | named in `docs/STORY.md`; the Prompt's people carry s41, s43, s52, s60, s61, s75 | intact |
| **The Prompt** | punctuality bureaucracy / machine; Gluck's | Prompt Zealot s41/s60, Lane Champion s43/s75, Gluck s46/s61 | intact; "Zealot" is a member, not a new faction |
| **The Unlit** (Farther People) | value what is kept; no lamps; unsigned marginalia; **no portrait, never seen whole** | s36 is their errand; Hem-Line Objector s43/s53/s58/s71 | **verified**: `PORTRAIT_ORDER.indexOf('UNLIT') === -1`; doctrine held |
| **Choir of the Detached** | radial star-lily chorus beyond the Hem | s40, s45, s50, s57, s78 | intact; "six violet petals" in s78 matches radial chorus imagery |
| **Repo-Brokers** | four-armed bazaar repo men | s35, s42, s46, s54, s74 | intact |
| **Keymaster of the Fourteen** | keeper of the fourteen obsolete media | s37, s48, s56, s69 | intact; floptical/tape relics consistent |
| **Void-Nihilists** | bored delegations, "nossing" | s39, s47, s70 | intact; warm burrito treaty is in character |
| **Hem-Line Objectors** | "adjacent to the line" pilots | s43, s53, s58, s71 | intact |
| **Core-Sol Police** | statute-first, "calmer than you are" | s38, s52, s61, s76 | intact; citation in s76 matches the police voice sheet |
| **Evercookiean Abiders** | The Late's porch faction, rugs and caches | s39, s60, s62–s81, s80 | intact; s80's dryer guard is the Abider voice exactly |

Supporting clades used as factions in v1.10: **Lamplight** (Narrator + Ice-Monks; s36, s40, s44, s55, s67, s77, s81),
**LATE Crab-Monks** (s39, s51, s59, s72), **Hesh** (s35, s41, s49, s54), **Lantern-Drifter** (s42, s49),
**Director Vance** (s61). All have voice dirs and atlas tiles; the Unlit alone do not, by design.

## Jonathan, the reluctant messiah (s62–s81)

- All 20 boards are dated **AD 2226** — the year THE BELATED opens (2026 + 200). Correct.
- The arc is consistent with THE BELATED's Jonathan: bathrobe, two biscuits, bad station coffee, laundry,
  "I'm still not the Messiah", and a final walk past ivory-and-burgundy followers.
- **s81** hands off at **Airlock 0.388** into THE BELATED, and the loss line is "The airlock door stuck for
  one more hymn" — the same comic register as the Belated prologue.
- The followers' **ivory-and-burgundy** robes match the v1.00 lesser-robes scene (`s30`), `story.js:1955`
  and the Belated source. No drift.
- President Claudia appears at Jonathan's side in s79 and s34 (AD 2226), consistent with her Core-Sol
  Presidency in the v0.95 war arc.

## The one gap (docs, Gemini's lane)

`docs/STORY.md` still describes only the **Odometrists** and **the Unlit** among the Visitors. v1.10 ships
ten named factions and four supporting clades. Suggested addition to the "The Visitors" section: a short
appendix table (faction · what it values · taboo · first board) covering the Prompt, Choir of the Detached,
Repo-Brokers, Keymaster of the Fourteen, Void-Nihilists, Hem-Line Objectors, Core-Sol Police, Evercookiean
Abiders, Lamplight, and the LATE Crab-Monks. The text already exists in the s35–s81 `tip` lines and in
`docs/BORROWED.md` entries 34–36; the bible just has not caught up.

## Note on the Belated tree

`../LATE .../live/src/faction_personalities.js` says "staged for v1.10. Not mounted until Codex mails FREEZE OFF."
This tree's faction characterisations (police, Lane Champion, Void-Nihilist, Hem-Line Objector, Abider,
Lamplight Narrator) agree with that sheet, so whichever mounts first, the two trees will not disagree.
