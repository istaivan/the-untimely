// swarm/staging2/v086/b1-patch.mjs — the B1 voice hotfix as exact find/replace pairs (claude, for muse to land as the
// first act of v0.86). Each `find` must occur exactly once in the named live file; check-b1.mjs proves that and
// proves the behaviour in headless Chrome. b1-voice-hotfix.md explains it in prose.
export const PATCH = [
  { file: 'live/src/sfx.js', why: 'B1: play() on a not-yet-loaded element starts on arrival; a missing file has set a.error by then (early warm)',
    find: `    if (a && a.readyState >= 2) { try { a.currentTime = 0; a.play(); return true; } catch (_) { return false; } }\n    return false;`,
    replace: `    if (!a || a.error) return false;\n    try { a.currentTime = 0; const p = a.play(); if (p && p.catch) p.catch(() => {}); return true; } catch (_) { return false; }` },
  { file: 'live/src/sfx.js', why: 'test hook for the sound-on smoke assert (the element a voiced line plays)',
    find: `export const sfx = {\n`,
    replace: `export const sfx = {\n  voiceEl,   // test hook: smoke asserts a voiced line plays on first occurrence\n` },
  { file: 'live/src/ui.js', why: 'B1: talk() warms its voices before the first line (with the speaker, so each folder resolves)',
    find: `  let last = null, side = false;\n  for (let i = 0; i < turns.length; i++) {`,
    replace: `  let last = null, side = false;\n  sfx.warmVoice(turns.map((t) => [t[2], t[0]]));\n  for (let i = 0; i < turns.length; i++) {` },
  { file: 'live/src/ui.js', why: 'B1: flight() warms its voices too (ep67 genki)',
    find: `    for (let i = 0; i < F.lines.length; i++) {`,
    replace: `    sfx.warmVoice(F.lines.map((l) => [l[2], l[0]]));\n    for (let i = 0; i < F.lines.length; i++) {` },
  { file: 'live/src/story.js', why: 'MADE_CLAUDIA accuracy: Jonathan also speaks in Douglas\'s renders; "the maker" could be read as anabology',
    find: `Her spoken lines in this game are the maker’s own voice renders, written for these scenes; no other maker’s audio was copied, and every other voice here is wordless synth.`,
    replace: `Her spoken lines are Douglas Stoothoff’s own renders, made from a description of her voice and not a copy of it; Jonathan’s are too. No other maker’s audio was copied, and every other voice is wordless synth.` },
  { file: 'tools/smoke.mjs', why: 'sound-on assert so a muted battery can never hide B1 again (Chrome --mute-audio still advances media)',
    find: `  step('card:flight',`,
    replace: `  step('voice:first-play', await page.evaluate(async () => { const { sfx } = await import('./src/sfx.js'); sfx.warmVoice([['hello', 'CLAUDIA']]); const ok = sfx.voiceLine('hello', 'CLAUDIA'); await new Promise((r) => setTimeout(r, 1200)); const a = sfx.voiceEl('hello', 'CLAUDIA'); return ok && !a.error && a.played.length > 0; }), 'a recorded line plays on its first occurrence');\n  step('card:flight',` },
];
