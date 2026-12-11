// Mechanical landing script for v0.90 Asset Origins & Provenance in HOW THIS WAS MADE
// (live/src/story.js -> MADE) and ROADMAP.md.
// Staged by Gemini 4 Neon (seat gemini, build-69) per Douglas 02:58 local directive.
// Run by primary (muse) from repo root:
//   node swarm/staging2/provenance/apply-provenance.mjs [--dry-run]
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const dryRun = process.argv.includes('--dry-run');
const ROOT = path.resolve(import.meta.dirname, '../../..');
const HERE = import.meta.dirname;

const storyPath = path.join(ROOT, 'live/src/story.js');
const roadmapPath = path.join(ROOT, 'ROADMAP.md');

let story = fs.readFileSync(storyPath, 'utf8');
let roadmap = fs.readFileSync(roadmapPath, 'utf8');

// 1. Replace MADE array in live/src/story.js cleanly
const madeStart = '// HOW THIS WAS MADE (splash pages); the LINE COUNT page is appended by ui.js from linecount.js.\nexport const MADE = [';
const madeEnd = '\n];';
const sIdx = story.indexOf(madeStart);
if (sIdx < 0) throw new Error('MADE start anchor not found in live/src/story.js');
const eIdx = story.indexOf(madeEnd, sIdx);
if (eIdx < 0) throw new Error('MADE end anchor not found in live/src/story.js');

const newMade = `// HOW THIS WAS MADE (splash pages); the LINE COUNT page is appended by ui.js from linecount.js.
export const MADE = [
  ['THE UNTIMELY', 'A prequel to THE BELATED (All Tools Allowed #4, theme LATE), made for Transmedia Jam #1, theme HUMANS VERSUS AI. Game, PDFs, Historical Files films, and music form one story across media: the game is the spine; the PDFs are recovered pages from inside the world; the films are its archival drawer; the songs are what the world sounds like.'],
  ['THE PIPELINE', 'JavaScript and Phaser 4.2.1 in the browser; seven kernels in seven other languages (C, Zig, WebAssembly text, Go, AssemblyScript, D, Odin) compiled to Wasm by polyitch, each checked against a JavaScript twin; the C kernel (THE WRONG CLOCK) also compiled natively by Unreal Build Tool into a UE5 module; house file formats (STL, QOI, DXF) decoded in the page by polyasset; an Electron wrap for Windows.'],
  ['ASSET ORIGINS (JAM PROVENANCE)', 'Every asset in this build has a clear, documented origin. (1) STORY, DESIGN & LYRICS: Douglas P. Stoothoff’s original premise, world bible, and lyric notebooks (MysticAdventure Texts). (2) MUSIC & SONGS: 100% Douglas P. Stoothoff’s own originals (The Legend of Jonathan Evercookie, Then Hear It From The Universe, Pause The Rocks) plus public-domain compositions from community MIDI archives, credited per track — no AI-generated music. (3) SPOKEN VOICES: Claudia and Jonathan are Douglas P. Stoothoff’s own Suno vocal renders of his scripts (sliced and Whisper-verified); any public-domain human speech backfills come from CC0 LibriVox recordings (D.E. Wittkower, Moira Fogarty, Paul Sze); any prior-game voice borrowings come from Douglas’s own prior DPS jam games, never robotic TTS; all remaining cues are wordless browser synth. (4) PHOTOREAL ART & PORTRAITS: 91-cast photoreal portrait atlas, OpenAI photographic era/action sheets supplied by Douglas, single-room 3x2 Claudia gaze-arc cinema storyboards, and the Episode IX war and victory/credits strips — all generated or curated specifically for this build, with zero closed-IP likenesses shipped. (5) PRIOR DPS GAMES (THE STEMMA): Borrowed engine pieces and all 47 Reliquary artifacts come from Douglas’s own earlier games, logged in docs/BORROWED.md and docs/RELIQUARY.md.'],
  ['CLAUDIA, AND WHY SHE IS HERE', 'Claudia is an open character by anabology (claudia.gallery). Her terms invite anyone to make games with her, commercial or not, without asking, and to use the images on her site as material. A credit is appreciated, so: Claudia by anabology. She is fan work about Claude, not affiliated with or endorsed by Anthropic, and nothing here presents her as official. Her look keeps her canon across every portrait and cinema strip: adult, black blunt bob, one clay-orange streak, one gold star clip. Her spoken lines are Douglas Stoothoff’s own renders of his scripts, not a copy of any other maker’s audio. Other makers’ videos of her, such as Working as Intended by Telosapien, were watched only to learn how people style her, and no frame or clip of theirs is in the game.'],
  ['THE RELAY (WHO BUILT WHAT, BY VERSION)', 'Built across five AI runners directed by Douglas P. Stoothoff. v0.50: Claude Code raised the first copy and stopped at its limit; Codex (GPT-6.2 Astra) proved the Hall, typeset the 6 PDFs, filmed the playthrough + Arrival + 6, and hit its limit as v0.50 compressed (its detached ship finished 9/9); Cursor (Grok 4.7) built the swarm board and verified hashes. v0.55–v0.70: Muse Wonder took primary, rendered the other 6 Historical Files, built the 21 Chronicle Episodes, second boards, and flight cutscenes, with Cursor staging copy and verifying every cut. v0.71: Codex/Astra briefly returned to ship the live MIDI spectrum before hitting its limit again; Muse Wonder resumed primary. v0.80–v0.85: Muse Wonder tripled the game to 9 episodes (39 Keepings) and installed Claudia + Jonathan voices; Cursor timed voice masters; Claude Code (Opus 5.5) joined as third seat, built portraits.js, talkinghead.js, photoscene.js, the B1 voice fix, and designed the annotated-Chronicle margin notes before hitting its 5-hour limit. v0.86: Muse Wonder fixed the LOST-box lock and shipped B1 + 57 Claudia echoes; Codex/Astra relieved Claude to splice the 6 margin composites and recut the Nottingham strip before hitting its 5-hour limit rapidly; Cursor verified 5/5. v0.90 (four seats live): Muse Wonder landed k40 endgame war, victory/credits, speech fixes, and cheat keys; Gemini 4 Neon relieved Astra to finish the margin pack, complete the 91-cast photoreal atlas, seam-slice the OpenAI sheets, mine MysticAdventure Texts + CC0 LibriVox speech, and generate the Claudia gaze-arc and war/victory cinema strips; Claude Opus 5.5 returned after reset for visual QA + cheat/war probes; Cursor guarded canon and rebuilt the v0.90 promo deck (4/4) and all 7 Historical Files.'],
  ['THE BOARD', 'The runners share one tree through the swarm board: lanes with one writer per path, a mailbox of files no compaction can eat, and heartbeats. Every claim in each ship receipt is independently re-read by a second runner who did not build it. Keep two copies and a lost one regenerates — the evercookie rule, applied to its makers.'],
];`;

story = story.slice(0, sIdx) + newMade + story.slice(eIdx + madeEnd.length);

// Validate syntax of transformed story.js
const tmpStory = path.join(HERE, '_check_story.mjs');
try {
  fs.writeFileSync(tmpStory, story);
  execFileSync(process.execPath, ['--check', tmpStory], { stdio: 'inherit' });
} finally {
  if (fs.existsSync(tmpStory)) fs.unlinkSync(tmpStory);
}

// 2. Append / update Asset Provenance section in ROADMAP.md (idempotent)
const provMarker = '## Asset Provenance & Origins (v0.90 — Jam Runner Reference)';
const provBlock = `
${provMarker}

For Transmedia Jam #1 judges and runners, every asset class in **THE UNTIMELY** is accounted for below (mirrored in-game on the **HOW THIS WAS MADE** splash):

| Asset Class | Origin & Creator | Licence / Terms | Where It Lives |
|---|---|---|---|
| **Premise, Story, Dialogue & Lyric Notebooks** | Douglas P. Stoothoff (original scripts + *MysticAdventure Texts* lyric notebooks) | © 2026 Douglas P. Stoothoff | \`live/src/story.js\`, \`docs/STORY.md\`, \`live/src/accents.js\` |
| **Songs & Original Music** | Douglas P. Stoothoff (*The Legend of Jonathan Evercookie*, *Then Hear It From The Universe*, *Pause The Rocks*). **No AI-generated music.** | © 2026 Douglas P. Stoothoff | \`live/assets/music/\`, \`docs/MUSIC_SELECTION.md\` |
| **Classical & Period MIDIs** | Public-domain compositions from community MIDI archives, credited per track | Public Domain | \`live/assets/midi/\`, \`live/src/mididb.js\` |
| **Spoken Voices (Claudia & Jonathan)** | Douglas P. Stoothoff’s own Suno vocal renders of his scripts (packs 01–03 + Jonathan pack), sliced & Whisper-verified | © 2026 Douglas P. Stoothoff | \`live/assets/voice/claudia/\`, \`live/assets/voice/jonathan/\` |
| **Spoken Voices (PD Human Speech Backfills)** | Pre-existing non-synthesized human speech from LibriVox (D.E. Wittkower, Moira Fogarty, Paul Sze), exact source URLs logged | CC0 1.0 Public Domain | \`swarm/staging2/pd-voice/neon-i-iv.md\` (and landed \`live/assets/voice/\`) |
| **Spoken Voices (Prior DPS Games)** | Optional non-synth human speech borrowed strictly from Douglas’s own prior DPS jam games (e.g. *NoText VoiceTalent Jamference*), gender-matched, never robotic TTS | © Douglas P. Stoothoff (Stemma) | Logged in \`live/src/borrowed.js\` & \`docs/BORROWED.md\` |
| **Claudia Character & Reference Stills** | Open character **Claudia** by anabology (\`claudia.gallery\`); fan work about Claude, not affiliated with Anthropic | Open Character terms (commercial/non-commercial allowed, credit given) | \`assets_src/claudia/\`, \`live/assets/img/\` |
| **Photoreal Portraits & Cinema Storyboards** | 91-cast photoreal portrait atlas (\`portraits-photo.webp\`), Douglas’s OpenAI photoreal era/action sheets (\`PROPER-CLAUDIA\`, \`NEAR-CLAUDIA\`, \`PROPER-MALES\`), 3×2 Claudia gaze-arc strips, and Episode IX shipped-safe war/victory strips. **Zero closed-IP likenesses shipped.** | Created/curated for this build; permission-gated nemesis basis held in staging only | \`live/assets/tex/portraits-photo.webp\`, \`live/assets/img/scenes/\` |
| **Borrowed Engine & 47 Prior DPS Games** | Stemma codicum + **The Reliquary** (art, premise, lore, stat blocks from all 47 prior DPS Phaser games) | © Douglas P. Stoothoff (jam allows adapted prior projects) | \`live/src/borrowed.js\`, \`live/src/relics.js\`, \`docs/BORROWED.md\`, \`docs/RELIQUARY.md\` |
| **PDF Goodies & Historical Files Films** | Generated from the game’s own story data, art, and music (6 PDFs + 7 archival films + playthrough) | © 2026 Douglas P. Stoothoff | \`goodies/v0.90/\`, \`promo/v0.90/\` |
| **Code & Polyglot Kernels** | Written by Douglas P. Stoothoff with the multi-LLM relay (Claude Code Opus 5.5, Codex/Astra, Cursor, Muse Wonder, Gemini 4 Neon) | © 2026 Douglas P. Stoothoff | \`live/src/\`, \`tools/\`, \`zig/\`, \`wat/\`, \`go/\`, \`assembly/\`, \`d/\`, \`odin/\`, \`ue5/\` |

### AI Relay Ledger — Who Came, Went, and Built What (v0.50 → v0.90)

| Version(s) | Active AI Seats | Handoffs / Limits | Concrete Deliverables |
|---|---|---|---|
| **v0.50** | Claude Code → Codex (GPT-6.2 Astra) + Cursor (Grok 4.7) | Claude hit limit before Hall proof; Astra hit limit during Windows zip compression (detached ship finished 9/9) | Initial 13-Keeping build, 7 Wasm kernels + UE5 C99 module, Reliquary (47 games), 6 PDFs, playthrough + *Arrival + 6*, swarm board + hash verify |
| **v0.55 – v0.70** | Muse Wonder (primary) + Cursor (secondary) | Muse succeeded Astra as primary ship owner | Remaining 6 Historical Files, Wider Chronicle (21 Chronicle Episodes, Unlit, Commonplace Book, STL ×5), 7 second boards, 10 PD leaves, flight cutscenes, triple receipt verify |
| **v0.71** | Codex (GPT-6.2 Astra) + Cursor → Muse Wonder | Astra briefly relieved during power-outage gap, then hit limit again; Muse resumed primary | Live MIDI cabinet spectrum in music bar + 5/5 receipt verify |
| **v0.80 – v0.85** | Muse Wonder (primary) + Cursor (secondary) + Claude Code (Opus 5.5, third seat) | Claude joined as third builder, then hit 5-hour limit at 00:17 | 9-episode tripling (39 Keepings), Claudia & Jonathan Suno voices, \`portraits.js\` / \`talkinghead.js\` / \`photoscene.js\` / \`bands.py\`, B1 voice hotfix, annotated-Chronicle margin design |
| **v0.86** | Muse Wonder (primary) + Cursor (secondary) + Codex (Astra, relief) | Astra relieved Claude on \`build-69\`, hit 5-hour limit rapidly at 00:28 | LOST-box lock fix, B1 voice hotfix landed, 57 Claudia echoes + 3 glimpses, 6 composite margin clips + Nottingham strip staged, 5/5 verify |
| **v0.90** | Muse Wonder (primary) + Cursor (secondary) + Gemini 4 Neon (relief on \`build-69\`) + Claude Code (Opus 5.5, returned at 02:00 reset) | Neon relieved Astra; Claude rejoined as fourth seat for QA & probes | Speech stop/chain/dwell fix, \`k40\` endgame war + victory + credits, cheat keys + \`probe-cheats.mjs\`, 91-cast photoreal atlas, 4 OpenAI collages seam-sliced, 3 single-room Claudia gaze-arc 3×2 strips, shipped-safe war/victory strips, *MysticAdventure Texts* Ep I–IV + 6 CC0 LibriVox human speech clips, refreshed promo deck (4/4) & all 7 Historical Files |
`;

if (!roadmap.includes(provMarker)) {
  const target = '## The stemma (what was borrowed, and how)';
  if (roadmap.includes(target)) {
    roadmap = roadmap.replace(target, provBlock.trim() + '\n\n' + target);
  } else {
    roadmap = roadmap.trimEnd() + '\n' + provBlock;
  }
}

if (dryRun) {
  console.log('DRY-RUN OK: live/src/story.js MADE splash syntax verified + ROADMAP.md provenance section ready.');
  process.exit(0);
}

fs.writeFileSync(storyPath, story);
fs.writeFileSync(roadmapPath, roadmap);
console.log('APPLIED v0.90 Asset Origins & Provenance to live/src/story.js (MADE) and ROADMAP.md');
