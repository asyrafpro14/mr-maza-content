# Jalankan dalam ElevenLabs creative_execute_sandbox. Input: w0.mp3, w1.mp3 ... (node setiap skrip).
n=$(ls in/w*.mp3 | wc -l); : > c.txt; : > dur.txt
for i in $(seq 0 $((n-1))); do
 ffmpeg -y -v error -i in/w$i.mp3 -ac 1 -af "loudnorm=I=-15:TP=-2,atempo=0.96,aresample=48000,apad=pad_dur=1.2" x$i.wav
 ffprobe -v error -show_entries format=duration -of csv=p=0 x$i.wav >> dur.txt; echo "file 'x$i.wav'" >> c.txt; done
ffmpeg -y -v error -f concat -i c.txt -b:a 128k "$OUT/suara_batch.mp3"
cat dur.txt
