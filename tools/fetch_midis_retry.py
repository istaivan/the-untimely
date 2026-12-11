#!/usr/bin/env python
"""Slow retry for Commons MIDIs that upload.wikimedia.org rate-limited (HTTP 429): one file every 45 s,
licence re-read from the Commons API, appended to the cabinet by tools/fetch_midis.py's own keep()."""
import json, os, sys, time, urllib.parse
sys.argv.append("--commons")
import importlib.util
spec = importlib.util.spec_from_file_location("fm", os.path.join(os.path.dirname(__file__), "fetch_midis.py"))
fm = importlib.util.module_from_spec(spec); spec.loader.exec_module(fm)
fm.POLITE = 45.0
TITLES = ["File:Seikilos.mid", "File:Machaut - Mass motive.mid", "File:HontePaour.mid", "File:DIESIRAE.MID",
          "File:Ave maris stella Dei mater alma.mid", "File:Perotin Alleluya Quarten for wikipedia.mid", "File:Imperfect consonance in Machaut.mid"]
fm.COMMONS = []
fm.MUTOPIA = []
orig = fm.commons_candidates
def only(q, limit):
    out = []
    for t in TITLES:
        meta = fm.get("https://commons.wikimedia.org/w/api.php?action=query&prop=imageinfo&iiprop=url|extmetadata&titles=%s&format=json" % urllib.parse.quote(t))
        if not meta: continue
        for p in json.loads(meta)["query"]["pages"].values():
            ii = (p.get("imageinfo") or [{}])[0]; m = ii.get("extmetadata", {})
            import re
            lic = re.sub("<[^>]+>", "", (m.get("LicenseShortName", {}) or {}).get("value", "") or "").strip()
            art = re.sub("<[^>]+>", "", (m.get("Artist", {}) or {}).get("value", "") or "").strip()
            if ii.get("url") and fm.ALLOWED.search(lic):
                out.append((t, ii["url"].split("?")[0], lic, art, "https://commons.wikimedia.org/wiki/" + urllib.parse.quote(t.replace(" ", "_"))))
    return out
fm.commons_candidates = only
fm.COMMONS = [("retry", 7, 1, "organum")]
fm.main()
