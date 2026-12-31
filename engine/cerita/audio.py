# guna: python3 audio.py v39  -> v39/audio.wav (suara + pad lembut + SFX ikut ev.json). Tiada beat trap: video cerita, emosi.
import json,sys,numpy as np
from scipy.io import wavfile
from scipy.signal import butter,lfilter
d=sys.argv[1];SR=44100;ev=json.load(open(f'{d}/ev.json'));T=ev['total']+0.6;N=int(T*SR)
rng=np.random.default_rng(11)
def lp(x,f):b,a=butter(2,f/(SR/2));return lfilter(b,a,x)
def hp(x,f):b,a=butter(2,f/(SR/2),'high');return lfilter(b,a,x)
def env(n,a=.002,dd=.2):tt=np.arange(n)/SR;return np.minimum(1,tt/a)*np.exp(-tt/dd)
def add(buf,t,x,g=1.0):
    i=int(t*SR)
    if 0<=i<N:n=min(len(x),N-i);buf[i:i+n]+=x[:n]*g
def whoosh(du=.4):n=int(du*SR);tt=np.arange(n)/SR;x=rng.standard_normal(n);return hp(lp(x,3000),400)*np.sin(np.pi*tt/du)**2*.6
def impact():n=int(1.4*SR);tt=np.arange(n)/SR;return np.sin(2*np.pi*np.cumsum(36+70*np.exp(-tt*10))/SR)*env(n,.001,.45)+lp(rng.standard_normal(n),1800)*env(n,.001,.1)*.5
def ding():n=int(1.0*SR);tt=np.arange(n)/SR;return (np.sin(2*np.pi*1318.5*tt)+.4*np.sin(2*np.pi*2637*tt))*env(n,.002,.3)*.3
def pop():n=int(.12*SR);tt=np.arange(n)/SR;return np.sin(2*np.pi*(800-400*tt/.12)*tt)*env(n,.001,.035)*.5
def tick():n=int(.05*SR);return hp(rng.standard_normal(n),3000)*env(n,.0005,.01)*.4
# pad: kord minor perlahan, tukar ikut babak; lebih terang di babak Hakim (5) dan pengajaran (6)
tt=np.arange(N)/SR;pad=np.zeros(N)
CH=[[110,130.8,164.8],[98,116.5,146.8],[87.3,103.8,130.8],[82.4,98,123.5],[130.8,164.8,196],[146.8,185,220]]
bs=ev['bs']+[T]
for k in range(6):
    a,b=int(bs[k]*SR),int(bs[k+1]*SR);seg=np.zeros(b-a);t2=np.arange(b-a)/SR
    for f in CH[k]:seg+=np.sin(2*np.pi*f*t2+0.3*np.sin(2*np.pi*.25*t2))+.3*np.sin(2*np.pi*2*f*t2)
    fade=np.minimum(1,np.minimum(t2/.4,(len(t2)/SR-t2)/.4));pad[a:b]+=seg*fade
mus=lp(pad,900)*.03
# denyut jam (tension) babak 2 hingga 4
for t in np.arange(bs[1],bs[4],0.5):add(mus,t,tick(),.5)
sfx=np.zeros(N)
for b in ev['bs'][1:]:add(sfx,b-0.2,whoosh(),.7)
for s in ev['shake']:add(sfx,s,impact(),.8)
for t in ev['tags']:add(sfx,t,pop(),.6)
for r in ev['rt']:add(sfx,r,ding(),.7)
add(sfx,ev['qt'],pop(),.8)
sr,vo=wavfile.read(f'{d}/vo.wav');vo=vo.astype(np.float32)/32768
if vo.ndim>1:vo=vo.mean(1)
v=np.zeros(N);v[:min(N,len(vo))]=vo[:N]
# duck muzik bila suara
e=np.convolve(np.abs(v),np.ones(int(.2*SR))/int(.2*SR),'same');duck=1-0.5*np.clip(e/0.05,0,1)
out=v*1.0+mus*duck+sfx*.35
out=np.tanh(out*1.1)/1.1;out=out/max(1e-6,np.abs(out).max())*0.89
wavfile.write(f'{d}/audio.wav',SR,(out*32767).astype(np.int16));print('ok',d,round(T,1),'s')
