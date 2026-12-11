#!/bin/bash
# Claudia's timbre donor: all of her live clips (Douglas's Suno renders), silences trimmed, one 24 kHz mono wav.
cd "$(dirname "$0")"
ls "$(cd ../../../live/assets/voice/claudia && pwd -W)"/*.opus | sed "s#^#file '#; s#\$#'#" > _claudia/list.txt
ffmpeg -hide_banner -loglevel error -y -f concat -safe 0 -i _claudia/list.txt -af "silenceremove=stop_periods=-1:stop_duration=0.12:stop_threshold=-38dB" -ac 1 -ar 24000 _claudia/timbre.wav
ffprobe -v error -show_entries format=duration -of csv=p=0 _claudia/timbre.wav
