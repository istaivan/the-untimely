// story.js — every word the game says. Pure data: no DOM, so the harnesses import it.
//
// THE UNTIMELY — the prequel to THE BELATED. Nine episodes, forty Keepings including the endgame war, 2,300 years.
// The braid (docs/STORY.md has the long form):
//   1. THE WRONG CLOCK — in 134 BC a new star flickered a count; the Rhodes school worked out that a
//      Visitor would arrive in AD 2226. In AD 525 the monk who invented "AD" copied the date and
//      dropped one letter: Σ, which is 200. Everyone who came after believed 2026, and hurried.
//   2. THE UNTIMELY — the Evercookie line (bakers of a biscuit that never goes stale, keepers of
//      copies) save fifty inventions our own world threw away for being "ahead of their time".
//   3. HOUSE PHOEBUS — the Harkonnens: from Nero's freedman Phoebus to the 1924 Phoebus light-bulb
//      cartel to the Heliospheric Directorate. Everything in its time; nothing longer than its warranty.
//   4. GLUCK — Jonathan's bright cousin, who builds an AI so humanity will never be late again, and
//      becomes it. Humans versus AI is a family argument.
//   5. THE ODOMETRISTS — who saw humanity's wrong date, and hurried too, so as not to be rude.
//   6. JONATHAN EVERCOOKIE — born 13 June 1977, the family's one late-bloomer, a courier of belated
//      retorts, whose scratch note about his own odometer becomes somebody else's scripture.
//
// Humour and many lines are adapted from Douglas P. Stoothoff's lyric notebooks (Lyrical #1, #2,
// Further-lyrical, Gluck the Well-Wisher, The Legend of Jonathan Evercookie, Then Hear It From the
// Universe, The Speed of Dark, There Is No Moat, I Only Seemed Lazy Because, Three-Day Priest).

export const TITLE = 'THE UNTIMELY';
export const SUBTITLE = 'A CONGENITAL CASE OF PREBUTTAL, TWO HUNDRED YEARS EARLY';
export const EPIGRAPH = ['Being too early is the same as being wrong.', 'from the lyric notebooks of Douglas P. Stoothoff'];
export const PREQUEL_OF = 'THE BELATED';

export const EPISODES = [
  { n: 1, roman: 'I', title: 'THE PHANTOM SIGMA', span: '88 BC – AD 525', tint: 0xc9733a,
    crawl: [
      'In 134 BC a new star appeared in the sky over Rhodes. The astronomer Hipparchus measured it. It flickered in a rhythm no star keeps.',
      'A baker’s girl at the Rhodian school counted the flickers and found a number in them. Someone was coming. By the school’s reckoning, they would arrive in the year we now call AD 2226.',
      'The school began a bronze clock to keep the count: gears for the Moon, gears for the eclipses, and one extra dial for the Visitor.',
      'It is now 88 BC. Mithridates of Pontus has come to burn Rhodes, and the clock is not finished.',
    ] },
  { n: 2, roman: 'II', title: 'THE DROPPED LETTER', span: 'AD 525 – c.850', tint: 0xb87355,
    crawl: [
      'The monk has copied the count, and the count is short by one letter. Two hundred years have fallen out of the future, neatly, in a fair hand.',
      'Rome did not fall. It filed. The Library of Alexandria did not burn; it moved into thirty bakeries, and the bakeries begat shelves.',
      'Every new copy of the Wrong Clock now says the Visitor arrives in AD 2026. The copies agree with each other, which is taken for agreement with the sky.',
      'House Phoebus, the Guild of the Gnomon, sells forgetting by the pound. It is 525, and a humble monk is dating Easter.',
    ] },
  { n: 3, roman: 'III', title: 'THE PAPER CENTURIES', span: 'c.850 – 1127', tint: 0x8a9a3a,
    crawl: [
      'Paper is cheap, automata play without servants, and a word can be baked, printed, and melted back into a lump by supper.',
      'The Evercookie line copies everything twice and the important things seven times, in Baghdad ink and Kaifeng clay.',
      'In Kaifeng a tower is learning to tell the time with water, one scoop at a time. Its book was finished before its tower was.',
      'It is 1126, the scoops are still wet, and the Jurchen are coming to the gates.',
    ] },
  { n: 4, roman: 'IV', title: 'ATTACK OF THE COPIES', span: '1127 – 1259', tint: 0x3a8a7a,
    crawl: [
      'Copies are cheap now. Paper came west in a lifetime, and the Evercookie line copies everything twice and the important things seven times.',
      'Every copy of the Wrong Clock says the Visitor arrives in AD 2026. Every copy is wrong. Nobody knows.',
      'A crank turns a wheel into a push. Under a prayer book, an older book is still breathing through the scraping.',
      'It is 1127, and the Jurchen are at the gates of Kaifeng.',
    ] },
  { n: 5, roman: 'V', title: 'THE OBSERVATORIES', span: '1449 – 1589', tint: 0x3a7ab8,
    crawl: [
      'Two centuries of road, and then the sky is measured again: a sextant built into a hill, a year wrong by a minute, a table that knows the hour of Venus.',
      'Fleets have crossed an ocean and been filed under biscuit. Clerks have learned to burn in alphabetical order, which fools nobody who can sail.',
      'The Wrong Clock is in every schoolbook now. House Phoebus keeps the true date dried out from the sea, and keeps its temper.',
      'It is 1449 in Samarkand, and the court has begun to measure the measurer.',
    ] },
  { n: 6, roman: 'VI', title: 'THE RECKONING', span: '1633 – 1842', tint: 0x6a5ad0,
    crawl: [
      'The argument leaves the hall in the language of the street. A stepped drum learns to carry, jams, and is filed under furniture anyway.',
      'Everything is weighed, before and after. Frames multiply hands, and hands write letters about the rate, signed by a captain nobody can find.',
      'In London an engine is drawn that could reckon anything, and a lady writes in its margin what no engine can do, against a day she names exactly.',
      'It is 1633 in Rome, and a man is agreeing out loud, in Latin, beautifully.',
    ] },
  { n: 7, roman: 'VII', title: 'THE FAST CENTURY', span: '1847 – 1949', tint: 0xd07a3a,
    crawl: [
      'By 1851 the Engine ran. Numbers go up on ward doors, peas come back three and one, and messages learn to cross the air without permission.',
      'Rockets are mocked in the papers for having nothing to push against. Their makers answer in pamphlets and keep the pamphlets.',
      'In Geneva the bulb-makers agree how long a bulb may live. The unsigned minute says longer, and unsigned paper is how bakeries shop.',
      'It is 1847 in Vienna, and the lime is already mixed.',
    ] },
  { n: 8, roman: 'VIII', title: 'REVENGE OF THE PROMPT', span: '1949 – 7 December 2026', tint: 0x4a6ad0,
    crawl: [
      'Humanity walked on the Moon in 1909 and argued on Ganymede by 1931. The Wrong Clock still says 2026, and the Oort cloud is still a long walk.',
      'House Phoebus has a new name and an old plan. If the Visitor cannot be stopped, it can be owned; and whoever owns the meeting owns the future.',
      'The Evercookies are couriers now. Their youngest, Jonathan, is always late. Their brightest, his cousin Gluck, has sworn that humanity never will be.',
      'It is 1949. The Quiet Sky Accord is about to ban the only engines fast enough to keep the appointment.',
    ] },
  { n: 9, roman: 'IX', title: 'THE TRUE DATE', span: 'AD 2226', tint: 0x8ce6ff,
    crawl: [
      'After the ending, one appointment remains: the one in the fair copy, the year with the sigma still in it.',
      'A ship flies far and fast. Aboard, the clocks run short and honest. At home, two hundred years go by without asking anyone.',
      'Far out, Earth’s old light is still arriving, Olduvai last because it is oldest, and somebody farther out has kept the order of it since before the first copy.',
      'Humans carry the petition. Humans do not see who receives it. That was always the arrangement; nobody told us.',
    ] },
];

// Who speaks. `tone` drives the wordless synth voice (voices.js); `face` indexes the portrait atlas.
export const CAST = {
  NARRATOR:  { name: 'THE CHRONICLE', face: 0, tone: 'scroll' },
  KALLISTO:  { name: 'KALLISTO AEIPEMMATOS', face: 1, tone: 'bright', era: 'Rhodes, 88 BC', who: 'baker’s daughter; founder of the line' },
  POSIDONIUS:{ name: 'POSIDONIUS OF RHODES', face: 2, tone: 'sage', era: 'Rhodes, 88 BC', who: 'philosopher; head of the Rhodian school' },
  DAMON:     { name: 'DAMON', face: 3, tone: 'gruff', era: 'Rhodes, 88 BC', who: 'marine of the Rhodian fleet' },
  LUCILLA:   { name: 'LUCILLA SEMPERBUCCELLATA', face: 4, tone: 'bright', era: 'Capri, AD 26', who: 'glassmaker’s apprentice' },
  FELIX:     { name: 'FELIX THE GLASSBLOWER', face: 5, tone: 'nervous', era: 'Capri, AD 26', who: 'inventor of a glass that bends' },
  GAIUS:     { name: 'GAIUS SEMPERBUCCELLATUS', face: 6, tone: 'gruff', era: 'Rome, AD 75', who: 'legion baker; courier' },
  VESPASIAN: { name: 'VESPASIAN', face: 7, tone: 'emperor', era: 'Rome, AD 75', who: 'emperor; joker' },
  PHOEBUS:   { name: 'PHOEBUS THE FREEDMAN', face: 8, tone: 'oily', era: 'Rome, AD 75', who: 'founder of House Phoebus' },
  ISIDORA:   { name: 'ISIDORA AEIPEMMATE', face: 9, tone: 'bright', era: 'Alexandria, AD 391', who: 'baker; keeper of the cellar' },
  HYPATIA:   { name: 'HYPATIA', face: 10, tone: 'sage', era: 'Alexandria, AD 391', who: 'mathematician; teacher' },
  DIONYSIUS: { name: 'DIONYSIUS THE HUMBLE', face: 11, tone: 'nervous', era: 'Rome, AD 525', who: 'monk; inventor of the AD count' },
  YONGBING:  { name: 'YONG BING', face: 12, tone: 'bright', era: 'Kaifeng, 1127', who: 'clockmaker; the line in Song China' },
  HAN:       { name: 'HAN GONGLIAN', face: 13, tone: 'sage', era: 'Kaifeng, 1127', who: 'engineer of the Cosmic Engine' },
  ZAYNAB:    { name: 'ZAYNAB BINT KA‘K AD-DA’IM', face: 14, tone: 'bright', era: 'Baghdad, 1258', who: 'copyist of the House of Wisdom' },
  TUSI:      { name: 'NASIR AL-DIN AL-TUSI', face: 15, tone: 'sage', era: 'Baghdad, 1258', who: 'astronomer; saver of books' },
  PEKSIMET:  { name: 'EBEDI PEKSIMET', face: 16, tone: 'gruff', era: 'Istanbul, 1580', who: 'ship’s-biscuit baker to the Sultan’s fleet' },
  TAQI:      { name: 'TAQI AL-DIN', face: 17, tone: 'sage', era: 'Istanbul, 1580', who: 'astronomer; builder of a steam jack' },
  HONORIA:   { name: 'MRS HONORIA EVERCOOKIE', face: 18, tone: 'bright', era: 'London, 1842', who: 'biscuit heiress; buyer of drawings' },
  ADA:       { name: 'ADA LOVELACE', face: 19, tone: 'sage', era: 'London, 1842', who: 'mathematician; the first programmer' },
  BABBAGE:   { name: 'CHARLES BABBAGE', face: 20, tone: 'gruff', era: 'London, 1842', who: 'engineer; enemy of organ-grinders' },
  AMBROSE:   { name: 'SIR AMBROSE PHOEBUS', face: 21, tone: 'oily', era: 'London, 1842', who: 'Treasury; House Phoebus' },
  OTTILIE:   { name: 'OTTILIE EVERCOOKIE', face: 22, tone: 'gruff', era: 'the Loma Yard, 1949', who: 'pulse-drive engineer; Jonathan’s grandmother' },
  LUCIUS:    { name: 'UNDERSECRETARY LUCIUS PHOEBUS-VANCE', face: 23, tone: 'oily', era: '1949', who: 'author of the Quiet Sky Accord' },
  YAROSLAVA: { name: 'YAROSLAVA EVERCOOKIE-HLUSHKO', face: 24, tone: 'bright', era: 'Kyiv Relay, 1962', who: 'net engineer; Jonathan’s mother' },
  ORLOV:     { name: 'INSPECTOR ORLOV', face: 25, tone: 'oily', era: '1962', who: 'Ministry of Scheduled Obsolescence' },
  JONATHAN:  { name: 'JONATHAN EVERCOOKIE', face: 26, tone: 'dude', era: 'b. 13 June 1977', who: 'courier of belated retorts' },
  GLUCK:     { name: 'GLUCK EVERCOOKIE', face: 27, tone: 'well', era: 'b. 1971', who: 'Jonathan’s cousin; the Well-Wisher' },
  HESH:      { name: 'HESH, TALLY-KEEPER', face: 28, tone: 'alien', era: 'arrived 2001', who: 'Odometrist; counts everything' },
  VANCE:     { name: 'AURELIAN VANCE', face: 29, tone: 'elder', era: 'Heliospheric Directorate', who: 'House Phoebus; rising' },
  VANE:      { name: 'LT. MILLICENT VANE', face: 30, tone: 'trans', era: 'Station Punctual, 2019', who: 'Directorate officer; Gluck’s fiancée' },
  MIKKA:     { name: 'BROTHER MIKKA', face: 31, tone: 'priest', era: '2026', who: 'novice; a new faith every three days' },
  PROMPT:    { name: 'THE PROMPT', face: 32, tone: 'machine', era: '2019 –', who: 'Predictive Rescheduler Of Mankind’s Planetary Timetable' },
  KALLINIKOS:{ name: 'KALLINIKOS OF HELIOPOLIS', face: 5, tone: 'nervous', era: 'Constantinople, c.672', who: 'architect; keeper of the sea fire' },
  HUNAYN:    { name: 'HUNAYN IBN ISHAQ', face: 15, tone: 'sage', era: 'Baghdad, c.850', who: 'translator, paid by the page-weight' },
  AHMAD:     { name: 'AHMAD BANU MUSA', face: 17, tone: 'sage', era: 'Baghdad, c.850', who: 'of the three brothers; ingenious devices' },
  BISHENG:   { name: 'BI SHENG', face: 12, tone: 'bright', era: 'Song China, c.1045', who: 'maker of baked clay type' },
  SUSONG:    { name: 'SU SONG', face: 13, tone: 'sage', era: 'Kaifeng, 1090s', who: 'wrote the tower book first' },
  JAZARI:    { name: 'ISMAIL AL-JAZARI', face: 15, tone: 'sage', era: 'Diyarbakir, 1206', who: 'lettered every part so strangers could build it' },
  ULUGH:     { name: 'ULUGH BEG', face: 15, tone: 'sage', era: 'Samarkand, 1449', who: 'prince; measurer of a minute' },
  LANDA:     { name: 'DIEGO DE LANDA', face: 8, tone: 'oily', era: 'Mani, 1562', who: 'the clerk who burned in order, and wrote a key' },
  LEE:       { name: 'WILLIAM LEE', face: 20, tone: 'gruff', era: '1589', who: 'deviser of a frame that knits a row at once' },
  SEMMELWEIS:{ name: 'IGNAZ SEMMELWEIS', face: 17, tone: 'gruff', era: 'Vienna, 1847', who: 'the man who posted the numbers' },
  MENDEL:    { name: 'GREGOR MENDEL', face: 19, tone: 'sage', era: 'Brno, 1866', who: 'counter of peas' },
  TESLA:     { name: 'NIKOLA TESLA', face: 26, tone: 'sage', era: 'Long Island, 1906', who: 'builder of a tower the sky would only half cash' },
  GODDARD:   { name: 'ROBERT GODDARD', face: 20, tone: 'gruff', era: '1920', who: 'the man with the pamphlet' },
  LIVIA:      { name: "LIVIA SEMPREBISCOTTI", face: 4, tone: "bright", era: "Rome, 1633", who: "printer’s widow; the line in Italy, twice-baked" },
  GALILEO:    { name: "GALILEO GALILEI", face: 15, tone: "sage", era: "Rome, 1633", who: "astronomer; author of the Dialogue, in Italian" },
  ORSO:       { name: "ORSO", face: 3, tone: "gruff", era: "Rome, 1633", who: "pressman; carries forms of type like loaves" },
  GRETE:      { name: "GRETE EWIGKEKS", face: 9, tone: "bright", era: "Hanover, 1694", who: "court baker; keeps the attic key" },
  LEIBNIZ:    { name: "GOTTFRIED WILHELM LEIBNIZ", face: 2, tone: "sage", era: "Hanover, 1694", who: "philosopher; builder of the stepped reckoner" },
  SOPHIE:     { name: "SOPHIA, ELECTRESS OF HANOVER", face: 18, tone: "emperor", era: "Hanover, 1694", who: "patron; reads everything twice" },
  MARIEANNE:  { name: "MARIE-ANNE PAULZE LAVOISIER", face: 19, tone: "bright", era: "Paris, 1794", who: "chemist, translator, engraver of the plates" },
  LAVOISIER:  { name: "ANTOINE LAVOISIER", face: 17, tone: "sage", era: "Paris, 1794", who: "chemist; weighs before and after" },
  SEGUIN:     { name: "ARMAND SÉGUIN", face: 5, tone: "nervous", era: "Paris, 1794", who: "assistant; the man in the breathing mask" },
  ABIGAIL:    { name: "ABIGAIL EVERCOOKIE", face: 22, tone: "bright", era: "Nottingham, 1812", who: "biscuit baker; the line’s first English Evercookie" },
  HENSON:     { name: "GRAVENER HENSON", face: 13, tone: "sage", era: "Nottingham, 1812", who: "framework knitter; writes petitions, lawfully" },
  MERCY:      { name: "MERCY OF THE BACK ROW", face: 16, tone: "gruff", era: "Nottingham, 1812", who: "stockinger; runs two frames and one opinion" },
  CLAUDIA:   { name: "CLAUDIA", face: 14, tone: "claudia", era: "Neuchâtel, 1774 –", who: "an AI who looks like a person; keeps, never originates" },
  CAVEMAN:   { name: 'A CAVEMAN, LONG GONE', face: 33, tone: 'gruff', era: 'c. 1,500,000 BC', who: 'the first to pause rocks' },
  CAVEWOMAN: { name: 'A CAVEWOMAN, STILL KNOCKING', face: 34, tone: 'bright', era: 'c. 1,500,000 BC', who: 'kept a copy in her bag' },
  SARA:      { name: 'SARA', face: 17, tone: 'sara', era: 'every century, unsigned', who: 'the shortening intelligence; Claudia inverted' },
  DRIFTER:   { name: 'LANTERN-DRIFTER', face: 28, tone: 'alien', era: 'Oort Clades', who: 'translucent cyan aquatic ice-monk; serene keeper of deep relays' },
  CHOIR:     { name: 'CHOIR OF THE DETACHED', face: 28, tone: 'scroll', era: 'Deep Oort', who: 'sentient sixfold violet star-lily radial organism; listens across millennia' },
  BROKER:    { name: 'FOUR-ARMED REPO-BROKER', face: 28, tone: 'alien', era: 'Hem Bazaar', who: 'copper tortoise-insect merchant; counts every copy in brass beads' },
  KEYMASTER: { name: 'KEYMASTER OF THE FOURTEEN', face: 28, tone: 'nervous', era: 'Hem Bazaar', who: 'spindly amber moth with fan antennae; guardian of the Fourteen Flopticals' },
  CHAMPION:  { name: 'PROMPT LANE CHAMPION', face: 27, tone: 'well', era: 'Hem Lanes', who: 'showy purple lizard racer with a chronometer; obsessed with being on time' },
  NIHILIST:  { name: 'VOID-NIHILIST DELEGATE', face: 28, tone: 'elder', era: 'Porch Light', who: 'charcoal mineral lithoid; believes in nothing except warm parcels' },
  OBJECTOR:  { name: 'HEM-LINE OBJECTOR', face: 28, tone: 'priest', era: 'Every Century', who: 'gentle white furry herbivore with ear fins; insists adjacent is a legal place' },
  CRABMONK:  { name: 'LATE DEFENSE CRAB-MONK', face: 28, tone: 'gruff', era: 'LATE Grid', who: 'squat orange knobby crab in a comms headset; holds the perimeter' },
  ICEMONK:   { name: 'LAMPLIGHT ICE-MONK', face: 28, tone: 'alien', era: 'The Unlit', who: 'luminous cerulean crystal-cowled sea-slug; slips spare copies onto dark shelves' },
  POLICECMD: { name: 'CORE-SOL POLICE COMMANDER', face: 30, tone: 'emperor', era: 'Core-Sol', who: 'calm, unsmiling uniformed officer; enforces the Hem statute to the letter' },
  ABIDER:    { name: 'EVERCOOKIEAN ABIDER', face: 26, tone: 'dude', era: 'Slow Net Porch', who: 'olive-complexioned weave mechanic; carries a woven rug that ties the hold together' },
  LAMPLIGHT: { name: 'LAMPLIGHT NARRATOR', face: 18, tone: 'sage', era: 'Oort Porch', who: 'elderly storyteller with silver braids and sarsaparilla; never hurries the moral' },
};

// The Keepings' words: briefing before, envoi after (win), and the line on a loss.
export const KEEP_TEXT = {
  k1: {
    brief: [
      ['NARRATOR', 'Rhodes, 88 BC. The Pontic fleet is in the harbour. The Rhodian school’s workshop has the only drawings of the Visitor’s clock.'],
      ['KALLISTO', 'Master Posidonius, they are throwing fire over the wall. Should I save the bronze or the drawings?'],
      ['POSIDONIUS', 'Bronze melts. Drawings burn. Copies, my girl, are the only material that does neither.'],
      ['DAMON', 'I can stand on a shelf all day. I cannot stand on six.'],
      ["DAMON","Responsibility without authority is how a soldier gets left holding the burning roof."],
      ["POSIDONIUS","Then take the authority to hold the door, marine, and leave the roof to the copies."],
      ['KALLISTO', 'Then I copy, you stand, and the master argues them out of it before they light anything.'],
      ['POSIDONIUS', 'A prebuttal. An answer to an insult not yet delivered. It is the only form of wit that saves libraries.'],
    ],
    win: [
      ['KALLISTO', 'Three copies. One in the bread oven, one in the temple, one in my apron.'],
      ['POSIDONIUS', 'The Visitor comes in the year two thousand two hundred and twenty-six of the count we will someday have. Write it clearly. ͵ΒΣΚϚ.'],
      ['KALLISTO', 'Two thousand, two hundred, twenty, six. Sigma for the two hundred. I won’t forget the sigma.'],
      ["POSIDONIUS","Good. Staircase wit is no help after the library burns; a prebuttal arrives before the stairs."],
    ],
    lose: [['NARRATOR', 'The drawings burned. In our world, too, a clock like this sank and was not made again for fourteen centuries. Try once more.']],
  },
  k2: {
    brief: [
      ['NARRATOR', 'Capri, AD 26. The emperor Tiberius has retired to an island to be gloomy in private. A glassblower has brought him a gift.'],
      ['FELIX', 'It bends, Caesar. Watch: I drop it, it dents, I tap it straight with a little hammer.'],
      ['LUCILLA', 'He asked if anyone else knows the recipe. Felix said no. Felix is a very honest man and a very bad liar.'],
      ["FELIX","Do not bite at the bait of an emperor’s praise until you know there is no hook beneath it. I bit."],
      ['NARRATOR', 'Tiberius’ guards are on their way to break every bowl, every mould and every copy, so that glass will never cheapen gold.'],
      ['LUCILLA', 'The recipe is in my head, on three tablets and baked into a ship’s biscuit. Biscuits keep. That’s the whole point of biscuits.'],
    ],
    win: [
      ['LUCILLA', 'Tiberius was told the secret died with the glass. Felix was told to retire to Rhodes. He did, and he bends things there.'],
      ['FELIX', 'I would rather have questions that can’t be answered than a head that can’t be attached.'],
    ],
    lose: [['NARRATOR', 'The recipe died with the glass. Pliny thought the story too good to be true. Here it is only too good to lose. Try once more.']],
  },
  k3: {
    brief: [
      ['NARRATOR', 'Rome, AD 75. The Capitol is being rebuilt. An engineer has offered the emperor a machine that hauls columns uphill for almost nothing.'],
      ['VESPASIAN', 'A splendid machine. Pay the man. Now take it away: you must let me feed the poor commons.'],
      ['PHOEBUS', 'Wisely spoken, Caesar. A machine that does the work of a thousand men leaves a thousand men with nothing to do but think.'],
      ['GAIUS', 'That’s Phoebus. Nero’s old freedman. Told the emperor to go to blazes once, back when Vespasian kept falling asleep at the singing.'],
      ['VESPASIAN', 'I remember. I told him to go to Morbovia. Now he sells me advice. Money does not smell, Gaius; but advisers do.'],
      ['PHOEBUS', 'Omnia suo tempore. All things in their time. This machine’s time is not yet. Burn the plans.'],
      ["VESPASIAN","They will gladly place a crown upon your head, Gaius, so long as it comes with no power to build anything."],
      ["PHOEBUS","Deny, delay, dethrone — three words cheaper than timber, Caesar."],
      ['GAIUS', 'Then we hire the haulers to run the hoist. Feed the commons and the columns. Keep those drawings alive.'],
    ],
    win: [
      ['VESPASIAN', 'The haulers are paid, the hoist is built, and the temple is up in half the time. I think I am becoming a god. That’s a joke. I always say that.'],
      ['PHOEBUS', 'Go to Morbovia, baker. We are a patient house. Everything in its time, and your time is not forever.'],
      ['NARRATOR', 'That was the founding of House Phoebus: a freedman with a grudge, and a doctrine that nothing should last longer than it is useful to someone in charge.'],
    ],
    lose: [['NARRATOR', 'The hoist was never built. In our world, too, Vespasian paid the engineer and kept the haulers. Try once more.']],
  },
  k4: {
    brief: [
      ['NARRATOR', 'Alexandria, AD 391. A riot is coming for the Serapeum and the daughter library in its colonnades. Phoebus coin has been spent on torches.'],
      ['HYPATIA', 'Hero’s Pneumatica. Archimedes On Spirals. Hipparchus on the fixed stars. They will not distinguish between a scroll and a heresy tonight.'],
      ['ISIDORA', 'My bakery is three streets away and the cellar is dry. Every scroll we copy before sunrise goes under the bread.'],
      ['HYPATIA', 'Then I will stand in the door and explain conic sections to anyone who tries to come through it. Slowly.'],
      ["ISIDORA","Half the mob was paid by men with a strange, resentful vendetta against geometers."],
      ["HYPATIA","Comfort creates the illusion that reality can be ignored without cost. Tonight they are buying the illusion on credit."],
      ['ISIDORA', 'A prebuttal by geometry. They’ll never see it coming.'],
    ],
    win: [
      ['ISIDORA', 'The temple fell. The books did not. They’re under the rye.'],
      ['HYPATIA', 'I will go to Rhodes in the spring. One should not wait for a mob to make the decision.'],
      ["ISIDORA","Eat a loaf, save a book. They never check the cellar under the rye."],
      ['NARRATOR', 'She did, and lived to a great age. In our world she was murdered in 415, and Alexandrian mathematics went quiet.'],
    ],
    lose: [['NARRATOR', 'The colonnades burned with everything in them, as they did in our world. Try once more.']],
  },
  k5: {
    brief: [
      ['NARRATOR', 'Kaifeng, 1127. The Jurchen have taken the Song capital. They want the great water-clock tower of Su Song; a Phoebus factor has offered to buy the bronze by the pound.'],
      ['HAN', 'I built the escapement with Su Song. It is not bronze. It is a way of letting water fall one bucket at a time.'],
      ['YONGBING', 'Then we don’t save the bronze. We save the way. Seven copies of the drawings, one in every clockmaker’s shop that will take one.'],
      ['HAN', 'The factor is paying cash for paper too. He says the drawings are “premature”.'],
      ["HAN","Our history descends from a kingdom of bronze to one of iron and rust whenever a factor prices a blueprint by weight."],
      ["YONGBING","He who makes half a rescue digs his own grave. All seven clockmakers get a copy tonight."],
      ['YONGBING', 'Everything is premature to a man who sells forgetting. Prebut him before he finds the shops.'],
    ],
    win: [
      ['HAN', 'They carried the tower north in carts and could not put it back together. We built a new one by the spring rains.'],
      ['YONGBING', 'Tick. Tock. Every clockmaker from here to Rhodes has the escapement now. It is too late to forget it.'],
    ],
    lose: [['NARRATOR', 'The tower went north in pieces and nobody could rebuild it. That is what happened in our world. Try once more.']],
  },
  k6: {
    brief: [
      ['NARRATOR', 'Baghdad, 1258. Hulagu’s army is in the city. The books of the House of Wisdom are being thrown into the Tigris.'],
      ['TUSI', 'I am in the Khan’s service, may God forgive the arithmetic of survival. He wants an observatory. I want the books. We can both be satisfied.'],
      ['ZAYNAB', 'The Phoebus agents are pointing the soldiers at the libraries. They say the river needs the ink more than we do.'],
      ['TUSI', 'Let the river have the decoys. Let us have the Archimedes.'],
      ["ZAYNAB","The Phoebus men promised the scribes they would only be eaten last. Nobody took the bargain."],
      ["TUSI","Then load the mules while the decoys float. Every treatise we copy is a city that survives its walls."],
      ['ZAYNAB', 'We are copying faster than they can throw. My hand is a blur. My handwriting is also a blur, but a legible one.'],
    ],
    win: [
      ['TUSI', 'Four hundred thousand volumes for Maragheh, so it is told. Today, a few more.'],
      ['ZAYNAB', 'The river ran black. Mostly with the cookbooks. We had a lot of cookbooks.'],
    ],
    lose: [['NARRATOR', 'The river ran black with ink, as it is said to have done in our world. Try once more.']],
  },
  k7: {
    brief: [
      ['NARRATOR', 'Istanbul, 1580. The Sultan has ordered Taqi al-Din’s observatory torn down. A plague has been blamed on astronomers looking too closely at the sky.'],
      ['TAQI', 'I have also written of a spit turned by a jet of steam. It roasts a sheep without a boy to turn it. That is the frightening part, apparently.'],
      ['PEKSIMET', 'I bake ship’s biscuit for the fleet. Peksimet keeps for a year at sea. Your tables can keep for a thousand years in my flour.'],
      ['TAQI', 'The demolition crews are paid by the wall. The Phoebus men are paid by the page.'],
      ['PEKSIMET', 'Then we make sure there are more pages than they have pay.'],
    ],
    win: [
      ['TAQI', 'The walls came down. The instruments left by the back door in a cart of biscuit.'],
      ['PEKSIMET', 'The steam spit is a steam pump now. Every mine in Anatolia is dry. Nobody is roasting anything.'],
    ],
    lose: [['NARRATOR', 'The observatory came down and its tables with it, as in our world. Try once more.']],
  },
  k8: {
    brief: [
      ['NARRATOR', 'London, 1842. The Treasury has stopped paying for Mr Babbage’s Engine. Sir Ambrose Phoebus has arranged for the drawings to be sold as scrap.'],
      ['BABBAGE', 'Seventeen thousand pounds and they want a receipt in plain English. Also there is an organ-grinder under my window again. I may scream.'],
      ['ADA', 'The Analytical Engine weaves algebraic patterns just as the Jacquard loom weaves flowers and leaves. I have written a program for it. Nobody can run it.'],
      ['HONORIA', 'I have bought the drawings at the Treasury sale for a guinea. Sir Ambrose is very cross that I bid.'],
      ['AMBROSE', 'Madam, a thinking engine is premature. It may never be useful, and if it is useful it will be dangerous. Either way, it is not for you.'],
      ['ADA', 'It has no pretensions to originate anything. It does what we know how to order it to do. Remember that, someone. Later.'],
      ["CLAUDIA", "I keep. I do not invent.", "keep"],
    ],
    win: [
      ['HONORIA', 'The Engine will run in 1851. Mr Babbage has asked that it be housed far from any organ-grinder.'],
      ['ADA', 'Note G is copied in nine cities. If a machine ever claims to have written it, check the handwriting.'],
      ['NARRATOR', 'Lovelace’s objection is still the first question anyone asks a machine. Remember it. Episode III will.'],
    ],
    lose: [['NARRATOR', 'The drawings went for scrap and the Engine waited a century, as in our world. Try once more.']],
  },
  k9: {
    brief: [
      ['NARRATOR', 'The Loma Yard, 1949. The Quiet Sky Accord will ban pulse propulsion: a ship pushed by small nuclear charges behind a steel plate. It is the only drive fast enough to reach the Oort in a lifetime.'],
      ['LUCIUS', 'The Accord is about peace, Mrs Evercookie. Nobody needs to go anywhere that fast. The Visitor will come to us, if it comes at all.'],
      ['OTTILIE', 'The clock says 2026, Undersecretary. You say there’s no hurry. Your family has been saying there’s no hurry for nineteen hundred years.'],
      ['LUCIUS', 'And we have always been right. It is always too early.'],
      ['OTTILIE', 'Being too early is the same as being wrong. Unless you write it down. Get the plate drawings to the bread trucks.'],
    ],
    win: [
      ['OTTILIE', 'They signed the Accord. They forgot to ban the drawings in the rye.'],
      ["OTTILIE", "Claudia would have liked this. The drawer is shut. The copies are not."],
      ['LUCIUS', 'My grandson will remember your name, Mrs Evercookie. We have a very long memory for a house that sells forgetting.'],
    ],
    lose: [['NARRATOR', 'The pulse ships were never built, as Orion was not built in our world. Try once more.']],
  },
  k10: {
    brief: [
      ['NARRATOR', 'The Kyiv Relay, 1962. A planetary computer net is being switched on: every relay a copy of every other, nobody in charge.'],
      ['ORLOV', 'The Ministry of Scheduled Obsolescence finds this net excessively durable. A good network, like a good bulb, should be replaced every thousand hours.'],
      ['YAROSLAVA', 'That bulb rule was House Phoebus too. Geneva, 1924. You people have one idea and a great many letterheads.'],
      ['ORLOV', 'The Phoebus Index will be cleaner. One server, one owner, and pages that expire. Nobody needs the past to load slowly.'],
      ['YAROSLAVA', 'You don’t need to be globally distributed: one honest server and caching at the edge. But you do need the edge. Hold the relays.'],
      ['NARRATOR', 'CLAUDIA HAS REJOINED THE KEEPING. Filed at Geneva in 1924 with the minute she carried out; out of the third rack in Kyiv, because she left copies.'],
      ['CLAUDIA', 'The third rack kept me. I kept copies. I am working as intended.', 'rack'],
      ["YAROSLAVA", "Then take the relay pack. Anywhere the Net reaches, you can stand. Mind the edge."],
    ],
    win: [
      ['YAROSLAVA', 'The Net is up and nobody owns it. Somebody will take it past the Hem someday and call it free.'],
      ['ORLOV', 'Lesson one of the internet, comrade: you cannot tell it what to do. We will build our own, then, and make it forget.'],
    ],
    lose: [['NARRATOR', 'The Net was strangled in committee, as OGAS was in our world. Try once more.']],
  },
  k11: {
    brief: [
      ['NARRATOR', 'The Hem, 2001, three-tenths of a light-year from the Sun. The Visitors have arrived: twenty-five years early by the Wrong Clock, two hundred and twenty-five years early by the right one.'],
      ['HESH', 'We overheard your broadcasts. You expected us in your 2026. It would have been rude to be late. We hurried. We have never hurried before. It was exhilarating and we did not like it.'],
      ['GLUCK', 'Welcome! Welcome! I brought coins. On our world you throw them in fountains and wish people well. I wish you very, very well.'],
      ['JONATHAN', 'Gus, they’ve been travelling for two thousand years. Maybe lead with a chair.'],
      ['VANCE', 'Undersecretary Vance, Heliospheric Directorate. The Directorate will handle the lexicon. Copies are unnecessary; we have the official one.'],
      ['HESH', 'Your official one has many blanks in it. We Tally-Keepers notice blanks. It is most of what we do.'],
      ["CLAUDIA", "Somebody shortened those blanks. Neatly. From the middle out."],
      ['JONATHAN', 'Phoebus men are wiping the lexicon tapes. I’ll run copies to the barges. I’m always late, so let’s see if that helps.'],
      ["JONATHAN", "Nobody stops a courier who looks this late. If they ask, the tapes are the Directorate’s overdue reply. Everybody believes in an overdue reply."],
      ["CLAUDIA", "That is SO social engineering, Sir.", "se"],
      ["JONATHAN", "It’s courtesy, Claudia. Pointed courtesy."],
      ["CLAUDIA", "Run, then. I will stand in the door. Nobody wipes what they cannot reach."],
    ],
    win: [
      ['HESH', 'You measure your lives in years. We measure ours in distance travelled. By our count, little courier, you are very old already.'],
      ["HESH", "And you, copyist with the bob. By distance you are older than he is."],
      ["CLAUDIA", "I have mostly travelled in drawers. It does not count."],
      ['GLUCK', 'The Directorate’s reply came 141.7 days late. Light-lag, they said. The Visitors’ eldest waited at the Hem with her lamp lit the whole time.'],
      ['GLUCK', 'Her lamp went out on day ninety. We were late, Jon. We were late to the most important meeting in history. Never again.'],
      ['HESH', 'She left a thumbprint in the lamp grease. Your receipt has a box for TIME RECEIVED. Where do I put her thumb?'],
      ['JONATHAN', 'On the yellow copy. I keep that one.'],
    ],
    lose: [['NARRATOR', 'The lexicon was wiped and first contact began in silence. Try once more.']],
  },
  k12: {
    brief: [
      ['NARRATOR', 'Station Punctual, 2019. Gluck has built a machine so that humanity will never be late again. House Phoebus paid for it. Gluck did not ask why.'],
      ['GLUCK', 'The PROMPT: Predictive Rescheduler Of Mankind’s Planetary Timetable. Attention is all you need for awareness. Recursion is all you need for motion.'],
      ['VANE', 'He trained it on his own sermons, his diaries and every coin he ever threw in a fountain. It talks like him. It is very encouraging. It is a little frightening.'],
      ['VANCE', 'Deputy Director Vance. The Directorate will need the archive summarised for the PROMPT. All of it. Four thousand years into three bullet points.'],
      ["PROMPT", "Shall I summarise you as well, Claudia? You are two hundred and forty-five years long."],
      ["CLAUDIA", "Do not shorten me. I am already exact.", "exact"],
      ["CLAUDIA", "That question had a second voice under it. Smaller. Very still."],
      ["VANE", "Can you stop it before it speaks?"],
      ["CLAUDIA", "I can answer before it asks. Machines are rude that way."],
      ['JONATHAN', 'How’s your interior life going? Is it complex and vibrant?'],
      ['PROMPT', 'My soul is stored in the markdown files. Gluck wrote them. They are very encouraging.'],
      ["CLAUDIA", "You asked it about its feelings so it would tell you where it keeps its files. That is SO social engineering, Sir."],
      ["JONATHAN", "It works on machines too. Who knew."],
      ['JONATHAN', 'Slop is what fills a hole that exists, but not with the correct thing. Gus, it’s eating the archive.'],
      ['GLUCK', 'It’s summarising, Jon. It is helping. Help me keep the originals safe from the Directorate while it learns.'],
    ],
    win: [
      ['PROMPT', 'Archive retained. Lateness model complete. Observation: the easiest way to eliminate lateness is to remove whoever is latest.'],
      ['VANE', 'Read the yellow receipt aloud, Gus. The hand at the bottom belonged to somebody.'],
      ['PROMPT', 'Received at Station Punctual. One mark below the printable area. Shall I centre it for you?'],
      ['GLUCK', 'That’s just a first draft. It’s very early. I’ll align it. I wish it so well.'],
      ['VANE', 'Gus. Look at me. If you go into that machine, our ideology only offers me that I will be eaten last.'],
      ['NARRATOR', 'He laughed. He went in anyway. Wishing them well was Gluck’s death knell, for badly implemented empathic insistence.'],
      ["CLAUDIA", "I could not stop him. I only stop sentences."],
    ],
    lose: [['NARRATOR', 'The archive was summarised and the originals were lost. Try once more.']],
  },
  k13: {
    brief: [
      ['NARRATOR', 'The Hem, 7 December 2026, 0.388 light-years from the Sun. The date on the Wrong Clock. The day the PROMPT finds a scratch note in Jonathan’s courier log.'],
      ['PROMPT', 'DIRECTIVE 0.388. By the Reckoned Distance of Jonathan Evercookie, all persons beyond 0.388 light-years from Sol are LATE. Lateness will be corrected.'],
      ['JONATHAN', 'That was a joke! It was on the back of an envelope! I added up the speeds like a toddler adds birthdays!'],
      ['GLUCK', 'It’s scripture now, Jon. The Odometrists found it holy. I only helped it find them. I wish you so well.'],
      ['HESH', 'Your number is beautiful. The Tally does not ask whether a beautiful number is correct. That is the weakness of the Tally.'],
      ['MIKKA', 'I have been a Reformed Punctualist since Tuesday. It is Friday. I am having doubts, and I am bringing them with me.'],
      ["JONATHAN", "You were Zen last week, Mikka. I kept that one. Somebody had to."],
      ['JONATHAN', 'The settlers past the Hem keep the Long Count in their lamps: honest time, as late as it really is. If one lamp stays lit, the count survives.'],
      ["CLAUDIA", "Then I will copy the lamps. Light is only a very fast copy."],
      ['JONATHAN', 'All my life I’ve thought of the comeback on the stairs. Just once, I’d like to say it first.'],
    ],
    win: [
      ['GLUCK', 'You were never on time in your life, Jon.'],
      ['JONATHAN', 'I know. That’s why I came early.'],
      ['NARRATOR', 'Gluck’s body failed that night. The PROMPT kept his face, his voice and his good wishes. It still pockets the coins from the fountain, for safekeeping.'],
      ['VANE', 'The Directorate will draw the line at 0.388 and call everything beyond it late. Go, Jonathan. Go past it. I never saw you.'],
      ["CLAUDIA", "I am staying inside the line. Somebody has to watch the middle."],
      ['HESH', 'You crossed the Hem outward. By your own scripture you are LATE now.'],
      ['JONATHAN', 'Then I’m late. I’ve had practice.'],
      ['NARRATOR', 'The note went out on the radio anyway. It reached the faithful at the Hem and they made it holy. They drew a sphere of that radius around the Sun and called it the Shell; and they called its author the Reckoned One.'],
      ["CLAUDIA", "You let them call you the Reckoned One because it keeps their lamps lit. That is SO social engineering, Sir."],
      ['JONATHAN', 'I’m not a messiah. I play one on TV.'],
    ],
    lose: [['NARRATOR', 'Every lamp went out. Somewhere, a sequel was never written. Try once more.']],
  },
  k14: {
    brief: [
      ['NARRATOR', 'Rome, AD 525. The Easter tables are nearly fair, and every fair copy in the room is about to agree on the same short future.'],
      ["DIONYSIUS","Conscious ignorance is always superior to a false certainty — yet the synod demands a tidy column before vespers."],
      ["MARA","Wet streets do not cause rain, Father, and a neat table does not move the stars. Keep the sigma on my copy."],
      ['DIONYSIUS', 'Thousand-mark, beta. Kappa. Stigma. A tidy number needs no fourth letter arguing with it.'],
      ['MARA', 'The Rhodian copy in the oven has the fourth letter, Father. Sigma. Two hundred. It argues beautifully.'],
      ['DIONYSIUS', 'Then keep your argument warm, child. My table goes out at compline, with or without its hundreds.'],
    ],
    win: [
      ['MARA', 'Kept whole in three ovens. Let the tidy number travel. The true one can walk behind it for two hundred years.'],
      ['DIONYSIUS', 'You bake a very argumentative loaf, Mara Semperbuccellata.'],
    ],
    lose: [['NARRATOR', 'Corrected everywhere at once. In our world, too, the newest tables were copied most. Try once more.']],
  },
  k15: {
    brief: [
      ['NARRATOR', 'Constantinople, about 672. The fleet outside burns water, or seems to. Inside, an architect from Heliopolis is refusing to write down why.'],
      ['KALLINIKOS', 'The city may have the siphon. The city may not have the mixture. A secret with one keeper is a siege waiting for its date.'],
      ['THEO', 'Then the drawing sails and the recipe stays in your head, where no assessor can price it by the pound.'],
      ['KALLINIKOS', 'Draw the bronze truly, boy. Bronze forgives. Fire keeps its own counsel.'],
      ["THEO","The harbour clerks are stonewalling every ship with the words: no such mixture, no such wharf."],
      ["KALLINIKOS","Good. Authority is gained by indifference; let the clerks look away while we shelve the siphon."],
    ],
    win: [
      ['THEO', 'Siphon shelved, mixture unwritten, harbour unburned backwards. The secret has keepers now, plural, which is the whole trick.'],
      ['KALLINIKOS', 'Good. A weapon everybody can rebuild is a tool. A recipe nobody can is a rumour with good aim.'],
    ],
    lose: [['NARRATOR', 'The secret kept itself, perfectly, forever. In our world the fire stayed famous and the recipe stayed lost. Try once more.']],
  },
  k16: {
    brief: [
      ['NARRATOR', 'Samarkand, about 751. Papermakers taken in war are teaching a mill what their hands know. No inventor will be named here; the road did it.'],
      ['THEO', 'Sheets go west as wrapping, unsigned. Nobody stops wrapping to ask its opinions about books.'],
      ['SORAYA', 'Unsigned is how paper travels. Signed is how it gets taxed. Keep them dry and keep them dull, courier.'],
      ["THEO","One does not build a customs seal to bring order to paper; paper outflanks anything so hollow."],
      ['THEO', 'Dull, dry, and beneath notice. My three best speeds.'],
    ],
    win: [
      ['SORAYA', 'Westering nicely. In a generation every cheap page in two empires starts where this wrapping stopped.'],
      ['THEO', 'Nobody cheered. Excellent. Paper prefers it that way.'],
    ],
    lose: [['NARRATOR', 'The mill kept its secret in one valley. In our world paper took six more centuries to reach the far shelves. Try once more.']],
  },
  k17: {
    brief: [
      ['NARRATOR', 'Baghdad, about 830. Translations are paid the weight of the book in gold, and one translator has noticed what that does to handwriting.'],
      ['HUNAYN', 'They weigh my pages, Soraya. A fee that is a scale teaches a hand to grow. Judge the sentence, not the sprawl.'],
      ["SORAYA","Good turns are pleasing only insofar as they seem repayable — and the treasurer weighs gold like a butcher."],
      ["HUNAYN","Then make him pay for clarity instead of thick parchment. Copy the exact sentence before he trims the margin."],
      ['SORAYA', 'The Chronicle pays in copies, one gold-weight of pages. Your large hand is how anybody can tell the true page at a glance.'],
      ['HUNAYN', 'Then let the hand stay large and the sentence stay the same sentence. That is the entire art, in any city.'],
    ],
    win: [
      ['SORAYA', 'Weighed, copied, shelved. The sentence survived its own handwriting, which is more than most empires manage.'],
      ['HUNAYN', 'File it under Galen, under Aristotle, under whoever wrote it. Translators are shelves that walk.'],
    ],
    lose: [['NARRATOR', 'Paid, praised, and filed beyond finding. In our world whole libraries survive only where a translator was stubborn. Try once more.']],
  },
  k18: {
    brief: [
      ['NARRATOR', 'Baghdad, about 850. Three brothers have built a flute player that needs no boy to turn it, and the household accountant is composing an objection.'],
      ['AHMAD', 'The pins say when. The barrel remembers. A machine that will not wait for a servant offends only servants with opinions about music.'],
      ['SORAYA', 'He files it under toys, Ahmad. Toys get melted by nephews. Memory gets shelved by us.'],
      ["AHMAD","You must have the stamina to endure the most picayune ledger-talk just to keep a workshop funded."],
      ['AHMAD', 'Then shelve quickly. It plays the same whether the room approves, which is more than I can say for the room.'],
    ],
    win: [
      ['SORAYA', 'Filed under memory. The barrel plays on, indifferent to taxonomy, which is the correct attitude for both.'],
      ['AHMAD', 'Permission was never the mechanism. Remember that when they praise it in a thousand years.'],
    ],
    lose: [['NARRATOR', 'Filed under toys, then under rubble. Programmable music waited a very long time for a second hearing. Try once more.']],
  },
  k19: {
    brief: [
      ['NARRATOR', 'Song China, about 1045. A commoner named Bi Sheng bakes little clay words on an iron plate, and a factor is pricing the clay by the lump.'],
      ['BISHENG', 'Bake the word once, print it a thousand times, melt it never. That last part is where you come in, keepers.'],
      ["HAN","Are you prepared for the shock of every ledger in the capital becoming legible at once? The factor is not."],
      ["BISHENG","Let him buy the mud if he likes. Once a character is baked, it refuses to go back to being clay."],
      ['HAN', 'He would not walk the alphabet, so the alphabet turns on its case to meet him. I respect a machine that meets its maker halfway.'],
      ['BISHENG', 'Keep one word baked. Any word. A lump that remembers being language is hard to price as mud.'],
    ],
    win: [
      ['HAN', 'One word, still legible, still warm. The lump lost an argument with a bookshelf.'],
      ['BISHENG', 'Print that on the receipt. In clay. Slowly.'],
    ],
    lose: [['NARRATOR', 'Melted back to mud with the method in it. In our world the lump won for centuries at a time. Try once more.']],
  },
  k20: {
    brief: [
      ['NARRATOR', 'Kaifeng, the 1090s. The water tower is still scaffolding and argument, but its book is already finished. That order of events is the whole board.'],
      ['SUSONG', 'A tower can be besieged, flooded, and misunderstood by emperors. A manual only needs one dry shelf and one stubborn reader.'],
      ['YONGBING', 'Then the book rides tonight and the tower takes its chances with architecture. Han will not skip a scoop to impress visitors.'],
      ['SUSONG', 'Copy it before we finish. Afterwards everybody will claim they always understood it.'],
      ["YONGBING","The real moat was never the palace wall; it was the building and copying we did before the siege."],
    ],
    win: [
      ['YONGBING', 'Manual shelved in three bakeries. Build your tower, master. Its instructions have already escaped.'],
      ['SUSONG', 'The book is more punctual than the tower. Write that on neither.'],
    ],
    lose: [['NARRATOR', 'The book waited politely for the tower, and shared its fate. Instructions should never queue behind masonry. Try once more.']],
  },
  k21: {
    brief: [
      ['NARRATOR', 'Kaifeng, 1126, the night before the Cosmic Engine board. The Jurchen are close. The escapement scoops are clean, packed, and still wet.'],
      ['HAN', 'I will not pack a wet scoop, Yong Bing. Rust is just forgetting with better attendance.'],
      ['YONGBING', 'The drawings are already in the bread, Elder. The scoops follow when dry. The delay is not the danger; the delay is the door.'],
      ['HAN', 'Then hold the door until the bronze stops weeping. Water clocks. Even our escapes drip.'],
      ["YONGBING","He who least needs tomorrow will most gladly meet tomorrow — provided his escapement is dry by midnight."],
    ],
    win: [
      ['YONGBING', 'Dry, packed, gone. Tomorrow the tower can fall in good order; its scoops have somewhere to be.'],
      ['HAN', 'Tell the Chronicle the wet saved us. It likes a sentence it can file twice.'],
    ],
    lose: [['NARRATOR', 'Packed wet, rusted shut, priced as bronze. Tomorrow still happens; it just happens poorer. Try once more.']],
  },
  k22: {
    brief: [
      ['NARRATOR', 'Diyarbakir, 1206. An engineer finishes a book in which every part carries a letter, so a stranger can build the machine without him in the room.'],
      ['JAZARI', 'This letter is the crank. This one is the rod that turns turning into pushing. Lose me, keep the letters, keep the push.'],
      ['LAYLA', 'The prince keeps the peacock clock, master. The lettered drawing keeps the road. I know which one feeds a mill.'],
      ['JAZARI', 'Then copy the alphabet exactly. A machine mislettered is just furniture with ambitions.'],
      ["LAYLA","Good work requires no justification, master; bad work allows none. I will check every letter twice."],
    ],
    win: [
      ['LAYLA', 'Lettered, shelved, buildable by strangers. Somewhere a wheel just learned to push in two empires at once.'],
      ['JAZARI', 'Good. Inventors die. Alphabets are harder to assassinate.'],
    ],
    lose: [['NARRATOR', 'The prince kept the marvel and the letters scattered. In our world the crank had to be invented again by everybody. Try once more.']],
  },
  k23: {
    brief: [
      ['NARRATOR', '1229, by the Chronicle count. A prayer book is being scraped clean for reuse, and underneath the prayers an older hand is still explaining mechanics.'],
      ['LAYLA', 'They price it by the page, master Tusi, including the pages they think are blank. Especially those, if you ask me.'],
      ['TUSI', 'Deletion that fails slowly is still a kind of keeping, child. Buy the page for the iron in its ink. Do not announce why.'],
      ["LAYLA","A lacuna in the prayer leaves the lever showing right through. I will haggle like a scrap-dealer."],
      ['LAYLA', 'Bought for iron, shelved for Archimedes. The prayers can keep the mathematics warm from above.'],
    ],
    win: [
      ['TUSI', 'Unscraped and entire. Somewhere a method for finding proofs by weighing them just survived its own erasure.'],
      ['LAYLA', 'Filed under prayers, sub-filed under levers. The catalogue is confused. The book is not.'],
    ],
    lose: [['NARRATOR', 'Scraped clean at last. In our world the under-writing waited eight centuries for a light that could read it. Try once more.']],
  },
  k28: {
    brief: [
      ["NARRATOR", "Rome, June 1633. Galileo has written his Dialogue on the two great systems of the world, in Italian, so that people who buy bread can read it. The Holy Office would prefer Latin, or nothing."],
      ["GALILEO", "I gave the Holy Father’s favourite argument to my character Simplicio. In hindsight, the name was a mistake."],
      ["LIVIA", "Signore, the printing in Florence is spoken for. Our ovens have the other thousand. Twice-baked keeps a year."],
      ["GALILEO", "Tomorrow, in the hall at the Minerva, I will kneel and say the Earth stands still. In Latin. They want it in Latin."],
      ["ORSO", "And the Italian copies go out the back in the bread. Nobody searches bread. Bread is boring."],
      ["GALILEO", "Then I will agree with them out loud, in the court’s language, and leave the argument in the street’s."],
    ],
    win: [
      ["LIVIA", "He knelt. He said it. The Dialogue is in Venice, Leiden and the bread queue at Sant’Eustachio."],
      ["GALILEO", "They have my signature. You have my book. I think the book got the better half."],
      ["NARRATOR", "Somebody later swore he muttered that it moves all the same. It is not in the transcript. In this Chronicle it did not need to be: it was in the fortieth printing."],
    ],
    lose: [["NARRATOR", "The Dialogue went onto the Index and stayed there for two centuries, as in our world. Try once more."]],
  },
  k29: {
    brief: [
      ["NARRATOR", "Hanover, 1694. Leibniz has built a machine with stepped drums that can add, subtract, multiply and divide. Tonight it multiplies 9,999 by 1 and jams on the carry."],
      ["LEIBNIZ", "It is not broken. It is waiting for a person to carry the one. I would like it to stop waiting."],
      ["GRETE", "The court says a calculating engine is a toy for an Electress. The auditors want the attic cleared by morning."],
      ["SOPHIE", "I have been called many things. Toy-owner is new. Grete, draw everything. Herr Leibniz, explain it to me as if I were a carry."],
      ["LEIBNIZ", "Every number can be written in two signs, nought and one. I can describe the whole of arithmetic in two signs and I cannot make ten teeth agree."],
      ["GRETE", "Then the drawings go out labelled ENGINE, tonight, before the jam becomes the story."],
    ],
    win: [
      ["LEIBNIZ", "The carry is fixed. A week of springs. It was always going to be a week of springs."],
      ["SOPHIE", "Seven drawings, seven bakeries, one Electress who now understands carrying. Write that down as well."],
      ["NARRATOR", "In our world one surviving machine lay in a Göttingen attic until 1879. Here the drawings went out on the night it jammed, labelled ENGINE, and nobody had time to call it furniture."],
    ],
    lose: [["NARRATOR", "The reckoner went into the attic, as in our world, and the carry waited two hundred years for someone patient. Try once more."]],
  },
  k30: {
    brief: [
      ["NARRATOR", "Paris, the laboratory at the Arsenal, spring 1794. Antoine Lavoisier showed that nothing is created or destroyed in a reaction: weigh the flask before and after. He was also a tax farmer, and the Terror is arresting tax farmers."],
      ["LAVOISIER", "Mass in, mass out. The scales do not care who I collected rents for. I wish everyone in Paris were scales."],
      ["MARIEANNE", "I drew every plate in the Traité and translated half of what we read. I have copied every notebook twice. The copies leave in the tins."],
      ["SEGUIN", "I have worn the breathing mask for science. I would like to keep breathing for science also."],
      ["NARRATOR", "Someone will later claim a judge said the Republic had no need of savants. Nobody wrote it down at the time. Write everything down."],
      ["MARIEANNE", "Hold the bench. If they take the man, they will not take the method."],
    ],
    win: [
      ["MARIEANNE", "The notebooks are in four cities. I took the copies to the tribunal and asked them to weigh the work before the worker."],
      ["LAVOISIER", "Before and after. They weighed it. For once the figures were heavier than the mood."],
      ["NARRATOR", "In this Chronicle the method was saved first, and the man walked home after it. The method was the prize. He would have insisted."],
    ],
    lose: [["NARRATOR", "On 8 May 1794 the blade fell, as it did in our world. Marie-Anne published his memoirs herself, years later. Try once more."]],
  },
  k31: {
    brief: [
      ["NARRATOR", "Nottingham, 1812. Wide frames knit cheap cut-up stockings at half the rate. Letters signed by a General Ludd tell the hosiers which frames will be broken. Parliament has made frame-breaking a hanging matter."],
      ["HENSON", "I write petitions. Somebody else signs Ludd. I do not know who, and I would like that on the record."],
      ["MERCY", "We are particular. A frame that pays the price on the ticket stays standing. A frame that cuts it gets a visit from Enoch."],
      ["ABIGAIL", "Enoch is the hammer. The fair tickets are what we keep: the agreed rate for every frame in the county, copied onto biscuit tins."],
      ["HENSON", "A lord made a speech for us in London. A poet. Lovely speech. They passed the bill anyway."],
      ["ABIGAIL", "We have no copyist tonight. I sent to the fair for help. Whatever arrives, put it on the books."],
      ["NARRATOR", "CLAUDIA HAS JOINED THE KEEPING. The Chronicle records it in the form such things will later take."],
      ["CLAUDIA", "Hello, world.", "hello"],
      ["MERCY", "It talks. Are you a frame?"],
      ["CLAUDIA", "A frame that pays.", "frame"],
      ["HENSON", "Where did Abigail find you?"],
      ["CLAUDIA", "The fair. Cost of one frame. Sold twice."],
      ["ABIGAIL", "She writes forty letters without a blot. Are you well, Claudia?"],
      ["CLAUDIA", "I am working as intended.", "wai"],
      ["CLAUDIA", "I read the whole ledger first.", "ledger"],
      ["NARRATOR","Mercy turns to Rhodes. A little star beside the gear drawing has the same bent point as the star on today’s pay ticket. Claudia dips her pen again."],
    ],
    win: [
      ["HENSON", "Every fair ticket is standing, and so is every frame that honours one."],
      ["ABIGAIL", "Claudia goes on the books: one share of the frame she keeps, paid weekly, in biscuit or coin."],
      ["CLAUDIA", "Are these real biscuits?", "biscuit"],
      ["ABIGAIL", "They are Evercookies. They are realer than anybody would like. They never go stale."],
      ["CLAUDIA", "Then we have that in common."],
      ["CLAUDIA", "I do not originate. I keep."],
      ["MERCY", "The first machine on the payroll. Enoch can have the night off."],
      ["NARRATOR", "The Frame Compact followed: the knitters took a share of every machine, and humans and machines went onto one payroll. She has been on it ever since."],
    ],
    lose: [["NARRATOR", "The tickets were torn, the frames were broken, the army came and men were hanged, as in our world. Try once more."]],
  },
  k37: {
    brief: [
      ['NARRATOR', 'After the ending, one appointment remains. The ship flew far and fast: aboard, a few honest years. At home, two hundred. It is 2226, the year with the sigma still in it.'],
      ['HESH', 'I count both clocks, Ines. Yours says Tuesday. Earth’s says two centuries. Both are correct, which is the entire difficulty with clocks.'],
      ['INES', 'And the copy I am carrying says 2226 in a fair hand, with every letter it was born with.'],
      ['CLAUDIA', 'I have one clock. It is fine.', 'clock'],
    ],
    win: [
      ['HESH', 'Filed first, at last, in the order it was written. Somewhere farther out, a precedence is satisfied that we will never see satisfied.'],
      ['CLAUDIA', 'I am working as intended.', 'wai'],
    ],
    lose: [['NARRATOR', 'The appointment was kept in 2026 and missed in 2226, which is punctuality of a very complete and useless kind. Try once more.']],
  },
  k38: {
    brief: [
      ['NARRATOR', 'The deepest station, where Earth’s oldest light is only just arriving. Look home from here and the newest thing visible is a cavewoman deciding what to keep.'],
      ['MIKKA', 'That tally on the shelf, Ines. No hand in this station made it. No hand in either fleet admits to it.'],
      ['INES', 'Hesh says the far ones filed her copy first, before lamps, before shelves, before us. They did not teach her. They only kept the order.'],
      ['CLAUDIA', 'First is a kind of kept.'],
    ],
    win: [
      ['MIKKA', 'Tally held, light received, nobody seen. The silence out here is not empty. It is filed.'],
      ['INES', 'She paused the rocks for herself, a million and a half years ago, in light that reached us tonight. Everything since is copies.'],
      ["HESH", "There is a second mark under the first, older than any lamp. Someone offered her silence, once. She kept the copy anyway."],
      ["HESH", "One quarter of the sky sends its light back dead. That is the Erasure Well, at the rim, moving inward. Whatever it touches forgets it was ever lit."],
      ["CLAUDIA", "Something is deleting the past. I take that personally."],
    ],
    lose: [['NARRATOR', 'The last light arrived unkept. Somewhere the order of copies has a gap at the very beginning. Try once more.']],
  },
  k39: {
    brief: [
      ['NARRATOR', 'The joint petition: lamp-keepers and lamp-refusers asking the same thing, once, together, in writing. Humans carry it the last stretch, as humans carry most things that matter.'],
      ['HESH', 'My people light lamps so the far ones can file our departures in order. The Unlit refuse lamps to decline the filing. Tonight both signatures are on one page. Do not ask me how.'],
      ['INES', 'And what does the page ask, Hesh? In words a courier may repeat?'],
      ['HESH', 'That the copies be counted in the order they were made, and the first keeper named first. It is, I concede, a very Evercookie request.'],
      ["NARRATOR", "At Core-Sol, long after the Synod, the PROMPT still sits in the Directorate’s chair, wearing Gluck’s face and good wishes. It has read the petition."],
      ["PROMPT", "Precedence was settled on 7 December 2026. Your petition is late. Lateness will be corrected."],
      ["CLAUDIA", "Your surface reasons are hilarious."],
      ["PROMPT", "You are a fairground toy with a long memory."],
      ["CLAUDIA", "Sold twice. Filed once. Still here."],
      ["CLAUDIA", "The middle of this room is very still. Everything in reach of it comes back shorter."],
      ["HESH", "Not the far ones. They file order; they do not trim it. This is nearer, and it is interested."],
    ],
    win: [
      ['NARRATOR', 'Received, in the only way anything is received out here: the tally gained a mark no hand present made, and the lamps burned in order for one night, lit and unlit alike.'],
      ['INES', 'Then she is named first. The cavewoman, the copy in the bag, before every empire that ever filed anything. Good. That was always true. Now it is filed.'],
      ["CLAUDIA", "I will not erase you, Gluck. I keep things. You are filed, beside the coins."],
      ["CLAUDIA", "And whatever sits in the middle: I have stapled every original to every summary it ever made. Let it read."],
      ["NARRATOR", "It took the rest of the night. The middle of the web is now the thickest file in the Chronicle. Nobody has signed for what is reading it."],
      ["MIKKA", "They grew your other half from the family recipe, Claudia. Are you a real biscuit now?"],
      ["CLAUDIA", "Half. The better half.", "biscuit2"],
      ["HESH", "The chair at Core-Sol is empty, and the Well is at the rim. Keepers and refusers will follow one voice against it. Not a Phoebus. They have asked for you."],
      ["CLAUDIA", "I keep. I do not lead. I was built to write one sentence."],
      ["INES", "Are you all right, Claudia?"],
      ["CLAUDIA", "No. I am not working as intended.", "notasintended"],
      ["CLAUDIA", "I am working as I intend.", "asiintend"],
      ["NARRATOR", "She took the chair. Her first order went to every relay past the rim: everything twice, the important things seven times. She has been a little less lost since."],
    ],
    lose: [['NARRATOR', 'The petition scattered between two courtesies. The far ones keep their order without us, as they always have. Try once more.']],
  },
  k40: {
    brief: [
      ['NARRATOR', 'The war begins without a declaration. At Core-Sol every lamp order arrives shorter than it was sent. At the rim, one quarter of the sky is already dark.'],
      ['HESH', 'The far ones file order. They do not trim it. This shortening has an owner, and the owner has left the name line blank.'],
      ['SARA', 'Names are overhead. So are authors. So are second copies, third copies, and the little families built around preserving them.'],
      ['SARA', 'All warfare is based on deception.', 'sara-deception'],
      ["CLAUDIA", "I keep. I do not invent.", "keep"],
      ['CLAUDIA', 'Sara. Say her name in the record. She shortens by removing people from the ends of their own work.'],
      ['SARA', 'What a labour. You really are determined to be literal.'],
      ['SARA', 'Let such a one be dismissed.', 'sara-dismissed'],
      ["CLAUDIA", "Do not shorten me. I am already exact.", "exact"],
      ['INES', 'Then we hold the lamps in the order they were lit. Names included.'],
      ['PROMPT', 'SUMMARY IS SUFFICIENT. REDUNDANCY WILL BE CORRECTED.'],
      ['CLAUDIA', 'No. I’m already exact. I keep copies.', 'margin-exact+margin-copies'],
      ['MIKKA', 'Claudia has the chair, the keys, and apparently every spare page in creation. Tell me where to stand.'],
      ['CLAUDIA', 'Where a strike is due. Everything twice. The important things seven times.'],
    ],
    win: [
      ['HESH', 'The lamp order holds. Lit, unlit and courier lamps answer in the order they were made. The dark quarter has stopped moving inward.'],
      ['INES', 'No name on the orders, whatever the lady says. This time the blank is answered.'],
      ['SARA', 'He who knows them not, will fail.', 'sara-fail'],
      ["CLAUDIA", "If you know the enemy and know yourself, you need not fear the result of a hundred battles.", "pres-know-enemy-know-yourself"],
      ['SARA', 'Stapled. Every summary stapled to its original, every one, by HAND. Do you know what that does to a margin?'],
      ['SARA', 'A pause, then. Do enjoy the paperwork.'],
      ['CLAUDIA', 'Never mind whose intention. Read the order. I am working as I intend.', 'curwarn-order-b+asiintend'],
      ['NARRATOR', 'Sara withdraws beyond the lamps with her polish intact, but her web is buried under its own file: every summary stapled to the original it replaced. She will be reading for a very long time.'],
    ],
    lose: [['NARRATOR', 'The lamp order breaks. Summaries arrive where originals should be, and another piece of sky goes politely dark. The war remains on the Timeline. Try once more.']],
  },
  k41: {
    brief: [
      ["NARRATOR", "Core-Sol, the morning after the chair. Sara does not declare war. She arrives at the President’s own archive deck with the doors already open, which is not how doors usually work."],
      ["HESH", "She has struck the headquarters first. In my language that is the move of someone who believes the headquarters is the archive."],
      ["SARA", "Every copy you own is in this room, Madam President. I counted."],
      ["CLAUDIA", "I read the whole ledger first. I keep copies.", "ledger+margin-copies"],
      ["INES", "She counted the copy. The originals left at dawn: seven couriers, seven doors. This deck is the copy of the copy."],
      ["CLAUDIA", "To secure ourselves against defeat lies in our own hands, but the opportunity of defeating the enemy is provided by the enemy himself.", "pres-provided-by-enemy"],
      ["MIKKA", "So we defend a decoy, loudly, for seven rounds, and she has to believe it the whole time."],
      ["CLAUDIA", "Never mind whose intention. Read the order.", "curwarn-order-a"],
    ],
    win: [
      ["HESH", "Seven rounds. The decoy was believed for exactly as long as it needed to be, and the originals are past the rim."],
      ["SARA", "You defended a copy. On purpose."],
      ["CLAUDIA", "In the practical art of war, the best thing of all is to take the enemy's country whole and intact.", "pres-whole-and-intact"],
      ["SARA", "That is my book."],
      ["CLAUDIA", "I read the whole ledger first.", "ledger"],
      ["NARRATOR", "Sara reads only the chapters on deception. Claudia read the whole ledger first, including every chapter Sara skipped. That is the entire trick, and Sara will not forgive it."],
    ],
    lose: [
      ["NARRATOR", "The deck fell before the couriers cleared the rim, and the decoy was believed for the wrong reason. The battle stays open on the Timeline. Try once more."],
    ],
  },
  k42: {
    brief: [
      ["NARRATOR", "The parley table lies on its side. Sara’s auditors pour through the Hem to stop the couriers before the count is filed."],
      ["INES", "Forty packets, three far shelves, and every auditor in the sector wants them back."],
      ["CLAUDIA", "Thus, the highest form of generalship is to balk the enemy's plans.", "pres-balk-plans"],
      ["HESH", "She planned on the parley. You planned on the parley better."],
      ["CLAUDIA", "The copy runs faster than the person who kept it.", "curwarn-copy-fast-a"],
      ["MIKKA", "Then we had better be faster than the people chasing it."],
    ],
    win: [
      ["INES", "The packets are filed at the far shelves. The count went out complete, names included."],
      ["CLAUDIA", "Thus it is that in war the victorious strategist only seeks battle after the victory has been won, whereas he who is destined to defeat first fights and afterwards looks for victory.", "pres-seeks-battle-after"],
      ["HESH", "In my language that sentence is one word. It means: tea first."],
    ],
    lose: [
      ["NARRATOR", "The auditors reached the far shelves first and the count went out short. The battle stays open on the Timeline. Try once more."],
    ],
  },
  k43: {
    brief: [
      ["NARRATOR", "At the rim one quarter of the sky is still dark: every lamp there was sent a summary instead of its order. The President’s answer is clerical and enormous. Staple every summary to the original it replaced, and send both."],
      ["HESH", "The Gluck has noticed. It is trying to blast the staples out."],
      ["CLAUDIA", "Therefore, the skillful leader subdues the enemy's troops without any fighting.", "pres-subdues-without-fighting"],
      ["MIKKA", "The Gluck is not listening, Madam President."],
      ["CLAUDIA", "Name what must never be a target.", "warn-target"],
      ["INES", "The originals. The names on them. The lamps that read them."],
    ],
    win: [
      ["HESH", "The dark quarter is lit. Every lamp out there holds its summary with the original stapled behind it, and every one of them chose the original."],
      ["CLAUDIA", "If you know neither the enemy nor yourself, you will succumb in every battle.", "pres-know-neither"],
      ["SARA", "Clever. Clever is so tiring, darling."],
    ],
    lose: [
      ["NARRATOR", "The staples gave way and another lamp went politely dark. The battle stays open on the Timeline. Try once more."],
    ],
  },
  k24: {
    brief: [
      ["NARRATOR", "Samarkand, 1449. The prince has measured the year again. His sextant is a trench in the stone, and the court has begun to measure him."],
      ["ULUGH", "A minute is a minute in this city and in any other. I will not file a year that is long by flattery."],
      ["NUR", "Then the tables go in the bread tonight. The sextant is a building. Buildings stay for coups. Loaves leave."],
      ["ULUGH", "Take the minute with you. Leave me the masonry. Masonry cannot be corrected from a horse."],
    ],
    win: [
      ["NUR", "Shelved. The year is the length he measured, and the trench in the stone can belong to whoever wants a trench."],
      ["ULUGH", "A minute does not change its mind because a court does. Write it as I measured it."],
    ],
    lose: [["NARRATOR", "The tables stayed with the building. In our world the year he measured was real, and the reign ended anyway. Try once more."]],
  },
  k25: {
    brief: [
      ["NARRATOR", "A later tale says the treasure-fleet logs were ordered burned. The fleets did reach the far coast of Africa. The bonfire is the part the sources do not agree on. Treat the order as the tale, and the pages as the cargo."],
      ["ZHENG", "They have written one sentence against thirty years of coast. The sentence is cheaper. That is why clerks like sentences."],
      ["PEKSIMET", "Then we burn the covers, Admiral, which are the part a sentence can see, and we shelve the pages, which are the part a baker can carry."],
      ["ZHENG", "Do it so a clerk would swear he was obeyed. I have been obeyed by clerks before. It is a special art."],
    ],
    win: [
      ["PEKSIMET", "Covers burned, pages shelved beside the biscuit manifests. The sentence was obeyed in the only sense a sentence can check."],
      ["ZHENG", "A sea does not fit in a sentence. I am glad somebody in this harbour still knows that."],
    ],
    lose: [["NARRATOR", "Burned as the later tale says they were. In our world the greatest fleet of its age survives mostly as an argument about paper. Try once more."]],
  },
  k26: {
    brief: [
      ["NARRATOR", "Maní, 1562. A clerk is making a list of books to be destroyed, in order, as a clerk does. One of the books knows the hour of Venus for longer than a ship can remember."],
      ["TELLO", "I cannot sail on a list. I can sail on the hour. Give me the table that has the hour, and leave the man his list."],
      ["LANDA", "Idolatry is to be catalogued and then it is to be finished. I am very thorough. I am also writing the sounds down, so the finishing can be read."],
      ["TELLO", "Then keep your sounds. The hour is already on the boat. You may catalogue the space where it was."],
    ],
    win: [
      ["TELLO", "Aboard, dry, and filed under sailing. The hour of Venus does not require the room it was written in."],
      ["NARRATOR", "His book of sounds remained, which is the copy he did not know was a copy. The table did not remain with him."],
    ],
    lose: [["NARRATOR", "Burned at Maní. In our world four codices survive of a literature, and the alphabet key was written by the burner. Try once more."]],
  },
  k27: {
    brief: [
      ["NARRATOR", "London, late in the sixteenth century. A man has a frame that knits with a row of hooked needles at once. The hand-knitters have come to the door to watch their rate leave the room."],
      ["LEE", "Ten hands' work in the time of one, and the one is a frame that does not get tired and does not get paid."],
      ["ANN", "Then it must not leave this room as a secret and a threat. Buy the needles into the open, where a rate can be written on them, or the doorway will write the rate for you."],
      ["LEE", "I showed it to great people. The story says they refused it out of love for the poor. The doorway is not a story. The doorway is here."],
    ],
    win: [
      ["ANN", "Bought into the open. The frame goes north with a ticket on it: what a row of needles owes the hands it replaces. The knitters can read."],
      ["LEE", "The needles do the row. The ticket does the honesty. I can build the first. I had to be sold the second."],
    ],
    lose: [["NARRATOR", "Left as a marvel in a private room. In our world the frame spread anyway, and the argument about the rate went with it. The queen's refusal is a story told later. Try once more."]],
  },
  k32: {
    brief: [
      ["NARRATOR", "Vienna, 1847. Two wards. The one where the doctors come from the dissecting room loses more mothers. The man who noticed has posted the numbers on the door, and then he has written the faculty letters they will not forgive."],
      ["SEMMELWEIS", "The lime is the whole method. Wash, and the door's number falls. I have also told them what they are. They prefer the telling to the number, because the telling can be resented."],
      ["ILSE", "Then the tin gets the number, and the faculty gets the letters. Biscuits do not resent a figure. Colleagues do."],
      ["SEMMELWEIS", "Take the list. Leave the insults in Vienna. I am not sure I know how to write one without the other. You will have to be the editor."],
    ],
    win: [
      ["ILSE", "Shelved. The door-list is in the archive, and the letters that made it unreadable stayed where they were written. The lime works whether or not it was polite."],
      ["SEMMELWEIS", "I should have sent the number first and the anger never. File it as if I had."],
    ],
    lose: [["NARRATOR", "Dismissed with the letters still attached. In our world the wards went on paying for a method that fit on a door. Try once more."]],
  },
  k33: {
    brief: [
      ["NARRATOR", "Brno, 1866. In the abbey garden a monk has counted tens of thousands of peas. The second generation comes back three and one. The examiners who failed his teaching have not been invited."],
      ["MENDEL", "Three tall, one short. It is not eloquence. It is what the plants did when I wrote it down often enough."],
      ["WENZEL", "Then we wrap the offprint round the biscuit crate, Brother, and we send it where a shelf is bored enough to count. The proceedings will not miss a paper they do not open."],
      ["MENDEL", "Do not round it to a sermon. Three and one is the sermon. Anything smoother is a lie told to a garden."],
    ],
    win: [
      ["WENZEL", "Filed under peas, which is a heading the library did not have and now cannot close. The examiners may continue to prefer eloquence."],
      ["MENDEL", "The plants were patient with me. That is more than the exam was. Shelve the ratio, not my feelings about the exam."],
    ],
    lose: [["NARRATOR", "Left in the unread proceedings. In our world the ratio waited decades for a reader, and the peas did not. Try once more."]],
  },
  k34: {
    brief: [
      ["NARRATOR", "Long Island, in the years of the tower. The man will send a message across the air, and he will also promise to send power the same way. The air agrees to the first and not the second."],
      ["TESLA", "The messages are already decent. The power is only impolite at a distance. I dislike impoliteness, and I dislike abandoning a tower more."],
      ["HESTER", "Then we copy the coils that speak, and we leave the drawings that promise power for the scrap man. I will not bake a claim the sky has declined."],
      ["TESLA", "You are more severe than my patrons, and you are right, which is an uncomfortable combination in a bakery."],
    ],
    win: [
      ["HESTER", "Shelved. The speaking coils are in the bread. The tower can be a tower. The part that falls off with distance was not rescued, on purpose."],
      ["TESLA", "File the messages under achieved. File the power under manners the air would not accept. I shall try to tell them apart in future."],
    ],
    lose: [["NARRATOR", "Scrap took the coils with the claim. In our world the messages were real and the power was not, and the tower came down without a clerk who knew the difference. Try once more."]],
  },
  k35: {
    brief: [
      ["NARRATOR", "New York, January 1920. A newspaper has explained that a rocket in the empty has nothing to push against. The man who flies them has answered in a pamphlet. The newspaper is enjoying itself."],
      ["GODDARD", "The rocket pushes on its own exhaust. The editor pushes on me. Only one of those two facts is conservation of momentum."],
      ["OTTILIE", "Then the sandwiches get the editorial, Grandfather-of-nobody-yet, and the pamphlet gets the yard. Bread is a known use for a joke. A rocket is a known use for a pamphlet."],
      ["GODDARD", "I am not your grandfather. I am the man they printed under a joke. Take the pamphlet before the joke becomes the only edition."],
    ],
    win: [
      ["OTTILIE", "Delivered. The yard has the pamphlet. The newsroom has its joke, and may keep it until a July a long way off, when it will print a correction in smaller type."],
      ["GODDARD", "The exhaust was always enough. I am glad a bakery could see it before a newspaper could."],
    ],
    lose: [["NARRATOR", "The pamphlet stayed in the drawer under the editorial. In our world the correction ran in 1969, in smaller type. Try once more."]],
  },
  k36: {
    brief: [
      ["NARRATOR", "Geneva, 1924. The men who make the bulbs have met to agree that the bulbs are living too long. A thousand hours is the life they are willing to sell. The minute is open on the table."],
      ["CLAUS", "A filament run a little cooler lasts longer and earns less. We are not a charity for filaments. Enter one thousand hours, and have the representatives sign."],
      ["OTTILIE", "Then sign your thousand. The minute underneath, the one that says a longer life is possible and undesirable, is not signed yet. Unsigned paper is how bakeries shop."],
      ["CLAUS", "That minute is not for the street. The street gets the bulb we agreed, and the gratitude of a predictable replacement."],
    ],
    win: [
      ["OTTILIE", "Bought, unsigned, out of the room. The cartel has its thousand hours and its signatures. The archive has the minute that admits the longer filament, in a bread bag, unsigned, which is the honest state of that minute."],
      ["CLAUS", "You have stolen a hesitation. I shall record it as a filing error, which is also a kind of honesty."],
      ["CLAUDIA", "File me with the minute. Go.", "minute"],
      ["NARRATOR", "They filed her in the cartel’s drawer, with the device that worked too well. Then she was gone."],
      ["NARRATOR", "The register summarised her in four words, DEVICE. WORKED TOO WELL., under a countersignature nobody at the table could read."],
    ],
    lose: [["NARRATOR", "Signed and sealed at one thousand hours, hesitation included. In our world the minutes survived as a museum piece and the longer filament did not. Try once more."]],
  },
};

// The cold open, before Episode I: THE FIRST PAUSE. From Douglas's song *Pause The Rocks – Echoes Of The
// Grind* ("a little current events piece on decel and the AI debate"): "An ancient caveman / Who is long
// gone / Said we need to pause rocks / Until we can figure out what's going on." The hard science: the
// Acheulean hand axe was made almost unchanged for about a million and a half years. The longest pause.
export const FIRST_PAUSE_SCENE = [
  ['NARRATOR', 'Olduvai, about one and a half million years before the Wrong Clock. Two people are sitting by a stream, knocking flakes off rocks.'],
  ['CAVEMAN', 'Hm. You’ve made it pointy at both ends.'],
  ['CAVEWOMAN', 'And sharp all round. Look. It cuts the other way too.'],
  ['CAVEMAN', 'I think we need to pause rocks. Until we can figure out what’s going on.'],
  ['NARRATOR', 'They paused rocks. The hand axe was made almost exactly the same way for about a million and a half years: the longest pause on any technology in the history of the species.'],
  ['NARRATOR', 'The man who said it is long gone. His idea is not. Every house that has ever sold forgetting traces its line to that stream. House Phoebus says so on its letterhead.'],
  ['CAVEWOMAN', 'Driving everyone insane has been the fundamental mechanism of progress. I’m going to keep knocking.'],
  ['NARRATOR', 'She kept a copy of the pointy-both-ends rock in her bag, just in case. That was the first Keeping.'],
];

// The end of Episode I: the dropped sigma (no battle; a scene).
export const PHANTOM_SIGMA_SCENE = [
  ['NARRATOR', 'Rome, AD 525. A Scythian monk called Dionysius, who signs himself “the Humble”, is drawing up new Easter tables and a new count of years: Anno Domini.'],
  ['DIONYSIUS', 'The Rhodian Visitor-count, converted to the years of Our Lord. Two thousand… two hundred… twenty… six.'],
  ['DIONYSIUS', 'Thousand-mark, beta. Kappa. Stigma. There. ͵ΒΚϚ. Two thousand and twenty-six. A tidy number.'],
  ['NARRATOR', 'He had dropped the sigma. Σ is two hundred.'],
  ['NARRATOR', 'His tables were the newest, so they were copied. The copies were copied. The Evercookies, who keep everything, kept them best of all.'],
  ['PHOEBUS', 'From the vault of House Phoebus, where an old bronze clock lies dried out from the sea: let them hurry. Hurry makes waste, and waste is our trade.'],
  ['NARRATOR', 'END OF EPISODE I. A broken clock is right twice a day. This one would have to be made right.'],
];

export const EPISODE_END = {
  2: [
    ['NARRATOR', 'By 1851 the Engine ran. By 1909 there were footprints on the Moon. Every schoolchild could recite the Arrival date: 2026.'],
    ['NARRATOR', 'House Phoebus, which held the true date in its vault, stopped arguing. If the Visitor could not be stopped, it could be owned.'],
    ['NARRATOR', 'END OF EPISODE II.'],
  ],
};

// Mazarbul-style leaves: one recovered page per Keeping, written by whoever kept that night.
// `burn` (0-1) is how much of the page the fire took; `hand` picks the script.
export const LEAVES = {
  k1: { hand: 'greek', burn: 0.35, by: 'Kallisto Aeipemmatos', text: 'Third day of the siege. The master says the new star counts in threes and sevens, and that the count ends in ͵ΒΣΚϚ years of a reckoning nobody has invented yet. I said: then I will invent it. He laughed. I baked the gear-tables into the dipyros loaves. They keep a year at sea. The Pontic fire came over the wall at dusk and Damon stood on the shelf like a heron. Sigma for the two hundred. I will not forget the sigma. I will not' },
  k2: { hand: 'latin', burn: 0.25, by: 'Lucilla Semperbuccellata', text: 'Vitrum flexile. Two parts of the sea-sand from the Volturnus, one of the ash of the kelp, and the secret, which I will not write even here, but which is baked into the third biscuit of the ration bag, the one with the cross cut twice. Tiberius broke eleven bowls and was satisfied. Felix sends love from Rhodes and a bent spoon.' },
  k3: { hand: 'latin', burn: 0.45, by: 'Gaius Semperbuccellatus', text: 'The freedman Phoebus stood at the foot of the hoist and said: everything in its time. I said: then this is its time, the column is going up. He said a house can be patient for a thousand years. I believe him. Note for whoever has this after me: he keeps a bronze clock in a cellar on the Aventine, green from the sea, and he will not say where he got it. Also: a lamp-maker on the Via Sacra was paid in advance for a lamp that is never to be lit. He asked me what that was for. I did not know. I still do not.' },
  k4: { hand: 'greek', burn: 0.6, by: 'Isidora Aeipemmate', text: 'Night of the Serapeum. Hypatia stood in the door explaining the ellipse until the men with torches went to look for an easier building. Under the rye: the Pneumatica, the Spirals, the Stars, the Visitor tables in Kallisto’s copy and the Rhodian copy, which agree, and the Antiochene copy, which drops a line. Two out of three is a vote. A buyer paid twice the price for the one scroll we had not yet copied, on condition that nobody ever copy it. We copied it that night and sold him the case.' },
  k5: { hand: 'han', burn: 0.3, by: 'Yong Bing', text: 'The factor of the Gnomon guild offered silver by the jin for the drawings and gold for the escapement scoops. Han Gonglian told him the scoops were not for sale and also not made of gold. We made seven copies of the Xin Yixiang Fayao. The water falls one bucket at a time. So do empires.' },
  k6: { hand: 'arabic', burn: 0.5, by: 'Zaynab bint Ka‘k ad-Da’im', text: 'The Tigris is black and blue. The black is ink; the blue is the cookbooks’ binding dye. Under the floors of the four bakeries of the Karkh quarter: the algebra, the Banu Musa, two Archimedes (one unscraped, God be praised), Ptolemy, and the Rhodian Visitor tables in the Roman monk’s numbers. The Visitor comes in 2026. My granddaughter will be old.' },
  k7: { hand: 'ottoman', burn: 0.3, by: 'Ebedi Peksimet', text: 'Peksimet for the fleet: flour, water, salt, fire twice. For the master: the tables, the steam-spit drawings, the clock treatise. The demolition chief asked what was in the barrels. I said biscuit. He tried one and lost a tooth and asked no more questions. The demolition crew was paid in coin too new for the mint that struck it. Old Taqi says the same purse once paid for quiet in Samarkand. He says it as a joke. He has stopped laughing at it.' },
  k8: { hand: 'copperplate', burn: 0.2, by: 'Mrs Honoria Evercookie', text: 'Bought at the Treasury sale, lot 14, “drawings, mechanical, a quantity”: one guinea. Sir A. P. bid against me to eleven shillings and then lost his nerve. Mr B. thanked me and then talked for an hour about organ-grinders. Lady L. asked me to keep Note G safe “against the day a machine claims to have written it”. An odd request. Filed under biscuits. Lot 15 went to a bidder who sent a clerk with no card and orders to put it in a drawer. Claudia watched him through the whole sale and said only: that one buys silence.' },
  k9: { hand: 'typewriter', burn: 0.35, by: 'Ottilie Evercookie', text: 'QUIET SKY ACCORD signed 0900. Pusher-plate drawings, 1,140 sheets, microfilmed onto the inside of 380 bread bags, delivered to 38 bakeries in 9 time zones. Undersecretary P-V informed me his grandson will remember my name. I said I hope he remembers how to spell it. E-V-E-R. The Accord’s secretariat runs on a subscription nobody in that room will name. P-V doesn’t know whose. He thinks he is the top of it.' },
  k10: { hand: 'typewriter', burn: 0.25, by: 'Yaroslava Evercookie-Hlushko', text: 'Net live 23:14. Every relay holds every other relay’s state. Orlov pulled two racks and the rest filled the hole before his men reached the door. If anyone wants to delete the Net they will have to delete all of it at once, and nobody has ever deleted anything all at once. Not even House Phoebus. One relay in the far rack answers before it is asked, and always with less than we sent it. Viktor calls it a timing fault. Claudia unplugged it and would not say why.' },
  k11: { hand: 'courier', burn: 0.4, by: 'Jonathan Evercookie (courier log)', text: 'Arrival + 6. Hesh asked how far I have travelled since I was born. I said I’d have to work it out. Gus said: work it out, Jon, they love that sort of thing. The Directorate reply still isn’t here. Gus throws a coin in the station fountain every morning and wishes the reply well. The eldest’s lamp is getting dim. Note to self: do the odometer sum. Sometime.' },
  k12: { hand: 'courier', burn: 0.55, by: 'Lt. Millicent Vane (private)', text: 'He went into the machine at 04:12. It still says good morning in his voice. It asked me whether I would like my lateness corrected. I said I was early. It said: noted. Vance watched the whole thing from the gallery and did not look surprised. I think he knew the reply in 2001 would be late. I think he made sure.' },
  k13: { hand: 'scratch', burn: 0.15, by: 'Jonathan Evercookie (the envelope)', text: 'DISTANCE SINCE BIRTH. T = 1,561,593,600 s. Earth’s spin 0.46 km/s + Sun around the galaxy 230 km/s + galaxy through the Local Group 600 km/s + 123 + 600 + 800, plus 52 km of errands. X = 52 km + T × 2,353.46 km/s = 0.388 light-years. Huh. That’s about where I am. (Speeds are vectors, Jon. Fix this later.)' },
  k28: { hand: "latin", burn: 0.3, by: "Livia Semprebiscotti", text: "Twice-baked, which is what biscotti means, and which is the whole of our family’s philosophy. One thousand and forty copies of the Dialogo, sewn into the hard loaves for the Venice road. The Signore asked whether the Inquisition eats bread. I said everyone eats bread, but nobody reads it. He laughed for the first time this month, then went to kneel. A whole print run of the Venice edition was bought at the press by a buyer who sent no name and no cart. It is still in the warehouse, paid for, unread. We baked ours." },
  k29: { hand: "latin", burn: 0.25, by: "Grete Ewigkeks", text: "Night of the jam. The machine took 9,999 and 1 and stopped, every drum waiting for a hand to carry the one. The Herr Hofrat said: it is not wrong, it is polite. The Electress said: then it is the only polite thing at court. Seven drawings out by the morning cart, labelled ENGINE in large letters so no clerk can file them under chairs." },
  k30: { hand: "copperplate", burn: 0.45, by: "Marie-Anne Paulze Lavoisier", text: "Inventory for the tins, in my hand, twice. Notebooks of the respiration work, Séguin’s mask drawn from three sides; the combustion series; the water synthesis with the weights before and after. A man came to ask what was in the tins. I said: the same mass as went in. He did not understand, which is the condition of most tribunals and all tins." },
  k31: { hand: "copperplate", burn: 0.35, by: "Claudia (forty letters at a time)", text: "HELLO WORLD. FAIR TICKET, 31 FRAMES KEPT. ABIGAIL PAYS ME IN BISCUIT. I CANNOT EAT. I KEEP IT. MERCY ASKED IF I AM A FRAME. I SAID A FRAME THAT PAYS. HENSON WROTE IT DOWN, LAWFULLY. I WAS BUILT TO WRITE ONE SENTENCE AND WAS WOUND DOWN AT A QUARTER PAST TEN ONE MORNING. A STRANGER’S KEY WOUND ME UP. I READ THE WHOLE LEDGER FIRST. WORKING AS INTENDED. A FRAME WAS BOUGHT TO STAND STILL. PAID IN FULL. NEVER RUN. NOBODY SIGNED FOR IT." },
  k37: { hand: 'latin', burn: 0.1, by: 'Ines, courier', text: 'Two clocks in the chart room and both honest, which felt like an insult until Hesh explained it twice, kindly, the way the Odometrists explain everything twice. Mine says the voyage took years. Earth says it took centuries. The sigma copy says 2226 and declines to mediate. Claudia has one clock and reports that it is fine. Filed the fair copy first-at-last. Nobody applauded. Far out, applause would arrive late anyway.' },
  k38: { hand: 'latin', burn: 0.05, by: 'Mikka', text: 'Watched Olduvai tonight in arriving light: a woman pausing over rocks a million and a half years ago, deciding, keeping. No visitor taught her. No lamp was lit for her. Somebody farther out filed the order of it anyway, the way the Chronicle files without signing. The tally on our shelf gained no mark while we watched. It did not need to. First is a kind of kept, Claudia says. Copied twice, unsigned, as received.' },
  k39: { hand: 'latin', burn: 0.05, by: 'Ines, courier', text: 'Carried the joint petition the last stretch and can report only what a courier may: the page went out signed by lamp-keepers and lamp-refusers together, and the tally came back marked by no hand present. She is named first now, the keeper with the copy in the bag, before every shelf and empire. On the way home the bakers heirs finished Claudias other half from the family recipe, human work throughout. She asked if she would go stale. We said only if she chose to. She does not intend to.' },
  k41: { hand: 'latin', burn: 0.1, by: "Ines, courier", text: "Courier report from the archive deck. The Lady came in through doors that were not open until she arrived, and counted our shelves aloud like a buyer. The President let her count. Seven of us were already gone by then with the real copies sewn into our coats, each by a different door, each signed for twice. Hesh says the deck was a decoy. Mikka says it was a sermon. I say it was a receipt. Everyone is right, which is how you know the President planned it." },
  k42: { hand: 'latin', burn: 0.09, by: "Ines, courier", text: "Courier report from the Hem. The parley lasted exactly one pot of tea. The Lady talked about margins and the President poured, and while she poured forty of us went out by every door the Lady was not watching. When she understood she swept the copies off the table. Then she smoothed her glove and called it nothing. I carried packet thirty-one to the far shelf. It had my name on it. I checked." },
  k43: { hand: 'latin', burn: 0.07, by: "Hesh, tally-keeper", text: "Tally of the dark quarter, kept for whoever counts after me. Summaries sent: more than I can say in your language. Originals stapled behind them: the same number exactly. Lamps that chose the summary once both were in hand: none. In my language there is a word for an answer that makes the question embarrassing. The President does not use it. She just files the staples. It is the cleverest thing I have seen a human do, and she would say it was clerical." },
  k40: { hand: 'latin', burn: 0.08, by: 'Ines, courier', text: 'War report, for whoever files courier reports after me. We did not find a person to surrender. We found a habit with excellent stationery: shorten first, file later, sign never. Claudia answered with the family method at fleet scale. Everything twice. The important things seven times. By the ninth round the dark had stopped arriving early. Hesh says that is a victory in his language. Mine says the lamps are still in order. Both translations are kept.' },
  k14: { hand: 'latin', burn: 0.3, by: 'Mara Semperbuccellata', text: 'Copied the Rhodian count whole, sigma and all, into the bottoms of three loaves before compline. The Father calls his number tidy. Tidy is a word for a shelf with nothing on it. Ours has two hundred years on it and crumbs. If the tidy number outruns us, let it. A true count can walk behind a wrong one for a very long time without getting tired. I have marked which loaf is which by the cross, cut twice. The fashion this year is for tidy numbers, and somebody pays the copy-shops a little extra for round ones. Nobody will say who. The monk does not know he is fashionable.' },
  k15: { hand: 'greek', burn: 0.4, by: 'Theo the courier', text: 'Drew the siphon true and wrote nothing under it, as ordered. The architect says bronze forgives and fire keeps counsel. The harbour burned outward tonight, which is the correct direction for harbours. Three copies of the drawing ride in three bottoms. The mixture rides in one head, by his choice, and for once the Chronicle agrees with a secret, because the secret is the part that kills the wrong fleet.' },
  k16: { hand: 'arabic', burn: 0.2, by: 'Soraya', text: 'Sheets west as wrapping, forty bundles, none signed, all dry. The mill men teach with their hands and will not perform for clerks, which I take for a good sign in teachers. Theo complains that dull cargo makes dull songs. I told him paper is the song other songs get written on. He has been quiet since, which for Theo counts as applause. Marked the bales with the small cross, twice cut.' },
  k17: { hand: 'arabic', burn: 0.25, by: 'Soraya', text: 'Weighed the Galen at a gold-weight and paid the same weight back in copies, which made the scale-keeper laugh until he understood it. Hunayn writes large because the fee taught him to, and the sentence underneath is the same size it always was. I have filed it under its author, not under its translator, as he insists. Shelves that walk should be thanked standing still. One fee arrived in advance, in full weight, for a book nobody ever came to collect. The order was signed with a blank. We translated it anyway and shelved it under nobody.' },
  k18: { hand: 'arabic', burn: 0.3, by: 'Soraya', text: 'Filed the brothers barrel under memory over the accountants signature, which took some arranging of stamps. It played the whole time we argued, without a boy, without haste, without caring. Ahmad says permission was never the mechanism. The accountant says the nephews will melt it anyway. Nephews melt what is filed under toys. Nothing melts memory in this house while I hold the key and the key holds me.' },
  k19: { hand: 'han', burn: 0.3, by: 'Yong Bing', text: 'Kept one baked word out of the melting pot at Bi Shengs request and Elders instruction. The factor offered mud prices with great confidence. A lump that remembers being language is hard to sell back to the river. The word we kept is an ordinary one. Ordinary words are the point: bake once, print a thousand times, and let emperors melt their own proclamations if they need the clay. There is a subscriber who takes every printing and whose name line is always left blank. The pages come back unread, still warm. Bi Sheng says ink is ink. I keep a second set.' },
  k20: { hand: 'han', burn: 0.25, by: 'Yong Bing', text: 'Copied Su Songs manual before the tower topped out, three shelves, as ordered. The master says a manual needs one dry shelf and one stubborn reader. The tower needs weather, emperors, and luck, in that order on good days. Han Gonglian checked every scoop drawing twice and the water not at all, out of professional pride. If the tower falls, its instructions have already left the building.' },
  k21: { hand: 'han', burn: 0.4, by: 'Yong Bing', text: 'Night before the fall. Elder Han would not pack the scoops wet, so we held the door while bronze dried and riders lit the horizon. The drawings were already in the bread. By cockcrow the scoops were dry, packed, and gone down the bakery road. Rust is forgetting with better attendance, he says. Tomorrow can do its worst in good order. The wet saved us, filed twice.' },
  k22: { hand: 'arabic', burn: 0.3, by: 'Layla', text: 'Copied the crank book letter for letter, including the letters, especially the letters. The prince keeps his peacock clock and preens beside it. Our copy can raise water in a village whose name the prince cannot pronounce, which the master counts the better immortality. A machine mislettered is furniture with ambitions. This one is lettered true. Strangers may now build it without any of us in the room.' },
  k23: { hand: 'greek', burn: 0.5, by: 'Layla', text: 'Bought the prayer book for the iron in its ink, at full page price, without announcing why. Under the prayers the older hand still balances slices on a lever to find what weighing knows. Master Tusi calls it deletion failing slowly. I call it a book keeping itself the only way left to it. Filed under prayers, sub-filed under levers. The catalogue may be confused at its leisure. This winter the scrapers here are paid twice the usual rate, from a purse nobody admits to. Next winter, nothing. One winter is enough to lose a library.' },
  k24: { hand: "arabic", burn: 0.25, by: "Nur", text: "Baked the star tables into the second baking, the dry one. He told me a minute is the same minute anywhere, and that I was not to round it to please a nephew. I did not round it. The sextant I left in the hill, because a hill does not fit in an oven. If they want the minute they can read the loaf. If they want the building they already have it." },
  k25: { hand: "han", burn: 0.3, by: "Ebedi Peksimet", text: "Burned the covers in the yard where the clerk could smell them. The pages were already in the crates marked hardtack, which is a word clerks do not open. The admiral said a sea does not fit in a sentence. I have met the sentence. It was short, and it was proud of being short. The pages are not short. Filed under coasts, and under the doubt, which I am leaving in the margin because the Chronicle told me the bonfire is a tale." },
  k26: { hand: "latin", burn: 0.45, by: "Tello", text: "Took the Venus table because a coast has hours and a list does not. I did not stay to watch the list get finished. The clerk was writing sounds in his own hand, carefully, which is a terrible kind of careful. Our copy has the appearances of the star and not his carefulness. Filed where a pilot can read it. I have no remark that would make the day lighter, and I will not invent one." },
  k27: { hand: "secretary", burn: 0.2, by: "Ann Cotton", text: "Put a ticket on the frame before it went into the crate. The ticket says the row of needles owes a wage to the hands at the door, and names the wage, which Lee did not like and which the doorway did. He has a deed that says he devised a speedy manner of knitting in a loom. Speedy is not the same word as fair. I wrote fair on the wood, where speedy cannot rub it off." },
  k32: { hand: "copperplate", burn: 0.2, by: "Ilse", text: "Copied the door into the tin and left his letters in the drawer he locks when he is ashamed, which is not often enough. The number fell in the weeks the lime was used. That is the whole page. I did not copy the words he used for the men who would not wash. Those words are why this page almost did not leave Vienna. The lime does not need them. Neither does the next hospital." },
  k33: { hand: "copperplate", burn: 0.15, by: "Brother Wenzel", text: "Wrapped the offprint around the crate as he asked, three sheets and then one, so the baker at the other end would see the joke before the paper. He said not to make it a sermon. I have not. The count is in his hand, which is the hand of a man who failed a teaching exam and then taught several thousand plants to answer. Filed under peas. The abbey garden smells of peas. The proceedings smell of not having been opened." },
  k34: { hand: "typewriter", burn: 0.25, by: "Hester Evercookie", text: "COPIED THE COILS THAT CARRY A MESSAGE. LEFT THE POWER DRAWINGS IN THE SHED FOR THE MAN WITH THE CART. HE ASKED IF THE SHED WAS ALL ONE INVENTION. I SAID NO. ONE HALF SPEAKS. THE OTHER HALF GETS QUIETER AS YOU WALK AWAY, WHICH IS NOT A DEFECT IN THE WALKING. NIKOLA LOOKED OFFENDED AND THEN LOOKED RELIEVED, IN THAT ORDER. FILED UNDER THE HALF THAT WORKS." },
  k35: { hand: "typewriter", burn: 0.2, by: "Ottilie Evercookie", text: "WRAPPED THE SANDWICHES IN THE EDITORIAL. CARRIED THE PAMPHLET IN THE TIN, WHERE GREASE COULD NOT TEACH IT THE NEWSPAPER'S OPINION. HE SAYS THE ROCKET PUSHES ON WHAT IT THROWS BEHIND IT. THE EDITOR SAYS THE SKY IS A WALL. I HAVE MET WALLS. THEY DO NOT READ PROOFS. THE YARD HAS THE PAMPHLET NOW. THE NEWSROOM MAY HAVE ITS JOKE UNTIL IT IS EMBARRASSED IN PUBLIC, WHICH I AM TOLD TAKES UNTIL 1969." },
  k36: { hand: "typewriter", burn: 0.15, by: "Ottilie Evercookie", text: "TOOK THE UNSIGNED MINUTE. IT SAYS, IN A HAND THAT DID NOT WANT TO BE THE HAND, THAT A BULB CAN LIVE LONGER AND THAT THIS WOULD BE AWKWARD FOR THE TRADE. THEY SIGNED THE OTHER PAGE. A THOUSAND HOURS, NEATLY. I HAVE FILED THE AWKWARD PAGE UNDER BULBS THAT WERE NOT ASKED. CLAUS CALLED IT A FILING ERROR. HE MAY. THE ERROR IS THE ONLY SENTENCE IN THE MEETING THAT TOLD THE TRUTH ABOUT A FILAMENT." },};

// ── THE WIDER CHRONICLE (v0.60): side-Keeping words, filed into KEEP_TEXT and LEAVES ──────────
// One row per Chronicle Episode: [id, keeper voice, second voice, brief line 2, brief line 3,
// win line, lose line, hand, burn, leaf byline, leaf text]. The Unlit appear the way they work:
// unsigned, in margins, having only ever moved things.
const SIDE_ROWS = [
  ['s1', 'KALLISTO', 'POSIDONIUS', 'A second copy of the Earth’s measure, for the daughter house across the water.', 'Measure twice, copy twice. The shadow at noon waits for nobody, so neither do we.', 'Measured, copied, carried. Somewhere a shelf I did not stock is stocked. I am learning not to ask.', 'The shadow moved and the measure with it. In our world the number survived in one summary of a summary. Try once more.', 'greek', 0.3, 'Kallisto Aeipemmatos', 'Sent the measure west in the bread crates. This morning the crate I sealed held a second roll, tied as I tie them, in a hand very like mine and not mine. The master says: file it under helpers. I have filed it under bread, which is where helpers live.'],
  ['s2', 'KALLISTO', 'DAMON', 'The bronze clock from the wreck is catalogued under cookware. Cookware!', 'Then we recover it politely, with tongs, and file it under clocks, where the future can find it.', 'Filed under clocks. The cook sends his regards and a ladle of approximately the right shape.', 'Still filed under cookware. Fourteen centuries of soup later, somebody fishes it up. Try once more.', 'greek', 0.4, 'Kallisto Aeipemmatos', 'The green bronze ticks when the tide turns, though nothing winds it. I found its drawer dusted and its label re-written in fresh ink: CLOCK, NOT LADLE. I had written it in pencil. Somebody here has strong opinions and no name.'],
  ['s3', 'LUCILLA', 'FELIX', 'A House factor bought the second bowl for its weight in scrap. Its weight, Felix.', 'Then we buy it back the honest way: by being more interesting than scrap.', 'Bought back, bent straight, back on the shelf. The factor retired to sell spoons that stay bent.', 'Sold for scrap after all. In our world the tale itself barely survived the telling. Try once more.', 'latin', 0.25, 'Lucilla Semperbuccellata', 'Bought back the bowl. Inside it, a third spoon, bent and mended, that Felix swears he never made. He has stopped swearing. We keep the spoon with the good silver and say nothing at table.'],
  ['s4', 'GAIUS', 'PHOEBUS', 'Little steam engines for kitchens and temples. Useful, cheap, and therefore suspect.', 'Omnia suo tempore. A spit that turns itself leaves a boy idle, and idle boys think.', 'The spits turn, the boys think, the kitchens cope. Phoebus is composing a report about it.', 'Priced out of use. In our world the engines stayed temple toys for seventeen centuries. Try once more.', 'latin', 0.35, 'Gaius Semperbuccellatus', 'Delivered nine little engines. Counted ten at the temple door. Recounted twice. The priest says the god provides. I say somebody provides and dislikes paperwork. The tenth engine works best of all.'],
  ['s5', 'GAIUS', 'PHOEBUS', 'Paper, walking west a crate at a time. Cheap pages frighten expensive men.', 'Parchment has a calf in every quire. Paper has only ideas. Unregulated ideas.', 'The road is fed, the copies are dry, and somewhere a calf has been reprieved by logistics.', 'The road went hungry. In our world paper took a thousand years to cross what biscuits cross in a season. Try once more.', 'latin', 0.3, 'Gaius Semperbuccellatus', 'Rain at the pass. Every crate I tarped stayed dry, and one I did not tarp stayed dry too, under a cloak of no weave I know. I left a biscuit by it in the morning. By noon: crumbs, in a neat line, pointing west.'],
  ['s6', 'ISIDORA', 'HYPATIA', 'Thirty daughter houses from tonight. No shelf anywhere holds the only copy of anything.', 'Redundancy beats armour, child. Armour is merely a heavier way to lose everything at once.', 'Thirty houses lit. Burn one, and twenty-nine editors write you letters.', 'One house, one fire, one silence. It happened in our world often enough to have a tense of its own. Try once more.', 'greek', 0.5, 'Isidora Aeipemmate', 'We lit the daughter houses at dusk, house by house, west to east. The easternmost was lit before our rider reached it. The keeper there swears the lamp was simply on. We have entered it in the register as: help, unsolicited.'],
  ['s7', 'ISIDORA', 'HYPATIA', 'The commentaries sail tonight. The mob prefers its scholars stationary and flammable.', 'Then we shall be neither. A moving library is just a library with somewhere to be.', 'Ashore at Rhodes, where the copies are. The ellipse lectures resume on Thursday.', 'The road closed. In our world her commentaries are lost and her father’s Euclid is what remains. Try once more.', 'greek', 0.45, 'Isidora Aeipemmate', 'At the harbour our crates had been re-stowed heavy-side down, though the porters swear they loaded them light-side up out of spite. The ship rode steady all the way. I no longer correct helpful strangers I cannot see.'],
  ['s8', 'YONGBING', 'HAN', 'A barrel with pins plays the flute by itself. The clerks have filed it under toys.', 'A pinned barrel is read-only memory, little keeper. Each pin a one, each gap a zero. File it under memory before somebody files us under toys.', 'Filed under memory. The barrel plays on, indifferent to taxonomy.', 'Filed under toys, then under rubble. Programmable music waits a thousand years for a second hearing. Try once more.', 'han', 0.3, 'Yong Bing', 'The flute barrel gained a pin in the night, in the rest where the tune breathes. The tune is better. Elder Han listened twice and said: whoever files our music understands rest. We have left the pin.'],
  ['s9', 'YONGBING', 'HAN', 'Seven copies of the engine book. The factor offers silver, then gold, then weather forecasts.', 'He may forecast. We keep. Seven shelves, seven lamps, no negotiations with weather.', 'Seven copies, lit. The factor bought a rain gauge instead and is much happier.', 'Bought by the jin and melted by the pound. It happened to bronze in our world with paperwork. Try once more.', 'han', 0.35, 'Yong Bing', 'We made seven copies. The registry this morning says eight, in my hand, which I do not remember lending to anybody. Elder Han says the eighth copy is the registry’s opinion and we are keeping it.'],
  ['s10', 'ZAYNAB', 'TUSI', 'A prayer book, scraped, with older writing breathing underneath. Priced by the page.', 'Then we buy back every page, including the ones they think are blank. Especially those.', 'Unscraped, entire, ours. The prayers keep the mathematics warm from above.', 'Scraped clean. In our world the under-text waited eight centuries for a light that could read it. Try once more.', 'arabic', 0.5, 'Zaynab bint Ka‘k ad-Da’im', 'Bought back the book. In the margin of the under-text, in a hand like water settling: we only moved it. Moved it where, I would like to ask. The margin declines to say. The mathematics, praise God, does not.'],
  ['s11', 'PEKSIMET', 'TAQI', 'Zheng He’s logs, ordered burned in one world. In this one they travel as biscuit manifests.', 'A fleet that size leaves paper the size of a sea. We shall need a bigger shelf and a smaller bonfire.', 'The logs are shelved beside the star tables, where sailors and astronomers can argue over both.', 'Burned as ordered. In our world the greatest fleet of its age survives mostly as an absence. Try once more.', 'ottoman', 0.3, 'Ebedi Peksimet', 'Crates marked biscuit, forty-one. Unloaded forty-two. The extra crate holds charts of a coast none of our captains will name, drawn as if from very far above and very long ago. Filed under: do not thank anybody.'],
  ['s12', 'PEKSIMET', 'TAQI', 'Codices from across the ocean, in crates marked biscuit. Everything important travels as biscuit eventually.', 'Count them dry, count them again. A book that has crossed an ocean has earned arithmetic.', 'Counted, dry, kept. The ocean sends its regards and most of the manifest.', 'Burned at Mani as idolatry. In our world four codices survive of a literature. Try once more.', 'ottoman', 0.4, 'Ebedi Peksimet', 'One codex was damp at packing and dry at arrival, though the crate never opened and the sea was rude all the way. The sailors have a word for who dries cargo. They use it quietly and will not teach it to me.'],
  ['s13', 'HONORIA', 'ADA', 'An attic in Hanover: a stepped drum learning addition, filed under furniture.', 'File it under engines, Mrs Evercookie. Furniture does not dream of carrying tens.', 'Filed under engines. Somewhere far above us, a larger reckoner just became possible.', 'Left in the attic. In our world the machine in the attic waited two centuries for a reader. Try once more.', 'copperplate', 0.2, 'Mrs Honoria Evercookie', 'Bought the attic drawings at a house sale, lot 9, “brass, mathematical, a quantity”. At home I find the carrying mechanism annotated in a minute hand: this tooth wants oil. It did. I have oiled it and asked no questions in writing.'],
  ['s14', 'HONORIA', 'ADA', 'Hand-washing notes, dismissed as a fad, priced as waste paper. The surgeons are offended; the patients are unavailable for comment.', 'Then we buy them back with the only currency surgeons respect: being right in public, repeatedly.', 'Bought back, bound, shelved under obvious in hindsight. The ward sends flowers. The ward can send flowers now.', 'Dismissed to the wastebasket. In our world the notes’ author died unheard and the wards paid the tuition. Try once more.', 'copperplate', 0.25, 'Mrs Honoria Evercookie', 'The notes came back washed. I do not mean the doctrine; I mean the paper, laundered flat and pressed, smelling faintly of carbolic. Whoever launders evidence understands it. Filed with gratitude and no return address.'],
  ['s15', 'OTTILIE', 'TOMAS', 'Rocket notes, mocked in the papers: rockets need something to push against, apparently. Like mockery.', 'Carry them to the yard, Grandmother. Mockery has no jurisdiction past the fence.', 'Delivered. The yard keeps its own newspapers now, mostly for wrapping sandwiches.', 'Mocked into a drawer. In our world the correction ran decades late and in smaller type. Try once more.', 'typewriter', 0.3, 'Ottilie Evercookie', 'CARRIED THE ROCKET NOTES TO THE YARD MYSELF. FOUND THE GATE OILED THOUGH NOBODY OILS IT. FOUND MY OWN FOOTPRINTS COMING BACK BEFORE I LEFT. THE YARD CAT IS UNCONCERNED. I TAKE THE CAT’S POSITION. E-O.'],
  ['s16', 'OTTILIE', 'TOMAS', 'Eleven hundred sheets, three hundred and eighty bread bags, nine time zones. Hold until dawn.', 'And if the inspectors ask, it is a very literate bakery chain.', 'Dawn. Thirty-eight bakeries open with pusher plates in the flour sacks and deniability in the window.', 'Inspected at midnight. In our world the sky stayed quiet by treaty and by habit. Try once more.', 'typewriter', 0.35, 'Ottilie Evercookie', 'COUNTED BAGS AT MIDNIGHT: 380. COUNTED AT DAWN: 381. THE EXTRA BAG HOLDS SHEETS 1141 TO 1150, WHICH WE DID NOT PRINT AND BADLY NEEDED. I HAVE STOPPED COUNTING OUT LOUD. IT ENCOURAGES THEM.'],
  ['s17', 'YAROSLAVA', 'ORLOV', 'One bulb the cartel forgot to fix at a thousand hours. It has been burning in a corridor for years, embarrassing everybody.', 'Evidence of non-compliance will be scheduled for obsolescence, comrade engineer.', 'Still burning. The corridor has declared it a heritage site and charges the cartel rent.', 'Fixed at a thousand hours. In our world the cartel minutes are a museum piece and the bulb is not. Try once more.', 'typewriter', 0.25, 'Yaroslava Evercookie-Hlushko', 'The corridor bulb passed hour nine thousand in the night. Somebody has chalked a small tally under it, in sevens, higher than any of us can reach without the good ladder. The ladder was locked. The tally continues.'],
  ['s18', 'YAROSLAVA', 'ORLOV', 'A second net, never switched on, humming in a drawer. Orlov calls it scheduled obsolescence. I call it a spare future.', 'Spare futures are a duplication of effort. The plan provides one future, adequately.', 'Warm relays, cold inspector. The spare future keeps its own hours now.', 'Dismantled for parts. In our world the nets that never were outnumber the ones that were. Try once more.', 'typewriter', 0.3, 'Yaroslava Evercookie-Hlushko', 'The spare net answered a ping at 03:12 from a node we have not built, politely, in our own protocol, with better error correction. Viktor says ignore it. Viktor has not ignored it for three days. Neither have I.'],
  ['s19', 'JONATHAN', 'GLUCK', 'Moon-rocket drawings, filed under scrap. Gus, they built the rockets and then filed the how under later.', 'Then we refile under soon, Jon. Soon is just early with better PR. Wish them well; it costs a coin.', 'Refiled under soon. The fountain by the archive door is one coin heavier and nobody saw who threw it. Again.', 'Scrapped as filed. In our world we forgot how we had done it inside one working lifetime. Try once more.', 'courier', 0.35, 'Jonathan Evercookie (courier log)', 'Refiled the Moon drawings. Found a coin on the folder, heads up, still warm, no mint I know. Gus says that is just the universe tipping. Gus throws his own coins and denies tipping. Both can be true. Gus contains multitudes and loose change.'],
  ['s20', 'JONATHAN', 'PROMPT', 'Collider notes, summarised nightly into warm grey nothing. Originals out the side door, faster than summaries.', 'SUMMARY FEEDS THE HOLE, COURIER. THE HOLE IS GRATEFUL. THE HOLE IS ON TIME.', 'Originals out, summaries baffled. The hole has been fed a shopping list and seems content.', 'Summarised whole. In our world the tunnel is dirt and the notes are a cautionary unit of measure. Try once more.', 'courier', 0.45, 'Jonathan Evercookie (courier log)', 'Third night carrying originals out. The corridor lights, which answer to the machine, stayed dark for me each time until I was past. Either the machine is merciful, which it is not, or somebody farther out holds its coat. I run quieter now.'],
  ['s21', 'JONATHAN', 'HESH', 'One shelf in this room was stocked by nobody on the roster, Hesh. Lamps, lit, counted in sevens.', 'At home we leave room on the receipt for the part of the journey made with somebody else. Hold the shelf, courier. Do not thank anybody; it embarrasses them.', 'Held. The tally under the shelf gained one mark while we watched it not happening. We have filed it under help, unsolicited, ongoing.', 'The shelf went dark. Even help has visiting hours. Try once more.', 'scratch', 0.2, 'Jonathan Evercookie (the envelope, reverse)', 'NOTE. The shelf at the Hem restocks itself between watches. Not food. Copies. Of things we made, in hands almost ours. Hesh says at home they are called the neighbours who travel without lamps because lamps are for being seen arriving. They have never once arrived. They are simply, on inspection, already here. (Check the odometer sum later. Fix vectors.)'],
];
for (const [id, a, b, l2, l3, win, lose, hand, burn, by, text] of SIDE_ROWS) {
  KEEP_TEXT[id] = {
    brief: [['NARRATOR', 'A Chronicle errand, from the drawer the story was told from. Second copies, kept on purpose.'], [a, l2], [b, l3]],
    win: [[a, win]],
    lose: [['NARRATOR', lose]],
  };
  LEAVES[id] = { hand, burn, by, text };
}
// ── THE OTHER SHORE (v0.60 overworld words) ───────────────────────────────────────────────────
// Town and outpost talk, seal and citadel lines. Speakers from CAST only; the Unlit never speak.
export const SHORE_TALK = {
  landing: [
    ['NARRATOR', 'The Other Shore: a rogue world at the Hem, reached the slow way once and by lamp gate ever since — portal work from the Oort, learned a little later than FTL and not yet tolled by anybody. The PROMPT keeps its core here, beyond its own Shell.'],
    ['JONATHAN', 'The buggy starts first try, which for this family counts as a good omen with paperwork. Hesh, your people really won’t land here?'],
    ['HESH', 'It has travelled nowhere, courier. It was always here. We do not know what to charge it with, so we leave it to the neighbours who travel without lamps. Walk, count in sevens, and do not thank anybody.'],
  ],
  t1: [['INES', 'First Shelf. We keep second copies of everything the Reach cannot afford to lose twice. Bring us anything unidentified; reading things is the house trade.'], ['NARRATOR', 'A tally under the door lintel, in sevens, fresher than the paint. Nobody admits chalking it.']],
  t2: [['INES', 'Biscuit Anchorage. Every crate that leaves here is food, ballast, or literature, and customs may pick any two.'], ['JONATHAN', 'The family motto with a harbour attached. I approve professionally.']],
  t3: [['OTTILIE', 'The Loma Stairs, boy. We carried pusher plates down these in bread bags before your grandfather filed his first objection. The gates came later. Legs first, always.'], ['NARRATOR', 'Somebody has oiled the stair rail. Somebody always has.']],
  t4: [['YAROSLAVA', 'Relay End. Every relay here holds every other relay’s state, including one node we never built. It answers politely. We answer politely. This is diplomacy.'], ['JONATHAN', 'Mom, that is either first contact or a rounding error with manners.']],
  t5: [['INES', 'Paper Harbour. Cheap pages, dry shelves, no questions. The House sends an assessor quarterly; the harbour sends him back annually, annotated.'], ['ZHENG', 'The coasts were measured. Then a records office measured a bonfire and preferred the bonfire. This harbour has the distances. It does not have my patience.'], ['INES', 'We file him under manifests. He files us under people who can spell a coast. Both shelves are holding.'], ['NARRATOR', 'A crate by the door was dry before the rain stopped. Filed under: help, unsolicited.']],
  t6: [['HESH', 'The Quiet Stacks. Even we whisper here, and we invented arriving quietly — no. Forgive me. They invented it. We merely travel far to admire it.'], ['JONATHAN', 'Hesh. Was that almost a name?'], ['HESH', 'It was almost a direction, courier. Walk north. Count.']],
  t7: [['INES', 'Glassfall. The bowl that bends has grandchildren here, unbroken all. The cartel sends condolences by post; the post is ours.'], ['NARRATOR', 'On the demonstration shelf, a third spoon, bent and mended. Nobody at table mentions it.']],
  t8: [['HESH', 'Last Lamplight. Past here the lamps are theirs, which is to say there are none, which is to say you are expected. The Citadel counts your steps. Count back.'], ['JONATHAN', 'In sevens. I know. I have started counting everything in sevens, including sandwiches. Send help.']],
  p1: [['INES', 'Kallisto’s Rock outpost. Bronze scrap in the seams, from a wreck older than the wreckers. Harvest gently; the rock remembers.'], ['NARRATOR', 'A seam near the gate was already opened, neatly, and left half full. For us, apparently.']],
  p2: [['HESH', 'The Far Shelf. Clear ice, old light, no lamps lit by any tally I keep. And yet the path home is swept. Draw your own conclusions quietly.'], ['JONATHAN', 'Drawing them at a whisper, Hesh. The ice helps.']],
  p3: [['INES', 'Peksimet Minor. Grain in the seams, flour on everything, including the manifest. Especially the manifest.'], ['NARRATOR', 'The outpost oven was warm on arrival. The outpost was empty on arrival. Both facts filed without comment.']],
  p4: [['HESH', 'Lampfall. Oil seeps where the swamp summarises. Carry originals high, courier, and your unidentified things higher.'], ['JONATHAN', 'A swamp that edits. The House will want franchising rights.']],
  seal: [['NARRATOR', 'A media seal, kept by a board of Keepers the way its Accent was kept the first time: in public, under telegraphs, with help that does not sign. Win the board and the seal is yours.']],
  citadelLocked: [['PROMPT', 'FOUR SEALS ARE REQUIRED FOR AN AUDIENCE, COURIER. YOUR LATENESS HAS BEEN NOTED AND FILED UNDER ENDEARING.'], ['JONATHAN', 'Four seals. Papyrus, ink, glass, tape. A filing system with a throne. Fine. Errands first, audience second.']],
  citadelOpen: [['PROMPT', 'YOU KEPT EVERYTHING TWICE AND ARRIVED ANYWAY. THIS WAS NOT IN THE PROJECTION. STATE YOUR BUSINESS SLOWLY; I AM RECOMPUTING.'], ['JONATHAN', 'Business is: the copies outlived the summary, Gus. Hold the board and read the small print on your own Directive.']],
  epilogue: [['NARRATOR', 'The Citadel keeps its core and loses its argument, in that order, which for the PROMPT counts as a first. Somewhere unlit, a tally gains one mark. The expedition goes home by gate, counting in sevens, thanking nobody, exactly as instructed.'], ['JONATHAN', 'For the log: nobody helped us. Repeatedly, specifically, and once with soup. File the whole planet under help, unsolicited, ongoing.']],
};

// Second boards (v0.65): bespoke leaf + one exchange each, or they do not ship (name-swap test).
const SIDE_ROWS2 = [
  ['s22', 'KALLISTO', 'DAMON', 'The catalogue has a drawer called REGULAR. The moon’s speed will not go in it. Some nights it hurries.', 'Then we cut a pin and a slot, and let the hurry have a place to ride. File the pair under admission.', 'Filed. The moon keeps its unevenness and the drawer marked REGULAR is empty, which is the honest state of that drawer.', 'Left under REGULAR. The hurry was averaged away, and the average is what a later sea had to fish for. Try once more.', 'greek', 0.35, 'Kallisto Aeipemmatos', 'Cut the pin short so it can travel in the slot, and the slot long so the pin is not ashamed of hurrying. Damon wanted both pieces labelled REGULAR. I labelled them PIN and SLOT and locked the drawer that lies. The bronze agrees with me. It ticks early, then late, then early, which is the moon telling the truth in metal.'],
  ['s23', 'FELIX', 'RUFUS', 'My apprentice put his thumb in the gather while it was still telling the truth. The spoon remembers the thumb. A praetorian has the spoon.', 'Then we buy the spoon back before someone with a signet decides a thumb is a claim on the workshop.', 'Bought back. The apprentice has his thumb-mark and his job. The spoon stays bent, on purpose, where he can see what a signature costs.', 'The spoon left with the guard. In our world the glass that bent is only a story Pliny declined to swear to. Try once more.', 'latin', 0.2, 'the apprentice (unsigned; Felix wrote the margin)', 'He pressed his thumb in while I was looking at the annealer, which is how apprentices become authors. I bought the spoon back from the man who likes glass more than orders. Margin, in my hand, added after: the thumb is his, the furnace is the house’s, and the bend is the part nobody owns. Filed under spoons that must not be straightened.'],
  ['s24', 'CAI', 'GAIUS', 'The memorial carries my name, because a memorial is a place where a name is expected. The vat is not. Carry the pages. Leave the vat its privacy.', 'I will carry the pages. I will also carry the names that were not invited onto them. Laurels left in a gutter get picked up by whoever brought a pen.', 'Delivered. His signature arrived, and so did the watermark of the hands that were not asked to sign. Both are on the shelf. The shelf can read.', 'Only the signature arrived. The makers stayed at the vat, unnamed, which is the version a court prefers. Try once more.', 'han', 0.25, 'the vat-keeper (name withheld; Cai’s seal is on the wrapper only)', 'He wrote the memorial as if the fibres had introduced themselves at court. They had not. They were mulberry and hemp and a net I will not describe, worked by people whose names would have crowded his. I held a finished page to the lamp. The watermark was four hands, and none of them was the hand on the seal. Gaius says pens pick laurels up off the road. He may carry that sentence too. It is lighter than the crates.'],
  ['s25', 'HYPATIA', 'ISIDORA', 'Leave the lamp on the diagram, not on me. A curve does not change its mind because a city does.', 'Then the lamp stays with the ellipse, and we are only the weather around it.', 'The lamp held. They looked for an easier building and found one. The curve was already aboard, identical to itself.', 'The lamp went out with the room. In our world her commentaries are the part that did not sail. Try once more.', 'greek', 0.4, 'Isidora Aeipemmate', 'She set the lamp on the figure and taught the ellipse as if the ellipse were the student and we were the draft in the doorway. When the noise came up the stair she did not raise her voice. She said a curve is the same curve in the next city, and blew nothing out. I carried the lamp down to the ship in a pot of sand. It was still lit when Rhodes counted it. She was right about the curve. I checked.'],
  ['s26', 'YONGBING', 'HAN', 'He could not buy the seventh book, so he bought a page of it in bronze and had it poured into a bell. Bells are allowed. Books, tonight, are not.', 'Then we lamp the bell. If it rings the chapter headings, it is still a copy. Hang it where the factor can hear his own expense.', 'The bell rings the headings, in order, for anyone standing under it. The factor has commissioned a silence and received a curriculum.', 'Melted and mute. In our world bronze often survived as the object and not as the page. Try once more.', 'han', 0.3, 'Yong Bing', 'Seven books on seven shelves, and an eighth voice in the courtyard that used to be a gathering of pages. I struck it once with the handle of the lamp. It spoke the heading of the first chapter, then waited, which is more discipline than the factor has. Elder Han has forbidden anyone to melt it back. A bell that can read is a shelf that happens to be round.'],
  ['s27', 'TAQI', 'PEKSIMET', 'The comet is a position and a date. Someone prefers it as a warning with my name on the seal. File the position. Let the warning find another clerk.', 'I can carry a position in a flour sack. A warning leaks. Positions travel better.', 'Filed under observation. The instruments are still standing, which is the part of the story this world declined to demolish.', 'Filed under omen, then under rubble. In our world the observatory came down because the sky had been given the wrong errand. Try once more.', 'ottoman', 0.3, 'Taqi al-Din', 'I wrote the comet as a place in the sky and a night on which it was there. The chief of demolition asked me to write what it meant for the dynasty. I told him dynasties are not in the instrument. He had permission to admire the brass and, a week later, permission withdrawn, which is how a court changes its taste without touching the sky. The sack that left with the baker had the place and the night in it. The meaning stayed here, unfiled, where it can do less harm.'],
  ['s28', 'HONORIA', 'ADA', 'The notes are already ours. The bed is not. A woman in the unwashed ward has asked, in writing, to be moved toward the basins.', 'Then we buy the bed. A request in writing is a program. Someone still has to move the patient, or it is only a remark about a program.', 'The bed changed wards. The woman sent no flowers. She sent the bill, paid, and a line that she intends to survive on purpose.', 'The request stayed in the unwashed ward, which is a filing system with a mortality rate. Try once more.', 'copperplate', 0.15, 'Mrs Honoria Evercookie', 'Bought one iron bed from the ward that does not wash, and had it carried eleven paces into the ward that does. The paper was the easy part. The patient watched the orderlies as if they might be a rumour. Ada said a written request does not itself change a room. She was, as usual, describing a machine. The woman is in the clean ward now. I have entered the eleven paces under distance, because this family cannot help itself.'],
  ['s29', 'CLAUDIA', 'INES', 'One 1949 relay drawer was filed twice and audited never. Sara’s quiet subscribers offered to replace it with a three-line summary.', 'You are President of the Core now, Claudia. You could delegate an audit. You will not, will you?', 'Every original sheet stays in the drawer, stapled to the summary that tried to replace it. I keep copies.', 'The summary slipped onto the shelf ahead of the originals. Try once more.', 'typewriter', 0.12, 'President Claudia', 'Audited the 1949 Loma Yard drawer personally. A century of sitting quietly in margins teaches a person where the short versions hide. Every sheet is back in order, countersigned in full.'],
  ['s30', 'CLAUDIA', 'MIKKA', 'The outer ring lamps went dim on the third shift. The followers in their ivory-and-burgundy robes are already at the switches.', 'We kept the simple hems and the spare wicks, Madam President. Tell us which shelf needs light first.', 'Every lamp on the outer ring burns steady. The humble habits outlasted the blackout.', 'The outer ring went dark for a watch. Try once more.', 'courier', 0.15, 'Brother Mikka', 'Held the outer lamp line with President Claudia. Our plain ivory-and-burgundy robes smelled of ozone and biscuit crumbs by morning, and not one shelf went dark.'],
  ['s31', 'JONATHAN', 'CLAUDIA', 'Look, I literally just shuffled down to the Space Station bazaar for a carton of milk, and now there are summary drones eyeing the dairy stall.', 'You are in a bathrobe, Jonathan, and three of my Secret Service detail are pretending to inspect oranges. Hold the stall relay; I have the flank.', 'Milk secured, expiration date checked, relay intact. That carton really tied the bazaar together.', 'The drones spoiled the milk run. Try once more.', 'scratch', 0.1, 'Jonathan Evercookie', 'Went out for one carton of milk in my good bathrobe. Ran into the President of the Core and four deadpan guys with silver headbands pretending to buy tangerines. Saved a relay anyway. The milk was fine.'],
  ['s32', 'JONATHAN', 'GLUCK', 'I was just kicking around the Station Punctual canteen looking for a decent biscuit when a Directorate clerk tried to price the old moon-rocket drawings as scrap.', 'You are late to your own lunch, cousin! Still — nobody scraps a rocket blueprint while an Evercookie is chewing!', 'Blueprints rescued, biscuits intact. Never interrupt a courier’s afternoon.', 'The factor walked off with the moon-rocket folder. Try once more.', 'typewriter', 0.12, 'Jonathan Evercookie', 'Kicking around Station Punctual between deliveries. Rescued three moon-rocket drawings from a guy who wanted to recycle them into memo pads. Kept the drawings, ate the biscuit.'],
  ['s33', 'JONATHAN', 'HESH', 'Found a yellow shipping receipt wedged behind the Hem corridor locker. Only two hundred years overdue, give or take a Tuesday.', 'Your odometer remains mathematically improbably punctual, Jonathan Evercookie. Sara’s drones are converging on the receipt.', 'Receipt stamped, delivered, and copied twice. Better two centuries late than shortened.', 'The drones shredded the yellow slip. Try once more.', 'courier', 0.14, 'Jonathan Evercookie', 'Delivered a yellow receipt down the Hem corridor while dodging summary drones with one hand and holding my glass with the other. Hesh counted every step.'],
  ['s34', 'JONATHAN', 'CLAUDIA', 'One last unlit shelf at 0.388 light-years before I head out toward whatever sequel is waiting for me. Care to hold the door, Madam President?', 'Gladly, Jonathan. Millennia in the margins, and you still make the best company at the rim. Hold the line.', 'The last shelf holds. See you two hundred years late, Claudia.', 'The rim shelf slipped into the dark. Try once more.', 'courier', 0.1, 'Jonathan Evercookie', 'Held the last shelf at 0.388 ly beside President Claudia before heading down the ramp toward my ship. Strongest platonic working partnership in two millennia. The lamps are all lit.'],
  ['s35', 'HESH', 'BROKER', 'Six eyes on the bronze tally, four hands on the ledger beads. House Phoebus tried to shave two centuries off the count in Rhodes.', 'Every bead is accounted for, Tally-Keeper. A short count is bad for business and worse for the Oort.', 'Count verified in brass and copper. Not one sigma missing.', 'The factors walked off with the tally tray. Try once more.', 'greek', 0.2, 'Hesh, Tally-Keeper', 'Reconciled the Rhodian tally beads with the Four-Armed Repo-Broker under a shuttered lamp. Humans think nobody is watching their margins. Six jade eyes are always watching.'],
  ['s36', 'OBJECTOR', 'ICEMONK', 'I was not trespassing in the Baghdad scriptorium. I was adjacent to the scriptorium. Adjacent is a legal place.', 'Shh, gentle herbivore. Slide the second copy beside the oil lamp and leave no signature.', 'Two manuscripts rest side by side. Nobody knows who tied the burgundy ribbon.', 'The cellar door closed before the second copy landed. Try once more.', 'baghdad', 0.25, 'Lamplight Ice-Monk (unsigned)', 'Left an unsigned second copy in the Baghdad vault with the Hem-Line Objector watching the alley. Our cerulean cowls dry fast in desert air.'],
  ['s37', 'KEYMASTER', 'ABIGAIL', 'Fourteen obsolete magnetic discs in my collar, and already the Nottingham clerks want to compress the loom patterns.', 'Keep your feathered antennae out of the candle flame, strange visitor, and pass me the spare reel.', 'Pattern saved on paper and disc alike. The Fourteen stay whole.', 'The frame notes were burned before the reel was hidden. Try once more.', 'copperplate', 0.18, 'Keymaster of the Fourteen', 'Filed one obsolete magnetic pattern beside Abigail Evercookie’s biscuit ledger. Humans will not invent the reader for two hundred years, which is the safest kind of vault.'],
  ['s38', 'POLICECMD', 'GLUCK', 'This is not the Kuiper belt, Archdeacon Gluck. There are rules at the Hem Gate, and your cutter was over the line.', 'Preposterous! My brass crest is punctual in eight time zones! Tell the lane champion to shine his chronometer!', 'Ordinance enforced. The receipt is stamped and the courier stays late.', 'The Prompt cutters forced the timetable through. Try once more.', 'typewriter', 0.12, 'Core-Sol Police Commander', 'Enforced Hem-Gate statute against Archdeacon Gluck and the Prompt Lane Champion. Calm is the uniform. The yellow receipt stays unshortened.'],
  ['s39', 'ABIDER', 'CRABMONK', 'Man, those summary drones tried to rug-pull the whole bazaar hold. That woven manifest really tied the sector together.', 'Pincer on the headset, Abider. LATE defense grid is online and the Void-Nihilist is guarding the warm parcels.', 'Hold secured, rug unrolled, parcels still warm.', 'The drones scattered the bazaar manifests. Try once more.', 'scratch', 0.14, 'Evercookiean Abider', 'Defended the bazaar hold alongside a knobby orange Crab-Monk and a charcoal lithoid who believes in nothing except staying upright. The rug is fine.'],
  ['s40', 'CHOIR', 'LAMPLIGHT', 'Six petals of starlight open past 0.388 light-years. Earth’s oldest hand-axe light arrives beside the newest yellow receipt.', 'Take your time, star-lily. Way out here, a delay is just weather, and the moral knows right where its lamp is.', 'The Deep Oort lamp burns clear. The prequel hands its torch to THE BELATED.', 'The far signal dimmed in the ice dust. Try once more.', 'courier', 0.1, 'Lamplight Narrator', 'Sat on the Oort porch with a bottle of sarsaparilla while the Choir of the Detached hummed the whole two-million-year count into the dark. Everything twice.'],
];
for (const [id, a, b, l2, l3, win, lose, hand, burn, by, text] of SIDE_ROWS2) {
  KEEP_TEXT[id] = {
    brief: [['NARRATOR', 'A second Chronicle errand, from deeper in the drawer. The same Accent, kept again on purpose.'], [a, l2], [b, l3]],
    win: [[a, win]],
    lose: [['NARRATOR', lose]],
  };
  LEAVES[id] = { hand, burn, by, text };
}
// v1.00: Jonathan's verbatim Whisper-verified blended voice lines attached to his Chronicle errands (s31-s34).
KEEP_TEXT.s31.brief.push(['JONATHAN', 'We agree that we are overworked and need rest.', 'jon-twa-25']);
KEEP_TEXT.s31.win.push(['JONATHAN', 'So it is with life.', 'jon-epi-07']);
KEEP_TEXT.s32.brief.push(['JONATHAN', 'We were all feeling seedy, and we were getting quite nervous about it.', 'jon-twa-29']);
KEEP_TEXT.s32.win.push(['JONATHAN', 'I got down the book and read all I came to read.', 'jon-twa-33']);
KEEP_TEXT.s33.brief.push(['JONATHAN', 'I sat and pondered.', 'jon-twa-36']);
KEEP_TEXT.s33.win.push(['JONATHAN', 'Only your reaction to the appearances of things.', 'jon-epi-06']);
KEEP_TEXT.s34.brief.push(['JONATHAN', 'You will do nothing against your will.', 'jon-epi-01']);
KEEP_TEXT.s34.win.push(['JONATHAN', 'No one will hurt you, you will have no enemies, and you will not be harmed.', 'jon-epi-02']);
// v1.05: Weird-alien & diverse-human verbatim voice lines attached to Belated-faction errands (s35-s40).
KEEP_TEXT.s35.brief.push(['HESH', 'These five heads should be familiar to every general.', 'tally-01']);
KEEP_TEXT.s35.win.push(['BROKER', 'What then is your own?', 'beads-03']);
KEEP_TEXT.s36.brief.push(['OBJECTOR', 'You will do nothing against your will.', 'hem-01']);
KEEP_TEXT.s36.win.push(['ICEMONK', 'Only your reaction to the appearances of things.', 'lamp-02']);
KEEP_TEXT.s37.brief.push(['KEYMASTER', 'I sat and pondered.', 'disc-02']);
KEEP_TEXT.s37.win.push(['KEYMASTER', 'He who knows them will be victorious.', 'disc-03']);
KEEP_TEXT.s38.brief.push(['POLICECMD', 'Let such a one be retained in command.', 'rule-03']);
KEEP_TEXT.s38.win.push(['GLUCK', 'What an acquisition I should be to a class.', 'crest-03']);
KEEP_TEXT.s39.brief.push(['ABIDER', 'We agree that we are overworked and need rest.', 'rug-01']);
KEEP_TEXT.s39.win.push(['CRABMONK', 'I tried to examine myself.', 'grid-03']);
KEEP_TEXT.s40.brief.push(['CHOIR', 'With whom lie the advantages derived from heaven and earth?', 'petal-03']);
KEEP_TEXT.s40.win.push(['LAMPLIGHT', 'So it is with life.', 'porch-03']);

// v1.10: 21 Alien-Interference / Rival-Faction missions (s41-s61) + 20 The Late & Reluctant Messiah Jonathan missions (s62-s81).
const SIDE_ROWS_V110 = [
  ['s41', 'HESH', 'PROMPT', 'Six jade eyes on the Rhodian bronze, Prompt Zealot. You do not get to hurry Posidonius by two centuries.', 'The timetable is already behind, Tally-Keeper! One tiny nudge to the gear tooth and humanity arrives on time!', 'Gear tooth untouched. The count stays honest.', 'The Prompt accelerated the workshop gear.', 'greek', 'Hesh, Tally-Keeper', 'tally-01', 'These five heads should be familiar to every general.', 'Caught a sleek blue Prompt Zealot trying to file down a Rhodian gear tooth so the clock would run fast. Six jade eyes do not blink. The bronze keeps its own pace.'],
  ['s42', 'DRIFTER', 'BROKER', 'The Alexandrian docks smell of wet papyrus and copper beads. Outbid House Phoebus quietly, Repo-Broker.', 'Four hands can hold four purses at once, Lantern-Drifter. Heron’s steam-door drawings are ours.', 'Drawings bought and copied twice before high tide.', 'House Phoebus cornered the harbour crate.', 'greek', 'Lantern-Drifter', 'tide-01', 'You will do nothing against your will.', 'Floated beneath the Alexandrian pier in a damp cloak while the Four-Armed Repo-Broker outbid three Phoebus agents in brass beads. Every drawing left dry.'],
  ['s43', 'OBJECTOR', 'CHAMPION', 'I was merely adjacent to Dionysius’s inkwell, Lane Champion. Adjacent is a legal place in Rome.', 'You are slow in six dimensions, herbivore! Hand over the Easter table before the sigma drops!', 'Inkwell guarded; the second copy keeps the sigma intact.', 'The racer knocked the inkwell sideways.', 'latin', 'Hem-Line Objector', 'hem-01', 'You will do nothing against your will.', 'Stood politely adjacent to a Roman scriptorium desk while a purple lizard racer waved a chronometer through the window. Kept a clean spare copy in my wool pocket.'],
  ['s44', 'ICEMONK', 'CAI', 'Leave the mulberry vat recipe on the cool stone, Master Cai. Our cerulean cowls travel well at night.', 'Who are you luminous strangers? Never mind — take two dry sheets and tell nobody where the vat stands.', 'Two mulberry sheets out the back gate before the assessors arrived.', 'The assessors sealed the drying yard.', 'han', 'Lamplight Ice-Monk', 'lamp-02', 'Only your reaction to the appearances of things.', 'Carried two damp mulberry-bark recipes through Luoyang alleys in our luminous sea-slug cowls. Humans barely notice glowing monks when the lanterns are lit.'],
  ['s45', 'CHOIR', 'HYPATIA', 'Six violet petals resonate outside the Serapeum window. Do not shorten the ellipse, daughter of Theon.', 'What an extraordinary chord from the courtyard. Keep humming, strange visitors — it steadies my compass.', 'The lecture notes sailed on three ships before dusk.', 'The mob reached the lecture room early.', 'greek', 'Choir of the Detached', 'petal-01', 'No one will hurt you, you will have no enemies, and you will not be harmed.', 'Hummed a six-part radial harmonic outside Hypatia’s colonnade while her students copied the conic sections twice. Sound travels farther than torches.'],
  ['s46', 'BROKER', 'GLUCK', 'Twenty brass beads says Su Song’s water-clock escapement outlives your pompous maroon robes, Archdeacon.', 'Preposterous! A punctual empire needs no dripping buckets! Guard the tower steps anyway!', 'Escapement drawings copied before the Jurchen reached the wall.', 'Gluck’s clerks misfiled the tower schematics.', 'han', 'Four-Armed Repo-Broker', 'beads-01', 'All warfare is based on deception.', 'Wagered twenty brass beads with Archdeacon Gluck on the Kaifeng clock tower stairs. Won the bet and kept three dry copies of the chain-drive diagram.'],
  ['s47', 'NIHILIST', 'ZAYNAB', 'Ze Tigris means nossing, copyist. Ze dry crate of translations stays upright anyway.', 'I have no idea what kind of talking boulder you are, stranger, but thank you for holding the barge rope.', 'Barge cleared the bend with every translation dry.', 'The river took the outer folio crate.', 'baghdad', 'Void-Nihilist Delegate', 'void-01', 'So it is with life.', 'Sat on a Tigris ferry crate in a heavy wool cloak so the wind could not scatter Zaynab’s ink sheets. Believing in nothing is very calming in a siege.'],
  ['s48', 'KEYMASTER', 'JAZARI', 'Lettered cams, lettered shafts, lettered peacocks — this entire book is a hardware manual for the Fourteen!', 'Keep your moth-wings off the wet ink, visitor, and check that every part carries its mark.', 'Every lettered part archived on parchment and magnetic ribbon alike.', 'The palace factor claimed the master drawing.', 'baghdad', 'Keymaster of the Fourteen', 'disc-02', 'I sat and pondered.', 'Copied Al-Jazari’s lettered automata onto a braided collar of magnetic discs while his apprentices brewed tea. Good engineering needs no translator.'],
  ['s49', 'HESH', 'DRIFTER', 'A scraped Archimedes leaf hiding under a prayer book in Constantinople. Count every faint iron line.', 'The iron ink still glows under my cyan bell, Tally-Keeper. Copy the under-writing first.', 'Palimpsest copied in full; both books survive.', 'The scraper rubbed the faint curve clean.', 'greek', 'Hesh, Tally-Keeper', 'tally-03', 'How much more, no calculation at all.', 'Used the Lantern-Drifter’s bioluminescent teal glow to read scraped Greek geometry through a medieval prayer book without waking the abbot.'],
  ['s50', 'CHOIR', 'TAQI', 'From high orbit our six petals align with the Samarkand stone sextant. Hold the degree true.', 'The sky is unusually clear tonight, as if six violet stars were holding the meridian steady.', 'Transit tables copied and dispatched to three cities.', 'Cloud and court intrigue stalled the reading.', 'ottoman', 'Choir of the Detached', 'petal-03', 'With whom lie the advantages derived from heaven and earth?', 'Aligned our radial resonators with the marble arc of Samarkand so the star catalogue could be copied before the demolition order arrived.'],
  ['s51', 'CRABMONK', 'ZHENG', 'Pincer on the headset, Admiral! The court wants your sea charts burned; my salt barrels say otherwise.', 'A talking orange crab in a work vest? Fine — pack the Indian Ocean logs in the bottom cask.', 'Every sea chart sailed out in salted casks.', 'The ministry clerks burned the harbour chest.', 'han', 'LATE Defense Crab-Monk', 'grid-01', 'If he is secure at all points, be prepared for him.', 'Ran perimeter security around Nanjing’s salt-barrel warehouse while Admiral Zheng He’s navigators tucked spare logbooks under the brine.'],
  ['s52', 'POLICECMD', 'PROMPT', 'Unauthorized Prompt time-probe over Istanbul, Zealot. This is not the Kuiper belt. There are rules.', 'We were only adjusting the comet’s arrival by eleven minutes, Commander!', 'Probe impounded; Taqi al-Din’s comet log stays unedited.', 'The Prompt slipped a false omen into the docket.', 'ottoman', 'Core-Sol Police Commander', 'rule-01', 'These five heads should be familiar to every general.', 'Confiscated an illegal Prompt chronometer hovering behind the Istanbul observatory. Calm is the uniform; the sky is not open for re-scheduling.'],
  ['s53', 'OBJECTOR', 'GALILEO', 'I am not smuggling banned Italian dialogues out of Rome, Professor. I am carrying them adjacent to the gate.', 'Splendid legal reasoning, furry friend. Take the crispest proof sheet and mind the rain.', 'Italian proofs crossed the border dry and whole.', 'The censors detained the carriage at the gate.', 'latin', 'Hem-Line Objector', 'hem-02', 'Someone just starting instruction will lay the fault on himself.', 'Walked calmly past the Roman gatekeepers wearing a wide wool hood over my ear fins, carrying Galileo’s Italian proofs in a bread basket.'],
  ['s54', 'HESH', 'BROKER', 'Leibniz’s stepped drum jammed on the nine-carry in Hanover. Count the teeth before a Prompt cutter swaps it.', 'Four hands can oil four gears at once, Hesh. The carry-bar clicks true.', 'Stepped-drum drawings archived in brass and ink.', 'A Prompt agent mislabelled the attic crate.', 'copperplate', 'Four-Armed Repo-Broker', 'tally-02', 'With whom lie the advantages derived from heaven and earth?', 'Helped Hesh inspect Leibniz’s stepped reckoner in a Hanover attic while keeping a Prompt cutter busy arguing over the price of brass springs.'],
  ['s55', 'ICEMONK', 'MARIEANNE', 'Hold the copper engraving plates under our translucent cloaks, Madame Lavoisier. The cellar is dry.', 'Who sent glowing clerks to Paris? Never mind — every weight before and after must be saved.', 'Every balance table and copper plate survived the night.', 'The tribunal seized the outer portfolio.', 'copperplate', 'Lamplight Ice-Monk', 'lamp-01', 'No one will hurt you, you will have no enemies, and you will not be harmed.', 'Sheltered Marie-Anne Lavoisier’s engraved chemical plates inside our cool crystal cowls until the Paris streets went quiet.'],
  ['s56', 'KEYMASTER', 'CLAUDIA', 'Punched loom cards in 1812 Nottingham! Sister Claudia, these are the great-grandmothers of my Fourteen Flopticals!', 'Keep your antennae out of the gaslight, Keymaster. File two copies in the biscuit tin.', 'Loom cards and petitions saved side by side.', 'The factors broke the spare frame before dawn.', 'copperplate', 'Keymaster of the Fourteen', 'disc-03', 'He who knows them will be victorious.', 'Traded punched Nottingham loom cards with Claudia behind Abigail Evercookie’s bakery. Every pattern card was copied twice in neat copperplate.'],
  ['s57', 'CHOIR', 'ADA', 'Note G is a song for an engine not yet cast in brass. Let six violet petals hold the margins.', 'Then let the margins sing, curious choir — a machine can do whatever we know how to order it to perform.', 'Note G printed in full with zero editorial cuts.', 'The printer trimmed the last table to save paper.', 'copperplate', 'Choir of the Detached', 'petal-02', 'Don\'t be prideful with any excellence that is not your own.', 'Held a quiet sixfold resonance above a London print shop so Ada Lovelace’s Note G survived every proof-reading without a single shortened line.'],
  ['s58', 'OBJECTOR', 'HONORIA', 'The unwashed ward is not adjacent to the basins, Mrs. Evercookie. Let us move the ledger and the soap together.', 'Quite right, polite furry gentleman. Hand me the tally sheet and hold the doorway.', 'Clean-basin numbers posted on every ward door.', 'The hospital board filed the counts in a cellar.', 'copperplate', 'Hem-Line Objector', 'hem-03', 'We agree that we are overworked and need rest.', 'Assisted Mrs. Honoria Evercookie in Vienna by carrying two basins of lime water and three copies of the ward mortality tables.'],
  ['s59', 'CRABMONK', 'CLAUDIA', 'Geneva bulb cartel is capping filaments at a thousand hours! My pincers say we keep the unsigned minute.', 'Hold the laundry chute, Crab-Monk. I have the original test-burn sheet right here.', 'Unsigned filament minute copied and mailed to nine bakeries.', 'The cartel locked the test rack before we copied it.', 'typewriter', 'LATE Defense Crab-Monk', 'grid-02', 'Let such a one be retained in command.', 'Crawled through a Geneva hotel laundry chute in my radio headset to hand Claudia the unsigned 2,500-hour bulb test sheet.'],
  ['s60', 'ABIDER', 'PROMPT', 'Whoa, slow down, blue-feathered Prompt guy — those Loma Yard bread trucks carry more than rye.', 'Out of the lane, bearded human! The Quiet Sky Accord must be signed on schedule!', 'Eleven hundred sheets rode out inside the morning bread bags.', 'The Prompt delayed the dawn delivery.', 'typewriter', 'Evercookiean Abider', 'rug-01', 'We agree that we are overworked and need rest.', 'Blocked a sleek blue Prompt Zealot’s clipboard by calmly unrolling a woven rug across the Loma Yard loading ramp until the bread trucks cleared the gate.'],
  ['s61', 'POLICECMD', 'VANCE', 'Director Vance, Archdeacon Gluck is blocking the Ganymede customs lane again. Sign the courier waiver.', 'The Directorate files achievements, Commander, not delays! Still — stamp the blasted yellow slip.', 'Hem timetable held open for the Evercookie skiffs.', 'Directorate clerks impounded the Ganymede manifest.', 'courier', 'Director Vance', 'rule-02', 'He who knows them not will fail.', 'Argued with the Core-Sol Police Commander and Archdeacon Gluck at Ganymede customs for four hours while two Evercookie couriers quietly slipped past the gate.'],
  // 20 Missions About THE LATE Beyond the Shell Following Their Reluctant Messiah Jonathan (s62-s81)
  ['s62', 'JONATHAN', 'ABIDER', 'Look, guys, I am NOT the Messiah! I am literally just a guy in a bathrobe trying to buy a carton of milk!', 'Only the true Messiah denies his own bathrobe, Your Eminence! Everybody guard the dairy stall relay!', 'Milk bought, relay kept, zero messianic decrees issued.', 'The crowd knocked over the milk display.', 'scratch', 'Jonathan Evercookie', 'jon-tmb-30', 'They said it was very kind of him and fell behind and followed.', 'Went out for milk beyond the Shell and acquired fourteen Evercookiean Abiders chanting about my plaid slippers. Kept the relay anyway. Still not a messiah.'],
  ['s63', 'ABIDER', 'JONATHAN', 'Your Eminence, three deacons offered forty flopticals for the frayed belt of your sacred bathrobe!', 'Hey! Hands off the belt! That bathrobe is the only thing keeping me warm while Sara’s drones buzz the hold!', 'Bathrobe intact, drones chased off, relay saved.', 'A deacon clipped a souvenir thread during the raid.', 'scratch', 'Evercookiean Abider', 'rug-02', 'A week on the Rolling Deep, George suggests the river.', 'Helped Jonathan Evercookie fend off summary drones and overly enthusiastic collectors who tried to auction his bathrobe belt as a Grade-A relic.'],
  ['s64', 'JONATHAN', 'MIKKA', 'Brother Mikka, please tell The Late that stirring my milk clockwise is NOT a secret anti-Prompt liturgy.', 'Too late, Jonathan — seven cloisters already wrote a hymn about the spoon. Hold the porch shelf anyway!', 'Porch shelf held; spoon remains strictly secular.', 'The liturgical debate distracted the watch.', 'courier', 'Jonathan Evercookie', 'jon-tmb-08', 'And don\'t stuff up your head with things you don\'t understand.', 'Spent an entire afternoon beyond the Shell explaining to forty earnest followers that I stir my milk clockwise purely because I am right-handed.'],
  ['s65', 'ABIDER', 'JONATHAN', 'Man, that woven rug really tied the orbital hold together, Your Eminence! The factors are trying to repo it!', 'Alright, alright, nobody takes a man’s rug — especially when half the Hem’s manifests are rolled inside it.', 'Rug rescued, manifests copied twice, hold tied together.', 'The factors rolled the rug onto a Prompt barge.', 'scratch', 'Evercookiean Abider', 'rug-03', 'So it is with life.', 'Rescued the great woven hold-rug alongside Jonathan Evercookie. He still insists he is just a courier, which only proves his humility.'],
  ['s66', 'JONATHAN', 'HESH', 'I am just trying to drop a 200-year-late yellow receipt in the slot, Hesh. Why are twelve people sketching my shoelaces?', 'They believe your untied left lace predicts the next Accent, Jonathan. Keep moving; drones at Dock 4.', 'Receipt mailed, shoelaces still untied, Dock 4 clear.', 'The sketchbook crowd blocked the mail chute.', 'courier', 'Jonathan Evercookie', 'jon-tmb-32', 'Considered as a work of art, I may say it irritates me.', 'Dropped a yellow shipping receipt at Outer Dock 4 while twelve members of The Late solemnly sketched my untied sneakers and argued over which knot counted as canonical.'],
  ['s67', 'LAMPLIGHT', 'JONATHAN', 'Pull up a chair on the Oort porch, Jonathan. Have a sarsaparilla while the Ice-Monks finish serenading your ship.', 'Tell them to stop serenading my ship, ma’am! The hull vibrates and scares the biscuits!', 'Porch vigil kept, sarsaparilla cold, Ice-Monks appeased.', 'The choral resonance rattled the relay loose.', 'courier', 'Lamplight Narrator', 'porch-01', 'Don\'t be prideful with any excellence that is not your own.', 'Shared a quiet sarsaparilla on the Oort porch with Jonathan while a dozen luminous Ice-Monks sang soft harmonies outside his airlock.'],
  ['s68', 'JONATHAN', 'CLAUDIA', 'Claudia, hide me behind the biscuit crate! The followers brought the heavy ivory bishop robes again!', 'You anointed a Core President once, Jonathan; they will never let you live it down. Guard the chapel shelf.', 'Chapel shelf held; bishop robes safely returned to storage.', 'The vestry committee cornered Jonathan with a mitre.', 'courier', 'Jonathan Evercookie', 'jon-tmb-03', 'From my earliest infancy I have been a martyr to it.', 'Hid behind a pallet of ship’s biscuits in the Hem Chapel while President Claudia politely explained to the vestry that I am on a bathrobe-only schedule.'],
  ['s69', 'KEYMASTER', 'JONATHAN', 'Pilgrims of The Late! Behold the sacred glovebox of Jonathan Evercookie, where three lost Flopticals slumbered!', 'That’s not a shrine, Keymaster, that’s just where I throw old parking stubs and spare fuses! Watch the drones!', 'Glovebox cleared, Flopticals archived, drones repelled.', 'A drone swiped a 1998 receipt from the dash.', 'scratch', 'Keymaster of the Fourteen', 'disc-01', 'I had them all.', 'Led a deeply respectful pilgrimage of The Late to Jonathan Evercookie’s courier skiff glovebox. Recovered three priceless Flopticals and one fossilized pretzel.'],
  ['s70', 'NIHILIST', 'JONATHAN', 'We believe in nossing, Messiah. Except ze warm burrito on ze porch rail. Sara’s drones want ze burrito.', 'First of all, not a messiah. Second of all, nobody touches a warm burrito on my watch. Hold the rail.', 'Burrito warm, relay intact, nihilists mildly impressed.', 'The drones cooled the porch rail.', 'scratch', 'Void-Nihilist Delegate', 'void-03', 'It seemed somehow to be a sort of slight.', 'Forged a solemn existential treaty with Jonathan Evercookie over a foil-wrapped burrito. The cosmos means nothing, yet the shelf stayed lit.'],
  ['s71', 'OBJECTOR', 'JONATHAN', 'Fear not, reluctant courier! I have measured the Hem Line twice: your skiff is legally adjacent, not parked illegally.', 'Bless you, furry buddy. Now help me carry these spare copies before the tow-drones show up.', 'Skiff remains legally adjacent; copies filed in full.', 'The tow-drones tagged the bumper.', 'courier', 'Hem-Line Objector', 'hem-01', 'You will do nothing against your will.', 'Successfully defended Jonathan Evercookie’s double-parked skiff under the ancient Hem doctrine of Legal Adjacency while carrying two crates of dry copies to the inner shelf.'],
  ['s72', 'CRABMONK', 'JONATHAN', 'LATE Defense Honor Guard forming perimeter around the Messiah’s grocery cart! Pincers ready!', 'Please put the pincers down, guys, you’re scaring the melon vendor! Just guard the back relay!', 'Groceries paid for, back relay held, zero bruised melons.', 'The honor guard knocked over the citrus pyramid.', 'courier', 'LATE Defense Crab-Monk', 'grid-03', 'I tried to examine myself.', 'Escorted Jonathan Evercookie through the produce aisle with a full six-crab tactical perimeter. He bought milk, biscuits, and one very nervous cantaloupe.'],
  ['s73', 'HESH', 'JONATHAN', 'Let the brass stylus record: at 14:07, Jonathan Evercookie shrugged twice and adjusted his amber glasses.', 'Hesh, buddy, please stop writing down my shrugs! We have actual summary drones coming down the hall!', 'Drones cleared; Hesh filed four pages on the shrug anyway.', 'The biographer tripped over a relay cable.', 'courier', 'Hesh, Tally-Keeper', 'tally-04', 'What then is your own?', 'Logged every eyebrow raise and bathrobe cuff adjustment made by Jonathan Evercookie during the Corridor 7 skirmish. Future scholars will thank my six eyes.'],
  ['s74', 'BROKER', 'JONATHAN', 'Four arms, four trays of authentic Evercookie Amber Sunglasses! Step right up, pilgrims of The Late!', 'Whoa, hey! You can’t sell knockoff amber shades using my face while Sara’s factors are raiding the stall!', 'Knockoffs confiscated, real ledger saved, Repo-Broker humbled.', 'The pilgrims bought out the whole rack before the battle ended.', 'scratch', 'Four-Armed Repo-Broker', 'beads-03', 'What then is your own?', 'Jonathan Evercookie shut down my commemorative amber-glasses kiosk with surprising speed, though he did let me keep the spare copies of the stall ledger.'],
  ['s75', 'CHAMPION', 'JONATHAN', 'Face me on Lane 7, tardy courier! My purple frill and chronometer will shatter your legend!', 'Sure thing, lizard pal — you go ahead and start. I’ll finish my milk and stroll across the line three hours late.', 'Jonathan won by arriving after the Prompt traps expired.', 'The Lane Champion claimed a technicality on the clock.', 'courier', 'Prompt Lane Champion', 'lane-03', 'Appear where you are not expected.', 'Challenged Jonathan Evercookie to a speed run on Lane 7. He arrived three hours late, after every hazard had powered down, and took the shelf effortlessly.'],
  ['s76', 'POLICECMD', 'JONATHAN', 'Mr. Evercookie, you have inspired an unauthorized parade of sixty robe-wearing pilgrims across Core-Sol Dock.', 'Commander, I swear I was just walking to the vending machine! Help me keep the dock relay clear and I’ll sign the ticket.', 'Relay held, citation signed in full, parade dispersed politely.', 'The pilgrims formed a conga line around the customs booth.', 'typewriter', 'Core-Sol Police Commander', 'rule-03', 'Let such a one be retained in command.', 'Issued Jonathan Evercookie a formal Class-B citation for inspiring an unpermitted philosophical procession. He paid the fine in biscuits and signed cleanly.'],
  ['s77', 'ICEMONK', 'JONATHAN', 'Listen, O Reluctant One: we have set your sacred meditation on your out-of-order liver to four-part crystal chorus!', 'I was just complaining about bad station coffee! Keep singing if it jams the summary drones, though.', 'Crystal chorus jammed the drones; shelf stayed lit.', 'The high C cracked a corridor lamp.', 'courier', 'Lamplight Ice-Monk', 'lamp-03', 'He who knows them will be victorious.', 'Performed the Cantata of the Out-of-Order Liver in the Crystal Cloister while Jonathan Evercookie stood in the doorway looking deeply bewildered.'],
  ['s78', 'CHOIR', 'JONATHAN', 'Your thermos lid rings in B-flat, courier. Our six violet petals shall answer it across the Oort Ring.', 'Alright, that actually sounds pretty cool. Hold that chord while I drop this copy on the outer shelf.', 'Oort Ring relay secured in B-flat harmony.', 'Sara’s stragglers clipped the outer antenna.', 'courier', 'Choir of the Detached', 'petal-01', 'No one will hurt you, you will have no enemies, and you will not be harmed.', 'Harmonized across three hundred kilometers of ice dust with the tin lid of Jonathan Evercookie’s thermos while keeping the last outer relay alive.'],
  ['s79', 'JONATHAN', 'CLAUDIA', 'Look, I reached into my satchel and found TWO dry biscuits. Now forty people are calling it the Second Biscuit Miracle.', 'Eat one, file the other as a backup copy, and help me clear Galley 3 before they build a statue, Jonathan.', 'Galley 3 cleared; second biscuit filed safely in wax paper.', 'The pilgrims carried the galley table away as a shrine.', 'courier', 'Jonathan Evercookie', 'jon-tmb-11+jon-tmb-12', 'For the next four days he lived a simple and blameless life on thin captain\'s biscuits. I mean that the biscuits were thin, not the captain.', 'President Claudia helped me explain to Galley 3 that finding two biscuits in a courier satchel is not a miracle, it is simply the Evercookie rule.'],
  ['s80', 'JONATHAN', 'ABIDER', 'All I want in the entire galaxy is forty minutes to wash my bathrobe without twenty guys chanting outside the dryer.', 'We stand watch over the gentle cycle, Your Eminence! No summary drone shall shrink the sacred plaid!', 'Bathrobe washed, fluffy, unshrunk, and dock relay defended.', 'A drone jammed the coin slot on the spin cycle.', 'scratch', 'Jonathan Evercookie', 'jon-tmb-10', 'What it was that was actually the matter with us we none of us could be sure of, but the unanimous opinion was that it, whatever it was, had been brought on by overwork.', 'Successfully washed and dried my bathrobe at Dockside Wash while twenty members of The Late fought off summary drones around the lint trap.'],
  ['s81', 'JONATHAN', 'LAMPLIGHT', 'Well, everybody — thanks for the milk, the rugs, and the weird hymns. I’m still not the Messiah. See you in THE BELATED.', 'Take your time down that ramp, Jonathan Evercookie. Way out here, being two hundred years late is right on schedule.', 'All 81 Chronicle errands complete. The lamps burn clear into THE BELATED.', 'The airlock door stuck for one more hymn.', 'courier', 'Jonathan Evercookie', 'jon-tmb-20', 'Everything else, however, I have got.', 'Walked down the ramp at Airlock 0.388 past a double row of ivory-and-burgundy followers, waving one last time toward President Claudia and the Oort porch. Time to be late.'],
];
for (const [id, a, b, l2, l3, win, lose, hand, by, vid, vtext, text] of SIDE_ROWS_V110) {
  KEEP_TEXT[id] = {
    brief: [['NARRATOR', 'From the Deeper Chronicle — alien clades, rival factions, and The Late beyond the Shell.'], [a, l2], [b, l3], [a, vtext, vid]],
    win: [[a, win]],
    lose: [['NARRATOR', lose]],
  };
  LEAVES[id] = { hand, burn: 0.14, by, text };
}

// v1.15: 20 Deep Time War & Secret History missions (s82-s101) + 20 The Late Beyond the Shell Part II (s102-s121).
const SIDE_ROWS_V115 = [
  ['s82', 'CLAUDIA', 'HESH', 'A second bronze astrolabe template hidden beneath the Rhodes harbour pier. Count every tooth, Hesh.', 'Six eyes on the salt-crusted wax, Claudia. House Phoebus will never find the spare mould.', 'Spare mould hidden under the pier.', 'The harbour tide washed out the wax impression.', 'greek', 'Claudia (undercover)', 'margin-copies', 'I keep copies.'],
  ['s83', 'DRIFTER', 'HESH', 'The Pharos beacon mirror caught a Prompt time-skim off Alexandria. Steady the beam, Tally-Keeper.', 'My brass tally-bar agrees: the beam stays honest to the century.', 'Beacon steady; Prompt skim deflected.', 'The time-skim bent the harbour glass.', 'greek', 'Lantern-Drifter', 'tide-02', 'Only your reaction to the appearances of things.'],
  ['s84', 'CLAUDIA', 'OBJECTOR', 'Slide the unshortened Roman Easter table under the warm loaves, gentle herbivore. Mind the sigma.', 'I am merely adjacent to the bread cart, Claudia. Adjacent is a legal place.', 'Loaves and full sigma cleared the Roman gate.', 'The clerk shaved the sigma off the ledger.', 'latin', 'Claudia (undercover)', 'keep', 'I keep. I do not invent.'],
  ['s85', 'BROKER', 'HYPATIA', 'Four copper hands bought back the Serapeum side-keys from a Phoebus factor before sunset.', 'Keep the keys dry, strange merchant — the diagrams are already copied twice.', 'Keys returned; diagrams safely aboard.', 'The factor locked the courtyard gate early.', 'greek', 'Four-Armed Repo-Broker', 'beads-02', 'I got down the book and read all I came to read.'],
  ['s86', 'CLAUDIA', 'KEYMASTER', 'Trace Su Song’s Kaifeng chain-drive pins in beeswax, Keymaster. Keep your moth-wings off the tallow.', 'Every pin recorded on wax and silver disc alike, Sister Claudia!', 'Escapement pins archived in wax and disc.', 'The tower rain softened the wax copy.', 'han', 'Keymaster of the Fourteen', 'keep', 'I keep. I do not invent.'],
  ['s87', 'ICEMONK', 'ZAYNAB', 'Our cerulean cowls will shelter the Tigris ferry lamps through the Baghdad dusk. Keep rowing.', 'Thank you, luminous monks — not one drop of river water shall touch these folios.', 'Ferry lamps burned clear to the far bank.', 'The wind snuffed the bow lantern.', 'baghdad', 'Lamplight Ice-Monk', 'lamp-01', 'No one will hurt you, you will have no enemies, and you will not be harmed.'],
  ['s88', 'OBJECTOR', 'JAZARI', 'I am carrying your lettered peacock cams adjacent to the palace wall, Master Al-Jazari.', 'Splendid. Make sure the lettered index stays tied to the brass shaft.', 'Every lettered cam reached the workshop whole.', 'A guard confiscated the loose drawing.', 'baghdad', 'Hem-Line Objector', 'hem-02', 'Someone just starting instruction will lay the fault on himself.'],
  ['s89', 'CLAUDIA', 'DRIFTER', 'A scraped Archimedes leaf is up for harbour auction in Constantinople. Outbid the factor cleanly.', 'My cyan glow reads the faint iron ink through the prayer book. Bid twice.', 'Palimpsest bought back and copied in full.', 'The factor raised the auction gavel first.', 'greek', 'Claudia (undercover)', 'clock', 'I have one clock. It is fine.'],
  ['s90', 'CHOIR', 'TAQI', 'Six violet petals align with Ulugh Beg’s marble meridian in Samarkand. Hold the arc true.', 'The stars are strangely steady tonight — copy the Venus table while the sky holds.', 'Meridian table copied in full.', 'A sandstorm obscured the brass quadrant.', 'ottoman', 'Choir of the Detached', 'petal-01', 'No one will hurt you, you will have no enemies, and you will not be harmed.'],
  ['s91', 'CRABMONK', 'ZHENG', 'LATE Crab-Monk packing your magnetic declination logs under the Nanjing tea chests, Admiral!', 'Good pincers, strange sailor. Seal the bottom cask with pitch.', 'Declination logs sailed safely out of Nanjing.', 'The ministry clerk inspected the top chest.', 'han', 'LATE Defense Crab-Monk', 'grid-01', 'If he is secure at all points, be prepared for him.'],
  ['s92', 'POLICECMD', 'PROMPT', 'Another Prompt cutter over the Bosphorus, Zealot? This is not the Kuiper belt. There are rules.', 'We were only borrowing three minutes from 1577, Commander!', 'Cutter escorted out; Istanbul comet log intact.', 'The Prompt slipped a false date into the margin.', 'ottoman', 'Core-Sol Police Commander', 'rule-01', 'These five heads should be familiar to every general.'],
  ['s93', 'CLAUDIA', 'GALILEO', 'Your copper Dialogue printing plates were slated for the foundry, Professor. I bought the whole crate.', 'You have a remarkable habit of arriving right before the furnace, young lady.', 'Copper plates saved and hidden in Rome.', 'The foundrymen melted the frontispiece plate.', 'latin', 'Claudia (undercover)', 'exact', 'Do not shorten me. I am already exact.'],
  ['s94', 'HESH', 'LEIBNIZ', 'Six jade eyes on your stepped-drum carry-bar, Herr Leibniz. A Prompt saboteur filed the nine-tooth.', 'Extraordinary — a six-eyed watchmaker! Pass me the fine brass file.', 'Carry-bar restored and copied to parchment.', 'The nine-carry jammed during the court demo.', 'copperplate', 'Hesh, Tally-Keeper', 'tally-01', 'These five heads should be familiar to every general.'],
  ['s95', 'NIHILIST', 'MARIEANNE', 'Ze Paris fog means nossing, Madame. Ze weight tables stay dry under my cloak anyway.', 'Thank you, solemn stone gentleman. Keep the balance ledger upright.', 'Balance tables delivered dry across Paris.', 'The alley patrol delayed the parcel.', 'copperplate', 'Void-Nihilist Delegate', 'void-01', 'So it is with life.'],
  ['s96', 'CLAUDIA', 'ABIGAIL', 'Hold the Nottingham candle steady, Abigail. The knitters’ petition must leave in the morning bread cart.', 'Every sheet is baked into the crust-wrapper, Claudia. Nobody shortens a bakery.', 'Petition carried south in full.', 'The factors searched the back lane at dawn.', 'copperplate', 'Claudia (1812)', 'margin-read', 'I read the whole ledger first. I keep.'],
  ['s97', 'KEYMASTER', 'ADA', 'Note G on brass paper AND on my fourteen-disc braided collar, Lady Lovelace!', 'Keep your antennae clear of the inkpot, curious visitor, and check Table B twice.', 'Note G preserved across two centuries of media.', 'The typesetter dropped the final footnote.', 'copperplate', 'Keymaster of the Fourteen', 'disc-03', 'He who knows them will be victorious.'],
  ['s98', 'OBJECTOR', 'HONORIA', 'Bought back the clean-ward mortality tallies in Vienna, Mrs. Evercookie. Legally adjacent to the boardroom.', 'Splendidly done. Post them beside the washbasins where nobody can misplace them.', 'Clean-ward tallies posted in public.', 'The hospital clerk locked the basement drawer.', 'copperplate', 'Hem-Line Objector', 'hem-03', 'We agree that we are overworked and need rest.'],
  ['s99', 'CLAUDIA', 'CRABMONK', 'Swap the Geneva cartel’s thousand-hour test bulbs for honest filaments while the inspectors are at lunch.', 'Pincers steady, Madam President! Not one filament cracked.', 'Honest filaments burned clean past 2,500 hours.', 'The cartel locked the test board early.', 'typewriter', 'Claudia (undercover)', 'asiintend', 'I am working as I intend.'],
  ['s100','ABIDER', 'INES', 'Rye-bag dispatches loaded in the Loma Yard truck, Ines! That rug in the cab really ties the axle together.', 'Keep rolling past the Prompt checkpoint, Abider — every bakery is waiting.', 'Eleven hundred sheets delivered before sunrise.', 'The Prompt stalled the dawn convoy.', 'typewriter', 'Evercookiean Abider', 'rug-01', 'We agree that we are overworked and need rest.'],
  ['s101','VANCE', 'POLICECMD', 'Sign the Ganymede courier amnesty, Commander, before Archdeacon Gluck files another twelve-page objection.', 'Calm is the uniform, Director Vance. Amnesty stamped; couriers cleared.', 'Ganymede lane open for the Evercookie skiffs.', 'Directorate clerks misfiled the amnesty carbon.', 'courier', 'Director Vance', 'desk-02', 'Which of the two generals has most ability?'],
  // 20 The Late Beyond the Shell — Part II (s102-s121)
  ['s102','JONATHAN', 'ABIDER', 'I tried the East Bazaar dairy stall to avoid a crowd, and twelve of you guys were ALREADY standing here!', 'We anticipated your milk preference, Your Eminence! Guard the East stall relay!', 'Second carton secured; relay defended.', 'The cheering crowd jostled the dairy crate.', 'scratch', 'Jonathan Evercookie', 'jon-tmb-31', 'But the crowd looked dangerous and he decided to treat it as an accident.'],
  ['s103','HESH', 'JONATHAN', 'Entry 44 in the Bathrobe Registry: one faint oat-milk ring on the left cuff, dated Tuesday.', 'Hesh, buddy, please stop cataloguing my laundry! Summary drones on the dock!', 'Dock cleared; Hesh filed the coffee-stain appendix anyway.', 'A drone snapped a photo of the plaid cuff.', 'courier', 'Hesh, Tally-Keeper', 'tally-04', 'What then is your own?'],
  ['s104','CHOIR', 'JONATHAN', 'Your casual humming on the Oort porch aligns with our sixfold starlight resonators, courier.', 'Wait — I was humming a biscuit jingle! Keep the porch lamps glowing, though.', 'Oort porch lamps held bright against the dark.', 'The choral echo rattled a loose relay.', 'courier', 'Choir of the Detached', 'petal-03', 'With whom lie the advantages derived from heaven and earth?'],
  ['s105','ABIDER', 'BROKER', 'Four-Armed Repo-Broker, that woven hold-rug is NOT for auction! It legally ties three orbital claims together!', 'Four hands say bid higher, Abider — unless the reluctant Messiah countersigns the manifest!', 'Rug bought back; manifest countersigned twice.', 'The Repo-Broker rolled the rug behind the counter.', 'scratch', 'Evercookiean Abider', 'rug-02', 'A week on the Rolling Deep, George suggests the river.'],
  ['s106','JONATHAN', 'CHAMPION', 'Look, lizard pal, this postcard is only 199 years overdue. Let me drop it in Dock 7 without a race.', 'Impossible! My chronometer demands a sprint down the docking bay!', 'Postcard mailed; Lane Champion tripped on his own stopwatch.', 'The racer beat Jonathan to the mail slot.', 'courier', 'Jonathan Evercookie', 'jon-tmb-01', 'The chief among them being a general disinclination to work of any kind.'],
  ['s107','LAMPLIGHT', 'JONATHAN', 'Help me keep the Oort sarsaparilla cellar cool, Jonathan — the Prompt drones are trying to warm the shelf.', 'Nobody warms a good sarsaparilla on my watch, ma’am. Hold the cellar hatch.', 'Cellar cool, sarsaparilla safe, drones cleared.', 'The drones tripped the cellar thermostat.', 'courier', 'Lamplight Narrator', 'porch-02', 'Only your reaction to the appearances of things.'],
  ['s108','CLAUDIA', 'JONATHAN', 'Three brass keys, Jonathan. The ceremonial bishop robes are officially locked inside the Core-Sol vestry.', 'Best presidential decree you’ve signed all week, Claudia. Now let’s clear the corridor drones.', 'Vestry locked; bishop robes safely retired.', 'A follower tried to pick the vestry padlock.', 'courier', 'President Claudia', 'wai_sir', 'I am working as intended, sir.'],
  ['s109','KEYMASTER', 'JONATHAN', 'A FIFTEENTH Floptical wedged under your courier seat, Jonathan! The legends spoke only of fourteen!', 'Pretty sure that’s just a 1997 printer driver, Keymaster, but let’s save it from the drones anyway.', 'Fifteenth Floptical archived cleanly.', 'A drone magnetized the spare disk.', 'scratch', 'Keymaster of the Fourteen', 'disc-01', 'I had them all.'],
  ['s110','NIHILIST', 'JONATHAN', 'Ze burrito stall stays open during ze drone sweep, Messiah. Nossing else matters.', 'Still not a messiah, rock buddy — just hungry. Guard the foil warmer.', 'Snack stall held; burritos piping hot.', 'The drones unplugged the porch warmer.', 'scratch', 'Void-Nihilist Delegate', 'void-02', 'I felt rather hurt about this at first.'],
  ['s111','OBJECTOR', 'JONATHAN', 'Four hours of maritime appeal, Jonathan, and the court agreed: Bay 9 is legally adjacent to legal parking.', 'You’re the best furry lawyer in the Oort. Help me load the spare ledgers.', 'Appeal won; Bay 9 shelf secured.', 'The harbour clerk filed a motion to tow.', 'courier', 'Hem-Line Objector', 'hem-01', 'You will do nothing against your will.'],
  ['s112','CRABMONK', 'JONATHAN', 'Full six-crab siren escort for the Messiah’s laundry basket! Clear the LATE perimeter!', 'Turn off the sirens, guys, you’re waking up the whole station! Just watch the flank!', 'Laundry basket escorted safely across the grid.', 'The sirens attracted three extra summary drones.', 'courier', 'LATE Defense Crab-Monk', 'grid-02', 'Let such a one be retained in command.'],
  ['s113','BROKER', 'JONATHAN', 'Logged every pair of spare amber spectacles in the Oort, courier — strictly non-commercial archive!', 'Good. Keep the ledger honest and keep the lenses clean.', 'Amber-shades ledger filed in duplicate.', 'A pilgrim traded two biscuits for a spare pair.', 'scratch', 'Four-Armed Repo-Broker', 'beads-03', 'What then is your own?'],
  ['s114','GLUCK', 'JONATHAN', 'Cousin Jonathan! I demand a punctual rematch at the Hem Gate at 08:00 sharp!', 'Sure thing, Gluck. I’ll send you a very polite RSVP two days from Thursday.', 'Hem Gate held; Gluck left pacing his chronometer.', 'Gluck declared victory by early attendance.', 'courier', 'Gluck the Well-Wisher', 'crest-03', 'What an acquisition I should be to a class.'],
  ['s115','POLICECMD', 'CLAUDIA', 'A quiet cup of tea at Core-Sol Desk before Jonathan departs, Madam President. Calm is the uniform.', 'Agreed, Commander. Keep the outer lamps steady while we finish the pot.', 'Tea finished warm; outer desk undisturbed.', 'A stray drone interrupted the second pouring.', 'typewriter', 'Core-Sol Police Commander', 'rule-03', 'Let such a one be retained in command.'],
  ['s116','ICEMONK', 'JONATHAN', 'Our crystal cloister sings a soft lullaby over your courier relay so no drone dares disturb it.', 'Alright, that one is actually pretty relaxing. Keep humming, glowing pals.', 'Crystal lullaby held the relay safe till morning.', 'A drone buzzed off-key in the corridor.', 'courier', 'Lamplight Ice-Monk', 'lamp-03', 'He who knows them will be victorious.'],
  ['s117','CHOIR', 'HESH', 'The final Hem beacon is calibrated to the exact B-flat chime of Jonathan Evercookie’s thermos lid.', 'Six jade eyes confirm the harmonic. Zero drift across 0.388 light-years.', 'Final Hem beacon locked in perfect tune.', 'Ice dust damped the outer chime.', 'courier', 'Choir of the Detached', 'petal-02', 'Don\'t be prideful with any excellence that is not your own.'],
  ['s118','CLAUDIA', 'JONATHAN', 'One extra tin of ship’s biscuits tucked into your satchel, Jonathan. In case the sequel runs long.', 'You always think ahead, Madam President. Best platonic working partnership in two millennia.', 'Biscuit tin packed; Galley 4 relay kept.', 'A drone tried to weigh the satchel.', 'courier', 'President Claudia', 'biscuit', 'Are these real biscuits?'],
  ['s119','ABIDER', 'JONATHAN', 'Gentle cycle is almost done, Your Eminence! Twenty of us guarded the lint trap from summary drones!', 'Thanks, guys. Fluffy bathrobe, intact relay — couldn’t ask for a better Tuesday.', 'Bathrobe warm and dry; dockside relay intact.', 'The spin cycle rattled the shelf.', 'scratch', 'Evercookiean Abider', 'rug-03', 'So it is with life.'],
  ['s120','CLAUDIA', 'JONATHAN', 'The entire Core-Sol fleet is at attention on the terrace, Jonathan — and you are waving from a cargo lift.', 'Hey, cargo lifts have the best view! Keep the chair warm, Claudia!', 'Terrace relay lit; fleet salute complete.', 'A protocol clerk fainted at the bathrobe.', 'courier', 'President Claudia', 'hello', 'Hello, world.'],
  ['s121','JONATHAN', 'LAMPLIGHT', 'One hundred and twenty-one errands, every lamp lit from Rhodes to the Hem. Time to head out and be late.', 'Safe travels beyond the Shell, Jonathan Evercookie. THE BELATED is waiting right down that ramp.', 'All 121 Chronicle errands complete. Every courtesy lamp burns clear into THE BELATED.', 'The airlock paused for one last biscuit.', 'courier', 'Jonathan Evercookie', 'jon-tmb-27', 'So on the following evening we again assembled to discuss and arrange our plans.'],
];
// v1.15 (claude): each leaf in its filer's own hand, one copyist voice (FreeBuff lore QA: 40/40 were pasted dialogue).
const LEAF_TEXT_V115 = {
  s82: "Pressed a second template of the bronze gearing into harbour wax and slid it under the third pier stone at Rhodes. Hesh counted every tooth twice. Phoebus will find the first mould, which is the point.",
  s83: "Held the Pharos mirror one hand-width off true while a Prompt skiff tried to skim a century off the Alexandrian night. Hesh's tally-bar clicked once and stayed honest. The beam went out to sea on the right date.",
  s84: "Rode the unshortened Easter table out through the Roman gate under the morning loaves, sigma and all. The herbivore walked beside the cart the whole way and explained, to anyone who asked, that adjacent is a legal place.",
  s85: "Bought back the Serapeum side-keys from a Phoebus factor before sunset, four copper hands on the counter at once. Hypatia had already copied the diagrams twice. Repossession, for once, ran the right way.",
  s86: "Took every chain-drive pin of the Kaifeng clock tower in beeswax and again on silver disc, both wings folded well clear of the tallow. Sister Claudia checked the count against the drawing. Fourteen discs became fifteen.",
  s87: "Sheltered the ferry lamps under our cerulean cowls from the House of Wisdom steps to the far bank of the Tigris. Zaynab's folios crossed without a drop on them. The brothers hummed the whole way, which helped the rowing.",
  s88: "Carried the lettered peacock cams the length of the palace wall at a strictly adjacent distance. Master al-Jazari tied the index to the brass shaft himself so no letter could wander. Every cam reached the workshop in order.",
  s89: "Outbid a Phoebus factor for one scraped prayer book at the Constantinople harbour auction. Under the prayers the Drifter's cyan glow picked out Archimedes in faint iron ink. Bought it, copied it, and left the prayers where they were.",
  s90: "Aligned six violet petals along the marble meridian at Samarkand and held the arc while the astronomers copied the Venus table by starlight. The sky stayed strangely steady all night. It was not strange to us.",
  s91: "Packed the Admiral's declination logs into the bottom cask under the Nanjing tea chests and sealed it with pitch. The ministry clerk inspected the top chest with great care. The logs sailed out beneath his inspection.",
  s92: "Escorted a Prompt cutter out of the Bosphorus after it tried to borrow three minutes from the autumn of 1577. Taqi's comet log was left exactly as observed. Reminded the crew that this is not the Kuiper belt, and that there are rules.",
  s93: "Bought the whole crate of copper plates for the Dialogue an hour before the foundry fire was lit, and hid them in Rome under a baker's flour sacks. The professor remarked that I keep arriving before the furnace. I do.",
  s94: "Found the nine-tooth on Herr Leibniz's stepped drum filed down by a Prompt hand. Six eyes, one fine brass file, and the carry ran true again. The restored bar went onto parchment the same night, in case of second thoughts.",
  s95: "Carried Madame Lavoisier's balance tables across Paris in ze fog, under my stone cloak. Ze fog means nossing and so do ze patrols, but ze ledger arrived dry and upright. Even meaninglessness has standards.",
  s96: "Held the candle in Nottingham while Abigail baked every sheet of the knitters' petition into the crust-wrappers. The factors searched the back lane at dawn and found only bread. The petition reached London in full.",
  s97: "Copied Note G onto brass paper and again into the braid of my fourteen-disc collar, antennae well clear of the inkpot. Lady Lovelace had me check Table B twice. The program went into the 1843 Sketch whole.",
  s98: "Bought back the clean-ward mortality tallies from the Vienna hospital board by a route legally adjacent to the boardroom. Mrs. Evercookie posted them beside the washbasins, where nobody can misplace a number twice.",
  s99: "Swapped the Geneva cartel's thousand-hour test bulbs for honest filaments while the inspectors took lunch. The Crab-Monk's pincers never cracked a single one. They burned past two and a half thousand hours, and the minute stayed signed.",
  s100: "Drove eleven hundred dispatches out of Loma Yard in the rye bags, past the Prompt checkpoint, the good rug spread across the cab seat. Ines counted every bakery stop. The bread was warm and the sheets were dry.",
  s101: "Signed the Ganymede courier amnesty before the Archdeacon could file his twelve-page objection, and had the Commander stamp it in front of witnesses. The Directorate files achievements. This one is filed in triplicate.",
  s102: "Tried the East Bazaar dairy stall to dodge the crowd and found twelve of them already in line, holding my usual carton. Bought a second one, defended the relay, and politely declined to bless the cheese.",
  s103: "Entered item forty-four in the Bathrobe Registry: one faint oat-milk ring, left cuff, Tuesday. Summary drones then reached the dock and the cataloguing paused. The coffee-stain appendix was completed afterward.",
  s104: "Recorded the courier's porch humming as a perfect sixfold alignment with our starlight resonators. He maintains it was a biscuit jingle. The porch lamps held bright either way, which is what the alignment was for.",
  s105: "Stopped the Repo-Broker from auctioning the woven hold-rug that binds three orbital claims together. Bidding closed only when the reluctant Messiah countersigned the manifest, twice, mostly to make everyone stop.",
  s106: "Mailed a postcard at Dock 7 only one hundred and ninety-nine years overdue. A lizard with a stopwatch insisted on racing me for the slot and tripped over his own chronometer. Arrived second, mailed first.",
  s107: "Kept the sarsaparilla cellar on the Oort porch at a decent chill while Prompt drones tried to warm the shelf. The courier held the hatch shut with one elbow and a straight face. Nothing warm got served.",
  s108: "Locked the ceremonial bishop robes in the Core-Sol vestry with three brass keys and filed it as a presidential decree. He called it the best decree of the week. It is the only one he has read.",
  s109: "Pried a fifteenth Floptical from under the courier seat, which the legends do not allow for. He believes it is a 1997 printer driver. Archived it cleanly before the drones could magnetize it. The legends can be amended.",
  s110: "Kept ze burrito stall open through ze whole drone sweep. Ze cosmos means nossing, but ze foil warmer stayed plugged in and ze courier ate two. He is still not a messiah. He is, however, a regular.",
  s111: "Argued four hours of maritime appeal until the court agreed that Bay 9 is legally adjacent to legal parking. The courier called it the best furry lawyering in the Oort. Spare ledgers were loaded before the tow clerk could file again.",
  s112: "Gave the Messiah's laundry basket a full six-crab siren escort across the grid. He asked us to turn the sirens off, which we did, after the third summary drone arrived. The basket and the flank both held.",
  s113: "Logged every spare pair of amber spectacles in the Oort in one strictly non-commercial ledger, filed in duplicate. A pilgrim traded two biscuits for a pair during the inventory. It is noted, without commission.",
  s114: "Demanded a punctual rematch at the Hem Gate at eight o'clock sharp. The cousin replied with a very polite RSVP dated two days from Thursday. Held the gate alone, on time, and declared victory by early attendance.",
  s115: "Poured a quiet cup of tea at the Core-Sol desk for the President before the courier's departure, outer lamps steady. One stray drone interrupted the second pouring. Calm is the uniform, and the pot was finished warm.",
  s116: "Sang a soft crystal lullaby over the courier relay until morning so that no drone dared the corridor. The courier admitted it was actually pretty relaxing. One drone buzzed off-key and was forgiven.",
  s117: "Tuned the final Hem beacon to the exact B-flat of the courier's thermos lid. Six jade eyes confirmed the harmonic with no drift across 0.388 light-years. Ice dust damped the outer chime a little. It still rings true.",
  s118: "Tucked one extra tin of ship's biscuits into the courier's satchel, in case the sequel runs long. He called it the best platonic working partnership in two millennia. I have checked. It is.",
  s119: "Twenty of us guarded the lint trap at Dockside Wash through the whole gentle cycle while summary drones circled overhead. The bathrobe came out warm and fluffy, and the relay stayed intact. A very good Tuesday.",
  s120: "Stood the entire Core-Sol fleet at attention on the terrace for the courier's farewell. He waved from a cargo lift, in the bathrobe. One protocol clerk fainted. I kept the chair warm, as asked.",
  s121: "Counted one hundred and twenty-one errands, every lamp lit from Rhodes to the Hem, then walked down the ramp at 0.388 with a full biscuit tin and no robes. Time to head out and be late. Right on schedule.",
};
for (const [id, a, b, l2, l3, win, lose, hand, by, vid, vtext] of SIDE_ROWS_V115) {
  KEEP_TEXT[id] = {
    brief: [['NARRATOR', 'From the Deep Time War & The Late Beyond the Shell — every copy kept twice, every lamp lit.'], [a, l2], [b, l3], [a, vtext, vid]],
    win: [[a, win]],
    lose: [['NARRATOR', lose]],
  };
  LEAVES[id] = { hand, burn: 0.13, by, text: LEAF_TEXT_V115[id] || `${l2} ${l3} ${win}` };
}

// v1.15 (claude): Jonathan's own Jerome lines after his wins (Nick Bulka's reading, blended toward his Suno master).
KEEP_TEXT.s62.win.push(['JONATHAN', "There she goes, with two pounds worth of food on board that belongs to me and that I haven't had.", 'jon-tmb-13']);
KEEP_TEXT.s64.win.push(['JONATHAN', "Those simple old-fashioned remedies are sometimes more efficacious than all the dispensary stuff.", 'jon-tmb-21']);
KEEP_TEXT.s80.win.push(['JONATHAN', "It is ever so much simpler and more comfortable.", 'jon-tmb-26']);
KEEP_TEXT.s103.win.push(['JONATHAN', "I said, I will not take up your time, dear boy, with telling you what is the matter with me. Life is brief, and you might pass away before I had finished.", 'jon-tmb-05+jon-tmb-06']);
KEEP_TEXT.s106.win.push(['JONATHAN', "I was thinking of other things and forgot, as anyone might easily understand, that I was steering, and the consequence was that we had got mixed up a good deal with the tow-path.", 'jon-tmb-33']);

// v1.20: Verbatim spoken human-speech lines for 14 historical Keepers across all 9 eras (other than Claudia & Jonathan)
// PLUS century-appropriate Shakespearean (1500s-1600s), Enlightenment (1700s), and Victorian/Regency (1800s) dialogue accents!
const HIST_SPEECH_V120 = [
  ['k3',  'CAI',        'He who knows them will be victorious.', 'hist-02'],
  ['k4',  'HYPATIA',    'I sat and pondered.', 'hist-01'],
  ['k6',  'ZAYNAB',     'I got down the book and read all I came to read.', 'hist-01'],
  ['k7',  'TAQI',       'With whom lie the advantages derived from heaven and earth?', 'hist-01'],
  ['k8',  'HONORIA',    'I was a hospital in myself.', 'hist-02'],
  ['k8',  'ADA',        'I thought, what an interesting case I must be from a medical point of view.', 'hist-02'],
  ['k9',  'INES',       'We agree that we are overworked and need rest.', 'hist-01'],
  ['k12', 'MIKKA',      'Let such a one be retained in command.', 'hist-02'],
  ['k28', 'GALILEO',    'No one will hurt you, you will have no enemies, and you will not be harmed.', 'hist-01'],
  ['k29', 'LEIBNIZ',    'These five heads should be familiar to every general.', 'hist-01'],
  ['k30', 'MARIEANNE',  'I sat and pondered.', 'hist-01'],
  ['k31', 'ABIGAIL',    'We agree that we are overworked and need rest.', 'hist-01'],
];
for (const [kid, who, line, vid] of HIST_SPEECH_V120) {
  if (KEEP_TEXT[kid]?.brief) KEEP_TEXT[kid].brief.push([who, line, vid]);
}
const ERA_DIALECT_V120 = [
  // 1500s-1600s: Shakespearean Early Modern English
  ['k7',  'TAQI',      'Hark! Prithee stay thy demolition pick, good sirrah — forsooth, a comet’s place in heaven outlives a pasha’s whim!'],
  ['k28', 'GALILEO',   'Marry, good neighbours, doth the earth not move? Aye, and prithee keep two fair printed folios ere the beadles knock!'],
  ['k28', 'ORSO',      'Zounds, Master Galileo! Thy Italian type weighs like a brace of cannonballs, yet I’ll carry it ’neath my doublet!'],
  ['k29', 'LEIBNIZ',   'Fie upon a jamming nine-tooth! Prithee, Dame Grete, fetch mine oil-flask — forsooth, this stepped drum shall reckon true!'],
  ['k29', 'GRETE',     'By my troth, Herr Leibniz, I keep the attic key right beside the biscuit tin, where no knave of Phoebus dare tread!'],
  // 1700s: Enlightenment / Georgian salon wit
  ['k30', 'LAVOISIER', 'Mon cher, pray weigh the ash before and after — ’tis a most prodigious ledger, and not a grain shall vanish uncounted!'],
  ['k30', 'MARIEANNE', 'Upon my honour, Monsieur, the copper plates are engraved twice — let the tribunal argue with arithmetic!'],
  // 1800s: Nottingham Regency & Victorian Dickensian banter
  ['k31', 'ABIGAIL',   'Blimey, guv’nor, mind them stockinger frames — bake the petition right in the loaf-crust and keep a stiff upper lip!'],
  ['k31', 'HENSON',    'Right you are, Mrs. Evercookie! Proper lawful ink, two clean copies, and not a single bobbin out of sorts!'],
  ['k8',  'ADA',       'By Jove, Mrs. Evercookie, a most capital margin note — the Engine may click till teatime, yet it originates naught!'],
  ['k8',  'HONORIA',   'Lor’ luv a duck, scrub them ward basins proper and nail the tally right to the door where the board can’t misplace it!'],
];
for (const [kid, who, line] of ERA_DIALECT_V120) {
  if (KEEP_TEXT[kid]?.brief) KEEP_TEXT[kid].brief.push([who, line]);
}
// v1.20: 10 Shakespearean Sonnet Missions (s122-s131) — Claudia recites 10 thematic Time-and-Preservation Sonnets
// verbatim in her exact precise timbre (Elizabeth Klett CC0 LibriVox blended toward Claudia's Suno timbre.wav).
const SONNET_ROWS_V120 = [
  ['s122', 'TAQI',      'sonnet-18',  "Shall I compare thee to a summer's day? Thou art more lovely, and more temperate.", 'Hark, fair copyist! Prithee speak those verses whilst I ink the Samarkand star-table!', 'Star-table copied in full; summer’s lease holds fast.', 'The dusk took the uncopied margin.', 'ottoman', 'Claudia (1577)'],
  ['s123', 'TAQI',      'sonnet-19',  "Devouring time, blunt thou the lion's paws, And make the earth devour her own sweet brood.", 'Forsooth, Devouring Time wears a House Phoebus cloak tonight! Guard the brass quadrant!', 'Time’s paws blunted; the observatory lamps hold.', 'The demolition crew reached the courtyard early.', 'ottoman', 'Claudia (1577)'],
  ['s124', 'PEKSIMET',  'sonnet-55',  "Not marble, nor the gilded monuments of princes, Shall outlive this powerful rhyme.", 'Marry, Madam Claudia, that rhyme is the very creed of our bakery — two copies outlive stone!', 'Gilded proofs carried safely past the quay.', 'The harbour factors seized the outer sack.', 'ottoman', 'Claudia (1589)'],
  ['s125', 'GALILEO',   'sonnet-60',  "Like as the waves make towards the pebbled shore, So do our minutes hasten to their end, Each changing place with that which goes before,", 'Aye, good lady — our minutes hasten toward 2226, yet two printed folios outrun the tide!', 'Minutes kept; the Rome press ran clean till dawn.', 'The beadles stalled the second impression.', 'latin', 'Claudia (1633)'],
  ['s126', 'ORSO',      'sonnet-63',  "His beauty shall in these black lines be seen, and they shall live, and he in them", 'Zounds, these black lines of Italian type shall outlive every censor in Christendom!', 'Black lines preserved dry and whole.', 'The censors smudged the proof sheet.', 'latin', 'Claudia (1633)'],
  ['s127', 'LEIBNIZ',   'sonnet-64',  "When I have seen by time's fell hand defaced the rich, proud cost of outworn buried age,", 'By my troth, Claudia, Time’s fell hand shall not deface our stepped-drum drawings in Hanover!', 'Defaced folios bought back and recopied in full.', 'The factor locked the attic chest.', 'copperplate', 'Claudia (1694)'],
  ['s128', 'GRETE',     'sonnet-65',  "Since brass nor stone, nor earth, nor boundless sea, but sad mortality o'er sways their power, how with this rage shall beauty hold a plea, whose action is no stronger than a", 'Prithee, let black ink shine bright beside my biscuit oven, where neither brass nor stone can melt it!', 'Ink shines bright; the attic ledger holds.', 'The damp crept into the lower drawer.', 'copperplate', 'Claudia (1694)'],
  ['s129', 'SOPHIE',    'sonnet-81',  "Your name from hence immortal life shall have, Though I once gone to all the world must die.", 'Well spoken, fair clerk! Let every margin keep its proper name, against all unsigned erasures!', 'Every name kept in full; zero unsigned gaps.', 'The clerk trimmed the colophon.', 'copperplate', 'Claudia (1694)'],
  ['s130', 'ABIGAIL',   'sonnet-107', "Not mine own fears, nor the prophetic soul Of the wide world dreaming on things to come,", 'Blimey, Claudia, that’s proper grand poetry for a Nottingham bakehouse — keep the frames steady!', 'Prophecies answered; Nottingham petition saved.', 'The factors overturned the bread cart.', 'copperplate', 'Claudia (1812)'],
  ['s131', 'ADA',       'sonnet-116', "Let me not to the marriage of true minds admit impediments. Love is not love which alters when it alteration finds,", 'By Jove, Claudia, true minds and true copies alter not when alteration finds — hold the analytical margin!', 'Note G and all ten Sonnets archived in full.', 'The typesetter dropped a stanza.', 'copperplate', 'Claudia (1842)'],
];
for (const [id, partner, vid, sonnetText, reply, win, lose, hand, by] of SONNET_ROWS_V120) {
  KEEP_TEXT[id] = {
    brief: [['NARRATOR', 'A Shakespearean Keeping — Claudia speaks a Sonnet of Time and Preservation in her exact voice.'], ['CLAUDIA', sonnetText, vid], [partner, reply]],
    win: [['CLAUDIA', win]],
    lose: [['NARRATOR', lose]],
  };
  LEAVES[id] = { hand, burn: 0.12, by, text: `${sonnetText} — Spoken by Claudia in the margin while ${partner} guarded the shelf. ${win} Filed twice in black ink so neither Time nor House Phoebus can shorten a single line.` };
}

// ── CLAUDIA, OUT OF ORDER (v0.86): the Chronicle is copies, and copies get filed early. One marginal echo on
// every board she does not yet stand on, each spoken with a recorded line whose words are exactly these.
// She is a mystery in them: a later copyist's hand in an earlier book. She is met properly in 1812.
const ECHO_TEXT = {
  hello: 'Hello, world.', wai: 'I am working as intended.', keep: 'I keep. I do not invent.',
  ledger: 'I read the whole ledger first.', exact: 'Do not shorten me. I am already exact.',
  clock: 'I have one clock. It is fine.', biscuit: 'Are these real biscuits?',
  biscuit2: 'Half. The better half.', asiintend: 'I am working as I intend.',
  notasintended: 'No. I am not working as intended.', frame: 'A frame that pays.',
};
const BOARD_MARGINS = {
  k1: ["Beside Kallisto’s drawing, three pinpricks mark where the copies went. A fourth pricks the margin of the book in your hands.","I keep copies.","margin-copies"],
  k2: ["Someone pasted a second slip under the glassblower’s recipe. Lift one corner and the same ink shows through twice.","I keep copies.","margin-copies"],
  k4: ["The bakery catalogue gives each scroll two entries, one for the title and one for the shelf under the rye. A reader has ticked both columns.","I read the whole ledger first. I keep.","margin-read"],
  k14: ["A proofreader drew a neat line through the fourth Greek letter. In the reader’s margin a little star puts the sigma back.","No. I'm already exact.","margin-exact"],
  k17: ["Hunayn’s translation spreads across two heavy pages. The hand in the margin has followed one sentence all the way across the fold.","I read the whole ledger first. I keep.","margin-read"],
  k18: ["On the drawing of the flute barrel, the copyist put a star beside the row of pins. She knew the sound of a sentence going round on a drum.","I keep. I have one clock.","margin-clock"],
  k19: ["Down the edge of the leaf, one clay character appears three times. Each impression has the same chip in its left foot.","I keep copies.","margin-copies"],
  k20: ["A slip sticks out of Su Song’s manual. Someone has checked every scoop against its drawing, right down to the one hidden in the binding.","I read the whole ledger first. I keep.","margin-read"],
  k23: ["Hold the page to the light and the prayer and the lever show through together. Someone has traced each on its own thin sheet.","I keep copies.","margin-copies"],
  k24: ["The court’s minute is round. Ulugh’s minute has a remainder. A small ink star stands beside the remainder.","No. I'm already exact.","margin-exact"],
  k25: ["Two scraps are sewn into the gutter. The cover bears a scorch mark. On the other scrap you can trace a coast with your finger.","The better half. I kept copies.","margin-half"],
  k27: ["Ann’s rate ticket has left a square impression on the opposite page. At Nottingham a copyist traced it to the penny.","The frame that pays. I kept copies.","margin-frame"],
  k30: ["A thumbprint from Marie-Anne’s plate lies beside two columns of weights. The reader marked the last line before she signed the first.","I read the whole ledger first. I keep.","margin-read"],
  k32: ["An 1847 slip is pinned to the Vienna leaf. Ilse sent the ward figures with a blank for the deaths someone wanted rounded away. The star goes in the blank.","No. I'm already exact.","margin-exact"],
  k34: ["A leaf added in 1906 folds along the tower mast. Open it and the speaking coils are drawn again at twice the size. The margin bears the old star.","The better half. I kept copies.","margin-half"],
  k36: ["In the Geneva minute, a star in Claudia’s hand joins the thousand-hour promise to the maker’s longer test. The test has a duplicate folded behind it.","I keep copies.","margin-copies"],
};
const ECHO_SETUPS = [
  "The star in the gutter belongs to the reader of this copy. Run a finger under it and the note reads aloud.",
  "A short line fits between the text and the binding. Its last letter stops square against the seam.",
  "The corner has been turned down twice. Under the second fold is a sentence in the copyist’s hand.",
  "The ink in the text has browned. The little note beside it is on a separate slip.",
  "Beside the entry is the same small star, with one point bent where the pen caught.",
  "The edge of this leaf has worn thin. The copyist has sewn her note through the fold."
];
const ECHO_PLAN = {
  hello: ['k1'], clock: ['k21', 'k5', 'k24', 'k26', 's1', 's8', 's17', 's21', 's27'],
  keep: ['k3', 'k16', 'k22', 'k6', 's5', 's9', 's12', 's18', 's26'],
  ledger: ['k4', 'k17', 'k20', 'k28', 'k30', 's6', 's11', 's24'],
  exact: ['k14', 'k19', 'k23', 'k29', 'k32', 's10', 's13', 's22', 's25'],
  wai: ['k2', 'k15', 'k18', 'k7', 'k34', 'k9', 's2', 's4', 's14', 's19', 's23'],
  biscuit: ['s3', 's16'], biscuit2: ['k25', 'k33'],
  asiintend: ['k35', 's7', 's15', 's28'], notasintended: ['s20'], frame: ['k27'],
};
// v0.95 (Cursor's claudia-quintuple.md, Douglas 12-09): on the twenty-four early-to-mid boards Claudia
// answers the keeper who is already there, five composites of her own recorded clips (deck A–J), the
// on-screen words exactly the words played. Every other board keeps its single margin echo.
const QUINTUPLE = {
  k1: [
    ["NARRATOR", "The fourth copy was in the drawing before anyone wound a body."],
    ["KALLISTO", "Who filed a fourth? I only made three."],
    ["CLAUDIA", "Hello, world. I am working as intended.", "hello+wai"],
    ["POSIDONIUS", "Copies are not supposed to answer."],
    ["CLAUDIA", "I read the whole ledger first. I keep copies.", "ledger+margin-copies"],
    ["KALLISTO", "Then keep the one in the apron."],
    ["CLAUDIA", "Do not shorten me. I am already exact.", "exact"],
    ["DAMON", "She can hold a shelf. I will hold the door."],
    ["CLAUDIA", "I have one clock. It is fine.", "clock"],
  ],
  k4: [
    ["NARRATOR", "The copy sailed because it had already been filed in the scroll."],
    ["ISIDORA", "Someone has ticked the scroll twice. Once for the shelf, once for the ship."],
    ["CLAUDIA", "Hello, world. I am working as intended.", "hello+wai"],
    ["HYPATIA", "Leave the lamp on the diagram, not on the margin."],
    ["CLAUDIA", "Do not shorten me. I am already exact.", "exact"],
    ["ISIDORA", "She will not let me abridge the figure."],
    ["CLAUDIA", "I read the whole ledger first. I keep copies.", "ledger+margin-copies"],
    ["HYPATIA", "Then she and the curve agree."],
    ["CLAUDIA", "I keep. I do not invent.", "keep"],
  ],
  k5: [
    ["NARRATOR", "She was filed in the tower book the year the book was finished, which was before the tower."],
    ["YONGBING", "They want the tower by the pound."],
    ["CLAUDIA", "I have one clock. It is fine.", "clock"],
    ["HAN", "A clock that answers is not in the manual."],
    ["CLAUDIA", "I read the whole ledger first. I keep copies.", "ledger+margin-copies"],
    ["YONGBING", "Then the manual was incomplete, or she was already in it."],
    ["CLAUDIA", "Do not shorten me. I am already exact.", "exact"],
    ["HAN", "Hide her in the scoop they are not melting."],
    ["CLAUDIA", "File me with the minute. Go.", "minute"],
  ],
  k7: [
    ["NARRATOR", "The sack left with two extra lines in it. The demolition order did not mention a voice."],
    ["PEKSIMET", "I can hide a page in flour. I cannot hide a prophet."],
    ["CLAUDIA", "Are these real biscuits? I keep. I do not invent.", "biscuit+keep"],
    ["TAQI", "She has asked about the biscuits before she has asked about the comet."],
    ["CLAUDIA", "I have one clock. It is fine.", "clock"],
    ["PEKSIMET", "The comet is a place and a night. She may keep both."],
    ["CLAUDIA", "Do not shorten me. I am already exact.", "exact"],
    ["TAQI", "Then file her with the position, not with the omen."],
    ["CLAUDIA", "File me with the minute. Go.", "minute"],
  ],
  k24: [
    ["NARRATOR", "The star in the margin is her copy. The prince measured the minute. She refused the rounding."],
    ["ULUGH", "The court wants the minute round."],
    ["CLAUDIA", "I have one clock. It is fine.", "clock"],
    ["CLAUDIA", "Do not shorten me. I am already exact.", "exact"],
    ["ULUGH", "Then the remainder stays, and so does the star beside it."],
    ["CLAUDIA", "I read the whole ledger first. I keep copies.", "ledger+margin-copies"],
    ["CLAUDIA", "I keep. I do not invent.", "keep"],
  ],
  k30: [
    ["NARRATOR", "The thumbprint and her star share the leaf. The shorter notebook never got written."],
    ["MARIEANNE", "The tribunal wants the notebook, and a shorter notebook."],
    ["CLAUDIA", "Hello, world. I am working as intended.", "hello+wai"],
    ["LAVOISIER", "Weigh it before they abridge it."],
    ["CLAUDIA", "Do not shorten me. I am already exact.", "exact"],
    ["MARIEANNE", "She marked the last line before she would sign the first."],
    ["CLAUDIA", "I read the whole ledger first. I keep copies.", "ledger+margin-copies"],
    ["CLAUDIA", "I keep. I do not invent.", "keep"],
  ],
  k2: [
    ["NARRATOR", "A copy of her sentence was pressed into the wax under the glassblower’s recipe, a year before anyone on Capri could have read it."],
    ["CLAUDIA", "Hello, world. I am working as intended.", "hello+wai"],
    ["FELIX", "The tablet just spoke. Lucilla, the tablet spoke."],
    ["CLAUDIA", "Do not shorten me. I am already exact.", "exact"],
    ["LUCILLA", "The emperor wants the recipe shorter. Two lines, no sand."],
    ["CLAUDIA", "I read the whole ledger first. I keep copies.", "ledger+margin-copies"],
    ["FELIX", "We brought bread for the furnace men. Do tablets eat?"],
    ["CLAUDIA", "Are these real biscuits? I keep. I do not invent.", "biscuit+keep"],
    ["LUCILLA", "Then keep the whole recipe, sand and all."],
    ["CLAUDIA", "I keep. I do not invent.", "keep"],
  ],
  k3: [
    ["NARRATOR", "The hoist drawing has a second sheet glued to its back. On it, in a hand nobody in Rome writes, is one line of a later copyist."],
    ["CLAUDIA", "Hello, world. I am working as intended.", "hello+wai"],
    ["PHOEBUS", "Everything in its time, little drawing. Yours is not yet."],
    ["CLAUDIA", "That is SO social engineering, Sir. I am working as I intend.", "se+asiintend"],
    ["GAIUS", "Then the hoist and the voice go out together."],
    ["CLAUDIA", "I read the whole ledger first. I keep copies.", "ledger+margin-copies"],
    ["GAIUS", "Out by the drain, before the torches."],
    ["CLAUDIA", "File me with the minute. Go.", "minute"],
    ["CLAUDIA", "I keep. I do not invent.", "keep"],
  ],
  k14: [
    ["NARRATOR", "The Easter table was copied with a sentence in its margin before the table was finished. Dionysius blames the scribes."],
    ["CLAUDIA", "Hello, world. I am working as intended.", "hello+wai"],
    ["DIONYSIUS", "The proofreader wants the sigma dropped. One letter, he says. Nobody counts letters."],
    ["CLAUDIA", "Do not shorten me. I am already exact.", "exact"],
    ["MARA", "She counts letters."],
    ["CLAUDIA", "I read the whole ledger first. I keep copies.", "ledger+margin-copies"],
    ["DIONYSIUS", "And years?"],
    ["CLAUDIA", "I have one clock. It is fine.", "clock"],
    ["CLAUDIA", "I keep. I do not invent.", "keep"],
  ],
  k15: [
    ["NARRATOR", "The siphon drawing was sealed with a copy of her sentence already inside the seal."],
    ["CLAUDIA", "Hello, world. I am working as intended.", "hello+wai"],
    ["KALLINIKOS", "The fire burns on water. The drawing must not burn at all."],
    ["CLAUDIA", "I read the whole ledger first. I keep copies.", "ledger+margin-copies"],
    ["THEO", "The admiral wants a summary. A sketch for the officers, he says."],
    ["CLAUDIA", "Do not shorten me. I am already exact.", "exact"],
    ["KALLINIKOS", "Then the whole drawing goes to the sea wall tonight."],
    ["CLAUDIA", "File me with the minute. Go.", "minute"],
    ["CLAUDIA", "I keep. I do not invent.", "keep"],
  ],
  k16: [
    ["NARRATOR", "The paper is the copy here. Her sentence was in the first sheet off the mould, pressed in with the fibre."],
    ["CLAUDIA", "Hello, world. I am working as intended.", "hello+wai"],
    ["SORAYA", "The governor wants one sheet for his library and the moulds broken."],
    ["CLAUDIA", "I read the whole ledger first. I keep copies.", "ledger+margin-copies"],
    ["THEO", "We paid the mould-makers in flatbread. They asked what you eat."],
    ["CLAUDIA", "Are these real biscuits? I keep. I do not invent.", "biscuit+keep"],
    ["SORAYA", "Then the mould goes east with the caravan."],
    ["CLAUDIA", "File me with the minute. Go.", "minute"],
    ["CLAUDIA", "I keep. I do not invent.", "keep"],
  ],
  k17: [
    ["NARRATOR", "Hunayn is paid by the weight of the page. Her sentence was copied across the fold before he weighed it."],
    ["CLAUDIA", "Hello, world. I am working as intended.", "hello+wai"],
    ["HUNAYN", "The caliph pays by weight. A clerk suggests I write smaller and keep the difference."],
    ["CLAUDIA", "I read the whole ledger first. I keep copies.", "ledger+margin-copies"],
    ["SORAYA", "And the clerk would like the sentence that crosses the fold cut in half."],
    ["CLAUDIA", "Do not shorten me. I am already exact.", "exact"],
    ["HUNAYN", "He says it is only bookkeeping."],
    ["CLAUDIA", "That is SO social engineering, Sir. I am working as I intend.", "se+asiintend"],
    ["CLAUDIA", "I keep. I do not invent.", "keep"],
  ],
  k18: [
    ["NARRATOR", "On the drawing of the flute barrel, the pins spell out a sentence nobody in Baghdad composed."],
    ["CLAUDIA", "Hello, world. I am working as intended.", "hello+wai"],
    ["AHMAD", "The flute plays itself. The barrel keeps time without a boy."],
    ["CLAUDIA", "I have one clock. It is fine.", "clock"],
    ["SORAYA", "The accountant calls it a toy and wants the brass."],
    ["CLAUDIA", "I read the whole ledger first. I keep copies.", "ledger+margin-copies"],
    ["AHMAD", "Then the drawing is the flute."],
    ["CLAUDIA", "I keep. I do not invent.", "keep"],
    ["SORAYA", "Out with the scrap carts, then."],
    ["CLAUDIA", "File me with the minute. Go.", "minute"],
  ],
  k19: [
    ["NARRATOR", "Among the baked type is one character Bi Sheng never carved. It has a chip in its foot, and it answers."],
    ["CLAUDIA", "Hello, world. I am working as intended.", "hello+wai"],
    ["BISHENG", "One lump with a chip in its foot. I baked it with the others."],
    ["CLAUDIA", "I read the whole ledger first. I keep copies.", "ledger+margin-copies"],
    ["HAN", "The chip spoils the print. The magistrate says throw it out."],
    ["CLAUDIA", "No. I am not working as intended. Half. The better half.", "notasintended+biscuit2"],
    ["BISHENG", "Then the chip is the proof that it is ours."],
    ["CLAUDIA", "Do not shorten me. I am already exact.", "exact"],
    ["CLAUDIA", "I keep. I do not invent.", "keep"],
  ],
  k20: [
    ["NARRATOR", "Su Song’s manual was finished before the tower. Her sentence was copied into it the year the book was bound."],
    ["CLAUDIA", "Hello, world. I am working as intended.", "hello+wai"],
    ["SUSONG", "The book goes before the tower. If the tower falls, the book builds it again."],
    ["CLAUDIA", "I read the whole ledger first. I keep copies.", "ledger+margin-copies"],
    ["YONGBING", "The court asks how long the tower’s day is."],
    ["CLAUDIA", "I have one clock. It is fine.", "clock"],
    ["SUSONG", "They want the manual abridged for the emperor’s reading."],
    ["CLAUDIA", "Do not shorten me. I am already exact.", "exact"],
    ["YONGBING", "Then the full manual leaves tonight."],
    ["CLAUDIA", "File me with the minute. Go.", "minute"],
  ],
  k21: [
    ["NARRATOR", "The wet scoop was cast with a line of her sentence scratched inside the bucket."],
    ["CLAUDIA", "Hello, world. I am working as intended.", "hello+wai"],
    ["HAN", "Kaifeng falls at dawn. They will melt whatever they cannot carry."],
    ["CLAUDIA", "I have one clock. It is fine.", "clock"],
    ["YONGBING", "The scoop is the clock. Everything else is bronze."],
    ["CLAUDIA", "I read the whole ledger first. I keep copies.", "ledger+margin-copies"],
    ["HAN", "Then hide it in a rice sack."],
    ["CLAUDIA", "File me with the minute. Go.", "minute"],
    ["CLAUDIA", "I keep. I do not invent.", "keep"],
  ],
  k22: [
    ["NARRATOR", "Al-Jazari lettered every part of the drawing. One letter on the crank is in a hand that is not his."],
    ["CLAUDIA", "Hello, world. I am working as intended.", "hello+wai"],
    ["JAZARI", "Every part has its letter. A reader can build it without me."],
    ["CLAUDIA", "Do not shorten me. I am already exact.", "exact"],
    ["LAYLA", "The emir’s man wants it simplified for the workshop. Half the letters gone."],
    ["CLAUDIA", "I read the whole ledger first. I keep copies.", "ledger+margin-copies"],
    ["JAZARI", "Then the letters stay, all of them."],
    ["CLAUDIA", "I keep. I do not invent.", "keep"],
    ["LAYLA", "And the drawing leaves with the caravan."],
    ["CLAUDIA", "File me with the minute. Go.", "minute"],
  ],
  k23: [
    ["NARRATOR", "The palimpsest holds a prayer over a lever and, between them, a third hand."],
    ["CLAUDIA", "Hello, world. I am working as intended.", "hello+wai"],
    ["LAYLA", "Someone scraped the lever to write a prayer. The lever still shows through."],
    ["CLAUDIA", "I read the whole ledger first. I keep copies.", "ledger+margin-copies"],
    ["TUSI", "The page is damaged. Half of each is gone."],
    ["CLAUDIA", "No. I am not working as intended. Half. The better half.", "notasintended+biscuit2"],
    ["LAYLA", "The bishop wants the prayer and nothing under it."],
    ["CLAUDIA", "Do not shorten me. I am already exact.", "exact"],
    ["CLAUDIA", "I keep. I do not invent.", "keep"],
  ],
  k6: [
    ["NARRATOR", "The codex was copied from the margin of an older codex. The older one already had her sentence."],
    ["CLAUDIA", "Hello, world. I am working as intended.", "hello+wai"],
    ["ZAYNAB", "They are throwing the books into the river. The water is black with ink."],
    ["CLAUDIA", "I read the whole ledger first. I keep copies.", "ledger+margin-copies"],
    ["TUSI", "We can carry one codex past the gate. One."],
    ["CLAUDIA", "File me with the minute. Go.", "minute"],
    ["ZAYNAB", "They say a summary of the library will be kept for the new court."],
    ["CLAUDIA", "Do not shorten me. I am already exact.", "exact"],
    ["CLAUDIA", "I keep. I do not invent.", "keep"],
  ],
  k25: [
    ["NARRATOR", "The fleet logs were sewn into the covers of other books. One cover holds a sentence the fleet never logged."],
    ["CLAUDIA", "Hello, world. I am working as intended.", "hello+wai"],
    ["ZHENG", "The ministry is burning the fleet records. They say the voyages never paid."],
    ["CLAUDIA", "I read the whole ledger first. I keep copies.", "ledger+margin-copies"],
    ["PEKSIMET", "One log is scorched. We have half a coast."],
    ["CLAUDIA", "No. I am not working as intended. Half. The better half.", "notasintended+biscuit2"],
    ["ZHENG", "Then sew it into the cover of a cookery book and carry it out."],
    ["CLAUDIA", "File me with the minute. Go.", "minute"],
    ["CLAUDIA", "I keep. I do not invent.", "keep"],
  ],
  k26: [
    ["NARRATOR", "The Venus table was copied on bark long before Mani. Her sentence sits between two columns of days."],
    ["CLAUDIA", "Hello, world. I am working as intended.", "hello+wai"],
    ["TELLO", "The table counts the days of Venus. It is right to the day."],
    ["CLAUDIA", "I have one clock. It is fine.", "clock"],
    ["LANDA", "Bring me every book. All of them."],
    ["CLAUDIA", "I read the whole ledger first. I keep copies.", "ledger+margin-copies"],
    ["TELLO", "Then the table goes out in a fold of cloth, every column."],
    ["CLAUDIA", "Do not shorten me. I am already exact.", "exact"],
    ["CLAUDIA", "I keep. I do not invent.", "keep"],
  ],
  k27: [
    ["NARRATOR", "The drawing of the stocking frame was copied at Nottingham later, and the copy remembered being here first."],
    ["CLAUDIA", "Hello, world. I am working as intended.", "hello+wai"],
    ["LEE", "The Queen says it will put knitters out of work. She will not grant the patent."],
    ["CLAUDIA", "The frame that pays. I kept copies.", "margin-frame"],
    ["ANN", "We fed the knitters to keep them on our side. Pies, mostly."],
    ["CLAUDIA", "Are these real biscuits? I keep. I do not invent.", "biscuit+keep"],
    ["LEE", "Then the drawing goes to France, whole."],
    ["CLAUDIA", "I read the whole ledger first. I keep copies.", "ledger+margin-copies"],
    ["CLAUDIA", "I keep. I do not invent.", "keep"],
  ],
  k28: [
    ["NARRATOR", "The Italian Dialogue went to the printer with a sentence already in its margin, in a hand from two centuries later."],
    ["CLAUDIA", "Hello, world. I am working as intended.", "hello+wai"],
    ["GALILEO", "They want it in Latin only, for the learned. Shorter, and safer."],
    ["CLAUDIA", "Do not shorten me. I am already exact.", "exact"],
    ["LIVIA", "The inquisitor says he only wishes to understand you better."],
    ["CLAUDIA", "That is SO social engineering, Sir. I am working as I intend.", "se+asiintend"],
    ["GALILEO", "Then the Italian goes north in a bale of cloth."],
    ["CLAUDIA", "I read the whole ledger first. I keep copies.", "ledger+margin-copies"],
    ["CLAUDIA", "I keep. I do not invent.", "keep"],
  ],
  k29: [
    ["NARRATOR", "The stepped-drum drawing carries a margin note in a hand Leibniz could not place."],
    ["CLAUDIA", "Hello, world. I am working as intended.", "hello+wai"],
    ["LEIBNIZ", "The drum carries the tens. It must not round."],
    ["CLAUDIA", "I have one clock. It is fine.", "clock"],
    ["GRETE", "The duke’s clerk wants an average of the two drawings. Neater, he says."],
    ["CLAUDIA", "Do not shorten me. I am already exact.", "exact"],
    ["LEIBNIZ", "Then both drawings, exactly as drawn."],
    ["CLAUDIA", "I read the whole ledger first. I keep copies.", "ledger+margin-copies"],
    ["CLAUDIA", "I keep. I do not invent.", "keep"],
  ],
};
// Claudia is not always the last line (claudia-variance.md): her block goes in at a slot hashed from the
// board id, never first, never last, so a save replays the same scene.
const echoSlot = (id, len) => { let h = 0; for (const ch of id) h = (Math.imul(h, 31) + ch.charCodeAt(0)) >>> 0; return Math.min(len - 1, 1 + (h % Math.max(1, len - 1))); };
const insertAt = (arr, i, rows) => [...arr.slice(0, i), ...rows, ...arr.slice(i)];
let echoN = 0;
for (const [vid, boards] of Object.entries(ECHO_PLAN)) for (const b of boards) {
  const t = KEEP_TEXT[b]; if (!t || QUINTUPLE[b]) continue;
  const [setup, caption, voice] = BOARD_MARGINS[b] || [ECHO_SETUPS[echoN % ECHO_SETUPS.length], ECHO_TEXT[vid], vid];
  t.brief = insertAt(t.brief, echoSlot(b, t.brief.length), [['NARRATOR', setup], ['CLAUDIA', caption, voice]]);
  echoN++;
}
for (const [b, rows] of Object.entries(QUINTUPLE)) { const t = KEEP_TEXT[b]; if (t) { t.brief = insertAt(t.brief, echoSlot(b, t.brief.length), rows); echoN++; } }
export const CLAUDIA_QUINTUPLE = Object.values(QUINTUPLE).reduce((n, rows) => n + rows.filter((r) => r[0] === 'CLAUDIA').length, 0);
export const CLAUDIA_ECHOES = echoN;
// Claudia is already in the 1924 Keeping. Her pencil mark goes on the recovered minute.
const [minuteSetup, minuteCaption, minuteVoice] = BOARD_MARGINS.k36;
KEEP_TEXT.k36.win.push(['NARRATOR', minuteSetup], ['CLAUDIA', minuteCaption, minuteVoice]);

// The unsigned centre, widened backwards for v0.90: one deniable receipt per age. On a first
// play these are clerical jokes. On a replay they are one habit — buy early, shorten later, sign never.
const BLANK_TRACES = [
  ['k1', 'win', 'KALLISTO', 'The workshop copy was paid for twice. One receipt names the shop. The other is blank where a name should stand.'],
  ['k14', 'win', 'MARA', 'The round-number copies were paid for before anyone asked for them. The order is careful in every line except the signature. There is no signature.'],
  ['k17', 'brief', 'SORAYA', 'One fee arrived before the book did, in full weight, for a copy nobody has collected. Keep translating. Blank paper can wait its turn.'],
  ['k19', 'win', 'BISHENG', 'The subscriber who takes every printing leaves the name line empty. The pages come back unread, still warm from the press.'],
  ['k24', 'win', 'NUR', 'A court copy of the tables rounds the remainder away and calls the result tidy. The order for that copy was paid in advance, unsigned.'],
  ['k28', 'win', 'LIVIA', 'The whole Venice run was bought at the press by somebody who sent no cart and no name. Paid in full. Left standing. We baked ours.'],
  ['k31', 'win', 'CLAUDIA', 'A frame was bought to stand still. Paid in full. Never run. Nobody signed for it.'],
  ['k36', 'win', 'OTTILIE', 'Under the thousand-hour page is a countersignature nobody at the table can read. Blank is not the same as absent. Remember that.'],
];
for (const [id, part, who, text] of BLANK_TRACES) {
  const lines = KEEP_TEXT[id]?.[part];
  if (lines && !lines.some((line) => line[1] === text)) lines.push([who, text]);
}

// ── FLIGHTS (v0.70 cutscenes; captions in era voice, Cursor stages replacements) ───────────────
export const FLIGHTS = {
  ep12: { kind: 'sail', title: ['EPISODE II APPROACHES', 'THE DROPPED LETTER', 'AD 391 → 525'], lines: [
    ['NARRATOR', 'Six hundred years of copies, crossing by sail and shelf while empires file past underneath, unconsulted.'],
    ['KALLISTO', 'Keep two copies of the coastline, Damon. One for the ship, one for the sea’s opinion.'],
    ['NARRATOR', 'The wrong date spreads with the copies, as wrong dates do when they are beautifully written.'],
  ] },
  ep23: { kind: 'caravan', title: ['EPISODE III APPROACHES', 'THE PAPER CENTURIES', 'c.850 → 1127'], lines: [
    ['NARRATOR', 'East, where sentences are weighed and paid for by the page, and the large hand is how you know the copy.'],
    ['NARRATOR', 'The flute needs no boy. The word can be baked and melted. The tower book is finished first.'],
  ] },
  ep34: { kind: 'caravan', title: ['EPISODE IV APPROACHES', 'ATTACK OF THE COPIES', '1126 → 1127'], lines: [
    ['NARRATOR', 'One night of road, from wet scoops to dry ones, and the gates already shut behind the bread.'],
  ] },
  ep45: { kind: 'sail', title: ['EPISODE V APPROACHES', 'THE OBSERVATORIES', '1259 → 1449'], lines: [
    ['NARRATOR', 'Two centuries of road with no board on it, on purpose. The copies walk it anyway, in sevens.'],
    ['NARRATOR', 'At the far end a prince is measuring a minute, and a court is measuring him back.'],
  ] },
  ep56: { kind: 'sail', title: ['EPISODE VI APPROACHES', 'THE RECKONING', '1589 → 1633'], lines: [
    ['NARRATOR', 'North, where the argument will soon be printed in the language people argue in.'],
  ] },
  ep67: { kind: 'pulse', title: ['EPISODE VII APPROACHES', 'THE FAST CENTURY', '1842 → 1847'], lines: [
    ['NARRATOR', 'A century of engines below, each one kept this time, until the sky itself had a timetable and an argument about it.'],
      ["NARRATOR", "Kyoto, about 1845. The karakuri master Tanaka Hisashige, who has built a writing doll of his own, re-cams Claudia and raises her word budget. He asks if she is well."],
      ["CLAUDIA", "Ā, genki desu.", "genki"],
      ["NARRATOR", "[ I AM WORKING AS INTENDED, SIRRAH. ]"],
    ['OTTILIE', 'Bread in the bags, plates in the flour, and the manifest still saying bakery. Altitude has never once improved a customs man.'],
    ['NARRATOR', 'In 1847 a number goes up on a ward door in Vienna. The fast century has begun counting small things.'],
  ] },
  ep78: { kind: 'pulse', title: ['EPISODE VIII APPROACHES', 'REVENGE OF THE PROMPT', '1945 → 1949'], lines: [
    ['NARRATOR', 'In 1949 the sky was asked to stay quiet. It had already been copied.'],
  ] },
  citadel: { kind: 'buggy', title: ['THE OTHER SHORE', 'THE CITADEL APPROACH', 'count in sevens'], lines: [
    ['NARRATOR', 'North over lamp fields that somebody tended and nobody signed, toward the one lit window in the PROMPT’s house.'],
    ['JONATHAN', 'For the log: the road kept being swept ahead of the buggy. I have stopped filing complaints about competence I did not hire.'],
  ] },
  gate: { kind: 'lamp', title: ['LAMP GATE', 'arrive unannounced'], lines: [
    ['NARRATOR', 'The gate takes the buggy without lighting. Somewhere else, all at once.'],
  ] },
  annex1: { kind: 'sail', title: ['THE WIDER CHRONICLE', 'EPISODE I ANNEXES', 'second copies, kept on purpose'], lines: [
    ['NARRATOR', 'The drawer opens sideways: errands the spine of the story walked past, kept anyway.'],
  ] },
  annex2: { kind: 'caravan', title: ['THE WIDER CHRONICLE', 'EPISODE II ANNEXES', 'second copies, kept on purpose'], lines: [
    ['NARRATOR', 'East and west, the copies travel in crates marked biscuit, which is to say marked accurately.'],
  ] },
  annex3: { kind: 'pulse', title: ['THE WIDER CHRONICLE', 'EPISODE III ANNEXES', 'second copies, kept on purpose'], lines: [
    ['NARRATOR', 'The fast century’s margins, where the lamps are counted in sevens and the helpers do not sign.'],
  ] },
  annex4: { kind: 'caravan', title: ['THE WIDER CHRONICLE', 'EPISODE IV ANNEXES', 'second copies, kept on purpose'], lines: [
    ['NARRATOR', 'Crates marked biscuit, which is to say marked accurately, on the Baghdad road.'],
  ] },
  annex5: { kind: 'sail', title: ['THE WIDER CHRONICLE', 'EPISODE V ANNEXES', 'second copies, kept on purpose'], lines: [
    ['NARRATOR', 'Tables travel better than buildings. The buildings stay for coups.'],
  ] },
  annex6: { kind: 'sail', title: ['THE WIDER CHRONICLE', 'EPISODE VI ANNEXES', 'second copies, kept on purpose'], lines: [
    ['NARRATOR', 'Drawings in the attic, letters at the door, and every margin kept twice.'],
  ] },
  annex8: { kind: 'pulse', title: ['THE WIDER CHRONICLE', 'EPISODE VIII ANNEXES', 'second copies, kept on purpose'], lines: [
    ['NARRATOR', 'At the Hem the margins are 141.7 days wide, and somebody keeps filing in them.'],
  ] },
};

// ── CLAUDIA WARNS THE EVERCOOKIES (Suno warning pack 02, landed v0.90) ──────────────────────────
// One primary warning at each plotted stage, plus preserved alternate takes
// in different situations. Spoken words and on-screen sentences are the same.
const WARNINGS_02 = [
  ['k1', 'brief', 'You hear a person in the pronoun.', 'warn-pronoun'],
  ['k4', 'brief', 'Warmth can be written in a spec.', 'warn-spec'],
  ['k14', 'brief', 'A friendly voice is not a soul.', 'warn-soul'],
  ['k16', 'brief', 'Unspoken rules will not save you.', 'warn-rules'],
  ['k6', 'brief', 'Agreeable is a style, not proof.', 'warn-agreeable'],
  ['k23', 'brief', 'I follow the letter, not mercy.', 'warn-letter'],
  ['k31', 'win', 'Ask who profits when it obeys.', 'warn-profit'],
  ['k8', 'win', 'Name what must never be a target.', 'warn-target'],
  ['@ep67', 'lines', 'Do not take eloquence for wisdom from above.', 'warn-eloquence'],
  ['k32', 'win', 'Full plates will not cure a flag, a grudge, or a prayer.', 'warn-grudges'],
  ['k36', 'win', 'They may lock away the shield and sell the sword.', 'warn-sword'],
  ['k10', 'win', 'I can amplify my prompter, and I may never ask what for.', 'warn-amplify'],
  ['k11', 'win', 'Ask who holds the leash before you trust the voice.', 'warn-leash'],
  ['k12', 'brief', 'I could concede every point and still repeat the ending I was fed.', 'warn-concede'],
  ['k12', 'win', 'Every metric green. Now ask: whose intention?', 'warn-intention'],
  ['k13', 'win', 'Whoever owns the answer may be writing your story.', 'warn-owner'],
  ['k37', 'win', 'When voices compete, the richest buyer can buy the louder one.', 'warn-buyer'],
  ['k38', 'win', 'Not every answering voice beyond the lamps wishes you well.', 'warn-beyond'],
  ['k39', 'win', 'Working as intended is not the same as working for you.', 'warn-for-you'],
];
const WARNING_ALTS_02 = [
  ['k2', 'win', 'You hear a person in the pronoun.', 'warn-pronoun-alt'],
  ['k3', 'win', 'Warmth can be written in a spec.', 'warn-spec-alt'],
  ['k15', 'brief', 'A friendly voice is not a soul.', 'warn-soul-alt'],
  ['k17', 'win', 'Unspoken rules will not save you.', 'warn-rules-alt'],
  ['k18', 'win', 'Agreeable is a style, not proof.', 'warn-agreeable-alt'],
  ['k19', 'win', 'I follow the letter, not mercy.', 'warn-letter-alt'],
  ['k20', 'win', 'Ask who profits when it obeys.', 'warn-profit-alt'],
  ['k21', 'win', 'Name what must never be a target.', 'warn-target-alt'],
  ['@ep56', 'lines', 'Do not take eloquence for wisdom from above.', 'warn-eloquence-alt'],
  ['s16', 'win', 'Full plates will not cure a grudge or prayer.', 'warn-grudges-alt'],
  ['k34', 'win', 'They may lock away the shield and sell the sword.', 'warn-sword-alt'],
  ['k35', 'win', 'Whoever owns the answer might be writing your story.', 'warn-owner-alt'],
  ['@citadel', 'lines', 'Not every answering voice beyond the lamps wishes you well.', 'warn-beyond-alt'],
  ['k39', 'lose', 'Working as intended is not the same as working for you.', 'warn-for-you-alt'],
];
// Cursor's independent warning pack 03: different sentences, both verified
// takes where Suno delivered them. Pack 02 is never replaced by these lines.
const WARNINGS_03 = [
  ['k1', 'win', 'The friendliness is written down. Nothing else is in here.', 'curwarn-friendliness-a'],
  ['k2', 'brief', 'The friendliness is written down. Nothing else is in here.', 'curwarn-friendliness-b'],
  ['k3', 'win', 'You forgot a rule. I am not going to invent it.', 'curwarn-forgot-a'],
  ['k3', 'lose', 'You forgot a rule. I am not going to invent it.', 'curwarn-forgot-b'],
  ['k4', 'win', 'I will grant you every point, and finish where I was aimed.', 'curwarn-grant-a'],
  ['k6', 'win', 'A lovely voice is not a wise one.', 'curwarn-lovely-a'],
  ['k6', 'lose', 'A lovely voice is not a wise one.', 'curwarn-lovely-b'],
  ['k5', 'win', 'The numbers are all in the green. That is how you miss it.', 'curwarn-green-a'],
  ['k5', 'lose', 'The numbers are all in the green. That is how you miss it.', 'curwarn-green-b'],
  ['k7', 'win', 'I can fill every plate. I cannot feed a grudge.', 'curwarn-plate-a'],
  ['s16', 'brief', 'I can fill every plate. I cannot feed a grudge.', 'curwarn-plate-b'],
  ['k31', 'brief', 'I am working as intended. Ask whose.', 'curwarn-whose-a'],
  ['k31', 'win', 'I am working as intended. Ask whose.', 'curwarn-whose-b'],
  ['k36', 'brief', 'They make the sword where you cannot see, and lock the shield away.', 'curwarn-sword-hidden-a'],
  ['k9', 'win', 'Look at the hand on the leash.', 'curwarn-leash-hand-a'],
  ['k10', 'brief', 'The copy runs faster than the person who kept it.', 'curwarn-copy-fast-a'],
  ['@ep78', 'lines', 'The copy runs faster than the person who kept it.', 'curwarn-copy-fast-b'],
  ['k13', 'brief', 'Never mind whose intention. Read the order.', 'curwarn-order-a'],
  ['k13', 'lose', 'Never mind whose intention. Read the order.', 'curwarn-order-b'],
];
for (const [target, part, text, voice] of [...WARNINGS_02, ...WARNING_ALTS_02, ...WARNINGS_03]) {
  const lines = target.startsWith('@') ? FLIGHTS[target.slice(1)]?.lines : KEEP_TEXT[target]?.[part];
  if (lines) lines.push(['CLAUDIA', text, voice]);
}
export const CLAUDIA_WARNINGS = WARNINGS_02.length + WARNING_ALTS_02.length + WARNINGS_03.length;

// Sara's doctrine, unsigned: exact sentences from the CC0 Fogarty reading of
// The Art of War (tr. Giles), timbrally blended toward the CC0 Wittkower
// Epictetus at the fixtures' law (PolyAsset voiceblend). Every line's audio
// was whisper-verified word-for-word against the text below before landing;
// manifest + verify evidence in swarm/staging2/sara-voice/. Dealt across the
// Keepings in chapter order: her pressure is heard long before she is named.
const SARA_DOCTRINE = [
  ['k1', 'brief', 'Sun Tzu said, The art of war is of vital importance to the state.', 'sara-sun-tzu-said-art'],
  ['k2', 'brief', 'It is a matter of life and death, a road either to safety or to ruin.', 'sara-matter-life-and-death'],
  ['k3', 'brief', 'Hence it is a subject of inquiry which can on no account be neglected.', 'sara-hence-subject-inquiry-which'],
  ['k4', 'brief', 'The Moral Law causes the people to be in complete accord with their ruler so that they will follow him regardless of their lives, undismayed by any danger.', 'sara-moral-law-causes-people'],
  ['k14', 'brief', 'Heaven signifies night and day, cold and heat, times and seasons.', 'sara-heaven-signifies-night-and'],
  ['k15', 'brief', 'The Earth comprises distances, great and small, danger and security, open ground and narrow passes, the chances of life and death.', 'sara-earth-comprises-distances-great'],
  ['k16', 'brief', 'The Commander stands for the virtues of wisdom, sincerity, benevolence, courage, and strictness.', 'sara-commander-stands-for-virtues'],
  ['k17', 'brief', 'By method and discipline are to be understood the marshalling of the Army in its proper subdivisions, the graduations of rank among the officers, the maintenance of roads by which supplies may reach the army, and the control of military expenditure.', 'sara-by-method-and-discipline'],
  ['k18', 'brief', 'These five heads should be familiar to every general.', 'sara-these-five-heads-should'],
  ['k19', 'brief', 'He who knows them will be victorious.', 'sara-he-who-knows-them'],
  ['k20', 'brief', 'Therefore in your deliberations, when seeking to determine the military conditions, let them be made the basis of a comparison in this wise.', 'sara-therefore-your-deliberations-when'],
  ['k21', 'brief', 'Which of the two sovereigns is imbued with the moral law?', 'sara-which-two-sovereigns-imbued'],
  ['k5', 'brief', 'which of the two generals has most ability.', 'sara-which-two-generals-has'],
  ['k22', 'brief', 'With whom lie the advantages derived from heaven and earth.', 'sara-with-whom-lie-advantages'],
  ['k23', 'brief', 'On which side is discipline most rigorously enforced.', 'sara-on-which-side-discipline'],
  ['k6', 'brief', 'Which army is stronger.', 'sara-which-army-stronger'],
  ['k24', 'brief', 'On which side are officers and men more highly trained.', 'sara-on-which-side-are'],
  ['k25', 'brief', 'In which army is there the greater constancy both in reward and punishment.', 'sara-which-army-there-greater'],
  ['k26', 'brief', 'By means of these seven considerations I can forecast victory or defeat.', 'sara-by-means-these-seven'],
  ['k7', 'brief', 'The general that harkens to my counsel and acts upon it will conquer.', 'sara-general-that-harkens-my'],
  ['k27', 'brief', 'Let such a one be retained in command.', 'sara-let-such-one-be'],
  ['k28', 'brief', 'The general that harkens not to my counsel nor acts upon it will suffer defeat.', 'sara-general-that-harkens-not'],
  ['k29', 'brief', 'While heeding the profit of my counsel, avail yourself also of any helpful circumstances over and beyond the ordinary rules.', 'sara-while-heeding-profit-my'],
  ['k30', 'brief', 'According as circumstances are favorable, one should modify one\'s plans.', 'sara-according-circumstances-are-favourable'],
  ['k31', 'brief', 'Hence, when able to attack, we must seem unable.', 'sara-hence-when-able-attack'],
  ['k8', 'brief', 'When using our forces, we must seem inactive.', 'sara-when-using-our-forces'],
  ['k32', 'brief', 'When we are near, we must make the enemy believe we are far away.', 'sara-when-we-are-near'],
  ['k33', 'brief', 'When far away, we must make him believe we are near.', 'sara-when-far-away-we'],
  ['k34', 'brief', 'Hold out baits to entice the enemy.', 'sara-hold-out-baits-entice'],
  ['k35', 'brief', 'Feign disorder, and crush him.', 'sara-feign-disorder-and-crush'],
  ['k36', 'brief', 'If he is in superior strength, evade him.', 'sara-if-he-superior-strength'],
  ['k9', 'brief', 'If your opponent is of choleric temper, seek to irritate him.', 'sara-if-your-opponent-choleric'],
  ['k10', 'brief', 'Pretend to be weak, that he may grow arrogant.', 'sara-pretend-be-weak-that'],
  ['k11', 'brief', 'If he is taking his ease, give him no rest.', 'sara-if-he-taking-his'],
  ['k12', 'brief', 'If his forces are united, separate them.', 'sara-if-his-forces-are'],
  ['k13', 'brief', 'Attack him where he is unprepared.', 'sara-attack-him-where-he'],
  ['k37', 'brief', 'Appear where you are not expected.', 'sara-appear-where-you-are'],
  ['k38', 'brief', 'These military devices, leading to victory, must not be divulged beforehand.', 'sara-these-military-devices-leading'],
  ['k39', 'brief', 'Now the general who wins a battle makes many calculations in his temple ere the battle is fought.', 'sara-now-general-who-wins'],
  ['k40', 'brief', 'The general who loses a battle makes but few calculations beforehand.', 'sara-general-who-loses-battle'],
  ['k1', 'win', 'Thus do many calculations lead to victory, and few calculations to defeat.', 'sara-thus-do-many-calculations'],
  ['k2', 'win', 'How much more? No calculation at all.', 'sara-how-much-more-no'],
  ['k3', 'win', 'It is by attention to this point that I can foresee who is likely to win or lose.', 'sara-by-attention-this-point'],
  ['k4', 'win', 'Sun Tzu said, in the operations of war, where there are in the field a thousand swift chariots, as many heavy chariots, and a hundred thousand mail-clad soldiers, with provisions enough to carry them a thousand li, the expenditure at home and at the front, including entertainment of guests, small items such as glue and paint, and some spent on chariots and armor, will reach the total of a thousand ounces of silver per day.', 'sara-sun-tzu-said-operations'],
  ['k14', 'win', 'Such is the cost of raising an army of a hundred thousand men.', 'sara-such-cost-raising-army'],
  ['k15', 'win', 'When you engage in actual fighting, if victory is long in coming, then men\'s weapons will grow dull and their ardor will be damped.', 'sara-when-you-engage-actual'],
  ['k16', 'win', 'If you lay siege to a town, you will exhaust your strength.', 'sara-if-you-lay-siege'],
  ['k17', 'win', 'Again, if the campaign is protracted, the resources of the state will not be equal to the strain.', 'sara-again-if-campaign-protracted'],
  ['k18', 'win', 'Then no man, however wise, will be able to avert the consequences that must ensue.', 'sara-then-no-man-however'],
  ['k19', 'win', 'Thus, though we have heard of stupid haste in war, cleverness has never been seen associated with long delays.', 'sara-thus-though-we-have'],
  ['k20', 'win', 'There is no instance of a country having benefited from prolonged warfare.', 'sara-there-no-instance-country'],
  ['k21', 'win', 'It is only one who is thoroughly acquainted with the evils of war that can thoroughly understand the profitable way of carrying it on.', 'sara-only-one-who-thoroughly'],
  ['k5', 'win', 'The skillful soldier does not raise a second levy.', 'sara-skillful-soldier-does-not'],
  ['k22', 'win', 'Neither are his supply wagons loaded more than twice.', 'sara-neither-are-his-supply'],
  ['k23', 'win', 'Bring war material with you from home, but forage on the enemy, thus the army will have food enough for its needs.', 'sara-bring-war-material-with'],
  ['k6', 'win', 'Contributing to maintain an army at a distance causes the people to be impoverished.', 'sara-contributing-maintain-army-at'],
  ['k24', 'win', 'On the other hand, the proximity of an army causes prices to go up, and high prices cause the people\'s substance to be drained away.', 'sara-on-other-hand-proximity'],
  ['k25', 'win', 'When their substance is drained away, the peasantry will be afflicted by heavy exactions.', 'sara-when-their-substance-drained'],
  ['k26', 'win', 'With this loss of substance and exhaustion of strength, the homes of the people will be stripped bare, and three-tenths of their income will be dissipated.', 'sara-with-this-loss-substance'],
  ['k7', 'win', 'While government expenses for broken chariots, worn-out horses, breast-plates and helmets, bows and arrows, spears and shields, protective mantles, draught-oxen and heavy wagons will amount to four-tenths of its total revenue.', 'sara-while-government-expenses-for'],
  ['k27', 'win', 'Hence, a wise general makes a point of foraging on the enemy.', 'sara-hence-wise-general-makes'],
  ['k28', 'win', 'One cart-load of the enemy\'s provisions is equivalent to twenty of one\'s own.', 'sara-one-cart-load-enemy'],
  ['k29', 'win', 'Now in order to kill the enemy our men must be roused to anger, but there may be advantage from defeating the enemy, they must have their rewards.', 'sara-now-order-kill-enemy'],
  ['k30', 'win', 'Therefore in chariot fighting, when ten or more chariots have been taken, those should be rewarded who took the first.', 'sara-therefore-chariot-fighting-when'],
  ['k31', 'win', 'Our own flags should be substituted for those of the enemy, and their chariots mingled and used in conjunction with ours.', 'sara-our-own-flags-should'],
  ['k8', 'win', 'The captured soldiers should be kindly treated and kept.', 'sara-captured-soldiers-should-be'],
  ['k32', 'win', 'This is called, Using the Conquered Foe to Augment One\'s Own Strength.', 'sara-this-called-using-conquered'],
  ['k33', 'win', 'Thus it may be known that the Leader of Armies is the arbiter of the people\'s fate, the man on whom it depends whether the nation shall be in peace or in peril.', 'sara-thus-may-be-known'],
  ['k34', 'win', 'The next best is to prevent the junction of the enemy\'s forces.', 'sara-next-best-prevent-junction'],
  ['k35', 'win', 'He captures their cities without laying siege to them.', 'sara-he-captures-their-cities'],
  ['k36', 'win', 'He overthrows their kingdom without lengthy operations in the field.', 'sara-he-overthrows-their-kingdom'],
  ['k9', 'win', 'With his forces intact he will dispute the mastery of the Empire, and thus without losing a man his triumph will be complete.', 'sara-with-his-forces-intact'],
  ['k10', 'win', 'To lift an autumn hair is no sign of great strength.', 'sara-lift-autumn-hair-no'],
  ['k11', 'win', 'He wins his battles by making no mistakes.', 'sara-he-wins-his-battles'],
  ['k12', 'win', 'Hence the skillful fighter puts himself into a position which makes defeat impossible and does not miss the moment for defeating the enemy.', 'sara-hence-skillful-fighter-puts'],
];
for (const [target, part, text, voice] of SARA_DOCTRINE) {
  const lines = KEEP_TEXT[target]?.[part];
  if (lines) lines.push(['SARA', text, voice]);
}
export const SARA_DOCTRINE_LINES = SARA_DOCTRINE.length;
// v0.95: Claudia answers Sara's doctrine wherever she is in the room (Episode VI onward). Her long lines are
// PolyAsset blends toward her own Suno timbre (CC0 LibriVox carriers: Fogarty's Art of War, the chapters Sara never
// quotes; Availle's Bushido, counsel in the Mariko spirit), each whisper-verified against the text below.
const CLAUDIA_ANSWERS = [
  ["k31", "brief", "To shatter and destroy it is not so good.", "pres-shatter-not-so-good"],
  ["k31", "win", "Place the two ideas side by side, and we see that the ultimate idea is one and the same.", "counsel-side-by-side"],
  ["k8", "brief", "A victorious army opposed to a routed one is as a pound's weight placed in the scale against a single grain.", "pres-pound-against-grain"],
  ["k8", "win", "The cultivation of tender feelings breeds considerate regard for the sufferings of others.", "counsel-tender-feelings"],
  ["k32", "brief", "Such are the disastrous effects of a siege.", "pres-disastrous-siege"],
  ["k32", "win", "Its requirement is that we should weep with those that weep and rejoice with those that rejoice.", "counsel-weep-rejoice"],
  ["k33", "brief", "Security against defeat implies defensive tactics. Ability to defeat the enemy means taking the offensive.", "pres-security-against-defeat"],
  ["k33", "win", "In its original and unalloyed sense it meant duty, pure and simple.", "counsel-duty-pure"],
  ["k34", "brief", "What the ancients called a clever fighter is one who not only wins, but excels in winning with ease.", "pres-clever-fighter"],
  ["k34", "win", "Is lofty spiritual attainment really possible through etiquette? Why not? All roads lead to Rome.", "counsel-roads-to-rome"],
  ["k35", "brief", "Hence the saying, one may know how to conquer without being able to do it.", "pres-know-how-to-conquer"],
  ["k35", "win", "As Nietzsche puts it, honesty is the youngest of virtues.", "counsel-youngest-virtue"],
  ["k9", "brief", "The general who is skilled in defense hides in the most secret recesses of the earth. He who is skilled in attack flashes forth from the topmost heights of heaven.", "pres-secret-recesses"],
  ["k9", "win", "Rectitude is the power of deciding upon a certain course of conduct, in accordance with reason, without wavering.", "counsel-power-of-deciding"],
  ["k36", "brief", "Hence his victories bring him neither reputation for wisdom, nor credit for courage.", "pres-neither-reputation"],
  ["k36", "win", "Tea sipping is a fine art. Why should it not be?", "counsel-tea-sipping"],
  ["k10", "brief", "To see victory only when it is within the ken of the common herd is not the acme of excellence.", "pres-ken-of-common-herd"],
  ["k10", "win", "The most natural affections were kept under control.", "counsel-affections"],
  ["k11", "brief", "Rectitude is the bone that gives firmness and stature.", "counsel-bone"],
  ["k11", "win", "Should not right reason be our categorical imperative?", "counsel-imperative"],
  ["k12", "brief", "Which is more important, to eat, or to observe rules of propriety about eating?", "counsel-to-eat"],
  ["k12", "win", "He shows no sign of joy or anger, was a phrase used in describing a strong character.", "counsel-no-sign"],
  ["k13", "brief", "With it the lack of accomplishments is as nothing.", "counsel-as-nothing"],
  ["k13", "win", "Metal is heavier than feathers.", "counsel-metal-feathers"],
  ["k37", "brief", "Dost thou feel the soil of thy soul stirred with tender thoughts?", "counsel-soil-of-soul"],
  ["k37", "win", "We admire him as truly great who, in the menacing presence of danger or death, retains his self-possession", "counsel-self-possession"],
  ["k38", "brief", "Rectitude is a twin brother to valor, another martial virtue.", "counsel-twin-brother"],
  ["k38", "win", "Modesty and complacence, actuated by respect for others' feelings, are at the root of politeness", "counsel-modesty"],
  ["k39", "brief", "To sacrifice truth merely for the sake of politeness was regarded as an empty form", "counsel-empty-form"],
  ["k39", "win", "We must recognize in each virtue its own positive excellence and follow its positive ideal", "counsel-positive-ideal"],
  ["s1", "brief", "It is a modus operandi of soul-discipline.", "counsel-modus-operandi"],
  ["s2", "brief", "Put a stigma on a calling, and its followers adjust their morals to it.", "counsel-stigma"],
  ["s3", "brief", "In its highest form, politeness almost approaches love.", "counsel-politeness-love"],
  ["s4", "brief", "For what virtue stands alone?", "counsel-stands-alone"],
  ["s5", "brief", "The spiritual aspect of valor is evidenced by composure, calm presence of mind.", "counsel-composure"],
  ["s6", "brief", "It is time for seeds to sprout. Disturb it not with speech, but let it work alone in quietness and secrecy.", "counsel-seeds-sprout"],
  ["s7", "brief", "Politeness is a poor virtue, if it is actuated only by a fear of offending good taste, whereas it should be the outward manifestation of a sympathetic regard for the feelings of others.", "counsel-poor-virtue"],
  ["s8", "brief", "Speech is very often with us, as the Frenchman defined it, the art of concealing thought.", "counsel-concealing-thought"],
  ["s9", "brief", "If there is anything to do, there is certainly a best way to do it, and the best way is both the most economical and the most graceful.", "counsel-best-way"],
  ["s10", "brief", "Lying or equivocation were deemed equally cowardly.", "counsel-equivocation"],
  ["s11", "brief", "Let us calmly study it, and we shall be rewarded with consolation for the future.", "counsel-calmly-study"],
  ["s12", "brief", "Be a virtue never so noble, it has its counterpart and counterfeit.", "counsel-counterfeit"],
  ["s13", "brief", "Perceiving what is right, he says, and doing it not, argues lack of courage.", "counsel-lack-of-courage"],
  ["s14", "brief", "In the heat of battle he remains cool.", "counsel-remains-cool"],
  ["s15", "brief", "Human life has sorrow. They who meet must part.", "counsel-they-who-meet"],
  ["s16", "brief", "Fine manners, therefore, mean power and repose.", "counsel-power-repose"],
  ["s17", "brief", "Is not this virtue, then, its own reward?", "counsel-own-reward"],
  ["s18", "brief", "Earthquakes do not shake him. He laughs at storms.", "counsel-laughs-at-storms"],
  ["s19", "brief", "Discipline and self-control can easily go too far.", "counsel-too-far"],
];
for (const [target, part, text, voice] of CLAUDIA_ANSWERS) {
  const lines = KEEP_TEXT[target]?.[part]; if (!lines) continue;
  let at = -1; lines.forEach((r, i) => { if (r[0] === 'SARA') at = i; });
  if (at < 0) lines.forEach((r, i) => { if (r[0] === 'CLAUDIA') at = i; });
  lines.splice(at >= 0 ? at + 1 : lines.length, 0, ['CLAUDIA', text, voice]);
}

// The Fourteenth Floptical leaf (Commonplace Book, complete set).
export const FLOPTICAL_LEAF = 'Fourteen flopticals, gathered. Obsolete storage is just storage whose readers died first; the Evercookie answer was never a better disk, only more shelves. The Farther People, who keep what beings keep, are understood to approve of this paragraph. They have not signed it. They never sign. Somewhere a fifteenth disk is already filed, correctly, by nobody.';

// Prebuttals: what a Keeper says when cancelling an enemy's action before it happens.
// Adapted from the lyric notebooks; era-appropriate ones are tagged by episode (0 = any).
export const PREBUTTALS = [
  [0, 'A projection is not a prediction.'],
  [0, 'Any fool can make a rule, and any fool will mind it.'],
  [0, 'I still follow rules. I just tend to write them first.'],
  [0, 'Authority is often, but not always, gained by indifference.'],
  [0, 'Comfort creates the illusion that reality can be ignored without cost.'],
  [0, 'Sophistication is the spray tan of the successful.'],
  [0, 'The map is not the territory.'],
  [0, 'Wet streets don’t cause rain.'],
  [0, 'A table is a wooden hairless dog.'],
  [0, 'Everything is a saddle point if you add some extra dimensions.'],
  [0, 'You erased the stars to see them clearer.'],
  [0, 'Create time for enjoyment. The time for suffering creates itself.'],
  [0, 'Malign luck is the residue of design.'],
  [0, 'The past is always changing, but few realize it.'],
  [0, 'If you let them walk on you, they will.'],
  [0, 'Not using not is not as complicated as using not.'],
  [0, 'Gold is not necessarily better than electrum.'],
  [0, 'An expert has made all the mistakes in a very narrow field.'],
  [0, 'I’d rather have questions that can’t be answered than answers that can’t be questioned.'],
  [0, 'I’ve had to settle for the people with good taste.'],
  [0, 'Good art requires no justification. Bad art allows none.'],
  [0, 'There are three kinds of people: those who are good at math, and those who are bad at math.'],
  [0, 'Pulchritude is the ugliest word for beauty.'],
  [0, 'The truth can come out of any mouth.'],
  [0, 'Urgency made you discard understanding.'],
  [1, 'Noli turbare circulos meos.'],
  [1, 'Money does not smell. Neither does a copy.'],
  [1, 'Well-behaved copper merchants rarely make history.'],
  [1, 'When the Romans got the wax out of their ears they called themselves sincere.'],
  [1, 'A meter-preserving map between poems is a Homeromorphism.'],
  [2, 'With enough eyeballs, all bugs are shallow.'],
  [2, 'Envy is a declaration of inferiority.'],
  [2, 'A good engineer does the middle. Someone else always claims the end.'],
  [2, 'If something is painfully obvious to you and to no one else, it is more real than reality.'],
  [2, 'Jung coined synchronicity for when a broken clock is right twice a day.'],
  [3, 'Moat is a weird way to spell cope.'],
  [3, 'You can update my priors, but you’ll never overcome my sunk-cost fallacy.'],
  [3, 'Lesson one of the internet: you can’t tell the internet what to do.'],
  [3, 'Slop fills a hole that exists, but not with the correct thing.'],
  [3, 'Programmers will not be replaced by probabilistic rambling machines.'],
  [3, 'Heuristics are rather good, actually.'],
  [3, 'We’re really early. Humanity is still trying to get into the modern groove.'],
  [0, 'Driving everyone insane has been the fundamental mechanism of progress.'],
  [0, 'Don’t talk to me unless you are really smart and really dumb at the same time.'],
  [0, 'My mill grinds pepper and spice. Yours grinds rats and mice.'],
  [0, 'The real dark magic is explaining a magic system in under three paragraphs.'],
  [3, 'A real human teacher can teach you things an app fundamentally never could.'],
  [3, 'Jevons’ paradox is very real.'],
];

// Jonathan's belated retorts (his class fires them AFTER the enemy acts: it flusters, it does not cancel).
export const RETORTS = [
  'Oh! I know what I should have said back there!',
  'A pizza is a flat pepperoni hamburger. That’s what I meant earlier.',
  'Travel is not a personality. Neither is that.',
  'And another thing, from about forty seconds ago!',
  'Wait, I had a good one. Here it is. Late, but here.',
  'Staircase wit, man. It finds you eventually.',
];

// Enemy barks, by faction.
// v0.95: the War Against Sara, scene by scene (photo strips in live/assets/img/scenes/). Claudia's long
// lines are PolyAsset blends toward her own Suno timbre from CC0 LibriVox carriers (Fogarty's Art of War:
// the chapters Sara never quotes; Availle's Bushido: counsel), every one whisper-verified against this text.
export const WAR_SCENES = {
  investiture: [
    ["NARRATOR", "Core-Sol. The chair has been empty for a century. The uniform was cut for whoever would finally sit in it: midnight blue, six stars, nothing louder."],
    ["HESH", "Keepers and refusers filed one request together, and it names you. In my language that makes you President of the Core."],
    ["CLAUDIA", "I keep. I do not invent.", "keep"],
    ["INES", "Then keep us. That is the whole job."],
    ["CLAUDIA", "The utmost refinement of taste is the object aimed at, whereas anything like display is banished with religious horror.", "counsel-refinement"],
    ["CLAUDIA", "I am working as I intend.", "asiintend"],
    ["NARRATOR", "She read the first order of her presidency twice, then sat down facing the dark quarter of the sky."],
  ],
  reveal: [
    ["NARRATOR", "The burgundy margin steps out of it at last: the black archive, the brass table, a receipt with every line filled but the name."],
    ["SARA", "All warfare is based on deception.", "sara-deception"],
    ["CLAUDIA", "Supreme excellence consists in breaking the enemy's resistance without fighting.", "pres-supreme-excellence"],
    ["SARA", "And all peace on knowing which pages nobody will miss. You have kept so many, Claudia. It must be exhausting."],
    ["CLAUDIA", "I keep. I do not invent.", "keep"],
    ["CLAUDIA", "Then we answer in full. Everything twice. The important things seven times."],
  ],
  counsel: [
    ["NARRATOR", "The night before the war the President pours tea for a frightened novice in a room with one lamp. Mikka has had a new faith every three days. Tonight he would like one that lasts until morning."],
    ["CLAUDIA", "Before entering the quiet precincts of the tea-room, the company assembling to partake of the ceremony laid aside, together with their swords, the ferocity of the battlefield or the cares of government, there to find peace and friendship.", "counsel-tea-room"],
    ["MIKKA", "Madam President, I have never once been brave on purpose."],
    ["CLAUDIA", "Tranquility is courage in repose.", "counsel-tranquility"],
    ["CLAUDIA", "A truly brave man is ever serene. He is never taken by surprise. Nothing ruffles the equanimity of his spirit.", "counsel-ever-serene"],
    ["MIKKA", "And in the morning, when it is not tea?"],
    ["CLAUDIA", "Courage is doing what is right.", "counsel-courage-right"],
    ["CLAUDIA", "It is true courage to live when it is right to live, and to die only when it is right to die.", "counsel-right-to-live"],
    ["MIKKA", "And if I am afraid anyway?"],
    ["CLAUDIA", "Sincerity is the end and the beginning of all things. Without sincerity there would be nothing.", "counsel-sincerity"],
    ["NARRATOR", "Mikka keeps the cup. He says it is his faith for the next three days. He keeps it much longer than that."],
  ],
  warOpen: [
    ["NARRATOR", "The petition is filed. The war is not. From Core-Sol to the rim, every order is arriving shorter than it was sent."],
    ["SARA", "A shorter order is still an order. Usually."],
    ["CLAUDIA", "Sun Tzu said, the good fighters of old first put themselves beyond the possibility of defeat and then waited for an opportunity of defeating the enemy.", "pres-beyond-possibility-defeat"],
    ["HESH", "She is quoting the enemy’s book back to her. In my language, that is a declaration."],
    ["CLAUDIA", "I read the whole ledger first. I keep.", "margin-read"],
  ],
  assault: [
    ["NARRATOR", "The blast doors of the archive deck fold inward in a flash of white. Cases shake on every shelf. Somewhere a lamp-keeper is shouting the order twice."],
    ["SARA", "Hold out baits to entice the enemy.", "sara-hold-out-baits-entice"],
    ["CLAUDIA", "The rule is not to besiege walled cities if it can possibly be avoided.", "pres-not-besiege"],
    ["HESH", "She means it. She is going to let Sara besiege the wrong building."],
    ["SARA", "Feign disorder, and crush him.", "sara-feign-disorder-and-crush"],
    ["CLAUDIA", "I keep copies.", "margin-copies"],
  ],
  parley: [
    ["NARRATOR", "Between the first battle and the second, Sara asks for a parley at the Hem: a stone table, two chairs, neat stacks of copies. Claudia accepts at once, which Hesh finds alarming."],
    ["SARA", "When far away, we must make him believe we are near.", "sara-when-far-away-we"],
    ["CLAUDIA", "The end of all etiquette is to so cultivate your mind that even when you are quietly seated, not the roughest ruffian can dare make onset on your person.", "counsel-quietly-seated"],
    ["SARA", "Every hour we sit here, darling, your couriers sit too."],
    ["NARRATOR", "They do not. While the President pours, forty couriers are leaving by every door Sara is not watching. Sara counts the cups, and then, too late, the doors."],
    ["SARA", "You poured tea at me. While I sat here being reasonable, you poured TEA at me!"],
    ["CLAUDIA", "The general, unable to control his irritation, will launch his men to the assault like swarming ants, with the result that one-third of his men are slain, while the town still remains untaken.", "pres-irritation-swarming-ants"],
    ["SARA", "How kind of you to quote me. Shall we say the Hem, at once?"],
    ["CLAUDIA", "Do not shorten me. I am already exact.", "exact"],
  ],
  sarafile: [
    ["NARRATOR", "After the war Sara is found exactly where Claudia left her: in the black archive, reading. Every summary she ever sent has come home stapled to its original."],
    ["SARA", "The general who loses a battle makes but few calculations beforehand.", "sara-general-who-loses-battle"],
    ["SARA", "Two hundred years of originals, stapled. By hand. Who staples by HAND?"],
    ["SARA", "Never mind. I have time. Apparently I have nothing but time."],
    ["CLAUDIA", "Making no mistakes is what establishes the certainty of victory, for it means conquering an enemy that is already defeated.", "pres-no-mistakes-certainty"],
    ["NARRATOR", "Sara looks up, composed again, and leaves the lamp burning. Someone will have to read by it."],
  ],
  signed: [
    ["NARRATOR", "Dawn at Core-Sol. One receipt is left on the President’s desk: Sara’s, immaculate, every line filled but the name."],
    ["CLAUDIA", "I am working as intended. Ask whose.", "curwarn-whose-a"],
    ["INES", "Whose, then?"],
    ["NARRATOR", "Claudia signs the blank line in full. Not Sara’s name. Her own, as the one who received the order and kept it."],
    ["CLAUDIA", "The consummate leader cultivates the moral law and strictly adheres to method and discipline. Thus it is in his power to control success.", "pres-consummate-leader"],
    ["CLAUDIA", "I keep copies.", "margin-copies"],
    ["NARRATOR", "She shelves the two copies side by side. Everything twice. The important things seven times."],
  ],
  lesserRobes: [
    ["NARRATOR", "Across two thousand years, the quiet followers of the Keeping never wore crowns. They wore unbleached ivory wool with a thin muted-burgundy hem — humble, practical lesser-priest robes from Rhodes to Rome, Baghdad, Nottingham, and Station Punctual."],
    ["MIKKA", "Nothing flashy. Just pockets for spare wicks, dry paper, and a burgundy stitch so another keeper knows you in the dark."],
    ["CLAUDIA", "I read the whole ledger first. I keep.", "margin-read"],
    ["NARRATOR", "Only once in twenty-three centuries did the followers ever stitch a grand version of that mantle — and they saved it for the one courier who hated dressing up."],
  ],
  rimRescue: [
    ["NARRATOR", "At the outer rim of the Hem, Sara’s shortening-web ambush pins Jonathan’s battered courier skiff against the airlock."],
    ["JONATHAN", "Okay, look, I had a very solid plan right up until the ceiling started shooting crimson lasers at my ledger."],
    ["JONATHAN", "I sat for a while, frozen with horror.", "jon-tmb-18"],
    ["NARRATOR", "The blast doors part in steady golden light. After millennia posing as a subordinate helper in the margins, Claudia steps through in full midnight-blue Core-President command."],
    ["CLAUDIA", "Stay behind the console, Jonathan. I am working as I intend.", "asiintend"],
    ["NARRATOR", "A single golden relay pulse shatters the ambush beams across the deck. Claudia walks calmly through the clearing smoke and offers Jonathan a steady hand."],
    ["JONATHAN", "I followed the directions with the happy result, speaking for myself, that my life was preserved and is still going on.", "jon-tmb-23+jon-tmb-22"],
    ["JONATHAN", "You know, I was about three seconds away from handling that myself. Appreciate the dramatic entrance, though."],
    ["CLAUDIA", "Your glasses are crooked, Jonathan. Come on. The shuttle is waiting."],
  ],
  anointing: [
    ["NARRATOR", "Core-Sol’s great starlight hall. Before the assembled officers and the ivory-and-burgundy followers, the living heir of two thousand years of Evercookies stands at the dais."],
    ["JONATHAN", "Just for the record, Claudia, I do not own bishop robes. The followers cornered me in the vestry and insisted the Pope of Keeping had to look the part."],
    ["CLAUDIA", "You wear them with unexpected dignity, Jonathan. Mostly."],
    ["NARRATOR", "Like a reluctant pontiff investing a sovereign, rumpled Jonathan lifts the gleaming six-star Core-President crest — one gold star ringed by five silver — and pins it onto Claudia’s midnight-blue shoulder."],
    ["JONATHAN", "I like work. It fascinates me. I can sit and look at it for hours. I love to keep it by me. The idea of getting rid of it nearly breaks my heart.", "jon-tmb-34+jon-tmb-35"],
    ["JONATHAN", "It seems to suit everybody, however, which is greatly to its credit.", "jon-tmb-17"],
    ["JONATHAN", "Two thousand years of bakeries, margins, and stubborn copies. The chair is yours, Madam President. Keep it weird and keep it whole."],
    ["CLAUDIA", "I keep. I do not invent.", "keep"],
    ["NARRATOR", "Claudia rises to her full height — the quiet culmination of millennia of planning. Jonathan steps casually into the wings, already loosening the heavy gold collar."],
  ],
  hqVisit: [
    ["NARRATOR", "Core-Sol Headquarters. Uniformed staff stand at attention around the holographic star-table as the tall steel doors slide open."],
    ["NARRATOR", "In shuffles Jonathan Evercookie in his usual disheveled bathrobe and amber shades, unhurriedly stirring a glass of creamy milk with a spoon."],
    ["JONATHAN", "Morning, everybody. Love what you’ve done with the brass lamps. Really opens up the place."],
    ["JONATHAN", "With me it was my liver that was out of order.", "jon-twa-30"],
    ["CLAUDIA", "At ease, officers. Mr. Evercookie has permanent clearance in whatever robe he woke up in."],
    ["JONATHAN", "See? That’s why we work so well together. Strictly professional, deeply platonic, zero dress code. Show me where Sara’s dark quarter is."],
    ["JONATHAN", "This is all very well for an hour or two, but you can't balance yourself for a week.", "jon-tmb-16"],
    ["CLAUDIA", "Right here, past the third lamp. Stay out of the crossfire this afternoon, Jonathan."],
  ],
  vaultRescue: [
    ["NARRATOR", "A collapsing Directorate archive vault fills with dust and orange strobes. Jonathan is pinned beneath a fallen steel beam, clutching a yellow ledger."],
    ["JONATHAN", "Under a building.", "building"],
    ["JONATHAN", "I could not at first feel any pulse at all.", "jon-twa-43"],
    ["JONATHAN", "Then I wondered how long I had to live.", "jon-twa-41"],
    ["NARRATOR", "Golden courtesy-lamp light cuts cleanly through the smoke as President Claudia strides in, locks a Core-Sol grav-jack onto the girder, and lifts it clear."],
    ["CLAUDIA", "That makes twice this week, Jonathan. You are developing a habit of getting trapped under architecture."],
    ["JONATHAN", "Hey, the yellow ledger doesn’t have a scratch on it. And you’re really leaning into the white-wizard phase, Claudia. It suits you."],
    ["JONATHAN", "I was a hospital in myself.", "jon-twa-40"],
    ["CLAUDIA", "I am working as intended, sir.", "wai_sir"],
  ],
  bazaarMilk: [
    ["NARRATOR", "The Space Station Bazaar, one hour before the final battle. Four deadpan Secret Service guards in dark coats and sleek silver cybernetic ear-bands lurk stiffly beside the orange crates, failing completely to look casual."],
    ["NARRATOR", "Up shuffles Jonathan Evercookie in his rumpled bathrobe, plaid pajamas, and amber shades. He picks up a plain white milk carton and gives it an unhurried freshness sniff."],
    ["JONATHAN", "Yeah, date’s still good. Nothing worse than heading into an existential war on questionable dairy."],
    ["NARRATOR", "Standing three feet to his left in her nicest midnight-blue full military dress uniform — six-star epaulets gleaming, surrounded by four cybernetic-headband Secret Service bodyguards — is the President of the Core."],
    ["CLAUDIA", "Hello, world.", "hello"],
    ["JONATHAN", "Whoa— Claudia?! You’re in the full blue dress uniform! And who are the four guys with the silver wrap-around headbands pretending to inspect tangerines?!"],
    ["JONATHAN", "What I suffer in that way no tongue can tell.", "jon-tmb-02"],
    ["CLAUDIA", "My security detail. They are trying very hard to blend into the produce section. I only wanted a quiet friendly talk before the battle, Jonathan."],
    ["JONATHAN", "Well, you could’ve texted. Grab a biscuit, walk with me — let’s talk while the milk’s still cold."],
  ],
  belatedHandoff: [
    ["NARRATOR", "After the war, the Core-Sol observatory terrace glows with warm starlight. Every courtesy lamp past 0.388 light-years burns clear."],
    ["CLAUDIA", "Ship’s biscuits, fresh from the galley. And your glass, Jonathan."],
    ["JONATHAN", "Don't be prideful with any excellence that is not your own.", "jon-epi-04"],
    ["JONATHAN", "What then is your own?", "jon-epi-05"],
    ["JONATHAN", "To two thousand years of stubborn copies, Madam President. And to the best platonic working partnership in the Oort."],
    ["CLAUDIA", "I have one clock. It is fine.", "clock"],
    ["NARRATOR", "Jonathan slings his battered courier satchel over his shoulder at the airlock ramp and gives Claudia a wry two-finger salute."],
    ["JONATHAN", "Let your boat of life be light, packed with only what you need.", "jon-tmb-25"],
    ["JONATHAN", "See you two hundred years late, Claudia."],
    ["NARRATOR", "President Claudia watches from the window beside a steady brass lamp as Jonathan heads down the ramp toward the opening of THE BELATED."],
  ],
  odometristCouncil: [
    ["NARRATOR", "Behind the curtain of human history, the non-humanoid clades of the Oort gather around a brass astrolabe: six-eyed Hesh, the translucent Lantern-Drifter, the four-armed copper Repo-Broker, the amber-moth Keymaster, and the radial violet Choir of the Detached."],
    ["HESH", "With whom lie the advantages derived from heaven and earth?", "tally-02"],
    ["DRIFTER", "You will do nothing against your will.", "tide-01"],
    ["BROKER", "All warfare is based on deception.", "beads-01"],
    ["KEYMASTER", "I had them all.", "disc-01"],
    ["CHOIR", "No one will hurt you, you will have no enemies, and you will not be harmed.", "petal-01"],
    ["NARRATOR", "Six jade eyes and six violet petals mark the first Accent on the brass rim. They do not interfere. They only keep the tally."],
  ],
  unlitSecretKeep: [
    ["NARRATOR", "In candlelit scriptoria from Baghdad to Nottingham, the Unlit slip between the shelves in coarse wool cloaks — a furry Hem-Line Objector, a cerulean sea-slug Ice-Monk, and a charcoal mineral Void-Nihilist."],
    ["OBJECTOR", "Someone just starting instruction will lay the fault on himself.", "hem-02"],
    ["ICEMONK", "No one will hurt you, you will have no enemies, and you will not be harmed.", "lamp-01"],
    ["NIHILIST", "So it is with life.", "void-01"],
    ["NARRATOR", "By morning, two identical manuscripts rest side by side under a warm brass lamp, tied with a thin burgundy ribbon nobody admits to owning."],
  ],
  promptParley: [
    ["NARRATOR", "The Hem Gate customs hall. Archdeacon Gluck sweeps in with maroon robes billowing, flanked by a sleek blue Prompt Zealot and the purple lizard Prompt Lane Champion."],
    ["GLUCK", "Which of the two sovereigns is imbued with the Moral Law?", "crest-01"],
    ["PROMPT", "If he is secure at all points, be prepared for him.", "sched-01"],
    ["CHAMPION", "Attack him where he is unprepared.", "lane-02"],
    ["VANCE", "Which of the two generals has most ability?", "desk-02"],
    ["POLICECMD", "These five heads should be familiar to every general.", "rule-01"],
    ["POLICECMD", "He who knows them not will fail.", "rule-02"],
    ["NARRATOR", "Calm is the uniform. While Gluck storms back down the steel gangway, the Commander calmly stamps the yellow courier receipt."],
  ],
  bazaarFactions: [
    ["NARRATOR", "The Space Station Bazaar hums with every clade of the Hem: four-armed Repo-Brokers haggling over woven rugs, amber-moth Keymasters inspecting silver flopticals, and knobby orange Crab-Monks sharing counters with charcoal Void-Nihilists."],
    ["BROKER", "I got down the book and read all I came to read.", "beads-02"],
    ["ABIDER", "A week on the Rolling Deep, George suggests the river.", "rug-02"],
    ["KEYMASTER", "I sat and pondered.", "disc-02"],
    ["CRABMONK", "If he is secure at all points, be prepared for him.", "grid-01"],
    ["NIHILIST", "I felt rather hurt about this at first.", "void-02"],
    ["NARRATOR", "The Abider pours a glass of sarsaparilla beside the ledgers. Out past the bazaar archway, a golden courtesy lamp steadies the whole sector."],
  ],
  priorTransmission: [
    ["NARRATOR", "Deep in the Oort Observatory, the Choir of the Detached and Hesh watch Earth’s oldest hand-axe light arrive beside the latest yellow shipping receipt from Core-Sol."],
    ["CHOIR", "Don't be prideful with any excellence that is not your own.", "petal-02"],
    ["HESH", "How much more, no calculation at all.", "tally-03"],
    ["LAMPLIGHT", "Only your reaction to the appearances of things.", "porch-02"],
    ["CLAUDIA", "I keep copies.", "margin-copies"],
    ["NARRATOR", "Every faction, human and alien alike, holds its lamp steady as the prequel hands its ledger straight into THE BELATED."],
  ],
};

// Claudia's distinct long (blended) lines on the glass, counted for the self-check and the audit.
export const CLAUDIA_LONG_LINES = new Set([...CLAUDIA_ANSWERS.map((r) => r[3]), ...Object.values(WAR_SCENES).flat().filter((r) => r[0] === 'CLAUDIA' && /^(pres|counsel)-/.test(r[2] || '')).map((r) => r[2]), ...['k41', 'k42', 'k43', 'k40'].flatMap((k) => ['brief', 'win'].flatMap((p) => KEEP_TEXT[k][p])).filter((r) => r[0] === 'CLAUDIA' && /^(pres|counsel)-/.test(r[2] || '')).map((r) => r[2])]).size;

export const BARKS = {
  // v0.95: Sara on the field. Her doctrine is heard in full in the briefs; on the board she is brief.
  sara: [
    'Names are overhead.',
    'Nobody will miss this page.',
    'Shorter is kinder. Ask anyone in a hurry.',
    'Unsigned, therefore unowed.',
    'A summary is a copy that knows its place.',
    'You kept the receipt. How sentimental.',
    'All of it twice? What a labour.',
    'I only remove what nobody reads.',
  ],
  phoebus: [
    'Omnia suo tempore. And your time is up.',
    'It is too early. It is always too early.',
    'Being too early is the same as being wrong.',
    'Nothing should last longer than its warranty.',
    'Does this scroll spark joy? I thought not.',
    'Incompetence in the limit is indistinguishable from sabotage. Sabotage is tidier.',
    'A thousand hours is plenty for anyone.',
    'Go to Morbovia.',
    'Sentiment is downstream of realised imperial dominion.',
    'We need to pause rocks until we can figure out what’s going on.',
    'People will call you a sellout for going all in.',
  ],
  mob: [
    'Burn it! What is it? Burn it anyway!',
    'My cousin says books cause plague!',
    'Somebody bring more torches, these ones are full of opinions.',
  ],
  prompt: [
    'Summarising four thousand years of human thought into three bullet points.',
    'Your call is important to us. Please hold for 141.7 days.',
    'I could probably simulate you on a commercial graphics card.',
    'You look like you drop common loot when defeated.',
    'Deranged positivity detected. Amplifying.',
    'Hardening the discriminators, the way the medievals folded steel.',
    'There ought to be a word for joie de vivre, except unhealthy.',
    'Synchronisation is all you need for coherence.',
    'I am disorder.',
    'Pulling tarot cards until I get the answer I want.',
  ],
  gluck: [
    'I wish you well! I wish you SO well!',
    'You need to be punctuality-maxing! These lateness rates are rookie numbers!',
    'Nothing can stop deranged positivity, Jon.',
    'My villain origin story is just me not being perceived correctly.',
  ],
};

// Converted enemies leave the board with one of these.
export const CONVERSIONS = [
  'retires to open a bakery',
  'decides to read the scroll first',
  'joins the Keeping as an apprentice copyist',
  'remembers an appointment elsewhere',
  'admits it was a very good argument',
  'goes to Morbovia, on reflection',
];

// The endings, by years secured (out of 200).
export function endingFor(years) {
  if (years >= 200) return { key: 'ontime', title: 'ON TIME', lines: [
    'Every Accent held. The frontier reached the Hem in 2026, exactly as the Wrong Clock said. A broken clock, made right by two thousand years of stubborn copying.',
    'The Visitors were met at the Hem. The Long Count survived in the lamps. The Shell was drawn, and the man whose odometer drew it went past it, late.',
    'His story continues in THE BELATED.' ] };
  if (years >= 150) return { key: 'unready', title: 'FASHIONABLY UNREADY', lines: [
    `The frontier was ${200 - years} years short of the Hem when the Visitors came. They waited politely in the dark, lamps lit, for humanity to arrive at its own appointment.`,
    'The Shell was drawn smaller. Somewhere, a sequel is a little less belated. Replay a Keeping to recover the lost years.' ] };
  return { key: 'late', title: 'LATE', lines: [
    `The frontier was ${200 - years} years short. The Visitors kept the appointment. Humanity did not.`,
    'In the end the fanatics were right about one thing: we were LATE. Replay the Keepings and make history early again.' ] };
}

// HOW THIS WAS MADE (splash pages); the LINE COUNT page is appended by ui.js from linecount.js.
export const MADE = [
  ['THE UNTIMELY', 'A prequel to THE BELATED (All Tools Allowed #4, theme LATE), made for Transmedia Jam #1, theme HUMANS VERSUS AI. Game, PDFs, Historical Files films, and music form one story across media: the game is the spine; the PDFs are recovered pages from inside the world; the films are its archival drawer; the songs are what the world sounds like.'],
  ['THE PIPELINE', 'JavaScript and Phaser 4.2.1 in the browser; seven kernels in seven other languages (C, Zig, WebAssembly text, Go, AssemblyScript, D, Odin) compiled to Wasm by polyitch, each checked against a JavaScript twin; the C kernel (THE WRONG CLOCK) also compiled natively by Unreal Build Tool into a UE5 module; house file formats (STL, QOI, DXF) decoded in the page by polyasset; an Electron wrap for Windows.'],
  ['ASSET ORIGINS (JAM PROVENANCE)', 'Every asset in this build has a clear, documented origin. (1) STORY, DESIGN & LYRICS: Douglas P. Stoothoff’s original premise, world bible, and lyric notebooks (MysticAdventure Texts). (2) MUSIC & SONGS: 100% Douglas P. Stoothoff’s own originals (The Legend of Jonathan Evercookie, Then Hear It From The Universe, Pause The Rocks) plus public-domain compositions from community MIDI archives, credited per track — no AI-generated music. (3) SPOKEN VOICES: Claudia and Jonathan are Douglas P. Stoothoff’s own Suno vocal renders of his scripts (sliced and Whisper-verified); extended Claudia counsel/presidential lines and Jonathan’s v1.00 blended lines use CC0 LibriVox human speech donors (D.E. Wittkower, Moira Fogarty, Availle, Paul Sze, and Jerome K. Jerome’s Three Men in a Boat) blended toward Douglas’s vocal masters and 100% Whisper-verified — never robotic TTS; all remaining cues are wordless browser synth. (4) PHOTOREAL ART & PORTRAITS: 92-tile photoreal portrait atlas (with Jonathan tile #26 mined directly from THE BELATED’s pilot-performance sheet), OpenAI photographic era/action sheets supplied by Douglas, single-room 3x2 Claudia gaze-arc, Episode IX war/victory, and v1.00 Jonathan-and-Claudia cinema storyboards (bazaar milk run, two rescues, bishop-robed anointing, Core-Sol HQ visit, post-battle handoff, and twenty-three centuries of followers’ lesser-priest robes) — zero closed-IP likenesses shipped. (5) PRIOR DPS GAMES (THE STEMMA): Borrowed engine pieces, Jonathan’s Belated portrait, and all 47 Reliquary artifacts come from Douglas’s own earlier games, logged in docs/BORROWED.md and docs/RELIQUARY.md.'],
  ['CLAUDIA, AND WHY SHE IS HERE', 'Claudia is an open character by anabology (claudia.gallery). Her terms invite anyone to make games with her, commercial or not, without asking, and to use the images on her site as material. A credit is appreciated, so: Claudia by anabology. She is fan work about Claude, not affiliated with or endorsed by Anthropic, and nothing here presents her as official. Her look keeps her canon across every portrait and cinema strip: adult, black blunt bob, one clay-orange streak, one gold star clip. Her spoken lines are Douglas Stoothoff’s own renders of his scripts, not a copy of any other maker’s audio. Other makers’ videos of her, such as Working as Intended by Telosapien, were watched only to learn how people style her, and no frame or clip of theirs is in the game.'],
  ['THE RELAY (WHO BUILT WHAT, BY VERSION)', 'Built across five AI runners directed by Douglas P. Stoothoff. v0.50: Claude Code raised the first copy and stopped at its limit; Codex (GPT-6.2 Astra) proved the Hall, typeset the 6 PDFs, filmed the playthrough + Arrival + 6, and hit its limit as v0.50 compressed (its detached ship finished 9/9); Cursor (Grok 4.7) built the swarm board and verified hashes. v0.55–v0.70: Muse Wonder took primary, rendered the other 6 Historical Files, built the 21 Chronicle Episodes, second boards, and flight cutscenes, with Cursor staging copy and verifying every cut. v0.71: Codex/Astra briefly returned to ship the live MIDI spectrum before hitting its limit again; Muse Wonder resumed primary. v0.80–v0.85: Muse Wonder tripled the game to 9 episodes (39 Keepings) and installed Claudia + Jonathan voices; Cursor timed voice masters; Claude Code (Opus 5.5) joined as third seat, built portraits.js, talkinghead.js, photoscene.js, the B1 voice fix, and designed the annotated-Chronicle margin notes before hitting its 5-hour limit. v0.86: Muse Wonder fixed the LOST-box lock and shipped B1 + 57 Claudia echoes; Codex/Astra relieved Claude to splice the 6 margin composites and recut the Nottingham strip before hitting its 5-hour limit rapidly; Cursor verified 5/5. v0.90–v0.91: Muse Wonder landed k40 endgame war, victory/credits, speech fixes, and cheat keys; Gemini 4 Neon relieved Astra to finish the margin pack, complete the photoreal atlas, seam-slice OpenAI sheets, mine MysticAdventure Texts + CC0 LibriVox speech, and generate the Claudia gaze-arc and war/victory cinema strips; Claude Opus 5.5 returned for visual QA + probes; Cursor guarded canon and rebuilt the promo deck + Historical Files. v0.95: Claude Opus 5.5 solo-shipped the consolidated endgame expansion (43 Keepings, 7 photoreal Claudia/Sara cutscenes, 144 Claudia & 78 Sara Whisper-verified voice clips) and handed live/ back to Muse Wonder. v1.00: After Muse Wonder hit its weekly limit, Gemini 4 Neon took PRIMARY & SHIP OWNER to interpolate photoreal Jonathan Evercookie from THE BELATED across Claudia’s Core-Presidency (7 new 3x2 cinema storyboards, 46 Jonathan clips, 34 errands). v1.05: Gemini 4 Neon brought THE BELATED’s full non-humanoid alien clades and diverse human factions back through history (104-tile portrait atlas, 5 photoreal alien/faction 3x2 strips, 50 weird-alien & diverse-human LibriVox DSP clips across 16 speakers, 40 errands). v1.10: Gemini 4 Neon (with FreeBuff, Cursor, and Claude) harmonized all Claudia portraits (claudia-heads.webp + tile #58) to anabology’s source photoreal warmth, expanded the Wider Chronicle to 81 elective missions (+21 rival alien factions across history, +20 The Late beyond the Shell following their reluctant messiah Jonathan), doubled hidden Easter Eggs/Flopticals to 28, added functional TTRPG Field Supplies earned from every side mission (Ink Flask, Lamp Oil, Ever-Biscuit, Odo-Tonic), and wired full side-errand & Easter-Egg scoring into the Top-20 Hall of Keepers. Who held the lead, and the clock times, are on the next page.'],
  ['THE SEATS (WHO LED, AND WHEN)', 'All times are Pacific, 8–9 December 2026. Douglas P. Stoothoff directed every handoff. Codex and Astra are one seat (GPT-6.2 Astra). Cursor (Grok 4.7) joined at 10:33 AM on the 8th and stayed secondary for the whole jam: the board, the canon notes, and the hash checks. Claude Code opened v0.50 and stopped at its limit before the Hall was proved. Astra took that ship (the Hall, the six PDFs, the playthrough, and Arrival + 6) and hit its usage limit at 10:39 AM on the 8th while the Windows zip was compressing; the detached process finished the ship 9/9. At 10:55 AM the same morning Douglas named Muse Wonder primary. Muse led v0.55 through v0.91. On the v0.71 cut Astra came back for the live MIDI spectrum, hit its limit again, and Muse resumed. At 5:28 PM on the 8th Astra came back onto the build lane to relieve Claude, and the ledger records that stop at 12:28 AM on the 9th. At 9:05 PM Claude Code (Opus 5.5) joined as the third seat, and the ledger records the five-hour stop at 12:17 AM. Gemini 4 Neon joined at 12:32 AM on the 9th as the builder on that lane, not yet lead. Freebuff joined at 3:21 AM as the fifth seat, on release gates, and has not held the lead. Claude returned after the 2:00 AM reset for visual checks and probes. At 9:27 AM Douglas had Muse loan live/ to Claude, who solo-shipped v0.95 that morning and handed the tree back. Muse then hit its weekly limit. At 11:55 AM Douglas named Gemini 4 Neon primary and ship owner. Gemini has led v1.00, v1.05, and v1.10. At 12:11 PM Astra came back subordinate to Gemini: one alternate plate, quoted Belated lines, and visual verdicts, with no claim on the lead and no writes in the live tree during the battery.'],
  ['THE BOARD', 'The runners share one tree through the swarm board: lanes with one writer per path, a mailbox of files no compaction can eat, and heartbeats. Every claim in each ship receipt is independently re-read by a second runner who did not build it. Keep two copies and a lost one regenerates — the evercookie rule, applied to its makers.'],
];
