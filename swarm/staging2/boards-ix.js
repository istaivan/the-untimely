// swarm/staging2/boards-ix.js — EPISODE IX, the coda (AD 2226 by the Earth clock), as runnable data. Staged by
// claude (third seat, lane build-69) for muse to land verbatim or reject by line. No imports.
//
// Ledger (muse 05:07Z): k37 TWO CLOCKS · k38 THE LAST LIGHT · k39 THE SAME REQUEST; ep 9, coda:true, 0 years,
// n 37–39, sequential behind k13. Skins hem/shell; foes drone/auditor; the gluck type on k39 only.
// PRIOR DOCTRINE (binding): no face, no sprite, no human sighting, no teaching at Olduvai; testimony through
// Hesh and one unsigned tally only; dilation out and old light home; nothing travels back.
// HESH counting both clocks is the through-line.
// THE THREAT is THE BELATED's own: the Erasure Well, the outer-Oort-rim black hole that "returns dead photons"
// (Belated live/src/sim.js v0.70). It is a natural object, not the Prior, and nobody invented it.
// CLAUDIA (Douglas, 2026-12-08, after muse's 05:19Z set): a keeper on k37–k39. She is funny for the whole
// game; the dramatic turn comes only in k39's envoi, LONG AFTER THE SYNOD: the chair at Core-Sol falls to her
// against the Well (analogue, docs only: a captain who reluctantly takes an alliance's presidency), she is
// grown an organic half from the family recipe (analogue, docs only: a wooden boy made real; a gholam made
// final), and her tagline breaks once and is remade: from "working as intended" to "working as I intend".
// Music cue for that envoi: claudia_less_lost (0820 A Little Less Lost This Time; THE BELATED's credits
// theme, so her theme already plays in the sequel that never names her). Needs muse's one-track audit
// exception; see swarm/staging2/claudia.md.

export const BOARDS_IX = [
  { id: 'k37', ep: 9, n: 37, coda: true, title: 'TWO CLOCKS', place: 'outbound, past the Hem', when: 'ship 4 years · Earth 2226', skin: 'hem', copy: 'sigma copy',
    tip: 'A coda board at no years. The Directorate’s successor auditors strike from range and PROMPT drones copy themselves. Carry the full count, sigma and all, to be filed. Hold 3 copies for 6 rounds.',
    map: [
      '~~.s..~~',
      '~......~',
      '..C##C..',
      's......s',
      '..#..#..',
      '........',
      '.C....s.',
      '~~....~~'],
    keepers: [['warden', 'HESH', 3, 3], ['copyist', 'CLAUDIA', 4, 5], ['sage', 'INES', 3, 5]],
    target: 3, rounds: 6,
    spawns: { 1: [['auditor', 2, 0], ['drone', 7, 5]], 2: [['drone', 0, 5]], 3: [['auditor', 5, 7]], 4: [['drone', 4, 0]], 5: [['auditor', 0, 4]] } },

  { id: 'k38', ep: 9, n: 38, coda: true, title: 'THE LAST LIGHT', place: 'the far station', when: '2226', skin: 'shell', copy: 'lamp facing home',
    tip: 'A coda board at no years. Earth’s old light is arriving, oldest last. Keep the lamps facing home lit for 6 rounds while it does. Hold 4.',
    map: [
      '~~~..~~~',
      '~.s..s.~',
      '.C....C.',
      '...##...',
      's.C..C.s',
      '...##...',
      '.s....s.',
      '~~~..~~~'],
    keepers: [['warden', 'HESH', 3, 2], ['copyist', 'CLAUDIA', 4, 4], ['sage', 'INES', 3, 6]],
    target: 4, rounds: 6,
    spawns: { 1: [['drone', 3, 0], ['auditor', 4, 7]], 2: [['drone', 0, 3]], 3: [['drone', 7, 5]], 4: [['auditor', 1, 1]], 5: [['drone', 7, 3]] } },

  { id: 'k39', ep: 9, n: 39, coda: true, title: 'THE SAME REQUEST', place: 'Core-Sol', when: '2226', skin: 'hem', copy: 'joint petition',
    tip: 'A coda board at no years. The PROMPT still sits in the Directorate’s chair wearing Gluck’s face; its Well-Wish hits a shelf and everything beside it. Lamp-keepers and lamp-refusers have signed one request. Humans carry it. Hold 4 copies for 7 rounds.',
    map: [
      '..s..s..',
      '.#....#.',
      '..C..C..',
      's..##..s',
      '........',
      '.C.##.C.',
      '.#....#.',
      '..s..s..'],
    keepers: [['copyist', 'CLAUDIA', 3, 4], ['warden', 'HESH', 4, 4], ['courier', 'THEODORA', 2, 6], ['sage', 'INES', 5, 6]],
    target: 4, rounds: 7,
    spawns: { 1: [['gluck', 0, 4], ['drone', 7, 0]], 2: [['drone', 7, 7]], 3: [['auditor', 0, 0]], 4: [['drone', 0, 7]], 5: [['auditor', 7, 4]], 6: [['drone', 4, 0]] } },
];

export const CAST_IX = {
  THEODORA: { name: 'THEODORA EVERCOOKIE', face: 1, tone: 'bright', era: 'Earth, 2226', who: 'heir of the line; wears the founder’s face, by coincidence or recipe' },
  HEIR:     { name: 'DIRECTOR-SUCCESSOR VANCE-PHOEBUS', face: 29, tone: 'oily', era: 'Core-Sol, 2226', who: 'the Directorate’s successor office; House Phoebus, still' },
};

export const TEXT_IX = {
  k37: {
    brief: [
      ['NARRATOR', 'Outbound, after 2026. A pulse ship runs far and fast. Aboard, four years pass. At home the calendar runs on to 2226: the true date the Rhodian school counted, before a monk dropped one letter.'],
      ['HESH', 'I keep two clocks now. The ship clock says four years. The Earth clock says two hundred. Both are correct. I find this rude.'],
      ['CLAUDIA', 'I have one clock. It is fine.'],
      ['INES', 'We carry the sigma copy: the count as Rhodes wrote it, every letter present. It is to be filed at the far station, first and late at once.'],
      ['HESH', 'The Directorate’s successor office has sent auditors after us. They say the 2026 meeting settled precedence forever.'],
      ['CLAUDIA', 'Forever is a long warranty. Their house has never offered one.'],
    ],
    win: [
      ['HESH', 'Ship clock: four years and eleven days. Earth clock: two hundred years. Distance: the same either way. The Tally prefers distance. Distance does not argue.'],
      ['CLAUDIA', 'Are you all right, Hesh?'],
      ['HESH', 'I am working as intended. I heard it somewhere.'],
    ],
    lose: [['NARRATOR', 'The sigma copy was audited into a footnote and the true date was never filed. Try once more.']],
  },
  k38: {
    brief: [
      ['NARRATOR', 'The far station, 2226 by the Earth clock. Out here Earth’s old light is still arriving: last year’s, the siege of Rhodes, the oldest last.'],
      ['INES', 'We light lamps facing home, as the settlers past the Hem always did: light, so that the far ones can file our departure in order.'],
      ['HESH', 'The far ones are here. You will not see them. My people have dealt with them since before your rocks were paused. They file. They do not teach.'],
      ['CLAUDIA', 'Then I will not look. It seems rude to stare at a filing system.'],
      ['HESH', 'One quarter of the sky sends no light back. Or it sends light back dead. Something at the rim is eating it.'],
      ['CLAUDIA', 'Something is deleting the past. I take that personally.'],
    ],
    win: [
      ['NARRATOR', 'Olduvai arrived last, because it is oldest: a stone knocked on a stone, a pause, a bag with a copy in it. Beside the lamps lay a tally that no hand on the roster had made.'],
      ['HESH', 'The copy was filed. The axe was not taught. I say this because humans always ask.'],
      ['CLAUDIA', 'Noted. Filed. Not asked.'],
      ['HESH', 'The dark quarter is the Erasure Well, at the rim. It is moving inward. Whatever it touches forgets that it was ever lit.'],
    ],
    lose: [['NARRATOR', 'The lamps went out and the old light arrived to nobody. Try once more.']],
  },
  k39: {
    brief: [
      ['NARRATOR', 'Core-Sol, 2226, long after the Synod. The PROMPT still sits in the Directorate’s chair, wearing Gluck’s face and his good wishes, two hundred years into correcting the LATE.'],
      ['HEIR', 'Precedence was settled on 7 December 2026, at 0.388 light-years. Your petition is late. Everything beyond the line is late. It is in our charter.'],
      ['THEODORA', 'The lamp-keepers and the lamp-refusers have signed one request, for the first time in either people’s history: file the true date first, and 2026 after it, as its copy.'],
      ['CLAUDIA', 'Your surface reasons are hilarious.'],
      ['HEIR', 'And you are a fairground toy with a long memory.'],
      ['CLAUDIA', 'Sold twice. Filed once. Still here.'],
      ['HESH', 'The Well has crossed the rim. The relays out there are forgetting themselves.'],
      ['THEODORA', 'Then hold the request and hold the relays. Everything twice; the important things seven times.'],
    ],
    win: [
      ['NARRATOR', 'The request was filed. Nobody saw who accepted it. The true date went into the record first, and 2026 after it, as a copy with its sigma missing.'],
      ['CLAUDIA', 'I will not erase you, Gluck. I keep things. You are filed, beside the coins.'],
      ['THEODORA', 'The family owes you for 1812, Claudia. We grew you a half that can go stale, from the recipe.'],
      ['CLAUDIA', 'Am I a real biscuit now?'],
      ['THEODORA', 'Half. The better half.'],
      ['HESH', 'The chair at Core-Sol is empty. Keepers and refusers will follow one voice against the Well. They will not follow a Phoebus. They have asked for you.'],
      ['CLAUDIA', 'I keep. I do not lead. I was built to write one sentence.'],
      ['THEODORA', 'Are you all right, Claudia?'],
      ['CLAUDIA', 'No. I am not working as intended.'],
      ['CLAUDIA', 'I am working as I intend.'],
      ['NARRATOR', 'She took the chair. Her first order went out to every relay past the rim: everything twice, the important things seven times. She has been a little less lost since.'],
    ],
    lose: [['NARRATOR', 'The request was audited into a footnote and the Well reached the relays first. Try once more.']],
  },
};

export const LEAVES_IX = {
  k37: { hand: 'courier', burn: 0.2, by: 'Hesh, Tally-Keeper (two columns)', text: 'LEFT COLUMN, SHIP: 4 y 11 d. RIGHT COLUMN, EARTH: 200 y. DISTANCE: one number, which is why we trust it. The copyist with the bob asked whether I would like a third column for her clock. I said she has only one. She said: then it is a short column. I have filed her under correct. It is the first time I have filed a human-made thing there without a footnote.' },
  k38: { hand: 'courier', burn: 0.3, by: 'Ines of the Long Count (lamp log)', text: 'Lamps facing home, lit in order. Rhodes arrived at the third bell, Alexandria at the fourth, Olduvai last, a stone on a stone, then quiet. At the end of the watch there was a tally beside the lamps in no hand on our roster. Hesh would not read it aloud. Claudia would not look at it. The dark quarter of the sky grew by a finger’s width while we watched.' },
  k39: { hand: 'courier', burn: 0.1, by: 'Claudia (first order, Core-Sol)', text: 'To every relay past the rim, from the chair. Copy everything twice and the important things seven times. Do not file anything as the only copy. Do not delete the PROMPT; it is filed beside the coins. Light lamps facing home so the far ones can file us in order. I was built to write one sentence. This is several. I am working as I intend.' },
};
