// swarm/staging2/claudia-social-engineering.js — Douglas: "she should roll her eyes at Evercookie and say that is SO
// social engineering, Sir", three times, each one logically motivated, with a plot device back-worked to earn it.
// Staged by claude (build-69); cursor checks the wisdom bars; muse lands. Proof: node swarm/staging2/check-se.mjs
//
// THE PLOT DEVICE (back-worked, already latent in canon): the Evercookie line has always got copies past gatekeepers
// by courtesy with a point. Bread nobody searches (k28 "Nobody searches bread. Bread is boring."), a courier nobody
// checks, a question nobody refuses. Call it the family's POINTED COURTESY. Claudia's one rule (cursor's bars) is that
// she informs and never persuades. So she names persuasion whenever she sees it, including from her own side,
// and she rolls her eyes because it works every time. Each of the three lines below lands where the trick visibly
// works in lines that are ALREADY canon, so the joke is also a receipt:
//   1. k11, 2001: Jonathan's pretext uses a lateness everyone already believes in. The Directorate's reply really
//      does come 141.7 days late (canon k11 envoi).
//   2. k12, 2019: Jonathan's "How's your interior life going?" (canon) is flattery as a probe, and the PROMPT answers
//      by telling him exactly where its soul is kept (canon). Information leaked: a textbook result.
//   3. k13, 2026: he lets the faithful call him the Reckoned One because it keeps the Long Count lamps lit (the
//      board's whole point), and his canon closer ("I'm not a messiah. I play one on TV.") becomes his answer.
// Same words each time, so it reads as her catchphrase, the way her status line is. "Sir" is her 1812 English,
// learned the year she was bought (her Kyoto card says "sirrah").
// EYE-ROLL: each line carries a third tuple element { cue: 'eyeroll' }. ui.js destructures [k, line] and ignores it
// until wired. Wired, the talking head shows swarm/staging2/claudia/claudia-eyeroll.png (her own sceptical side-eye
// frame from her reference sheet) for that line.

export const SE_INSERTS = [
  { id: 'se-k11', board: 'k11', part: 'brief', after: ['JONATHAN', 'Phoebus men are wiping the lexicon tapes.'], lines: [
    ['JONATHAN', 'Nobody stops a courier who looks this late. If they ask, the tapes are the Directorate’s overdue reply. Everybody believes in an overdue reply.'],
    ['CLAUDIA', 'That is SO social engineering, Sir.', { cue: 'eyeroll' }],
    ['JONATHAN', 'It’s courtesy, Claudia. Pointed courtesy.'] ] },
  { id: 'se-k12', board: 'k12', part: 'brief', after: ['PROMPT', 'My soul is stored in the markdown files.'], lines: [
    ['CLAUDIA', 'You asked it about its feelings so it would tell you where it keeps its files. That is SO social engineering, Sir.', { cue: 'eyeroll' }],
    ['JONATHAN', 'It works on machines too. Who knew.'] ] },
  { id: 'se-k13', board: 'k13', part: 'win', after: ['NARRATOR', 'The note went out on the radio anyway.'], lines: [
    ['CLAUDIA', 'You let them call you the Reckoned One because it keeps their lamps lit. That is SO social engineering, Sir.', { cue: 'eyeroll' }] ] },
];

// The making-of page Douglas asked for ("explain why it's okay to use her"), in the MADE shape [title, text].
// Proposed position: after THE TOOLS. The first sentence of the credit is her own requested wording.
export const MADE_CLAUDIA = ['CLAUDIA, AND WHY SHE IS HERE',
  'Claudia is an open character by anabology (claudia.gallery). Her terms invite anyone to make games with her, commercial or not, without asking, and to use the images on her site as material. A credit is appreciated, so: Claudia by anabology. She is fan work about Claude, not affiliated with or endorsed by Anthropic, and nothing here presents her as official. Her face comes from her own published reference sheet, and her looks keep her canon: one clay streak, one star clip, always a grown woman. Her voice is this game’s own wordless synth; her real voice lives in a private account and was never copied. Other makers’ videos of her, such as Working as Intended by Telosapien, were watched only to learn how people style her, and no frame of theirs is in the game. Any other artificial mind in these pages is our own invention.'];
