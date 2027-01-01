"""Format CHAT versi HYPE (Asyraf, 1 Jan 2027 23:21): ayat borak ('Direction dah betul, tempat entry kau je yang salah'), rentak ikut suara asli Maza (~2.9 kata/s), energy tinggi.
  python3 chat2.py sheet t1 ... | python3 chat2.py video keluar.mp4     (masa = masa suara baru)"""
import sys,os,subprocess,math
import chat1 as c
from chat1 import *
TM=[(0,0),(1.4,1.0),(3.62,2.6),(5.9,3.9),(8.4,5.0),(12.15,6.15),(13.9,6.86),(14.5,7.4),(15.25,7.96),(16.84,9.3),(17.35,9.62),(19.8,11.74),(21.1,12.18),(22.5,12.96),(24.2,13.52),(25.5,14.45),(26.45,14.9),(27.15,15.2),(28.62,15.5),(29.55,17.25),(31.2,17.82),(32.4,18.84),(33.65,19.3),(35.33,20.18),(36.24,21.0),(38.02,22.2),(38.58,22.74),(40.1,23.98),(40.6,24.3),(42.4,25.55),(42.8,25.76),(44.05,26.48),(45.1,27.32),(47.2,28.94),(49.5,30.66),(50.75,31.72),(52.62,33.62),(54.6,35.42)]
c.TM=TM
asal=c.asal;baru=c.baru;CH_=6.15;DN=35.42
V=c.V
V['CAP']=[(0,' ')]+[(asal(a)+.001,b) for a,b in((6.2,'Eh tengok ni!'),(6.84,'Resistance PECAH!'),(7.92,'Market terus buat high baru!'),(9.27,'Pastu merah, merah, MERAH!'),(10.78,'2 support terus PECAH!'),(12.14,'Dia naik balik'),(12.8,'kat support tadi'),(13.48,'Nampak cantik kan?!'),(14.5,'Ramai terus SELL!'),(15.47,'BAM!'),(15.92,'KENA SL!'),(16.82,'Why?!'),(17.3,'Sebab tu HARAM ZONE, bro!'),(18.8,'Maza tunggu ATAS lagi!'),(20.14,'Kat PUNCA-nya'),(20.96,'tempat merah tadi'),(21.86,'start JATUH!'),(22.7,'Engulfing fresh keluar'),(23.95,'baru Maza MASUK!'),(24.97,'Ni la setup RSS!'),(26.5,'Save video ni!'),(27.28,'1. Resistance PECAH'),(28.9,'2. Jangan sell kat HARAM ZONE'),(30.62,'3. Engulfing fresh kat PUNCA'),(32.7,'baru ENTRY!'))]
V['hot']=('PECAH','SL','HARAM','PUNCA','MASUK','RSS','Save','SELL','BAM','ENTRY','MERAH','JATUH','ATAS')
V['HD']=[(0,' ',BKB)]+[(asal(a)+.001,b,k) for a,b,k in((6.15,'TENGOK NI!',BKB),(6.84,'1. RESISTANCE PECAH',OREN),(9.27,'2. MERAH PECAH 2 SUPPORT',PU),(12.14,'DIA NAIK BALIK',BKB),(14.5,'RAMAI TERUS SELL!',RD),(15.47,'BAM! KENA SL!',RD),(17.25,'SEBAB NI HARAM ZONE!',RD),(18.8,'TUNGGU ATAS LAGI!',G2),(22.7,'3. ENGULFING FRESH KAT PUNCA',G2),(24.97,'SETUP RSS',BKB),(26.48,'SAVE SETUP RSS NI!',BKB))]
# ---------- CHAT
c.CH=[('t',W_([("Maza!",0)]),92),
 ('t',W_([("Entry",.8),("aku",1.12),("dah",1.28)])+[("CANTIK!",1.44,(20,140,70))],80),
 ('t',W_([("Kenapa",2.06)])+[("SL",2.54,M2),("DULU?!",2.84,M2)],96),
 ('m',W_([("Direction",3.34),("dah",3.78)])+[("BETUL!",3.9,(20,140,70))],78),
 ('m',W_([("Tempat",4.5)])+[("ENTRY",4.8,M2)]+W_([("kau",5.18),("je",5.44),("yang",5.54)])+[("SALAH!",5.66,M2)],90)]
def susun(b):
    f=PF(b[2]);mw=800;L=[[]];x=0;sp=f.getlength(' ')
    for w in b[1]:
        g=f.getlength(w[0])
        if L[-1] and x+g>mw:L.append([]);x=0
        L[-1].append((w,x,g));x+=g+sp
    lh=int(b[2]*1.24);return L,max(q[1]+q[2] for l in L for q in l),lh*len(L)
LY=[susun(b) for b in c.CH]
JWB=3.34;TJ=('KENA SL DULU, BARU JALAN?','JAWAPAN MAZA');GEGAR=[(2.6,2),(2.9,2),(5.7,4)]   # (saat, nombor buih)
def lewah(u):return .55+.57*min(1,u/.09) if u<.09 else 1.12-.12*min(1,(u-.09)/.09)
def chat(im,t):
    d=ImageDraw.Draw(im,'RGBA');kl=max(0,(t-(CH_-.26))/.26);k2=kl*kl
    d.rectangle([0,0,W,H],fill=(9,15,30,int(195*(1-k2))))
    lay=Image.new('RGBA',(W,H),(0,0,0,0));e=ImageDraw.Draw(lay);y=0;pos=[]
    for b,(L,w,h) in zip(c.CH,LY):
        t0=b[1][0][1];u=1 if t0<=0 else max(0,min(1,(t-t0+.05)/.14));pos.append(y);y+=(h+60+28)*u
    top=490-max(0,y-800)
    for ib,(b,(L,w,h),py) in enumerate(zip(c.CH,LY,pos)):
        t0=b[1][0][1]
        if t<t0-.04:continue
        u=1 if t0<=0 else t-t0+.04;k=1 if t0<=0 else lewah(u);me=b[0]=='m';bw,bh=w+80,h+60
        L2=Image.new('RGBA',(int(bw)+60,int(bh)+40),(0,0,0,0));g=ImageDraw.Draw(L2);f=PF(b[2]);lh=int(b[2]*1.24)
        g.rounded_rectangle([20,10,20+bw,10+bh],36,fill=EM if me else (255,255,255))
        if me:g.polygon([(20+bw-34,10+bh-30),(20+bw+24,10+bh+4),(20+bw-70,10+bh)],fill=EM)
        else:g.polygon([(54,10+bh-30),(-2,10+bh+4),(90,10+bh)],fill=(255,255,255))
        for j,l in enumerate(L):
            for (wd,tw,cl),x,gw in l:
                if t<tw:continue
                q=min(1,(t-tw)/.1) if tw>0 else 1;cy=10+30+lh*j+lh/2;z=b[2] if q>=1 else int(b[2]*(1.45-.45*q))   # perkataan hentam masuk
                g.text((60+x+gw/2,cy),wd,font=PF(z),fill=(*(cl or (NV if me else M1)),int(255*min(1,q*1.6))),anchor='mm')
        if k!=1:L2=L2.resize((max(1,int(L2.width*k)),max(1,int(L2.height*k))),Image.BICUBIC)
        gx=(W-44-bw+bw+40-L2.width) if me else 24
        for a,q_ in GEGAR:
            if a<=t<a+.28 and q_==ib:gx+=14*math.sin(t*110)*(1-(t-a)/.28)
        oy=int(top+py)-10;cr=max(0,-oy);lay.alpha_composite(L2.crop((0,min(cr,L2.height-1),min(L2.width,W),L2.height)),(int(max(0,min(gx,W-min(L2.width,W)))),max(0,oy)))
    a_=ImageChops.multiply(lay.getchannel('A'),MASK);lay.putalpha(a_)
    if k2:lay=geser(lay,int(-1600*k2))
    im.paste(lay,(0,0),lay);d=ImageDraw.Draw(im,'RGBA');o=int(-500*k2);bt=t>=JWB
    z=1+.14*max(0,1-(t-JWB)/.16) if bt else 1
    box(d,540,338+o,TJ[1] if bt else TJ[0],int(66*z),(20,140,70) if bt else (215,30,20),(255,255,255),920,24)
    if not bt:tx(d,540,424,"Contoh soalan trader",F(28,1),(190,200,220),'mm')
HENTAM=[(2.6,.075),(3.96,.05),(5.72,.09),(7.4,.05),(11.74,.05),(15.5,.1),(17.82,.05),(24.58,.05),(28.42,.035),(33.06,.04)]
def gambar(t):
    o=asal(t);im=c.eng.frame(o,V)
    for h in(15.5,):
        if h<=t<h+.3:ImageDraw.Draw(im,'RGBA').rectangle([0,0,W,H],fill=(235,30,30,int(130*(1-(t-h)/.3))))
    if t<CH_:chat(im,t)
    z=1
    for b,g in HENTAM:
        if b<=t<b+.35:z=max(z,1+g*math.exp(-(t-b)/.09))
    if z>1.003:
        w,h=W/z,H/z;im=im.resize((W,H),Image.BICUBIC,box=((W-w)/2,(H-h)*.3,(W+w)/2,(H-h)*.3+h))
    u=(t-33.62)/.36
    if u>0:
        d=ImageDraw.Draw(im,'RGBA');q=random.Random(4)
        for k in range(12):
            g=max(0,min(1,u*1.7-q.random()*.7));d.rectangle([k*90,H-int(H*g*g*(3-2*g)),k*90+90,H],fill=(24,62,214) if k%3 else (226,66,46))
        if u>1:
            v=min(1,(u-1)/.35);d.rectangle([0,0,W,H],fill=(*NV,int(225*v)));AF=lambda z:ImageFont.truetype('/home/claude/ov/anton.ttf',z);y=int((1-v)*50)
            d.text((540,820+y),"3 HARI WEBINAR",font=AF(96),fill=(255,255,255,int(255*v)),anchor='mm');d.text((540,960+y),"BLUEPRINT TOP TRADER",font=AF(112),fill=(*EM,int(255*v)),anchor='mm')
            d.line([190,1050,190+int(700*v),1050],fill=EM,width=6);d.text((540,1110),"20, 21, 22 JANUARI 2027",font=PF(54),fill=(255,255,255,int(255*max(0,min(1,(u-1.35)/.3)))),anchor='mm')
            d.text((540,1180),"9 malam, Zoom",font=PF(38),fill=(200,210,230,int(255*max(0,min(1,(u-1.5)/.3)))),anchor='mm')
    return im
def enc(a):
    j,f0,f1=a;q=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r','30','-i','-','-c:v','libx264','-crf','19','-preset','fast','-threads','1','-pix_fmt','yuv420p',f'/tmp/mt5/d{j}.mp4'],stdin=subprocess.PIPE)
    for k in range(f0,f1):q.stdin.write(gambar(k/30).tobytes())
    q.stdin.close();return q.wait()
if __name__=='__main__':
    if sys.argv[1]=='sheet':
        ts=[float(x) for x in sys.argv[2:]];n=6;r=-(-len(ts)//n);M=Image.new('RGB',(n*330,r*584),(90,90,90))
        for i,t in enumerate(ts):M.paste(gambar(t).resize((324,576)),((i%n)*330,i//n*584))
        M.save('/tmp/mt5/chat2.png')
    else:
        from render import fx
        n=round(DN*30)
        with Pool(2) as p:assert not any(p.map(enc,[(0,0,n//2),(1,n//2,n)]))
        fx('/tmp/mt5/dfx.wav',DN,[.8,2.06,3.34,4.5]*2+[24.3+k*.138 for k in range(10)]+[27.32,28.94,30.66],[3.9,20.18,25.76],[(2.6,0),(5.7,0),(15.5,0),(24.58,0)])
        open('/tmp/mt5/dl.txt','w').write("file 'd0.mp4'\nfile 'd1.mp4'\n")
        subprocess.run(['ffmpeg','-y','-v','error','-f','concat','-i','/tmp/mt5/dl.txt','-i','/tmp/mt5/dfx.wav','-c:v','copy','-c:a','aac','-b:a','160k','-t',str(DN),'-movflags','+faststart',sys.argv[2]],check=True);print(os.path.getsize(sys.argv[2]))
