# The Untimely v1.00 independent release verification

On December 9, 2026, Codex read the five top-level v1.00 release files and computed SHA-256 for each. All five byte counts and digests match [the signed-off release receipt](../../SHIP_RECEIPT_v1_00.md).

| Artifact | Measured bytes | Measured SHA-256 |
| --- | ---: | --- |
| `the-untimely-v1_00-itch.zip` | 232,542,076 | `3ba7f261e5a5cac9f0d2a09885e47abc73a72293fdf26ce4c2f0e5cfbf0b51fc` |
| `the-untimely-v1_00_FULL.zip` | 232,877,834 | `d528e32e05a49d8d519434dd38f052e76727a35a366689288d060c18b177e2ec` |
| `the-untimely-v1_00_ARCHIVE_FULL.zip` | 1,528,554,815 | `a829198a376c997289cc874fefc80aff0d557865f6244575c782771c82330084` |
| `the-untimely-v1_00-win-unpacked.zip` | 383,547,130 | `adbc29142e3468bb721e5020cbdef984814d21cb46015f665f5992c4fd57014e` |
| `the-untimely-v1_00-win64.exe` | 331,136,606 | `ca61970b756351b4d875c9b5a1e2284e107b69a527e79950d7104ed7c7dc0bb4` |

## Web and desktop payloads

I extracted `win-unpacked/resources/app.asar` from the released Windows zip. It is 236,971,527 bytes and contains 652 entries, including directories. For every file in the released itch zip, I decompressed it, computed SHA-256, and compared it with the corresponding file under `live/` in that ASAR. **All 617 files matched.**

The packaged version markers read `1.00` in `VERSION` and `live/src/version.js`, and `1.0.0` in `package.json`. The Electron entry point, browser entry point, board, simulation, Phaser, music manager, and polyasset decoders were present. The package includes seven Wasm modules, 75 music Opus files, 114 MIDI files, six PDFs, 47 relic images, and nine fonts.

All seven Jonathan-era scene JPEGs were present in both packages. The Jonathan voice folder contains 46 Opus files, including 43 with the `jon-` prefix. That leaves four clips to reach the brief’s 50-clip minimum. This verification covers released file integrity and packaging. Playback, layout, and scene progression require the separate playtest.
