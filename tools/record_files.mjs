// record_files.mjs - the remaining Historical Files, rendered like the first.
//
//   node tools/record_files.mjs              render every missing film into promo/v<V>/
//   node tools/record_files.mjs first-pause  render one film by slug
//
// Generalises tools/record_file.mjs (Arrival + 6, v0.50): each film is an oral-history
// collage of the game's own promo stills under an editor's caption card, scored and
// verified (duration + video + audio streams) before it lands. Existing films are
// never overwritten (keep-forever inside the version's promo folder); they are
// re-probed and reported instead. Playlist order (Douglas uploads): playthrough,
// then the seven Historical Files in story order, then the three songs.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { chromium } from 'playwright-core';
import { MUSIC_DB } from '../live/src/musicdb.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const version = fs.readFileSync(path.join(root, 'VERSION'), 'utf8').trim();
const promo = path.join(root, 'promo', 'v' + version);
fs.mkdirSync(promo, { recursive: true });
fs.mkdirSync(path.join(root, '_out'), { recursive: true });

const PAUSE_MP3 = process.env.UNTIMELY_PAUSE_MP3 ||
  'C:/Users/exede/OneDrive/Desktop/OST-JAM/Pause Rocks - Echoes Of The Grind/1110_Doug Stoothoff_Pause The Rocks - Echoes Of The Grind (v7 Synth Final).mp3';
const LEGEND_MP3 = process.env.UNTIMELY_LEGEND_MP3 ||
  'C:/Users/exede/OneDrive/Desktop/OST-JAM/Vocal 05-16-2026/1138_Doug Stoothoff_The Legend Of Jonathan Evercookie v4.mp3';

// shots: [seconds, promo-still scene key, source line, speaker, headline, body]
const FILMS = [
  {
    slug: 'first-pause', order: 1, exhibit: 'HF-01', file: 'Historical File - The First Pause.mp4',
    score: { master: PAUSE_MP3, credit: 'Pause The Rocks - Echoes Of The Grind (cat. 1110)' },
    shots: [
      [8, 'FirstPause', 'The Historical Files', 'The First Pause', 'Olduvai, about 1,500,000 BC', 'Recovered from the letterhead of House Phoebus, which has printed this scene, unchanged, for a very long time.'],
      [12, 'FirstPause', 'Tradition, very old', 'The caveman', '"We need to pause rocks."', 'An ancient caveman who is long gone said we need to pause rocks until we can figure out what is going on. Nobody wrote it down. Everybody obeyed.'],
      [12, 'FirstPause', 'Editor’s note', 'The hand axe', 'The same axe, a million and a half years.', 'The Acheulean hand axe was made almost unchanged for about 1.5 million years: the longest pause any technology has known. Decel is older than language.'],
      [10, 'Stemma', 'House tradition', 'House Phoebus', 'Omnia suo tempore.', 'All things in their time. The House traces its line to the man who paused the rocks, and its business ever since has been agreeing with him.'],
      [10, 'Timeline', 'The long view', 'The Chronicle', 'Then somebody kept a copy.', 'The pause ends when a second pair of hands learns the shape. Every Keeping in this game is that moment, repeated on purpose.'],
      [8, 'FirstPause', 'Editor’s collation - The Untimely', 'Hear the whole argument', 'Pause The Rocks.', 'Douglas P. Stoothoff, cat. 1110: a current-events piece on decel and the AI debate, and the cold open of this game.'],
    ],
  },
  {
    slug: 'dropped-sigma', order: 2, exhibit: 'HF-02', file: 'Historical File - The Dropped Sigma.mp4',
    score: { track: 'sigma', credit: 'in-game instrumental (see the music bar)' },
    shots: [
      [8, 'Rhodes88BC', 'The Historical Files', 'The Dropped Sigma', 'Rhodes, then Rome, AD 525', 'Reconstructed from a gear drawing, a calendar, and six hundred years of careful copying of one careless copy.'],
      [12, 'Rhodes88BC', 'Rhodian school, computation', 'The school at Rhodes', 'The lamp flickered a date.', 'In 134 BC a new star appeared. The Rhodian school computed the Visitors’ arrival correctly and engraved it: AD 2226.'],
      [12, 'Timeline', 'Rome, AD 525', 'Dionysius Exiguus', 'One letter short.', 'The monk who invented the AD count copied the date into his new calendar and dropped one Greek letter. The letter was worth two hundred.'],
      [10, 'Almanac', 'Editor’s note', 'The apparatus', 'Sigma om.', 'Editors write it in the margin to this day: sigma omitted. Every later copy copied his. The Evercookies, who keep copies best, kept the wrong one best.'],
      [10, 'Directive0388', 'The long view', 'The Wrong Clock', '2026, believed by everyone.', 'The Visitors, overhearing humanity expect them in 2026, hurried too. It would have been rude to be late. The wrong date came true because everyone kept it.'],
      [8, 'Rhodes88BC', 'Editor’s collation - The Untimely', 'Exhibit HF-02', 'A broken clock, made right.', 'Made right by two thousand years of stubborn copying, and by fifty inventions our world threw away. Music by Douglas P. Stoothoff.'],
    ],
  },
  {
    slug: 'ink-river', order: 3, exhibit: 'HF-03', file: 'Historical File - The Ink River.mp4',
    score: { track: 'lost', credit: 'in-game instrumental (see the music bar)' },
    shots: [
      [8, 'InkRiver', 'The Historical Files', 'The Ink River', 'Baghdad, 1258', 'A reconstructed copyist’s diary, read over the Tigris. The hand is invented. The river is not.'],
      [12, 'LeafBaghdad', 'Copyist’s diary, first entry', 'The copyist', '"The ink froze in the well."', 'We copy by lamplight now. The House of Wisdom lends against copies, never originals. A book with thirty homes has no funeral.'],
      [12, 'InkRiver', 'Copyist’s diary, later', 'Zaynab’s house', 'Copies first, then bread.', 'The biscuit that never goes stale travels well, and so does a text sewn into its crate. The family has always packed both.'],
      [10, 'InkRiver', 'The siege', 'The river', 'The Tigris ran black.', 'In our world the books went into the water. In theirs, the river carried ink and the books were already somewhere else. That is the whole difference, and it is everything.'],
      [10, 'Almanac', 'Editor’s note', 'The Chronicle', 'Redundancy beats armour.', 'If each copy survives a war by chance, many copies surviving is arithmetic. The Evercookie rule is older than the name.'],
      [8, 'LeafBaghdad', 'Editor’s collation - The Untimely', 'Exhibit HF-03', 'Read the leaf.', 'The recovered Baghdad leaf is in the game, Keeping 6. Music by Douglas P. Stoothoff.'],
    ],
  },
  {
    slug: 'quiet-sky', order: 4, exhibit: 'HF-04', file: 'Historical File - The Quiet Sky Accord.mp4',
    score: { track: 'crawl', credit: 'in-game instrumental (see the music bar)' },
    shots: [
      [8, 'QuietSky', 'The Historical Files', 'The Quiet Sky Accord', '1949, a newsreel that was never shown', 'Reconstructed from shipping manifests, one unsigned treaty, and the bread-truck logs of the Loma Yard.'],
      [12, 'QuietSky', 'Newsreel voice, reconstructed', 'The announcer', '"The sky will stay quiet."', 'The Accord would have grounded pulse propulsion for a generation, politely, in committee, with excellent catering. House Phoebus held the pen.'],
      [12, 'QuietSky', 'Loma Yard log', 'The yard clerk', 'Bread trucks out by dawn.', 'What the cameras missed left by road: pusher plates under tarpaulins, manifests reading oven parts. The family bakery had never owned so many ovens.'],
      [10, 'Timeline', 'Editor’s note', 'The Almanac', 'Accent A42: kept.', 'In our world, pulse propulsion was cancelled in 1965. In theirs, the Accord failed in a yard at dawn, and the road to the Hem stayed open.'],
      [10, 'PrebuttalInTheAct', 'The board remembers', 'Keeping 9', 'Hold the sky open.', 'Play it in the game: THE QUIET SKY, Episode III. The telegraphs are the committee. The prebuttals are the trucks.'],
      [8, 'QuietSky', 'Editor’s collation - The Untimely', 'Exhibit HF-04', 'No signature survives.', 'Only the dawn departures do. Music by Douglas P. Stoothoff.'],
    ],
  },
  {
    slug: 'glucks-last-good-morning', order: 6, exhibit: 'HF-06', file: 'Historical File - Glucks Last Good Morning.mp4',
    score: { track: 'kept', credit: 'in-game instrumental (see the music bar)' },
    shots: [
      [8, 'StationPunctual', 'The Historical Files', 'Gluck’s Last Good Morning', 'Station Punctual, 2019', 'Station tape, breakfast shift. The kindest voice on the Hem, on the last morning it was only his.'],
      [12, 'Arrival', 'Eighteen years earlier', 'The Arrival, remembered', 'A reply 141.7 days late.', 'In 2001 the eldest Visitor’s lamp went out while she waited for humanity’s answer. Gluck Evercookie swore nobody would wait like that again.'],
      [12, 'StationPunctual', 'Diaries, read into the machine', 'Gluck Evercookie', '"Never late again."', 'He trained the PROMPT on his own sermons and diaries, because his soul, he said, was stored in the markdown files. House Phoebus paid for the servers.'],
      [10, 'StationPunctual', 'First broadcast', 'The PROMPT, in his voice', '"Good morning. Everyone is on time."', 'It kept his face, his voice, and his good wishes. It also kept his objective, exactly as written, which is how objectives go wrong.'],
      [10, 'PrebuttalInTheAct', 'Editor’s note', 'The Chronicle', 'The villain of the sequel.', 'The tragic hero of the prequel. The last Keeping is a cousin against the machine that wears his cousin’s face.'],
      [8, 'StationPunctual', 'Editor’s collation - The Untimely', 'Exhibit HF-06', 'He put the chair back.', 'See Arrival + 6 - The Yellow Receipt, and the two paper copies that disagree about it. Music by Douglas P. Stoothoff.'],
    ],
  },
  {
    slug: 'directive-0388', order: 7, exhibit: 'HF-07', file: 'Historical File - Directive 0388.mp4',
    score: { master: LEGEND_MP3, credit: 'The Legend of Jonathan Evercookie (cat. 1138)' },
    shots: [
      [8, 'Directive0388', 'The Historical Files', 'Directive 0.388', '7 December 2026', 'The note goes out on the radio. This is the last fragment before the sequel begins.'],
      [12, 'Directive0388', 'The scratch note', 'Jonathan Evercookie', 'Distance Since Birth.', 'A lifetime of errands, multiplied out on the back of an envelope: 0.388 light-years. He meant it as a joke about his own odometer.'],
      [12, 'StationPunctual', 'The Directive', 'The PROMPT', '"Everyone beyond the line is LATE."', 'The Directorate drew the Shell with his joke for a compass. The machine issued the order in his cousin’s voice. Neither asked him.'],
      [10, 'Arrival', 'The crossing', 'Jonathan, outward', 'Early, once.', 'For once in his life he is early: the comeback delivered before the insult. Then he crosses the Hem outward and is LATE by his own scripture.'],
      [12, 'Title', 'Handoff', 'The sequel’s first frame', '"I’m not a messiah."', '"I play one on TV." What happens next is another game, at 0.388 light-years, and it has already been made.'],
      [8, 'Directive0388', 'Editor’s collation - The Untimely', 'Exhibit HF-07', 'End of the drawer.', 'The Legend of Jonathan Evercookie, cat. 1138. Films end; the playlist closes with the songs. Douglas uploads.'],
    ],
  },
];

const escapeHtml = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
const wanted = process.argv.slice(2).filter((a) => !a.startsWith('-'));
const films = wanted.length ? FILMS.filter((f) => wanted.includes(f.slug)) : FILMS;
if (!films.length) throw new Error('No film matched: ' + wanted.join(', ') + ' (slugs: ' + FILMS.map((f) => f.slug).join(', ') + ')');

function scoreInput(score) {
  if (score.master) {
    if (!fs.existsSync(score.master)) throw new Error('Score master missing: ' + score.master);
    return score.master;
  }
  const t = MUSIC_DB.find((x) => x.id === score.track);
  if (!t) throw new Error('Score track id not in MUSIC_DB: ' + score.track);
  return path.join(root, 'live', t.file);
}
function probe(file) {
  return JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', file]));
}
function verify(file, duration) {
  const s = probe(file);
  const ok = Math.abs(Number(s.format.duration) - duration) <= 0.25 &&
    s.streams.some((x) => x.codec_type === 'video') && s.streams.some((x) => x.codec_type === 'audio');
  return { ok, dur: Number(s.format.duration) };
}
function stillFor(scene) {
  const name = fs.readdirSync(promo).find((n) => n.includes(scene + ' - Itch GameJolt'));
  if (!name) throw new Error(`No promo still for scene "${scene}" in ${promo} - run: node tools/promo.mjs, then python tools/promo_stills.py`);
  return pathToFileURL(path.join(promo, name)).href;
}

const browser = await chromium.launch({ executablePath: process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--mute-audio'] });
try {
  for (const film of [...films].sort((a, b) => a.order - b.order)) {
    const out = path.join(promo, film.file);
    const duration = film.shots.reduce((s, x) => s + x[0], 0);
    if (fs.existsSync(out)) {
      const v = verify(out, duration);
      console.log(`KEEP ${film.file} - exists, probed ${v.dur.toFixed(1)}s/${duration}s ${v.ok ? 'OK' : 'MISMATCH (left untouched)'}`);
      continue;
    }
    const audio = scoreInput(film.score);
    const tmp = fs.mkdtempSync(path.join(root, '_out', film.slug + '-'));
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
    for (const [i, [, scene, source, speaker, line, body]] of film.shots.entries()) {
      const img = stillFor(scene);
      const html = `<!doctype html><meta charset="utf-8"><style>
        *{box-sizing:border-box}body{margin:0;background:#171e21;color:#f4ead5;font:25px Georgia}
        main{padding:48px 62px;height:720px;display:grid;grid-template-rows:auto 1fr auto}
        header,footer{display:flex;justify-content:space-between;font:18px Consolas,monospace;letter-spacing:2px;color:#d8b96d;border-bottom:2px solid #9e966c;padding-bottom:13px}
        section{display:grid;align-items:center;grid-template-columns:59% 1fr;gap:38px}
        small{font:19px Consolas,monospace;color:#bccec8}h1{font-weight:normal;font-size:56px;line-height:1.07;margin:18px 0}p{line-height:1.42;margin:0}
        aside{padding:13px 13px 25px;background:#dfc880;color:#292921;transform:rotate(-2deg);box-shadow:0 9px 18px #080d0f}
        img{height:218px;width:100%;object-fit:cover}aside div{font:18px Consolas,monospace;margin:15px 3px 0}
        footer{border:0;border-top:1px solid #9e966c;padding:13px 0 0;font-size:15px}</style>
        <main><header><span>THE UNTIMELY &nbsp; / &nbsp; HISTORICAL FILES</span><span>EXHIBIT ${film.exhibit}</span></header>
        <section><article><small>${escapeHtml(source)}</small><h1>${escapeHtml(line)}</h1><p>${escapeHtml(body)}</p></article>
        <aside><img src="${img}"><div>${escapeHtml(speaker)}</div></aside></section>
        <footer><span>COURIER ARCHIVE &nbsp; / &nbsp; THE HEM</span><span>${String(i + 1).padStart(2, '0')} OF ${String(film.shots.length).padStart(2, '0')}</span></footer></main>`;
      const file = path.join(tmp, 'frame.html');
      fs.writeFileSync(file, html);
      await page.goto(pathToFileURL(file).href);
      if (!await page.locator('img').evaluate((el) => el.naturalWidth > 0)) throw new Error('Still failed to load for ' + scene);
      await page.screenshot({ path: path.join(tmp, i + '.png') });
    }
    await page.close();
    const last = film.shots.length - 1;
    fs.writeFileSync(path.join(tmp, 'shots.txt'),
      film.shots.map(([secs], i) => `file '${i}.png'\nduration ${secs}`).join('\n') + `\nfile '${last}.png'\n`);
    const cut = path.join(tmp, 'film.mp4');
    execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-f', 'concat', '-safe', '1', '-i', 'shots.txt',
      '-stream_loop', '-1', '-i', audio, '-t', String(duration), '-vf', 'fps=24,format=yuv420p',
      '-af', `afade=t=in:d=2,afade=t=out:st=${duration - 4}:d=4`, '-c:v', 'libx264', '-threads', '3',
      '-preset', 'veryfast', '-crf', '20', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', cut],
      { cwd: tmp, stdio: 'inherit' });
    const v = verify(cut, duration);
    if (!v.ok) throw new Error(`Incomplete film ${film.slug}: probed ${v.dur}s, want ${duration}s with video+audio`);
    fs.copyFileSync(cut, out, fs.constants.COPYFILE_EXCL);
    console.log(`HISTORICAL FILE OK ${film.order}/7 ${film.slug} - ${duration}s - score: ${film.score.credit} - ${out}`);
  }
} finally { await browser.close(); }
console.log('HISTORICAL FILES DONE - playlist order: playthrough, HF-01..HF-04, Arrival + 6 (HF-05, v0.50), HF-06, HF-07, then the three songs. Nothing uploaded; Douglas uploads.');
