#!/bin/bash
# Sambung video chart + klip CTA muka Asyraf jadi satu ads 1080x1920.
#   gabung.sh keluar.mp4 "Tajuk/disclaimer atau -" chart.mp4 klip.mp4:mula:tamat [klip.mp4:mula:tamat ...]
# Setiap bahagian disamakan loudness (-15 LUFS). Fail CTA asal JANGAN simpan dalam repo (public, besar).
set -e; out=$1; disc=$2; shift 2; T=$(mktemp -d); i=0; : > $T/l.txt
FONT=/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf
for s in "$@"; do IFS=: read -r f a b <<< "$s"; cut=(); [ -n "$a" ] && cut=(-ss $a -to $b)
 vf="scale=1080:1920,fps=30,setsar=1,format=yuv420p"
 [ $i -gt 0 ] && [ "$disc" != "-" ] && vf="$vf,drawtext=fontfile=$FONT:text='$disc':fontsize=27:fontcolor=white:box=1:boxcolor=black@0.55:boxborderw=12:x=(w-tw)/2:y=250"
 d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$f"); [ -n "$a" ] && d=$(python3 -c "print($b-$a)")
 fo=$(python3 -c "print(max(0,$d-.04))")
 ffmpeg -y -v error "${cut[@]}" -i "$f" -vf "$vf" -af "loudnorm=I=-15:TP=-2:LRA=11,aresample=44100,afade=t=in:d=0.02,afade=t=out:st=$fo:d=0.04" -c:v libx264 -crf 20 -preset fast -profile:v high -c:a pcm_s16le -ac 2 -t $d $T/$i.mov
 echo "file '$T/$i.mov'" >> $T/l.txt; i=$((i+1)); done
ffmpeg -y -v error -f concat -safe 0 -i $T/l.txt -c:v copy -af "alimiter=limit=0.84:level=0" -c:a aac -b:a 192k -movflags +faststart "$out"; rm -rf $T
