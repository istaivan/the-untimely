// The lines are selected from the recorded composite manifest by the landing tool.
// Each captioned note is written on the reader's copy. Nobody in an earlier
// century hears the marginal voice. Later additions are dated on their own leaf.
export const notes = {
  k1: ['Beside Kallisto’s drawing, three pinpricks mark where the copies went. A fourth pricks the margin of the book in your hands.', 'margin-copies'],
  k2: ['Someone pasted a second slip under the glassblower’s recipe. Lift one corner and the same ink shows through twice.', 'margin-copies'],
  k4: ['The bakery catalogue gives each scroll two entries, one for the title and one for the shelf under the rye. A reader has ticked both columns.', 'margin-read'],
  k14: ['A proofreader drew a neat line through the fourth Greek letter. In the reader’s margin a little star puts the sigma back.', 'margin-exact'],
  k17: ['Hunayn’s translation spreads across two heavy pages. The hand in the margin has followed one sentence all the way across the fold.', 'margin-read'],
  k18: ['On the drawing of the flute barrel, the copyist put a star beside the row of pins. She knew the sound of a sentence going round on a drum.', 'margin-clock'],
  k19: ['Down the edge of the leaf, one clay character appears three times. Each impression has the same chip in its left foot.', 'margin-copies'],
  k20: ['A slip sticks out of Su Song’s manual. Someone has checked every scoop against its drawing, right down to the one hidden in the binding.', 'margin-read'],
  k23: ['Hold the page to the light and the prayer and the lever show through together. Someone has traced each on its own thin sheet.', 'margin-copies'],
  k24: ['The court’s minute is round. Ulugh’s minute has a remainder. A small ink star stands beside the remainder.', 'margin-exact'],
  k25: ['Two scraps are sewn into the gutter. The cover bears a scorch mark. On the other scrap you can trace a coast with your finger.', 'margin-half'],
  k27: ['Ann’s rate ticket has left a square impression on the opposite page. At Nottingham a copyist traced it to the penny.', 'margin-frame'],
  k30: ['A thumbprint from Marie-Anne’s plate lies beside two columns of weights. The reader marked the last line before she signed the first.', 'margin-read'],
  k32: ['An 1847 slip is pinned to the Vienna leaf. Ilse sent the ward figures with a blank for the deaths someone wanted rounded away. The star goes in the blank.', 'margin-exact'],
  k34: ['A leaf added in 1906 folds along the tower mast. Open it and the speaking coils are drawn again at twice the size. The margin bears the old star.', 'margin-half'],
  k36: ['In the Geneva minute, a star in Claudia’s hand joins the thousand-hour promise to the maker’s longer test. The test has a duplicate folded behind it.', 'margin-copies'],
};

export const openingSetup = '“Nottingham, 1812,” says the flyleaf. The bakery lent its ledger to the new copyist. Before she entered a single wage, she read back to Rhodes. You have the copy she marked.';
export const openingClose = 'Kallisto turns back to the bronze. Her page has no star. The star is on your copy.';
export const recognition = 'Mercy turns to Rhodes. A little star beside the gear drawing has the same bent point as the star on today’s pay ticket. Claudia dips her pen again.';

// The old hooks are guarded in the landing tool. Keep the existing save bit for
// carried campaigns and count a scene as seen after it plays or the player skips.
export function revisedSources(story, main, clips) {
  const text = (key) => {
    if (!clips[key]) throw new Error('Unknown composite ' + key);
    if ([...clips[key].text].length > 40) throw new Error('Cam drum overflow ' + key);
    return clips[key].text;
  };
  const rows = Object.entries(notes).map(([id, [setup, key]]) =>
    '  ' + id + ': ' + JSON.stringify([setup, text(key), key]) + ',');
  const setups = [
    'The star in the gutter belongs to the reader of this copy. Run a finger under it and the note reads aloud.',
    'A short line fits between the text and the binding. Its last letter stops square against the seam.',
    'The corner has been turned down twice. Under the second fold is a sentence in the copyist’s hand.',
    'The ink in the text has browned. The little note beside it is on a separate slip.',
    'Beside the entry is the same small star, with one point bent where the pen caught.',
    'The edge of this leaf has worn thin. The copyist has sewn her note through the fold.',
  ];
  const oldSetups = /const ECHO_SETUPS = \[\n  'In the margin of the oldest copy,[\s\S]*?\n\];\nconst ECHO_PLAN = \{/;
  const currentSetups = story.match(oldSetups)?.[0];
  if (!currentSetups || currentSetups.split('\n').length !== 9) throw new Error('ECHO_SETUPS anchor drift');
  story = once(story, currentSetups, 'const BOARD_MARGINS = {\n' + rows.join('\n') +
    '\n};\nconst ECHO_SETUPS = ' + JSON.stringify(setups, null, 2) + ';\nconst ECHO_PLAN = {');
  const echo = "  t.brief = [...t.brief, ['NARRATOR', ECHO_SETUPS[echoN++ % ECHO_SETUPS.length]], ['CLAUDIA', ECHO_TEXT[vid], vid]];";
  story = once(story, echo, [
    '  const [setup, caption, voice] = BOARD_MARGINS[b] || [ECHO_SETUPS[echoN % ECHO_SETUPS.length], ECHO_TEXT[vid], vid];',
    "  t.brief = [...t.brief, ['NARRATOR', setup], ['CLAUDIA', caption, voice]];",
    '  echoN++;',
  ].join('\n'));
  story = once(story, 'export const CLAUDIA_ECHOES = echoN;', [
    'export const CLAUDIA_ECHOES = echoN;',
    '// Claudia is already in the 1924 Keeping. Her pencil mark goes on the recovered minute.',
    "const [minuteSetup, minuteCaption, minuteVoice] = BOARD_MARGINS.k36;",
    "KEEP_TEXT.k36.win.push(['NARRATOR', minuteSetup], ['CLAUDIA', minuteCaption, minuteVoice]);",
  ].join('\n'));
  const k31 = '      ["CLAUDIA", "I read the whole ledger first.", "ledger"],';
  story = once(story, k31, k31 + '\n      ' + JSON.stringify(['NARRATOR', recognition]) + ',');

  const oldIntro = `  if (id === 'k1' && !c.seen.echoFrame) {
    c.seen.echoFrame = 1; save();
    await UI.photoScene('frame1812', ['A LEAF OUT OF ORDER', 'THE COPYIST, EARLY'], [
      ['NARRATOR', 'Between the gear-tables, one leaf is filed two thousand years early. It shows a frame, a pay table, and somebody standing in the works.'],
      ['CLAUDIA', 'Hello, world.', 'hello'],
      ['NARRATOR', 'Nobody in Syracuse heard her. The copy did. She will be along, in order, in 1812.'],
    ]);
  }
`;
  main = once(main, oldIntro, '');
  const beforeBrief = '  await UI.talk(KEEP_TEXT[id].brief, { bg: true, title: [';
  const newIntro = [
    "  if (id === 'k1' && !APP.campaign.seen?.echoFrame) {",
    "    await UI.photoScene('margin', ['THE READER’S COPY', 'NOTTINGHAM · 1812'], [",
    '      ' + JSON.stringify(['NARRATOR', openingSetup]) + ',',
    '      ' + JSON.stringify(['CLAUDIA', text('margin-read'), 'margin-read']) + ',',
    '      ' + JSON.stringify(['NARRATOR', openingClose]) + ',',
    '    ]);',
    '    APP.campaign.seen ||= {};',
    '    APP.campaign.seen.echoFrame = 1;',
    '    save();',
    '  }',
  ].join('\n');
  main = once(main, beforeBrief, newIntro + '\n' + beforeBrief);
  main = once(main, 'Another leaf out of order, from a year with lamps in it. It has not happened. It is already kept.',
    'A much later keeper has tucked a photograph into the observatory page. Lamplight picks out two figures in the rubble. The keeper pencilled their words on the back.');
  main = once(main, 'The same hand again, an age early, at a pay table that does not exist yet. She is being paid in biscuit.',
    'A ticket pasted to the prince’s tables is dated Nottingham, 1812. The copyist kept it for the same reason she kept his minute. Both say exactly what someone is owed.');
  main = once(main, 'The prince measured his minute. Somebody else was already keeping it.',
    'There is a crescent missing from the biscuit. The ticket has been kept whole.');
  return { story, main };
}

function once(source, oldText, newText) {
  if (source.split(oldText).length !== 2) throw new Error('Missing or repeated anchor: ' + oldText.slice(0, 80));
  return source.replace(oldText, () => newText);
}
