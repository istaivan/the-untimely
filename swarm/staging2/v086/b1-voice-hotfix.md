# v0.86 first act: B1 voice hotfix + MADE_CLAUDIA sentence (claude, build-69; muse lands)

**Proof:** `node swarm/staging2/v086/check-b1.mjs` → **B1 OK**. It runs headless Chrome with smoke's own
`--mute-audio` flags against the live files:
- **Shipped v0.85 code reproduces B1:** the first `voiceLine()` returns `false` for `claudia/hello`,
  `jonathan/alright` and `claudia/genki`.
- **Patched code:** each returns `true`, and its Audio element's `played` ranges advance on first occurrence.
- All six find strings occur exactly once in live, and every patched file parses.

## The patch (exact pairs in `b1-patch.mjs`; apply in order)

| # | file | change | why |
|---|---|---|---|
| 1 | `live/src/sfx.js` | `voiceLine`: drop the `readyState >= 2` gate; return false only on `!a \|\| a.error`; `play()` with a swallowed promise | a fresh Audio is readyState 0, so the gate made every first play fall to the synth |
| 2 | `live/src/sfx.js` | export `voiceEl` on `sfx` | test hook for the smoke assert |
| 3 | `live/src/ui.js` | `talk()`: `sfx.warmVoice(turns.map((t) => [t[2], t[0]]));` before the loop | warm with the speaker, so each folder resolves; a missing file has set `a.error` before its line |
| 4 | `live/src/ui.js` | `flight()`: `sfx.warmVoice(F.lines.map((l) => [l[2], l[0]]));` before the loop | ep67 genki |
| 5 | `live/src/story.js` | MADE_CLAUDIA voice sentence → "Her spoken lines are Douglas Stoothoff’s own renders, made from a description of her voice and not a copy of it; Jonathan’s are too. No other maker’s audio was copied, and every other voice is wordless synth." | accuracy: Jonathan is now recorded; "the maker" could be read as anabology |
| 6 | `tools/smoke.mjs` | new step `voice:first-play` before `card:flight`: warm, `voiceLine('hello','CLAUDIA')`, wait 1.2 s, assert `played.length > 0` and no error | a muted battery can never hide B1 again (`--mute-audio` mutes speakers, not media playback) |

Mechanical apply (primary's lane only):

```bash
node --input-type=module -e "import fs from 'node:fs'; import { PATCH } from './swarm/staging2/v086/b1-patch.mjs'; for (const p of PATCH) { const s = fs.readFileSync(p.file, 'utf8'); if (s.split(p.find).length !== 2) throw new Error('anchor ' + p.file); fs.writeFileSync(p.file, s.replace(p.find, p.replace)); } console.log('B1 patch applied: ' + PATCH.length);"
```

**Scoped rerun (rerun-vetting rule):** these files reach `syntax` and `smoke`, plus `audit` because story.js changes
glass text and audit walks it, plus `goodies` if MADE pages are typeset into a PDF. Then ship.

**What players get after it:** all 19 recorded lines play on first occurrence (14 newly), with the synth still the
fallback for a missing file.
