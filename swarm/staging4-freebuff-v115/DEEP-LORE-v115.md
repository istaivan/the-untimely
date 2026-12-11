# DEEP LORE & DIALOGUE QA — s82–s121 (v1.15)

*FreeBuff (DeepSeek), 2026-12-09. Read-only. Sources: `live/src/levels.js`, `live/src/story.js`,
`live/src/accents.js`, `docs/STORY.md`, `live/assets/voice/`. Staged, not landed: Gemini is the sole
`live/` writer.*

Scope: the 40 new Wider Chronicle errands promised in the v1.15 huddle — **20 Deep Time War** (s82–s101,
88 BC → AD 2019) and **20 The Late Beyond the Shell, Part II** (s102–s121, all AD 2226) — plus their
leaves, speakers, voice cues, accents, dates and places.

## Verdict

Structurally sound and inside the established canon. No contradiction with THE BELATED in setting,
faction or timeline. Two real defects: **all 40 new leaves are machine-stitched dialogue, not leaf
prose** (a POV regression against v1.10), and **s97 is dated AD 1842 against the bible's 1843** for
Ada's Note G (inherited from base Keeping k8). One documentation gap: `docs/STORY.md` has no section
for either arc.

## 1. Structure (measured)

| item | result |
|---|---|
| new errands | 40 (s82–s101 Deep Time War, s102–s121 The Late Part II) |
| total Wider Chronicle | 121 side-Keepings, ids s1–s121 contiguous |
| boards | 121/121 are 8×8, all `side` + `unlit` |
| autopilot | 121/121 WIN on the canonical seed, **0 years by design** |
| idle control | 121/121 fall short |
| leaves | 164, one for every Keeping (43 + 121), none missing |
| egg boards | 42, all resolve to real 8×8 Keepings, no duplicates |
| accents | 40/40 new errands name an existing accent |

The gate that proves this end to end is `probe-v115.mjs` (44/44 checks, exit 0).

## 2. Voice-ID continuity (measured)

- **40 voice cues** across the new `KEEP_TEXT` briefs/wins; **40/40 clip files exist** under the
  speaking character's own folder (`assets/voice/<speaker>/<id>.opus`).
- **0** cues resolve to another speaker's folder; **0** cues are shared by two different speakers.
- **0** unknown speakers: every new line is spoken by a cast key the game already knows.
- Every new errand carries a spoken echo line in the brief (the v1.10 pattern), and every one resolves.

| arc | speakers used |
|---|---|
| Deep Time War (s82–s101) | CLAUDIA, DRIFTER, HESH, OBJECTOR, BROKER, ICEMONK, KEYMASTER, ZAYNAB, CHOIR, CRABMONK, POLICECMD, PROMPT, NIHILIST, VANCE, ABIDER, INES, HONORIA, ADA, GALILEO, LEIBNIZ, JAZARI, MARIEANNE, ABIGAIL, TAQI, ZHENG, LAMPLIGHT |
| The Late Part II (s102–s121) | JONATHAN, HESH, CHOIR, ABIDER, BROKER, GLUCK, POLICECMD, CLAUDIA, ICEMONK, LAMPLIGHT |

## 3. Defect — the 40 new leaves read as overheard dialogue, not as a leaf

`SIDE_ROWS_V115` builds each leaf as:

```
text: `${l2} ${l3} ${win} Filed in the Deeper Chronicle by ${by} …`
```

`l2`, `l3` and `win` are **two different characters' spoken lines**, so every leaf is a transcript.
s121 is the clearest failure:

> "One hundred and twenty-one errands, every lamp lit from Rhodes to the Hem. Time to head out and be
> late. **Safe travels beyond the Shell, Jonathan Evercookie.** THE BELATED is waiting right down that
> ramp. All 121 Chronicle errands complete. … Filed in the Deeper Chronicle by Jonathan Evercookie …"

The leaf is bylined **Jonathan**, and the second line addresses him by name. Measured across the 40
bodies (boilerplate stripped): **26/40 contain second-person address** and **13/40 name the byline in
the body itself**; all 40 are two-speaker transcripts. v1.10 leaves were authored prose with one voice,
e.g. s81: *"Walked down the ramp at Airlock 0.388 past a double row of ivory-and-burgundy
followers, waving one last time toward President Claudia and the Oort porch. Time to be late."*

Recommendation (owner's call, not landed): author one paragraph per leaf in the copyist's voice, as
v1.10 did. The dialogue lines already exist in `KEEP_TEXT`; the leaf should be the marginal note, not
the transcript. This is player-readable canon and the highest-value lore fix before ship.

## 4. Date and place canon

Spot-checked against the bible and the historical record:

| id | date | check |
|---|---|---|
| s82 Rhodes astrolabe | 88 BC | OK |
| s83 Pharos mirror | AD 50 | OK |
| s84 Roman Easter table | AD 525 | OK — Dionysius Exiguus |
| s85 Serapeum keys | AD 391 | OK — Serapeum destruction |
| s86 Kaifeng chain | AD 1092 | OK — Su Song's tower |
| s87 Baghdad lamps | AD 1258 | OK — House of Wisdom |
| s88 Diyarbakir cams | AD 1206 | OK — al-Jazari |
| s90 Samarkand meridian | AD 1449 | OK — Ulugh Beg |
| s91 Nanjing compass | AD 1433 | OK — last Zheng He voyage |
| s92 Bosphorus observation | AD 1577 | OK — Taqi al-Din observatory |
| s93 Dialogue plates | AD 1633 | OK — Galileo |
| s94 Hanover carry-bar | AD 1694 | OK — Leibniz's stepped drum |
| s96 Nottingham candle | AD 1812 | OK — matches s37 |
| **s97 London Note G** | **AD 1842** | **mismatch — `docs/STORY.md:96` says Ada Lovelace's 1843** |
| s98 Vienna basins | AD 1847 | OK — Semmelweis |
| s99 Geneva test rack | AD 1924 | OK — Phoebus cartel |
| s100 Loma rye-bag dispatch | AD 1949 | OK — pulse ships |
| s101 Ganymede waiver | AD 2019 | OK — Ganymede settled 1931 |
| s102–s121 | AD 2226 | OK — all twenty, one era |

s97 inherits its `when` from base Keeping **k8 "THE ENGINE AND THE NOTE", London, 1842**. The bible
dates Ada's objection to **1843** (the year the Notes were published). Either k8's date or the bible
line should move one year; this predates v1.15 but s97 repeats it in a title.

Two non-monotonic steps in the Deep Time War sequence, if strict chronology was intended: s87
(1258) → s88 (1206), and s90 (1449) → s91 (1433). Not contradictions; flagging for the owner.

## 5. World and faction continuity

- All twenty Late Part II errands sit at **AD 2226**, the Belated year the bible derives from the
  Wrong Clock (͵ΒΣΚϚ).
- Places are the established Belated lexicon: East Bazaar, Bazaar Hold, Core-Sol Dock/Vestry/Desk/
  Terrace, Oort Porch/Cellar, Hem Gate/Bay 9, LATE Grid, Stall 12, Crystal Cloister, Deep Oort,
  Galley 4, Dockside Wash, Relay 15, and the 0.388 ly Rim.
- Factions behave per `BELATED-FACTIONS-CANON.md`: Hesh tallies, the Choir hums, the Crab-Monks pack,
  the Abiders anticipate, Gluck demands punctuality, the Police Commander keeps calm, the Prompt
  borrows minutes, Sara is invoked as the shortener of margins, and the Unlit stay unsigned.
- s121's departure — "THE BELATED is waiting right down that ramp" at 0.388 ly — matches the bible's
  ending and the v1.10 s81 leaf. No contradiction.

## 6. Decency and franchise

`tools/audit.mjs`: AUDIT OK, **decency 0**, trademark sweep clean. The probe's independent sweep over
accents, story, both Keeping tables, extra cast and relics also returns **0** profanity/partisan hits
and **0** franchise hits.

## 7. Documentation gap

`docs/STORY.md` (214 lines) has no mention of "Deep Time War", "The Late Part II", the 40 new
errands, or 121 total. `live/src/borrowed.js` entry 37 documents the v1.15 borrowing, and
`swarm/reports/ASTRA-HARVEST-v115.md` documents the filter tabs, but the story bible — which must not
contradict THE BELATED — has not been extended. Worth a short section before the ship receipt calls
the docs canonical.

## Files

- `probe-v115.mjs` — the 44-check gate that measures everything in §1, §2, §6.
- `PATCH-v110-supplies.md` — the supply fix, now landed in `live/src/sim.js`; the probe proves all four work.
- `BELATED-FACTIONS-CANON.md` (staging4-freebuff-v110) — the faction map this QA reads against.
