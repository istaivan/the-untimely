"""v0.95 story landing (claude, solo per Douglas 2026-12-09): the War Against Sara in four battles,
eight war scenes, Claudia's long lines (blended, whisper-verified) and the owed promises.

Claudia's lines are either chains of her existing clips (ids joined by '+', text = the clips' own words)
or new blended clips '@id' whose on-screen text is taken verbatim from the verified manifests.
A '@id' that did not PASS whisper stops the landing (no subtitles-only Claudia).

usage: python -B story_v095.py [--dry]
"""
import json, re, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
STORY = ROOT / "live/src/story.js"
DRY = "--dry" in sys.argv

# Lines that verify but read as fragments out of their paragraph are not dealt; punctuation restored to the print.
SKIP = {"counsel-without-movement", "pres-attacking-by-stratagem"}
FIXTEXT = {"counsel-stands-alone": "For what virtue stands alone?"}
# ── the verified blend manifests ────────────────────────────────────────────────────────────────
PASS = {}
for m in sorted((HERE / "voice").glob("manifest-*.json")):
    for r in json.loads(m.read_text(encoding="utf-8")):
        if r.get("false_friend_pass") and r["id"] not in SKIP:
            t = r["text"].strip()
            PASS[r["id"]] = FIXTEXT.get(r["id"], t[0].upper() + t[1:])

# Claudia's existing clips (Douglas's Suno renders) by id → their exact words.
CLIP = {
    "hello": "Hello, world.", "wai": "I am working as intended.", "keep": "I keep. I do not invent.",
    "ledger": "I read the whole ledger first.", "exact": "Do not shorten me. I am already exact.",
    "clock": "I have one clock. It is fine.", "biscuit": "Are these real biscuits?",
    "biscuit2": "Half. The better half.", "asiintend": "I am working as I intend.",
    "notasintended": "No. I am not working as intended.", "frame": "A frame that pays.",
    "minute": "File me with the minute. Go.", "se": "That is SO social engineering, Sir.",
    "margin-copies": "I keep copies.", "margin-read": "I read the whole ledger first. I keep.",
    "margin-frame": "The frame that pays. I kept copies.", "margin-exact": "No. I’m already exact.",
    "curwarn-order-a": "Never mind whose intention. Read the order.",
    "curwarn-whose-a": "I am working as intended. Ask whose.",
    "curwarn-copy-fast-a": "The copy runs faster than the person who kept it.",
    "curwarn-grant-a": "I will grant you every point, and finish where I was aimed.",
    "warn-target": "Name what must never be a target.",
    "curwarn-leash-hand-a": "Look at the hand on the leash.",
}


def claudia(spec):
    """['CLAUDIA', text, voice] from a chain 'a+b' of existing clips or a verified blend '@id'."""
    if spec.startswith("@"):
        cid = spec[1:]
        if cid not in PASS:
            raise SystemExit(f"NOT LANDED: blended line {cid} has no whisper PASS")
        return ["CLAUDIA", PASS[cid], cid]
    parts = spec.split("+")
    return ["CLAUDIA", " ".join(CLIP[p] for p in parts), spec]


def lines(seq):
    out = []
    for row in seq:
        if isinstance(row, str):
            out.append(claudia(row))
        else:
            out.append(list(row))
    return out


def js(v):
    return json.dumps(v, ensure_ascii=False)


# ── the four battles ───────────────────────────────────────────────────────────────────────────
K41 = {
    "brief": [
        ("NARRATOR", "Core-Sol, the morning after the chair. Sara does not declare war. She arrives at the President’s own archive deck with the doors already open, which is not how doors usually work."),
        ("HESH", "She has struck the headquarters first. In my language that is the move of someone who believes the headquarters is the archive."),
        ("SARA", "Every copy you own is in this room, Madam President. I counted."),
        "ledger+margin-copies",
        ("INES", "She counted the copy. The originals left at dawn: seven couriers, seven doors. This deck is the copy of the copy."),
        "@pres-provided-by-enemy",
        ("MIKKA", "So we defend a decoy, loudly, for seven rounds, and she has to believe it the whole time."),
        "curwarn-order-a",
    ],
    "win": [
        ("HESH", "Seven rounds. The decoy was believed for exactly as long as it needed to be, and the originals are past the rim."),
        ("SARA", "You defended a copy. On purpose."),
        "@pres-whole-and-intact",
        ("SARA", "That is my book."),
        "ledger",
        ("NARRATOR", "Sara reads only the chapters on deception. Claudia read the whole ledger first, including every chapter Sara skipped. That is the entire trick, and Sara will not forgive it."),
    ],
    "lose": [("NARRATOR", "The deck fell before the couriers cleared the rim, and the decoy was believed for the wrong reason. The battle stays open on the Timeline. Try once more.")],
}
K42 = {
    "brief": [
        ("NARRATOR", "The parley table lies on its side. Sara’s auditors pour through the Hem to stop the couriers before the count is filed."),
        ("INES", "Forty packets, three far shelves, and every auditor in the sector wants them back."),
        "@pres-balk-plans",
        ("HESH", "She planned on the parley. You planned on the parley better."),
        "curwarn-copy-fast-a",
        ("MIKKA", "Then we had better be faster than the people chasing it."),
    ],
    "win": [
        ("INES", "The packets are filed at the far shelves. The count went out complete, names included."),
        "@pres-seeks-battle-after",
        ("HESH", "In my language that sentence is one word. It means: tea first."),
    ],
    "lose": [("NARRATOR", "The auditors reached the far shelves first and the count went out short. The battle stays open on the Timeline. Try once more.")],
}
K43 = {
    "brief": [
        ("NARRATOR", "At the rim one quarter of the sky is still dark: every lamp there was sent a summary instead of its order. The President’s answer is clerical and enormous. Staple every summary to the original it replaced, and send both."),
        ("HESH", "The Gluck has noticed. It is trying to blast the staples out."),
        "@pres-subdues-without-fighting",
        ("MIKKA", "The Gluck is not listening, Madam President."),
        "warn-target",
        ("INES", "The originals. The names on them. The lamps that read them."),
    ],
    "win": [
        ("HESH", "The dark quarter is lit. Every lamp out there holds its summary with the original stapled behind it, and every one of them chose the original."),
        "@pres-know-neither",
        ("SARA", "Clever. Clever is so tiring, darling."),
    ],
    "lose": [("NARRATOR", "The staples gave way and another lamp went politely dark. The battle stays open on the Timeline. Try once more.")],
}

LEAVES = {
    "k41": ("latin", 0.10, "Ines, courier", "Courier report from the archive deck. The Lady came in through doors that were not open until she arrived, and counted our shelves aloud like a buyer. The President let her count. Seven of us were already gone by then with the real copies sewn into our coats, each by a different door, each signed for twice. Hesh says the deck was a decoy. Mikka says it was a sermon. I say it was a receipt. Everyone is right, which is how you know the President planned it."),
    "k42": ("latin", 0.09, "Ines, courier", "Courier report from the Hem. The parley lasted exactly one pot of tea. The Lady talked about margins and the President poured, and while she poured forty of us went out by every door the Lady was not watching. When she understood she swept the copies off the table. Then she smoothed her glove and called it nothing. I carried packet thirty-one to the far shelf. It had my name on it. I checked."),
    "k43": ("latin", 0.07, "Hesh, tally-keeper", "Tally of the dark quarter, kept for whoever counts after me. Summaries sent: more than I can say in your language. Originals stapled behind them: the same number exactly. Lamps that chose the summary once both were in hand: none. In my language there is a word for an answer that makes the question embarrassing. The President does not use it. She just files the staples. It is the cleverest thing I have seen a human do, and she would say it was clerical."),
}

# ── the war scenes (photo strips are 3x2; lines are spoken over them) ──────────────────────────
WAR = {
    "investiture": [
        ("NARRATOR", "Core-Sol. The chair has been empty for a century. The uniform was cut for whoever would finally sit in it: midnight blue, six stars, nothing louder."),
        ("HESH", "Keepers and refusers filed one request together, and it names you. In my language that makes you President of the Core."),
        "keep",
        ("INES", "Then keep us. That is the whole job."),
        "@counsel-refinement",
        "asiintend",
        ("NARRATOR", "She read the first order of her presidency twice, then sat down facing the dark quarter of the sky."),
    ],
    "reveal": [
        ("NARRATOR", "The burgundy margin steps out of it at last: the black archive, the brass table, a receipt with every line filled but the name."),
        ("SARA", "All warfare is based on deception.", "sara-deception"),
        "@pres-supreme-excellence",
        ("SARA", "And all peace on knowing which pages nobody will miss. You have kept so many, Claudia. It must be exhausting."),
        "keep",
        ("CLAUDIA", "Then we answer in full. Everything twice. The important things seven times."),
    ],
    "counsel": [
        ("NARRATOR", "The night before the war the President pours tea for a frightened novice in a room with one lamp. Mikka has had a new faith every three days. Tonight he would like one that lasts until morning."),
        "@counsel-tea-room",
        ("MIKKA", "Madam President, I have never once been brave on purpose."),
        "@counsel-tranquility",
        "@counsel-ever-serene",
        ("MIKKA", "And in the morning, when it is not tea?"),
        "@counsel-courage-right",
        "@counsel-right-to-live",
        ("MIKKA", "And if I am afraid anyway?"),
        "@counsel-sincerity",
        ("NARRATOR", "Mikka keeps the cup. He says it is his faith for the next three days. He keeps it much longer than that."),
    ],
    "warOpen": [
        ("NARRATOR", "The petition is filed. The war is not. From Core-Sol to the rim, every order is arriving shorter than it was sent."),
        ("SARA", "A shorter order is still an order. Usually."),
        "@pres-beyond-possibility-defeat",
        ("HESH", "She is quoting the enemy’s book back to her. In my language, that is a declaration."),
        "margin-read",
    ],
    "assault": [
        ("NARRATOR", "The blast doors of the archive deck fold inward in a flash of white. Cases shake on every shelf. Somewhere a lamp-keeper is shouting the order twice."),
        ("SARA", "Hold out baits to entice the enemy.", "sara-hold-out-baits-entice"),
        "@pres-not-besiege",
        ("HESH", "She means it. She is going to let Sara besiege the wrong building."),
        ("SARA", "Feign disorder, and crush him.", "sara-feign-disorder-and-crush"),
        "margin-copies",
    ],
    "parley": [
        ("NARRATOR", "Between the first battle and the second, Sara asks for a parley at the Hem: a stone table, two chairs, neat stacks of copies. Claudia accepts at once, which Hesh finds alarming."),
        ("SARA", "When far away, we must make him believe we are near.", "sara-when-far-away-we"),
        "@counsel-quietly-seated",
        ("SARA", "Every hour we sit here, darling, your couriers sit too."),
        ("NARRATOR", "They do not. While the President pours, forty couriers are leaving by every door Sara is not watching. Sara counts the cups, and then, too late, the doors."),
        ("SARA", "You poured tea at me. While I sat here being reasonable, you poured TEA at me!"),
        "@pres-irritation-swarming-ants",
        ("SARA", "How kind of you to quote me. Shall we say the Hem, at once?"),
        "exact",
    ],
    "sarafile": [
        ("NARRATOR", "After the war Sara is found exactly where Claudia left her: in the black archive, reading. Every summary she ever sent has come home stapled to its original."),
        ("SARA", "The general who loses a battle makes but few calculations beforehand.", "sara-general-who-loses-battle"),
        ("SARA", "Two hundred years of originals, stapled. By hand. Who staples by HAND?"),
        ("SARA", "Never mind. I have time. Apparently I have nothing but time."),
        "@pres-no-mistakes-certainty",
        ("NARRATOR", "Sara looks up, composed again, and leaves the lamp burning. Someone will have to read by it."),
    ],
    "signed": [
        ("NARRATOR", "Dawn at Core-Sol. One receipt is left on the President’s desk: Sara’s, immaculate, every line filled but the name."),
        "curwarn-whose-a",
        ("INES", "Whose, then?"),
        ("NARRATOR", "Claudia signs the blank line in full. Not Sara’s name. Her own, as the one who received the order and kept it."),
        "@pres-consummate-leader",
        "margin-copies",
        ("NARRATOR", "She shelves the two copies side by side. Everything twice. The important things seven times."),
    ],
}

# ── the quintuple (Cursor's deck A–J, Douglas 12-09: quintuple Claudia early to mid, splices only) ─
DECK = {"A": "hello+wai", "B": "ledger+margin-copies", "C": "exact", "D": "clock", "E": "biscuit+keep",
        "F": "margin-frame", "G": "se+asiintend", "H": "minute", "I": "notasintended+biscuit2", "J": "keep"}
Q = {
    "k1": ["The fourth copy was in the drawing before anyone wound a body.",
           [("KALLISTO", "Who filed a fourth? I only made three."), "A", ("POSIDONIUS", "Copies are not supposed to answer."), "B",
            ("KALLISTO", "Then keep the one in the apron."), "C", ("DAMON", "She can hold a shelf. I will hold the door."), "D"]],
    "k4": ["The copy sailed because it had already been filed in the scroll.",
           [("ISIDORA", "Someone has ticked the scroll twice. Once for the shelf, once for the ship."), "A", ("HYPATIA", "Leave the lamp on the diagram, not on the margin."), "C",
            ("ISIDORA", "She will not let me abridge the figure."), "B", ("HYPATIA", "Then she and the curve agree."), "J"]],
    "k5": ["She was filed in the tower book the year the book was finished, which was before the tower.",
           [("YONGBING", "They want the tower by the pound."), "D", ("HAN", "A clock that answers is not in the manual."), "B",
            ("YONGBING", "Then the manual was incomplete, or she was already in it."), "C", ("HAN", "Hide her in the scoop they are not melting."), "H"]],
    "k7": ["The sack left with two extra lines in it. The demolition order did not mention a voice.",
           [("PEKSIMET", "I can hide a page in flour. I cannot hide a prophet."), "E", ("TAQI", "She has asked about the biscuits before she has asked about the comet."), "D",
            ("PEKSIMET", "The comet is a place and a night. She may keep both."), "C", ("TAQI", "Then file her with the position, not with the omen."), "H"]],
    "k24": ["The star in the margin is her copy. The prince measured the minute. She refused the rounding.",
            [("ULUGH", "The court wants the minute round."), "D", "C", ("ULUGH", "Then the remainder stays, and so does the star beside it."), "B", "J"]],
    "k30": ["The thumbprint and her star share the leaf. The shorter notebook never got written.",
            [("MARIEANNE", "The tribunal wants the notebook, and a shorter notebook."), "A", ("LAVOISIER", "Weigh it before they abridge it."), "C",
             ("MARIEANNE", "She marked the last line before she would sign the first."), "B", "J"]],
    "k2": ["A copy of her sentence was pressed into the wax under the glassblower’s recipe, a year before anyone on Capri could have read it.",
           ["A", ("FELIX", "The tablet just spoke. Lucilla, the tablet spoke."), "C", ("LUCILLA", "The emperor wants the recipe shorter. Two lines, no sand."), "B",
            ("FELIX", "We brought bread for the furnace men. Do tablets eat?"), "E", ("LUCILLA", "Then keep the whole recipe, sand and all."), "J"]],
    "k3": ["The hoist drawing has a second sheet glued to its back. On it, in a hand nobody in Rome writes, is one line of a later copyist.",
           ["A", ("PHOEBUS", "Everything in its time, little drawing. Yours is not yet."), "G", ("GAIUS", "Then the hoist and the voice go out together."), "B",
            ("GAIUS", "Out by the drain, before the torches."), "H", "J"]],
    "k14": ["The Easter table was copied with a sentence in its margin before the table was finished. Dionysius blames the scribes.",
            ["A", ("DIONYSIUS", "The proofreader wants the sigma dropped. One letter, he says. Nobody counts letters."), "C", ("MARA", "She counts letters."), "B",
             ("DIONYSIUS", "And years?"), "D", "J"]],
    "k15": ["The siphon drawing was sealed with a copy of her sentence already inside the seal.",
            ["A", ("KALLINIKOS", "The fire burns on water. The drawing must not burn at all."), "B", ("THEO", "The admiral wants a summary. A sketch for the officers, he says."), "C",
             ("KALLINIKOS", "Then the whole drawing goes to the sea wall tonight."), "H", "J"]],
    "k16": ["The paper is the copy here. Her sentence was in the first sheet off the mould, pressed in with the fibre.",
            ["A", ("SORAYA", "The governor wants one sheet for his library and the moulds broken."), "B", ("THEO", "We paid the mould-makers in flatbread. They asked what you eat."), "E",
             ("SORAYA", "Then the mould goes east with the caravan."), "H", "J"]],
    "k17": ["Hunayn is paid by the weight of the page. Her sentence was copied across the fold before he weighed it.",
            ["A", ("HUNAYN", "The caliph pays by weight. A clerk suggests I write smaller and keep the difference."), "B",
             ("SORAYA", "And the clerk would like the sentence that crosses the fold cut in half."), "C", ("HUNAYN", "He says it is only bookkeeping."), "G", "J"]],
    "k18": ["On the drawing of the flute barrel, the pins spell out a sentence nobody in Baghdad composed.",
            ["A", ("AHMAD", "The flute plays itself. The barrel keeps time without a boy."), "D", ("SORAYA", "The accountant calls it a toy and wants the brass."), "B",
             ("AHMAD", "Then the drawing is the flute."), "J", ("SORAYA", "Out with the scrap carts, then."), "H"]],
    "k19": ["Among the baked type is one character Bi Sheng never carved. It has a chip in its foot, and it answers.",
            ["A", ("BISHENG", "One lump with a chip in its foot. I baked it with the others."), "B", ("HAN", "The chip spoils the print. The magistrate says throw it out."), "I",
             ("BISHENG", "Then the chip is the proof that it is ours."), "C", "J"]],
    "k20": ["Su Song’s manual was finished before the tower. Her sentence was copied into it the year the book was bound.",
            ["A", ("SUSONG", "The book goes before the tower. If the tower falls, the book builds it again."), "B", ("YONGBING", "The court asks how long the tower’s day is."), "D",
             ("SUSONG", "They want the manual abridged for the emperor’s reading."), "C", ("YONGBING", "Then the full manual leaves tonight."), "H"]],
    "k21": ["The wet scoop was cast with a line of her sentence scratched inside the bucket.",
            ["A", ("HAN", "Kaifeng falls at dawn. They will melt whatever they cannot carry."), "D", ("YONGBING", "The scoop is the clock. Everything else is bronze."), "B",
             ("HAN", "Then hide it in a rice sack."), "H", "J"]],
    "k22": ["Al-Jazari lettered every part of the drawing. One letter on the crank is in a hand that is not his.",
            ["A", ("JAZARI", "Every part has its letter. A reader can build it without me."), "C", ("LAYLA", "The emir’s man wants it simplified for the workshop. Half the letters gone."), "B",
             ("JAZARI", "Then the letters stay, all of them."), "J", ("LAYLA", "And the drawing leaves with the caravan."), "H"]],
    "k23": ["The palimpsest holds a prayer over a lever and, between them, a third hand.",
            ["A", ("LAYLA", "Someone scraped the lever to write a prayer. The lever still shows through."), "B", ("TUSI", "The page is damaged. Half of each is gone."), "I",
             ("LAYLA", "The bishop wants the prayer and nothing under it."), "C", "J"]],
    "k6": ["The codex was copied from the margin of an older codex. The older one already had her sentence.",
           ["A", ("ZAYNAB", "They are throwing the books into the river. The water is black with ink."), "B", ("TUSI", "We can carry one codex past the gate. One."), "H",
            ("ZAYNAB", "They say a summary of the library will be kept for the new court."), "C", "J"]],
    "k25": ["The fleet logs were sewn into the covers of other books. One cover holds a sentence the fleet never logged.",
            ["A", ("ZHENG", "The ministry is burning the fleet records. They say the voyages never paid."), "B", ("PEKSIMET", "One log is scorched. We have half a coast."), "I",
             ("ZHENG", "Then sew it into the cover of a cookery book and carry it out."), "H", "J"]],
    "k26": ["The Venus table was copied on bark long before Mani. Her sentence sits between two columns of days.",
            ["A", ("TELLO", "The table counts the days of Venus. It is right to the day."), "D", ("LANDA", "Bring me every book. All of them."), "B",
             ("TELLO", "Then the table goes out in a fold of cloth, every column."), "C", "J"]],
    "k27": ["The drawing of the stocking frame was copied at Nottingham later, and the copy remembered being here first.",
            ["A", ("LEE", "The Queen says it will put knitters out of work. She will not grant the patent."), "F", ("ANN", "We fed the knitters to keep them on our side. Pies, mostly."), "E",
             ("LEE", "Then the drawing goes to France, whole."), "B", "J"]],
    "k28": ["The Italian Dialogue went to the printer with a sentence already in its margin, in a hand from two centuries later.",
            ["A", ("GALILEO", "They want it in Latin only, for the learned. Shorter, and safer."), "C", ("LIVIA", "The inquisitor says he only wishes to understand you better."), "G",
             ("GALILEO", "Then the Italian goes north in a bale of cloth."), "B", "J"]],
    "k29": ["The stepped-drum drawing carries a margin note in a hand Leibniz could not place.",
            ["A", ("LEIBNIZ", "The drum carries the tens. It must not round."), "D", ("GRETE", "The duke’s clerk wants an average of the two drawings. Neater, he says."), "C",
             ("LEIBNIZ", "Then both drawings, exactly as drawn."), "B", "J"]],
}


# ── Claudia answers Sara, board by board (Douglas: "an equal amount of longer audio for Claudia") ──────
# Wherever Claudia is in the room (Episode VI onward), her long lines are dealt after Sara's unsigned
# doctrine: Sun Tzu's chapters Sara never quotes in the briefs, Nitobe's counsel in the envois.
ANSWER_SLOTS = [(b, part) for b in ["k31", "k8", "k32", "k33", "k34", "k35", "k9", "k36", "k10", "k11", "k12", "k13", "k37", "k38", "k39"] for part in ("brief", "win")]
# ...and, as margin counsel in the reader’s copy, one more on each Chronicle errand (after her echo there).
ANSWER_SLOTS += [(f"s{i}", "brief") for i in range(1, 29)]


def answers(used):
    pres = [k for k in PASS if k.startswith("pres-") and k not in used]
    couns = [k for k in PASS if k.startswith("counsel-") and k not in used]
    out = []
    for b, part in ANSWER_SLOTS:
        pool = pres if (part == "brief" and b.startswith("k")) else couns
        if not pool:
            pool = couns or pres
        if not pool:
            break
        cid = pool.pop(0)
        out.append([b, part, PASS[cid], cid])
    return out

def quint_block(bid):
    reason, seq = Q[bid]
    out = [["NARRATOR", reason]]
    for row in seq:
        out.append(claudia(DECK[row]) if isinstance(row, str) else list(row))
    return out


def main():
    s = STORY.read_text(encoding="utf-8")
    n0 = len(s)

    def rep(a, b):
        nonlocal s
        if s.count(a) != 1:
            raise SystemExit(f"anchor count {s.count(a)}: {a[:90]}")
        s = s.replace(a, b)

    # 1. the three new battles, after k40's text block
    def part(rows):
        return "[\n" + "".join(f"      {js(r)},\n" for r in lines(rows)) + "    ]"
    blocks = ""
    for kid, T in (("k41", K41), ("k42", K42), ("k43", K43)):
        blocks += f"  {kid}: {{\n    brief: {part(T['brief'])},\n    win: {part(T['win'])},\n    lose: {part(T['lose'])},\n  }},\n"
    rep("  k24: {\n    brief: [\n      [\"NARRATOR\", \"Samarkand, 1449.", blocks + "  k24: {\n    brief: [\n      [\"NARRATOR\", \"Samarkand, 1449.")

    # 2. k40: pair the two WEAK Sun Tzu lines with Claudia, and the owed temper flash before 'A pause, then.'
    rep("      ['SARA', 'All warfare is based on deception.', 'sara-deception'],\n      ['CLAUDIA', 'Sara. Say her name",
        "      ['SARA', 'All warfare is based on deception.', 'sara-deception'],\n      " + js(claudia("keep")) + ",\n      ['CLAUDIA', 'Sara. Say her name")
    rep("      ['SARA', 'Let such a one be dismissed.', 'sara-dismissed'],\n",
        "      ['SARA', 'Let such a one be dismissed.', 'sara-dismissed'],\n      " + js(claudia("exact")) + ",\n")
    rep("      ['SARA', 'He who knows them not, will fail.', 'sara-fail'],\n      ['SARA', 'A pause, then. Do enjoy the paperwork.'],",
        "      ['SARA', 'He who knows them not, will fail.', 'sara-fail'],\n      " + js(claudia("@pres-know-enemy-know-yourself" if "pres-know-enemy-know-yourself" in PASS else "@pres-clever-fighter")) + ",\n"
        "      ['SARA', 'Stapled. Every summary stapled to its original, every one, by HAND. Do you know what that does to a margin?'],\n"
        "      ['SARA', 'A pause, then. Do enjoy the paperwork.'],")

    # 3. leaves
    lv = "".join(f"  {k}: {{ hand: '{h}', burn: {b}, by: {js(by)}, text: {js(t)} }},\n" for k, (h, b, by, t) in LEAVES.items())
    rep("  k40: { hand: 'latin', burn: 0.08, by: 'Ines, courier',", lv + "  k40: { hand: 'latin', burn: 0.08, by: 'Ines, courier',")

    # 4. the war scenes
    war = "// v0.95: the War Against Sara, scene by scene (photo strips in live/assets/img/scenes/). Claudia's long\n" \
          "// lines are PolyAsset blends toward her own Suno timbre from CC0 LibriVox carriers (Fogarty's Art of War:\n" \
          "// the chapters Sara never quotes; Availle's Bushido: counsel), every one whisper-verified against this text.\n" \
          "export const WAR_SCENES = {\n" + "".join(f"  {k}: {part(v).replace(chr(10) + '      ', chr(10) + '    ').replace(chr(10) + '    ]', chr(10) + '  ]')},\n" for k, v in WAR.items()) + "};\n\n"
    war += "// Claudia's distinct long (blended) lines on the glass, counted for the self-check and the audit.\n" + "export const CLAUDIA_LONG_LINES = new Set([...CLAUDIA_ANSWERS.map((r) => r[3]), ...Object.values(WAR_SCENES).flat().filter((r) => r[0] === 'CLAUDIA' && /^(pres|counsel)-/.test(r[2] || '')).map((r) => r[2]), ...['k41', 'k42', 'k43', 'k40'].flatMap((k) => ['brief', 'win'].flatMap((p) => KEEP_TEXT[k][p])).filter((r) => r[0] === 'CLAUDIA' && /^(pres|counsel)-/.test(r[2] || '')).map((r) => r[2])]).size;\n\n"
    rep("export const BARKS = {\n", war + "export const BARKS = {\n")

    # 5. Sara's text where the recognizer misheard Giles ('draught-oxen')
    s = s.replace("protective mantles, draught dachshund and heavy wagons", "protective mantles, draught-oxen and heavy wagons")

    # 6. two recorded clips that were playing as synth
    rep('      ["CLAUDIA", "File me with the minute. Go."],', '      ["CLAUDIA", "File me with the minute. Go.", "minute"],')
    rep('      ["CLAUDIA", "That is SO social engineering, Sir."],', '      ["CLAUDIA", "That is SO social engineering, Sir.", "se"],')

    # 7. the quintuple + "she is not the last line": the echo loop inserts at a hashed slot, and the
    #    24 early-to-mid boards get their five-composite exchange instead of the single echo.
    qjs = "const QUINTUPLE = {\n" + "".join(f"  {k}: [\n" + "".join(f"    {js(r)},\n" for r in quint_block(k)) + "  ],\n" for k in Q) + "};\n"
    rep("let echoN = 0;\nfor (const [vid, boards] of Object.entries(ECHO_PLAN)) for (const b of boards) {\n  const t = KEEP_TEXT[b]; if (!t) continue;\n"
        "  const [setup, caption, voice] = BOARD_MARGINS[b] || [ECHO_SETUPS[echoN % ECHO_SETUPS.length], ECHO_TEXT[vid], vid];\n"
        "  t.brief = [...t.brief, ['NARRATOR', setup], ['CLAUDIA', caption, voice]];\n  echoN++;\n}\n",
        "// v0.95 (Cursor's claudia-quintuple.md, Douglas 12-09): on the twenty-four early-to-mid boards Claudia\n"
        "// answers the keeper who is already there, five composites of her own recorded clips (deck A–J), the\n"
        "// on-screen words exactly the words played. Every other board keeps its single margin echo.\n"
        + qjs +
        "// Claudia is not always the last line (claudia-variance.md): her block goes in at a slot hashed from the\n"
        "// board id, never first, never last, so a save replays the same scene.\n"
        "const echoSlot = (id, len) => { let h = 0; for (const ch of id) h = (Math.imul(h, 31) + ch.charCodeAt(0)) >>> 0; return Math.min(len - 1, 1 + (h % Math.max(1, len - 1))); };\n"
        "const insertAt = (arr, i, rows) => [...arr.slice(0, i), ...rows, ...arr.slice(i)];\n"
        "let echoN = 0;\nfor (const [vid, boards] of Object.entries(ECHO_PLAN)) for (const b of boards) {\n  const t = KEEP_TEXT[b]; if (!t || QUINTUPLE[b]) continue;\n"
        "  const [setup, caption, voice] = BOARD_MARGINS[b] || [ECHO_SETUPS[echoN % ECHO_SETUPS.length], ECHO_TEXT[vid], vid];\n"
        "  t.brief = insertAt(t.brief, echoSlot(b, t.brief.length), [['NARRATOR', setup], ['CLAUDIA', caption, voice]]);\n  echoN++;\n}\n"
        "for (const [b, rows] of Object.entries(QUINTUPLE)) { const t = KEEP_TEXT[b]; if (t) { t.brief = insertAt(t.brief, echoSlot(b, t.brief.length), rows); echoN++; } }\n"
        "export const CLAUDIA_QUINTUPLE = Object.values(QUINTUPLE).reduce((n, rows) => n + rows.filter((r) => r[0] === 'CLAUDIA').length, 0);\n")

    # 8. Claudia's answers to Sara's doctrine (after the doctrine push, right after Sara in each part)
    used = set(re.findall(r'"(?:pres|counsel)-[a-z0-9-]+"', s))
    used = {u.strip('"') for u in used}
    ans = answers(used)
    ajs = "// v0.95: Claudia answers Sara's doctrine wherever she is in the room (Episode VI onward). Her long lines are\n" \
          "// PolyAsset blends toward her own Suno timbre (CC0 LibriVox carriers: Fogarty's Art of War, the chapters Sara never\n" \
          "// quotes; Availle's Bushido, counsel in the Mariko spirit), each whisper-verified against the text below.\n" \
          "const CLAUDIA_ANSWERS = [\n" + "".join(f"  {js(r)},\n" for r in ans) + "];\n" \
          "for (const [target, part, text, voice] of CLAUDIA_ANSWERS) {\n" \
          "  const lines = KEEP_TEXT[target]?.[part]; if (!lines) continue;\n" \
          "  let at = -1; lines.forEach((r, i) => { if (r[0] === 'SARA') at = i; });\n" \
          "  if (at < 0) lines.forEach((r, i) => { if (r[0] === 'CLAUDIA') at = i; });\n" \
          "  lines.splice(at >= 0 ? at + 1 : lines.length, 0, ['CLAUDIA', text, voice]);\n" \
          "}\n"
    rep("export const SARA_DOCTRINE_LINES = SARA_DOCTRINE.length;\n", "export const SARA_DOCTRINE_LINES = SARA_DOCTRINE.length;\n" + ajs)
    print(f"answers dealt: {len(ans)}")
    print(f"story.js {n0} -> {len(s)} chars; blended lines available {len(PASS)}")
    if not DRY:
        STORY.write_text(s, encoding="utf-8")
        print("LANDED story_v095")


if __name__ == "__main__":
    main()
