// Mechanical landing script for v0.87 Act One: annotated-Chronicle margin notes,
// 6 Whisper-verified Claudia composite clips, k1 Rhodes/Nottingham margin strip,
// and Syracuse -> Rhodes fix. Run by primary (muse) from repo root:
//   node swarm/staging2/margin/apply-margin.mjs
// Add --dry-run to validate anchors & syntax without writing live/.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { revisedSources } from './margin-story.mjs';

const dryRun = process.argv.includes('--dry-run');
const ROOT = path.resolve(import.meta.dirname, '../../..');
const HERE = import.meta.dirname;

const storyPath = path.join(ROOT, 'live/src/story.js');
const mainPath = path.join(ROOT, 'live/src/main.js');
const clips = JSON.parse(fs.readFileSync(path.join(HERE, 'composites.json'), 'utf8'));

const story = fs.readFileSync(storyPath, 'utf8');
const main = fs.readFileSync(mainPath, 'utf8');
const out = revisedSources(story, main, clips);

// Validate syntax before touching live/
const tmpStory = path.join(HERE, '_check_story.mjs');
const tmpMain = path.join(HERE, '_check_main.mjs');
try {
  fs.writeFileSync(tmpStory, out.story);
  fs.writeFileSync(tmpMain, out.main);
  execFileSync(process.execPath, ['--check', tmpStory], { stdio: 'inherit' });
  execFileSync(process.execPath, ['--check', tmpMain], { stdio: 'inherit' });
} finally {
  if (fs.existsSync(tmpStory)) fs.unlinkSync(tmpStory);
  if (fs.existsSync(tmpMain)) fs.unlinkSync(tmpMain);
}

const voiceDstDir = path.join(ROOT, 'live/assets/voice/claudia');
const sceneDst = path.join(ROOT, 'live/assets/img/scenes/margin.jpg');
const voiceNames = Object.keys(clips);

if (dryRun) {
  console.log('DRY-RUN OK: story.js + main.js anchors & syntax verified.');
  console.log('Would copy', voiceNames.length, 'composite .opus files to live/assets/voice/claudia/');
  console.log('Would copy margin.jpg to live/assets/img/scenes/margin.jpg');
  process.exit(0);
}

fs.mkdirSync(voiceDstDir, { recursive: true });
for (const name of voiceNames) {
  fs.copyFileSync(
    path.join(HERE, 'voice', name + '.opus'),
    path.join(voiceDstDir, name + '.opus'),
  );
}
fs.copyFileSync(path.join(HERE, 'margin.jpg'), sceneDst);
fs.writeFileSync(storyPath, out.story);
fs.writeFileSync(mainPath, out.main);

console.log('APPLIED v0.87 margin pack:', voiceNames.length, 'voice clips + margin.jpg + story.js + main.js');
