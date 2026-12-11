// check_promo.mjs — the v0.90-onward transmedia gate.
// Verifies promo/v<V>/: title, 20 misc stills in two sizes, 7 store frames,
// the gameplay MP4 (promo 4/4), and all seven Historical Files (films 7/7).
// It checks real media streams/dimensions, refuses bytes copied unchanged from
// an earlier promo version, and refuses media older than the live game source.
//   node tools/check_promo.mjs [0.90]
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const version = (process.argv[2] || fs.readFileSync(path.join(root, 'VERSION'), 'utf8')).trim();
if (!/^\d+\.\d\d$/.test(version)) throw new Error(`bad version: ${version}`);
const promo = path.join(root, 'promo', 'v' + version);
const fails = [];
const ok = (cond, msg) => { if (!cond) fails.push(msg); return cond; };
const rows = [
  ['title', 'TheUntimely_Title - ItchSize 630 x 500.jpg', [630, 500]],
  ['store banner', 'TheUntimely_Banner - Itch 960 x 300.jpg', [960, 300]],
  ['store capsule', 'TheUntimely_Capsule - Steam 616 x 353.jpg', [616, 353]],
  ['store embed', 'TheUntimely_Embed - Itch 640 x 360.jpg', [640, 360]],
  ['store header', 'TheUntimely_Header - GameJolt 2000 x 500.jpg', [2000, 500]],
  ['store icon', 'TheUntimely_Icon - Windows 256 x 256.png', [256, 256]],
  ['store mobile landscape', 'TheUntimely_MobileLandscape - Mobile Browser 932 x 430.jpg', [932, 430]],
  ['store mobile portrait', 'TheUntimely_MobilePortrait - Mobile Browser 430 x 860.jpg', [430, 860]],
];
const miscStems = [
  'Misc01_Title', 'Misc02_FirstPause', 'Misc03_CrawlEpisodeIII', 'Misc04_Rhodes88BC',
  'Misc05_Capri', 'Misc06_Serapeum', 'Misc07_Kaifeng', 'Misc08_InkRiver',
  'Misc09_London1842', 'Misc10_QuietSky', 'Misc11_Arrival', 'Misc12_StationPunctual',
  'Misc13_Directive0388', 'Misc14_PrebuttalInTheAct', 'Misc15_Timeline', 'Misc16_LeafBaghdad',
  'Misc17_Almanac', 'Misc18_Reliquary', 'Misc19_Stemma', 'Misc20_Archive',
];
for (const stem of miscStems) {
  rows.push([stem + ' itch', `TheUntimely_${stem} - Itch GameJolt 1280 x 720.jpg`, [1280, 720]]);
  rows.push([stem + ' steam', `TheUntimely_${stem} - Steam 1920 x 1080.jpg`, [1920, 1080]]);
}
const gameplay = 'TheUntimely_Gameplay - Itch GameJolt 1280 x 720.mp4';
const films = [
  ['The First Pause', 'Historical File - The First Pause.mp4', 60],
  ['The Dropped Sigma', 'Historical File - The Dropped Sigma.mp4', 60],
  ['The Ink River', 'Historical File - The Ink River.mp4', 60],
  ['The Quiet Sky Accord', 'Historical File - The Quiet Sky Accord.mp4', 60],
  ['Arrival + 6 - The Yellow Receipt', 'Historical File - Arrival + 6 - The Yellow Receipt.mp4', 70],
  ['Glucks Last Good Morning', 'Historical File - Glucks Last Good Morning.mp4', 60],
  ['Directive 0388', 'Historical File - Directive 0388.mp4', 62],
];

function probe(file) {
  return JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-show_streams', '-show_format', '-of', 'json', file], { encoding: 'utf8' }));
}
function checkImage(label, name, [w, h]) {
  const file = path.join(promo, name);
  if (!ok(fs.existsSync(file), `${label}: missing ${name}`)) return;
  try {
    const s = probe(file).streams.find((x) => x.codec_type === 'video');
    ok(s && s.width === w && s.height === h, `${label}: ${name} is ${s ? s.width + 'x' + s.height : 'no image stream'}, want ${w}x${h}`);
  } catch (e) { fails.push(`${label}: ffprobe failed for ${name}: ${e.message}`); }
}
function checkVideo(label, name, minDuration, exactDuration = null) {
  const file = path.join(promo, name);
  if (!ok(fs.existsSync(file), `${label}: missing ${name}`)) return;
  try {
    const p = probe(file);
    const v = p.streams.find((x) => x.codec_type === 'video');
    const a = p.streams.find((x) => x.codec_type === 'audio');
    const d = Number(p.format.duration || 0);
    ok(v && v.width === 1280 && v.height === 720, `${label}: video is ${v ? v.width + 'x' + v.height : 'missing'}, want 1280x720`);
    ok(!!a, `${label}: no audio stream`);
    ok(d >= minDuration, `${label}: duration ${d.toFixed(1)}s < ${minDuration}s`);
    if (exactDuration) ok(Math.abs(d - exactDuration) <= 0.5, `${label}: duration ${d.toFixed(1)}s, want ${exactDuration}s`);
  } catch (e) { fails.push(`${label}: ffprobe failed for ${name}: ${e.message}`); }
}
function newestMtime(dir, skip = null) {
  let newest = 0, newestPath = '';
  const walk = (p) => {
    const st = fs.statSync(p);
    if (st.isDirectory()) { for (const n of fs.readdirSync(p)) walk(path.join(p, n)); return; }
    if (skip && skip(p)) return;
    if (st.mtimeMs > newest) { newest = st.mtimeMs; newestPath = p; }
  };
  walk(dir);
  return { newest, newestPath };
}
function hash(file) { return crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex'); }
function previousCopy(name) {
  const dirs = fs.readdirSync(path.join(root, 'promo'), { withFileTypes: true })
    .filter((d) => d.isDirectory() && /^v\d+\.\d\d$/.test(d.name) && Number(d.name.slice(1)) < Number(version))
    .map((d) => d.name).sort((a, b) => Number(b.slice(1)) - Number(a.slice(1)));
  for (const d of dirs) {
    const f = path.join(root, 'promo', d, name);
    if (fs.existsSync(f)) return { dir: d, file: f };
  }
  return null;
}
