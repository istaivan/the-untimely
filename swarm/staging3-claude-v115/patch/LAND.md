# claude v1.15 patch: Jonathan's own voice + the 40 leaves

**One command, from the game root** (dry-run first; every edit must match exactly once or nothing is written):
```
python -B swarm/staging3-claude-v115/patch/land_claude_v115.py --dry
python -B swarm/staging3-claude-v115/patch/land_claude_v115.py
```
It edits `live/src/story.js` and `live/src/borrowed.js`, and copies 26 `jon-tmb-*.opus` + the 14 same-id
`jon-twa-*.opus` drop-ins into `live/assets/voice/jonathan/`. If you already copied the drop-ins, the copy is idempotent.

## What changes

**Voice (Jonathan).** The v1.00 carrier for 19 clips was a woman reader (210 Hz against his 112 Hz), and the 17 Sun
Tzu clips sat at 0.09-0.18 toward his timbre. Now:
- 14 same-id rebuilds (`voice/dropin/`, FreeBuff-verified 14/14)
- 30 new long lines staged, 26 placed (`voice/clips/`, `voice/manifest-tmb-final.json`): Jerome's *Three Men in a
  Boat* read by Nick Bulka (LibriVox v3, CC0, solo male, 119 Hz), law alpha 0.95 / clamp ±2.5, rubberband
  pitch-lowering on emphatic spans. Every clip is Whisper word-for-word and 95-150 Hz. Median 0.65 toward Jonathan
  (was 0.35), median 4.3 s (was 3.1 s)
- Sun Tzu leaves his mouth entirely (FreeBuff's finding; it is Sara's doctrine and Claudia's presidential register)

| where | was | now |
|---|---|---|
| rimRescue, pinned | Sun Tzu "evade him" | "I sat for a while, frozen with horror." |
| rimRescue, after Claudia | Sun Tzu "appear where you are not expected" | "I followed the directions with the happy result, speaking for myself, that my life was preserved and is still going on." (two clips chained) |
| anointing | three Sun Tzu questions | "I like work. It fascinates me. I can sit and look at it for hours. I love to keep it by me. The idea of getting rid of it nearly breaks my heart." (as he hands her the presidency), then "It seems to suit everybody, however, which is greatly to its credit." (the crest on her uniform) |
| hqVisit | two Sun Tzu maxims | "This is all very well for an hour or two, but you can't balance yourself for a week." |
| bazaarMilk | twa-34/35 (woman's pitch) + Sun Tzu | "What I suffer in that way, no tongue can tell." (the four tangerine guards) |
| belatedHandoff | Sun Tzu | "Let your boat of life be light, packed with only what you need." |
| s62 s64 s66 s68 s79 s80 s81 s102 s106 s121 | reused carrier lines | each gets its own Jerome line (s62 "fell behind and followed", s79 "the biscuits were thin, not the captain", ...) |
| wins s62 s64 s80 s103 s106 | silent | one Jonathan quip each |

Jonathan's voiced line parts in the game: **41, all resolving** (checked on a patched copy: 0 missing, 0 `jon-sun`, 0 `jon-twa-35`).

**Leaves.** All 40 s82-s121 leaves were l2+l3+win pasted together (FreeBuff lore QA). Each is now a 30-43 word
entry in its filer's own hand (the v1.10 s62-s81 model): past tense, no second person, no self-naming, all >120
chars (the audit floor). Source: `swarm/staging3-claude-v115/leaves/leaves_v115.json`. The v1.15 loop reads
`LEAF_TEXT_V115[id]` and falls back to the old concatenation for any id it lacks. s97 now cites "the 1843 Sketch";
the board's own 1842 is the Accent's year (k8), which is consistent with STORY.md, so that stays.

**Stemma.** `borrowed.js` n:33's variant now states that the v1.00 Three Men carrier was a woman reader, and records
the v1.15 audit and rebuild. Re-run `node tools/gen_docs.mjs` so docs/BORROWED.md matches.

## Reach
story.js + borrowed.js are data that audit, linecount, goodies (the Chronicle/catalogue PDFs) and smoke read. Since v1.15
is shipping on a full battery anyway, nothing extra is needed. Audio: 38 opus files, all new or same-id.
