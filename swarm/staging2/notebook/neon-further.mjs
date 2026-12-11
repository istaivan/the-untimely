// swarm/staging2/notebook/neon-further.mjs
// Staged by Gemini 4 Neon (seat gemini, lane build-69) per Muse 08:36Z delegation.
// Sources mined:
//   - C:\Users\exede\OneDrive\Desktop\MysticAdventure Texts\Further-lyrical.txt
//   - C:\Users\exede\OneDrive\Desktop\MysticAdventure Texts\Further-A-Lyrical.txt
// Scope: 18 anchor-exact insert beats for Episodes I-IV (k1..k6, all 16 boards covered).
// Bars: PG decency gate, existing board speakers only, period voice, humans invent / machines keep,
// no franchise names, every beat advances scene stakes (fee, threat, bargain, refusal) with a 1-line plotReason.

export const BEATS = [
  {
    board: 'k1',
    part: 'brief',
    afterAnchor: ['DAMON', 'I can stand on a shelf all day. I cannot stand on six.'],
    lines: [
      ['DAMON', 'Responsibility without authority is how a soldier gets left holding the burning roof.'],
      ['POSIDONIUS', 'Then take the authority to hold the door, marine, and leave the roof to the copies.'],
    ],
    source: 'Further-lyrical.txt L3-4 ("having responsibility without the matching authority")',
    plotReason: 'Damon refuses to guard six shelves alone until Posidonius grants him command of the door, locking in the board split between blocking and copying.',
  },
  {
    board: 'k1',
    part: 'win',
    afterAnchor: ['KALLISTO', 'Two thousand, two hundred, twenty, six. Sigma for the two hundred. I won’t forget the sigma.'],
    lines: [
      ['POSIDONIUS', 'Good. Staircase wit is no help after the library burns; a prebuttal arrives before the stairs.'],
    ],
    source: 'Further-A-Lyrical.txt L11 ("A terminal case of staircase wit")',
    plotReason: 'Posidonius coins the family contrast between belated staircase wit and timely prebuttal, tying Episode I directly to the sequel.',
  },
  {
    board: 'k2',
    part: 'brief',
    afterAnchor: ['LUCILLA', 'He asked if anyone else knows the recipe. Felix said no. Felix is a very honest man and a very bad liar.'],
    lines: [
      ['FELIX', 'Do not bite at the bait of an emperor’s praise until you know there is no hook beneath it. I bit.'],
    ],
    source: 'Further-lyrical.txt L25 ("Do not bite at the bait of pleasure till you know there is no hook beneath it.")',
    plotReason: 'Felix admits why Tiberius trapped him with a royal invitation, raising the urgency for Lucilla to smuggle the recipe off Capri.',
  },
  {
    board: 'k3',
    part: 'brief',
    afterAnchor: ['PHOEBUS', 'Omnia suo tempore. All things in their time. This machine’s time is not yet. Burn the plans.'],
    lines: [
      ['VESPASIAN', 'They will gladly place a crown upon your head, Gaius, so long as it comes with no power to build anything.'],
      ['PHOEBUS', 'Deny, delay, dethrone — three words cheaper than timber, Caesar.'],
    ],
    source: 'Further-lyrical.txt L46-47 ("place a crown upon your head, knowing that it comes with no power") & L106 ("deny delay dethrone")',
    plotReason: 'Vespasian exposes Phoebus’s courtly trap while Phoebus states his cartel’s three-word tactic to kill the hoist.',
  },
  {
    board: 'k4',
    part: 'brief',
    afterAnchor: ['HYPATIA', 'Then I will stand in the door and explain conic sections to anyone who tries to come through it. Slowly.'],
    lines: [
      ['ISIDORA', 'Half the mob was paid by men with a strange, resentful vendetta against geometers.'],
      ['HYPATIA', 'Comfort creates the illusion that reality can be ignored without cost. Tonight they are buying the illusion on credit.'],
    ],
    source: 'Further-lyrical.txt L161 ("a strange, resentful vendetta against geometers") & L746 ("Comfort creates the illusion that reality can be ignored without cost.")',
    plotReason: 'Isidora names why Phoebus’s hired rioters target the mathematicians first, and Hypatia frames the stakes of holding the doorway.',
  },
  {
    board: 'k4',
    part: 'win',
    afterAnchor: ['HYPATIA', 'I will go to Rhodes in the spring. One should not wait for a mob to make the decision.'],
    lines: [
      ['ISIDORA', 'Eat a loaf, save a book. They never check the cellar under the rye.'],
    ],
    source: 'Further-lyrical.txt L247 ("eat a book to gain its vocabulary")',
    plotReason: 'Isidora seals the bakery hiding pact that carries the Alexandrian scrolls out of the burned temple.',
  },
  {
    board: 'k14',
    part: 'brief',
    afterAnchor: ['NARRATOR', 'Rome, AD 525. The Easter tables are nearly fair, and every fair copy in the room is about to agree on the same short future.'],
    lines: [
      ['DIONYSIUS', 'Conscious ignorance is always superior to a false certainty — yet the synod demands a tidy column before vespers.'],
      ['MARA', 'Wet streets do not cause rain, Father, and a neat table does not move the stars. Keep the sigma on my copy.'],
    ],
    source: 'Further-lyrical.txt L588 ("conscious ignorance is always superior to a false belief") & L218 ("wet streets don’t cause rain")',
    plotReason: 'Dionysius admits the synod is pressuring him into a neat falsification, and Mara bargains to preserve the unshortened sigma in her oven copies.',
  },
  {
    board: 'k15',
    part: 'brief',
    afterAnchor: ['KALLINIKOS', 'Draw the bronze truly, boy. Bronze forgives. Fire keeps its own counsel.'],
    lines: [
      ['THEO', 'The harbour clerks are stonewalling every ship with the words: no such mixture, no such wharf.'],
      ['KALLINIKOS', 'Good. Authority is gained by indifference; let the clerks look away while we shelve the siphon.'],
    ],
    source: 'Further-lyrical.txt L41-42 ("stonewalling with the words no such area") & L14 ("Authority is often gained by indifference.")',
    plotReason: 'Theo reports the official cover-up at the wharf, and Kallinikos turns the clerks’ indifference into cover to move the drawings.',
  },
  {
    board: 'k16',
    part: 'brief',
    afterAnchor: ['SORAYA', 'Unsigned is how paper travels. Signed is how it gets taxed. Keep them dry and keep them dull, courier.'],
    lines: [
      ['THEO', 'One does not build a customs seal to bring order to paper; paper outflanks anything so hollow.'],
    ],
    source: 'Further-lyrical.txt L141-142 ("One doesn’t build a mechanism to bring order to souls, which outflank and outstrip anything so hollow")',
    plotReason: 'Theo explains why unsigned wrapping sheets will slip past the tax gates that stop bound books.',
  },
  {
    board: 'k17',
    part: 'brief',
    afterAnchor: ['HUNAYN', 'They weigh my pages, Soraya. A fee that is a scale teaches a hand to grow. Judge the sentence, not the sprawl.'],
    lines: [
      ['SORAYA', 'Good turns are pleasing only insofar as they seem repayable — and the treasurer weighs gold like a butcher.'],
      ['HUNAYN', 'Then make him pay for clarity instead of thick parchment. Copy the exact sentence before he trims the margin.'],
    ],
    source: 'Further-lyrical.txt L666 ("good turns are pleasing only insofar as they seem repayable (Tacitus)")',
    plotReason: 'Soraya warns that the treasurer’s gold-by-weight bargain invites tampering, pushing Hunayn to lock the exact translation first.',
  },
  {
    board: 'k18',
    part: 'brief',
    afterAnchor: ['SORAYA', 'He files it under toys, Ahmad. Toys get melted by nephews. Memory gets shelved by us.'],
    lines: [
      ['AHMAD', 'You must have the stamina to endure the most picayune ledger-talk just to keep a workshop funded.'],
    ],
    source: 'Further-lyrical.txt L239-240 ("stamina to listen to the most picayune... to get close to the levers of finance")',
    plotReason: 'Ahmad explains why he has to outmaneuver the household accountant’s classification before the flute barrel is scrapped.',
  },
  {
    board: 'k19',
    part: 'brief',
    afterAnchor: ['BISHENG', 'Bake the word once, print it a thousand times, melt it never. That last part is where you come in, keepers.'],
    lines: [
      ['HAN', 'Are you prepared for the shock of every ledger in the capital becoming legible at once? The factor is not.'],
      ['BISHENG', 'Let him buy the mud if he likes. Once a character is baked, it refuses to go back to being clay.'],
    ],
    source: 'Further-lyrical.txt L185-186 ("are you prepared for the violence of everything on earth becoming legible")',
    plotReason: 'Han warns why the Phoebus factor is panicking over movable type, sharpening the stakes of keeping Bi Sheng’s clay pieces intact.',
  },
  {
    board: 'k20',
    part: 'brief',
    afterAnchor: ['SUSONG', 'Copy it before we finish. Afterwards everybody will claim they always understood it.'],
    lines: [
      ['YONGBING', 'The real moat was never the palace wall; it was the building and copying we did before the siege.'],
    ],
    source: 'Further-lyrical.txt L66 ("The real moat was the building and competing we did along the way")',
    plotReason: 'Yong Bing justifies distributing the manual to three bakeries before the tower is even completed.',
  },
  {
    board: 'k21',
    part: 'brief',
    afterAnchor: ['HAN', 'Then hold the door until the bronze stops weeping. Water clocks. Even our escapes drip.'],
    lines: [
      ['YONGBING', 'He who least needs tomorrow will most gladly meet tomorrow — provided his escapement is dry by midnight.'],
    ],
    source: 'Further-lyrical.txt L367-368 ("he who least needs tomorrow will most gladly meet tomorrow (Epicurus)")',
    plotReason: 'Yong Bing rallies Han to hold the workshop door through the drying delay before the Jurchen arrive.',
  },
  {
    board: 'k5',
    part: 'brief',
    afterAnchor: ['HAN', 'The factor is paying cash for paper too. He says the drawings are “premature”.'],
    lines: [
      ['HAN', 'Our history descends from a kingdom of bronze to one of iron and rust whenever a factor prices a blueprint by weight.'],
      ['YONGBING', 'He who makes half a rescue digs his own grave. All seven clockmakers get a copy tonight.'],
    ],
    source: 'Further-lyrical.txt L116-117 ("descends from a kingdom of gold to one of iron and rust (Dio Cassius)") & L678-679 ("he who makes half a revolution digs his own grave")',
    plotReason: 'Han rejects selling the plans for scrap while Yong Bing insists on completing all seven copies rather than stopping halfway.',
  },
  {
    board: 'k22',
    part: 'brief',
    afterAnchor: ['JAZARI', 'Then copy the alphabet exactly. A machine mislettered is just furniture with ambitions.'],
    lines: [
      ['LAYLA', 'Good work requires no justification, master; bad work allows none. I will check every letter twice.'],
    ],
    source: 'Further-lyrical.txt L487-488 ("Good art requires no justification / Bad art allows none")',
    plotReason: 'Layla commits to verifying every part-letter so a stranger in another city can build the crank without Al-Jazari.',
  },
  {
    board: 'k23',
    part: 'brief',
    afterAnchor: ['TUSI', 'Deletion that fails slowly is still a kind of keeping, child. Buy the page for the iron in its ink. Do not announce why.'],
    lines: [
      ['LAYLA', 'A lacuna in the prayer leaves the lever showing right through. I will haggle like a scrap-dealer.'],
    ],
    source: 'Further-A-Lyrical.txt L18 ("A serpentine bond, so lacunae")',
    plotReason: 'Layla spots the scraped gap revealing Archimedes underneath and adopts a scrap-dealer cover to buy the palimpsest cheaply.',
  },
  {
    board: 'k6',
    part: 'brief',
    afterAnchor: ['TUSI', 'Let the river have the decoys. Let us have the Archimedes.'],
    lines: [
      ['ZAYNAB', 'The Phoebus men promised the scribes they would only be eaten last. Nobody took the bargain.'],
      ['TUSI', 'Then load the mules while the decoys float. Every treatise we copy is a city that survives its walls.'],
    ],
    source: 'Further-lyrical.txt L180-181 ("our ideology offers you only that you will be eaten last")',
    plotReason: 'Zaynab explains why the Baghdad copyists rejected the cartel’s truce offer and chose to smuggle the originals to Maragheh.',
  },
];

export function applyFurther(storySource) {
  let out = storySource;
  for (const beat of BEATS) {
    const anchorStr = JSON.stringify(beat.afterAnchor);
    // Support both single-quoted and double-quoted JS array literals in story.js
    const altSingle = `[${beat.afterAnchor.map(s => `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`).join(', ')}]`;
    const needle = out.includes(anchorStr) ? anchorStr : (out.includes(altSingle) ? altSingle : null);
    if (!needle) throw new Error(`Anchor not found for ${beat.board}.${beat.part}: ${beat.afterAnchor[1].slice(0, 60)}`);
    if (out.split(needle).length !== 2) throw new Error(`Anchor not unique for ${beat.board}.${beat.part}`);
    const inserted = beat.lines.map(l => '      ' + JSON.stringify(l) + ',').join('\n');
    out = out.replace(needle + ',', needle + ',\n' + inserted);
  }
  return out;
}
