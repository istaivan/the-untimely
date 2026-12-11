# v1.22 dialogue bugfix

Douglas, 2026-12-09, 4:07 PM Pacific. v1.21 shipped and the dialogue flow is corrupted. Some boxes still draw. Others corrupt out. It is visible immediately: the opening cutscene, the prologue talk `THE FIRST PAUSE`, then the Episode I crawl.

## Between-battle blue boxes (Douglas, 4:24 PM)

Every between-battle `talk()` is in this state on the web build of 1.21: the chapter line is on screen, the voice plays, the advance key steps to the next line, and the blue dialogue box and its text are not on screen.

The shipped page (`the-untimely-v1_21-itch-exe-is-buggy.zip`, `index.html` line 108) says:

`.card > .panel, .card > .talk, .card > .title-wrap { position: relative; z-index: 2; }`

That rule wins over `.talk { position: absolute }`. `talk()` then sets `box.style.top` to `470px` or `500px`. On a relative box, `top` is a shift, not a coordinate. The card is a flex box with `overflow: hidden`, so the blue box is centered and then shoved about 470px down, past the bottom edge, and clipped. The chapter line is a different element, `.scene-title`, absolutely placed at `top: 54px`, so it stays. `advance()` listens on the card. `playLine()` does not need the box to be visible.

The v1.15 itch zip has the same rule and the same `top` assignment. The working tree has already split the rule so `.talk` is no longer `position: relative`. That split is the v1.22 CSS fix, and it is not what the web build is serving. Flight and photo boxes use `.flight .talk { position: absolute }`, which is why this report is the between-battle cards.

The era collar is a separate portrait fault inside the box. It does not explain a box that never reaches the screen.

## What Douglas sees in the 88 BC tutorial (4:22 PM)

The voices play. The dialogue panes do not. This is the tutorial that tells you to move people: Keeping 1, Rhodes. The move instructions are the Keeping's `tip` ("Select a Keeper, move, then act..."). `main.js` puts that tip on the briefing as the fourth scene-title line (`.scene-title .d`) and, once the board is up, in the side panel (`.intel .tip`). The spoken character lines use the `.talk` pane. On the board, `bubble()` writes a `.bubble` into `#bubbles` and calls `sfx.talk` for a keeper, so a voice can play with no pane on screen if that layer is covered or off the tile. v1.22 has to make those panes visible again. The audio is already getting through.

The same opener. Keeping 1, Rhodes, the tutorial, plays chipmunk audio. `sfx.js` and `voices.js` are identical to the v1.15 zip, and neither sets `playbackRate`. The two new spoken lines appended to that briefing are the suspects, and the pitch-up is inside the files if it is anywhere:

- `live/assets/voice/posidonius/hist-01.opus` — 48 kHz, 0.82 s — "You will do nothing against your will."
- `live/assets/voice/kallisto/hist-02.opus` — 48 kHz, 1.83 s — "I got down the book and read all I came to read."

`story.js` pushes both onto `KEEP_TEXT.k1.brief` from `HIST_SPEECH_V120`. v1.22 takes those two lines off the tutorial until the clips are at the donor's own pitch.

## Console paste from the itch web build, start of the timeline (Douglas, 4:21 PM)

These lines are not the dialogue fault. `lib.min.js` is itch's embed script. `monetization`, `xr`, and `allowfullscreen` are Chrome warnings about that frame. The two `[polyitch]` lines are the game's own success log: seven modules loaded, then `ready`. `the-untimely-webgame-stub` is the itch page. "A listener indicated an asynchronous response by returning true, but the message channel closed before a response was received" is a browser extension failing to answer itself. Nothing in `live/` registers that listener.

```
lib.min.js?1796859660:2 Unrecognized feature: 'monetization'.
lib.min.js?1796859660:2 Unrecognized feature: 'xr'.
lib.min.js?1796859660:2 Allow attribute will take precedence over 'allowfullscreen'.
polyitch_glue.js:174 [polyitch] loading modules: Array(7)
polyitch_glue.js:247 [polyitch] ready Object
the-untimely-webgame-stub:1 Uncaught (in promise) Error: A listener indicated an asynchronous response by returning true, but the message channel closed before a response was received
```

## Huddle (Douglas, 8:45 PM)

The 1.22 landing stays closed. v1.22 and v1.23 already shipped. The huddle is a check of `the-untimely-v1_23-itch.zip` only: which of the 1.21 reports are still true in that zip, and which are gone. No ship comes out of the huddle. Gemini leads. The others bring a file and a line, or a screenshot.

## Attack order (Douglas, 4:26 PM)

Every seat is on this cut. Gemini lands and ships. The others prove the claims. No new plates, no new missions, no new voices.

The working tree is already at v1.22. `live/index.html` lines 108–109 no longer put `position: relative` on `.talk`. `talk()` no longer calls `drawEraCollar`. `HIST_SPEECH_V120` no longer pushes a k1 row. There is no `_out/battery-v122` yet. A beat that says the battery is building is not a battery. The web build Douglas is playing is still the 1.21 zip until this cut ships, and he uploads it.
