// swarm/staging2/boards-vi.js — EPISODE VI (1633–1816) as runnable data. Staged by claude (third seat,
// lane build-69) for muse to land into live/src/levels.js + live/src/story.js verbatim or reject by line.
// No imports. Shapes match live/src/levels.js KEEPINGS, live/src/story.js KEEP_TEXT and LEAVES.
//
// Ledger (muse FINAL ID LEDGER, 2026-12-09 05:07Z): k28 A33 Galileo 1633 · k29 A34 Leibniz 1694 ·
// k30 A35 Lavoisier 1794 · k31 A36 the frame-breakers 1811–16. ep 6, play order n 22–25 (k8 stays n 26).
// Bars honoured (cursor dossiers.md): the abjuration "and yet it moves" is never transcript fact; Leibniz
// is the night it jams, not s13's attic filing; Lavoisier is scales not blade, the savants remark never
// spoken as fact, the win is the notes; Ludd is letters, never a man in the room.
//
// CLAUDIA (Douglas-approved; muse ruling 05:18Z + amendment 05:19Z): a fourth starting keeper on k31, her
// arrival spoken at the end of the brief (no mid-round joins mechanic this cut; the proposal is parked in
// swarm/staging2/sim-joins.patch.md). Through 1842 every CLAUDIA line is at most 40 characters: her cam
// drum holds 40 letters (the real Jaquet-Droz Writer, Neuchâtel 1768–74, wrote any text up to 40 characters).
//
// SKINS: four optional palettes in SKINS_VI (data-only, existing pattern names and copy kinds, so art.js
// needs one line each). Each board also names `skinFallback`, an existing skin, if muse would rather not.

export const SKINS_VI = {
  vernacular: { floor: '#b8653f', floor2: '#a95b38', wall: '#5a3a2a', water: '#28506a', shelf: '#3a2216', accent: '#e8c070', copy: 'codex', name: 'tile' },
  attic:      { floor: '#9a7a52', floor2: '#8c6e48', wall: '#4a3a2c', water: '#14181c', shelf: '#3a2a1c', accent: '#d8c49a', copy: 'drawing', name: 'boards' },
  arsenal:    { floor: '#a8a49a', floor2: '#9a968c', wall: '#4e4a44', water: '#2a3a48', shelf: '#2e2a26', accent: '#c8a050', copy: 'codex', name: 'flags' },
  frameshop:  { floor: '#7a5236', floor2: '#6e4930', wall: '#7a3a28', water: '#2c3c40', shelf: '#2e1e14', accent: '#e0b070', copy: 'tablet', name: 'boards' },
};

export const BOARDS_VI = [
  { id: 'k28', ep: 6, n: 22, title: 'THE VERNACULAR', place: 'Rome', when: '1633', skin: 'vernacular', skinFallback: 'rome', copy: 'Italian Dialogue',
    tip: 'The Holy Office’s familiars confiscate along straight lines and its clerks mark a shelf for the Index two rounds ahead. Galileo PREBUTS by agreeing out loud. Keep 4 copies of the Italian Dialogue for 6 rounds.',
    map: [
      '..s..s..',
      '.#....#.',
      '.#.C..#.',
      '........',
      '.C.##.C.',
      '........',
      '.#.s..#.',
      '..s..s..'],
    keepers: [['copyist', 'LIVIA', 3, 3], ['sage', 'GALILEO', 4, 5], ['warden', 'ORSO', 4, 3]],
    target: 4, rounds: 6,
    spawns: { 1: [['censor', 0, 3], ['assessor', 7, 7]], 2: [['censor', 7, 0]], 3: [['assessor', 0, 7]], 4: [['censor', 7, 5]], 5: [['censor', 0, 0]] } },

  { id: 'k29', ep: 6, n: 23, title: 'THE CARRY', place: 'Hanover', when: '1694', skin: 'attic', skinFallback: 'london', copy: 'stepped-drum drawing',
    tip: 'Court auditors strike from three squares away; the Elector’s assessors mark the attic for clearing. The stairwell is open: shove a man into it and he leaves the evening. Hold 4 drawings for 6 rounds while the tens are fixed.',
    map: [
      '#..s...#',
      '#.#..#.#',
      '..C..C..',
      's......s',
      '..#~~#..',
      '........',
      '.C....C.',
      '#..s...#'],
    keepers: [['copyist', 'GRETE', 3, 3], ['sage', 'LEIBNIZ', 4, 5], ['warden', 'SOPHIE', 3, 5]],
    target: 4, rounds: 6,
    spawns: { 1: [['auditor', 0, 5], ['assessor', 6, 0]], 2: [['auditor', 7, 5]], 3: [['assessor', 1, 0]], 4: [['auditor', 4, 7]], 5: [['auditor', 1, 3]] } },

  { id: 'k30', ep: 6, n: 24, title: 'THE BEFORE AND THE AFTER', place: 'Paris, the Arsenal', when: '1794', skin: 'arsenal', skinFallback: 'capri', copy: 'laboratory notebook',
    tip: 'The crowd strikes beside it; the tribunal’s men strike in lines; a clerk marks a notebook for seizure. The cisterns are deep: shove the crowd in and it cools off out of history. Hold 4 notebooks for 6 rounds. Weigh everything before and after.',
    map: [
      '.s....s.',
      '..#..#..',
      '.C.~~.C.',
      '........',
      '.#.ss.#.',
      '........',
      '.C.~~.s.',
      '........'],
    keepers: [['copyist', 'MARIEANNE', 3, 3], ['sage', 'LAVOISIER', 4, 5], ['warden', 'SEGUIN', 4, 3]],
    target: 4, rounds: 6,
    spawns: { 1: [['torch', 0, 7], ['censor', 7, 0]], 2: [['torch', 7, 7]], 3: [['assessor', 0, 0]], 4: [['torch', 0, 3]], 5: [['censor', 7, 5]] } },

  { id: 'k31', ep: 6, n: 25, title: 'THE FRAMES THAT PAY', place: 'Nottingham', when: '1812', skin: 'frameshop', skinFallback: 'london', copy: 'fair ticket',
    tip: 'Dragoons ride fast; the hosiers’ men tear tickets down in lines; a few hammers would break every frame, fair or not. Claudia, bought at the fair this morning, COPIES like any copyist, forty letters at a time. Hold 3 fair tickets for 6 rounds.',
    map: [
      's..s..s.',
      '.#.#.#..',
      '........',
      '.C.#.C..',
      '........',
      '.#.#.#..',
      '..s.C.s.',
      '~~~~..~~'],
    keepers: [['courier', 'ABIGAIL', 2, 4], ['sage', 'HENSON', 4, 2], ['warden', 'MERCY', 4, 4], ['copyist', 'CLAUDIA', 3, 2]],
    target: 3, rounds: 6,
    spawns: { 1: [['rider', 0, 2], ['censor', 5, 7]], 2: [['torch', 7, 2]], 3: [['rider', 0, 4]], 4: [['censor', 7, 0]], 5: [['torch', 0, 6]] } },
];

// New speakers. Faces reuse 0–34 (never on a board beside the face's other wearer); CLAUDIA takes a new
// atlas face 35 built from her own reference sheet (claudia.gallery, an open character by anabology:
// "Use the images on this site as references, as image prompts, or as material."). Until face 35
// exists in portraits.qoi, `faceFallback` is used (14: never beside its wearers Zaynab k6 or Fatma k7; 24 would sit beside Yaroslava on k10). Tone 'claudia' is staged in swarm/staging2/voice-claudia.md.
export const CAST_VI = {
  LIVIA:     { name: 'LIVIA SEMPREBISCOTTI', face: 4, tone: 'bright', era: 'Rome, 1633', who: 'printer’s widow; the line in Italy, twice-baked' },
  GALILEO:   { name: 'GALILEO GALILEI', face: 15, tone: 'sage', era: 'Rome, 1633', who: 'astronomer; author of the Dialogue, in Italian' },
  ORSO:      { name: 'ORSO', face: 3, tone: 'gruff', era: 'Rome, 1633', who: 'pressman; carries forms of type like loaves' },
  GRETE:     { name: 'GRETE EWIGKEKS', face: 9, tone: 'bright', era: 'Hanover, 1694', who: 'court baker; keeps the attic key' },
  LEIBNIZ:   { name: 'GOTTFRIED WILHELM LEIBNIZ', face: 2, tone: 'sage', era: 'Hanover, 1694', who: 'philosopher; builder of the stepped reckoner' },
  SOPHIE:    { name: 'SOPHIA, ELECTRESS OF HANOVER', face: 18, tone: 'emperor', era: 'Hanover, 1694', who: 'patron; reads everything twice' },
  MARIEANNE: { name: 'MARIE-ANNE PAULZE LAVOISIER', face: 19, tone: 'bright', era: 'Paris, 1794', who: 'chemist, translator, engraver of the plates' },
  LAVOISIER: { name: 'ANTOINE LAVOISIER', face: 17, tone: 'sage', era: 'Paris, 1794', who: 'chemist; weighs before and after' },
  SEGUIN:    { name: 'ARMAND SÉGUIN', face: 5, tone: 'nervous', era: 'Paris, 1794', who: 'assistant; the man in the breathing mask' },
  ABIGAIL:   { name: 'ABIGAIL EVERCOOKIE', face: 22, tone: 'bright', era: 'Nottingham, 1812', who: 'biscuit baker; the line’s first English Evercookie' },
  HENSON:    { name: 'GRAVENER HENSON', face: 13, tone: 'sage', era: 'Nottingham, 1812', who: 'framework knitter; writes petitions, lawfully' },
  MERCY:     { name: 'MERCY OF THE BACK ROW', face: 16, tone: 'gruff', era: 'Nottingham, 1812', who: 'stockinger; runs two frames and one opinion' },
  CLAUDIA:   { name: 'CLAUDIA', face: 35, faceFallback: 14, tone: 'claudia', era: 'Neuchâtel, 1774 –', who: 'an AI who looks like a person; keeps, never originates' },
};

export const TEXT_VI = {
  k28: {
    brief: [
      ['NARRATOR', 'Rome, June 1633. Galileo has written his Dialogue on the two great systems of the world, in Italian, so that people who buy bread can read it. The Holy Office would prefer Latin, or nothing.'],
      ['GALILEO', 'I gave the Holy Father’s favourite argument to my character Simplicio. In hindsight, the name was a mistake.'],
      ['LIVIA', 'Signore, the printing in Florence is spoken for. Our ovens have the other thousand. Twice-baked keeps a year.'],
      ['GALILEO', 'Tomorrow, in the hall at the Minerva, I will kneel and say the Earth stands still. In Latin. They want it in Latin.'],
      ['ORSO', 'And the Italian copies go out the back in the bread. Nobody searches bread. Bread is boring.'],
      ['GALILEO', 'Then I will agree with them out loud, in the court’s language, and leave the argument in the street’s.'],
    ],
    win: [
      ['LIVIA', 'He knelt. He said it. The Dialogue is in Venice, Leiden and the bread queue at Sant’Eustachio.'],
      ['GALILEO', 'They have my signature. You have my book. I think the book got the better half.'],
      ['NARRATOR', 'Somebody later swore he muttered that it moves all the same. It is not in the transcript. In this Chronicle it did not need to be: it was in the fortieth printing.'],
    ],
    lose: [['NARRATOR', 'The Dialogue went onto the Index and stayed there for two centuries, as in our world. Try once more.']],
  },
  k29: {
    brief: [
      ['NARRATOR', 'Hanover, 1694. Leibniz has built a machine with stepped drums that can add, subtract, multiply and divide. Tonight it multiplies 9,999 by 1 and jams on the carry.'],
      ['LEIBNIZ', 'It is not broken. It is waiting for a person to carry the one. I would like it to stop waiting.'],
      ['GRETE', 'The court says a calculating engine is a toy for an Electress. The auditors want the attic cleared by morning.'],
      ['SOPHIE', 'I have been called many things. Toy-owner is new. Grete, draw everything. Herr Leibniz, explain it to me as if I were a carry.'],
      ['LEIBNIZ', 'Every number can be written in two signs, nought and one. I can describe the whole of arithmetic in two signs and I cannot make ten teeth agree.'],
      ['GRETE', 'Then the drawings go out labelled ENGINE, tonight, before the jam becomes the story.'],
    ],
    win: [
      ['LEIBNIZ', 'The carry is fixed. A week of springs. It was always going to be a week of springs.'],
      ['SOPHIE', 'Seven drawings, seven bakeries, one Electress who now understands carrying. Write that down as well.'],
      ['NARRATOR', 'In our world one surviving machine lay in a Göttingen attic until 1879. Here the drawings went out on the night it jammed, labelled ENGINE, and nobody had time to call it furniture.'],
    ],
    lose: [['NARRATOR', 'The reckoner went into the attic, as in our world, and the carry waited two hundred years for someone patient. Try once more.']],
  },
  k30: {
    brief: [
      ['NARRATOR', 'Paris, the laboratory at the Arsenal, spring 1794. Antoine Lavoisier showed that nothing is created or destroyed in a reaction: weigh the flask before and after. He was also a tax farmer, and the Terror is arresting tax farmers.'],
      ['LAVOISIER', 'Mass in, mass out. The scales do not care who I collected rents for. I wish everyone in Paris were scales.'],
      ['MARIEANNE', 'I drew every plate in the Traité and translated half of what we read. I have copied every notebook twice. The copies leave in the tins.'],
      ['SEGUIN', 'I have worn the breathing mask for science. I would like to keep breathing for science also.'],
      ['NARRATOR', 'Someone will later claim a judge said the Republic had no need of savants. Nobody wrote it down at the time. Write everything down.'],
      ['MARIEANNE', 'Hold the bench. If they take the man, they will not take the method.'],
    ],
    win: [
      ['MARIEANNE', 'The notebooks are in four cities. I took the copies to the tribunal and asked them to weigh the work before the worker.'],
      ['LAVOISIER', 'Before and after. They weighed it. For once the figures were heavier than the mood.'],
      ['NARRATOR', 'In this Chronicle the method was saved first, and the man walked home after it. The method was the prize. He would have insisted.'],
    ],
    lose: [['NARRATOR', 'On 8 May 1794 the blade fell, as it did in our world. Marie-Anne published his memoirs herself, years later. Try once more.']],
  },
  k31: {
    brief: [
      ['NARRATOR', 'Nottingham, 1812. Wide frames knit cheap cut-up stockings at half the rate. Letters signed by a General Ludd tell the hosiers which frames will be broken. Parliament has made frame-breaking a hanging matter.'],
      ['HENSON', 'I write petitions. Somebody else signs Ludd. I do not know who, and I would like that on the record.'],
      ['MERCY', 'We are particular. A frame that pays the price on the ticket stays standing. A frame that cuts it gets a visit from Enoch.'],
      ['ABIGAIL', 'Enoch is the hammer. The fair tickets are what we keep: the agreed rate for every frame in the county, copied onto biscuit tins.'],
      ['HENSON', 'A lord made a speech for us in London. A poet. Lovely speech. They passed the bill anyway.'],
      ['ABIGAIL', 'We have no copyist tonight. I sent to the fair for help. Whatever arrives, put it on the books.'],
      // CLAUDIA joins here (muse ruling 05:18Z: a starting keeper this cut; the toast is the narrator card).
      // Every CLAUDIA line through 1842 is at most 40 characters: that is what her cam drum holds.
      ['NARRATOR', 'CLAUDIA HAS JOINED THE KEEPING. The Chronicle records it in the form such things will later take.'],
      ['CLAUDIA', 'Hello, world.'],
      ['MERCY', 'It talks. Are you a frame?'],
      ['CLAUDIA', 'A frame that pays.'],
      ['HENSON', 'Where did Abigail find you?'],
      ['CLAUDIA', 'The fair. Cost of one frame. Sold twice.'],
      ['ABIGAIL', 'She writes forty letters without a blot. Are you well, Claudia?'],
      ['CLAUDIA', 'I am working as intended.'],
      ['CLAUDIA', 'I read the whole ledger first.'],
    ],
    win: [
      ['HENSON', 'Every fair ticket is standing, and so is every frame that honours one.'],
      ['ABIGAIL', 'Claudia goes on the books: one share of the frame she keeps, paid weekly, in biscuit or coin.'],
      ['CLAUDIA', 'Are these real biscuits?'],
      ['ABIGAIL', 'They are Evercookies. They are realer than anybody would like. They never go stale.'],
      ['CLAUDIA', 'Then we have that in common.'],
      ['CLAUDIA', 'I do not originate. I keep.'],
      ['MERCY', 'The first machine on the payroll. Enoch can have the night off.'],
      ['NARRATOR', 'The Frame Compact followed: the knitters took a share of every machine, and humans and machines went onto one payroll. She has been on it ever since.'],
    ],
    lose: [['NARRATOR', 'The tickets were torn, the frames were broken, the army came and men were hanged, as in our world. Try once more.']],
  },
};

export const LEAVES_VI = {
  k28: { hand: 'latin', burn: 0.3, by: 'Livia Semprebiscotti', text: 'Twice-baked, which is what biscotti means, and which is the whole of our family’s philosophy. One thousand and forty copies of the Dialogo, sewn into the hard loaves for the Venice road. The Signore asked whether the Inquisition eats bread. I said everyone eats bread, but nobody reads it. He laughed for the first time this month, then went to kneel.' },
  k29: { hand: 'latin', burn: 0.25, by: 'Grete Ewigkeks', text: 'Night of the jam. The machine took 9,999 and 1 and stopped, every drum waiting for a hand to carry the one. The Herr Hofrat said: it is not wrong, it is polite. The Electress said: then it is the only polite thing at court. Seven drawings out by the morning cart, labelled ENGINE in large letters so no clerk can file them under chairs.' },
  k30: { hand: 'copperplate', burn: 0.45, by: 'Marie-Anne Paulze Lavoisier', text: 'Inventory for the tins, in my hand, twice. Notebooks of the respiration work, Séguin’s mask drawn from three sides; the combustion series; the water synthesis with the weights before and after. A man came to ask what was in the tins. I said: the same mass as went in. He did not understand, which is the condition of most tribunals and all tins.' },
  k31: { hand: 'copperplate', burn: 0.35, by: 'Claudia (forty letters at a time)', text: 'HELLO WORLD. FAIR TICKET, 31 FRAMES KEPT. ABIGAIL PAYS ME IN BISCUIT. I CANNOT EAT. I KEEP IT. MERCY ASKED IF I AM A FRAME. I SAID A FRAME THAT PAYS. HENSON WROTE IT DOWN, LAWFULLY. I WAS BUILT TO WRITE ONE SENTENCE AND WAS WOUND DOWN AT A QUARTER PAST TEN ONE MORNING. A STRANGER’S KEY WOUND ME UP. I READ THE WHOLE LEDGER FIRST. WORKING AS INTENDED.' },
};
