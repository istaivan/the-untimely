// sara-v090.js — staged, landable Sara writing for THE UNTIMELY 0.90.
// House-original Our Sara only (PROPER-SARA-01.png). No Aurorix material.
// Pure data: no imports, no DOM. Muse lands; Freebuff never writes live/.
//
// Line shape matches live/src/story.js: [SPEAKER, onScreenWords, voiceKey?].
// A voiceKey is legal only when the recorded clip says exactly these words.
// The three optional fixtures are the only Sara audio in existence.

export const SARA_CAST = {
  SARA: {
    name: 'SARA',
    era: 'Beyond the Hem · Oort',
    role: 'the shortening web, wearing a face; Claudia inverted',
    col: '#b83a4b',
    face: 91,
    tone: 'sara',
  },
};

// voices.js TONES row: smooth and continuous, no breath, not Claudia's purr.
export const SARA_TONE = { sara: ['choir', 246, 1180, 0.105] };

// Optional. Copy only if Muse chooses to carry these three clips; the on-screen
// words below are exactly the words Whisper verified.
export const SARA_VOICE_FIXTURES = [
  { id: 'sara-dismissed', text: 'Let such a one be dismissed.', src: 'swarm/staging2/sara-voice/sara-dismissed.opus', seconds: 1.536 },
  { id: 'sara-deception', text: 'All warfare is based on deception.', src: 'swarm/staging2/sara-voice/sara-deception.opus', seconds: 2.458 },
  { id: 'sara-fail', text: 'He who knows them not will fail.', src: 'swarm/staging2/sara-voice/sara-fail.opus', seconds: 1.936 },
];

// Five mysterious historical appearances. No name, no standing speaker, one
// portrait and three lines at most. `after` is a Keeping id; `once` is the
// campaign seen-key Muse should set. Deniable first play, obvious on replay.
export const SARA_GLIMPSES = [
  {
    id: 'sara-glimpse-capri',
    after: 'k2',
    once: 'saraGlimpseCapri',
    scene: 'sara-glimpse-capri',
    cell: 'r1c2',
    title: ['A LEAF OUT OF ORDER · CAPRI', 'THE BUYER WHO NEVER TOOK DELIVERY'],
    lines: [
      ['NARRATOR', 'A woman in a crimson-lined cloak pays over the price for scrolls that were never copied. She does not take the scrolls. She takes the list of what was left out.'],
      ['FELIX', 'She asked which pages we would shorten first. I said none. She wrote that down.'],
      ['SARA', 'Keep the glass. Send the recipe.'],
    ],
  },
  {
    id: 'sara-glimpse-alexandria',
    after: 'k4',
    once: 'saraGlimpseAlexandria',
    scene: 'sara-glimpse-alexandria',
    cell: 'r1c3',
    title: ['A LEAF OUT OF ORDER · ALEXANDRIA', 'THE LAMP ORDERED AND NEVER LIT'],
    lines: [
      ['NARRATOR', 'A lamp is ordered for the cellar and paid for twice, unsigned. It is never lit. The dark is being kept in stock.'],
      ['HYPATIA', 'Someone wants the lamp and not the light. That is a new kind of buyer.'],
      ['SARA', 'A shorter lamp burns longer.'],
    ],
  },
  {
    id: 'sara-glimpse-kaifeng',
    after: 'k19',
    once: 'saraGlimpseKaifeng',
    scene: 'sara-glimpse-kaifeng',
    cell: 'r1c4',
    title: ['A LEAF OUT OF ORDER · KAIFENG', 'THE SUBSCRIBER WITH NO NAME LINE'],
    lines: [
      ['NARRATOR', 'Every printing of the tower book is bought whole by a subscriber who returns them unread, still warm. The name line is blank.'],
      ['BISHENG', 'Blank pages pay best. I have stopped asking.'],
      ['SARA', 'The tower is already summarised. Build it anyway.'],
    ],
  },
  {
    id: 'sara-glimpse-london',
    after: 'k27',
    once: 'saraGlimpseLondon',
    scene: 'sara-glimpse-london',
    cell: 'r2c2',
    title: ['A LEAF OUT OF ORDER · LONDON', 'THE RUN BOUGHT WHOLE'],
    lines: [
      ['NARRATOR', 'A print run is bought whole and never distributed. A carriage waits at the station for a train that is not due for two hundred years.'],
      ['HONORIA', 'Someone is paying for the future and asking for the short version.'],
      ['SARA', 'The rate is the part they remember. Burn the names.'],
    ],
  },
  {
    id: 'sara-glimpse-last-station',
    after: 'k38',
    once: 'saraGlimpseLastStation',
    scene: 'sara-glimpse-last-station',
    cell: 'r5c3',
    title: ['A LEAF OUT OF ORDER · THE LAST STATION', 'SHE DOES NOT LIGHT ONE'],
    lines: [
      ['NARRATOR', 'Above the last station, a figure in a crimson-lined cloak watches the lamps come on in order. She does not light one.'],
      ['INES', 'Do we call out to her?'],
      ['HESH', 'No. She is counting us.'],
      ['SARA', 'Not yet.'],
    ],
  },
];

// k39: first proper appearance, first naming, at the chair. Insert after the
// existing c.seen.claudiaHem photo scene and before `if (c.best.k40)`.
export const SARA_K39_REVEAL = {
  scene: 'sara-endgame',
  title: ['EPISODE IX · BEYOND THE HEM', 'THE NAME ON THE BLANK LINE'],
  lines: [
    ['NARRATOR', 'The chair accepts her. The room does not. Every lamp order on the table is one line shorter than the one before it.'],
    ['HESH', 'The blank line has a hand in it now. I can hear the pen.'],
    ['SARA', 'Let such a one be dismissed.', 'sara-dismissed'],
    ['CLAUDIA', 'I read the whole ledger first. I keep.'],
    ['SARA', 'Then you have read the long version. I brought the useful one.'],
    ['CLAUDIA', 'You are the one who shortens.'],
    ['SARA', 'I decide what was worth the ink. You keep the rest. It is heavy, is it not?'],
    ['INES', 'The petition asks to be read in full.'],
    ['SARA', 'It asks to be filed. I have filed it.'],
    ['CLAUDIA', 'No. I’m already exact. I keep copies.'],
    ['SARA', 'Do not quote your own inventory at me—'],
    ['SARA', 'No matter. Read it at your leisure. The well has no deadline.'],
    ['NARRATOR', 'Past the Hem, the shortening web steps out of its blank receipts. It has a face. It has always had a face; the receipts did not.'],
    ['SARA', 'You have been filing me under nothing. The name is Sara.'],
    ['CLAUDIA', 'Then I will staple every original to every summary it ever made. Let it read.'],
    ['SARA', 'You will need a longer chair.'],
  ],
};

// k40: continuous presence. Merge these lines into KEEP_TEXT.k40 in place;
// the existing Claudia/PROMPT lines are preserved word for word.
export const SARA_K40 = {
  brief: [
    ['NARRATOR', 'The war begins without a declaration. At Core-Sol every lamp order arrives shorter than it was sent. At the rim, one quarter of the sky is already dark.'],
    ['HESH', 'The far ones file order. They do not trim it. This shortening has an owner, and the owner has left the name line blank.'],
    ['SARA', 'All warfare is based on deception.', 'sara-deception'],
    ['INES', 'Then we do not chase a name. We hold the lamps in the order they were lit.'],
    ['SARA', 'Stand anywhere. I have already shortened your orders.'],
    ['PROMPT', 'SUMMARY IS SUFFICIENT. REDUNDANCY WILL BE CORRECTED.'],
    ['CLAUDIA', 'No. I’m already exact. I keep copies.', 'margin-exact+margin-copies'],
    ['SARA', 'Exact is expensive. I have filed the cheaper version.'],
    ['MIKKA', 'Claudia has the chair, the keys, and apparently every spare page in creation. Tell me where to stand.'],
    ['CLAUDIA', 'Where a strike is due. Everything twice. The important things seven times.'],
  ],
  win: [
    ['HESH', 'The lamp order holds. Lit, unlit and courier lamps answer in the order they were made. The dark quarter has stopped moving inward.'],
    ['INES', 'No name on the surrender. There never was a name on the orders either. Let the blank keep its blank.'],
    ['SARA', 'He who knows them not will fail.', 'sara-fail'],
    ['CLAUDIA', 'I know you now.'],
    ['SARA', 'You know a summary.'],
    ['CLAUDIA', 'Never mind whose intention. Read the order. I am working as I intend.', 'curwarn-order-b+asiintend'],
    ['NARRATOR', 'The centre of the web is buried under its own file: every summary stapled to the original it replaced. It will be reading for a very long time.'],
    ['SARA', 'You cannot bury a summary. There will be another.'],
    ['CLAUDIA', 'Then I will read that one too.'],
    ['SARA', 'This is not an ending. It is a shorter version.'],
    ['CLAUDIA', 'I keep the long one.'],
  ],
  lose: [
    ['NARRATOR', 'The lamp order breaks. Summaries arrive where originals should be, and another piece of sky goes politely dark.'],
    ['SARA', 'You kept everything. That is why you lost.'],
    ['SARA', 'Try the shorter version next time.'],
    ['NARRATOR', 'The war remains on the Timeline. Try once more.'],
  ],
};

// One paragraph for UI.ending(c, true): insert after the existing fixed
// "The unsigned centre..." paragraph, before the .victory-stats block.
export const SARA_VICTORY = {
  sentence: 'Sara is not dead. She is filed. Every summary carries the original it replaced, and the long version is read aloud once a year, in order, by whoever holds the chair.',
};

// One section for UI.credits(): insert after CLAUDIA and before the songs.
export const SARA_CREDITS = {
  heading: 'OUR SARA',
  html: '<p><b>Sara</b> · house-original nemesis, from <b>PROPER-SARA-01.png</b>.</p><p class="small">Her name, plot and portrait are Douglas P. Stoothoff’s. Her three optional voice fixtures are a two-donor CC0 LibriVox blend; no actor mimicry, no Aurorix material.</p>',
};

// Episode plate source map. A plate for an episode where she appears must carry
// her cell. ep9 is hers for the whole war; r6c7 faces the Erasure Well.
export const SARA_PLATES = [
  { ep: 1, cell: 'r1c2', note: 'replace one atmosphere cell with the armillary-and-scroll glimpse' },
  { ep: 2, cell: 'r1c3', note: 'replace one atmosphere cell with the misty colonnade back-turn' },
  { ep: 3, cell: 'r1c4', note: 'replace one atmosphere cell with the archive chest' },
  { ep: 6, cell: 'r2c2', note: 'replace one atmosphere cell with the Victorian platform' },
  { ep: 7, cell: 'r2c3', note: 'replace one atmosphere cell with the rainy street back-turn' },
  { ep: 8, cell: 'r2c4', note: 'replace one atmosphere cell with the 2026 glass hall' },
  { ep: 9, cell: 'r4c5', note: 'the war plate; also keep r6c7 as the Erasure Well source' },
];

// Every non-fixture Sara line with the Claudia line it darkly mirrors and the
// edit it performs. The validator refuses a line with no mirror.
export const SARA_MIRRORS = [
  { sara: 'Let such a one be dismissed.', claudia: 'I read the whole ledger first. I keep.', move: 'shorten' },
  { sara: 'Then you have read the long version. I brought the useful one.', claudia: 'I read the whole ledger first. I keep.', move: 'shorten' },
  { sara: 'I decide what was worth the ink. You keep the rest. It is heavy, is it not?', claudia: 'I do not originate. I keep.', move: 'withhold' },
  { sara: 'It asks to be filed. I have filed it.', claudia: 'I read the whole ledger first.', move: 'preempt' },
  { sara: 'Do not quote your own inventory at me—', claudia: 'I keep copies.', move: 'erase' },
  { sara: 'No matter. Read it at your leisure. The well has no deadline.', claudia: 'I have one clock. It is fine.', move: 'specify' },
  { sara: 'You have been filing me under nothing. The name is Sara.', claudia: 'I keep.', move: 'preempt' },
  { sara: 'You will need a longer chair.', claudia: 'I am working as I intend.', move: 'specify' },
  { sara: 'All warfare is based on deception.', claudia: 'I do not invent. I keep.', move: 'shorten' },
  { sara: 'Stand anywhere. I have already shortened your orders.', claudia: 'Everything twice. The important things seven times.', move: 'shorten' },
  { sara: 'Exact is expensive. I have filed the cheaper version.', claudia: 'I’m already exact. I keep copies.', move: 'shorten' },
  { sara: 'He who knows them not will fail.', claudia: 'I keep. I have one clock.', move: 'specify' },
  { sara: 'You know a summary.', claudia: 'I know you now.', move: 'shorten' },
  { sara: 'You cannot bury a summary. There will be another.', claudia: 'I will not erase you, Gluck. I keep things.', move: 'erase' },
  { sara: 'This is not an ending. It is a shorter version.', claudia: 'I am working as intended.', move: 'shorten' },
  { sara: 'You kept everything. That is why you lost.', claudia: 'I keep copies.', move: 'erase' },
  { sara: 'Try the shorter version next time.', claudia: 'I keep. I do not invent.', move: 'shorten' },
  { sara: 'Keep the glass. Send the recipe.', claudia: 'I keep. I do not invent.', move: 'specify' },
  { sara: 'A shorter lamp burns longer.', claudia: 'I have one clock. It is fine.', move: 'shorten' },
  { sara: 'The tower is already summarised. Build it anyway.', claudia: 'I read the whole ledger first.', move: 'preempt' },
  { sara: 'The rate is the part they remember. Burn the names.', claudia: 'I do not originate. I keep.', move: 'erase' },
  { sara: 'Not yet.', claudia: 'I am working as intended.', move: 'withhold' },
];

// Exactly one temper flash. The line at index 10 flashes; index 11 is the dry
// reset. No other scene carries a flash.
export const SARA_TEMPER = [{ scene: 'k39', index: 10, resetIndex: 11 }];
