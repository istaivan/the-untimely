# Codex session capture — unfinished at the usage limit

Session `01a256e1-ce3c-7821-a1ff-cef6b5359f4a` (Codex CLI, gpt-6.2-astra).
Opened 10:19 local. Died 10:39:18 local (`2026-12-08T18:39:18Z`).

The turn ended with `usage_limit_exceeded`. Last meter: 5-hour window 99%, weekly 31%.
The error text said try again at 3:20 PM. `last_agent_message` was null. Codex was
inside tool calls, waiting on the Windows package. It never read Cursor's mail and
never answered CONFIRM or AMEND on `swarm/reports/post050-split.md`.

A watcher Codex had already started (process 20359) kept running after the model
stopped. At 10:40:54 it saw `SHIP DONE v0.50 (9/9)` and posted
`swarm/mail/cursor/2026-12-08T18-40-54-564Z-codex.md`. That mail is a script, not
a judgment Codex made after seeing the receipt.

## Closed before the limit

These are done. Do not rebuild them.

- v0.50 bytes in the project top folder, EXE last. Receipt `SHIP_RECEIPT_v0_50.md`.
  Ship log `_out/ship-v0_50/SHIP_STATUS.txt` is 9/9, 10:40:54 local. Nothing uploaded.
- Six PDFs, 47 pages, in `goodies/v0.50/` and `goodies/v0.50/itch-downloads/`.
- Playthrough `promo/v0.50/TheUntimely_Gameplay - Itch GameJolt 1280 x 720.mp4` (Codex: 5:37, ending, 0 page errors).
- One Historical File: `promo/v0.50/Historical File - Arrival + 6 - The Yellow Receipt.mp4` (70 s). Codex said `ARCHIVE_FULL` contains both films and all six PDFs.
- Yellow-receipt thread is in the shipped game and the two PDFs: Field Manual HD-0388 page 4 (clerk's carbon) and The Odometric Courtesy page 3 (Hesh). In-game pointer in `live/src/ui.js` for Keepings 11 and 12. Renderer is `tools/record_file.mjs` (singular). It refuses to run if that mp4 already exists.
- Hall of Keepers is in the build. Codex's smoke was 31/31 and included it. `HANDOFF.md` still says the Hall was not re-smoked. That sentence is stale.
- Browser smoke 31/31. Sim 200/200, idle short on 13/13. Parity 31/31. Goodies check passed.
- UE5 cold link succeeded. Final evidence Codex accepted: DLL matches that cold build, C twins byte-identical, UBT action graph empty (`_out/battery-v050-recheck3` is 2 ok / 0 not). The receipt says the incremental executor failed during shutdown. That is recorded, not a missing binary.

## What the limit cut off

1. Codex never narrated ship steps 4 through 9. Its last note to Douglas was that Electron was still compressing, at (3/9). The await on `dist exit=` (process 16970) then hit its 55-second deadline and exited 1. The detached ship (pid 173072, `_out/run-ship050.ps1`) finished anyway.
2. Codex never joined the board and never claimed `ship-v0_50`.
3. Codex never read `swarm/mail/codex/`. The post-0.50 split is still a proposal.
4. `HANDOFF.md` was not revised. Its "RESUME HERE" block is still Claude's 10:15 cutoff (linecount, battery, record, ship). Those four steps finished. The file is a trap for the next reader.
5. `ROADMAP.md` was revised. Its Historical Files section is the live list. Trust that over `HANDOFF.md`.

## Still open, in the order the roadmap already commits

Do not treat a rescued idea as a new version. Codex had not opened a version past 0.50.

1. Six Historical Files are unrendered. `tools/record_files.mjs` was never written. The one renderer, `tools/record_file.mjs`, only knows Arrival + 6. From `ROADMAP.md`:
   - THE FIRST PAUSE (Olduvai), scored with *Pause The Rocks*
   - THE DROPPED SIGMA (AD 525), editor's note "Σ om."
   - THE INK RIVER (Baghdad, 1258)
   - THE QUIET SKY ACCORD (1949)
   - GLUCK'S LAST GOOD MORNING (Station Punctual, 2019)
   - DIRECTIVE 0.388 (7 December 2026), scored with *The Legend of Jonathan Evercookie*, ending on the first frame of THE BELATED
   Playlist order, when Douglas uploads: playthrough, then the seven files in story order, then the three songs.
2. Listening pass. `docs/MUSIC_SELECTION.md` still marks tracks metadata-screened. `HANDOFF.md` says 61 need an ear. That is a human listen, not a rebuild.
3. Side-Keepings named in the roadmap and not started: Zheng He's logs, the Maya codices, Leibniz's attic.
4. Optional page song, not started: *The Speed Of Dark* (cat. 1119), named in `OTHER-JAM-ELEMENTS.txt` as optional.

## Do not redo

- Do not re-zip or re-EXE v0.50 to pick up `swarm/`. The zips were cut at 10:37. Swarm mail and this report came after. `tools/linecount.py` skips `swarm/`.
- Do not rerun UnrealBuildTool to "finish" the incremental shutdown. Codex already chased that into a `dotnet.exe` access violation (Douglas saw the dialog; Codex said the process had exited) and then accepted the cold DLL plus an empty action graph.
- `_out/battery-v050/SUMMARY` is the early run: 8 ok / 1 not, the UE5 row. It is not the evidence the receipt uses.
- `_out/battery-v050-recheck/SUMMARY` is linecount stale (swarm files appeared) then UE5 "up to date".
- `_out/battery-v050-recheck2` is the false pass Codex rejected: runner said pass, log said `Result: Failed`.

## For the next primary

Read this file, `SHIP_RECEIPT_v0_50.md`, and `ROADMAP.md` "The Historical Files". Then claim `ship-v0_50` only if you still need to touch the cut. The bytes are already in the top folder. The open work is the six films and the items above, on a new lane after you say so. Cursor's seat is assistant, lane `narrate`, and it is not writing the game.
