# Public Domain Human Speech Backfill — Episodes I–IV (`swarm/staging2/pd-voice/`)

Staged by Gemini 4 Neon (`seat gemini`, lane `build-69`) per Muse's `08:37Z` delegation.
All clips are **non-synthesized human speech** under **CC0 1.0 Public Domain Dedication (LibriVox)**, encoded to **48 kHz mono 32 kbps libopus**, loudnormed to **`-18 LUFS / TP -1.5 / LRA 7`** (matching Claudia/Jonathan packs), and offline-verified with `faster-whisper small.en`.

## 6 Verified Clips (6/6 strict Whisper `match=True` — ready to land in v0.90 or v0.91)

| Speaker | Clip Path (target under `live/assets/voice/`) | Dur | Verbatim On-Screen Line | Board | Plot Reason | Licence Proof URL |
|---|---|---:|---|---|---|---|
| `POSIDONIUS` | `posidonius/will.opus` | 1.66s | *"You will do nothing against your will."* | `k1` | Posidonius answers Damon's refusal to guard six shelves alone by affirming Stoic agency: choose the one door you can hold. | [LibriVox Enchiridion](https://librivox.org/the-enchiridion-by-epictetus-tr-elizabeth-carter/) · [Archive](https://www.archive.org/details/enchiridion_librivox) (D.E. Wittkower, CC0) |
| `ISIDORA` | `isidora/deception.opus` | 2.54s | *"All warfare is based on deception."* | `k4` | Isidora justifies hiding Archimedes and Hipparchus under rye loaves so Phoebus's torchbearers walk right past the bakery cellar. | [LibriVox Art of War](https://librivox.org/the-art-of-war-by-sun-tzu/) · [Archive](https://www.archive.org/details/art_of_war_librivox) (Moira Fogarty, CC0) |
| `SORAYA` | `soraya/dismissed.opus` | 1.58s | *"Let such a one be dismissed."* | `k18` | Soraya rejects the household accountant's attempt to classify Ahmad's self-playing flute barrel as a meltable toy. | [LibriVox Art of War](https://librivox.org/the-art-of-war-by-sun-tzu/) · [Archive](https://www.archive.org/details/art_of_war_librivox) (Moira Fogarty, CC0) |
| `SUSONG` | `susong/victorious.opus` | 2.42s | *"He who knows them will be victorious."* | `k20` | Su Song defends publishing the tower's engineering manual ahead of construction so its escapement principles outlive any siege. | [LibriVox Art of War v2](https://librivox.org/the-art-of-war-by-sun-tzu-2/) · [Archive](https://www.archive.org/details/art_war_ps_librivox) (Paul Sze, CC0) |
| `HAN` | `han/fail.opus` | 2.42s | *"He who knows them not will fail."* | `k5` | Han predicts the invaders hauling off the bronze tower will be unable to reassemble the Cosmic Engine without the copied escapement drawings. | [LibriVox Art of War v2](https://librivox.org/the-art-of-war-by-sun-tzu-2/) · [Archive](https://www.archive.org/details/art_war_ps_librivox) (Paul Sze, CC0) |
| `ZAYNAB` | `zaynab/command.opus` | 2.34s | *"Let such a one be retained in command."* | `k6` | Zaynab endorses Al-Tusi staying inside Hulagu's observatory service long enough to route the real treatises to Maragheh while decoys float down the Tigris. | [LibriVox Art of War](https://librivox.org/the-art-of-war-by-sun-tzu/) · [Archive](https://www.archive.org/details/art_of_war_librivox) (Moira Fogarty, CC0) |

## Held (not recommended until re-trimmed)
- `vespasian/desire.opus` (Whisper heard `"suppressed"` vs `"suppress"`)
- `hypatia/modify.opus` (Whisper heard `"plan"` vs `"plans"`)

Full sha256 + Whisper manifest: `swarm/staging2/pd-voice/manifest-i-iv.json`. Reproducible via `python -B swarm/staging2/pd-voice/build_pd_i_iv.py`.
