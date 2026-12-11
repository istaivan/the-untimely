#!/usr/bin/env python
"""THE RELIQUARY — every prior DPS game, kept as a relic (borrowed art, borrowed premise, woven lore).

Douglas, 2026-12-08: "borrow from two-thirds of them at least somehow", and build the goodies (the PDFs)
from the borrowed things too. In the world of THE UNTIMELY the Evercookies keep copies of everything,
including games; in ours these are Douglas P. Stoothoff's own earlier games. Each relic carries:
  * the game's own art (its promo title card, store icon or window icon), thumbnailed — the borrowing;
  * the game's own premise, quoted from its README / itch text where it has one — the provenance;
  * a line of lore that files it in the Chronicle (which Keeping keeps it, and why) — the weave;
  * a module stat block for the goodies (the adventure module's treasure appendix).

    python tools/make_relics.py      -> live/assets/relics/*.png + live/src/relics.js + docs/RELIQUARY.md
"""
import glob
import json
import os
import re
import sys

from PIL import Image, ImageDraw, ImageFont

for _s in ("stdout", "stderr"):
    try:
        getattr(sys, _s).reconfigure(encoding="utf-8", errors="replace")
    except Exception:  # noqa: BLE001
        pass

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHELF = os.path.dirname(ROOT)
OUT = os.path.join(ROOT, "live", "assets", "relics")
SKIP = {"_playbook_shelf", "tools", "gameplay videos", "Game Jolt Export crib sheet area", "Tricks in URLs", os.path.basename(ROOT)}

# folder -> (keeping, relic name, in-world lore, module item effect)
LORE = {
    "NoText VoiceTalent Jamference AI Game Jam Hack 3 2023-11-03": ("k1", "The Olympian Altar-Plate", "A bronze plate showing eighteen great works ringed around the Temple of Zeus at Olympia, 94th Olympiad. Kallisto used it as a cutting board. The school used it as a calendar.", "Once per day the bearer names the Olympiad of any date (no roll)."),
    "Cask of Amontillado": ("k1", "The Rhodian Amphora of Descent", "A wine jar whose stamp is a proof by descent: every cellar below it is one lemma deeper. The siege engineers used it to count tunnels.", "+1 to finding hidden passages; the wine is excellent and mathematically suspicious."),
    "Chiral Mirror latest-ver-only": ("k1", "Noether’s Mirror", "A polished bronze in which every gear turns the other way. The school checked the Visitor dial in it: a copy and its mirror must agree, or one is lying.", "Detects a forged copy on a successful check; symmetric things look smug in it."),
    "Archipelago Zero latest-ver-only": ("k1", "The Chart of Archipelago Zero", "A sea chart of islands that are not there yet. Rhodian pilots swore by it, and the islands obliged.", "The party never gets lost at sea; it only arrives early."),
    "Faithful or Fickle latest-ver-only": ("k2", "The Faithful-or-Fickle Lamp", "A gothic lamp from Tiberius’ villa that burns only for the honest. Felix carried it out under his cloak and it did not go out once.", "Glows in the presence of a lie told to an emperor."),
    "Meaty Tesseract Ham Jam February 2026": ("k2", "The Folded Cube", "A cube of the unbreakable glass that has been folded through a direction nobody can point to. It bends. It does not break. It is slightly meaty.", "Shatter-proof container; can hold one more item than it has room for."),
    "PuddleFish Saga February 2026": ("k2", "The Puddlefish Tablet", "A soft-slurry chronicle of a fish who survived in one puddle for three summers. The glassmakers’ apprentices learned patience from it.", "Advantage on waiting out a siege."),
    "AI Browser Jam 5 Torch October 2026 Damnatio Memoriae": ("k3", "The Torch of Damnatio Memoriae", "House Phoebus’ favourite game: hold the torch to a thing and the whole world forgets it, every copy, every room. The Evercookies keep one copy of it, under lock, to study the enemy.", "Cursed. Erases one copy per round; the only relic that subtracts. Keep it on a high shelf."),
    "Return To Castle Hu-Nam April 2026": ("k3", "The Roll of Feudal Ranks", "A muster roll of First-Spear Centurions and Siege-Wardens. Gaius used it to find the haulers who would run the hoist.", "Rally one hireling per day who would otherwise have been laid off."),
    "March of the 72 demons II latest ver only": ("k3", "The Seventy-Two Seals", "A Goetic march-roll of seventy-two demons. Phoebus kept it for the names; the Evercookies kept a copy to know whom he would invoke.", "Name a demon on the roll and it must wait one round before acting."),
    "Rosebud Cat Blaster 2025-06-27": ("k3", "The Catty Signet", "A legion signet ring stamped with a cat mid-blast. Vespasian found it hilarious and stamped the hoist contract with it.", "Imperial seals impressed with it are never questioned, only laughed at."),
    "Wording Well AI Jam October 2026": ("k4", "The Wording Well", "A well in the Serapeum’s courtyard into which students dropped words to hear what came back. Hypatia drew water from it the night of the riot.", "Once per night, rephrase a threat so that it no longer applies."),
    "Write This Down": ("k4", "The Password Leaf", "Eight glyphs on dark parchment: four bytes that save a whole world. It does not save. You write it down. That is the point.", "Restores the last state of the party if the password is copied exactly (one wrong glyph: a different world)."),
    "CONNECTIONS library of babel latent manifold": ("k4", "The Warpweaver’s Index", "An index to a library containing every possible book, kept in the latent dark between the stacks. Isidora used it to find the scrolls that mattered among the ones that merely existed.", "Find any book in a library in one turn; finding the right one still takes a check."),
    "Occult Penthouse latest ver only": ("k4", "The Scholar’s Great Work", "An alchemical notebook from a penthouse above the Serapeum. Hypatia annotated it in red: wrong, wrong, interesting, wrong.", "+2 to identifying nonsense."),
    "Game Off 2026 November 2026 SMB2 inspired": ("k5", "The Lost Tuesday", "A tear-off calendar page for a Tuesday that someone inevitably forgot. Yong Bing pinned it to the escapement: a clock that loses a day must still keep the hours.", "Once per week, take an extra day. Somebody else loses it."),
    "Grok Multifile Frozen Tetris": ("k5", "The Frozen Blocks", "Ice blocks stacked in the clock tower’s cistern, cut to fit the water-scoops exactly. The Jurchen tried to carry them north. They melted on the way.", "Fill any gap exactly; the gap must be rectangular."),
    "FluxWobble July 2025": ("k5", "The Shifting Maze", "A maze of jade tiles that rearranges itself on the hour. The clockmakers hid drawings in it; the factor of the Gnomon is still in there.", "Pursuers who enter it lose one round per tile."),
    "Life Of Rixlor latest-ver-only": ("k5", "The Rixlor Fire-Tactic", "A martial manual: the fire tactic, the water tactic, climbing the ladder. Old Wei read it twice and then stood very still in a doorway.", "Wardens who carry it take one less damage from fire."),
    "Bitcoin Lunar Lander Cozy AI 2D Sandbox Dec 2026": ("k6", "The Ledger of Everybody’s Money", "A tape of every currency from Gordion in 700 BC onward. The House of Wisdom kept it beside al-Khwarizmi’s algebra: the book about money next to the book about solving for it.", "Appraise anything; House Phoebus’ prices are shown as they really are."),
    "Rosebud Cat Blaster II 2025-11-02": ("k6", "The Cattier Astrolabe", "An astrolabe engraved with cats. Getting even cattier, in brass. Al-Tusi pretended not to like it.", "+1 to navigation by night."),
    "Clover Delve St Patricks Day WyrmBlaster II": ("k6", "The Hundred-Floor Clover", "A pressed four-leaf clover marking floor one hundred of a delve. Zaynab used it as a bookmark in the Archimedes.", "Reroll one failed save per day."),
    "Wyrm Blaster November 2025": ("k6", "The Wyrm Scale", "A single scale from a wyrm shot down over the Tigris. It is waterproof. The ink in the river did not get through it.", "Waterproofs one codex."),
    "Penguin Game BU-GD Game 2026-04-10": ("k7", "The Flightless Wing", "A brass wing from a penguin that learned to fly anyway, kept in Taqi al-Din’s instrument chest as a reminder that the sky is not reserved.", "Once per day, fly a short distance badly."),
    "Pac Wyrm III Opus big guns June 2026": ("k7", "The Opus Pellet", "A brass pellet from an Opus-era maze where a wyrm eats its way forward. Peksimet baked one into every barrel as a dare.", "A creature that eats it must spend its next turn chewing."),
    "Thatgamejam02 piece of music thatgamecompany November 2026": ("k7", "The Undersong", "Twenty-seven strata of a song that every tongue was born from. Sung in key, it calms the muted; Taqi al-Din hummed it while the walls came down.", "Calm one hostile crowd per day by singing in key (check)."),
    "Spiracle The Tracheal Exodus 2026-03-21": ("k7", "The Spiracle", "A breathing-tube from an insect too large to exist, preserved in spirits. The observatory used it to argue that scale has rules.", "Breathe in smoke or ink for ten minutes."),
    "Super Free AI Game Jam #2 11-14-2026": ("k8", "The Abacus Always On Patrol", "The Registrar’s abacus from the Assay Office of Cantilever: it audits whoever is holding it. Mr Babbage asked to borrow it and has not returned it.", "Detects any miscount within sight. Cannot be turned off."),
    "The Machinist's Boots": ("k8", "The Machinist’s Boots", "Hobnailed boots whose soles record every floor they have patched. Honoria wore them to the Treasury sale and they recorded Sir Ambrose’s bid.", "Repair one mechanism per day; the boots remember how."),
    "Rosebud Jazztown Citylifer": ("k8", "The JazzTown Score", "Sheet music for a city that lives in syncopation. The organ-grinder under Babbage’s window was playing it. Babbage still hates it.", "Hirelings work twice as fast while it plays; one engineer works half as fast."),
    "Rider Of The Nine Planes": ("k8", "The Rider’s Bridle", "A bridle for a mount that travels nine planes, and the music bar every later relic copies. The house’s great-grandmother relic.", "Ride between two planes once per day; bring your own soundtrack."),
    "SlapJam 3 One Button 2026-11-29": ("k9", "The Last Button", "A master-caution switch labelled ACKNOWLEDGE, from a survey tender whose every other control fused. The Loma Yard used it as the launch button. It was the only button they needed.", "When every option is gone, one remains."),
    "SPEED Micro Jam 62 2026-07-31": ("k9", "The Glacier Aid Call", "A plate from a mountain highway rescue: Artist Point to the hospital, against the clock. Ottilie kept it on her desk. Speed is a kindness.", "Double movement when carrying someone to safety."),
    "Anjin Bay Themed Horror 25 due 08-31-2026": ("k9", "The Anjin Bay Chronometer", "A voxel stopwatch with three buttons: stall, rewind, afterimage. The Accord inspectors confiscated it, then could not find it, then found it again earlier.", "Rewind one round once per Keeping."),
    "Tidal Genesis Micro Jam 058 May 2026": ("k9", "The Tidal Genesis Core", "A core sample from an exo-world where life began in the tides. The pusher-plate people kept it as a reason.", "+1 to morale for anyone who has seen another world’s sea."),
    "Supa Dupa AI Jam 2026-11-20": ("k10", "The Pointer That Returns", "An arrow that says where execution is, inside a function that calls itself and was never given a base case. Yaroslava gave the Net one, so it would always come back.", "A message sent with it always returns, eventually."),
    "The Vibe Shift - Latent Space Feb 2026": ("k10", "The Latent-Space Tuning Fork", "Struck, it shifts the vibe of a room by one dimension. Inspector Orlov found it unsettling and left early.", "Once per day, change the mood of a negotiation."),
    "DPS Cortex": ("k10", "The Cortex Lens", "An analysis lens that turns a composite picture into its parts, and since its second version, a body into its bones. The relay engineers used it to read Orlov’s face.", "Separate any composite into its components."),
    "Token Jam 5-31-2026": ("k10", "The Indomitable Squish", "A squishy token with a mind of its own. It refuses to be deleted and it refuses to be still. The Net’s first mascot.", "Cannot be destroyed, only misplaced."),
    "Epic AI MegaJam 2026-11-15": ("k11", "The Voidcut Reel", "A reel of film cut from the void: late-serial hostiles and the crew who reeled them in. Jonathan carried it to the barges with the lexicon tapes.", "+1 to evasion against anything arriving late."),
    "Vampire Hunter Galactica II Retribution": ("k11", "The Galactica Stake", "A wooden stake from a galactic vampire war. The Visitors asked what it was for. Nobody could explain without sounding rude.", "Advantage on first impressions with anything ancient."),
    "Vampire Hunter Reconquest December 2025": ("k11", "The Reconquest Banner", "A banner from a reconquest that nobody remembers losing. Hesh counted its threads: 2,359.", "Allies who see it regain one hit point."),
    "DPS Roids": ("k11", "The Rock From the Belt", "An ordinary asteroid fragment. Hesh asked how far it had travelled since it was born. Jonathan said he would work it out. Sometime.", "Thrown, it travels exactly as far as you think it should."),
    "Mini Jam 214 Machines 2026-07-05": ("k12", "The Psionic Machine Cog", "A cog from a machine that thought. Gluck kept it in his pocket for luck and talked to it. It started talking back in 2018.", "Whispers the next round’s first enemy action (it is usually right)."),
    "Imaginary Game Jam 04-2026": ("k12", "The Imaginary Relic", "A relic that does not exist, entered in the catalogue anyway so the numbering stays honest. The PROMPT summarised it as real.", "Counts as any one relic you need; disappears when examined."),
    "Mountains Micro Jam 064 09-06-2026": ("k12", "The Mountain Survey Peg", "A survey peg from a mountain that moved a centimetre while being measured. Lt. Vane kept it: proof that the map is not the territory.", "Know your altitude to the centimetre."),
    "LATE All AI Tools Allowed Jam #4 12-7-2026": ("k13", "THE BELATED", "A copy from the future: a black grapefruit in a ring of fire, with a courier’s staircase skimming it. It was found among Jonathan’s things on 7 December 2026, though it would not be made until later. Copies come from the future here. The Wrong Clock did.", "Read it, and you know how this ends. You do not know how it continues."),
}


def best_image(folder):
    d = os.path.join(SHELF, folder)
    pats = ["promo/*/*Title*ItchSize*630*", "promo/*/*_Title*.jpg", "docs/store/*Title*ItchSize*", "promo/*/*Icon*256*",
            "build/icon.png", "desktop/icon.png", "live/assets/icon.png", "live/favicon.png", "favicon.png", "*/__rosebud/rosebud-icon.png",
            "promo/*/*.jpg", "promo/*/*.png", "public/tex/icon_sheet.png", "*.png", "*.jpg"]
    for p in pats:
        hits = sorted(glob.glob(os.path.join(d, p)), key=lambda x: (-os.path.getmtime(x)))
        hits = [h for h in hits if os.path.getsize(h) > 2000 and "node_modules" not in h]
        if hits:
            return hits[0]
    return None


def premise(folder):
    d = os.path.join(SHELF, folder)
    for f in ("itch_description.txt", "docs/itch_description.txt", "README.md"):
        p = os.path.join(d, f)
        if os.path.exists(p):
            txt = open(p, encoding="utf-8", errors="replace").read()
            lines = [l.strip() for l in txt.splitlines() if l.strip() and not re.match(r"^(#|=|<|\||-{3,}|\*Regenerated|>|- \*\*|- \[)", l.strip())]
            if lines:
                s = re.sub(r"[*_`]", "", " ".join(lines[:2]))
                return s[:240]
    return ""


def title_of(folder):
    for f in ("live/index.html", "index.html", "public/index.html"):
        p = os.path.join(SHELF, folder, f)
        if os.path.exists(p):
            m = re.search(r"<title>([^<]+)</title>", open(p, encoding="utf-8", errors="replace").read())
            if m:
                return re.sub(r"\s*[—-]?\s*v?\d+(\.\d+)+.*$", "", m.group(1)).strip()
    return re.sub(r"\s+(latest.*|\d{4}-\d\d-\d\d|\d\d-\d\d-\d{4}).*$", "", folder)


def plaque(name, w=240, h=190):
    im = Image.new("RGB", (w, h), (40, 28, 16))
    d = ImageDraw.Draw(im)
    d.rectangle([6, 6, w - 7, h - 7], outline=(217, 164, 65), width=3)
    words, lines, cur = name.upper().split(), [], ""
    for wd in words:
        if len(cur) + len(wd) > 16:
            lines.append(cur.strip()); cur = ""
        cur += wd + " "
    lines.append(cur.strip())
    y = h / 2 - len(lines) * 9
    for ln in lines:
        d.text((w / 2 - len(ln) * 3, y), ln, fill=(239, 226, 192))
        y += 18
    return im


def main():
    os.makedirs(OUT, exist_ok=True)
    folders = sorted(f for f in os.listdir(SHELF) if os.path.isdir(os.path.join(SHELF, f)) and f not in SKIP and not f.startswith("."))
    relics, missing_lore = [], []
    for i, folder in enumerate(folders):
        if folder not in LORE:
            missing_lore.append(folder)
            continue
        keep, name, lore, item = LORE[folder]
        src = best_image(folder)
        slug = re.sub(r"[^a-z0-9]+", "-", folder.lower()).strip("-")[:40]
        try:
            im = Image.open(src).convert("RGB") if src else plaque(name)
        except Exception:  # noqa: BLE001
            im, src = plaque(name), None
        im.thumbnail((240, 190), Image.LANCZOS)
        canvas = Image.new("RGB", (240, 190), (20, 14, 8))
        canvas.paste(im, ((240 - im.width) // 2, (190 - im.height) // 2))
        canvas.save(os.path.join(OUT, slug + ".png"), optimize=True)
        relics.append(dict(id="R%02d" % (len(relics) + 1), keep=keep, name=name, game=title_of(folder), folder=folder,
                           img="assets/relics/%s.png" % slug, art=os.path.relpath(src, SHELF).replace("\\", "/") if src else "(plaque drawn from the title)",
                           premise=premise(folder), lore=lore, item=item))
    order = {("k%d" % n): n for n in range(1, 14)}
    relics.sort(key=lambda r: (order[r["keep"]], r["id"]))
    for n, r in enumerate(relics, 1):
        r["id"] = "R%02d" % n
    with open(os.path.join(ROOT, "live", "src", "relics.js"), "w", encoding="utf-8", newline="\n") as f:
        f.write("// Generated by tools/make_relics.py — THE RELIQUARY: every prior DPS game, kept as a relic.\n")
        f.write("// Art and premises are Douglas P. Stoothoff's own earlier games (Transmedia Jam #1 allows pre-existing work).\n")
        f.write("export const RELICS = " + json.dumps(relics, ensure_ascii=False, indent=1) + ";\n")
        f.write("export const PRIOR_GAMES = %d;\n" % len(folders))
    lines = ["# THE RELIQUARY — %d relics from %d prior DPS games" % (len(relics), len(folders)), "",
             "Generated by `tools/make_relics.py`. Each relic borrows a prior game's own art and premise and files it in",
             "the Chronicle. Two-thirds was the floor Douglas set (%d); this is %d of %d (%.0f%%)." % (-(-len(folders) * 2 // 3), len(relics), len(folders), 100 * len(relics) / max(1, len(folders))), "",
             "| id | Keeping | relic | from the game | art borrowed | lore |", "|---|---|---|---|---|---|"]
    for r in relics:
        lines.append("| %s | %s | %s | %s | `%s` | %s |" % (r["id"], r["keep"], r["name"], r["game"], r["art"], r["lore"]))
    with open(os.path.join(ROOT, "docs", "RELIQUARY.md"), "w", encoding="utf-8", newline="\n") as f:
        f.write("\n".join(lines) + "\n")
    print("RELIQUARY %d relics from %d prior games (%.0f%%; floor two-thirds = %d)" % (len(relics), len(folders), 100 * len(relics) / max(1, len(folders)), -(-len(folders) * 2 // 3)))
    if missing_lore:
        print("  no lore yet for:", "; ".join(missing_lore))
    if len(relics) * 3 < len(folders) * 2:
        sys.exit("RELIQUARY: below two-thirds")


if __name__ == "__main__":
    main()
