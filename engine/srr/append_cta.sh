#!/usr/bin/env bash
# Sambung end card CTA (suara Maza) ke hujung video.
# Guna: bash append_cta.sh <video_masuk.mp4> <video_keluar.mp4>
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
W=/tmp/srr/cta
mkdir -p "$W"
if [ ! -f "$W/cta_clip.mp4" ]; then
  SRR_CTA_OUT="$W" python3 "$HERE/cta.py" >/dev/null
  # masa setiap baris ikut jeda dalam assets/cta_maza.mp3 (15.15 s)
  printf "file 'cta1.jpg'\nduration 4.90\nfile 'cta2.jpg'\nduration 3.65\nfile 'cta3.jpg'\nduration 2.65\nfile 'cta4.jpg'\nduration 5.30\nfile 'cta4.jpg'\n" > "$W/list.txt"
  ffmpeg -y -loglevel error -f concat -safe 0 -i "$W/list.txt" -i "$HERE/assets/cta_maza.mp3" \
    -vf fps=30,format=yuv420p -c:v libx264 -preset veryfast -crf 20 -c:a aac -b:a 192k -ar 44100 -af apad -t 16.5 "$W/cta_clip.mp4"
fi
ffmpeg -y -loglevel error -i "$1" -i "$W/cta_clip.mp4" -filter_complex \
  "[0:v]fps=30,format=yuv420p,setsar=1[v0];[0:a]aresample=44100[a0];[1:v]fps=30,format=yuv420p,setsar=1[v1];[1:a]aresample=44100[a1];[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a]" \
  -map "[v]" -map "[a]" -c:v libx264 -preset veryfast -crf 20 -c:a aac -b:a 192k -movflags +faststart "$2"
