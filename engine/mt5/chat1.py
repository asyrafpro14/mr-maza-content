"""Iklan format CHAT (Asyraf, 1 Jan 2027): hook suara Maza + chat keluar ikut perkataan, kemudian chart terangkan sebab, kemudian CTA webinar.
  python3 chat1.py sheet t1 t2 ...   |   python3 chat1.py video keluar.mp4   (gambar + SFX; suara dan CTA disambung dalam sandbox ElevenLabs)"""
import sys,os,subprocess,wave
os.environ.setdefault('NASKHAH','naskhah_seed3')
import eng
from eng import *
import kilang as KL
from multiprocessing import Pool
NV=(15,27,51);EM=(231,206,124);BKB=(15,15,15);OREN=(200,95,0)
_cap,_taj=eng.caption,eng.tajuk
eng.caption=lambda d,t,CAP,*a,**k:None if not [q for q in CAP if q[0]<=t][-1][1].strip() else _cap(d,t,CAP,*a,**k)
eng.tajuk=lambda d,q,*a,**k:None if not q.strip() else _taj(d,q,*a,**k)
POP='/usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf'
@lru_cache(None)
def PF(z):return ImageFont.truetype(POP,z)
DUR=54.6;WIPE=52.62;CHAT=12.15   # masa skrip asal
# Ayat 'kat punca' dirakam semula ('puncanya', sebelum ini kedengaran 'puncak'): peta masa baru <-> asal
TM=[(0,0),(35.33,35.33),(36.24,37.0),(38.58,39.28),(99,99.70)]   # (asal, baru)
def _mp(t,a,b):
    for p,q in zip(TM,TM[1:]):
        if t<=q[a]:return p[b]+(q[b]-p[b])*(t-p[a])/(q[a]-p[a])
    return t
asal=lambda t:_mp(t,1,0)
baru=lambda t:_mp(t,0,1)
from PIL import ImageChops
MASK=Image.new('L',(W,H),255);_m=ImageDraw.Draw(MASK);_m.rectangle([0,0,W,446],fill=0)
for _y in range(446,476):_m.line([0,_y,W,_y],fill=int(255*(_y-446)/30))
# ---------- CHAT: (siapa, [(kata, saat, warna)], saiz)
M1,M2=(20,24,32),(216,30,24)
W_=lambda s,c=None:[(a,b,c) for a,b in s]
CH=[
 ('t',W_([("Maza!",0)]),76),
 ('t',W_([("Entry",1.1),("aku",1.46),("dah",1.66)])+[("CANTIK!",1.82,(20,140,70))],66),
 ('t',W_([("Kenapa",2.72)])+[("SL",3.36,M2),("KENA",3.66,M2)]+W_([("jugak?!",4.0)]),76),
 ('t',W_([("Lepas",4.98),("tu,",5.4),("baru",5.8),("harga",6.22),("jalan!",6.48)]),64),
 ('m',W_([("Maza",7.3),("jawab",7.62),("satu",7.92),("je.",8.4)]),60),
 ('m',W_([("Arah",9.06),("dah",9.4)])+[("BETUL!",9.55,(20,140,70))],66),
 ('m',W_([("Tempat",10.26),("masuk",10.66),("je",11.1),("yang",11.34)])+[("SALAH!",11.52,M2)],72)]
def susun(b):
    f=PF(b[2]);mw=700;L=[[]];x=0;sp=f.getlength(' ')
    for w in b[1]:
        g=f.getlength(w[0])
        if L[-1] and x+g>mw:L.append([]);x=0
        L[-1].append((w,x,g));x+=g+sp
    lh=int(b[2]*1.28);return L,max(q[1]+q[2] for l in L for q in l),lh*len(L)
LY=[susun(b) for b in CH]
def lewah(u):   # pop: 0.7 -> 1.06 -> 1
    return .7+.36*min(1,u/.11) if u<.11 else 1.06-.06*min(1,(u-.11)/.09)
def chat(im,t):
    d=ImageDraw.Draw(im,'RGBA');kl=max(0,(t-(CHAT-.32))/.32);k2=kl*kl
    d.rectangle([0,0,W,H],fill=(9,15,30,int(205*(1-k2))))
    lay=Image.new('RGBA',(W,H),(0,0,0,0));e=ImageDraw.Draw(lay)
    # jumlah tinggi chat yang dah keluar; skrol bila lebih bawah
    y=0;pos=[]
    for b,(L,w,h) in zip(CH,LY):
        t0=b[1][0][1];u=1 if t0<=0 else max(0,min(1,(t-t0+.05)/.2))
        pos.append(y);y+=(h+58+30)*u
    tunggu=7.0 if t<7.25 else None
    extra=110 if tunggu and t>=6.95 else 0
    top=486-max(0,y+extra-790)
    for b,(L,w,h),py in zip(CH,LY,pos):
        t0=b[1][0][1]
        if t<t0-.05:continue
        u=1 if t0<=0 else t-t0+.05;k=1 if t0<=0 else lewah(u);me=b[0]=='m'
        bw,bh=w+76,h+58;x0=(W-52-bw) if me else 52;yy=top+py
        L2=Image.new('RGBA',(int(bw)+60,int(bh)+40),(0,0,0,0));g=ImageDraw.Draw(L2)
        g.rounded_rectangle([20,10,20+bw,10+bh],34,fill=EM if me else (255,255,255))
        if me:g.polygon([(20+bw-34,10+bh-30),(20+bw+22,10+bh+4),(20+bw-70,10+bh)],fill=EM)
        else:g.polygon([(54,10+bh-30),(0,10+bh+4),(90,10+bh)],fill=(255,255,255))
        f=PF(b[2]);lh=int(b[2]*1.28)
        for j,l in enumerate(L):
            for (wd,tw,c),x,gw in l:
                if t<tw:continue
                q=min(1,(t-tw)/.12) if tw>0 else 1;cy=10+29+lh*j+lh/2+(1-q)*14
                col=c or (NV if me else M1);g.text((20+38+x,cy),wd,font=f,fill=(*col,int(255*q)),anchor='lm')
        if k!=1:
            s=(max(1,int(L2.width*k)),max(1,int(L2.height*k)));L2=L2.resize(s,Image.BICUBIC)
        gx=(x0+bw+40-L2.width) if me else x0-20
        if c_gegar(b,t):gx+=int(9*np_sin(t*95))
        lay.alpha_composite(L2,(max(0,int(gx)),max(0,int(yy)-10))) if int(yy)-10>=0 else lay.alpha_composite(L2.crop((0,min(L2.height-1,10-int(yy)),L2.width,L2.height)),(max(0,int(gx)),0))
    if extra:   # Maza tengah menaip
        yy=top+y;e.rounded_rectangle([W-52-190,yy,W-52,yy+92],34,fill=(*EM,255))
        for j in range(3):
            r=10+4*max(0,np_sin(t*11-j*1.1));cx=W-52-190+50+j*45;e.ellipse([cx-r,yy+46-r,cx+r,yy+46+r],fill=(*NV,255))
    # kepala: topeng supaya buih skrol hilang kemas bawah tajuk
    a_=lay.getchannel('A');a_=ImageChops.multiply(a_,MASK);lay.putalpha(a_)
    if k2:lay=geser(lay,int(-1500*k2))
    im.paste(lay,(0,0),lay);d=ImageDraw.Draw(im,'RGBA')
    o=int(-500*k2);tj="KENA SL DULU, BARU HARGA JALAN?" if t<9.0 else "JAWAPAN MAZA"
    box(d,540,338+o,tj,62,(215,30,20) if t<9 else (20,140,70),(255,255,255),980,24)
    if t<8.6:tx(d,540,418,"Contoh soalan trader",F(28,1),(190,200,220),'mm')
def np_sin(x):
    import math;return math.sin(x)
def c_gegar(b,t):return b[2]==76 and 3.6<=t<3.95
def geser(l,dy):
    r=Image.new('RGBA',l.size,(0,0,0,0));r.paste(l,(0,dy));return r
def buat():
    seed=5170
    while 1:
        try:C,K=KL.bina(dict(slug='chat',front='gen',buy=0,mid=1),seed);break
        except AssertionError:seed+=37
    R0,S1,S2,RT,ZL=KL.R0,KL.S1,KL.S2,KL.RT,KL.ZL;n=len(C);E=K.E+.999
    EA,SA=3654.35,3656.6;pA=cross(C,EA,False,K.mid,K.mid+1);pL=cross(C,SA,True,K.mid+1,n)
    def under(x):
        t=x.t
        if t<CHAT:x.line(K.l1,None,S1,PU,w=4);x.line(K.l2,None,S2,PU,w=4);return
        if 13.5<=t<40.3 or t>=44.05:x.line(K.r,None,R0,OREN,w=4)
        if 16.8<=t:x.line(K.l1,None,S1,PU,w=4);x.line(K.l2,None,S2,PU,w=4)
        if 29.5<=t<44.08 or 47.2<=t:x.zone(K.e-1,S2-.15,S1+.55,RD,None)
        if 35.3<=t:x.zone(K.z,ZL,RT,G2,None)
    def over(x):
        t=x.t;d=x.d
        def tg(k,p,q,c,dy,z=28):x.tag(k,p,q,c,z,0,dy)
        if 13.5<=t<40.3 or t>=44.05:box(d,XR-32,x.Y(R0),'R',26,OREN,(255,255,255),pad=10)
        if t>=16.8 or t<CHAT:
            for q,p in(('S1',S1),('S2',S2)):box(d,XR-32,x.Y(p),q,26,PU,(255,255,255),pad=9)
        if 14.5<=t<21:tg(K.z-2.5,RT,'HIGH BARU',OREN,-34,31)
        if 17.3<=t<21 and x.p>K.b1+.4:x.rect(K.b1,min(int(x.p),K.e),3660.1,3651.3 if x.p>K.e else 3656,RD)
        if 19.7<=t<21.9:
            if x.p>K.e-.5:tg(K.e+3.6,S1,'PECAH',PU,0,27)
            if x.p>K.e+.3:tg(K.e+3.6,S2,'PECAH',PU,0,27)
        if 24.2<=t<27.1:x.circ(K.mid,S1-.1,G2,40);tg(K.mid+1,S1+.5,'NAMPAK CANTIK',G2,-62,30)
        if (29.5<=t<33.4 or 47.2<=t<49.5):tx(d,XR-62,x.Y((S1+S2)/2),'HARAM ZONE',F(40,1),RD,'rm',5)
        elif 33.4<=t<44.08 or t>=49.5:tx(d,XR-62,x.Y((S1+S2)/2),'HARAM ZONE',F(28,1),RD,'rm',5)
        if 33.9<=t<35.3:tg(K.z+6,RT,'MAZA TUNGGU KAT ATAS',G2,-20,34)
        if t>=35.3:
            tx(d,XR-14 if t<44 else x.X(K.z+3.4),x.Y((ZL+RT)/2),'PUNCA',F(40,1),G2,'rm' if t<44 else 'lm',5)
        if 36.2<=t<38.6:x.rect(K.z,K.b1,RT,3657.4,G2);tg(K.z-1,RT,'MERAH MULA JATUH SINI',G2,-32,27)
        if (39.2<=t<44 or t>50.4) and x.p>K.en+.4:x.rect(K.y,K.en,3660.0,3657.6,RD);tg(K.y-3.0,RT,'ENGULFING FRESH',RD,-34,29)
    hr=[round(cur(K.en+1,.05+.25*q/9)[3]-.02*(q%3),2) for q in range(10)]   # harga masa jari tekan
    _o=over
    def over(x):
        _o(x)
        if 40.9<=x.t<44:
            d=x.d;y=x.Y(max(hr));d.rectangle([4,y-44,262,y-8],fill=(255,255,255,235));tx(d,12,y-26,'SELL 0.10  x10',F(30,1),(196,44,36));y=x.Y(3660.9);d.rectangle([4,y-40,180,y-6],fill=(255,255,255,235));tx(d,12,y-23,'SL 3660.90',F(28,1),(215,50,40))
    V=dict(name='chat1',au=0,dur=DUR,C=C,under=under,over=over,tsave=44.08,cy=1200,cys=1262,py=1012,wm=1110,pad=9.4,top=6.6,topb=6.0,tm0=915,sp=min(18.1,840/n),
     symn='Gold Spot (simulasi)',disc='SIMULASI. Tak semua setup jadi. Trading berisiko.',foot='Pendidikan sahaja, bukan nasihat kewangan   |   @asyrafmazaofficial',
     P=[(0,K.mid+.25),(1.4,pA+.02),(3.4,pL-.03),(3.62,pL),(5.0,K.y+.3),(5.9,K.en+.6),(8.4,E),(CHAT-.1,E),(CHAT-.05,K.z-6),(13.2,K.z-3.5),(14.5,K.z+.35),(16.2,K.z+.97),(17.35,K.b1+.3),(19.8,K.e-.1),(20.7,K.e+.97),(21.1,K.e+1.5),(22.6,K.midb+.3),(24.6,K.mid+.25),(26.45,pA),(27.3,pA+.05),(28.62,pL),(32,pL+.5),(35.0,K.y-.5),(38.0,K.y+.4),(39.5,K.en+.45),(40.3,K.en+.985),(40.6,K.en+1.05),(42.45,K.en+1.3),(43.6,K.en+5.5),(44.05,E),(44.3,K.z-1.5),(46.5,K.z+.95),(48.7,K.mid+.9),(49.9,K.y+.5),(50.75,K.en+.97),(51.2,K.en+1),(52.2,E),(99,E)],
     pos=[dict(dir='SELL',en=EA,sl=SA,tp=None,win=0,nopl=1,lab='KENA SL',p0=pA,p1=pL,k=K.mid,ay=3655.4,lx=-104,ly=-30,nolab=[(33.3,99)])],
     hide=[(33.3,DUR+1)],hits=[],kilat=[],tmap=[[0,0],[1000,1000]],cta=(9999,),
     HD=[(0,' ',BKB),(CHAT,'TENGOK NI',BKB),(13.9,'1. RESISTANCE PECAH',OREN),(17.2,'2. MERAH PECAH 2 SUPPORT',PU),(21.1,'HARGA NAIK BALIK',BKB),(25.4,'RAMAI TERUS TEKAN SELL',RD),(28.6,'HABIS. KENA SL.',RD),(30.5,'TEMPAT NI HARAM ZONE',RD),(33.6,'TUNGGU KAT ATAS LAGI',G2),(38.6,'3. ENGULFING FRESH KAT PUNCA',G2),(41.3,'SETUP RSS',BKB),(44.08,'SAVE SETUP RSS NI',BKB)],
     steps=[('Resistance pecah, 2 support pecah',45.1),('Jangan sell kat haram zone',47.2),('Tunggu engulfing fresh kat punca',50.75)],
     hot=('PECAH','SL','HARAM','PUNCA','MASUK','RSS','Save','SELL'),
     lapis=[dict(dir='SELL',h=hr,sl=3660.9,k=K.en,jam='18:00',belah=1,senyap=1,a=40.6,b=42.4,z=44.0)],
     CAP=[(0,' '),(12.3,'Tengok ni'),(13.1,'Mula-mula'),(13.8,'resistance PECAH'),(15.25,'Harga buat high baru'),(16.8,'Lepas tu merah'),(17.88,'merah, MERAH!'),(19.08,'2 support PECAH'),(20.2,'sekali jalan'),(21.1,'Harga pun naik balik'),(22.5,'sentuh support yang dah pecah'),(24.2,'Nampak cantik kan?'),(25.45,'Ramai terus tekan SELL'),(27.15,'Haa, kat situ lah'),(28.6,'SL KENA!'),(29.55,'Tempat tu Maza panggil'),(31.2,'HARAM ZONE'),(32.4,'Maza sabar dulu'),(33.65,'Maza tunggu kat atas lagi'),(35.35,'Kat PUNCA'),(36.2,'tempat candle merah tadi'),(37.65,'mula jatuh'),(38.6,'Engulfing fresh keluar'),(40.1,'baru Maza MASUK'),(41.35,'Setup ni nama dia'),(42.8,'RSS'),(44.05,'Save video ni'),(45.05,'1. Resistance pecah'),(47.2,'2. Jangan sell kat HARAM ZONE'),(49.5,'3. Engulfing fresh kat PUNCA')],
     clicks=[1.4,3.62,7.3,26.45]+[40.6+k*.19 for k in range(10)]+[45.1,47.2,49.5],dings=[9.55,35.35,42.8])
    V['EM']=(ema(C,14,-1.8),ema(C,40,-3));V['K']=K;return V
V=buat()
def gambar(t):
    t=asal(t)
    im=eng.frame(t,V)
    for h in(28.62,):
        if h<=t<h+.3:ImageDraw.Draw(im,'RGBA').rectangle([0,0,W,H],fill=(235,30,30,int(110*(1-(t-h)/.3))))
    if t<CHAT:chat(im,t)
    u=(t-WIPE)/.42    # candle naik penuhkan skrin, kemudian kad webinar
    if u>0:
        d=ImageDraw.Draw(im,'RGBA');q=random.Random(4)
        for k in range(12):
            g=max(0,min(1,u*1.7-q.random()*.7));d.rectangle([k*90,H-int(H*g*g*(3-2*g)),k*90+90,H],fill=(24,62,214) if k%3 else (226,66,46))
        if u>1:
            v=min(1,(u-1)/.35);d.rectangle([0,0,W,H],fill=(*NV,int(225*v)));AF=lambda z:ImageFont.truetype('/home/claude/ov/anton.ttf',z)
            y=int((1-v)*50);d.text((540,820+y),"3 HARI WEBINAR",font=AF(96),fill=(255,255,255,int(255*v)),anchor='mm');d.text((540,960+y),"BLUEPRINT TOP TRADER",font=AF(112),fill=(*EM,int(255*v)),anchor='mm')
            d.line([190,1050,190+int(700*v),1050],fill=EM,width=6);d.text((540,1110),"20, 21, 22 JANUARI 2027",font=PF(54),fill=(255,255,255,int(255*max(0,min(1,(u-1.35)/.3)))),anchor='mm')
            d.text((540,1180),"9 malam, Zoom",font=PF(38),fill=(200,210,230,int(255*max(0,min(1,(u-1.5)/.3)))),anchor='mm')
    return im
def enc(a):
    j,f0,f1=a;q=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r','30','-i','-','-c:v','libx264','-crf','19','-preset','fast','-threads','1','-pix_fmt','yuv420p',f'/tmp/mt5/c{j}.mp4'],stdin=subprocess.PIPE)
    for k in range(f0,f1):q.stdin.write(gambar(k/30).tobytes())
    q.stdin.close();return q.wait()
if __name__=='__main__':
    os.makedirs('/tmp/mt5',exist_ok=True)
    if sys.argv[1]=='sheet':
        ts=[float(x) for x in sys.argv[2:]];c=6;r=-(-len(ts)//c);M=Image.new('RGB',(c*330,r*584),(90,90,90))
        for i,t in enumerate(ts):M.paste(gambar(t).resize((324,576)),((i%c)*330,i//c*584))
        M.save('/tmp/mt5/chat.png');print(V['pos'][0]['p0'],V['pos'][0]['p1'],dict(V['K']),len(V['C']))
    else:
        from render import fx
        n=round(baru(DUR)*30)
        with Pool(2) as p:assert not any(p.map(enc,[(0,0,n//2),(1,n//2,n)]))
        fx('/tmp/mt5/cfx.wav',baru(DUR),[baru(q) for q in V['clicks']],[baru(q) for q in V['dings']],[(3.62,0),(28.62,0)]);open('/tmp/mt5/cl.txt','w').write("file 'c0.mp4'\nfile 'c1.mp4'\n")
        subprocess.run(['ffmpeg','-y','-v','error','-f','concat','-i','/tmp/mt5/cl.txt','-i','/tmp/mt5/cfx.wav','-c:v','copy','-c:a','aac','-b:a','160k','-t',str(baru(DUR)),'-movflags','+faststart',sys.argv[2]],check=True);print(os.path.getsize(sys.argv[2]))
