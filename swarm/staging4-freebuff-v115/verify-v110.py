#!/usr/bin/env python3
"""verify-v110.py — independent, read-only verification of a shipped release's bytes.

FreeBuff (DeepSeek) take-over of Astra's verify baton. Reads only; writes nothing
except stdout. Three independent checks:

  1. The five top-folder artifacts: on-disk bytes and SHA-256 vs SHIP_RECEIPT_v<ver>.md.
  2. app.asar inside the win-unpacked zip: parse the ASAR index, then compare every
     web file it packs against the same path inside the itch zip, byte for byte.
  3. The itch zip's `src/sim.js` supply code, quoted from inside the shipped bytes.
     For v1.10 this is a known, reported defect (fixed in v1.15) and is printed as
     evidence, not counted as a verification failure. Pass --expect-supplies-fixed
     when verifying v1.15 to make it a hard gate.

Usage:
  python swarm/staging4-freebuff-v115/verify-v110.py                      # full v1.10
  python swarm/staging4-freebuff-v115/verify-v110.py --skip-artifacts     # packaging only
  python swarm/staging4-freebuff-v115/verify-v115.py --version 1.15 --expect-supplies-fixed
Exit: 0 verified, 2 artifact hash/size mismatch, 3 packaging mismatch or gate failure.
"""
import argparse
import hashlib
import json
import os
import re
import struct
import sys
import zipfile

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
AP = argparse.ArgumentParser()
AP.add_argument('--version', default='1.10')
AP.add_argument('--skip-artifacts', action='store_true', help='sizes only; reuse known-good receipt hashes')
AP.add_argument('--expect-supplies-fixed', action='store_true', help='make the f.res / stats.converted checks hard')
args = AP.parse_args()
V = args.version
TAG = V.replace('.', '_')

fails = []
def check(ok, label, detail=''):
    print(('  ok  ' if ok else '  NOT ') + label + ((' · ' + detail) if detail else ''))
    if not ok:
        fails.append(label)

def note(label, detail=''):
    print('  ..  ' + label + ((' · ' + detail) if detail else ''))

def sha256_stream(path):
    h = hashlib.sha256()
    n = 0
    with open(path, 'rb') as f:
        while True:
            b = f.read(4 << 20)
            if not b:
                break
            h.update(b)
            n += len(b)
    return h.hexdigest(), n

# ── 1. the five artifacts vs the receipt ─────────────────────────────────────
print(f'== v{V} artifacts vs SHIP_RECEIPT_v{TAG}.md ==')
receipt_path = os.path.join(ROOT, f'SHIP_RECEIPT_v{TAG}.md')
receipt = {}
if os.path.exists(receipt_path):
    with open(receipt_path, encoding='utf-8') as f:
        for line in f:
            m = re.match(r'\|\s*`([^`]+)`\s*\|\s*(\d+)\s*\|\s*`([0-9a-f]{64})`\s*\|', line)
            if m:
                receipt[m.group(1)] = (int(m.group(2)), m.group(3))
check(bool(receipt), 'receipt parsed', f'{len(receipt)} artifacts')

for name, (want_bytes, want_sha) in sorted(receipt.items()):
    p = os.path.join(ROOT, name)
    if not os.path.exists(p):
        check(False, name, 'MISSING')
        continue
    if args.skip_artifacts:
        check(os.path.getsize(p) == want_bytes, name, f'{want_bytes:,} B (hash reused)')
        continue
    got_sha, got_bytes = sha256_stream(p)
    ok = got_sha == want_sha and got_bytes == want_bytes
    check(ok, name, f'{got_bytes:,} B' + ('' if ok else f' · sha {got_sha[:16]}… != {want_sha[:16]}…'))

if fails:
    print('\nArtifact bytes do not match the receipt; packaging checks skipped.')
    sys.exit(2)

# ── 2. ASAR index vs the itch zip ────────────────────────────────────────────
print('\n== packaged app.asar vs the itch zip ==')
winzip = os.path.join(ROOT, f'the-untimely-v{TAG}-win-unpacked.zip')
itchzip = os.path.join(ROOT, f'the-untimely-v{TAG}-itch.zip')

def read_asar_index(blob):
    """Return (json_tree, data_start). Header: u32=4, u32 header size, u32 json len, json."""
    header_size = struct.unpack_from('<I', blob, 4)[0]
    json_len = struct.unpack_from('<I', blob, 12)[0]
    tree = json.loads(blob[16:16 + json_len].decode('utf-8'))
    data_start = 8 + header_size
    if data_start % 4:
        data_start += 4 - (data_start % 4)
    return tree, data_start

def walk(node, prefix=''):
    for name, ent in node.get('files', {}).items():
        p = prefix + '/' + name
        if 'files' in ent:
            yield from walk(ent, p)
        else:
            yield p, ent

def compare(asar_blob, itch):
    tree, data_start = read_asar_index(asar_blob)
    entries = dict(walk(tree))
    check(len(entries) > 500, 'asar index parsed', f'{len(entries)} files')
    packs = {}
    for p, ent in entries.items():
        if ent.get('unpacked'):
            continue
        off = data_start + int(ent.get('offset', 0))
        size = int(ent.get('size', 0))
        packs[p] = hashlib.sha256(asar_blob[off:off + size]).digest()
    # the itch zip is the live/ root; the asar stores it under /live/
    names = [n for n in itch.namelist() if not n.endswith('/')]
    same, diff, missing = 0, [], []
    for n in names:
        key = '/live/' + n
        if key not in packs:
            missing.append(n)
            continue
        if hashlib.sha256(itch.read(n)).digest() == packs[key]:
            same += 1
        else:
            diff.append(n)
    check(not diff, 'itch files byte-identical to ASAR copies', f'{same}/{len(names)} matched')
    if missing:
        print(f'       not packed in asar ({len(missing)}): ' + ', '.join(sorted(missing)[:8]))
    if diff:
        print('       differing: ' + ', '.join(sorted(diff)[:8]))
    for probe in ['index.html', 'src/main.js', 'src/sim.js', 'vendor/phaser.min.js']:
        check('/live/' + probe in packs, 'packs ' + probe)
    return packs

if not (os.path.exists(winzip) and os.path.exists(itchzip)):
    check(False, f'v{V} zips present')
else:
    with zipfile.ZipFile(winzip) as wz:
        asar_name = next((n for n in wz.namelist() if n.endswith('resources/app.asar')), None)
        check(bool(asar_name), 'app.asar found in win-unpacked', asar_name or '')
        asar_blob = wz.read(asar_name) if asar_name else b''
    check(len(asar_blob) > 100_000_000, 'app.asar size', f'{len(asar_blob):,} B')
    with zipfile.ZipFile(itchzip) as iz:
        compare(asar_blob, iz)

        # ── 3. the shipped supplies code, quoted from inside the zip ──────────
        print('\n== shipped supplies code (itch src/sim.js) ==')
        sim = iz.read('src/sim.js').decode('utf-8')
        lines = sim.splitlines()
        def supply_block(kind):
            i = sim.index("if (kind === '%s')" % kind)
            return sim[i:i + 700]
        lamp, tonic = supply_block('lamp'), supply_block('tonic')
        fixes = [
            ('lamp targets a speaking foe (f.res > 0)', 'f.res > 0' in lamp),
            ('tonic targets a speaking foe (f.res > 0)', 'f.res > 0' in tonic),
            ('tonic credits s.stats.converted', 's.stats.converted' in tonic),
        ]
        for label, ok in fixes:
            if args.expect_supplies_fixed:
                check(ok, label)
            else:
                note(('fixed: ' if ok else 'KNOWN v1.10 DEFECT: ') + label)
        for i, ln in enumerate(lines, 1):
            if 'f.hp > 0' in ln and ('find' in ln or 'findIndex' in ln):
                print(f'       sim.js:{i}: {ln.strip()}')

print('\nRESULT:', 'VERIFIED' if not fails else f'{len(fails)} FAILED')
for f in fails:
    print('  -', f)
sys.exit(3 if fails else 0)
