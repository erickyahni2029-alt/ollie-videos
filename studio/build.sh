#!/bin/bash
# build.sh stills  -> v1/sheet.jpg, one frame per shot.   build.sh final -> final.mp4
set -e
npx esbuild v1/main.js --bundle --outfile=v1/b.js --log-level=warning
if [ "$1" = stills ]; then mkdir -p v1/st; node v1/shot.mjs still all ${2:-.6} v1/st; montage v1/st/*.jpg -tile 8x -geometry 240x427+3+3 v1/sheet.jpg; exit; fi
N=$(python3 -c "import json;print(round(json.load(open('timing.json'))['dur']*30))"); H=$((N/2))
node v1/shot.mjs vid 0 $H v1/a.mp4 & A=$!; node v1/shot.mjs vid $H $N v1/c.mp4 & C=$!; wait $A; wait $C
printf "file 'a.mp4'\nfile 'c.mp4'\n" > v1/l.txt
for m in mix:final_with_music mix_nomusic:final_add_your_song; do ffmpeg -y -loglevel error -f concat -safe 0 -i v1/l.txt -i ${m%%:*}.wav -c:v copy -af loudnorm=I=-14:TP=-1.2 -ar 48000 -c:a aac -b:a 256k -movflags +faststart -shortest ${m##*:}.mp4; done
