# Jalankan dalam ElevenLabs creative_execute_sandbox. Input: w0.mp3, w1.mp3 ... (node setiap skrip).
n=$(ls in/w*.mp3 | wc -l); : > c.txt; : > dur.txt
for i in $(seq 0 $((n-1))); do
 ffmpeg -y -v error -i in/w$i.mp3 -ac 1 -af "loudnorm=I=-15:TP=-2,atempo=0.96,aresample=48000,apad=pad_dur=1.2" x$i.wav
 ffprobe -v error -show_entries format=duration -of csv=p=0 x$i.wav >> dur.txt; echo "file 'x$i.wav'" >> c.txt; done
ffmpeg -y -v error -f concat -i c.txt -c:a libopus -b:a 26k -vbr on -application audio all.ogg
cp all.ogg "$OUT/suara_batch.ogg"
cat > e2.py <<'P'
b=open('all.ogg','rb').read();L=len(b)*8;pad=-L%20;k=(L+pad)//20
h=f'{int.from_bytes(b,"big")<<pad:0{k*5}x}'
s=''.join(chr(0x10000+int(h[i:i+5],16)) for i in range(0,len(h),5))
open('z.txt','w',encoding='utf8').write(s);print('BAHAGIAN',-(-len(s)//15800))
P
cat > g2.py <<'P'
import sys
k=int(sys.argv[1]);s=open('z.txt',encoding='utf8').read()[k*15800:k*15800+15800]
for f,p in((sys.stdout,s[:7900]),(sys.stderr,s[7900:])):f.buffer.write(f'Q{k:02d}|'.encode()+p.encode()+b'|')
P
python3 e2.py; echo SAIZ $(stat -c %s all.ogg) MD5 $(md5sum all.ogg | cut -c1-32); cat dur.txt
