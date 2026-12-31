"""Kilang video SRR/RSS gaya MT5 sebenar. Naskhah (naskhah15.py) + masa perkataan (json) -> V untuk eng.frame.
Semua chart dibina dalam orientasi SELL (RSS); SRR ialah cermin (harga dan warna terbalik).
  KILANG=<json masa> python3 render.py sheet|video kilang ...   (tanpa KILANG: masa anggaran, untuk semak rupa)"""
import json,os,re,difflib,random
from eng import *
import ui
import importlib
N=importlib.import_module(os.environ.get('NASKHAH','naskhah15')).N
BKB=(15,15,15);AM=(200,95,0);CER=7292.0
NK=3650.2   # neckline H&S
R0,S1,S2,RT,ZL=3658.2,3655.0,3653.2,3660.4,3658.7
class X_(dict):__getattr__=dict.__getitem__;__setattr__=dict.__setitem__
def bina(v,seed):
    """Candle ikut struktur README: R pecah dulu (z), merah satu warna pecah S1 dan S2, pullback ke punca, engulf fresh, jatuh."""
    g=Gen(seed);K=X_();f=v['front'];C=g.C
    def tinggi(i,h):C[i][1]=h
    if f=='naik':          # trendline naik, 3 sentuhan
        # landai: garis lalu bawah punca, jadi retest trendline memang bukan kat punca
        g.leg(3653.5,2,S2,3655,a=3654.6,j=.3);K.l2=1;C[1][2]=S2
        g.leg(v['h1']+.6,3,3653.7,v['h1']+1);g.leg(3654.5,3,3654.05,v['h1']+.9);C[7][2]=3654.03
        g.leg(3657.7,4,3654.6,R0);K.r=11;tinggi(11,R0);g.leg(3655.4,3,S1,R0-.2);K.l1=14;C[14][2]=S1
    elif f in('wedge','channel'):
        g.leg(3652.0,2,3651.8,3654,a=3653.4,j=.3);C[1][2]=3651.8
        g.leg(v['h1']-.4,3,3652.4,v['h1']);tinggi(4,v['h1']);K.h1=4;g.leg(3653.6,3,S2,v['h1']-.3);K.l2=7;C[7][2]=S2
        g.leg(3657.8,4,3653.9,R0);K.r=11;tinggi(11,R0);n_=2 if f=='channel' else 3;g.leg(3655.4,n_,S1,R0-.2);K.l1=11+n_;C[K.l1][2]=S1
    elif f=='dtop':
        g.leg(3657.6,5,3652.6,R0,a=3653.4);K.r=4;tinggi(4,R0);g.leg(3653.8,5,S2,R0-.2);K.l2=9;C[9][2]=S2
        g.leg(3657.0,3,3653.8,3657.4);g.leg(3655.4,2,S1,3657.2);K.l1=14;C[14][2]=S1
    elif f=='hns':   # head and shoulders: S1,S2 ialah swing low kecil di kaki naik head, ATAS neckline (Firdaus 31 Dis)
        g.leg(3657.6,4,3652.4,R0,a=3653.0);K.r=3;tinggi(3,R0);g.leg(3650.7,4,3650.2,3657.6);K.nk=7;C[7][2]=NK
        g.leg(3655.6,2,3650.5,3656.0,j=.3);g.leg(3653.8,1,S2,3655.7);K.l2=10;C[10][2]=S2
        g.leg(3657.0,2,3653.8,3657.4,j=.3);g.leg(3655.4,1,S1,3657.1);K.l1=13;C[13][2]=S1
    elif f=='side':
        g.leg(3657.6,3,3653.6,R0,a=3655.0);K.r0=2;tinggi(2,R0-.1);g.leg(3653.8,4,S2,R0-.2);K.l2=6;C[6][2]=S2
        g.leg(3657.7,4,3653.9,R0);K.r=10;tinggi(10,R0);g.leg(3654.6,4,3654.1,R0-.2);K.l1=14;C[14][2]=3654.1
    else:
        g.leg(3657.6,5,3653.4,R0,a=3654.5);K.r=4;tinggi(4,R0);g.leg(3653.9,4,S2,R0-.1);K.l2=8;C[8][2]=S2
        if f=='awal':
            g.leg(3656.6,3,S2+.6,3657.0);g.add(3656.6,3657.6,3656.5,3657.3);K.aw=g.add(3657.4,3657.8,3656.0,3656.2);g.leg(3655.6,2,S1,3656.6);K.l1=len(C)-1
        else:
            g.leg(3657.0,4,S2+.5,R0-.3);g.leg(3655.5,3,S1,R0-.4);K.l1=len(C)-1
        C[K.l1][2]=S1
        if v.get('shadow'):C[K.l1][2]=S2-.45   # shadow cucuk bawah S2, body close atas S1
    K.S1=3654.1 if f=='side' else S1
    if v.get('rata'):g.leg(3657.8,3,K.S1+.2,R0-.05);K.r=next(k for k in range(len(C)) if C[k][1]>=R0-.25)   # ascending triangle: atas rata sampai z
    else:g.leg(3658.8,2 if f=='channel' else 3,K.S1+.2,3659.1)
    o_=g.p if v.get('rata') else 3658.9;K.z=g.add(o_,RT,round(o_-.2,2),3659.9);K.b1=g.add(3659.9,3660.1,3657.4,3657.7);g.add(3657.7,3657.9,3655.3,3655.6);g.add(3655.6,3655.7,3653.2,3653.5);K.e=g.add(3653.5,3653.7,3651.3,3651.6)
    g.add(3651.6,3652.4,3650.8,3651.9);K.y0=len(C)
    if v.get('mid'):
        g.leg(3654.6,3,3651.6,3655.0,j=.4);K.midb=g.add(3654.6,3655.3,3654.4,3655.0);K.mid=g.add(3655.1,3655.4,3653.7,3654.0);g.leg(3658.5,4,3653.7,3658.8,j=.5)
    elif v.get('flag'):
        g.leg(3654.4,2,3651.7,3655.0,j=.3);g.leg(3653.7,2,3653.2,3655);g.leg(3656.6,2,3653.8,3657);g.leg(3655.9,1,3655.3,3657);g.leg(3658.5,2,3655.8,3658.8,j=.3)
    else:g.leg(3658.5,v.get('n1',7),3651.4,3658.8,j=.6)
    K.y=g.add(3658.5,3659.4 if f=='hns' else 3660.0,3658.3,3659.0 if f=='hns' else 3659.2);K.en=g.add(3659.1 if f=='hns' else 3659.3,3659.3 if f=='hns' else 3659.6,3657.6,3657.9)
    g.leg(3647.6,v.get('n2',9),3647.0,3658.1,j=.6);K.E=len(C)-1
    # semakan struktur
    if f=='hns':assert min(c[2] for c in C[K.b1:K.en])>NK and C[K.E][3]<NK and C[K.y][1]<RT,'neckline pecah awal'
    assert max(c[1] for c in C[:K.z])<RT and C[K.z][1]>max(c[1] for c in C[:K.z]),'R tak pecah'
    assert all(C[i][3]<C[i][0] for i in range(K.b1,K.e+1)),'momentum bukan satu warna'
    assert C[K.e][3]<S2 and C[K.e-1][3]<K.S1,'support tak pecah dengan body'
    assert max(c[1] for c in C[K.b1+1:K.y])<ZL+.2 and len(C)<=47,(len(C),'zone tak fresh')
    if v['buy']:g.C=[[round(CER-a,2) for a in(o,l,h,c)] for o,h,l,c in C]
    return g.C,K
def ragam(C,K,v):
    """Chart unik setiap video: candle permulaan lain, jarak level lain, harga asas dan masa lain. Struktur RSS/SRR kekal (peta harga monotonic)."""
    q=random.Random(v['seed']*7+1);f=v['front'];K=X_(K)
    if f in('gen','dtop'):
        n=q.randint(3,6);p=Gen(v['seed']+5);a=q.uniform(3654.4,3657.2);p.leg(C[0][0],n,3653.5,3657.7,a=a,j=.9);C=p.C+C
        for k in list(K):
            if k!='S1':K[k]+=n
    kn=[3640,3647,3651.3,3653.2,3655.0,3658.2,3660.4,3670]
    if f in('naik','wedge','channel'):z=[q.uniform(.85,1.25)]*7   # garisan condong mesti kekal lurus
    else:z=[1]+[q.uniform(.75,1.4) for _ in range(5)]+[1]
    y=[0]
    for i in range(7):y.append(y[-1]+(kn[i+1]-kn[i])*z[i])
    y0=y[4]
    def fw(p):
        i=max(0,min(6,next((j for j in range(7) if p<kn[j+1]),6)));return 3655+y[i]+(p-kn[i])*z[i]-y0
    return C,K,fw,round(q.uniform(3540,3790),1),q.choice([555,640,780,870,960,1065,1190]),(fw(3660.4)-fw(3647))/13.4
def padan_kata(teks,W):
    """masa mula setiap perkataan teks; W=[(kata,saat)] dari transkrip segmen ini"""
    G={'haa':'ha','safe':'save','engkau':'kau','kecil':'kecik','lah':'la','zon':'zone','mazhar':'maza','ghost':'terus'}
    nm=lambda a:(lambda q:G.get(q,q))(re.sub(r'\W','',a.lower()))
    A=[nm(a) for a in teks];B=[nm(a) for a,_ in W];t=[None]*len(A)
    for i,j,n in difflib.SequenceMatcher(None,A,B,autojunk=False).get_matching_blocks():
        for k in range(n):t[i+k]=W[j+k][1]
    ok=sum(q is not None for q in t)/len(t)
    if t[0] is None:t[0]=W[0][1]
    if t[-1] is None:t[-1]=W[-1][1]
    i=0
    while i<len(t):
        if t[i] is None:
            j=i
            while t[j] is None:j+=1
            for k in range(i,j):t[k]=t[i-1]+(t[j]-t[i-1])*(k-i+1)/(j-i+1)
            i=j
        i+=1
    return t,ok
def bersih(s):return re.sub(r'\[.*?\]\s*','',s).replace('S R R','SRR').replace('R S S','RSS').replace('?!','?').replace('S L','SL')
def kapsyen(kata,t):
    """Pecah ikut ayat, kemudian bahagi seimbang (maks 29 huruf). Tiada serpihan satu perkataan (Maza AI 1 Jan)."""
    ay=[];b=[]
    for a,q in zip(kata,t):
        b.append((q,a))
        if a[-1] in '.?!':ay.append(b);b=[]
    if b:ay.append(b)
    L=lambda q:len(' '.join(w for _,w in q))
    g=[]
    for q in ay:
        if g and (len(q)==1 or len(g[-1])==1) and L(g[-1]+q)<=29:g[-1]=g[-1]+q
        else:g.append(q)
    out=[]
    for q in g:
        n=1
        while 1:
            # bahagi q kepada n kumpulan paling seimbang
            best=None
            def cuba(i,k,cur):
                nonlocal best
                if k==1:
                    c=cur+[q[i:]];x_=max(L(z) for z in c);sk=x_+3*sum(len(z)==1 for z in c)-2*sum(z[-1][1][-1]==',' for z in c[:-1])
                    if x_<=29 and (best is None or sk<best[0]):best=(sk,c)
                    return
                for e in range(i+1,len(q)-k+2):
                    if L(q[i:e])>29:break
                    cuba(e,k-1,cur+[q[i:e]])
            cuba(0,n,[])
            if best or n>=len(q):break
            n+=1
        for y_,z in enumerate(best[1] if best else [q]):out.append((z[0][0],' '.join(w for _,w in z),y_==0))
    r=[]
    for q,s,awal in out:
        s=s.rstrip('.,').replace('...','')
        s=re.sub(r'\bMaza\b','MAZA',s);s=re.sub(r'\b[Ss]epuluh layer\b','10 LAYER',s);s=re.sub(r'\bpunca\b','PUNCA',s);r.append((q,s[:1].upper()+s[1:] if awal else s))
    return r
def buat(i):
    v=N[i];seed=v.get('seed',100+i)
    while 1:
        try:C,K=bina(dict(v,buy=0),seed);break
        except AssertionError:seed+=37
        assert seed<90000,v['slug']
    b=v['buy'];g=v.get('gaya',0);tm0=915;rg=1;fw=lambda p:p;dasar=3637.0 if b else 3655.0
    if g:C,K,fw,dasar,tm0,rg=ragam(C,K,v)
    Cr=C;M=lambda p:round(dasar+(3655-fw(p))*(1 if b else -1),2);C=[([M(o),M(l),M(h),M(c)] if b else [M(o),M(h),M(l),M(c)]) for o,h,l,c in Cr];s=-1 if b else 1   # s: arah atas skrin untuk sell
    R_,S_=('S','R') if b else ('R','S');nama='SRR' if b else 'RSS';wr=G2 if b else RD;arah='BUY' if b else 'SELL'
    B=v['B'];kata=[bersih(q[0]).split() for q in B];semua=sum(kata,[]);D=json.load(open(os.environ['KILANG']))[i] if os.environ.get('KILANG') else None
    if D:tt,ok=padan_kata(semua,D['w']);dur=D['dur'];assert ok>.8,(v['slug'],ok)
    else:tt=[.1+k/2.3 for k in range(len(semua))];dur=tt[-1]+1
    T=[];n=0
    for q in kata:T.append(tt[n:n+len(q)]);n+=len(q)
    mula=[q[0]-.12 for q in T]+[dur];hk=mula[1]
    garis=lambda k0,p0,k1,p1:(lambda k:p0+(p1-p0)*(k-k0)/(k1-k0))
    f=v['front']
    if f in('naik','wedge','channel'):bw=garis(1,S2 if f=='naik' else 3651.8,K.l1,S1)
    if f=='naik':K.rt=next((k for k in range(K.y0,K.en) if Cr[k][1]>=bw(k)),K.y-1)
    if f in('wedge','channel'):at=garis(4,v['h1'],11,R0)
    P=[(0,K.y+.3),(.6,K.en+.95),(hk-1.4,K.E+.999),(hk-.05,K.E+.999)];HD=[(0,' ',BKB)];OV=[];ada=[];pr=K.E+.999
    for j,q in enumerate(B):
        a,z=mula[j],mula[j+1]
        if j==0:continue
        if len(q)==1:ks=j;continue                 # kad jenama: carta beku
        if q[1]=='ENTRY':
            je=j;hp=K.en+1.05;P+=[(a,pr),(z,hp)];pr=hp;HD.append((a,'MASUK',BKB));ada.append((a,z,['punca']+(['haram'] if 'haram' in B[j-1][3] else [])));continue
        if q[1]=='SAVE':
            k=next((x for x,w in enumerate(kata[j]) if x>0 and w in('Nak','Join')),len(kata[j])-3);hb=T[j][k]-.3;p0=K.z-2.0;W0=a+.5
            P+=[(a,pr),(W0,p0),(hb,K.E+.999),(dur+9,K.E+.999)];tsave=a;lk=[W0+(hb-W0)*(q_-p0)/(K.E+.999-p0) for q_ in(K.z+.9,K.e+.9,K.en+.9)]   # ulang kaji: 3 langkah keluar ikut candle
            HD+=[(a,f'SAVE SETUP {nama} NI',BKB)]
            k=next((x for x,w in enumerate(kata[j]) if x>0 and w in('Nak','Join')),len(kata[j])-3);HD.append((T[j][k],os.environ.get('HUJUNG',('WEBINAR 20-22 JAN: LINK DI BIO' if '2027-01-01'<=os.environ.get('MT5_TARIKH','')<='2027-01-22' else 'LINK DI BIO: 7 EBOOK + 7 E-VIDEO')),AM));ada.append((a,99,['punca','R','S12']));continue
        k,fr=q[2][:2];un=q[2][2] if len(q[2])>2 else 3;tg=(K.E+.999) if k=='E' else K[k]+fr;m=.45 if tg<pr+.6 else 0
        if m:P+=[(a,pr),(a+m*.8,min(tg,max(0,tg-un)))];pr=min(tg,max(0,tg-un))
        P+=[(a+m,pr),(a+m+(z-a-m)*.72,tg),(z,tg)];pr=tg
        if j==1 and k=='E':
            P=P[:-2];P+=[(a,K.E+.999),(a+.5,max(7.0,K.z-6.0)),(a+.5+(z-a-.5)*.9,tg),(z,tg)]   # Maza AI pusingan 3: replay, bukan beku
        HD.append((a,q[1],(PU if 'S!' in q[3] else G2 if 'eng' in q[3] else AM if 'R!' in q[3] else BKB)));ada.append((a,z,q[3].split()))
    # susun P supaya masa sentiasa naik
    P2=[P[0]]
    for p in P[1:]:P2.append((max(p[0],P2[-1][0]+.001),p[1]))
    def grs(x,k0,k1,fn,c):x.d.line([x.X(k0),x.Y(M(fn(k0))),x.X(k1),x.Y(M(fn(k1)))],fill=c,width=5)
    def under(x):
        o=next((q[2] for q in ada if q[0]<=x.t<q[1]),[])
        if x.t<hk and abs(x.t-(hk-.1))>.0005:o=v.get('corak','').split()   # hook: pattern dilukis terus dari saat 0
        x.o=o
        if 'haram' in o:x.d.rectangle([x.X(K.e-2),min(x.Y(M(K.S1+.5)),x.Y(M(S2-.1))),XR,max(x.Y(M(K.S1+.5)),x.Y(M(S2-.1)))],fill=(120,120,120,60),outline=(110,110,110),width=3);tx(x.d,XR-16,x.Y(M((K.S1+S2)/2+.2)),'HARAM ZONE',F(34,1),(95,95,95),'rm',5)
        if 'punca' in o and x.p>K.z+.5:x.zone(K.z,M(ZL),M(RT),G2)
        if 'side' in o:x.d.rectangle([x.X(0)-4,min(x.Y(M(R0+.2)),x.Y(M(S2-.2))),x.X(K.z-1),max(x.Y(M(R0+.2)),x.Y(M(S2-.2)))],fill=(40,110,235,28),outline=BLU,width=4)
        if 'R' in o:x.line(K.r,None,M(R0),AM,w=4)
        if 'S12' in o:x.line(K.l1,None,M(K.S1),PU,w=4);x.line(max(3,K.l2),None,M(S2),PU,w=4)
        if 'tl' in o:grs(x,0,min(K.en+1,max(16,x.p+3)),bw,BLU)
        if 'tu' in o:grs(x,2,min(K.z+4,max(13,x.p+3)),at,BLU)
    def over(x):
        o=x.o;d=x.d
        def tg(k,p,q,c,dy,z=26):x.tag(k,M(p),q,c,z,0,dy*s)
        def kotak(k0,k1,hi,lo,c):x.rect(k0,k1,M(hi),M(lo),c)
        for q_,p_,c_ in([(R_,R0,AM)] if 'R' in o else [])+([(S_+'1',K.S1,PU),(S_+'2',S2,PU)] if 'S12' in o else []):box(d,XR-34,x.Y(M(p_)),q_,24,c_,(255,255,255),pad=9)
        if 'n123' in o:
            for q_,k_,p_ in(('1',K.z,R0),('2',K.e-1,K.S1),('3',K.e,S2)):
                if x.p>k_+.8:X_1=x.X(k_)-46;Y_1=x.Y(M(p_));d.ellipse([X_1-27,Y_1-27,X_1+27,Y_1+27],fill=RD,outline=(255,255,255),width=4);tx(d,X_1,Y_1,q_,F(38,1),(255,255,255),'mm')
        if 'dua' in o:
            if x.p>K.en+1.1:x.circ(K.en+1,M(3656.9),(90,90,90),24);tg(K.en+5.2,3655.2,'1: PECAH',(90,90,90),0,27)
            if x.p>K.z+.5:tg(K.z+4,RT,'2: PUNCA',G2,-38,30)
        if 'dt2' in o:
            for q_,k_,p_ in(('1',K.rt,bw(K.rt)),('2',K.en,ZL)):
                if x.p<(K.rt if q_=='1' else K.y):continue
                X_1=x.X(k_)+(-44 if q_=='1' else 48);Y_1=x.Y(M(p_))+(-8 if q_=='1' else 26);d.ellipse([X_1-25,Y_1-25,X_1+25,Y_1+25],fill=RD if q_=='1' else G2,outline=(255,255,255),width=4);tx(d,X_1,Y_1,q_,F(36,1),(255,255,255),'mm')
        if 'lt' in o and x.p>K.z+.5:x.circ(K.z,M(RT),RD,26);tg(K.z,RT,'LOW TERAKHIR',RD,-50,27)
        if 'ab' in o and x.p>K.e+.5:tg(K.e+1,3651.0,'ATAS?' if b else 'BAWAH?',RD,30,34);tg(K.z+3,RT,'BAWAH?' if b else 'ATAS?',G2,-40,34)
        if 'tlc' in o:
            for k in(1,7,K.l1):
                if x.p>k+.8:x.circ(k,M(bw(k)),AM,20)
        if 'tuc' in o:
            for k in(4,11):
                if x.p>k+.8:x.circ(k,M(at(k)),AM,20)
        if 'tl!' in o and x.p>next((k for k in range(K.b1,K.e+1) if Cr[k][3]<bw(k)),K.e)+.85:tg(min(K.e+5.5,36),3657.6,'TRENDLINE PECAH',RD,0,27)
        if 'tu!' in o and x.p>K.z+.5:tg(K.z-1,RT,'KENA TEMBUS',RD,-34,27)
        if 'R!' in o and 'top1' not in o and x.p>K.z+.6:tg(K.z-2.6,RT,('LOW BARU' if b else 'HIGH BARU'),AM,-30,27)
        if 'moment' in o and x.p>K.b1+.5:kotak(K.b1,min(int(x.p),K.e),3660.1,min(3659,max(3651.3,3660-2.4*(x.p-K.b1))),RD if not b else BLU)
        if 'S!' in o:
            if x.p>K.e-.4:tg(K.e+3.3,K.S1,'PECAH',PU,0,25)
            if x.p>K.e+.6:tg(K.e+3.3,S2,'PECAH',PU,0,25)
        if 'punca' in o and 'ab' not in o and 'dua' not in o and x.p>=K.y-1 and not('haram' in o and 'eng' not in o):tx(x.d,XR-18,x.Y(M((ZL+RT)/2)),'PUNCA',F(34,1),G2,'rm',5)
        elif 'punca' in o and 'ab' not in o and 'dua' not in o and K.z+.5<x.p<K.y-1:x.txt(K.z+4.5,M((ZL+RT)/2),'PUNCA',36,G2,'lm')
        if 'asal' in o:kotak(K.z,K.b1,RT,3657.4,G2);tg(K.z-3,3657.0 if 0 else RT,'FRESH',G2,-30,28)
        if 'eng' in o and x.p>K.en+.6:kotak(K.y,K.en,3660.0,3657.6,wr);tg(K.y-1.5,RT,'ENGULFING FRESH',wr,-32,27)
        if 'mid' in o and x.p>K.mid+.6:kotak(K.midb,K.mid,3655.4,3653.7,(110,110,110));(tg(K.mid+1.2,3655.4,('RETEST' if 'midr' in o else 'TENGAH JALAN'),(110,110,110),-34,26) if 'haram' not in o else None)
        if 'awal' in o and x.p>K.aw+.6:kotak(K.aw-1,K.aw,3657.8,3656.0,(110,110,110));tg(K.aw,3657.8,'SUPPORT BELUM PECAH',(110,110,110),-36,25)
        if 'retest' in o and x.p>K.rt:x.circ(K.rt,M(bw(K.rt)),RD,26);tg(K.rt+.5,bw(K.rt),'RETEST TRENDLINE',RD,46,26)
        if 'top1' in o:
            nb=('BOTTOM 1','BOTTOM 2') if b else ('TOP 1','TOP 2');x.circ(K.r,M(R0),AM,24);tg(K.r,R0,nb[0],AM,-46,25)
            if x.p>K.z+.5:x.circ(K.z,M(RT),AM,24);tg(K.z,RT,nb[1],AM,-46,25)
        if 'ls' in o:
            nb=('LEFT SHOULDER','HEAD');x.circ(K.r,M(R0),AM,24);tg(K.r+2.6,R0,nb[0],AM,-46,24)
            if x.p>K.z+.5:x.circ(K.z,M(RT),AM,24);tg(K.z+(.6 if 'rs' in o else 0),RT,nb[1],AM,-48,25)
            if 'nl' in o and x.p>K.nk+.5:x.line(K.nk-1,K.E,M(NK),BLU,None,w=4);x.txt(K.nk+3.2,M(NK),'NECKLINE',27,BLU,'mm',24*s)
            if 'rs' in o and x.p>K.y:x.circ(K.y,M(3659.0),RD if not b else G2,26);tg(K.y+1.5,3659.6,'RIGHT SHOULDER',RD if not b else G2,-50,25)
        if 'neck' in o:x.line(K.l2-1,K.E,M(S2),BLU,None,w=4);x.txt(K.E-4,M(S2),'NECKLINE',27,BLU,'mm',26*s)
        if 'noob' in o and x.p>K.e-.3:x.circ(K.e,M(3651.7),RD,26);tg(K.e+1.5,3651.3,'NOOB '+arah,RD,48,30)
        if 'noobz' in o and x.p>K.z+.5:x.circ(K.z,M(3659.9),RD,26);tg(K.z-1,RT,'NOOB '+('SELL' if b else 'BUY'),RD,-48,30)
        if 'pro' in o and x.p>K.en+.5:x.circ(K.en,M(3658.2),BLU,26);tg(K.en+1.8,RT,'PRO '+arah,BLU,-34,30)
        if 'flag' in o and x.p>K.y0+3:
            for u,w in((3653.9,3659.6),(3652.0,3657.4)):d.line([x.X(K.y0),x.Y(M(u)),x.X(K.y+.5),x.Y(M(w))],fill=BLU,width=4)
            kotak(K.b1,K.e,3660.1,3651.3,RD if not b else BLU);tg(K.b1-2.6,3654.4,'TIANG',RD,0,27);tg(K.y0+3,3651.0,'FLAG',BLU,0,27)
        if 'dz' in o:
            kotak(2,K.z+1.5,R0+.25,R0-.55,BLU);tg(K.r+2,R0+.25,'DEMAND ZONE' if b else 'SUPPLY ZONE',BLU,-40,26)
            if x.p>K.z+.5:tg(K.z+3,RT,'KENA TEMBUS',RD,-34,27)
        if 'shd' in o and x.p>K.l1+.6:x.circ(K.l1,M(S2-.45),RD,24);tg(K.l1+.4,S2-.45,'SHADOW JE',RD,44,26)
        if 'solid' in o:contoh(d,'blend' in o)
    def contoh(d,dua):
        # contoh candle besar dalam ruang kosong bawah carta
        y0=905;d.rounded_rectangle([60,y0,1000,1150],16,fill=(255,255,255,245),outline=BK,width=4)
        def c(x,o,c_,h,l,col):d.line([x,h,x,l],fill=col,width=5);d.rectangle([x-24,min(o,c_),x+24,max(o,c_)],fill=col)
        if not dua:   # solid sahaja: contoh besar kiri, ayat kanan
            c(170,y0+190,y0+85,y0+60,y0+210,BLU);c(255,y0+75,y0+215,y0+50,y0+232,RED)
            tx(d,350,y0+62,'SOLID ENGULFING',F(52,1),RD,'lm');tx(d,350,y0+130,'1 candle merah, telan terus',F(38,1),BK,'lm');tx(d,350,y0+186,'candle biru sebelum dia',F(38,1),BK,'lm');return
        tx(d,280,y0+30,'SOLID',F(34,1),RD,'mm');c(235,y0+165,y0+100,y0+80,y0+185,BLU);c(310,y0+90,y0+205,y0+70,y0+222,RED)
        if dua:
            d.line([530,y0+20,530,1130],fill=(210,210,210),width=3);tx(d,760,y0+30,'BLEND',F(34,1),RD,'mm');c(675,y0+185,y0+90,y0+72,y0+200,BLU);c(750,y0+85,y0+140,y0+68,y0+155,RED);c(825,y0+138,y0+210,y0+128,y0+226,RED)
    a,z=mula[ks],mula[ks+1];kk=[w.strip('.,') for w in kata[ks]];tn=T[ks][kk.index(nama)]-a if nama in kk else .8;jd='Support pecah > Resistance > Resistance' if b else 'Resistance pecah > Support > Support';bs=' '.join(nama)
    ent=T[je][next((x for x,w in enumerate(kata[je]) if w.lower().startswith('masuk')),0)];hr=[round(M(3658.1)+q*s,2) for q in (.34,.31,.36,.33,.02,0,.05,-.13,-.09,-.16)];mn=tm0+(K.en-3)*5;L=dict(dir=arah,h=hr,sl=M(3660.9),k=K.en,jam=f"{mn//60:02d}:{mn%60:02d}")
    kunci=lambda w:tt[next(x for x,q in enumerate(semua) if q.lower().startswith(w))]
    V=dict(name='mr-maza-mt5-'+v['slug'],au=i,dur=round(dur-.03,2),C=C,under=under,over=over,tsave=tsave,cy=1200,wm=1110,cys=1200 if b else 1280,py=956 if b else 1042,papar=(mula[1],mula[2]) if v.get('papar') else None,pad=(12 if b else 8.4)*rg,top=(9.2 if not b and f in('dtop','hns') else 6.4)*rg,topb=(4.3 if b else 6.0)*rg,tm0=tm0,sp=min(18.1,840/len(C)),cta=(9999,),pos=[],P=P2,HD=HD,CAP=[],steps=list(zip(v['steps'],lk)),
     symn='Gold Spot (simulasi)',disc='SIMULASI. Tak semua setup jadi. Trading berisiko.',foot='Pendidikan sahaja, bukan nasihat kewangan   |   @asyrafmazaofficial',
     hook=(hk,(*v['hook'],'Setup '+nama,v.get('kad',g)),(kunci('tonton'),kunci('video'),kunci('sampai'))),tmap=[[0,0],[1000,1000]],
     lapis=[dict(L,a=.6,b=2.0,z=hk,senyap=1),dict(L,belah=1,a=ent,b=ent+2,z=tsave)],
     sisip=dict(a=a,b=z,beku=hk-.1,p=K.en+.95,hd=[(0,'SETUP MAZA',BKB)],kad=[(0,('SETUP MAZA',bs,'',g)),(max(.35,tn),('SETUP MAZA',bs,jd,g))],huruf=[(max(.35,tn),K.z-2.4,M(3659.7),R_,AM),(max(.35,tn)+.3,K.z-.4,M(3654.3 if f!='side' else 3653.6),S_,PU),(max(.35,tn)+.6,K.z+.8,M(3652.3),S_,PU)]),
     hot=('MAZA','LAYER','PUNCA','Save','SRR','RSS','live'),hits=[(tt[max(3,len(v['hook'][0].split())-1)],2)],clicks=[kunci('tonton')]+[l+q*.2 for l in(.6,ent) for q in range(10)]+[tsave],dings=[a+max(.35,tn),mula[je-1]+.6])
    cp=[]
    for q,w in zip(kata,T):cp+=kapsyen(q,w)
    V['CAP']=[(0,' ')]+cp if cp[0][0]>0 else cp
    if g:
        # hentaman ikut permulaan ayat; pembukaan 3 saat berbeza ikut gaya
        V['hits']=V['hits'][:1]+[(round(mula[j]+.14,2),2) for j in range(1,je+1) if j!=ks]
        l0=V['lapis'][0];w=[p for p in V['P'] if p[0]>=hk-.06]
        if g==2:V['P']=[(0,K.e+.9),(1.5,K.en+.95),(hk-1,K.E+.999)]+w;l0.update(a=1.45,b=2.6)
        elif g==3:V['P']=[(0,K.en+1.3),(hk*.62,K.E+.999)]+w;l0.update(a=0,b=.02)
        elif g==4:V['P']=[(0,K.e+.9),(1.9,K.en+.95),(hk-.9,K.E+.999)]+w;l0.update(a=1.85,b=2.9)
        if v.get('mula'):V['P']=[(0,K.z-v['mula']),(1.4 if v['mula']<2 else 2.2,K.z+.95),(hk-.5,K.E+.999)]+w;l0.update(a=-2,b=-1.9,z=-1)   # hook ikut suara: high/low baru terbentuk depan mata
        V['clicks']=[q for q in V['clicks'] if q>=2.05 or (g==1 and not v.get('mula'))]
        V['kilat']=[]   # Maza AI 1 Jan 2027: tiada flash kuning penuh skrin dan tiada zoom yang memotong label SIMULASI
    V['EM']=(ema(C,14,-1.8*s),ema(C,40,-3*s));return V
ALL=[(lambda i=i:buat(i)) for i in range(len(N))]
