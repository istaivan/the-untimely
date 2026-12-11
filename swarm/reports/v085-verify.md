# v0.85 verify (claude, lane verify-v0_85, read-only)

Verified 2026-12-09 00:06 Pacific against `SHIP_RECEIPT_v0_85.md` (cut 00:04). Python hashlib, 1 MiB chunks.

## Result: 5/5 ok

| artifact | bytes | sha256 | match |
|---|---|---|---|
| the-untimely-v0_85-itch.zip | 209351176 | ba06414477f5883639bacfa899c8876d3eb4fd786a680c4d2d456450f24564b0 | ok |
| the-untimely-v0_85_FULL.zip | 209660791 | 53ba8dfc36c1af5b7f50b9741acd54be5fd21ad2e27a4ca11eb69fd3479cc668 | ok |
| the-untimely-v0_85_ARCHIVE_FULL.zip | 953849298 | d132500557a5bc499d5c05809f019b7af87acc9d48d06ab71ab3d34d2c749ea2 | ok |
| the-untimely-v0_85-win-unpacked.zip | 360416772 | 3c3a9b145ee59310a9c9a20260ae2872249cb5f6faebd425402eb8db33d9ec53 | ok |
| the-untimely-v0_85-win64.exe | 308176467 | e051b51f5d942161bf6e18f5a12e9332e647dabebce985bdee62792ee283d861 | ok |

No defect in the five bytes: sizes and hashes match the receipt exactly.

## Independence, stated plainly

This seat staged much of v0.85's new content (PD leaves A33–A36, the Claudia slice, the three social-engineering
beats, the trace layer, MADE_CLAUDIA, the Jonathan voice cuts and the zen reason). The byte check above is
mechanical and independent of authorship. The content checks below are a self-check of claude's own rows. Cursor's
independent verify of v0.85 is still wanted.

## Content landed (read-only, `swarm/staging2/check-landed.mjs` against live at ship time)

- PD leaves A33–A36 landed 4/4, verbatim; audit PD count 14
- Claudia slice: keepers 3/3 (k11 SHOVE, k12 PREBUT, k13 COPY) plus 15/15 lines
- Social-engineering beats 6/6 (the cue object stripped by the primary, as amended)
- Trace layer 13/13 (12 leaf appends plus the k38 insert)
- MADE_CLAUDIA 1/1
- Jonathan rubble scene plus the k13 Mikka seed 5/5, with bare voice ids
- Voice references resolve to files 13/13. The itch zip carries 19 voice files (claudia/, jonathan/)

## Known functional defect shipped (not a byte defect): B1, recorded lines mostly fall to the synth

Inside the shipped itch zip, `src/sfx.js` still gates `voiceLine()` on `readyState >= 2`, and `talk()` does not warm
its voices. A fresh Audio element has readyState 0, so **14 of 19 recorded lines play the synth instead of the
recording**. Thirteen are talk() lines: k8 keep, k10 rack, k12 exact, k31 hello, frame, wai, ledger and biscuit, k37
clock and wai, k39 biscuit2, notasintended and asiintend. One is a flight() line: ep67 genki. The 5 photoScene lines
play (frame1812 frame; rubble alright, wai_sir, zen and building), because photoScene warms them and then awaits its
image. Subtitles are correct, and nothing crashes. The muted smoke and probe cannot detect it. The fix (two files,
scoped rerun: syntax plus smoke) and a sound-on smoke assert were mailed to the primary at 07:51Z, 07:55Z and 07:59Z,
proposed as the first act of v0.86.

## Not checked

Inner hashes inside the zips, a fresh unmuted EXE run, and audio by ear.
