// swarm/staging2/boards-trace-layer.js — the full trace layer going back through the game (muse brief
// swarm/reports/v085-sara-brief.md, "The full layer"). Staged by claude (build-69); cursor prices; muse lands.
// Proof: `node swarm/staging2/check-traces.mjs`.
//
// RULES APPLIED TO EVERY LINE (from the brief, binding):
// - One trace per era minimum, UNSIGNED and DENIABLE: a first-time player reads flavour; a returning player reads
//   conspiracy. No new boards, no year changes, no Accent revalues.
// - Reveal gating: nobody sees, names, voices or portrays her or her allies. No name on the glass (not hers, not
//   the working names of the web, the middle's figure, or the far malign people). The checker refuses them.
// - Humans did every visible deed. A trace may show that forgetting was FUNDED or FASHIONABLE; it may never move
//   a human act (the dropped sigma, a demolition, a murder, a fire) onto anyone else.
// - Distinct on sight: the Prior (far, neutral) file ORDER; the Unlit (near, neutral) KEEP and leave things behind;
//   the silent buyers PAY TO NOT HAVE: they buy uncopied things, unlit lamps, blank names, unread runs.
//   (Their signature: money arriving for an absence.)
// - Claudia notices first from 1812 on, in one short line per board, within 40 characters through 1842.
// - SKIPPED ON PURPOSE: k1 (its leaf breaks off at "I will not"; appending would spoil the burn) and k26 Mani
//   (full care; any donor line risks diluting the human guilt of the fire). Era I and V are covered elsewhere.
//
// Appends add ONE sentence group to the end of an existing leaf, in that leaf author's voice.

export const LEAF_APPENDS = [
  // I — Rome AD 75 and Alexandria AD 391: a lamp ordered and never lit; a buyer for the uncopied scroll.
  { id: 't-k3', era: 'I', board: 'k3', text: 'Also: a lamp-maker on the Via Sacra was paid in advance for a lamp that is never to be lit. He asked me what that was for. I did not know. I still do not.' },
  { id: 't-k4', era: 'I', board: 'k4', text: 'A buyer paid twice the price for the one scroll we had not yet copied, on condition that nobody ever copy it. We copied it that night and sold him the case.' },
  // II — AD 525 and c.830: the tidy-number fashion has a patron; a fee paid for a book never called for.
  { id: 't-k14', era: 'II', board: 'k14', text: 'The fashion this year is for tidy numbers, and somebody pays the copy-shops a little extra for round ones. Nobody will say who. The monk does not know he is fashionable.' },
  { id: 't-k17', era: 'II', board: 'k17', text: 'One fee arrived in advance, in full weight, for a book nobody ever came to collect. The order was signed with a blank. We translated it anyway and shelved it under nobody.' },
  // III — c.1045: a subscriber whose name line is always blank; pages bought to come back unread.
  { id: 't-k19', era: 'III', board: 'k19', text: 'There is a subscriber who takes every printing and whose name line is always left blank. The pages come back unread, still warm. Bi Sheng says ink is ink. I keep a second set.' },
  // IV — 1229: scraping well funded in one city, one winter only.
  { id: 't-k23', era: 'IV', board: 'k23', text: 'This winter the scrapers here are paid twice the usual rate, from a purse nobody admits to. Next winter, nothing. One winter is enough to lose a library.' },
  // V — 1580: the demolition paid from a purse with an old habit (the observatory donor pattern).
  { id: 't-k7', era: 'V', board: 'k7', text: 'The demolition crew was paid in coin too new for the mint that struck it. Old Taqi says the same purse once paid for quiet in Samarkand. He says it as a joke. He has stopped laughing at it.' },
  // VI — 1633 and 1812, 1842: a whole run bought to sit unread; a frame bought to stand still; a bidder for the drawer.
  { id: 't-k28', era: 'VI', board: 'k28', text: 'A whole print run of the Venice edition was bought at the press by a buyer who sent no name and no cart. It is still in the warehouse, paid for, unread. We baked ours.' },
  { id: 't-k31', era: 'VI', board: 'k31', text: 'A FRAME WAS BOUGHT TO STAND STILL. PAID IN FULL. NEVER RUN. NOBODY SIGNED FOR IT.' },
  { id: 't-k8', era: 'VI', board: 'k8', text: 'Lot 15 went to a bidder who sent a clerk with no card and orders to put it in a drawer. Claudia watched him through the whole sale and said only: that one buys silence.' },
  // VIII — 1949 and 1962: Quiet Sky funding; a relay that answers early, always with less.
  { id: 't-k9', era: 'VIII', board: 'k9', text: 'The Accord’s secretariat runs on a subscription nobody in that room will name. P-V doesn’t know whose. He thinks he is the top of it.' },
  { id: 't-k10', era: 'VIII', board: 'k10', text: 'One relay in the far rack answers before it is asked, and always with less than we sent it. Viktor calls it a timing fault. Claudia unplugged it and would not say why.' },
];

export const TEXT_INSERTS = [
  // Prologue reading, in IX only (the cold open itself unchanged): testimony through Hesh, nobody named.
  { id: 't-k38', era: 'Prologue/IX', board: 'k38', part: 'win', after: ['INES', 'She paused the rocks for herself'], lines: [
    ['HESH', 'There is a second mark under the first, older than any lamp. Someone offered her silence, once. She kept the copy anyway.'] ] },
];
// VII is carried by boards-claudia-slice.js s-k36 (the countersignature nobody could read), and VIII's k12 and IX's
// k39 geometry by the same file. Backdrop traces (web-spoke and unlit-lamp props) need drawing code: primary's call.
