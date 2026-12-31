"""Ads webinar versi DESIRE (arahan Asyraf 26 Dis 2026): jual apa yang trader NAK (sharp entry, setup 100 pips), bukan masalah.
Chart + suara di sini, lepas tu gabung.sh sambung klip CTA muka Asyraf."""
from eng import *
import json,os
MASA=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'masa_ads2.json')))
def siap(V,i,dur,dir,h0,sl,k,tengah=None):
    # tukar SFX dan had masa ke rentak suara baru, tambah entry 10 layer: hook, (tengah), dan selepas langkah 3
    M=MASA[i];c=(39.7,39.74,42.1)[i];N=7.29;T=lambda q:ke_baru(M,q)
    h=[round(h0+q,2) for q in (.34,.31,.36,.33,.02,0,.05,-.13,-.09,-.16)];mn=V['tm0']+(k-3)*5;L=dict(dir=dir,h=h,sl=sl,k=k,jam=f"{mn//60:02d}:{mn%60:02d}")
    V['lapis']=[dict(L,a=0,b=1.6,z=V['hook'][0])]+([dict(L,belah=1,a=tengah[0],b=tengah[1],z=V['sisip']['a'])] if tengah else [])+[dict(L,belah=1,a=c+2.76,b=c+5,z=T(V['tsave']))]
    V['sela']=dict(a=c,b=c+N,hd=[(0,"TAPI BUKAN SEKETUL",BKB),(5.3,"KIRA RISK DULU, BARU LAYER",RD)],cap=[(0,"Tapi MAZA"),(1.18,"tak masuk seketul"),(2.7,"MAZA masuk 10 LAYER!"),(5.4,"Risk dah kira siap-siap")])
    V['hits']=[((1.88,1.66,1.65)[i],2)];V['tmap']=M;V['dur']=dur+N
    V['clicks']=[V['hook'][2][0]]+[T(q) for q in V['clicks']]+[q['a']+.02+(q['b']-q['a'])*j/9 for q in V['lapis'] for j in range(10)]
    if os.environ.get('MT5_ORGANIK'):   # versi post biasa: tiada klip CTA, header akhir ajak link di bio
        V['HD']=V['HD'][:-1]+[(V['HD'][-1][0],"LINK DI BIO: 7 EBOOK + 7 E-VIDEO",(200,95,0))];V['foot']=__import__('ui').FOOT;V['name']+='_organik'
        if V.get('klip'):V['hook']=(V['hook'][0],V['hook'][1][:2]+('',),V['hook'][2])
    V['dings']=[T(q) for q in V['dings']]+[V['sisip']['a']+q[0] for q in V['sisip']['kad'][1:]];return V
BKB=(15,15,15)
COM=dict(cy=1200,py=930,pad=8.4,top=6.4,tm0=915,cta=(999,),hits=[],symn="Gold Spot (simulasi)",disc="SIMULASI. Tak semua setup jadi. Trading berisiko.",foot="Pendidikan sahaja, bukan nasihat kewangan   |   @asyrafmazaofficial")
def bar(x,k,a,b,c,q,z=30):
    d=x.d;q0=x.X(k);ya,yb=x.Y(a),x.Y(b);ya,yb=min(ya,yb),max(ya,yb);d.line([q0,ya,q0,yb],fill=c,width=5)
    for y in(ya,yb):d.line([q0-10,y,q0+10,y],fill=c,width=5)
    for j,w in enumerate(q.split()):tx(d,q0-62,yb-96+j*46,w,F(z,1),c,'mm',5)
def sharp():
    g=Gen(17);R0,S1,S2,RT=3658.2,3655.0,3653.2,3660.4
    g.leg(3657.6,5,3653.4,R0,a=3654.5);g.C[-1][1]=R0;t1=4
    l2=g.leg(3653.9,4,S2,R0);g.C[l2][2]=S2
    g.leg(3657.0,5,S2+.5,R0)
    l1=g.leg(3655.6,3,S1,R0-.2);g.C[l1][2]=S1
    g.leg(3658.9,3,S1+.2,3659.2)
    z=g.add(3658.9,RT,3658.7,3659.9);r1=g.add(3659.9,3660.1,3657.4,3657.7);g.add(3657.7,3658.0,3655.4,3655.7);g.add(3655.7,3655.8,3653.6,3653.8);e=g.add(3653.8,3654.0,3651.9,3652.2)
    g.add(3652.2,3652.5,3651.0,3651.6)
    g.leg(3658.5,7,3651.3,3658.8);y=g.add(3658.5,3660.0,3658.3,3659.2);en=g.add(3659.3,3659.6,3657.6,3657.9)
    g.leg(3647.6,10,3647.0,3658.1,j=.6)
    C=g.C;N=len(C);E=N-.001;p0=en+.97
    def under(x):
        if x.on(13.4):x.line(l1,e+2,S1,PU,"S1");x.line(l2,e+2,S2,PU,"S2")
        if x.on(3.6,11.9) or x.on(15.7):x.zone(z,3658.7,RT,G2)
    def over(x):
        if x.on(0,3) or x.on(4.2,11.9) or x.on(22.2):x.txt(en+1.2,3660.6,"SHARP ENTRY",32,G2,'mm',-34)
        if x.on(13.7,15.5):x.tag(r1+2,S1,"PECAH",PU,24,66)
        if x.on(14.0,15.5):x.tag(e,S2,"PECAH",PU,24,66)
        if x.on(16.2,18.4):x.rect(z,e,RT,3651.9,RED)
        if x.on(15.7,22.2):x.txt(z-1,3659.6,"PUNCA",36,G2,'rm')
        if x.on(20.9,23.6):x.rect(y,en,3660.0,3657.6,RED)
        if x.on(20.9,22.2):x.txt(y+.5,3660.6,"ENGULFING MERAH",30,RD,'mm',-34)
    import glob
    V=dict(COM,topb=6.0,klip=sorted(glob.glob('/tmp/real/k/*.jpg')),name='sharp',au=0,hook=(6.0,('NAK TAHU RAHSIA MAZA DAPATKAN','SHARP ENTRY GOLD?','Setup RSS'),(3.70,4.16,4.70)),dur=0,C=C,under=under,over=over,tsave=27.58,
     P=[(0,en+.3),(.55,en+.97),(2.5,E),(3.0,E),(3.35,en+.3),(4.2,en+.98),(6.3,en+1.1),(8.6,E),(11.6,E),(12.05,z+1),(13.2,z+1.2),(14.3,e+.95),(18.4,e+1.6),(20.3,y+.6),(21.6,en+.98),(23.6,en+1.05),(26.9,E),(99,E)],
     pos=[],
     HD=[(0,"NAK SHARP ENTRY DEKAT GOLD?",G2),(3.8,"SL NIPIS. DIA JALAN.",BKB),(9.0,"BUKAN TUAH. ADA 3 BENDA",BKB),(12.14,"1. PECAH 2 SUPPORT",PU),(14.7,"2. CARI PUNCA",G2),(17.86,"3. TUNGGU DIA BALIK",G2),(23.7,"SHARP ENTRY SETUP RSS",BKB),(27.58,"SAVE SETUP RSS NI",BKB),(28.5,"NAK MAZA AJAR STEP BY STEP?",(200,95,0))],
     steps=[("Market pecah 2 support",27.58),("Cari punca",27.75),("Tunggu balik + engulfing merah",27.95)],
     CAP=[(0,"Nak tahu macam mana"),(1.16,"nak dapat SHARP ENTRY"),(2.14,"dekat GOLD?"),(2.94,"Tengok ni"),(3.8,"Masuk kat sini"),(4.96,"SL nipis je"),(6.34,"Pastu tengok dia jalan"),(7.9,"Cantik kan?"),(9.0,"Bukan tuah tau"),(10.18,"Ada 3 benda je"),(11.28,"yang MAZA tunggu"),(12.14,"1. Market terus pecah"),(13.94,"2 support"),(14.7,"2. MAZA cari PUNCA"),(16.28,"Candle mana yang start jatuh"),(17.86,"3. MAZA tunggu dia"),(19.36,"naik balik kat situ"),(20.42,"keluar engulfing merah"),(21.82,"Ha, situ"),(22.72,"baru MAZA layan"),(23.72,"Tu la SHARP ENTRY"),(24.9,"Kau tak kejar market"),(26.02,"Market yang datang kat kau"),(27.58,"Save dulu yang ni"),(28.5,"Nak MAZA ajar kau"),(29.38,"step by step, LIVE?"),(30.86,"Meh")],
     hot=("MAZA","LAYER","SHARP","GOLD","PUNCA","Save","LIVE","datang"),clicks=[4.2,13.7,14.0,22.2,27.58],dings=[15.7,23.72])
    V['EM']=(ema(C,14,-1.8),ema(C,40,-3));
    V['sisip']=dict(a=17.2,b=24.6,beku=11.0,hd=[(0,"SETUP MAZA",BKB),(2.3,"NAMA DIA: RSS",RD)],
     kad=[(0,("NI SETUP","MAZA","")),(2.3,("SETUP MAZA","R S S","")),(3.65,("SETUP MAZA","R S S","Resistance pecah > Support > Support"))],
     huruf=[(3.65,z-2.2,3659.7,"R",OR),(6.0,z-.3,3654.3,"S",PU),(6.7,z+.9,3652.3,"S",PU)])
    return siap(V,0,49.0,'SELL',3658.1,3660.9,en,(7.06,8.6))
def lilin():
    g=Gen(8);S0,R1,R2,TG=3635.8,3639.0,3640.8,3645.6
    g.leg(3640.2,4,3639.8,TG,a=3645.2,j=.4);g.C[0][1]=TG
    q=g.leg(3636.4,3,S0,3640.6);g.C[q][2]=S0
    a=g.leg(3640.0,4,S0,R2);g.C[a][1]=R2
    b=g.leg(3636.5,4,S0,R2-.6);g.C[b][2]=S0
    c=g.leg(3638.4,3,S0,R1);g.C[c][1]=R1
    g.leg(3635.1,3,3634.7,R1-.2)
    z=g.add(3635.1,3635.3,3633.6,3634.1);r1=g.add(3634.0,3636.5,3633.8,3636.2);g.add(3636.2,3638.6,3635.9,3638.3);g.add(3638.3,3640.4,3638.2,3640.2);e=g.add(3640.2,3642.0,3640.0,3641.7)
    g.add(3641.7,3642.6,3641.4,3642.2)
    g.leg(3635.9,7,3635.6,3642.4);y=g.add(3635.9,3636.1,3634.2,3635.2)
    g.leg(3645.7,11,3635.0,3646.0,j=.6)
    return g.C,(S0,R1,R2,TG),(a,b,c,z,r1,e,y)
def seratus():
    C,(S0,R1,R2,TG),(a,b,c,z,r1,e,y)=lilin();N=len(C);E=N-.001;ENT=3635.1
    def under(x):
        if x.on(12.6):x.line(c,e+2,R1,PU,"R1");x.line(a,e+2,R2,PU,"R2")
        if x.on(3.57,10.9) or x.on(14.9):x.zone(z,3633.6,ENT,G2)
        if x.on(0,10.9) or x.on(20.5):x.line(0,None,TG,BLU);x.txt(24,TG,"TARGET",30,BLU,'mm',-24)
    def over(x):
        if x.on(1.99,3.5) or x.on(7.0,10.8) or x.on(28.37):bar(x,45.6,ENT,TG,G2,"100 PIPS",44)
        if x.on(3.57,10.9):x.txt(z-1,3634.3,"ZONE NIPIS",32,G2,'rm')
        if x.on(12.75,14.8):x.tag(z+3,R1,"PECAH",PU,24,64)
        if x.on(13.1,14.8):x.tag(e,R2,"PECAH",PU,24,64)
        if x.on(14.9,19.1):x.rect(z,r1,3636.5,3633.6,G2);x.txt(z-1.2,3634.4,"ENGULFING FRESH",32,G2,'rm')
        if x.on(19.2,22.6):
            u=min(1,(x.t-19.2)/2.2);v=ENT+(TG-ENT)*u;q=x.X(e+4);y0,y1=x.Y(ENT),x.Y(v);x.d.line([q,y0,q,y1+18],fill=BLU,width=9);x.d.polygon([(q-22,y1+22),(q+22,y1+22),(q,y1-8)],fill=BLU)
            if x.t>21.19:x.txt(e+5.2,3643.4,"JALAN KOSONG",34,BLU,'lm')
    V=dict({**COM,'py':956,'pad':12},name='seratus',au=1,hook=(6.1,('NAK TAHU RAHSIA MAZA CARI','100 PIPS DEKAT GOLD?','Setup SRR'),(3.76,4.24,4.82)),dur=0,C=C,under=under,over=over,tsave=29.65,
     P=[(0,y+.3),(.65,y+.98),(2.6,E),(3.2,E),(3.55,y+.8),(6.2,y+1),(8.0,E),(10.4,E),(10.9,z+.9),(11.6,z+1),(13.6,e+.95),(22.7,e+1.6),(25.0,y+.7),(28.2,y+1),(29.6,E),(99,E)],
     pos=[],HD=[(0,"NAK CARI SETUP 100 PIPS DEKAT GOLD?",G2),(3.57,"ZONE NIPIS, JALAN JAUH",BKB),(8.29,"CHECK 3 BENDA NI DULU",BKB),(10.93,"1. PECAH 2 RESISTANCE",PU),(14.25,"2. ENGULFING FRESH",G2),(18.53,"3. JALAN KOSONG",BLU),(22.67,"SRR DAH CUKUP? TUNGGU",G2),(27.53,"RISK KECIK, ROOM BESAR",BKB),(29.65,"SAVE SETUP SRR NI",BKB),(32.41,"NAK BELAJAR FULL SETUP?",(200,95,0))],
     steps=[("Biru pecah 2 resistance",29.65),("Engulfing fresh kat punca",29.85),("Jalan kosong sampai target",30.05)],
     CAP=[(0,"Nak tahu macam mana"),(1.25,"MAZA cari setup"),(1.99,"100 PIPS dekat GOLD?"),(3.57,"Tengok zone ni"),(4.55,"Nipis je kan?"),(5.81,"Tapi tengok dia boleh"),(7.01,"pergi sampai mana"),(8.29,"Yang macam ni"),(9.15,"MAZA check 3 benda dulu"),(10.93,"1. Candle biru"),(12.31,"terus pecah 2 resistance"),(14.25,"2. Kat punca dia"),(15.69,"ada ENGULFING yang fresh"),(17.23,"belum kena sentuh"),(18.53,"3. Dari zone tu"),(20.03,"sampai ke target"),(21.19,"jalan dia KOSONG"),(22.67,"Tiga-tiga ada"),(23.75,"baru MAZA tunggu"),(24.57,"dia turun balik"),(25.69,"SL letak bawah zone je"),(27.53,"Risk kecik"),(28.37,"room dia BESAR"),(29.65,"Save yang ni"),(30.41,"malam ni cuba cari"),(31.53,"kat chart kau"),(32.41,"Nak belajar full setup dia?"),(33.5,"dengan MAZA?"),(33.81,"Dengar ni")],
     hot=("MAZA","LAYER","100 PIPS","ENGULFING","KOSONG","BESAR","Save"),clicks=[12.75,13.1,25.69,29.65],dings=[14.9,21.19])
    V['EM']=(ema(C,14,1.8),ema(C,40,3));
    V['sisip']=dict(a=14.5,b=22.15,beku=3.1,hd=[(0,"SETUP MAZA",BKB),(2.3,"NAMA DIA: SRR",G2)],
     kad=[(0,("NI SETUP","MAZA","")),(2.3,("SETUP MAZA","S R R","")),(3.6,("SETUP MAZA","S R R","Support pecah > Resistance > Resistance"))],
     huruf=[(3.6,z-2.2,3634.2,"S",OR),(5.6,z-.3,3639.9,"R",PU),(6.6,z+.9,3642.0,"R",PU)])
    return siap(V,1,50.6,'BUY',3634.9,3632.7,y,(7.4,8.8))
def nombor3():
    # carta 1: gold serabut, tiada setup
    g=Gen(5);p=3652.0
    g.leg(3654.0,4,3650.6,3655.2,a=p,j=1.2)
    for v,n in((3651.4,4),(3654.6,3),(3650.9,5),(3653.6,4),(3651.2,3),(3654.9,5),(3651.8,4),(3654.0,4),(3651.0,4),(3653.2,4)):g.leg(v,n,3650.2,3655.6,j=1.3)
    G=g.C;n=len(G)
    def u1(x):
        if x.on(8.39):x.d.rounded_rectangle([x.X(0),x.Y(3656.0),x.X(n-1)+14,x.Y(3649.6)],14,outline=OR,width=5)
    def o1(x):
        if x.on(8.39):x.txt(n/2,3656.9,"GOLD: TAKDE SETUP" if x.t<11 else "TAK ADA SETUP = TAK MASUK",40,OR if x.t<11 else RD)
    V1=dict(COM,pad=9.5,C=G,under=u1,over=o1,tsave=99,pos=[],steps=[],P=[(3.8,n*.55),(8.2,n-6),(12,n-.001),(99,n-.001)],
     HD=[(0,"MAZA TAK TRADE GOLD PUN",BKB),(6.5,"PELIK KAN?",(200,95,0)),(7.4,"MASA TU GOLD SERABUT",BKB),(10.9,"MAZA TAK PAKSA",RD),(12.39,"MAZA TRADE XRP. ADA SETUP",G2)],
     CAP=[(0,"RAHSIA dia"),(4.93,"MAZA tak trade gold pun"),(6.51,"Pelik kan?"),(7.45,"Masa tu gold"),(8.39,"takde setup MAZA"),(9.63,"Serabut macam ni"),(10.95,"So MAZA TAK PAKSA"),(12.39,"MAZA pergi trade XRP"),(13.97,"sebab kat situ"),(14.93,"ada SETUP")],hot=("MAZA","LAYER","RAHSIA","TAK PAKSA","SETUP"))
    V1['tmap']=MASA[2];V1['EM']=(ema(G,14,.6),ema(G,40,1))
    # carta 2: setup yang ditunggu
    C,(S0,R1,R2,TG),(a,b,c,z,r1,e,y)=lilin();N=len(C);E=N-.001
    def under(x):
        if x.on(17.5,24.1):x.line(b,z+2,S0,OR,"S")
        if x.on(22.0):x.line(c,e+2,R1,PU,"R1");x.line(a,e+2,R2,PU,"R2")
        if x.on(24.1):x.zone(z,3633.6,3635.1,G2)
    def over(x):
        if x.on(18.69,20.8):x.tag(z,3634.4,"PECAH",OR,26,-70,28)
        if x.on(19.55,20.8):x.txt(z,3633.6,"LOW BARU",30,BLU,'mm',62)
        if x.on(22.6,24.1):x.tag(z+3,R1,"PECAH",PU,24,64)
        if x.on(22.95,24.1):x.tag(e,R2,"PECAH",PU,24,64)
        if x.on(24.1):x.txt(z-1,3634.3,"PUNCA",36,G2,'rm')
        if x.on(27.33):
            q=x.X(y);v=x.Y(3633.4);x.d.polygon([(q-16,v+24),(q+16,v+24),(q,v)],fill=G2);x.d.rectangle([q-5,v+24,q+5,v+46],fill=G2)
    V=dict({**COM,'py':956,'pad':12},name='nombor3',au=2,dur=36.15,C=C,under=under,over=over,tsave=31.55,sym="CONTOH SETUP",symn="Bukan trade sebenar (simulasi)",selit=(5.95,ke_baru(MASA[2],15.87),V1),pos=[],
     hook=(5.95,('RAHSIA MAZA DAPAT NO. 3','WORLD TRADING TOURNAMENT','Sarawak 2026'),(3.75,4.19,4.75)),
     P=[(0,y+.3),(.7,y+.98),(3.4,E),(3.8,E),(15.8,c+.9),(18.0,c+2.2),(19.9,z+.95),(20.9,z+1),(23.1,e+.95),(24.6,e+1.6),(26.5,y+.6),(29.0,y+.9),(30.7,E),(99,E)],
     HD=[(0,"SETUP APA? TENGOK NI",BKB),(17.53,"1. SUPPORT PECAH DULU",(200,95,0)),(20.81,"2. PECAH 2 RESISTANCE",PU),(24.15,"3. TUNGGU KAT PUNCA",G2),(28.89,"TAKDE 3 NI? DUDUK DIAM",RD),(31.55,"SAVE SETUP SRR NI",BKB),(32.45,"NAK MAZA AJAR STEP BY STEP?",(200,95,0))],
     steps=[("Support pecah, buat low baru",31.55),("Biru pecah 2 resistance",31.75),("Tunggu dia balik kat punca",31.95)],
     CAP=[(0,"Setup apa?"),(16.71,"Tengok ni"),(17.53,"1. Support pecah dulu"),(19.55,"buat low baru"),(20.81,"2. Candle biru"),(22.13,"terus pecah 2 resistance"),(24.15,"3. Tunggu dia"),(25.45,"turun balik kat PUNCA"),(26.81,"Ha, situ"),(27.79,"baru MAZA layan"),(28.89,"Takde 3 benda ni?"),(30.09,"MAZA DUDUK DIAM je"),(31.55,"Save yang ni"),(32.45,"Nak MAZA ajar kau"),(33.21,"cari setup ni"),(33.95,"step by step, LIVE?"),(35.71,"Meh")],
     hot=("MAZA","LAYER","PUNCA","DUDUK","Save","LIVE"),clicks=[11.0,18.69,22.6,22.95,27.33,31.55],dings=[3.85,14.93,24.2])
    V['EM']=(ema(C,14,1.8),ema(C,40,3));
    V['sisip']=dict(a=21.8,b=28.75,beku=3.6,hurufhabis=3.75,hd=[(0,"NAMA DIA SRR",G2),(2.25,"KALAU SELL: RSS",RD),(5.1,"SETUP MAZA",BKB)],
     kad=[(0,("NAMA DIA","S R R","")),(1.1,("NAMA DIA","S R R","Support pecah > Resistance > Resistance")),(3.8,("KALAU SELL","R S S","Resistance pecah > Support > Support")),(5.1,("SETUP MAZA","SRR  &  RSS",""))],
     huruf=[(1.1,z-1.6,3634.2,"S",OR),(1.35,z-.3,3639.9,"R",PU),(1.6,z+.9,3642.0,"R",PU)])
    return siap(V,2,50.6,'BUY',3634.9,3632.7,y)
ALL=[sharp,seratus,nombor3]
