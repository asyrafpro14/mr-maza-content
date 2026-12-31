import sys,os,subprocess
from PIL import Image,ImageDraw,ImageFont
from functools import lru_cache
W,H,FPS=1080,1920,30
L='/usr/share/fonts/truetype/liberation/LiberationSans'
@lru_cache(None)
def F(s,b=0,n=0): return ImageFont.truetype(L+('Narrow' if n else '')+('-Bold' if b else '-Regular')+'.ttf',s)
BLU=(1,5,173);RED=(234,62,37);BK=(15,15,15);G=(95,95,95);LN=(200,200,200);GD=(255,214,64);GN=(20,140,70)
C=[[3633.44,3636.38,3632.61,3635.59],[3635.43,3636.44,3633.02,3633.32],[3633.3,3636.01,3633.0,3635.5],[3635.41,3636.2,3633.34,3633.69],[3633.7,3635.01,3633.18,3634.27],[3634.3,3637.62,3633.32,3634.4],[3634.42,3635.49,3631.21,3632.02],[3632.0,3632.39,3628.89,3629.27],[3629.27,3631.19,3628.37,3631.03],[3631.01,3631.81,3629.68,3631.01],[3631.05,3633.28,3630.55,3633.28],[3633.26,3634.12,3631.8,3632.24],[3632.2,3633.42,3630.93,3632.98],[3632.75,3634.03,3631.43,3634.03],[3633.77,3634.56,3632.87,3634.14],[3634.14,3635.07,3633.37,3633.88],[3633.84,3633.84,3630.01,3631.47],[3631.48,3633.05,3629.7,3632.61],[3632.61,3633.11,3631.39,3632.65],[3632.67,3633.72,3631.98,3633.34],[3633.22,3633.28,3628.46,3629.06],[3629.14,3629.73,3627.45,3628.69],[3628.82,3630.97,3627.32,3629.8],[3629.96,3633.06,3629.96,3631.28],[3631.33,3633.65,3631.28,3632.51],[3632.51,3632.98,3631.92,3632.73],[3632.51,3634.32,3632.26,3633.78],[3633.83,3637.3,3633.52,3636.61],[3636.43,3639.58,3635.13,3638.78],[3638.78,3640.32,3637.7,3639.06],[3639.05,3640.51,3637.24,3638.6],[3638.63,3638.63,3635.79,3636.32],[3636.26,3636.26,3634.28,3634.59]]
VO=[75,69,59,50,58,58,52,59,53,41,47,47,41,41,44,46,63,63,60,69,56,67,76,49,29,22,25,36,31,34,34,62,3]
E1=[(5.9,3640.9),(8.1,3640.4),(10.9,3640),(14.9,3639.5),(19,3638.95),(22,3638.4),(26,3637.95),(29,3637.96),(32,3637.88)]
E2=[(0,3639.95),(2,3639.95),(5,3639.55),(7,3638.85),(9,3638.25),(12,3637.65),(15,3637.2),(16,3636.98),(19,3636.55),(22,3635.7),(24,3635.4),(26,3635.24),(27,3635.3),(30,3635.7),(32,3635.67)]
EN,SL,RS,S1,S2=3633.78,3636.28,3635.07,3628.37,3627.32
TE,TS=4.84,9.5
def ip(k,t):
    if t<=k[0][0]:return k[0][1]
    for (a,x),(b,y) in zip(k,k[1:]):
        if t<=b:return x+(y-x)*(t-a)/(b-a)
    return k[-1][1]
def es(k,t):
    if t<=k[0][0]:return k[0][1]
    for (a,x),(b,y) in zip(k,k[1:]):
        if t<=b:
            u=(t-a)/(b-a);return x+(y-x)*u*u*(3-2*u)
    return k[-1][1]
P=[(0,26.2),(1.3,26.75),(3.3,26.93),(TE,27),(6.4,27.07),(8.3,27.13),(TS,27.645),(10.2,27.86),(11.4,28),(13.5,28.6),(16,29),(23,29.5),(29.8,30),(30.9,30.75),(31.5,31.3),(32.4,32),(35.4,32.999),(99,32.999)]
def cur(i,f):
    o,h,l,c=C[i];pts=[o,l,h,c] if c>=o else [o,h,l,c]
    d=[abs(b-a) for a,b in zip(pts,pts[1:])];s=f*sum(d);hi=lo=x=o
    for a,b,q in zip(pts,pts[1:],d):
        x=b if s>=q else a+(b-a)*s/q
        hi=max(hi,x);lo=min(lo,x)
        if s<q:break
        s-=q
    return o,hi,lo,x
XR,YT,YB,HI,LO=930,176,1330,3644.9,3621.4
X=lambda k:16+k*21.6
Y=lambda v:YB-(v-LO)/(HI-LO)*(YB-YT)
def tx(d,x,y,s,f,c,a='lm',st=0,sc=(255,255,255)): d.text((x,y),s,font=f,fill=c,anchor=a,stroke_width=st,stroke_fill=sc)
def dash(d,x0,x1,y,c,w=2,on=6,off=5):
    x=x0
    while x<x1: d.line([x,y,min(x+on,x1),y],fill=c,width=w);x+=on+off
def box(d,x,y,s,z,bg,fg,mw=940,pad=16):
    while F(z,1).getlength(s)>mw:z-=2
    w=F(z,1).getlength(s)/2+pad;d.rounded_rectangle([x-w,y-z*.72,x+w,y+z*.72],12,fill=bg);tx(d,x,y,s,F(z,1),fg,'mm')
def icon(d,n,x,y,c):
    if n==0:
        for s,q in((-14,1),(14,-1)):d.line([x+s,y-20,x+s,y+20],fill=c,width=5);d.line([x+s-10,y+q*9,x+s,y+q*20,x+s+10,y+q*9],fill=c,width=5)
    if n==1:
        for s,o in((-12,4),(12,-4)):d.line([x+s,y-24+o,x+s,y+24+o],fill=c,width=4);d.rectangle([x+s-7,y-13+o,x+s+7,y+13+o],fill=c)
    if n==2:d.rounded_rectangle([x-22,y-22,x+22,y+22],5,outline=c,width=5);d.line([x-13,y+8,x-3,y-5,x+4,y+4,x+14,y-9],fill=c,width=4)
    if n==3:d.arc([x-23,y-23,x+23,y+23],200,520,fill=c,width=5);d.line([x,y-12,x,y+2,x+9,y+8],fill=c,width=4)
    if n==4:d.ellipse([x-19,y-19,x+19,y+19],outline=c,width=6);d.ellipse([x-6,y-6,x+6,y+6],outline=c,width=4)
CAP=[(0,"Harga dah sampai resistance"),(1.92,"Kau sell tak kat sini?"),(3.44,"Ramai yang terus tekan sell"),(5.36,"Stop loss letak atas sikit"),(7.04,"25 pips"),(8.24,"Satu candle je..."),(9.44,"TEMBUS!"),(10.24,"Kena stop loss"),(11.52,"Ni bukan chart rekaan"),(12.96,"Ni harga gold betul"),(14.4,"24 Disember"),(15.84,"Jadi kenapa dia tembus?"),(17.6,"1. Tengok bawah ni"),(19.28,"Dia sapu low lama dulu"),(21.4,"baru dia naik"),(22.28,"2. Tengok cara dia naik"),(24.24,"5 candle biru berderet"),(26.04,"satu merah pun takde"),(27.6,"Momentum macam tu"),(28.84,"kau pergi lawan"),(29.84,"Lepas kau kena"),(31.16,"baru dia jatuh"),(32.16,"Sakit kan?"),(33.12,"Tapi nak sell sekarang pun"),(34.96,"belum lagi"),(35.84,"R dah pecah"),(36.88,"Tapi 2 support bawah ni"),(38.48,"belum pecah"),(39.44,"Harga pun belum balik ke punca"),(41.48,"Baru 1 daripada 3"),(43.52,"jadi duduk tepi dulu"),(45.04,"Save chart ni"),(46,"Nak belajar lebih detail"),(47.32,"klik link di bio"),(48.6,"claim 7 ebook + 7 e-video"),(50.72,"PERCUMA")]
def frame(t):
    im=Image.new('RGB',(W,H),(255,255,255));d=ImageDraw.Draw(im,'RGBA')
    pr=ip(P,t);i=int(pr);cc=cur(i,pr-i);px=cc[3]
    # toolbar
    y=128;tx(d,34,y,"M5",F(46,1,1),G)
    d.line([412,y,430,y],fill=G,width=5);d.line([444,y,462,y],fill=G,width=5);d.line([437,y-25,437,y-7],fill=G,width=5);d.line([437,y+7,437,y+25],fill=G,width=5)
    d.text((540,y),"f",font=ImageFont.truetype('/usr/share/fonts/truetype/liberation/LiberationSerif-Italic.ttf',62),fill=G,anchor='mm')
    d.rectangle([620,y-6,642,y+18],outline=G,width=4);d.ellipse([632,y-26,662,y+4],outline=G,width=4);d.polygon([(648,y-4),(632,y+22),(664,y+22)],outline=G,fill=(255,255,255),width=4)
    d.pieslice([893,y-23,939,y+23],90,270,fill=(205,92,76));d.pieslice([893,y-23,939,y+23],-90,90,fill=(74,128,230));d.ellipse([901,y-15,931,y+15],fill=(235,235,235));d.line([916,y-9,916,y+1,922,y+7],fill=(130,140,150),width=4)
    d.rounded_rectangle([994,y-18,1044,y+18],5,fill=(74,128,230));d.rounded_rectangle([994,y-18,1019,y+18],5,fill=(205,92,76));d.rounded_rectangle([1006,y-8,1032,y+8],6,fill=(215,215,215))
    # frame, grid, axis
    d.line([0,YT,XR,YT],fill=LN,width=2);d.line([XR,YT,XR,1412],fill=LN,width=2)
    v=3622.0
    while v<HI-.3:
        yy=Y(v);dash(d,0,XR,yy,(240,240,240),1,4,6);d.line([XR,yy,XR+6,yy],fill=LN,width=2)
        if abs(v-px)>.55:tx(d,XR+13,yy,f"{v:.2f}",F(27),BK)
        v+=1.7
    for k in(2,14,26,38):
        x=X(k);d.line([x,1412,x,1420],fill=LN,width=2)
        for q in range(YT,YB,10):d.line([x,q,x,q+4],fill=(242,242,242))
        m=18*60+5+k*5
        tx(d,x+8,1434,f"24 Dec {m//60}:{m%60:02d}",F(26),BK) if k<38 else None
    for E in(E1,E2):
        q=[(X(k),Y(p)) for k,p in E if k<=pr];
        if len(q)>1:d.line(q,fill=(218,218,218),width=2)
    # watermark
    tx(d,452,1160,"@asyrafmazaofficial",F(44),(228,228,228),'mm')
    # zones
    if t<29.8:
        d.rectangle([X(13),Y(RS),XR,Y(3634.12)],fill=(255,170,60,60));d.line([X(13),Y(RS),XR,Y(RS)],fill=(225,120,0),width=2)
        tx(d,XR-10,Y(RS)-18 if t<TE else Y(3634.6),"RESISTANCE",F(25,1),(200,95,0),'rm')
    if 24.2<=t<29.8:d.rounded_rectangle([X(22)-13,Y(3634.7),X(26)+13,Y(3627)],8,outline=(1,5,173),width=4)
    if t>=36.9:
        for v,n in((S1,"S1"),(S2,"S2")):
            k0=8 if n=="S1" else 22;d.line([X(k0),Y(v),XR,Y(v)],fill=(120,40,160),width=3);tx(d,XR-10,Y(v)+(-18 if n=="S1" else 20),n+("  belum pecah" if t>=38.4 else ""),F(27,1),(120,40,160),'rm',3)
    if t>=40.6:
        d.rectangle([X(29)-10,Y(3640.51),XR,Y(3638.78)],fill=(1,5,173,34),outline=BLU,width=3);tx(d,XR-10,Y(3639.65),"PUNCA",F(27,1),BLU,'rm')
    # candles
    for k in range(i+1):
        o,h,l,c=C[k] if k<i else cc;x=round(X(k));col=BLU if c>o else RED if c<o else BK
        d.line([x,Y(h),x,Y(l)],fill=col,width=2);a,b=sorted((Y(o),Y(c)));d.rectangle([x-5,a,x+5,max(b,a+1)],fill=col)
        vh=VO[k]*.72*(1 if k<i else pr-i);d.rectangle([x-4,1410-vh,x+4,1410],fill=(38,84,200) if c>=o else (236,85,50))
    d.line([0,YB,W,YB],fill=LN,width=2);d.line([0,1412,W,1412],fill=LN,width=2)
    tx(d,10,1348,"Volumes",F(25),BK);tx(d,XR+13,1348,"1450",F(27),BK);tx(d,XR+13,1396,"0",F(27),BK)
    # bid / ask
    ask=px+.16;dash(d,0,XR,Y(ask),RED,2);dash(d,0,XR,Y(px),(62,98,150),2)
    d.rectangle([XR+5,Y(ask)-17,1076,Y(ask)+17],fill=(233,51,35));tx(d,XR+13,Y(ask),f"{ask:.2f}",F(27),(255,255,255))
    d.rectangle([XR+5,Y(px)-17,1078,Y(px)+17],fill=(62,98,150));tx(d,XR+13,Y(px),f"{px:.2f}",F(27),(255,255,255))
    # header
    d.text((10,184),"XAUUSD",font=F(28,1),fill=BK);x=10+F(28,1).getlength("XAUUSD")+10
    d.polygon([(x,195),(x+14,195),(x+7,207)],fill=BK);d.text((x+24,184)," M5, "+" ".join(f"{q:.2f}" for q in cc),font=F(28),fill=BK)
    d.text((10,219),"Gold Spot",font=F(28),fill=BK);d.text((10,254),"Harga sebenar 24 Dis. Entry contoh, untuk pendidikan",font=F(23),fill=(120,120,120))
    # position
    if TE<=t<TS:
        pl=(EN-px)*10;dash(d,0,XR,Y(EN),GN,3,14,7);s=f"SELL 0.1   {pl:+.2f}"
        w=F(27,1).getlength(s);d.rectangle([4,Y(EN)+4,w+20,Y(EN)+38],fill=(255,255,255,225));tx(d,12,Y(EN)+21,s,F(27,1),GN if pl>=0 else (205,30,20))
        if t>5.4:
            dash(d,0,XR,Y(SL),(215,30,20),3,14,7);d.rectangle([4,Y(SL)-38,190,Y(SL)-4],fill=(255,255,255,225));tx(d,12,Y(SL)-21,f"SL {SL:.2f}",F(27,1),(215,30,20))
    if TE<=t<35.8:
        x=X(26);yy=Y(3634.32)-4;d.polygon([(x-11,yy-15),(x+11,yy-15),(x,yy)],fill=(215,30,20));d.rectangle([x-4,yy-30,x+4,yy-14],fill=(215,30,20))
        if t>=TS:
            a=(X(26),Y(EN));b=(X(27),Y(SL));d.line([a,b],fill=(215,30,20),width=3);d.ellipse([b[0]-9,b[1]-9,b[0]+9,b[1]+9],fill=(255,255,255),outline=(215,30,20),width=4)
            if t<17.5 or t>29.8:box(d,X(27)-122,Y(SL)-14,"SL HIT  -25.00",29,(215,30,20),(255,255,255),pad=12)
    if 18.2<=t<24.2:
        d.line([X(8),Y(S1),X(24),Y(S1)],fill=(120,40,160),width=3)
        for k,v,s,t0 in((8,S1,"Low lama",18.2),(22,S2,"Low baru, kena sapu",19.4)):
            if t>=t0:x=X(k);d.ellipse([x-24,Y(v)-24,x+24,Y(v)+24],outline=(215,30,20),width=5);tx(d,x,Y(v)+46,s,F(29,1),(215,30,20),'mm',4)
    if 24.2<=t<29.8:
        for j in range(5):
            if t>24.3+j*.3:x=X(22+j);tx(d,x,Y(3626.5),str(j+1),F(30,1),BLU,'mm')
    if t>=35.9:tx(d,X(28)-8,Y(3640.1),"R PECAH",F(29,1),BLU,'rm',4)
    # order bar
    d.rectangle([0,1456,325,1552],fill=(223,223,223));d.rectangle([755,1456,W,1552],fill=(223,223,223));d.line([0,1455,W,1455],fill=LN,width=2);d.line([0,1553,W,1553],fill=LN,width=2)
    for x,s,q in((16,"SELL",px),(771,"BUY",ask)):
        tx(d,x,1476,s,F(25),BK);u=f"{q:.2f}";tx(d,x+68,1535,u[:-2],F(40,1,1),BK,'ls');tx(d,x+68+F(40,1,1).getlength(u[:-2]),1535,u[-2:],F(66,1,1),BK,'ls')
    tx(d,540,1504,"0.1",F(37),BK,'mm');d.line([372,1500,384,1511,396,1500],fill=BK,width=6);d.line([684,1511,696,1500,708,1511],fill=BK,width=6)
    d.rounded_rectangle([52,1562,1028,1702],68,fill=(249,249,249),outline=(238,238,238),width=2);d.rounded_rectangle([250,1572,454,1692],60,fill=(233,233,233))
    for n,(x,s) in enumerate(((163,"Quotes"),(352,"Chart"),(540,"Trade"),(727,"History"),(915,"Settings"))):
        c=(40,110,235) if n==1 else BK;icon(d,n,x,1610,c);tx(d,x,1666,s,F(25,1 if n==1 else 0),c,'mm')
    tx(d,540,1742,"Join webinar hujung bulan ni   |   @asyrafmazaofficial",F(29),(135,135,135),'mm')
    # push-in
    z=es([(8.6,1),(9.6,1.16),(11.2,1.16),(12.2,1)],t)
    if z>1.002:
        w,h=W/z,H/z;y0=(H-h)*.3;im=im.resize((W,H),Image.BICUBIC,box=(W-w,y0,W,y0+h));d=ImageDraw.Draw(im,'RGBA')
    if TS<=t<TS+.3:d.rectangle([0,0,W,H],fill=(235,30,30,int(110*(1-(t-TS)/.3))))
    # overlays
    hd="SELL KAT RESISTANCE NI?" if t<9.5 else "KENA SL. SATU CANDLE JE." if t<15.8 else "KENAPA RESISTANCE NI TEMBUS?" if t<29.8 else "NAK SELL SEKARANG? CHECK 3 BENDA NI" if t<46 else "LINK DI BIO: 7 EBOOK + 7 E-VIDEO PERCUMA"
    box(d,540,338,hd,54,(215,30,20) if t<15.8 else (15,15,15) if t<46 else GD,(255,255,255) if t<46 else BK,900,22)
    if t>=35.84:
        d.rounded_rectangle([24,1056,640,1232],14,fill=(255,255,255,245),outline=BK,width=3)
        for j,(s,t0,ok) in enumerate((("R dah pecah",36,1),("2 support pecah",38.5,0),("Harga balik ke punca",40.2,0))):
            y=1088+j*56;d.rounded_rectangle([42,y-20,82,y+20],6,outline=BK,width=3)
            if t>=t0:
                d.rounded_rectangle([42,y-20,82,y+20],6,fill=(30,160,80) if ok else (215,30,20))
                if ok:d.line([51,y,59,y+10,74,y-10],fill=(255,255,255),width=6)
                else:d.line([52,y-10,72,y+10],fill=(255,255,255),width=6);d.line([72,y-10,52,y+10],fill=(255,255,255),width=6)
            tx(d,100,y,s+(" (belum)" if t>=t0 and not ok else ""),F(35,1),BK)
    c=[q for q in CAP if q[0]<=t][-1];hot=any(q in c[1] for q in("TEMBUS!","stop loss","belum","Save","PERCUMA","duduk"))
    zz=int(60*(.88+.12*min(1,(t-c[0])/.12)));box(d,540 if t<35.8 else 540,1290 if t>=35.8 else 1262,c[1],zz,(0,0,0,235),GD if hot else (255,255,255),860,22)
    return im
if __name__=='__main__':
    if sys.argv[1]=='still':
        for t in sys.argv[2:]:frame(float(t)).save(f'm{t}.png')
    else:
        a,b=int(sys.argv[2]),int(sys.argv[3])
        q=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r','30','-i','-','-c:v','libx264','-crf','18','-preset','veryfast','-threads','1','-pix_fmt','yuv420p','tmp_'+sys.argv[1]],stdin=subprocess.PIPE)
        for k in range(a,b):q.stdin.write(frame(k/FPS).tobytes())
        q.stdin.close()
        if q.wait()==0:os.rename('tmp_'+sys.argv[1],sys.argv[1])
