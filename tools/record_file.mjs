// Render the first Historical File from the game's stills, local type and score.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { chromium } from 'playwright-core';
import { MUSIC_DB } from '../live/src/musicdb.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const version = fs.readFileSync(path.join(root, 'VERSION'), 'utf8').trim();
const promo = path.join(root, 'promo', 'v' + version);
const out = path.join(promo, 'Historical File - Arrival + 6 - The Yellow Receipt.mp4');
if (fs.existsSync(out)) throw new Error('Film already exists: ' + out);
const tmp = fs.mkdtempSync(path.join(root, '_out', 'yellow-receipt-'));
const score = MUSIC_DB.find(track => track.id === 'chronicle');
const shots = [
  [8, 'Arrival', 'The Historical Files', 'Arrival + 6', 'The yellow receipt', 'Recovered from a courier’s lexicon spool. Composite of two statements taken eighteen years apart.'],
  [12, 'Arrival', 'Courier’s tape · Day 6', 'Jonathan Evercookie', '“I borrowed the breadboard.”', 'The elder couldn’t sit up to sign. The galley lent me the board on condition somebody brought it back before breakfast. That was the first deadline we managed to keep.'],
  [12, 'Arrival', 'Alien testimony · reverse of carbon', 'Hesh', '“Hold it under her wrist.”', 'She made a hook in the lamp grease. At home it marks the part of a journey you made with somebody else. She asked me to leave room for my own.'],
  [10, 'Arrival', 'Courier’s tape · Day 90', 'The night watch', 'One lamp returned to stores.', 'The wick was still good. The woman who kept it had died. The courier kept the yellow carbon rolled inside the spool.'],
  [10, 'StationPunctual', 'Station Punctual · 2019', 'The PROMPT reads the white copy', '“All addressees served.”', 'A reply had arrived on day 141.7. One item sent. One item received. Vane asked the machine to name the person who had waited.'],
  [10, 'StationPunctual', 'Private tape · after the inquiry', 'Millicent Vane', '“He put the chair back.”', 'It was the voice Gus used to save my seat in the canteen. I nearly thanked it. Across the room Hesh was turning the carbon on its side.'],
  [8, 'Directive0388', 'Editor’s collation · The Untimely', 'Read the two surviving copies', 'A tick on one. A hand on the other.', 'Field Manual HD-0388, page 4 · The Odometric Courtesy, page 3.  Music by Douglas P. Stoothoff.'],
];
const escape = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
const browser = await chromium.launch({ executablePath: process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--mute-audio'] });
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  for (const [i, [, scene, source, speaker, line, body]] of shots.entries()) {
    const still = fs.readdirSync(promo).find(name => name.includes(scene + ' - Itch GameJolt'));
    const img = pathToFileURL(path.join(promo, still)).href;
    const html = `<!doctype html><meta charset="utf-8"><style>
      *{box-sizing:border-box}body{margin:0;background:#171e21;color:#f4ead5;font:25px Georgia}
      main{padding:48px 62px;height:720px;display:grid;grid-template-rows:auto 1fr auto}
      header,footer{display:flex;justify-content:space-between;font:18px Consolas,monospace;letter-spacing:2px;color:#d8b96d;border-bottom:2px solid #9e966c;padding-bottom:13px}
      section{display:grid;align-items:center;grid-template-columns:59% 1fr;gap:38px}
      small{font:19px Consolas,monospace;color:#bccec8}h1{font-weight:normal;font-size:56px;line-height:1.07;margin:18px 0}p{line-height:1.42;margin:0}
      aside{padding:13px 13px 25px;background:#dfc880;color:#292921;transform:rotate(-2deg);box-shadow:0 9px 18px #080d0f}
      img{height:218px;width:100%;object-fit:cover}aside div{font:18px Consolas,monospace;margin:15px 3px 0}
      footer{border:0;border-top:1px solid #9e966c;padding:13px 0 0;font-size:15px}</style>
      <main><header><span>THE UNTIMELY &nbsp; / &nbsp; ORAL HISTORY</span><span>EXHIBIT 11-B</span></header>
      <section><article><small>${escape(source)}</small><h1>${escape(line)}</h1><p>${escape(body)}</p></article>
      <aside><img src="${img}"><div>${escape(speaker)}</div></aside></section>
      <footer><span>COURIER ARCHIVE &nbsp; / &nbsp; THE HEM</span><span>${String(i + 1).padStart(2, '0')} OF 07</span></footer></main>`;
    const file = path.join(tmp, 'frame.html');
    fs.writeFileSync(file, html);
    await page.goto(pathToFileURL(file).href);
    if (!await page.locator('img').evaluate(el => el.naturalWidth > 0)) throw new Error(still);
    await page.screenshot({ path: path.join(tmp, i + '.png') });
  }
} finally { await browser.close(); }
const duration = shots.reduce((sum, shot) => sum + shot[0], 0);
const manifest = shots.map(([seconds], i) => "file '" + i + ".png'\nduration " + seconds).join('\n') + "\nfile '6.png'\n";
fs.writeFileSync(path.join(tmp, 'shots.txt'), manifest);
const cut = path.join(tmp, 'film.mp4');
execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-f', 'concat', '-safe', '1', '-i', 'shots.txt', '-stream_loop', '-1', '-i', path.join(root, 'live', score.file), '-t', String(duration), '-vf', 'fps=24,format=yuv420p', '-af', 'afade=t=in:d=2,afade=t=out:st=66:d=4', '-c:v', 'libx264', '-threads', '3', '-preset', 'veryfast', '-crf', '20', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', cut], { cwd: tmp, stdio: 'inherit' });
const streams = JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', cut]));
if (Math.abs(Number(streams.format.duration) - duration) > 0.2 || !['video','audio'].every(type => streams.streams.some(s => s.codec_type === type))) throw new Error('Incomplete film');
fs.copyFileSync(cut, out, fs.constants.COPYFILE_EXCL);
console.log('HISTORICAL FILE OK · ' + duration + ' s · ' + out);
