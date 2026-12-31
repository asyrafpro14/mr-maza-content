"""Render video gaya MT5.
  python3 render.py sheet  <batch> <n> t1 t2 ...          -> /tmp/mt5/sheet_<n>.png
  python3 render.py video  <batch> <suara.ogg> <durasi.json> [n ...]  -> /tmp/mt5/<name>.mp4
  python3 render.py gambar <batch> - <durasi.json> [n ...]   -> render gambar sahaja (r<n>_0/1.mp4), tanpa suara
  python3 render.py suara  <batch> <suara> <durasi.json> [n ...] -> masukkan suara ke gambar yang dah siap
<batch> = nama modul (contoh batch1). durasi.json = senarai saat setiap segmen dalam suara gabungan; V['au'] = nombor segmen."""
import sys,os,json,wave,subprocess,importlib
import numpy as np
from multiprocessing import Pool
from PIL import Image
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from eng import frame
OUT='/tmp/mt5';sr=44100
def T(x):return np.arange(int(x*sr))/sr
def fx(fn,dur,clicks,dings,hits):
    n=int(dur*sr);x=np.zeros(n);g=np.random.default_rng(1)
    def put(t,s,v=1):
        i=int(t*sr);s=s[:max(0,n-i)];x[i:i+len(s)]+=s*v
    u=T(.05);k=.3*np.sin(2*np.pi*1900*u)*np.exp(-u*90)
    u=T(.9);th=.7*np.sin(2*np.pi*(48*u+9*(1-np.exp(-u*14))))*np.exp(-u*5)+.16*g.standard_normal(len(u))*np.exp(-u*28)
    u=T(.5);dg=.17*(np.sin(2*np.pi*1175*u)+.5*np.sin(2*np.pi*1760*u))*np.exp(-u*8)
    u=T(1.2);rs=.05*np.sin(2*np.pi*(180*u+130*u*u))*(u/1.2)**2
    for t in clicks:put(t,k)
    for t in dings:put(t,dg)
    for t,w in hits:
        put(t,dg if w else th,1.3 if w else 1)
        if not w and t>1.3:put(t-1.2,rs)
    w=wave.open(fn,'wb');w.setparams((1,2,sr,0,'NONE',''));w.writeframes((np.clip(x,-1,1)*32767).astype('<i2').tobytes());w.close()
def enc(a):
    b,v,j,f0,f1=a;V=importlib.import_module(b).ALL[v]()
    q=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r','30','-i','-','-c:v','libx264','-b:v','1200k','-maxrate','2400k','-bufsize','4800k','-preset','fast','-threads','1','-pix_fmt','yuv420p',f'{OUT}/r{v}_{j}.mp4'],stdin=subprocess.PIPE)
    for k in range(f0,f1):q.stdin.write(frame(k/30,V).tobytes())
    q.stdin.close();return q.wait()
if __name__=='__main__':
    os.makedirs(OUT,exist_ok=True);mode,b=sys.argv[1:3];ALL=importlib.import_module(b).ALL
    if mode=='sheet':
        n=int(sys.argv[3]);V=ALL[n]();ts=[float(q) for q in sys.argv[4:]]
        pp=[p for _,p in V['P']];print(V['name'],len(V['C']),'candle | posisi',[(round(o['p0'],2),round(o['p1'],2)) for o in V['pos']],'| P undur:',[x for x,y in zip(pp,pp[1:]) if y<x])
        M=Image.new('RGB',(len(ts)*450,790),(90,90,90))
        for i,t in enumerate(ts):M.paste(frame(t,V).resize((444,789)),(i*450,0))
        M.save(f'{OUT}/sheet_{n}.png');print(f'{OUT}/sheet_{n}.png')
    else:
        vo,D=sys.argv[3],json.load(open(sys.argv[4]));pick=[int(q) for q in sys.argv[5:]] or list(range(len(ALL)));jobs=[]
        for v in pick:
            n=round(ALL[v]()['dur']*30);jobs+=[(b,v,0,0,n//2),(b,v,1,n//2,n)]
        if mode!='suara':
         with Pool(os.cpu_count(),maxtasksperchild=1) as p:assert not any(p.map(enc,jobs,chunksize=1))
        for v in pick if mode!='gambar' else []:
            V=ALL[v]();d=V['dur'];o=sum(D[:V['au']]);open(f'{OUT}/l.txt','w').write(f"file 'r{v}_0.mp4'\nfile 'r{v}_1.mp4'\n")
            fx(f'{OUT}/fx.wav',d,V['clicks'],V['dings'],[(q,0 if w==2 else w) for q,w in V['hits']]);nm=f"{OUT}/{V['name']}.mp4"
            subprocess.run(['ffmpeg','-y','-v','error','-f','concat','-i',f'{OUT}/l.txt','-i',vo,'-i',f'{OUT}/fx.wav','-filter_complex',f"[1:a]atrim={o}:{o+d},asetpts=PTS-STARTPTS,aresample=44100,apad[v];[v][2:a]amix=inputs=2:duration=shortest:normalize=0,alimiter=limit=0.89[a]",'-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','160k','-ac','2','-t',str(d),'-movflags','+faststart',nm],check=True);print(nm,os.path.getsize(nm))
