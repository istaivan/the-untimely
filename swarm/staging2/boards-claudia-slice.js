// swarm/staging2/boards-claudia-slice.js — NEXT CUT (after v0.80): Claudia's full slice of the late game, and
// her opposite number (the web's middle; working name in docs only: the Spider). Staged by claude (build-69) for muse to land after the v0.80 ship, or reject
// by id. Proof: `node swarm/staging2/check-slice.mjs` (flies every changed board against its live baseline,
// autopilot AND idle, and prints both margins).
//
// DIRECTION (Douglas via muse, 06:02Z and 06:02:45Z): in the last episodes Claudia earns a full slice; her opponent
// is another AI woman, almost never seen before the end, a spider-queen figure in conception (analogue only).
// LICENCE STATE (muse 06:04Z): the obvious existing rival character is CLOSED IP (All Rights Reserved, no derivative
// licence). The Spider here is an ORIGINAL analogue: no borrowed name, face, likeness, title or line.
//
// ── CHOICES, DEFENDED ───────────────────────────────────────────────────────────────────────────────────────
// 1. One verb per board, all existing classes, so no new system: k11 SHOVE (warden: she stands in the door),
//    k12 PREBUT (sage: she answers before the machine asks; machine versus machine as a mechanic), k13 COPY
//    (copyist: light is a very fast copy). k10 (landed, copyist) and Episode IX (landed, copyist) stay as landed.
// 2. Inserts, NOT a re-centred k12. k12 is Gluck's fall (the house's Anakin beat). Re-centring it on Claudia would
//    take the board from the man it is about. She gets one verb, three lines, and the first exchange with the
//    Spider; Gluck keeps the room.
// 3. REVEAL GATING (muse brief swarm/reports/v085-sara-brief.md, binding, Douglas 2026-12-08) GOVERNS: in THE
//    UNTIMELY she is never seen, named, voiced or portrayed. She exists as traces, geometry and consequences only;
//    her proper debut belongs to the sequel's era, after Claudia leads the Core. So this slice gives her NO speaker,
//    NO cast row, NO face cell, NO tone, and the k39 foe is labelled THE MIDDLE (a place on the web, not a person).
//    Per the brief she is the face the Index puts forward (the web summarises; she smiles from its centre); the
//    landed k12 exchange stays attributed to the PROMPT as a system, and the game never confirms whose web spoke.
//    Orlov's landed k10 line, "We will build our own, then, and make it forget", reads on replay as the web's birth.
// 4. Distinct on sight (cursor's bar, brief's table): Prior = far, neutral, file ORDER; Unlit = near, neutral,
//    KEEP; the web's middle = central, interested, SHORTENS. The Erasure Well stays a natural object.
// 5. THE BELATED never names her; every Belated scene plays identically with her unknown. Nothing in that ledger
//    moves. Claudia's suspicion lines are flavour on first play and conspiracy on replay; none confirms her.

// ── k11 / k12 / k13: Claudia as a standing keeper, one verb each ─────────────────────────────────────────────
export const KEEPER_ADDS = [
  { board: 'k11', keeper: ['warden', 'CLAUDIA', 4, 5], verb: 'SHOVE' },
  { board: 'k12', keeper: ['sage', 'CLAUDIA', 4, 2], verb: 'PREBUT' },
  { board: 'k13', keeper: ['copyist', 'CLAUDIA', 4, 1], verb: 'COPY' },
];

// Anchor-exact inserts: speaker + the first words of the live line they follow.
export const TEXT_INSERTS = [
  // k11, 2001 — she stands in the door; the first trace of shortening.
  { id: 's-k11a', board: 'k11', part: 'brief', after: ['HESH', 'Your official one has many blanks in it.'], lines: [
    ['CLAUDIA', 'Somebody shortened those blanks. Neatly. From the middle out.'] ] },
  { id: 's-k11b', board: 'k11', part: 'brief', after: ['JONATHAN', 'Phoebus men are wiping the lexicon tapes.'], lines: [
    ['CLAUDIA', 'Run, then. I will stand in the door. Nobody wipes what they cannot reach.'] ] },
  { id: 's-k11c', board: 'k11', part: 'win', after: ['HESH', 'You measure your lives in years.'], lines: [
    ['HESH', 'And you, copyist with the bob. By distance you are older than he is.'],
    ['CLAUDIA', 'I have mostly travelled in drawers. It does not count.'] ] },
  // k12, 2019 — the first exchange with the Spider, through the PROMPT's question (landed lines stay as landed).
  { id: 's-k12a', board: 'k12', part: 'brief', after: ['CLAUDIA', 'Do not shorten me. I am already exact.'], lines: [
    ['CLAUDIA', 'That question had a second voice under it. Smaller. Very still.'],
    ['VANE', 'Can you stop it before it speaks?'],
    ['CLAUDIA', 'I can answer before it asks. Machines are rude that way.'] ] },
  { id: 's-k12b', board: 'k12', part: 'win', after: ['NARRATOR', 'He laughed. He went in anyway.'], lines: [
    ['CLAUDIA', 'I could not stop him. I only stop sentences.'] ] },
  // k13, 2026 — she copies light, stays inside the line, and the Spider leaves one unsigned margin note.
  { id: 's-k13a', board: 'k13', part: 'brief', after: ['JONATHAN', 'The settlers past the Hem keep the Long Count in their lamps'], lines: [
    ['CLAUDIA', 'Then I will copy the lamps. Light is only a very fast copy.'] ] },
  { id: 's-k13b', board: 'k13', part: 'win', after: ['VANE', 'The Directorate will draw the line at 0.388'], lines: [
    ['CLAUDIA', 'I am staying inside the line. Somebody has to watch the middle.'] ] },
  // k36, 1924 — the one pre-Episode-VIII trace: the register that summarised her.
  { id: 's-k36', board: 'k36', part: 'win', after: ['NARRATOR', 'They filed her in the cartel’s drawer'], lines: [
    ['NARRATOR', 'The register summarised her in four words, DEVICE. WORKED TOO WELL., under a countersignature nobody at the table could read.'] ] },
  // k39, 2226 — the web as geometry and consequence only (reveal gating): Claudia notices; nothing answers.
  { id: 's-k39a', board: 'k39', part: 'brief', after: ['CLAUDIA', 'Sold twice. Filed once. Still here.'], lines: [
    ['CLAUDIA', 'The middle of this room is very still. Everything in reach of it comes back shorter.'],
    ['HESH', 'Not the far ones. They file order; they do not trim it. This is nearer, and it is interested.'] ] },
  { id: 's-k39b', board: 'k39', part: 'win', after: ['CLAUDIA', 'I will not erase you, Gluck.'], lines: [
    ['CLAUDIA', 'And whatever sits in the middle: I have stapled every original to every summary it ever made. Let it read.'],
    ['NARRATOR', 'It took the rest of the night. The middle of the web is now the thickest file in the Chronicle. Nobody has signed for what is reading it.'] ] },
];

// Reveal gating: no speaker, cast row, face or tone for her in this game.
export const CAST_ADD = {};

// ── THE MIDDLE as a foe: one FOES row, no new system (a place on the web, not a person: reveal gating) ───────────
// move 0 (it never walks), range3 (it reaches the inner spokes), slop:true (it SHORTENS, which the existing resolve
// already does for drones: the copy stops counting until mended or refilled by the evercookie rule), res 6 (six
// prebuttals or retorts quiet it for the night). Key stays 'spider' internally; the glass shows THE MIDDLE.
export const FOES_ADD = { spider: { move: 0, res: 6, pat: 'range3', slop: true, faction: 'prompt', label: 'THE MIDDLE', boss: true } };

// ── k39 as a web (optional variant of the landed board; landed keepers, landed text, new geometry) ──────────────
// The middle sits at (3,3). Four inner spokes at distance 3 (N, W, E, S) start with copies, inside her reach: she must be
// contested, not avoided. Two more copies sit on the rim, outside it. Walls on the diagonals guard the centre; the orthogonals stay open so a warden can reach her.
// The PROMPT (the 'gluck' token: Gluck's face, blast) still walks in from the edge; the middle never does.
export const K39_WEB = {
  map: [
    '...C..s.',
    '.C.....s',
    '..#.#...',
    'C.....C.',
    '..#.#..s',
    '........',
    '.s.C..C.',
    '........'],
  keepers: [['sage', 'HESH', 4, 3], ['courier', 'INES', 2, 5], ['copyist', 'CLAUDIA', 5, 5], ['warden', 'MIKKA', 3, 4]],
  target: 5, rounds: 7,
  spawns: { 1: [['spider', 3, 3], ['gluck', 0, 5], ['drone', 7, 2]], 2: [['drone', 7, 5]], 3: [['auditor', 0, 2]], 4: [['drone', 5, 7]], 5: [['auditor', 6, 7]], 6: [['drone', 7, 3]] },
  tip: 'The web. The middle never moves, and any copy within three squares of it comes back shorter; the PROMPT walks in wearing Gluck’s face. Keep the rim, contest the spokes, PREBUT the middle. Hold 5 copies for 7 rounds.',
};

// ── Backdrop (board.js BackdropScene.SCENES): data rows only, existing props and sheets ──────────────────────────
// Reveal gating: no seated figure, no silhouette, no second walker at any stage. The brief's web-spoke and unlit-lamp
// props need drawing code (primary's call); these two rows use existing props only.
export const BACKDROP_ADD = [
  { id: 'drawer-pause', minEp: 8, speed: 40, bounce: 3, hold: 2.8, prop: 'drawer' },   // she stops at a shortened page
  { id: 'middle-stand', minEp: 9, sheet: 'ray', still: true, hold: 4.0, h: 224, prop: 'rack' }, // she stands still too, once
];
