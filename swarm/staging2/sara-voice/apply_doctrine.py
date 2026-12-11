"""Insert the SARA_DOCTRINE table into live/src/story.js (one anchored insert)."""
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
story = ROOT / "live/src/story.js"
t = story.read_text(encoding="utf-8")
anchor = "export const CLAUDIA_WARNINGS = WARNINGS_02.length + WARNING_ALTS_02.length + WARNINGS_03.length;"
assert t.count(anchor) == 1 and "SARA_DOCTRINE" not in t
rows = (HERE / "doctrine_rows.js").read_text(encoding="utf-8").rstrip()
block = anchor + """

// Sara's doctrine, unsigned: exact sentences from the CC0 Fogarty reading of
// The Art of War (tr. Giles), timbrally blended toward the CC0 Wittkower
// Epictetus at the fixtures' law (PolyAsset voiceblend). Every line's audio
// was whisper-verified word-for-word against the text below before landing;
// manifest + verify evidence in swarm/staging2/sara-voice/. Dealt across the
// Keepings in chapter order: her pressure is heard long before she is named.
const SARA_DOCTRINE = [
""" + rows + """
];
for (const [target, part, text, voice] of SARA_DOCTRINE) {
  const lines = KEEP_TEXT[target]?.[part];
  if (lines) lines.push(['SARA', text, voice]);
}
export const SARA_DOCTRINE_LINES = SARA_DOCTRINE.length;"""
story.write_text(t.replace(anchor, block), encoding="utf-8")
print("story.js patched")
