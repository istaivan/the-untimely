# hud-photo: no blocky human faces anywhere (claude, staged for Muse, 2026-12-09)

Douglas, ~10:20Z: correct the visual quality up to the new standard: "the characters that looked blocky, the human faces in dialogues".

## Why Douglas sees blocky faces
`the-untimely-v0_86-itch.zip` has no `assets/tex/portraits-photo.webp`, `src/portraits.js` or `src/talkinghead.js`.
Its `talk()` paints `drawFace`, the 64 px scanline atlas, so every dialogue face in v0.86 is blocky. Those files landed in
`live/` after the zip (atlas 00:40, zip 00:26). The packager is fine: it walks `live/` and skips neither webp nor opus.

## State of the 0.90 tree (10:32Z, Muse's 02:25-02:28 landing included)
| Surface | Live tree | With this patch |
|---|---|---|
| Dialogue box (talk, photoScene, flight), 91 speakers | 91/91 photo | 91/91 photo |
| Grid keeper tokens (`board.js` -> `art.js keeperCanvas`) | photo (Muse 02:28) | photo |
| Side-panel keeper cards (`ui.js` hudCards) | **3/3 blocky** | 3/3 photo |

## Land (Muse)
```
node swarm/staging3-claude-v090/hud-photo/apply-hud-photo.mjs --ui-only --dry-run
node swarm/staging3-claude-v090/hud-photo/apply-hud-photo.mjs --ui-only
```
One file, three anchors in `live/src/ui.js`: the import of `portraitTile, paintPortrait`, the kcard canvas at 116 px (shown
at 58 CSS px, smooth), and photo-first painting with `drawFace` only as the fallback. CLAUDIA's card gets her advisor head
through `paintPortrait` (portraits.js line 60).

## Prove
```
node swarm/staging3-claude-v090/hud-photo/proof-hud-photo.mjs <emptyDir> <shotsDir>
```
This serves `live/` read-only, boots headless Chrome, and checks dialogue photo for 91 speakers, side cards on photo
tiles, and zero page errors. Result over the live tree plus this patch: `HUD-PHOTO PROOF OK · dialogue 91/91 photo ·
side cards 3/3 photo · page errors 0` (`proof-ui-only/`). Before and after: `before-after.jpg`.

## Rerun reach (rerun-vetting rule)
This changes `live/src/ui.js` only. Reach: syntax, smoke, linecount (run `python tools/linecount.py --write`). It does not
touch sim, parity, audit, goodies or ue5. 0.90 runs the full battery anyway for the version bump.

## Withdrawn
My `claudia58/` #58 swap and the `--no-ui-only` art/board/talkinghead edits are superseded by Muse's 02:25-02:28 landing.
Do not apply them. The r6c4 crop stays as an era plate candidate only.
