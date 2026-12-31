import sys,random
import m,eng
from m import *
from ui import toolbar,bottom
random.seed(23);C=[]
R0,S1,S2,RT=3641.2,3638.0,3636.2,3643.4
def leg(a,b,n,lo,hi):
    p=a
    for k in range(1,n+1):
        q=b if k==n else a+(b-a)*k/n+random.uniform(-.9,.9)
        q=min(max(q,lo+.35),hi-.35)
        C.append([round(p,2),round(min(hi,max(p,q)+random.uniform(.1,1.0)),2),round(max(lo,min(p,q)-random.uniform(.1,1.0)),2),round(q,2)]);p=round(q+random.uniform(-.06,.06),2)
    return p
p=leg(3637.6,3640.6,6,3636.5,R0);C[-1][1]=R0
p=leg(p,3637.0,4,S2,R0);C[-1][2]=S2;l2=len(C)-1
p=leg(p,3640.5,6,S2+.6,R0);C[-1][1]=R0
p=leg(p,3638.6,3,S1,R0);C[-1][2]=S1;l1=len(C)-1
p=leg(p,3641.9,4,S1+.2,3642.3)
def add(*v): C.append(list(v));return len(C)-1
iZ=add(3641.9,RT,3641.7,3642.9)
iR=add(3642.9,3643.1,3640.5,3640.8);add(3640.8,3641.1,3638.4,3638.7);add(3638.7,3638.8,3636.6,3636.8);iA=add(3636.8,3637.0,3635.0,3635.3)
add(3635.3,3635.6,3634.0,3634.6)
p=leg(3634.6,3641.3,8,3634.2,3641.6)
iB=add(3641.3,3642.7,3640.9,3641.2)
p=leg(3641.2,3634.4,10,3633.6,3641.9)
N=len(C);m.C=C
def solve(i,v,up):
    best=0
    for q in range(1001):
        x=cur(i,q/1000)[3]
        if (x>=v if up else x<=v):return i+q/1000
    return None
EA,LA,EB,LB,TB=3636.0,3638.5,3642.0,3644.5,3637.0
pA=solve(iA,EA,False);pL=next(q for q in(solve(i,LA,True) for i in range(iA+1,iB)) if q);pB=solve(iB,EB,True);pT=next(q for q in(solve(i,TB,False) for i in range(iB+1,N)) if q)
E_=N-.001
P=[(0,pA-.02),(.5,pA+.1),(1.6,pA+.9),(3.35,pL),(4.3,pB),(5.35,pT),(6,E_),(6.3,E_),(8.6,iZ-1.6),(9.4,iZ-1.5),(10.3,iZ+.1),(11.9,iZ+1),(12.8,iZ+1),(14.65,pA-.03),(15.6,pA-.02),(17.75,pA-.01),(17.95,pA+.1),(18.7,iA+1.8),(20.1,pL),(21,pL+.25),(23.6,pL+1),(28.8,pL+2),(31.4,pL+2.2),(33.4,pB),(34.1,iB+1),(35.35,pT),(37.5,E_),(99,E_)]
hc=[c[3] for c in C]
def ema(n,o):
    e=hc[0]+o;r=[]
    for c in hc:e+=(c-e)*2/(n+1);r.append(e)
    return r
EM=(ema(14,2.6),ema(40,4.2))
LO,HI=3628.4,3648.2
X=lambda k:14+k*18.1
Y=lambda v:YB-(v-LO)/(HI-LO)*(YB-YT)
RD=(215,30,20);GN2=(20,140,70)
CAP=[(0,"2 trader, dua-dua sell gold"),(2.47,"Seorang kena SL"),(3.78,"seorang dapat 50 pips"),(6.04,"Chart sama"),(6.98,"Beza dia satu je"),(8.29,"tempat entry"),(9.31,"Tengok ni"),(10.11,"R pecah dulu"),(11.2,"harga buat high baru"),(12.73,"Lepas tu candle merah"),(13.96,"terus pecah 2 support"),(15.56,"Trader A nampak support pecah"),(17.35,"terus dia sell kat sini"),(18.76,"Harga naik balik..."),(19.78,"STOP LOSS"),(20.73,"Ni HARAM ZONE bro"),(22.11,"Ramai yang kena kat sini"),(23.64,"Trader B tak kejar"),(24.95,"Dia tanya satu soalan je"),(26.4,"Candle merah ni"),(27.42,"mula jatuh dari mana?"),(28.87,"Dari sini"),(29.96,"Ni PUNCA BREAKOUT"),(31.35,"Dia tunggu harga balik ke sini"),(33.24,"baru dia sell"),(34.11,"Tengok apa jadi"),(35.13,"50 PIPS"),(36.65,"Jadi ingat ni"),(37.67,"Jangan sell kat tempat dia pecah"),(39.64,"Sell kat tempat dia mula jatuh"),(41.7,"Save video ni"),(42.7,"esok buka chart kau check balik"),(44.74,"Like, share"),(45.62,"tag kawan yang selalu jadi Trader A"),(48.3,"Nak belajar lebih detail"),(49.48,"klik link di bio"),(50.56,"claim 7 ebook + 7 e-video"),(52.54,"PERCUMA")]
HD=[(0,"2 TRADER SELL GOLD. SEORANG JE UNTUNG.",RD,1),(6,"CHART SAMA. BEZA DIA ENTRY JE.",(15,15,15),1),(15.5,"TRADER A: SELL BILA SUPPORT PECAH",RD,1),(23.6,"TRADER B: TUNGGU KAT PUNCA",GN2,1),(36.6,"SAVE: SELL KAT MANA LEPAS RSS?",(15,15,15),1),(42.4,"LINK DI BIO: 7 EBOOK + 7 E-VIDEO PERCUMA",GD,0)]
def frame(t):
    im=Image.new('RGB',(W,H),(255,255,255));d=ImageDraw.Draw(im,'RGBA')
    pr=ip(P,t);i=int(pr);cc=cur(i,pr-i);px=cc[3]
    toolbar(d)
    d.line([0,YT,XR,YT],fill=LN,width=2);d.line([XR,YT,XR,1412],fill=LN,width=2)
    v=3630.0
    while v<HI-.3:
        yy=Y(v);dash(d,0,XR,yy,(240,240,240),1,4,6);d.line([XR,yy,XR+6,yy],fill=LN,width=2)
        if abs(v-px)>.5:tx(d,XR+13,yy,f"{v:.2f}",F(27),BK)
        v+=1.5
    for k in range(3,50,12):
        x=X(k);d.line([x,1412,x,1420],fill=LN,width=2)
        for q in range(YT,YB,10):d.line([x,q,x,q+4],fill=(242,242,242))
        mm=15*60+15+(k-3)*5
        if k<46:tx(d,x+8,1434,f"{mm//60}:{mm%60:02d}",F(26),BK)
    for E in EM:
        q=[(X(k),Y(E[k])) for k in range(i+1)]
        if len(q)>1:d.line(q,fill=(216,216,216),width=2)
    tx(d,452,1172 if t<41.6 else 1025,"@asyrafmazaofficial",F(44),(228,228,228),'mm')
    story=t>=9.3
    # zones
    if t>=20.7:
        a=(S1,S2-.4);d.rectangle([X(iA)-14,Y(a[0]),XR,Y(a[1])],fill=(215,30,20,46),outline=RD,width=3)
        tx(d,XR-10,Y((a[0]+a[1])/2),"HARAM ZONE",F(29,1),RD,'rm',3) if pr<iB+4 else None
    if t>=28.9:d.rectangle([X(iZ)-10,Y(RT),XR,Y(3641.7)],fill=(20,140,70,42),outline=GN2,width=4)
    # supports
    if t>=12.7:
        for v,k0,n in((S1,l1,"S1"),(S2,l2,"S2")):
            d.line([X(k0),Y(v),X(iA)+30,Y(v)],fill=(120,40,160),width=3);tx(d,X(k0)-8,Y(v)+22,n,F(27,1),(120,40,160),'rm',3)
    if story and t<28.9:
        d.line([X(5),Y(R0),X(iZ+2),Y(R0)],fill=(225,120,0),width=3);tx(d,X(5)-4,Y(R0)-20,"R",F(28,1),(200,95,0),'mm',3)
    for k in range(i+1):
        o,h,l,c=C[k] if k<i else cc;x=round(X(k));col=BLU if c>o else RED if c<o else BK
        d.line([x,Y(h),x,Y(l)],fill=col,width=2);a,b=sorted((Y(o),Y(c)));d.rectangle([x-5,a,x+5,max(b,a+1)],fill=col)
        f=1 if k<i else pr-i;vh=(24+abs(C[k][3]-C[k][0])*15+k*7%17)*f;d.rectangle([x-4,1410-vh,x+4,1410],fill=(38,84,200) if c>=o else (236,85,50))
    d.line([0,YB,W,YB],fill=LN,width=2);d.line([0,1412,W,1412],fill=LN,width=2)
    tx(d,10,1348,"Volumes",F(25),BK);tx(d,XR+13,1348,"1450",F(27),BK);tx(d,XR+13,1396,"0",F(27),BK)
    ask=px+.16;dash(d,0,XR,Y(ask),RED,2);dash(d,0,XR,Y(px),(62,98,150),2)
    d.rectangle([XR+5,Y(ask)-17,1076,Y(ask)+17],fill=(233,51,35));tx(d,XR+13,Y(ask),f"{ask:.2f}",F(27),(255,255,255))
    d.rectangle([XR+5,Y(px)-17,1078,Y(px)+17],fill=(62,98,150));tx(d,XR+13,Y(px),f"{px:.2f}",F(27),(255,255,255))
    d.text((10,184),"XAUUSD",font=F(28,1),fill=BK);x=10+F(28,1).getlength("XAUUSD")+10
    d.polygon([(x,195),(x+14,195),(x+7,207)],fill=BK);d.text((x+24,184)," M5, "+" ".join(f"{q:.2f}" for q in cc),font=F(28),fill=BK)
    d.text((10,219),"Gold Spot",font=F(28),fill=BK);d.text((10,254),"Chart contoh (simulasi), untuk pendidikan",font=F(23),fill=(120,120,120))
    # positions (state follows the candles)
    def pos(en,sl,tp):
        pl=(en-px)*10;dash(d,0,XR,Y(en),GN,3,14,7);s=f"SELL 0.1   {pl:+.2f}";w=F(27,1).getlength(s)
        d.rectangle([4,Y(en)+4,w+20,Y(en)+38],fill=(255,255,255,230));tx(d,12,Y(en)+21,s,F(27,1),GN if pl>=0 else RD)
        for v,n,c in((sl,"SL",RD),(tp,"TP",GN2)):
            if v:dash(d,0,XR,Y(v),c,3,14,7);o=21 if v>3644 else -21;d.rectangle([4,Y(v)+o-17,196,Y(v)+o+17],fill=(255,255,255,230));tx(d,12,Y(v)+o,f"{n} {v:.2f}",F(27,1),c)
    def arrow(k,v,n,c):
        x=X(k);y=Y(v)-6;d.polygon([(x-12,y-16),(x+12,y-16),(x,y)],fill=c);d.rectangle([x-4,y-32,x+4,y-15],fill=c);d.ellipse([x-22,y-76,x+22,y-32],fill=c);tx(d,x,y-54,n,F(32,1),(255,255,255),'mm')
    back=6.3<t<9.3
    if not back:
        if pA<=pr<pL:pos(EA,LA,None)
        if pB<=pr<pT:pos(EB,LB,TB)
        if pr>=pA:
            arrow(iA+.9 if pr<pL else iA+.6,3637.1,"A",RD)
            if pr>=pL:
                k=int(pL);a=(X(iA),Y(EA));b=(X(k),Y(LA));d.line([a,b],fill=RD,width=3);d.ellipse([b[0]-9,b[1]-9,b[0]+9,b[1]+9],fill=(255,255,255),outline=RD,width=4)
                if t<24:box(d,b[0]-20 if t<6.3 else b[0]+104,b[1]-34,"SL  -25 pips",29,RD,(255,255,255),pad=12) if not(t<6.3 and pr>=pB) else box(d,b[0]-96,b[1]-34,"SL  -25 pips",29,RD,(255,255,255),pad=12)
        if pr>=pB:
            arrow(iB,3642.95,"B",GN2)
            if pr>=pT:
                k=int(pT);a=(X(iB),Y(EB));b=(X(k),Y(TB));d.line([a,b],fill=GN2,width=3);d.ellipse([b[0]-9,b[1]-9,b[0]+9,b[1]+9],fill=(255,255,255),outline=GN2,width=4)
                if t<41.6:box(d,min(b[0]-20,815),Y(3633.0),"TP  +50 pips",36,GN2,(255,255,255),pad=14)
    if 10.3<=t<20.7:tx(d,X(iZ)-14,Y(3643.2),"R PECAH",F(29,1),BLU,'rm',4)
    for v,k,t0 in((S1,iR+2,13.9),(S2,iA,14.7)):
        if t0<=t<17.85:box(d,X(k)+72,Y(v),"PECAH",24,(120,40,160),(255,255,255),pad=9)
    if 26.4<=t<28.9:
        d.rounded_rectangle([X(iR)-13,Y(3643.3),X(iA)+13,Y(3634.8)],8,outline=RED,width=5);tx(d,X(iZ)-22,Y(3643.9),"MULA DARI MANA?",F(36,1),RD,'rm',5)
    if t>=28.9:tx(d,X(iZ)-20,Y(3642.55),"PUNCA BREAKOUT",F(33,1),GN2,'rm',5)
    if 37.6<=t<41.6:tx(d,X(iA)+70,Y(3633.1),"X  JANGAN SELL SINI",F(30,1),RD,'rm',5)
    if t>=39.6:tx(d,X(iZ)-20,Y(3643.6),"SELL SINI",F(38,1),GN2,'rm',5)
    ask=px+.16;bottom(d,px,ask)
    hit=20.1 if t>15 else 3.35
    z=es([(19.7,1),(20.15,1.14),(20.6,1.14),(21.3,1),(35.1,1),(35.45,1.1),(36,1.1),(36.6,1)],t)
    if z>1.002:
        w,h=W/z,H/z;y0=(H-h)*.35;im=im.resize((W,H),Image.BICUBIC,box=(W-w,y0,W,y0+h));d=ImageDraw.Draw(im,'RGBA')
    for q,c in((3.35,(235,30,30)),(20.1,(235,30,30)),(5.35,(30,190,90)),(35.35,(30,190,90))):
        if q<=t<q+.3:d.rectangle([0,0,W,H],fill=(*c,int(100*(1-(t-q)/.3))))
    g=[q for q in HD if q[0]<=t][-1]
    if t>=41.6:
        eng.panel(d,t,[('R pecah dulu',41.7),('2 support pecah: jangan kejar',42.2),('Tunggu balik, SELL kat punca',42.7)]);eng.cta(d,t,(41.7,44.74,45.28,45.88,49.48))
    else:box(d,540,338,g[1],54,g[2],(255,255,255) if g[3] else BK,900,22)
    c=[q for q in CAP if q[0]<=t][-1];hot=any(q in c[1] for q in("SL","50","STOP","HARAM","PUNCA","Jangan","mula jatuh","Save","PERCUMA"))
    zz=int(60*(.88+.12*min(1,(t-c[0])/.12)));box(d,540,1290 if t>=41.6 else 1262,c[1],zz,(0,0,0,235),GD if hot else (255,255,255),860,22)
    return im
if __name__=='__main__':
    if sys.argv[1]=='still':
        print(N,iZ,iA,iB,pA,pL,pB,pT)
        for t in sys.argv[2:]:frame(float(t)).save(f'd{t}.png')
    else:
        a,b=int(sys.argv[2]),int(sys.argv[3])
        q=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r','30','-i','-','-c:v','libx264','-crf','18','-preset','veryfast','-threads','1','-pix_fmt','yuv420p','tmp_'+sys.argv[1]],stdin=subprocess.PIPE)
        for k in range(a,b):q.stdin.write(frame(k/FPS).tobytes())
        q.stdin.close()
        if q.wait()==0:os.rename('tmp_'+sys.argv[1],sys.argv[1])
