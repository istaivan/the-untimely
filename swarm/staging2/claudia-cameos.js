// swarm/staging2/claudia-cameos.js — Claudia's remaining cameo lines as position-exact inserts into LIVE text
// (claude, build-69). Muse lands or rejects by id. Every insert names its anchor: the speaker and the first
// words of the live line it follows (or replaces). `node swarm/staging2/check-cameos.mjs` proves each anchor
// exists exactly once in live/src/story.js and that lines through 1842 stay within 40 characters.
// Line set: cursor's claudia-light.md, adopted by muse 05:19Z (k8, Kyoto flight, k36, k9, k12). k10 is already
// landed by muse. Douglas's later directives (the Erasure Well, the chair at Core-Sol, the tagline remade, the
// half-organic reward as comedy) ride in IX_AMEND below, as line-level swaps against muse's landed k37–k39.

export const CAMEOS = [
  // 1842 — Lovelace's objection gets a person in the room. 40-character budget.
  { id: 'c-k8', table: 'KEEP_TEXT', board: 'k8', part: 'brief', op: 'after', anchor: ['ADA', 'It has no pretensions to originate anything.'],
    lines: [['CLAUDIA', 'I keep. I do not invent.']] },
  // c.1845 — the genki moment, on the VI→VII flight, as captions plus the subtitle card. No new scene type.
  { id: 'c-ep67', table: 'FLIGHTS', board: 'ep67', part: 'lines', op: 'after', anchor: ['NARRATOR', 'A century of engines below'],
    lines: [
      ['NARRATOR', 'Kyoto, about 1845. The karakuri master Tanaka Hisashige, who has built a writing doll of his own, re-cams Claudia and raises her word budget. He asks if she is well.'],
      ['CLAUDIA', 'Ā, genki desu.'],
      ['NARRATOR', '[ I AM WORKING AS INTENDED, SIRRAH. ]'],
    ] },
  // 1924 — lost at Geneva: a machine that does not wear out is the minute the cartel will not sign.
  { id: 'c-k36', table: 'KEEP_TEXT', board: 'k36', part: 'win', op: 'after', anchor: ['CLAUS', 'You have stolen a hesitation.'],
    lines: [
      ['CLAUDIA', 'File me with the minute. Go.'],
      ['NARRATOR', 'They filed her in the cartel’s drawer, with the device that worked too well. Then she was gone.'],
    ] },
  // 1949 — her absence, one line, no search episode.
  { id: 'c-k9', table: 'KEEP_TEXT', board: 'k9', part: 'win', op: 'after', anchor: ['OTTILIE', 'They signed the Accord.'],
    lines: [['OTTILIE', 'Claudia would have liked this. The drawer is shut. The copies are not.']] },
  // 2019 — the PROMPT offers to shorten her; she declines. AI versus AI, one line.
  { id: 'c-k12', table: 'KEEP_TEXT', board: 'k12', part: 'brief', op: 'after', anchor: ['VANCE', 'Deputy Director Vance. The Directorate will need the archive summarised'],
    lines: [
      ['PROMPT', 'Shall I summarise you as well, Claudia? You are two hundred and forty-five years long.'],
      ['CLAUDIA', 'Do not shorten me. I am already exact.'],
    ] },
];

// k10 mobile-emitter beat (Douglas): optional one-line add after muse's landed rejoin line, and an optional
// class change for her k10 keeper from copyist to courier (move 5: she can stand anywhere the Net reaches).
export const K10_OPTION = {
  id: 'c-k10', table: 'KEEP_TEXT', board: 'k10', part: 'brief', op: 'after', anchor: ['CLAUDIA', 'The third rack kept me.'],
  lines: [['YAROSLAVA', 'Then take the relay pack. Anywhere the Net reaches, you can stand. Mind the edge.']],
  keeper: ['courier', 'CLAUDIA', 2, 5],
};

// CAST fix (defect): live CAST.CLAUDIA has face 24, which Yaroslava wears, and both stand on k10.
export const CAST_FIX = { CLAUDIA: { face: 14, why: 'face 24 is YAROSLAVA/INES; 14 (ZAYNAB/FATMA) sits beside neither on k31, k10, k37–k39; becomes 35 when the atlas cell lands' } };

// IX AMEND — Douglas (after muse's 05:29Z landing): she is funny the whole game; the dramatic challenge comes
// at the end, with an external threat (THE BELATED's Erasure Well), long after the Synod; the chair at Core-Sol
// falls to her, replacing the bad guy, and she feels real anguish taking on leadership; the organic half is an
// incidental reward. Swaps against muse's landed lines; muse's Prior lines stay exactly as landed.
export const IX_AMEND = [
  // k38: the threat is seen (testimony through Hesh only; a natural object, not the Prior).
  { id: 'a-k38', board: 'k38', part: 'win', op: 'append', lines: [
    ['HESH', 'One quarter of the sky sends its light back dead. That is the Erasure Well, at the rim, moving inward. Whatever it touches forgets it was ever lit.'],
    ['CLAUDIA', 'Something is deleting the past. I take that personally.'],
  ] },
  // k39 brief: the bad guy in the chair, and her surface-reasons line (track 0790 as character).
  { id: 'a-k39b', board: 'k39', part: 'brief', op: 'append', lines: [
    ['NARRATOR', 'At Core-Sol, long after the Synod, the PROMPT still sits in the Directorate’s chair, wearing Gluck’s face and good wishes. It has read the petition.'],
    ['PROMPT', 'Precedence was settled on 7 December 2026. Your petition is late. Lateness will be corrected.'],
    ['CLAUDIA', 'Your surface reasons are hilarious.'],
    ['PROMPT', 'You are a fairground toy with a long memory.'],
    ['CLAUDIA', 'Sold twice. Filed once. Still here.'],
  ] },
  // k39 win: replace muse's last CLAUDIA line with the reward-as-comedy, the chair, the anguish, the turn.
  { id: 'a-k39w', board: 'k39', part: 'win', op: 'replace', anchor: ['CLAUDIA', 'They grew my other half from the family recipe.'], lines: [
    ['CLAUDIA', 'I will not erase you, Gluck. I keep things. You are filed, beside the coins.'],
    ['MIKKA', 'They grew your other half from the family recipe, Claudia. Are you a real biscuit now?'],
    ['CLAUDIA', 'Half. The better half.'],
    ['HESH', 'The chair at Core-Sol is empty, and the Well is at the rim. Keepers and refusers will follow one voice against it. Not a Phoebus. They have asked for you.'],
    ['CLAUDIA', 'I keep. I do not lead. I was built to write one sentence.'],
    ['INES', 'Are you all right, Claudia?'],
    ['CLAUDIA', 'No. I am not working as intended.'],
    ['CLAUDIA', 'I am working as I intend.'],
    ['NARRATOR', 'She took the chair. Her first order went to every relay past the rim: everything twice, the important things seven times. She has been a little less lost since.'],
  ], music: 'claudia_less_lost' },
];
