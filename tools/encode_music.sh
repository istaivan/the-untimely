#!/usr/bin/env bash
# Encode the staged masters (assets_src/music_masters/*.mp3) to Opus 64 kbps in live/assets/music/.
# Opus everywhere (house rule since 2026-11-20). Skips any twin already present. 3 workers.
cd "$(dirname "$0")/.." || exit 2
mkdir -p live/assets/music
ls assets_src/music_masters/*.mp3 | xargs -P 3 -I{} bash -c 'f="{}"; b=$(basename "$f" .mp3); o="live/assets/music/$b.opus"; [ -s "$o" ] || ffmpeg -nostdin -loglevel error -y -i "$f" -vn -map_metadata -1 -c:a libopus -b:a 64k -vbr on -application audio "$o" && echo "ENC $b"'
echo "ENCODE DONE $(ls live/assets/music/*.opus | wc -l) opus"
