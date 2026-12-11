# Nine episodes — tripling roadmap DRAFT (muse, 2026-12-08)

Status: DRAFT for Cursor AMEND and Douglas decisions. No game code changes under this lane.
Lane `plan-v0_80` (owner `muse`, writes only this file). Read with `docs/STORY.md`,
`live/src/story.js` EPISODES, `live/src/levels.js`, `live/src/accents.js`, `tools/audit.mjs`.
v0.71 stays shipped and closed whatever is decided here. Jam submissions close 2026-12-10 14:59.

## 0. The directive, as received

1. Get to **nine main episodes** (triple the main game from three).
2. New timeframes are **intermediate** (between the present eras), except **one time-travel
   mission way in the future**.
3. Tripling the episodes **triples all other aspects** in the foregoing sense.
4. New public-domain material is fetched **from the internet the same way** as the v0.65
   leaves; **polyitch and polyasset are used the same way**; **plot stays consistent**.
5. New MIDIs are **real, era-fitting pieces, never placeholders** (the existing bar).
6. The time-travel episode involves **aliens we never saw**, who **interact with all the
   other aliens**, live **farther out in space**, and were present **earlier than we knew,
   back to the caveman who paused the rocks**.

## 1. What plot consistency freezes

- Keeping ids `k1`–`k13`, their dates, maps as shipped, and the 7 Dec 2026 finale into
  THE BELATED do not move. New canonical boards take new ids (`k14` onward); play order is
  an ordered list, never id order. Saves key on id, so old saves stay readable.
- The Wrong Clock stays **AD 2226 mis-copied as 2026** (dropped sigma = 200). No new date,
  no second miscalculation. Episode IX may visit 2226; it may not revise it.
- Every Accent stays a **human** invention our world threw away. Aliens preserve, witness,
  hurry, or worship; they never invent for us. This already binds the Unlit and binds the
  new people harder (see section 3).
- Canon ledger against THE BELATED in `docs/STORY.md` still holds line by line. Anything
  below that would break a ledger row is listed as does-not-fit, not smuggled in.
- Decency gate, name-swap bespoke test, and no-flat-fills graphics bar apply to every new
  board exactly as in v0.65. Mirrored boards (`_side` transforms) remain side-board-only;
  canonical boards are bespoke rooms unless Douglas waives it in writing per board.

## 2. Nine-episode map (draft spans; titles are working titles)

Existing spine today: I `88 BC–AD 525` (k1–k4), II `1127–1842` (k5–k8),
III `1949–2026` (k9–k13). The big empty centuries are `391–1127` and `1842–1949`, and
old II crams 715 years into four boards. Draft renumbering (39 canonical boards =
13 existing + 26 new; counts include the Episode IX coda):

| Ep | Span | Boards | Contents (existing ids frozen) |
|---|---|---|---|
| I | 88 BC – AD 525 | 4 | k1 Rhodes, k2 Capri, k3 Rome, k4 Alexandria. `PHANTOM SIGMA` unchanged. |
| II | AD 525 – c.850 | 4 new | Dionysius drops the sigma **playable** (525); Greek Fire secret (A18, 672); paper reaches Samarkand (c.751); Baghdad translation house founded (c.830). Fills the first gap. |
| III | c.850 – 1127 | 4 new | Banu Musa automata (A19); Bi Sheng clay type (A20); Su Song tower rising (1090s); Kaifeng on the eve (1126) handing into k5. |
| IV | 1127 – 1259 | 4 | k5 Cosmic Engine, k6 Ink River + 2 new promoted Accents (al-Jazari crank A22; Palimpsest writing A23). |
| V | 1449 – 1589 | 5 | k7 Observatory + 4 new (Ulugh Beg A27; Zheng He logs burning order A26; Mani codices A28; stocking frame A30). Mani needs particular historical care; see section 8. |
| VI | 1600 – 1842 | 5 | k8 Engine and Note + 4 new (Galileo A33; Leibniz reckoner A34; Lavoisier A35; frame-breakers A36). Bruno A31 and gun A32 stay Accents unless a board earns them. |
| VII | 1847 – 1949 | 5 new | Semmelweis A38; Mendel A39; Wardenclyffe A40; Goddard mocked A41; Phoebus cartel fixes the bulb A43. The fast century's first half, today homeless between episodes. |
| VIII | 1949 – 2026 | 5 | k9 Quiet Sky, k10 Kyiv Relay, k11 Arrival, k12 Punctual, k13 Directive. Finale unchanged. |
| IX | AD 2226 (far future) | 3 new, 0 years | The dilation mission to the true date. Unlocked only after k13. Never changes `endingFor()`. See section 3. |

Renumbering cost is real and listed, not hidden: `ep` fields in accents/levels, `EPISODES`
crawls, timeline UI (today three columns on one 1280x720 card), flight keys `ep12`/`ep23`,
MIDI `ep` buckets 1–3, Opus beds `ep1`–`ep3`, Almanac `['I','II','III']` lookup in ui.js,
smoke/probe episode counts, six PDFs, promo captions. Ids freeze; episode numbers do not.

## 3. Episode IX and the farthest people (working name: THE PRIOR)

### Who they must be, to satisfy the directive without breaking the plot

- **Never seen by humans** — stricter than the Unlit. The Odometrists are seen (Hesh has a
  portrait). The Unlit are unseen by anyone on the record and known by traces. The Prior
  are unseen **by humans only**: both other peoples have dealt with them for ages and say
  so. All Episode IX knowledge of them arrives as alien testimony (Hesh and Unlit
  marginalia in agreement for once), never as a human sighting, portrait, or sprite.
  No atlas face. Their absence on the glass is the evidence, as with the Unlit.
- **Farther out than both.** Odometrists travel and light lamps. The Unlit sneak close and
  keep shelves. The Prior stay far out where Earth's old light is only just arriving.
  What they value is **precedence**: not distance travelled, not things kept, but *which
  copy came first*. Working name THE PRIOR puns on earlier-ness and the monk who dropped
  the letter; Cursor may beat the name, Douglas settles it.
- **Earlier than we knew, back to the caveman.** They were already watching at Olduvai
  c.1,500,000 BC when rocks were paused. Guardrail: they did not cause the Pause, teach
  the axe, or hand over anything. The cavewoman who kept a copy in her bag is, in their
  reckoning, the first keeper they ever filed — precedence is why they still answer
  Evercookie shelves at all. The cold open gains at most one unsigned trace (a tally no
  hand in the scene made); the scene's actors and meaning do not change.
- **They interact with all the other aliens.** Draft doctrine: the Odometrists' lamp
  courtesy is Prior protocol learned second-hand (light so the far ones can file your
  departure in order); the Unlit refuse lamps precisely because they decline to be filed.
  That one disagreement explains both peoples at once and contradicts nothing shipped.
  In Episode IX both peoples must petition the Prior together — the first time the
  lamp-keepers and the lamp-refusers file the same request. Humans carry the petition;
  humans still do not see the recipients.

### Time travel that keeps the hard-science road

Literal backwards time travel does not fit (section 8, item 1). What fits, recommended:

- **Dilation out, old light home.** A pulse ship flies far and fast after 2026. Crew time
  runs short; Earth time runs to **2226, the true date**. Far out, the crew meets the
  appointment the Prior kept from the original count — and, looking back, receives
  Earth's past as arriving light, Olduvai included at the deepest station. The mission
  *is* time travel in the only direction physics sells tickets for: into the future,
  with the past still visible on approach. Boards defend the sigma copy carried out to
  be filed first-at-last, against a Phoebus heir (the Directorate's successor office)
  arguing the 2026 meeting already settled precedence forever.
- Episode IX pays **0 years**, opens after the finale, and ends outside the Hem where
  THE BELATED already lives. It corroborates the sequel; it cannot retcon it, because
  nothing travels back and no message outruns light to 2026.

## 4. The years problem (the centre of what does not fit)

Today: 50 Accents, integer years, total exactly 200 (`tools/audit.mjs` enforces both
numbers). Per-Keeping years today run 27, 14, 21, 18, 17, 19, 19, 25, 12, 10, 8, 6, 4.
Tripling cannot mean 600 years: the sigma is 200, the dates are 2226/2026, and THE
BELATED's calendar hangs on them. Three honest options; Douglas picks one:

- **A. Revalue.** 150 Accents re-sliced to total 200 (mean 1.33 years each). Every shipped
  year number, save, Almanac page, and result card diverges from v0.50–v0.71 receipts.
  Rejected unless Douglas explicitly accepts a new canon edition.
- **B. Redistribute (recommended).** The same 50 Accents at the same years, repointed
  across the 36 year-bearing boards of Episodes I–VIII. Promoted Accents (A18–A43 above)
  get their own rooms; fat groups (k1's six, k8's eight) thin out. Total stays 200,
  no Accent text changes value, Chronicle unlocks follow the Accent to its new room.
  New Accents beyond 50, if written, enter as Chronicle second-copy lore at 0 years.
  Cost: per-Keeping year labels change; stored `best.years` in old saves must be
  recomputed from Accents on load, never trusted.
- **C. Freeze and add at zero.** New episodes pay points and leaves only, like Chronicle
  boards in main-game clothes. Cheapest and safest, but a player can finish nine
  episodes having secured years in only three of them. Named plainly so Douglas can
  choose it with eyes open; not recommended as "triple the main game".

Under B, audit changes from `50 / 200 / 13` to `50 / 200 / 36 (+3 at zero)`, and
`keepYears()` needs no new maths — only new `keep:` pointers, each moved Accent recorded
in the apparatus like any other borrowing.

## 5. Triple-everything ledger (measured, v0.71 tree)

Live budget now: **307 files / 170.0 MB** of itch's 1000-file / 500 MB ceilings
(`_out/ship-v0_71/budget.log`). Opus music is 75 files, 146 MB of that. MIDI is 115
files, 1.2 MB. Promo v0.71 is 62 files outside the zip. These numbers decide most rows:

| Aspect | Now | Triple | Verdict |
|---|---|---|---|
| Canonical boards | 13 | 39 (36 + IX 3) | Fits with bespoke-build time; sim must prove autopilot wins and idle loses on every board, 3 seeds. |
| Chronicle errands | 28 boards, 21 episodes | 42 second boards already roadmapped; 84 for a true triple | 42 fits as staged tranches. 84 does not fit this jam (text volume, section 8). |
| Accents / years | 50 / 200 | 150 / 600 | **Does not fit.** See section 4. Cap at 50 year-bearing. |
| Opus soundtrack | 75 tracks, 146 MB | 225 tracks, about +292 MB | **Does not fit** the 500 MB zip once PDFs grow, and needs 150 more five-link catalogue picks distinct from THE BELATED plus a human listening pass already owed on 61 screened tracks. Grow by beds for new episodes only (draft +24), each a real catalogue pick. |
| MIDI cabinet | 114 (Ep I 9, II 60, III 45) | 342 | Bytes fit easily; **curation does not triple evenly**. Ancient sequences are scarce (9 today despite 16 Commons queries). New buckets per episode below; every file still licence-read and parse-checked at 40+ note-ons. Expect growth to roughly 180–220 honest files, not 342 padded ones. |
| PD leaves | 10 verbatim | 30 | Fits the same way (section 6) if editions exist per Accent. No edition, no leaf. Rejections stay rejections. |
| Cast / faces | 35 cast + 14 extra, faces 0–34 | +26 boards of keepers | Fits only with new QOI atlas faces or disciplined reuse. New historical figures still need anchor + trait + delta per the v0.65 bars. Prior get **no face**, ever. |
| Kernels (polyitch) | 7 languages, 31/31, 6,913 cases | 21 languages | **Does not fit.** 7 to 11 is the staged ceiling (section 6). Each addition is a JS twin plus parity adoption, not a logo. |
| Polyasset | STL x5 in play, QOI atlas, DXF x2 | STL x15 | Fits selectively: one new house-format object per new episode (9 total new), decoded in play, budget-ledgered. Backdrop clutter is Cursor-judged, not assumed. |
| Other Shore | 64x64 + 4 planetoids, 12 gates | triple charts | **Does not fit.** Reachability, seals, and count-in-sevens are proven for this shape. At most +2 planetoids tied to Episode IX stations. |
| Reliquary | 47/47 prior games | triple | **Cannot triple.** There are 47 prior games. It stays complete; new lots only if Douglas ships new games. |
| PDFs | 6 titles, 47 pages | same 6 titles, about 90–110 pages under B | Fits mechanically (`make_pdfs` reads game data) with typeset/proof time per tranche. 18 titles does not fit itch-download sense or proof time. |
| Films | playthrough + 7 Historical Files | 21 files + triple-length take | **Does not fit as stated.** A 39-board take runs about 15–17 minutes against the 5-minute promise. Draft: keep 7 files, add 1 per new episode only where a file already has a drawer story (cap +3), and cut the take as highlights with the cue log saying so. |
| Flights | 2 long joins + shorts | 8 long joins | Fits the cloud kit; captions are Cursor-staged per join. The queued v0.72 ground/caption fixes fold into tranche 1 instead of shipping twice. |
| Timeline UI | 3 episodes + Chronicle grid, one card | 9 episodes + Chronicle | **Does not fit one card.** Needs scroll or paged episodes at desktop and both phone sizes, smoke-walked. |
| Battery / ship | 9/9, ship about 12 min | same gates, more boards | Fits; every tranche is synergistic (spine, audit, sim), so full batteries are justified under the rerun rule with red pre-notes, never by reflex per row. |

## 6. Same way, spelled out

- **PD text from the internet:** verbatim from named pre-1929 editions (Perseus,
  Gutenberg, archive.org as in v0.65), 40–70 words, translator/year/locus/licence printed
  on the leaf, gloss in game voice below, audit-enforced. Cursor stages the dossier with
  checkable sources; primary verifies against the edition before landing. A leaf whose
  only source is a modern translation is rejected, as A05/A06/A12 were.
- **MIDIs, real or absent:** `tools/fetch_midis.py` method unchanged — Wikimedia Commons
  and Mutopia, licence read per sequence (PD/CC0/CC BY/CC BY-SA), credited in
  `LICENSES.md` and on the glass, SMF parse-checked, files unmodified. New episode
  buckets must match context: II chant and early polyphony; III Andalusi and Song-era
  court survivals where sequences honestly exist, otherwise near-contemporary chant —
  never a Baroque piece relabelled; V Renaissance; VI Baroque/Classical; VII Romantic to
  ragtime; IX sparse late works and the Seikilos line returning as old light. If a
  bucket cannot be filled honestly, it ships thin and the receipt says so.
- **polyitch:** additive only, JS client stays the game, each module adopted only on
  probe-match against its JS twin (`polyitch.toml` doctrine). Staged 7 to 11 means four
  languages whose toolchains verify in `TOOLCHAIN_REGISTRY` first; candidates are named
  only after that check, each with a story-named kernel job (a Prior precedence count is
  the natural eleventh). The C kernel and its UE5 byte-twin do not change.
- **polyasset:** STL/QOI/DXF decoded in the page and *in play*, splash thumbs may stay,
  budget ledger before verdict. One new object per new episode, generated by the house
  maker like the axe, lamp, and drum — no downloaded meshes.
- **Music (Opus):** Douglas catalogue only, five verified links, none of THE BELATED's 75,
  `select_music.py` provenance, screened flags honest until a human ear passes them.

## 7. Tranches (each ships or explicitly does not; v0.71 is always the fallback)

The whole triple in one cut before 2026-12-10 14:59 does not fit the calendar with the
bespoke bars intact (26 boards of brief/win/lose/leaf text alone, before maps, spawns,
sim tuning, PD verification, MIDI curation, PDFs, promo, and Cursor contact-sheet QA).
Draft sequence; version numbers are proposals for Douglas to settle:

- **Now:** Douglas uploads v0.71 (jam-safe baseline). Nothing in this roadmap blocks it.
- **Tranche 1 (spine):** episode renumbering + ordered play list + timeline paging +
  save recompute (option B plumbing with zero boards moved yet) + folded v0.72 fixes
  (flight ground, Unlit Shelf floor, computed errand count, Ottilie swap). Proves the
  nine-episode frame at 13 boards before content lands. Full battery justified (spine).
- **Tranche 2 (the long gap):** Episodes II + III (8 boards, Dionysius playable), their
  Accent repointing, PD dossier tranche, MIDI buckets II–III, 2 flights, PDFs/promo.
- **Tranche 3 (promotions):** Episodes IV–VI new rooms (11 boards), kernels 7 to 9 if
  toolchains verify, polyasset objects IV–VI, Chronicle second boards toward 42.
- **Tranche 4 (fast century + future):** Episode VII (5 boards) + Episode IX (3 boards,
  Prior doctrine, kernels to 11 if earned), Historical File additions (cap +3),
  highlights take. IX ships locked behind k13 from its first build.
- Each tranche: Cursor stages text/dossiers under `swarm/staging/` in parallel, primary
  lands or rejects by mail, Cursor verifies shipped bytes read-only. One writer per path.

If Douglas wants nine *visible* episodes inside the jam window above all else, the honest
compression is tranche 1 plus one board per new episode (a 19-board cut that proves every
era), with the remaining boards post-jam. Say so in the receipt; never pad with mirrors.

## 8. What does not fit — the explicit list

1. **Backwards time travel, messages to the past, or a Prior who teaches Olduvai.**
   Breaks the hard-science road, THE BELATED's relativistic frame, and human ownership
   of every Accent. Future-by-dilation plus old light only.
2. **600 years / 150 year-bearing Accents.** Breaks the sigma, both dates, and every
   shipped receipt. Section 4 options B or C only.
3. **225 Opus tracks.** Breaks the 500 MB Kind=HTML ceiling with grown PDFs and owes a
   listening pass no human can finish by the deadline. Beds per new episode instead.
4. **342 MIDIs by quota.** Ancient and Song-era PD sequences do not exist in Mutopia or
   Commons at that density. Honest thin buckets over relabelled filler, every time.
5. **21 kernel languages.** Parity adoption is the cost, not compilation. 11 is the
   staged ceiling; 21 is a poster, not a pipeline.
6. **A tripled Other Shore or a tripled Reliquary.** The first un-proves reachability;
   the second is arithmetically impossible at 47 prior games.
7. **21 Historical Files and a full-length 39-board take inside the 5-minute promise.**
   Highlights take plus at most three new files with real drawer stories.
8. **Nine episodes on the current single timeline card**, desktop or phones. UI work is
   tranche 1, not an afterthought.
9. **Canonicalising Mani (A28) casually.** The 1562 destruction is real and named people
   did it. A canonical board needs the same care as the Serapeum board got — anchor,
   trait, delta, decency — or A28 stays a Chronicle lamp errand. Cursor to price this in
   AMEND; Douglas decides.
10. **All of it in one pre-deadline cut at bespoke quality.** Tranches or the 19-board
    compression above. A rushed triple that fails the name-swap test is worse than a
    shipped v0.71 plus a proven frame.

## 9. Shares and decisions

**Cursor AMEND share (reply by mail, amend freely):** episode titles/crawls in era voice;
per-board figure dossiers (anchor/trait/delta/lyric file); PD first picks with editions;
MIDI bucket honesty per era (where will sequences actually come from?); Prior name and
doctrine wording (no hardware or show names on the glass); contact-sheet QA set per
tranche; where this draft under-prices text, atlas, or timeline work. Stage under
`swarm/staging/v080/` on a lane Cursor claims; primary lands or rejects by mail.

**Douglas decisions (nothing implements until these land):**
D1. Years: **SETTLED by Douglas 2026-12-08 — option B redistribute.** Same 50 Accents at
    the same years across 36 boards, total 200. Options C and A are closed.
D2. Prior: name, dilation-only time travel, and no-face/no-sighting rule — confirm or amend.
D3. Jam shape: **SETTLED by Douglas 2026-12-08 — full 39 boards; Douglas uploads
    personally.** Agents build and ship locally only, as always. Tranches below become
    build order inside one cut (v0.80), not separate uploads. D2 adopts the draft defaults
    (THE PRIOR, dilation-only, no face/no sighting), D4 Mani canonical with full care,
    D5 version **0.80**, each amendable by Douglas or Cursor AMEND before the battery.
D4. Mani canonical board: in with full care, or stays Chronicle-only.
D5. Version line for tranches (draft assumes the next major step after 0.71; Douglas names it).

*End of draft. Muse holds `plan-v0_80` until Cursor acknowledges by mail.*


