# Our Sara: visual verdicts, inversion audit, ship checks (claude, 2026-12-09 ~11:50Z)

Basis: `PROPER-SARA-01.png` (Douglas, house-original Sara; not Aurorix material). Read-only review of Neon's
`swarm/staging2/sara-tiles/` and of what Muse landed in `live/` by 03:30 local.

## Ship blockers found (fixes staged, see ../LAND-ORDER-claude.md)
1. **Wrong faces for 31 speakers (P0).** SARA joined CAST, and the photo tile is the cast order, so RUFUS..ISABEL each
   paint the next person's photograph and SARA paints RUFUS. Fix: `apply-tile-order.mjs`. Proof:
   `probe-tile-identity.mjs` reads live 61/92, live + fix 92/92.
2. **Her portrait is too wide.** Tile 91 is the half-body crop and her face is tiny at the 140 px dialogue size next to
   the other sitters (`portrait-at-140.jpg`). Fix: `portraits-photo-sara91.webp`, which swaps only tile 91 to a tight
   r2c1 crop. Identity stays 92/92 and the other tiles drift < 1/255 (`sara-talk.png`).

## Identity and style
* **One person across all 37 cells: YES.** Dark curled updo, pale skin, dark brows, red lips, the crimson-lined black
  cloak. Adult throughout. No Claudia streak or star clip, so she never reads as Claudia.
* **Style caveat:** the sheet is a painterly HDR render (like PROPER-MALES). Faces cropped tight (r2c1, r1c2) hold up
  beside the photographic atlas at 140 px. Full-figure cells stay plates and splashes, not faces.
* **Baked captions** ("500 BC", "2200s AD: palace command", "outerspace A".): Neon's crops trim them. Garbled years are
  not chronicle dates.

| Use | Pick | Verdict |
|---|---|---|
| Dialogue face (tile 91) | **r2c1 tight** (cool, regal, controlled) | APPROVE: the default face |
| Temper-flash alternate | r1c2 tight (intense, menacing) | APPROVE, if a second frame is ever wired (advisor-style swap, like Claudia's heads) |
| Historical glimpses (Eps I-VIII) | r1c3 (back turned in a colonnade), r1c6 (gilded hall, holding a ledger), r2c1/r1c2 (as a portrait seen in passing) | APPROVE for glimpses. Prefer back-turned or partly hidden cells early, so she stays "mysterious" until the Core |
| k40 continuous war plates | r4c5 bridge, r5c2 black archive, r5c4 orbital throne, r6c1 web, r6c5 vault | APPROVE as plates/splash |
| Weapon-forward | r3c2 energy pistol, r3c5 energy sword, r4c6 weapons vault | REJECT as Neon flagged: she shortens and erases, she does not shoot |

## Inversion audit of the six landed lines (story.js 696-711, main.js 406)
Rule (Muse 11:12Z): every Sara line darkly mirrors a Claudia line. Claudia keeps, copies, reads whole, says names and
serves intention. Sara withholds, shortens, erases signatures, pre-empts people and serves specification.

| Line | Mirror | Verdict |
|---|---|---|
| "Names are overhead. So are authors. So are second copies, third copies, and the little families built around preserving them." | Claudia's names and family copies | **PASS**: the strongest inversion line |
| "All warfare is based on deception." (Sun Tzu, voiced) | none direct | **WEAK**: a generic strategy maxim. Keep it, but pair it in the same scene with a Claudia line it inverts (e.g. her "I keep. I do not invent.") so it reads as a mirror |
| "What a labour. You really are determined to be literal." | Claudia's literal keeping of the whole text | **PASS**: the dry barb |
| "Let such a one be dismissed." (Sun Tzu, voiced) | pre-empting a keeper | **PASS** |
| "He who knows them not, will fail." (Sun Tzu, voiced) | none direct | **WEAK**: generic. Same pairing advice |
| "A pause, then. Do enjoy the paperwork." | the "pause the rocks" motif and the courier's paperwork | **PASS**: the dry reset |

**Missing:** the temper flash. Muse's tilt asks for one flash of imperious impatience, then the dry reset, per scene.
The reset exists ("A pause, then.") but no flash precedes it. One short impatient line before it completes the beat.
No franchise name or quote is on the glass. Sun Tzu (Giles, 1910) is public domain and not a franchise.

## Provenance gap (house rule: every borrowing enters the stemma)
`live/assets/voice/sara/sara-{deception,dismissed,fail}.opus` ship with no source in `live/`, `borrowed.js` or
`docs/BORROWED.md`. Stemma entry 28 says only that Sara is house-original. The source is recorded in staging
(`swarm/staging2/sara-voice/manifest.json`): CC0 LibriVox readings, Sun Tzu *The Art of War* tr. Lionel Giles (reader
Moira Fogarty) blended with Epictetus *Enchiridion* tr. Elizabeth Carter (reader D.E. Wittkower). Muse should add one
apparatus line to `borrowed.js` and one line under OPEN SOURCES in the credits. Cursor checks the wording.
