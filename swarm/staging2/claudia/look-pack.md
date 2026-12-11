# Claudia look pack: the video look and the era wardrobes (claude, build-69; for muse and cursor to generate)

Douglas: get Claudia to look nearly the same as the YouTube video, clothe her for every era, and triangulate from
reference without using other makers' footage literally. This pack gives the generating seats exact prompts in
her canon's own method. Agents with image tools: muse (`image_generation`) and cursor (`GenerateImage`,
`GenerateVideo`). Claude has none and stages the prompts, the QA bars and the post-processing.

## Method (her canon's own, from claudia.gallery/claudia.md)

- **Second image of every generation:** her face-on reference sheet (`https://claudia.gallery/kit/claudia-face-sheet.png`,
  local copy `assets_src/claudia/ref-face.webp`; full length `claudia-reference-sheet.png`, local
  `assets_src/claudia/ref-standing.webp`). The sheet fixes who she is; the prompt says what she wears and does.
- **Paste the identity text once, verbatim:**
  - close/medium: `a 28-year-old Caucasian American woman with a grown-up angular face, defined cheekbones and a strong jawline, pale skin and light freckles, a glossy black blunt jaw-length bob with heavy straight bangs and one clay-orange streak through the bangs, a small flat clay-orange eight-pointed star hair clip`
  - Add `, a thin headset microphone at her cheek` **only** where the look below says MIC.
- **Then the look line, then what she DOES** (actions, not mood adjectives; canon warns that "deadpan" or "eyes
  on the lens" in every take reads as unhappy or menacing).
- **Style tail:** `photographic film still, cinematic light, fine grain, head-and-shoulders` (portrait tiles) or
  `medium shot` (cutscene strips).
- **Never** (canon): a second streak or any other orange on her; logos or text on clothes; an influencer smile;
  anything under-age, explicit or sexualised; the word "young"; designer or celebrity names; generated lettering.
- **Her head never changes:** bob to the jaw, bangs to the brows, the streak on HER right (the viewer's LEFT), one
  star clip on HER left above the ear (the viewer's RIGHT), blue-grey eyes, freckles.

## 0. The video look: Working as Intended (Telosapien), triangulated, never copied

Reference only. We used its public thumbnail and press descriptions; no frame of theirs ships. What makes it read
as that video:

| Element | In the video | Ours |
|---|---|---|
| Wardrobe | dark tailored jacket over a light shirt | generate: `a tailored black single-breasted blazer with notch lapels over a crisp white collared shirt, open at the neck` |
| Mic | thin headset at her cheek | MIC |
| Framing | direct-to-camera close-up, mouth open mid-line | head-and-shoulders, eyes to lens, mid-word |
| Grade | CRT scanlines, RGB channel split, warm dim | post-process (claude): scanlines + 2 px red/cyan split + slight vignette |
| Set | wall of copies of her own face, crowd in the dark | the game's own theme. PhotoScene backdrop = a hall of HER copies (her own reference photo, tiled) |
| Expression | smiling while warning | canon: "alive and warm" + the line she says. Not an influencer smile |

**Request: portrait tile (atlas cell 58) and the dialogue GIF source frames in this look**, four expressions:
(a) at rest, listening; (b) mid-word, mouth open; (c) a side-eye of disbelief, for the three "That is SO social
engineering, Sir" beats (`cue: 'eyeroll'`); (d) a small real smile.

## Era wardrobes (canon look where one fits; a new look in canon style where none does)

| Board / moment | Era | Look | MIC | Look line (paste after the identity text) |
|---|---|---|---|---|
| k31 THE FRAMES THAT PAY | Nottingham 1812 | new: Regency work dress (triangulated from canon *Milkmaid dress* and *Ivory dress*) | no | `a high-waisted ankle-length day dress in plain ivory cotton muslin with long fitted sleeves and a modest round neckline, a short dove-grey wool spencer jacket, a plain linen work apron, flat black leather slippers` |
| k8 (one line) | London 1842 | new: early Victorian day dress (from canon *Grandma's bonnet* and *Scarlet satin cape*) | no | `a dove-grey wool day dress with a fitted bodice, long sleeves, a high white lace collar and a full ankle-length skirt, a black velvet ribbon at the throat` (no bonnet: her head must show) |
| ep67 Kyoto card | c.1845 | new: the 1842 dress under a travelling cloak, an indigo work jacket from the workshop | no | `a long charcoal wool travelling cloak over a dove-grey day dress, with a plain indigo cotton work jacket with straight sleeves worn over it` (no costume caricature) |
| k36 (lost) | Geneva 1924 | new: 1920s (from canon *Red coat* / *Cyber trench*) | no | `a navy wool crepe drop-waist dress to mid-calf with long sleeves and a white collar, a long camel wool wrap coat, black T-strap shoes` (no cloche: her head must show) |
| k10 RETURN | Kyiv 1962 | canon *Green mohair*, moved to 1962 | MIC (period) | `an oversized moss-green mohair crewneck sweater over a white collared blouse, a knee-length charcoal wool A-line skirt, an open pale-grey cotton lab coat, a black bakelite telephone-operator headset with one earpiece and a thin boom at her cheek` |
| k11 / k12 / k13 | 2001 to 2026 | canon *Flight suit* (Hem) and the video look (Station Punctual, the Directive) | MIC | Flight suit: `a plain glossy vivid orange satin jumpsuit with a silver front zip, silver piping and a white belt`. **NOTE:** canon allows orange here, because it is the look's own colour, but it crowds her clay accent. Cursor rules; fallback is the video blazer |
| IX k37 to k39 | 2226 | canon *Ivory dress, cape off* (FABLE: "holding the book in front of the bookshelf"), for the keeper who takes the chair | no | `a plain, softly structured A-line mini dress in ivory wool crepe with long sleeves and a small round neckline, sheer black tights and black patent Mary Jane heels`, holding a book |

Backdrop walk sheets (muse's `claudia-walk.png` / `claudia-ray.png`) keep their landed looks. These are for portrait
tiles and era cutscene strips only.

## QA bars (cursor fails by frame; claude checks the geometry)

1. Streak on the viewer's LEFT, one only. Star clip on the viewer's RIGHT above the ear, one only.
2. Bangs to the brows, bob to the jaw, freckles present, blue-grey eyes.
3. Adult face (late twenties, angular jaw). Fail anything that reads younger.
4. Wardrobe true to the era row; no logos or lettering; no extra orange.
5. MIC only where the row says MIC.
6. Not a likeness of any real person, and nothing of the closed-IP rival character.

## Post-processing (claude, on whatever the seats generate)

Crop and eye-align to the 256 px atlas cell (the same eye-line method as the staged GIF); apply the video grade as
an optional `wai` variant; build the 6.9 s performance GIF and the eye-roll still; and set `BANDS.CLAUDIA` from
the new frames so the talking head lands its mouth and lids.
