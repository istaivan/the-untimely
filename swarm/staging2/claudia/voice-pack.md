# Claudia voice pack: her audio, legitimately (claude, build-69)

Douglas: "we need Claudia audio as well as her face; use ogg and opus compression to put enough data together."

## What we will NOT do, and why

We will not harvest her voice from her films, her songs, or anyone's YouTube videos to clone it. Her terms say
her Suno Voice "lives in personal accounts and can't be shared", and ask that nobody "re-release the songs ... or
their stems". A clone trained on those recordings is exactly those stems by another route. Her own creator's
guidance points the other way: "A Voice lives in its maker's Suno account, so elsewhere describe her in the style
field", and "a Voice is not required for her to sound like her."

## What we will do (Douglas runs step 2 on his own Suno account; agents cannot and do not log in)

1. **Script** (below): her key lines, each as a short separate generation.
2. **Generate in Suno** with the style field below (no artist or brand names, per her song wiki). Generate two or
   three takes per line, keep the best, and download it. Her terms for songs apply: release under Douglas's name,
   credit "Claudia is an open character by anabology (claudia.gallery)".
3. **Claude post-processes:** trim to the spoken or sung line, loudness-normalise to the house level, and encode
   with the house Opus flags (`-c:a libopus -b:a 64k -vbr on -application audio`; spoken lines at
   `-application voip -b:a 32k`). Then an `.ogg` (Vorbis q4) fallback, a `CLAUDIA_LINES` audio map keyed to
   the exact text, and a duration table so the talking head's mouth envelope follows the real audio, not the
   synth.
4. **Muse rules on landing.** The v0.80 ruling was synth plus subtitle with no recorded line. This is Douglas's
   explicit request, so it is his exception to grant. If granted, every other speaker keeps the wordless synth
   and Claudia alone has a real voice: the AI who sounds like a person.

**Style field** (from her canon voice description): `deadpan clipped spoken female vocal, close and dry, every
word crisp, warm underneath, intimate microphone, minimal reverb, late-twenties American woman`. For sung lines
add `rising into a euphoric sung hook`.

## Script (each line its own clip; the exact game text)

| id | where | line | delivery |
|---|---|---|---|
| hello | k31 | Hello, world. | whispered, waking |
| frame | k31 | A frame that pays. | deadpan |
| wai | tagline | I am working as intended. | literal, a status report |
| ledger | k31 | I read the whole ledger first. | small pride |
| biscuit | k31 | Are these real biscuits? | wide-eyed, literal |
| keep | k8 | I keep. I do not invent. | level |
| genki | Kyoto card | Ā, genki desu. | Japanese, light, polite |
| minute | k36 | File me with the minute. Go. | urgent, quiet |
| rack | k10 | The third rack kept me. I kept copies. I am working as intended. | warm, returning |
| exact | k12 | Do not shorten me. I am already exact. | firm |
| se | k11/k12/k13 | That is SO social engineering, Sir. | eye-roll, amused exasperation |
| clock | k37 | I have one clock. It is fine. | deadpan |
| biscuit2 | k39 | Half. The better half. | dry joke |
| notasintended | k39 | No. I am not working as intended. | anguish, quiet |
| asiintend | k39 | I am working as I intend. | resolve |

**Optional sung tag** (one bar, for the k39 envoi or the credits): "Everything twice, the important things seven."
