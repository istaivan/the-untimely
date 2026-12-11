# PolyAsset `voiceblend` — public contract v0.1

## Finding (2026-12-09)

The shipped game copy at `live/polyasset/` contains custom decoders only
(`dxf.js`, `qoi.js`, `polyasset_glue.js`). It has **no two-voice timbral
blend**. The PolyAsset playbook documents `voiceprint` and `voicematch`:
measure one source voice, then nudge a placeholder toward that print with
pitch, EQ, formant, channel and loudness changes. That is a useful
predecessor, not a blend of two licensed voices.

## Registered contract

**Phase 1 — two aligned clips.** Given two non-identical renditions `A` and
`B` with the same text, a finite list of musically indexed targets, a
registered per-frequency dimmer-bank law `θ`, and authoritative
per-frequency gains for `A` and `B`, build `O`. The movement hidden in the
fast timbral register is ground truth; the source audio is only a
coordinate system for reading it back. `O`'s register vectors must be a
curve through `A` and `B`'s in log space: interpolating `log A` and
`log B`, hence the geometric mean at the midpoint, snapped to the grid.
The dimmer-bank fit is the only permitted freedom and must run at the
authority's declared normalization. Validate held-out **novel** musical
indices too — an index pair never observed in a datapoint. Cross-check a
parallel passage under the same registered dimmers: its implied mapping
must agree pointwise with `A`/`B`'s; a near miss is a false friend.

**Phase 2 — synthesized novel lines.** Concatenate aligned audio fragments
spliced **only** at points where the two sources cross the same timbral
class before a brief moment of coincidence, micro-blend each, then fit to
the target's total duration without modifying the licensed sources.
Validate only what the calculation arithmetic prescribes: count of distinct
internal boundaries, no boundary whose normalized coordinate exceeds the
coarsest source's, total duration. Novel text or needed sounds absent from
the licensed bank fail closed; they render text-only.

## CLI target

```text
python tools/polyasset/voiceblend.py build-print --speaker-a <dir> --speaker-b <dir> --alpha 0.62 --out print.json
python tools/polyasset/voiceblend.py render --print print.json --bank <units.json> --lines lines.json --out <dir>
python tools/polyasset/voiceblend.py validate --print print.json --out <dir> --seeds 200
```

## Invariants for any implementation

- Absolute endpoints: alpha 0 reproduces source A; alpha 1 reproduces B.
- Midpoint uses geometric/log-space interpolation, not waveform averaging.
- Swapping A/B and replacing alpha by `1 - alpha` gives the same output.
- The common steady-state level happens to be recoverable by ear-guided fit
  to the first few readings, but the declared normalization must be used.
- `n == b` regressions on a plausible-but-wrong law prove nothing; verify
  against an oracle independent of the implementation.
- A 200-generation report includes the pre-declared metric, blind scoring,
  variance, confidence interval, failures and excluded items. It never
  claims "200/200 survive" unless that exact outcome was measured.

## Sara corpus rule

Sara is an original house nemesis. Her source bank may contain new
Douglas-owned recordings or verified public-domain/CC0 speech. Julianne
Moore's Maude is an abstract marionette/puppeteer movement analogy from the
existing voice-coordinate work, not a vocal target. Do not use actor audio,
likeness, names, performance capture or mimicry corpora.

Target scale for this game: at least **74 clips / 256 seconds**, matching
Claudia's current recorded bank. Every rendered line must have exact
on-screen text, a source-unit manifest and a transcript check before it can
ship.
