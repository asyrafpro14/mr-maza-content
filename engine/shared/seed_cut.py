# guna: python3 seed_cut.py vN  -> buang ayat CTA webinar dari vN/tl.json + vN/vo.wav (asal disimpan *.orig)
import json,sys,os,shutil,numpy as np
from scipy.io import wavfile
d=sys.argv[1];KEEP=len(sys.argv)>2 and sys.argv[2]=='keep'
for f in ('tl.json','vo.wav'):
    if not os.path.exists(f'{d}/{f}.orig'):shutil.copy(f'{d}/{f}',f'{d}/{f}.orig')
tl=json.load(open(f'{d}/tl.json.orig'));P=tl['p'];sr,x=wavfile.read(f'{d}/vo.wav.orig')
s=next(i for i,p in enumerate(P) if 'Webinar' in p['text'])
while s>0 and not P[s-1]['text'].endswith(('.','?')):s-=1
e=next(i for i in range(s,len(P)) if P[i]['text']=='Link di bio.')
def quiet(t,w=0.25):
    a=int((t-w)*sr);b=int((t+w)*sr);win=int(0.03*sr);best=t;bv=1e18
    for k in range(a,b-win,int(0.005*sr)):
        v=float(np.mean(x[k:k+win].astype(np.float64)**2))
        if v<bv:bv=v;best=(k+win/2)/sr
    return best
c0=quiet(P[s]['start']+0.02,0.12);c1=quiet(P[e+1]['start']+0.02,0.2) if e+1<len(P) else tl['total']
D=c1-c0
y=np.concatenate([x[:int(c0*sr)],x[int(c1*sr):]])
fd=int(0.01*sr);j=int(c0*sr)
if j>fd and j+fd<len(y):y=y.astype(np.float64);y[j-fd:j]*=np.linspace(1,0,fd);y[j:j+fd]*=np.linspace(0,1,fd);y=y.astype(np.int16)
NP=[]
for i,p in enumerate(P):
    if s<=i<=e:
        if KEEP:NP.append(dict(p,i=len(NP),start=round(c0,3),end=round(c0,3),words=[[w,round(c0,3)] for w,_ in p['words']]))
        continue
    if i>e:p=dict(p,start=round(p['start']-D,3),end=round(p['end']-D,3),words=[[w,round(t-D,3)] for w,t in p['words']])
    NP.append(dict(p,i=len(NP)))
wavfile.write(f'{d}/vo.wav',sr,y);json.dump({'total':round(tl['total']-D,3),'p':NP},open(f'{d}/tl.json','w'))
print(d,'buang:',' | '.join(P[i]['text'] for i in range(s,e+1)),f'({D:.2f}s) total',round(tl['total']-D,2))
