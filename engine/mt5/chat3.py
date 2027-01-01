"""Kilang format CHAT (LOCKED Asyraf, 1 Jan 2027 23:34). Satu konfigurasi setiap video dalam VD. Masa = masa suara yang dah dipadatkan.
  python3 chat3.py sheet N t1 ... | python3 chat3.py video N keluar.mp4"""
import sys,os,subprocess,math
import chat2 as h
from chat2 import *
c=h.c;KL=c.KL;HJ=(20,140,70)
def carta(front,buy,mid,seed,top,h1=None):
    v=dict(slug='x',front=front,buy=0,mid=mid,h1=h1)
    while 1:
        try:C,K=KL.bina(v,seed);break
        except AssertionError:seed+=37
    M=(lambda p:round(7292-p,2)) if buy else (lambda p:round(p,2))
    if buy:C=[[M(o),M(l),M(h_),M(cl)] for o,h_,l,cl in C]
    return C,K,M
def bina_V(D):
    b=D['buy'];C,K,M=carta(D['front'],b,D.get('mid',0),D['seed'],0);s=-1 if b else 1;n=len(C);E=K.E+.999;T=D['T'];R0,S1,S2,RT,ZL=KL.R0,K.S1,KL.S2,KL.RT,KL.ZL
    R_,S_=('S','R') if b else ('R','S');wr=HJ if b else RD;dr='BUY' if b else 'SELL';nr=D.get('noob',dr)
    EA,SA=M(D['ea']),M(D['sa']);a0=K[D['pk']];up=EA>C[a0][0];pA=cross(C,EA,up,a0,a0+1) if 'ea' in D else None;pL=cross(C,SA,SA>EA,a0+1,n)
    N=dict(K,E=E,pA=pA,pL=pL);P=[]
    for t,k,d in D['P']:P.append((t,min(N[k]+d,E)))
    fin=D['hz'];TS=D['tsave']
    def kotak(x,k0,k1,a,b_,cl):x.rect(k0,k1,M(a),M(b_),cl)
    def under(x):
        t=x.t
        if t<D['chat']:x.line(K.l1,None,M(S1),PU,w=4);x.line(max(3,K.l2),None,M(S2),PU,w=4);return
        if t>=T['R'] and not(T['masuk']<=t<TS):x.line(K.r,None,M(R0),OREN,w=4)
        if t>=T['merah']:x.line(K.l1,None,M(S1),PU,w=4);x.line(max(3,K.l2),None,M(S2),PU,w=4)
        if (T['haram']<=t<TS or t>=T['s2']) and D.get('haram',1):x.zone(K.e-1,M(S2-.15),M(S1+.55),RD,None)
        if t>=T['punca']:x.zone(K.z,M(ZL),M(RT),G2,None)
    def over(x):
        t=x.t;d=x.d
        def tg(k,p,q,cl,dy,z=28):x.tag(k,M(p),q,cl,z,0,dy*s)
        if t>=T['R'] and not(T['masuk']<=t<TS):box(d,XR-32,x.Y(M(R0)),R_,26,OREN,(255,255,255),pad=10)
        if t>=T['merah'] or t<D['chat']:
            for q,p in((S_+'1',S1),(S_+'2',S2)):box(d,XR-32,x.Y(M(p)),q,26,PU,(255,255,255),pad=9)
        if D['front']=='side' and D['chat']<=t<T['R']+.3:d.rectangle([x.X(0)-4,min(x.Y(M(R0+.2)),x.Y(M(S2-.2))),x.X(K.z-1),max(x.Y(M(R0+.2)),x.Y(M(S2-.2)))],outline=BLU,width=4);tg(7,S2-1.2,'TUNGGU NEWS',BLU,34,30)
        if D['front']=='dtop' and D['chat']<=t<T['merah']:
            x.circ(K.r,M(R0),OREN,24);tg(K.r,R0,'TOP 1',OREN,-46,27)
            if x.p>K.z+.4:x.circ(K.z,M(RT),OREN,24);tg(K.z+.8,RT,'TOP 2',OREN,-46,27)
        elif T['R']+.3<=t<T['pecah2']+.6 and x.p>K.z+.25:tg(K.z-2.5,RT,D.get('lz','LOW BARU' if b else 'HIGH BARU'),OREN,-34,31)
        if T['merah']<=t<T['pecah2']+.8 and x.p>K.b1+.3:kotak(x,K.b1,min(int(x.p),K.e),3660.1,3651.3 if x.p>K.e else 3656,BLU if b else RD)
        if T['pecah2']<=t<T['pecah2']+1.9:
            if x.p>K.e-.5:tg(K.e+3.6,S1,'PECAH',PU,0,27)
            if x.p>K.e+.3:tg(K.e+3.6,S2,'PECAH',PU,0,27)
        if D.get('mid') and T['cantik']<=t<T['bam']:x.circ(K.mid,M(S1-.1),G2,40);tg(K.mid+1,S1+.5,D['lc'],G2,-62,30)
        if D.get('haram',1) and (T['haram']<=t<TS or t>=T['s2']):tx(d,XR-62,x.Y(M((S1+S2)/2)),'HARAM ZONE',F(40 if t<T['punca']-1.2 or t>=TS else 28,1),RD,'rm',5)
        if t>=T['punca']:tx(d,XR-14 if t<TS else x.X(K.z+3.4),x.Y(M((ZL+RT)/2)),'PUNCA',F(40,1),G2,'rm' if t<TS else 'lm',5)
        if T['punca']+.5<=t<T['eng']:kotak(x,K.z,K.b1,RT,3657.4,G2);tg(K.z-.5,RT,D['lp'],G2,-32,27)
        if (T['eng']+.3<=t<TS or t>T['s3']) and x.p>K.en+.4:kotak(x,K.y,K.en,3660.0,3657.6,wr);tg(K.y-3.0,RT,'ENGULFING FRESH',wr,-34,29)
        if T['masuk']+.2<=t<TS:
            y=x.Y(hr[0])-26*s;d.rectangle([4,y-18,262,y+18],fill=(255,255,255,235));tx(d,12,y,dr+' 0.10  x10',F(30,1),(0,100,220) if b else (196,44,36))
            y=x.Y(M(3660.9))-23*s;d.rectangle([4,y-17,180,y+17],fill=(255,255,255,235));tx(d,12,y,f'SL {M(3660.9):.2f}',F(28,1),(215,50,40))
    c.eng.m.C=C
    q0=[cur(K.en+1,.05+.25*q/9)[3] for q in range(10)];hr=[round(p-.02*(j%3),2) for j,p in enumerate(q0)]
    V=dict(name='chat',au=0,dur=D['DN'],C=C,under=under,over=over,tsave=TS,cy=1200,cys=1200 if b else 1262,py=956 if b else 1012,wm=1110,pad=12 if b else 9.4,top=9.4 if D['front']=='dtop' else 6.6,topb=4.3 if b else 6.0,tm0=D.get('tm0',915),sp=min(18.1,840/n),
     symn='Gold Spot (simulasi)',disc='SIMULASI. Tak semua setup jadi. Trading berisiko.',foot='Pendidikan sahaja, bukan nasihat kewangan   |   @asyrafmazaofficial',
     P=P,hits=[],kilat=[],tmap=[[0,0],[1000,1000]],cta=(9999,),HD=[(0,' ',BKB)]+D['HD'],CAP=[(0,' ')]+D['CAP'],steps=D['steps'],hot=D['hot'],clicks=[],dings=[],
     pos=[dict(dir=nr,en=EA,sl=SA,tp=None,win=0,nopl=1,lab='KENA SL',p0=pA,p1=pL,k=a0,ay=M(3655.4) if D.get('mid') else M(3658.6),lx=-104,ly=(-30 if nr=='SELL' else 34),nolab=[(T['punca']-.9,99)])],hide=[(T['punca']-.9,99)]+([(D['chat'],T['cantik'])] if 'ea' in D and not D.get('mid') else []),
     lapis=[dict(dir=dr,h=hr,sl=M(3660.9),k=K.en,jam='%02d:%02d'%divmod(D.get('tm0',915)+(K.en-2)*5,60),belah=1,senyap=1,a=T['masuk'],b=T['masuk']+1.25,z=TS-.1)])
    if D.get('tiadanoob'):V['pos']=[]
    V['EM']=(ema(C,14,-1.8*s),ema(C,40,-3*s));V['K']=K;return V
W3=lambda *q:[(a,b,k[0] if k else None) for a,b,*k in q]
A=dict(nama='CHAT_A_Dua_Support',front='gen',buy=1,mid=1,seed=6411,ea=3654.35,sa=3656.6,pk='mid',chat=5.62,DN=34.75,WIPE=32.92,tsave=26.15,hz=1,tm0=780,
 tj=('DUA SUPPORT. MANA PERANGKAP?','JAWAPAN MAZA'),jwb=3.44,gegar=[(3.0,2),(5.2,4)],
 CH=[('t',W3(("Maza!",0)),92),('t',W3(("Dua",.94),("support",1.16),("ni",1.46),("sama",1.62),("CANTIK!",2.0,HJ)),78),('t',W3(("Mana",2.54),("satu",2.72),("PERANGKAP?!",2.96,M2)),84),('m',W3(("Yang",3.48),("ATAS",3.66,M2),("tu",4.06),("bro!",4.22)),84),('m',W3(("Tu",4.68),("HARAM",4.86,M2),("ZONE!",5.18,M2)),90)],
 T=dict(R=6.7,merah=8.95,pecah2=11.5,cantik=13.4,bam=15.08,haram=16.9,punca=20.0,eng=22.38,masuk=24.15,s2=28.44,s3=30.9),
 P=[(0,'e',0),(2.4,'mid',.9),(3.6,'en',.5),(5.2,'E',0),(5.58,'E',0),(5.62,'z',-6),(6.3,'z',-2.5),(6.8,'z',.35),(8.6,'z',.97),(9.24,'b1',.3),(11.6,'e',-.1),(11.95,'e',.97),(12.1,'e',1.5),(13.2,'midb',.5),(14.06,'mid',.2),(14.66,'pA',0),(15.0,'pA',.05),(15.1,'pL',0),(17.0,'pL',.4),(19.4,'y',-.5),(21.9,'y',.4),(23.0,'en',.45),(23.95,'en',.985),(24.15,'en',1.05),(25.4,'en',1.3),(25.95,'en',5),(26.12,'E',0),(26.4,'z',-1.5),(27.7,'z',.95),(29.5,'mid',.9),(30.4,'y',.5),(31.1,'en',.97),(31.5,'en',1),(32.5,'E',0),(99,'E',0)],
 lc='SUPPORT ATAS, CANTIK?',lp='BIRU MULA NAIK SINI',
 HD=[(5.62,'TENGOK NI!',BKB),(6.3,'1. SUPPORT PECAH',OREN),(8.9,'2. BIRU PECAH 2 RESISTANCE',PU),(12.0,'DIA TURUN BALIK',BKB),(14.06,'RAMAI TERUS BUY!',RD),(15.08,'BAM! KENA SL!',RD),(16.84,'SEBAB NI HARAM ZONE!',RD),(18.72,'TUNGGU SUPPORT BAWAH!',G2),(22.38,'3. ENGULFING FRESH KAT PUNCA',G2),(24.7,'SETUP SRR',BKB),(26.15,'SAVE SETUP SRR NI!',BKB)],
 CAP=[(5.7,'Eh tengok ni!'),(6.33,'Support PECAH dulu!'),(7.52,'Market terus buat low baru!'),(8.87,'Pastu biru, biru, BIRU!'),(10.42,'2 resistance terus PECAH!'),(11.97,'Dia turun balik'),(12.8,'sentuh support atas tadi'),(14.03,'Ramai terus BUY!'),(15.05,'BAM!'),(15.45,'KENA SL!'),(16.35,'Why?!'),(16.8,'Sebab tu resistance'),(17.87,'yang baru PECAH!'),(18.7,'Maza tunggu'),(19.35,'support BAWAH!'),(20.0,'Kat PUNCA-nya'),(20.77,'tempat biru tadi'),(21.65,'start NAIK!'),(22.35,'Engulfing fresh keluar'),(23.67,'baru Maza MASUK!'),(24.67,'Ni la setup SRR!'),(26.17,'Save video ni!'),(26.9,'1. Support PECAH dulu'),(28.4,'2. Jangan buy kat HARAM ZONE'),(30.0,'3. Engulfing fresh kat PUNCA'),(32.05,'baru ENTRY!')],
 steps=[('Support pecah, 2 resistance pecah',26.94),('Jangan buy kat haram zone',28.44),('Tunggu engulfing fresh kat punca',31.1)],
 hentam=[(3.0,.075),(5.2,.09),(6.78,.05),(11.6,.05),(15.1,.1),(24.26,.05),(28.06,.035),(32.42,.04)],bam=15.1)
B=dict(nama='CHAT_B_News_Full_Margin',front='side',buy=0,mid=0,seed=7719,noob='BUY',ea=3659.6,sa=3657.9,pk='z',chat=5.85,DN=33.15,WIPE=31.32,tsave=24.2,hz=1,haram=0,tm0=1170,
 tj=('NEWS KELUAR. FULL MARGIN?','JAWAPAN MAZA'),jwb=2.65,gegar=[(1.9,2),(2.7,3),(4.75,4)],
 CH=[('t',W3(("Maza!",0)),92),('t',W3(("News",.79),("dah",1.03),("keluar!",1.17)),80),('t',W3(("FULL",1.69,M2),("MARGIN",1.87,M2),("jom?!",2.25)),88),('m',W3(("STOP",2.67,M2),("bro!",3.09)),104),('m',W3(("Dulu",3.71),("Maza",3.97),("pun",4.35),("FULL",4.55,M2),("MARGIN",4.71,M2),("time",5.13),("news!",5.33)),78)],
 T=dict(R=7.9,merah=11.2,pecah2=13.6,cantik=9.6,bam=10.89,haram=99,punca=18.85,eng=19.49,masuk=22.2,s2=26.83,s3=29.9),
 P=[(0,'z',-3),(1.2,'z',.9),(2.6,'b1',.9),(4.4,'e',.9),(5.8,'e',1.5),(5.85,'z',-7),(6.75,'z',-1),(7.95,'z',.1),(8.5,'z',.5),(10.35,'pA',0),(10.8,'pA',.05),(10.95,'pL',0),(11.35,'b1',.8),(13.7,'e',-.1),(14.1,'e',.97),(16.0,'y0',.2),(17.5,'y0',3),(19.3,'y',.4),(20.2,'en',.45),(21.7,'en',.985),(22.2,'en',1.05),(23.45,'en',1.3),(24.0,'en',5),(24.17,'E',0),(24.45,'z',-2),(26.2,'z',.9),(28.0,'e',.9),(29.1,'y',.4),(29.9,'en',.97),(30.2,'en',1),(31.0,'E',0),(99,'E',0)],
 lz='NEWS: TEMBUS ATAS',lc='',lp='MERAH MULA JATUH SINI',
 HD=[(5.85,'TENGOK NI!',BKB),(6.75,'NEWS KELUAR, TEMBUS ATAS',OREN),(9.65,'SEMUA KEJAR BUY!',RD),(10.89,'BAM! KENA SL!',RD),(12.7,'DUA SUPPORT PECAH',PU),(16.13,'MAZA TAK KEJAR DAH!',G2),(17.55,'TUNGGU KAT PUNCA',G2),(19.49,'ENGULFING FRESH KAT PUNCA',G2),(22.87,'SETUP RSS',BKB),(24.2,'SAVE SETUP RSS NI!',BKB)],
 CAP=[(5.9,'Eh tengok ni!'),(6.7,'News keluar'),(7.4,'harga terus TEMBUS atas!'),(8.9,'High baru!'),(9.6,'Semua orang kejar BUY!'),(10.86,'BAM!'),(11.28,'Merah, merah, MERAH!'),(12.77,'2 support terus PECAH!'),(14.28,'Yang kejar tadi'),(15.13,'kena SL!'),(16.1,'Sekarang Maza tak kejar dah!'),(17.52,'Maza tunggu dia naik balik'),(18.76,'kat PUNCA-nya!'),(19.45,'Engulfing fresh keluar'),(20.8,'risk dah KIRA'),(21.65,'baru Maza MASUK!'),(22.83,'Ni la setup RSS!'),(24.22,'Save video ni!'),(25.0,'1. Jangan kejar candle news'),(26.8,'2. Tunggu 2 support PECAH'),(28.4,'3. Engulfing fresh kat PUNCA'),(30.5,'baru ENTRY!')],
 steps=[('Jangan kejar candle news',25.05),('Tunggu 2 support pecah',27.9),('Engulfing fresh kat punca',29.9)],
 hentam=[(1.9,.06),(2.7,.09),(4.75,.07),(8.2,.06),(10.93,.1),(13.75,.05),(22.3,.05),(30.85,.04)],bam=10.95)
CC=dict(nama='CHAT_C_Jangan_Beli_Tiket',front='dtop',buy=0,mid=0,seed=8823,tiadanoob=1,ea=3659.6,sa=3657.9,pk='z',chat=5.98,DN=30.7,WIPE=28.86,tsave=23.5,hz=1,haram=0,tm0=600,
 tj=('NAK BELI TIKET? BACA NI DULU','JAWAPAN MAZA'),jwb=2.62,gegar=[(1.95,1),(2.7,2),(5.4,4)],
 CH=[('t',W3(("Maza!",0)),92),('t',W3(("Kelas",.81),("Maza",1.07),("ni",1.41),("JAMIN",1.61,M2),("UNTUNG",1.93,M2),("ke?!",2.33)),80),('m',W3(("TAK",2.65,M2),("bro!",2.97)),110),('m',W3(("Nak",3.65),("yang",3.83),("JANJI",3.97,M2),("UNTUNG,",4.25,M2)),78),('m',W3(("jangan",4.77),("beli",5.1),("TIKET",5.35,M2),("ni!",5.63)),84)],
 T=dict(R=8.55,merah=11.65,pecah2=13.7,cantik=99,bam=99,haram=99,punca=16.2,eng=16.87,masuk=19.4,s2=25.55,s3=26.9),
 P=[(0,'r',-2),(2.6,'l2',.5),(5.9,'z',.5),(5.98,'r',-1),(7.5,'z',-3),(8.65,'z',.35),(10.3,'z',.9),(11.5,'z',.99),(11.8,'b1',.3),(13.8,'e',-.1),(14.25,'e',.97),(15.2,'e',1.6),(16.8,'y',.4),(17.5,'en',.45),(18.9,'en',.985),(19.4,'en',1.05),(20.65,'en',1.3),(21.6,'en',4),(23.35,'E',0),(23.7,'z',-2),(25.2,'e',.9),(26.2,'y',.4),(26.9,'en',.97),(27.6,'en',2),(28.5,'E',0),(99,'E',0)],
 lc='',lp='MERAH MULA JATUH SINI',
 HD=[(5.98,'MAZA AJAR BACA CHART',BKB),(8.1,'1. RESISTANCE PECAH',OREN),(9.15,'ORANG DAH GATAL NAK BUY',RD),(10.71,'MAZA? TUNGGU!',G2),(11.7,'2. MERAH PECAH 2 SUPPORT',PU),(14.25,'MAZA BELUM MASUK LAGI',BKB),(15.21,'TUNGGU KAT PUNCA',G2),(16.87,'3. ENGULFING FRESH KAT PUNCA',G2),(21.6,'KENA SL PUN, KAU TAHU KENAPA',BKB),(23.5,'SAVE 3 SYARAT NI!',BKB)],
 CAP=[(5.97,'Maza ajar cara BACA CHART!'),(7.44,'Eh tengok ni!'),(8.12,'Resistance PECAH!'),(9.1,'Orang dah gatal tangan'),(10.18,'nak BUY!'),(10.68,'Maza?! TUNGGU!'),(11.7,'Merah, merah, MERAH!'),(12.88,'2 support terus PECAH!'),(14.22,'Pun Maza BELUM masuk!'),(15.18,'Tunggu dia naik balik'),(16.18,'kat PUNCA-nya!'),(16.84,'Engulfing fresh keluar'),(18.14,'risk dah KIRA'),(18.92,'baru Maza MASUK!'),(19.88,'Kalau kena SL pun'),(20.96,'kau TAHU kenapa!'),(22.1,'Ni la setup RSS!'),(23.56,'Save video ni!'),(24.32,'1. Tunggu SETUP'),(25.52,'2. Kira RISK dulu'),(26.74,'3. Tak ada setup'),(28.0,'jangan ENTRY!')],
 steps=[('Tunggu setup',24.5),('Kira risk dulu',25.97),('Tak ada setup, jangan entry',27.3)],
 hentam=[(1.95,.06),(2.7,.1),(5.4,.08),(8.65,.05),(11.2,.05),(13.85,.05),(19.5,.05),(28.4,.04)],bam=None)
VD=[A,B,CC]
for D in VD:D['hot']=('PECAH','SL','HARAM','PUNCA','MASUK','RSS','SRR','Save','SELL','BUY','BAM','ENTRY','MERAH','BIRU','TEMBUS','KIRA','TUNGGU','RISK','SETUP','BAWAH')
D=None;V=None
def pasang(i):
    global D,V
    D=VD[i];V=bina_V(D);c.CH=D['CH'];h.LY=[h.susun(b) for b in c.CH];h.CH_=D['chat'];h.JWB=D['jwb'];h.TJ=D['tj'];h.GEGAR=D['gegar']
def gambar(t):
    im=c.eng.frame(t,V)
    if D['bam'] and D['bam']<=t<D['bam']+.3:ImageDraw.Draw(im,'RGBA').rectangle([0,0,W,H],fill=(235,30,30,int(130*(1-(t-D['bam'])/.3))))
    if t<D['chat']:h.chat(im,t)
    z=1
    for b,g in D['hentam']:
        if b<=t<b+.35:z=max(z,1+g*math.exp(-(t-b)/.09))
    if z>1.003:
        w,hh=W/z,H/z;im=im.resize((W,H),Image.BICUBIC,box=((W-w)/2,(H-hh)*.3,(W+w)/2,(H-hh)*.3+hh))
    u=(t-D['WIPE'])/.36
    if u>0:
        d=ImageDraw.Draw(im,'RGBA');q=random.Random(4)
        for k in range(12):
            g=max(0,min(1,u*1.7-q.random()*.7));d.rectangle([k*90,H-int(H*g*g*(3-2*g)),k*90+90,H],fill=(24,62,214) if k%3 else (226,66,46))
        if u>1:
            v=min(1,(u-1)/.35);d.rectangle([0,0,W,H],fill=(*NV,int(225*v)));AF=lambda z:ImageFont.truetype('/home/claude/ov/anton.ttf',z);y=int((1-v)*50)
            d.text((540,820+y),"3 HARI WEBINAR",font=AF(96),fill=(255,255,255,int(255*v)),anchor='mm');d.text((540,960+y),"BLUEPRINT TOP TRADER",font=AF(112),fill=(*h.EM,int(255*v)),anchor='mm')
            d.line([190,1050,190+int(700*v),1050],fill=h.EM,width=6);d.text((540,1110),"20, 21, 22 JANUARI 2027",font=PF(54),fill=(255,255,255,int(255*max(0,min(1,(u-1.35)/.3)))),anchor='mm')
            d.text((540,1180),"9 malam, Zoom",font=PF(38),fill=(200,210,230,int(255*max(0,min(1,(u-1.5)/.3)))),anchor='mm')
    return im
def enc(a):
    i,j,f0,f1=a;pasang(i);q=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r','30','-i','-','-c:v','libx264','-crf','19','-preset','fast','-threads','1','-pix_fmt','yuv420p',f'/tmp/mt5/e{i}_{j}.mp4'],stdin=subprocess.PIPE)
    for k in range(f0,f1):q.stdin.write(gambar(k/30).tobytes())
    q.stdin.close();return q.wait()
if __name__=='__main__':
    i=int(sys.argv[2]);pasang(i)
    if sys.argv[1]=='sheet':
        ts=[float(x) for x in sys.argv[3:]];n=7;r=-(-len(ts)//n);S=Image.new('RGB',(n*280,r*494),(90,90,90))
        for j,t in enumerate(ts):S.paste(gambar(t).resize((274,487)),((j%n)*280,j//n*494))
        S.save(f'/tmp/mt5/c3_{i}.png');print(D['nama'],dict(V['K']),V['pos'] and (V['pos'][0]['p0'],V['pos'][0]['p1']),V['lapis'][0]['h'][:3])
    else:
        from render import fx
        n=round(D['DN']*30)
        with Pool(2) as p:assert not any(p.map(enc,[(i,0,0,n//2),(i,1,n//2,n)]))
        st=[b[1][0][1] for b in D['CH'][1:]];T=D['T'];g=[a for a,_ in D['gegar']]
        fx(f'/tmp/mt5/e{i}.wav',D['DN'],st*2+[T['masuk']+k*.138 for k in range(10)]+[q for _,q in D['steps']],[D['CH'][-1][1][0][1],T['punca'],T['eng']],[(g[0],0),(g[-1],0)]+([(D['bam'],0)] if D['bam'] else [])+[(T['masuk']+.1,0)])
        open(f'/tmp/mt5/el{i}.txt','w').write(f"file 'e{i}_0.mp4'\nfile 'e{i}_1.mp4'\n")
        subprocess.run(['ffmpeg','-y','-v','error','-f','concat','-i',f'/tmp/mt5/el{i}.txt','-i',f'/tmp/mt5/e{i}.wav','-c:v','copy','-c:a','aac','-b:a','160k','-t',str(D['DN']),'-movflags','+faststart',sys.argv[3]],check=True);print(os.path.getsize(sys.argv[3]))
