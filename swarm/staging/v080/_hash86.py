import hashlib
from pathlib import Path

root = Path(__file__).resolve().parents[3]
names = [
    "the-untimely-v0_86-itch.zip",
    "the-untimely-v0_86_FULL.zip",
    "the-untimely-v0_86_ARCHIVE_FULL.zip",
    "the-untimely-v0_86-win-unpacked.zip",
    "the-untimely-v0_86-win64.exe",
]
for name in names:
    p = root / name
    h = hashlib.sha256()
    with p.open("rb") as f:
        for chunk in iter(lambda: f.read(1024 * 1024), b""):
            h.update(chunk)
    print(f"{name}\t{p.stat().st_size}\t{h.hexdigest()}")
