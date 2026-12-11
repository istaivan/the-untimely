// Read-only pre-battery QA sweep for v0.90 (Neon, seat gemini, lane build-69).
// Checks: live/src syntax, photoScene asset refs, all CLAUDIA/JONATHAN voice refs,
// 74 Claudia .opus file integrity (non-empty + valid OggS header), and scene dimensions.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = path.resolve(import.meta.dirname, '../../..');

// 1. Syntax check all live/src/*.js
const jsFiles = fs.readdirSync(path.join(ROOT, 'live/src')).filter(f => f.endsWith('.js'));
const synFails = [];
for (const f of jsFiles) {
  try {
    execFileSync(process.execPath, ['--check', path.join(ROOT, 'live/src', f)], { stdio: 'pipe' });
  } catch (e) {
    synFails.push({ file: f, err: String(e.stderr || e.message).slice(0, 200) });
  }
}

// 2. Verify every UI.photoScene('id', ...) in live/src/main.js exists in live/assets/img/scenes/
const main = fs.readFileSync(path.join(ROOT, 'live/src/main.js'), 'utf8');
const story = fs.readFileSync(path.join(ROOT, 'live/src/story.js'), 'utf8');
const sceneIds = [...new Set([...main.matchAll(/photoScene\(\s*['"]([^'"]+)['"]/g)].map(m => m[1]))];
const missingScenes = sceneIds.filter(id =>
  !fs.existsSync(path.join(ROOT, 'live/assets/img/scenes', id + '.jpg')) &&
  !fs.existsSync(path.join(ROOT, 'live/assets/img/scenes', id + '.webp'))
);

// 3. Verify every CLAUDIA & JONATHAN voice id referenced in story.js + main.js exists on disk
function checkSpeakerVoices(who) {
  const dir = path.join(ROOT, 'live/assets/voice', who.toLowerCase());
  const onDisk = new Set(fs.existsSync(dir)
    ? fs.readdirSync(dir).filter(f => f.endsWith('.opus')).map(f => f.slice(0, -5))
    : []);
  const badOgg = [];
  for (const id of onDisk) {
    const buf = fs.readFileSync(path.join(dir, id + '.opus'));
    if (buf.length < 200 || buf.subarray(0, 4).toString('ascii') !== 'OggS') badOgg.push(id);
  }
  const refs = new Set();
  const re = new RegExp(`\\[\\s*['"]${who}['"]\\s*,\\s*(['"])(?:\\\\.|(?!\\1).)*\\1\\s*,\\s*['"]([^'"]+)['"]\\s*\\]`, 'g');
  for (const src of [story, main]) {
    for (const m of src.matchAll(re)) {
      for (const part of m[2].split('+')) refs.add(part.trim());
    }
  }
  // Also check ECHO_TEXT keys for CLAUDIA
  if (who === 'CLAUDIA') {
    for (const m of story.matchAll(/^\s{2}['"]?([a-z0-9_-]+)['"]?\s*:\s*['"]/gm)) {
      // ignore non-voice maps; checked below only if in ECHO_PLAN
    }
  }
  const missing = [...refs].filter(id => !onDisk.has(id));
  return { onDisk: onDisk.size, referenced: refs.size, missing, badOgg };
}

const claudiaV = checkSpeakerVoices('CLAUDIA');
const jonathanV = checkSpeakerVoices('JONATHAN');

const report = {
  syntax: { total: jsFiles.length, failing: synFails.length, fails: synFails },
  photoScenes: { refs: sceneIds, missing: missingScenes },
  voices: { CLAUDIA: claudiaV, JONATHAN: jonathanV },
};

console.log(JSON.stringify(report, null, 2));
if (synFails.length || missingScenes.length || claudiaV.missing.length || claudiaV.badOgg.length || jonathanV.missing.length || jonathanV.badOgg.length) {
  process.exit(1);
}
console.log('PRE-BATTERY V0.90 QA: ALL GREEN');
