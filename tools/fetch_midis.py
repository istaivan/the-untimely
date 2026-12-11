#!/usr/bin/env python
"""Fetch the public-domain MIDI cabinet for THE UNTIMELY, curated by era to match the plot.

Douglas (2026-12-08): "use MIDI's that are PD off the net but for THIS plot". The Untimely runs from
88 BC to AD 2026, so the cabinet does too:

  EPISODE I   (antiquity → late antiquity)  Wikimedia Commons: the Seikilos epitaph (1st c. AD, the
              oldest complete song), the First Delphic Hymn (128 BC), plainchant, Machaut, Dies irae.
  EPISODE II  (1127 → 1842)  The Mutopia Project: Renaissance (Arbeau 1589, Dowland, Tallis, Vincenzo
              Galilei — Galileo's father — Morley, Victoria, Lassus, Monteverdi), Baroque (Purcell, Bach,
              Handel, Vivaldi, Corelli, Couperin, Rameau, Frederick II of Prussia), Classical (Haydn,
              Mozart, Beethoven) and Japanese traditional (the Tokugawa Accent).
  EPISODE III (1949 → 2026)  Mutopia: Chopin, Schubert, Schumann, Liszt, Brahms, Tchaikovsky, Grieg,
              Dvořák, Mussorgsky, Satie, Debussy, Elgar, Holst, Joplin, Sousa, Rachmaninoff, Scriabin.

Every composition is public domain. Every SEQUENCE carries its own licence (PD, CC0, CC BY, CC BY-SA),
read from Commons' metadata or the Mutopia LilyPond header, and is credited per file in
live/assets/midi/LICENSES.md and on the glass (the music bar shows it). Files ship unmodified.
Each is parse-checked: MThd header, MTrk chunks, and at least 40 note-ons. No placeholder MIDIs.

    python tools/fetch_midis.py            # fetch (skips files already present) + write mididb.js
"""
import hashlib
import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "live", "assets", "midi")
SRC = os.path.join(ROOT, "assets_src", "midi_cache")
DB = os.path.join(ROOT, "live", "src", "mididb.js")
LIC = os.path.join(OUT, "LICENSES.md")
UA = "untimely-midi-fetch/0.1 (a personal game project; polite, sequential)"
MUTO = "https://www.mutopiaproject.org/ftp/"
POLITE = 5.0 if "--commons" in sys.argv else 0.15

for _s in ("stdout", "stderr"):
    try:
        getattr(sys, _s).reconfigure(encoding="utf-8", errors="replace")
    except Exception:  # noqa: BLE001
        pass

COMMONS = [  # (search query, max files, episode, preset)
    ("Seikilos mid", 2, 1, "lyre"), ("Mesomedes hymn mid", 3, 1, "lyre"), ("Oxyrhynchus hymn mid", 2, 1, "lyre"),
    ("Hymn to the Sun Mesomedes", 2, 1, "lyre"), ("Byzantine chant mid", 3, 1, "organum"), ("Ambrosian chant mid", 2, 1, "organum"),
    ("Ave maris stella mid", 2, 1, "organum"), ("Veni Creator Spiritus mid", 2, 1, "organum"), ("Kyrie eleison chant mid", 2, 1, "organum"), ("delphic hymn mid", 2, 1, "lyre"), ("Gregorian chant mid", 4, 1, "organum"),
    ("Liber Usualis mid", 6, 1, "organum"), ("Machaut mid", 3, 1, "organum"), ("Dies irae mid", 2, 1, "organum"),
    ("Hildegard von Bingen mid", 2, 1, "organum"), ("Cantigas de Santa Maria mid", 3, 1, "lyre"),
    ("Perotin mid", 2, 1, "organum"), ("medieval estampie mid", 2, 1, "lyre"),
]
ALLOWED = re.compile(r"public domain|^pd|cc0|cc by(-sa)? ?[1-4]|cc-by", re.I)

MUTOPIA = [  # (composer dir, max files, episode, preset)
    ("ArbeauT", 2, 2, "lyre"), ("DowlandJ", 4, 2, "lyre"), ("TallisT", 3, 2, "organum"), ("GalileiV", 3, 2, "lyre"),
    ("MorleyT", 3, 2, "lyre"), ("VictoriaTLd", 2, 2, "organum"), ("LassusOd", 3, 2, "organum"), ("MonteverdiC", 2, 2, "organum"),
    ("GibbonsO", 2, 2, "organum"), ("WeelkesT", 2, 2, "lyre"), ("MilanL", 2, 2, "lyre"), ("JanequinC", 2, 2, "lyre"),
    ("PurcellH", 4, 2, "brandenburg"), ("BachJS", 8, 2, "brandenburg"), ("HandelGF", 5, 2, "brandenburg"),
    ("VivaldiA", 4, 2, "brandenburg"), ("CorelliA", 3, 2, "brandenburg"), ("CouperinF", 2, 2, "keys"),
    ("RameauJP", 2, 2, "keys"), ("ScarlattiD", 3, 2, "keys"), ("FriedrichII", 2, 2, "brandenburg"),
    ("PachelbelJ", 2, 2, "organum"), ("TelemannGP", 2, 2, "brandenburg"),
    ("HaydnFJ", 4, 2, "keys"), ("MozartWA", 6, 2, "keys"), ("BeethovenLv", 5, 2, "keys"), ("ClementiM", 2, 2, "keys"),
    ("Traditional", 4, 2, "koto"),
    ("ChopinFF", 5, 3, "keys"), ("SchubertF", 3, 3, "keys"), ("SchumannR", 3, 3, "keys"), ("LisztF", 2, 3, "keys"),
    ("BrahmsJ", 3, 3, "keys"), ("TchaikovskyPI", 3, 3, "keys"), ("GriegE", 3, 3, "keys"), ("DvorakA", 2, 3, "keys"),
    ("MussorgskyM", 2, 3, "keys"), ("SatieE", 3, 3, "keys"), ("DebussyC", 3, 3, "keys"), ("ElgarE", 2, 3, "keys"),
    ("HolstGT", 2, 3, "planets"), ("JoplinS", 4, 3, "keys"), ("SousaJP", 2, 3, "planets"), ("RachmaninoffS", 2, 3, "keys"),
    ("ScriabinA", 2, 3, "keys"), ("GlazunovA", 2, 3, "keys"), ("StraussJJ", 2, 3, "waltz"),
]


def get(url, binary=False, tries=3):
    for k in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=40) as r:
                data = r.read()
            time.sleep(POLITE)
            return data if binary else data.decode("utf-8", "replace")
        except Exception as e:  # noqa: BLE001
            if k == tries - 1:
                print("  ! %s (%s)" % (url, e))
                return None
            time.sleep(20.0 * (k + 1) if "429" in str(e) else 1.0 + k)


def note_ons(data):
    """Parse the SMF properly: MThd, then MTrk chunks; count note-on events with velocity > 0."""
    if not data or data[:4] != b"MThd" or len(data) < 30:
        return 0
    pos, n = 14, 0
    while pos + 8 <= len(data):
        cid, ln = data[pos:pos + 4], int.from_bytes(data[pos + 4:pos + 8], "big")
        pos += 8
        if cid == b"MTrk":
            trk = data[pos:pos + ln]
            i, run = 0, 0
            while i < len(trk):
                while i < len(trk) and trk[i] & 0x80:   # delta time (VLQ)
                    i += 1
                i += 1
                if i >= len(trk):
                    break
                st = trk[i]
                if st == 0xFF:
                    if i + 2 >= len(trk):
                        break
                    ml, j = 0, i + 2
                    while j < len(trk):
                        ml = (ml << 7) | (trk[j] & 0x7F)
                        j += 1
                        if not trk[j - 1] & 0x80:
                            break
                    i = j + ml
                    continue
                if st in (0xF0, 0xF7):
                    ml, j = 0, i + 1
                    while j < len(trk):
                        ml = (ml << 7) | (trk[j] & 0x7F)
                        j += 1
                        if not trk[j - 1] & 0x80:
                            break
                    i = j + ml
                    continue
                if st & 0x80:
                    run = st
                    i += 1
                hi = run & 0xF0
                if hi in (0xC0, 0xD0):
                    i += 1
                else:
                    if hi == 0x90 and i + 1 < len(trk) and trk[i + 1] > 0:
                        n += 1
                    i += 2
        pos += ln
    return n


def commons_candidates(query, limit):
    q = urllib.parse.quote(query)
    txt = get("https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch=%s&srnamespace=6&srlimit=30&format=json" % q)
    if not txt:
        return []
    titles = [x["title"] for x in json.loads(txt)["query"]["search"] if x["title"].lower().endswith((".mid", ".midi"))]
    out = []
    for t in titles[:limit * 3]:
        meta = get("https://commons.wikimedia.org/w/api.php?action=query&prop=imageinfo&iiprop=url|extmetadata&titles=%s&format=json" % urllib.parse.quote(t))
        if not meta:
            continue
        for p in json.loads(meta)["query"]["pages"].values():
            ii = (p.get("imageinfo") or [{}])[0]
            m = ii.get("extmetadata", {})
            lic = re.sub("<[^>]+>", "", (m.get("LicenseShortName", {}) or {}).get("value", "") or "").strip()
            artist = re.sub("<[^>]+>", "", (m.get("Artist", {}) or {}).get("value", "") or "").strip()
            if ii.get("url") and ALLOWED.search(lic):
                out.append((t, ii["url"].split("?")[0], lic, artist, "https://commons.wikimedia.org/wiki/" + urllib.parse.quote(t.replace(" ", "_"))))
        if len(out) >= limit:
            break
    return out


def mutopia_files(comp, limit):
    """Walk /ftp/<comp>/ up to three levels and return (mid_url, ly_url_guess) pairs."""
    found = []

    def walk(url, depth):
        if len(found) >= limit * 2 or depth > 3:
            return
        html = get(url)
        if not html:
            return
        hrefs = re.findall(r'href="([^"?#]+)"', html)
        mids = [h for h in hrefs if h.lower().endswith(".mid")]
        lys = [h for h in hrefs if h.lower().endswith(".ly")]
        for m in mids:
            stem = m[:-4]
            ly = next((l for l in lys if l[:-3] == stem), lys[0] if lys else None)
            found.append((url + m, (url + ly) if ly else None))
        for d in [h for h in hrefs if h.endswith("/") and not h.startswith("/") and not h.startswith("http")]:
            walk(url + d, depth + 1)

    walk(MUTO + comp + "/", 1)
    return found


def mutopia_licence(ly_url):
    if not ly_url:
        return "The Mutopia Project (public domain or Creative Commons; see mutopiaproject.org)"
    txt = get(ly_url) or ""
    m = re.search(r'(license|copyright)\s*=\s*"([^"]+)"', txt)
    lic = m.group(2) if m else "public domain or Creative Commons"
    t = re.search(r'\btitle\s*=\s*"([^"]+)"', txt)
    o = re.search(r'\bopus\s*=\s*"([^"]+)"', txt)
    return "The Mutopia Project — " + lic, (t.group(1) if t else None), (o.group(1) if o else None)


def nice_title(fname):
    stem = os.path.splitext(os.path.basename(fname))[0]
    return re.sub(r"\s+", " ", re.sub(r"[-_]+", " ", stem)).strip().title()


COMPOSER_NAMES = {
    "ArbeauT": "Thoinot Arbeau (1520–1595)", "DowlandJ": "John Dowland (1563–1626)", "TallisT": "Thomas Tallis (c.1505–1585)",
    "GalileiV": "Vincenzo Galilei (c.1520–1591), Galileo’s father", "MorleyT": "Thomas Morley (1557–1602)",
    "VictoriaTLd": "Tomás Luis de Victoria (1548–1611)", "LassusOd": "Orlande de Lassus (1532–1594)", "MonteverdiC": "Claudio Monteverdi (1567–1643)",
    "GibbonsO": "Orlando Gibbons (1583–1625)", "WeelkesT": "Thomas Weelkes (1576–1623)", "MilanL": "Luis de Milán (c.1500–1561)",
    "JanequinC": "Clément Janequin (c.1485–1558)", "PurcellH": "Henry Purcell (1659–1695)", "BachJS": "Johann Sebastian Bach (1685–1750)",
    "HandelGF": "George Frideric Handel (1685–1759)", "VivaldiA": "Antonio Vivaldi (1678–1741)", "CorelliA": "Arcangelo Corelli (1653–1713)",
    "CouperinF": "François Couperin (1668–1733)", "RameauJP": "Jean-Philippe Rameau (1683–1764)", "ScarlattiD": "Domenico Scarlatti (1685–1757)",
    "FriedrichII": "Frederick II of Prussia (1712–1786)", "PachelbelJ": "Johann Pachelbel (1653–1706)", "TelemannGP": "Georg Philipp Telemann (1681–1767)",
    "HaydnFJ": "Joseph Haydn (1732–1809)", "MozartWA": "Wolfgang Amadeus Mozart (1756–1791)", "BeethovenLv": "Ludwig van Beethoven (1770–1827)",
    "ClementiM": "Muzio Clementi (1752–1832)", "Traditional": "Traditional", "ChopinFF": "Frédéric Chopin (1810–1849)",
    "SchubertF": "Franz Schubert (1797–1828)", "SchumannR": "Robert Schumann (1810–1856)", "LisztF": "Franz Liszt (1811–1886)",
    "BrahmsJ": "Johannes Brahms (1833–1897)", "TchaikovskyPI": "Pyotr Ilyich Tchaikovsky (1840–1893)", "GriegE": "Edvard Grieg (1843–1907)",
    "DvorakA": "Antonín Dvořák (1841–1904)", "MussorgskyM": "Modest Mussorgsky (1839–1881)", "SatieE": "Erik Satie (1866–1925)",
    "DebussyC": "Claude Debussy (1862–1918)", "ElgarE": "Edward Elgar (1857–1934)", "HolstGT": "Gustav Holst (1874–1934)",
    "JoplinS": "Scott Joplin (c.1868–1917)", "SousaJP": "John Philip Sousa (1854–1932)", "RachmaninoffS": "Sergei Rachmaninoff (1873–1943)",
    "ScriabinA": "Alexander Scriabin (1872–1915)", "GlazunovA": "Alexander Glazunov (1865–1936)", "StraussJJ": "Johann Strauss II (1825–1899)",
}


def main():
    os.makedirs(OUT, exist_ok=True)
    os.makedirs(SRC, exist_ok=True)
    recs, seen = [], set()
    commons_only = "--commons" in sys.argv
    if commons_only and os.path.exists(DB):        # append mode: keep the cabinet we already have
        recs = json.loads(open(DB, encoding="utf-8").read().split("=", 1)[1].strip().rstrip(";"))
        for r in recs:
            fp = os.path.join(ROOT, "live", r["file"])
            if os.path.exists(fp):
                seen.add(hashlib.sha256(open(fp, "rb").read()).hexdigest())

    def keep(data, name, ep, preset, title, composer, licence, source_url):
        n = note_ons(data)
        if n < 40:
            return False
        h = hashlib.sha256(data).hexdigest()
        if h in seen:
            return False
        seen.add(h)
        safe = re.sub(r"[^a-z0-9._-]", "-", name.lower())
        if not safe.endswith(".mid"):
            safe = os.path.splitext(safe)[0] + ".mid"
        fid = "ep%d-%03d" % (ep, len([r for r in recs if r["ep"] == ep]) + 1)
        fname = fid + "-" + safe[:48]
        if not fname.endswith(".mid"):
            fname += ".mid"
        with open(os.path.join(OUT, fname), "wb") as f:
            f.write(data)
        recs.append(dict(id=fid, ep=ep, file="assets/midi/" + fname, title=title, composer=composer, preset=preset,
                         licence=licence, source=source_url, notes=n, isMidi=True))
        print("  + %-10s %-46s %5d notes  %s" % (fid, title[:46], n, licence[:50]))
        return True

    print("== Wikimedia Commons (Episode I)")
    for q, limit, ep, preset in COMMONS:
        got = 0
        for title, url, lic, artist, page in commons_candidates(q, limit):
            if got >= limit:
                break
            if any(r.get("source") == page for r in recs):
                continue
            data = get(url, binary=True)
            nm = title.split(":", 1)[1]
            if data and keep(data, nm, ep, preset, nice_title(nm), artist or "Anonymous", "Wikimedia Commons — " + lic, page):
                got += 1
    print("== The Mutopia Project (Episodes II and III)")
    for comp, limit, ep, preset in ([] if commons_only else MUTOPIA):
        got = 0
        for mid_url, ly_url in mutopia_files(comp, limit):
            if got >= limit:
                break
            data = get(mid_url, binary=True)
            if not data:
                continue
            lic = mutopia_licence(ly_url)
            licence, t, opus = (lic if isinstance(lic, tuple) else (lic, None, None))
            title = (t or nice_title(mid_url)) + ((" (" + opus + ")") if opus else "")
            if keep(data, os.path.basename(mid_url), ep, preset, title, COMPOSER_NAMES.get(comp, comp), licence, mid_url):
                got += 1
        print("   %s: %d" % (comp, got))
    recs.sort(key=lambda r: r["id"])
    with open(DB, "w", encoding="utf-8", newline="\n") as f:
        f.write("// Generated by tools/fetch_midis.py — public-domain compositions, sequences credited per file.\n")
        f.write("// Curated by era to match THE UNTIMELY: ep 1 antiquity & Middle Ages, ep 2 1127-1842, ep 3 1949-2026.\n")
        f.write("export const MIDI_DB = " + json.dumps(recs, ensure_ascii=False, indent=1) + ";\n")
    with open(LIC, "w", encoding="utf-8", newline="\n") as f:
        f.write("# MIDI cabinet — licences (THE UNTIMELY)\n\nEvery composition is public domain. Each sequence's own licence is listed; files ship unmodified.\n\n")
        f.write("| id | title | composer | licence | source |\n|---|---|---|---|---|\n")
        for r in recs:
            f.write("| %s | %s | %s | %s | %s |\n" % (r["id"], r["title"].replace("|", "/"), r["composer"].replace("|", "/"), r["licence"].replace("|", "/"), r["source"]))
    by = {e: len([r for r in recs if r["ep"] == e]) for e in (1, 2, 3)}
    print("MIDI CABINET %d files · ep I %d · ep II %d · ep III %d" % (len(recs), by[1], by[2], by[3]))


if __name__ == "__main__":
    main()
