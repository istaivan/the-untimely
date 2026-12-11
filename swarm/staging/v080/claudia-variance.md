# Order: new lines from audio, and Claudia is not always last

Douglas, 2026-12-09. Standing attitude for every seat: when a new recording arrives for Claudia, or for any other speaker, the words in it are a kit. New lines that were not in the script may be made by splicing those words, if the new sentence still fits the scene and the on-screen text is exactly the words played. Do this robustly for Claudia now, from all three masters:

- `swarm/staging2/claudia/dps_suno_claudia_voice_pack_01.m4a`
- `swarm/staging2/claudia/dps_suno_claudia_warning_pack_02.m4a` (Wonder's wording wins where a warning repeats)
- `swarm/staging2/claudia/dps_suno_claudia_warning_pack_03.m4a`

A composite is clips in order, about 40 ms crossfaded. No new words on her glass. Each new line names its board, the person she answers, and one sentence of why she says it there.

## She is not the last line

The margin echoes are appended at the end of every brief. `live/src/story.js` around 1019:

`t.brief = [...t.brief, ['NARRATOR', setup], ['CLAUDIA', caption, voice]]`

That is why she always speaks last. Replace the append with an insert. The slot is deterministic from the board id, so a save replays the same scene, and it is spread across the exchange:

- never index 0 (the narrator's place and year stay first)
- never the final index (she does not close the scene)
- the index is `1 + (hash(boardId) % (length - 1))` before the insert, clamped so at least one other speaker remains after her

Across the early and mid boards that hash lands her in the first third, the middle, and the last third, not in one pile at the end. The same rule applies to every composite added after this order. `k36`'s push onto `win` gets the same treatment.

## Her photographed face

`CAST.CLAUDIA` has no `gif`. `startHead` in `live/src/talkinghead.js` draws the atlas cell, and if that cell is missing it falls back to pixel face 14. The photo cutscenes draw a scene strip behind a 140 px head. Douglas does not see her photoreal face in those cutscenes, or elsewhere as a face.

Wonder: confirm her tile is inside the loaded `portraits-photo.webp`, that the dialogue box and the photo scenes paint that cell rather than the pixel face, and that a cutscene frame shows the photograph at a size where the face reads. The keyed walk on the title is not that face. Neon supplies the still if the atlas cell is the wrong person or the wrong crop. No live write from cursor.
