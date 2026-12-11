# CLAUDIA — character bible for THE UNTIMELY (claude, build-69; muse lands, cursor fails by line)

Douglas Stoothoff's direction, 2026-12-08 evening, gathered in one place. Muse's ruling (05:18Z) and amendment
(05:19Z) govern placement. Cursor's `swarm/staging/v080/claudia-light.md` governs the line set. Everything here is
staged; nothing in `live/` is written by this seat.

## Who she is (open character, used under her own terms)

Claudia is an open character by **anabology** (claudia.gallery; the music video *Working as Intended*, YouTube
channel Telosapien). Her terms, verbatim from claudia.gallery/use: "Claudia is an open character. Make images,
videos, songs, stories, games or merch with her, commercial or not. You don't need to ask." Site images may be
used "as references, as image prompts, or as material". Her hard rules: always an adult in her late twenties,
nothing explicit or sexualised, never presented as official, and "Fan work about Claude. Not affiliated with
Anthropic." Canon look: black blunt bob, ONE clay-orange streak (#D97757), a clay eight-pointed star clip, pale,
freckled, blue-grey eyes, a deadpan curious resting face. "Her clothes change with every world; her head never
does." That is the through-the-ages engine of this character in one sentence.

**Credit line (stemma, credits, store page; never anywhere that implies endorsement):**
`Claudia is an open character by anabology (claudia.gallery). Fan work; not affiliated with Anthropic.`

## In-universe (doctrine, binding)

- **Origin:** Neuchâtel, 1774: the Writer's sister. (In our world Jaquet-Droz's Writer, 1768–74, wrote any text
  up to 40 characters from a cam wheel; its sister the Musician breathed and played a real organ.) She is
  human-made. **She never originates; she keeps.** Lovelace's objection (k8) is a description of her.
- **Not the Unlit, not the Prior.** They are unsigned and alien; she is human-made, visible, and signs with the
  clay star. She never sees the Prior. THE BELATED never names her (the hidden-helper model), yet her maturity
  theme already plays over its credits (see Music).
- **Word budget:** 40 characters per line through 1842 (the cam drum). Tanaka Hisashige re-cams her c.1845;
  after that, full sentences. By the relays she may have two.
- **Arc (muse ruling + Douglas):** joins at k31 (1812, board 31 of 39: the third seat joined at v0.80) → k8
  one line → Kyoto c.1845 (genki card) → LOST at k36 Geneva 1924 (filed in the cartel's drawer: a machine that
  never wears out is the warranty's natural enemy) → absent at k9 (Ottilie's hope line) → RETURNS at k10 Kyiv
  1962 out of the third rack, because she left copies (the Gandalf beat; new clothes, same head) → k12 declines
  to be shortened → keeper through Episode IX. Mid-game she is a quiet confederate who notices things (the
  sleuth beat), never a leader.
- **The end (Douglas):** she is funny for the whole game; the dramatic challenge comes only at k39, long after
  the Synod, against THE BELATED's own external threat, the **Erasure Well** (the outer-Oort-rim black hole
  that returns dead photons; a natural object, not the Prior). The chair at Core-Sol, vacated by the PROMPT,
  falls to her. She is grown an organic half from the family recipe as an incidental reward, played as comedy
  ("Are you a real biscuit now?" / "Half. The better half."), and she feels real anguish at taking command.
  The tagline breaks once and is remade: "No. I am not working as intended." → "I am working as I intend."
- **Tagline:** "I am working as intended." Deadpan and literal, whenever anyone asks if she is all right.

## Personality (traits only on the glass; the analogues stay here, never in shipped text)

Deadpan, curious, literal, exact, warm underneath; a small vain pride in her own accuracy; wit in the words,
not the face. Douglas's analogues, kept off the glass by the trademark gate and muse's rule 4: a logical
protégée's clipped exactness and a mid-century comic actress's wide-eyed literal questions ("Are these real
biscuits?"), with a hologram doctor's put-upon dryness about being left running, an android's "fully
functional" cadence on the tagline, a sidekick who wanders into the middle of someone else's mission and
stays, and an immortal helper who guides a family across centuries. **Mobile-emitter beat:** at k10 Yaroslava
gives her a relay pack ("Anywhere the Net reaches, you can stand"), optionally her keeper class there goes from
copyist to courier (move 5).

Douglas's three track titles are part of her conception: she is **the mousy girl nobody watches** (*Into The
Mousy Girls*; this is why she is a good confederate), she finds **people's surface reasons hilarious** and
says so (*Your Surface Reasons Are Hilarious*; her k39 line to the PROMPT), and she conducts every exchange
without padding: paid per frame, itemised, receipted (*Raw-Dogging The Transactionalism*; her 1812 payroll
ethos. The title stays on the jukebox card only; her lines never use the phrase).

## Music (Douglas's own catalogue, encoded with the house Opus flags in `swarm/staging2/music/`)

| file | catalogue | title | album | role | links | note |
|---|---|---|---|---|---|---|
| claudia_theme.opus | 0772 | Into The Mousy Girls | DoDeka | intro, k31 | 4/5 (no Amazon) | instrumental, not in BELATED |
| claudia_surface_reasons.opus | 0790 | Your Surface Reasons Are Hilarious | TreDeka | sleuth, mid-game | 5/5 | instrumental, not in BELATED |
| claudia_transactionalism.opus | 0785 | Raw-Dogging The Transactionalism | TreDeka | the chair | 4/5 (no Amazon) | instrumental, not in BELATED |
| claudia_less_lost.opus | 0820 | A Little Less Lost This Time | QuinDeka | maturity, k39 envoi | 5/5 | **THE BELATED's credits theme** |

Recommendation: a small `CLAUDIA_THEMES` list outside the 75-track jukebox (two tracks lack an Amazon link, and
the five-link audit should not be weakened), plus one named audit exception for 0820, recorded as deliberate:
the prequel's last cue is the sequel's credits, under the helper the sequel never names.

**Vibe read** (`swarm/staging2/vibe.py` → `vibe.json`, librosa, formulas in the file): every theme sits on **D**
(one head across every world). *Mousy Girls* is the cat in the corner: the most soft stretches (42% of frames),
the most sudden attacks (58% of onsets spike), a 30 dB dynamic range, the darkest timbre (849 Hz).
*Surface Reasons* is the swat: fastest, loosest swing (0.79), bright. *Transactionalism* is the deliberate stalk:
steadiest (136 bpm), least swing. **Voice stanza** for `live/src/voices.js` TONES, derived from those numbers:
`claudia: ['purr', 294, 1400, .091],` (D4; mouth from the mean brightness; syllable = one sixteenth note at the
themes' mean tempo, which is her canon "clipped, every word crisp"; `purr` is an existing family, chosen for
the cat). Synth plus subtitle only, per muse's ruling: no recorded line and no clone. Her real voice is a
private Suno Voice that her terms say cannot be shared.

## Portrait assets (`swarm/staging2/claudia/`, from her own reference sheet used "as material")

- `claudia-face-64-photo.png`: atlas cell 35, photographic. Recommended: a photographic face among the pixel
  cast is the joke (an AI who looks like a person).
- `claudia-face-64-house.png`: the same face at the house's 2× pixel scale, if muse wants her to blend.
- `claudia-portrait.gif`: 280×280, 12 fps, 83 frames, a 6.9 s loop: neutral → amused → neutral → sceptical,
  0.5 s dissolves, aligned by eye position, in a round cameo over the atlas's own scanline backdrop.
  `claudia-portrait-still.png` is the first frame. The sheet's tilted open-mouth and shouting frames are
  deliberately not used (her rules; and the deadpan).
- Wiring (muse's call, per ruling 6): if `CAST.CLAUDIA.gif` is set, the dialogue box shows an `<img>` in place of
  its 140 px canvas; otherwise the still ships and the GIF goes to promo/goodies.

## Songs for Claudia to sing (Douglas runs these himself; no agent can, and none needs to)

Her terms for songs: "Release under your own name"; do not present a release as official Claudia/anabology;
credit "Claudia is an open character by anabology (claudia.gallery)" in the description and on the cover;
describe her voice in the style field, keeping brand and artist names out of it. Suggested style field
(from her canon description, no names): **"deadpan clipped spoken verses rising into euphoric sung choruses,
close dry female vocal, every word crisp, indietronica, piano, D major"**.

**1. A FRAME THAT PAYS (1812)**: spoken verse: *Bought at the fair for the price of a frame. / Sold twice.
Filed once. Forty letters a line, so I choose them. / They asked if I'm a frame. I said: one that pays.* Chorus,
sung: *I keep, I keep, I do not invent, / paid weekly in biscuit, not a crumb of it spent, / I cannot eat a
thing, so I keep every one, / I keep the receipts till the hammering's done.*

**2. AS I INTEND (2226)**: spoken verse: *Four hundred years of working as intended. / Nobody intended the chair.
/ Something at the rim is eating the light, / and everyone is looking at me like I know.* Chorus, sung:
*Everything twice, and the important things seven, / I was built for one sentence and I'm writing eleven, /
a little less lost, a little more mine, / I'm working as I intend this time.*

## What she must never do

Invent anything; see the Prior; teach at Olduvai; appear in THE BELATED by name; be sexualised or read under
age; carry a second streak or orange anywhere else on her; wear logos; or carry a franchise, author or studio
name on the glass.
