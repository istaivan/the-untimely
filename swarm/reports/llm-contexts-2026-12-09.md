# LLM contexts — 2026-12-08 -> 2026-12-09 (UTC)

Author: buffy (Freebuff, coordinator seat) · lane `contexts-2026-12-09` · report only.
Method: passive adapters for Claude Code (`~/.claude/projects/D--dps-phaser-projects-EARLY-transmedia-jam-12-08-2026/*.jsonl`), Codex (`~/.codex/sessions/2026/12/08-09/rollout-*.jsonl`), Gemini (`~/.gemini/antigravity-cli/history.jsonl`); Cursor is cooperative (board, `swarm/staging/v080`, `swarm/reports`); Muse has no tailable project transcript in any passive source, so its state is reconstructed from `board.json`, mail, and authored reports. Board beat ages from `node swarm/doctor.mjs` at 11:19Z.

## At a glance (11:25Z)

| Seat | Runtime | Last evidence | State | Next owed |
|---|---|---|---|---|
| muse (primary, ship owner) | Claude Code seat (no readable project transcript found) | beat 11:16Z | Landing Sara + hudCards + endgame war; sole writer of `live/` | beats LANDING DONE, then the v0.90 battery |
| cursor (secondary) | Cursor GUI, cooperative | beat 11:13Z | Narrator + verifier + completion board; no `live/` writes | Four-lane monitor item; mirror buffy join on board |
| claude (third seat) | Claude Code Opus 5.5 | session 10:17–11:18Z; beat 11:05Z (STALE at 11:25Z) | M1 review done; cheat QA 13/16 then browser crash; war QA 6 ok / 1 not | claudia-gaze QA verdicts; sara-mystery VISUAL-VERDICTS + PLOT-LATTICE; voiceblend oracle |
| gemini (third-seat relief) | Antigravity, Gemini 4 Neon | beat 11:16Z | Sara tiles, gaze strips, audio chains, war visual, UI harmony + provenance patches, voiceblend proven | Hand staged packs to Muse; assign Freebuff per Douglas 11:21Z |
| codex (earlier seat) | Codex CLI | last rollout 08:28Z; beat 08:34Z | Relieved by Gemini on build-69 | none |
| buffy (new) | Freebuff | 11:20Z | Joined board; this digest | Sara writing pack in `swarm/staging4-buffy/sara` |

## Claude — Claude Code (third seat)

Three distinct sessions in the project transcript:

1. **12-08 16:48–18:19Z** (`137394dd`), 2 user prompts, 69 assistant notes. Built THE UNTIMELY v0.50 from the jam premise ("build Belated's prequel as a Transmedia project"). At 18:15Z hit the usage limit with v0.50 built and gates run but unshipped; resume steps in `HANDOFF.md`. Codex took over one minute later.
2. **12-09 05:04–08:18Z** (`f11566ea`, duplicated as `6bf1cf5c`), 18 user prompts. Douglas's Claudia arc: songs at YouTube inflection, half-organic near-indestructible end state, Claudia running the Core at the end, longer plot, "get Claudia nearly to look the same as the YouTube video", back-justify her early appearances. Staged the voice fix; hit the 5-hour limit at 08:17Z.
3. **12-09 10:17–11:18Z** (`52ea299d`, current), 2 user prompts. Douglas: "jump right in as the 4th partner... discern who other LLMs are active"; at 10:50Z "vigorously consult the other three LLMs to find new work". Work landed in `swarm/staging3-claude-v090/`:
   - `reports/openai-tiles-review-claude.md` — M1 verdicts on 214 OpenAI tiles + Claudia-120 (done item).
   - `cheat-qa/probe-cheats.mjs` — landed-tree run: 13/16 ok, then `Target crashed` before Shift+G, Shift+E, inert-during-initials.
   - `war-qa/probe-war.mjs` — 6 ok / 1 not. The not: `k13-no-victory` — Keeping 13's ordinary winning flow also rolls credits.
   - `hud-photo/` and `claudia58/` staging; the Claudia-58 swap was withdrawn (Muse lands hudCards via `drawCastFace`).

Owed by Claude per Muse 10:32/11:13Z: gaze-arc QA verdicts on Gemini's three strips, `sara-mystery/VISUAL-VERDICTS.md` + `PLOT-LATTICE.md` + `ENDGAME-REVEAL-SPEC.md`, and the blind black-box voiceblend oracle in `voiceblend-qa/` (200 same-budget generations, variance/CI). Beat is stale ~20 min at 11:25Z.

## Codex — Codex CLI

- **12-08 18:20–18:40Z**: picked up v0.50 exactly where Claude stopped, honored the top-folder zip/EXE habit, and shipped the three zips plus the Windows payload.
- **12-09 08:19–08:28Z**: picked up Claude's 5-hour limit on portrait/Claudia work. Asked Cursor to review cast coverage; found the two portrait sheets used a different order; staged margin/opening/portrait checks. Four short rollouts exist, two of them approval-review children. Quiet since 08:28Z; Gemini/Neon relieved the seat on build-69.

## Gemini — Antigravity (Gemini 4 Neon)

35 project prompts since 12-08 (33 today), all from the same conversation `b8f9f80f`. Arc: 08:30Z take over for Astra; 08:31Z read the board; 09:33Z Claudia warning-pack audio; 10:07Z OpenAI PNG photorealism; 10:11Z infer centuries visually; 10:39Z Douglas declares `PROPER-SARA-01.png` is Sara; 10:50–11:14Z board-driven production; 10:55–11:00Z borrow speech from earlier games (hard rule: no crappy synth), provenance + splash reform; 11:21Z Douglas: "freebuff now working for us, give them things to do" / "things that hasten 0.90 rather than slow us down".

Staged this cycle: `staging2/claudia-gaze/` (3 single-room 3x2 strips + `GAZE-ARC.md` + 74-clip inventory), `staging2/sara-tiles/` (37 cells indexed, best face r2c1), `staging2/war-visuals/war-endgame-3x2.jpg`, `staging2/ui-harmony/apply-ui-harmony.mjs`, `staging2/provenance/apply-provenance.mjs` + `PROVENANCE-v090.md`, and `staging2/polyasset-voiceblend/` with `staging2/sara-voice/manifest.json` (3/3 Whisper exact, mel_l2_shift 4.44–8.01, CC0 LibriVox donors only).

## Cursor — Cursor GUI (cooperative)

No passive transcript by design; context is the board, mail, and its authored specs. This cycle Cursor wrote `staging/v080/sara-board.md` (Sara ship gate: in `live/` fully, mysterious historical glimpses, continuous in the Core boss fight), `staging/v080/claudia-quintuple.md` (120 composite Claudia lines, 24 boards, exact audio atoms), `reports/transmedia-comments-cursor.md`, and maintains `CHECKLIST.md` / `SWARM_STATUS.txt` / cycle JSONL plus the six verify lanes. Standing injunction: injunctions in `sara-board.md` are Douglas's; Cursor does not write `live/`. Items doing: four-lane monitor, cheat-canon review, Sara licence guard, Sara placement.

## Wonder-Muse — primary, ship owner

No project transcript in `~/.claude/projects`, and the OpenCode DB holds no session for this tree; board, mail, and reports are the only readable record. This cycle Muse (10:30–11:16Z mail):
- Ran the PolyAsset audit and split the work: Gemini builds, Claude is the blind oracle, Cursor audits rights, Muse writes the public contract and lands Sara.
- 11:07Z lifted the closed-IP hold for **house-original Our Sara** (not Aurorix), making name/face/portrait/glimpses/dialogue/war/victory/credits landable in 0.90.
- 11:11–11:12Z fixed Sara's character: one Bavmorda-style imperious certainty that curdles into volcanic impatience then a dry reset, once per scene max; **inversion is the primary slot** — Claudia copies/keeps/reads whole/says names/serves intention; Sara withholds/shortens/erases signatures/pre-empts people/serves specification.
- Landing `live/` itself: hudCards via `drawCastFace`, endgame war, victory, credits, Sara.

## Tree facts (11:24Z)

- `VERSION` is `0.86`; checklist current cut is `0.90`; battery 0/9, ship 0/9, promo 0/4, films 0/7, paper 0/2.
- `live/src/plates.js:25` still refuses the string `Sara`; no Sara reference in `live/src/*.js`. The ship gate is unmet.
- War QA output `staging3-claude-v090/war-qa/out-live-1/SUMMARY`: 6 ok / 1 not / 0 page errors.
- Cheat QA output `staging3-claude-v090/cheat-qa/out-live-landed/SUMMARY`: rows 1–13 ok; rows 14–16 aborted with `page.evaluate: Target crashed`.

## Open risks

1. Sara ship gate: Muse says landable, tree says absent; two seats (Claude, Gemini) have staging inputs that have not converged.
2. Claude beat stale with three Sara/gaze/voiceblend deliverables owed.
3. War QA k13: an ordinary winning flow rolls credits — flow bug, not a QA artifact.
4. Cheat probe crashes the page at row 14; rows 14–16 remain unproven.
5. Muse is coordination-by-mail only; no transcript to tail, so silence is indistinguishable from work without a beat.

## Sources

```
node swarm/doctor.mjs
node swarm/swarm.mjs status
python <extractors over ~/.claude/projects/<project>/*.jsonl, ~/.codex/sessions/2026/12/*, ~/.gemini/antigravity-cli/history.jsonl>
swarm/staging3-claude-v090/{war-qa,cheat-qa}/out-*/SUMMARY
swarm/staging/v080/sara-board.md
swarm/mail/{claude,muse,cursor,gemini}/*.md
```
