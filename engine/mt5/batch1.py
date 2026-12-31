from eng import *
BKB=(15,15,15);HOT=("STOP","50 PIPS","Save","PERCUMA","HARAM","PUNCA","pecah.","fresh","perangkap","amaran")
def tail(a,b,c,dd,e,f,g,tagline):
    return [(a,"Like, share"),(b,tagline),(c,"Nak belajar lebih detail"),(dd,"klik link di bio"),(e,"claim 7 ebook + 7 e-video"),(f,"PERCUMA")]
def fin(V):
    C=V['C'];V['EM']=(ema(C,14,V['eo']),ema(C,40,V['eo']*1.7));V.setdefault('tm0',915);V['hot']=HOT;return V
# ---------- 1. SRR buy
def srr():
    g=Gen(31);r=lambda v:round(7277.0-v,2)
    lo,hi=r(3641.2),r(3636.2)   # S0 and R2
    S0,R2,R1=3635.8,3640.8,3639.0
    g.leg(3636.4,6,S0,3640.6,a=3639.4);g.C[-1][2]=S0
    a=g.leg(3640.0,4,S0,R2);g.C[a][1]=R2
    b=g.leg(3636.5,6,S0,R2-.6);g.C[b][2]=S0
    c=g.leg(3638.4,3,S0,R1);g.C[c][1]=R1
    g.leg(3635.1,4,3634.7,R1-.2)
    z=g.add(3635.1,3635.3,3633.6,3634.1);r1=g.add(3634.1,3636.5,3633.9,3636.2);g.add(3636.2,3638.6,3635.9,3638.3);g.add(3638.3,3640.4,3638.2,3640.2);e=g.add(3640.2,3642.0,3640.0,3641.7)
    g.add(3641.7,3643.0,3641.4,3642.4)
    g.leg(3635.7,8,3635.4,3642.8);y=g.add(3635.7,3636.1,3634.3,3635.8);g.leg(3642.6,10,3635.1,3643.4)
    C=g.C;N=len(C);E=N-.001
    pA=cross(C,3641.0,True,e,N);pL=cross(C,3638.5,False,e+1,N);pB=cross(C,3635.0,False,y,N);pT=cross(C,3640.0,True,y+1,N)
    def under(x):
        if x.on(5.7,25.4):x.line(5,z+2,S0,OR,"S")
        if x.on(11.9):x.line(c,e+2,R1,PU,"R1");x.line(a,e+2,R2,PU,"R2")
        if x.on(19.8):x.zone(e,R1,R2+.4,RD,"HARAM ZONE" if x.t<30.2 else None)
        if x.on(26.6):x.zone(z,3633.6,3635.1,G2,"PUNCA" if x.p<y-3 else None)
    def over(x):
        if x.on(0,5.7):x.txt(z-1,3633.6,"SUPPORT PECAH",34,RD,'mm',44)
        if x.on(5.7,19.8):x.txt(z,3633.6,"S PECAH, LOW BARU",30,BLU,'mm',44)
        if x.on(13.9,19.8):x.tag(z+3,R1,"PECAH",PU,24,64)
        if x.on(14.6,19.8):x.tag(e,R2,"PECAH",PU,24,64)
        if x.on(15.5,19.8):x.txt(e-3,3643.6,"S  >  R  >  R  =  SRR",34,BLU,'rm')
        if x.on(27.1,31.4):x.txt(z-1,3634.3,"CANDLE BIRU MULA SINI",27,G2,'rm',60)
    return fin(dict(name='SRR_Buy_Bila_Semua_Sell',au=1,dur=47.3,C=C,eo=1.8,under=under,over=over,tsave=31.4,
     P=[(0,z-2.2),(1.1,z+.2),(2.4,z+.8),(11.8,z+1),(13.9,z+3),(14.9,e+.9),(18,pA-.03 if pA-.03>e+.9 else e+.95),(22.4,max(e+.96,pA-.01)),(22.6,max(pA+.05,e+.97)),(23.1,e+1.9),(24.45,pL),(25.4,pL+.5),(29.4,pB),(29.7,y+1),(30.45,pT),(31.6,E),(99,E)],
     pos=[dict(dir='BUY',en=3641.0,sl=3638.5,tp=None,win=0,p0=pA,p1=pL,k=e+.6,ay=3639.9,lx=104,ly=26,nolab=[(26.6,99)]),dict(dir='BUY',en=3635.0,sl=3632.5,tp=3640.0,win=1,p0=pB,p1=pT,k=y,ay=3634.0,lx=-120,ly=-40,nolab=())],
     hits=[(24.45,0),(30.45,1)],hide=[(0,22.4)],
     HD=[(0,"SUPPORT PECAH. DIA TUNGGU BUY?!",RD),(5.6,"TENGOK APA JADI LEPAS S PECAH",BKB),(18,"JANGAN KEJAR BUY KAT SINI",RD),(25.4,"TUNGGU HARGA BALIK KE PUNCA",G2),(31.4,"SAVE: 3 LANGKAH SRR",BKB)],
     steps=[("S pecah, harga buat low baru",32.63),("2 resistance pecah",34.25),("Tunggu balik ke punca, baru BUY",36.23)],cta=(38.6,38.89,39.33,39.89,43.33),
     CAP=[(0,"Support pecah"),(1.15,"semua orang sibuk sell"),(2.65,"Trader ni pulak tunggu nak BUY"),(4.69,"Siapa yang betul?"),(5.69,"Tengok ni"),(6.73,"S pecah dulu"),(7.65,"harga buat low baru"),(9.25,"Yang sell kat bawah tu"),(10.47,"semua rasa selamat"),(11.89,"Lepas tu candle biru terus naik"),(14.01,"pecah 2 resistance"),(15.57,"Ni nama dia SRR"),(17.47,"Tapi jangan kejar buy kat sini"),(19.83,"Resistance yang baru pecah ni"),(21.37,"HARAM ZONE"),(22.45,"Kau buy"),(23.09,"harga turun balik"),(24.43,"STOP LOSS"),(25.45,"Tunggu harga balik ke PUNCA"),(27.11,"tempat candle biru tu mula naik"),(29.15,"baru buy"),(30.15,"50 PIPS"),(31.41,"Save 3 langkah ni"),(32.63,"1. S pecah"),(34.25,"2. Dua resistance pecah"),(36.23,"3. Tunggu balik ke PUNCA")]+tail(38.89,39.61,42.19,43.33,44.39,46.49,0,"tag kawan yang selalu sell kat bawah"),
     clicks=[6.7,13.9,14.6,22.5,29.4,32.63,34.25,36.23,38.89,39.33,39.89],dings=[26.6]))
# ---------- 2. Double top
def dt():
    g=Gen(58);R0,S1,S2,RT=3652.2,3649.0,3647.2,3654.4
    g.leg(3651.6,6,3647.4,R0,a=3648.4);g.C[-1][1]=R0;t1=5
    l2=g.leg(3647.9,4,S2,R0);g.C[l2][2]=S2
    t2=g.leg(3651.4,6,S2+.5,R0);g.C[t2][1]=R0
    l1=g.leg(3649.6,3,S1,R0-.2);g.C[l1][2]=S1
    g.leg(3652.9,4,S1+.2,3653.2)
    z=g.add(3652.9,RT,3652.7,3653.9);r1=g.add(3653.9,3654.1,3651.4,3651.7);g.add(3651.7,3652.0,3649.4,3649.7);g.add(3649.7,3649.8,3647.6,3647.8);e=g.add(3647.8,3648.0,3645.9,3646.2)
    g.add(3646.2,3646.5,3645.0,3645.6)
    g.leg(3652.3,8,3645.3,3652.6);y=g.add(3652.3,3653.7,3651.9,3652.2);g.leg(3645.6,10,3644.7,3652.9)
    C=g.C;N=len(C);E=N-.001
    EA=round(C[t2][3],2);SA=round(EA+2.5,2);pA=t2+1.0;pL=cross(C,SA,True,t2+2,N);pB=cross(C,3653.0,True,y,N);pT=cross(C,3648.0,False,y+1,N)
    ps=cross(C,S2-.15,False,e,N)
    def under(x):
        if x.t<24.9:x.line(t1-1,z+2 if x.t>10 else t2+3,R0,OR)
        if x.on(15.1,18.8):x.zone(t1,R0+.15,3654.9,RD,None)
        if x.on(21):x.line(l1,e+2,S1,PU,"S1");x.line(l2,e+2,S2,PU,"S2")
        if x.on(24.95):x.zone(z,3652.7,RT,G2,"PUNCA" if x.p<y-3 else None)
    def over(x):
        if x.on(4.7,15.1):x.circ(t1,R0,OR);x.txt(t1,R0,"TOP 1",28,OR,'mm',-48)
        if x.on(5.6,10.8):x.circ(t2,R0,OR);x.txt(t2,R0,"TOP 2",28,OR,'mm',-82 if x.p>=pA else -48)
        if x.on(15.1,18.8):x.txt(t1+6.5,3653.4,"SL SEMUA ORANG KAT SINI",29,RD,'mm')
        if x.on(19.7,24.9):x.txt(z,RT,"TOP KENA SAPU",29,BLU,'rm',-10)
        if x.on(22.4,24.9):x.tag(r1+2,S1,"PECAH",PU,24,66)
        if x.on(22.9,24.9):x.tag(e,S2,"PECAH",PU,24,66)
    return fin(dict(name='Double_Top_Perangkap',au=2,dur=44.2,C=C,eo=-1.8,under=under,over=over,tsave=29.0,
     P=[(0,t1+5),(1.7,t2+.7),(4,t2+.97),(8.05,t2+.99),(8.15,pA+.03),(10.7,l1+.6),(12.45,pL),(13.2,z+1),(14.6,r1+.7),(20,r1+1),(21.6,r1+1.1),(22.95,ps),(24.4,e+1.4),(27.2,pB),(27.5,y+1),(28.2,pT),(29.2,E),(99,E)],
     pos=[dict(dir='SELL',en=EA,sl=SA,tp=None,win=0,p0=pA,p1=pL,k=t2,ay=R0,lx=-118,ly=-30,nolab=[(15.1,99)]),dict(dir='SELL',en=3653.0,sl=3655.5,tp=3648.0,win=1,p0=pB,p1=pT,k=y,ay=3653.9,lx=-60,ly=62)],
     hits=[(12.45,0),(28.2,1)],
     HD=[(0,"DOUBLE TOP CANTIK. KAU SELL TAK?",RD),(10.8,"KENA SL DULU, BARU DIA JATUH",RD),(15.1,"KENAPA TOP KEDUA SELALU KENA SAPU?",BKB),(18.85,"CARA SELL DOUBLE TOP YANG BETUL",G2),(29.0,"SAVE: 3 LANGKAH DOUBLE TOP",BKB)],
     steps=[("Tunggu top kena sapu dulu",30.19),("2 support pecah",32.15),("Tunggu balik, SELL kat punca",33.85)],cta=(35.4,35.61,36.07,36.69,40.19),
     CAP=[(0,"Double top cantik macam ni"),(1.75,"kau sell tak?"),(2.65,"Hati-hati, ni perangkap"),(4.89,"Top 1, top 2"),(6.39,"sama tinggi"),(7.39,"Ramai terus sell kat top kedua"),(9.23,"Stop loss letak atas sikit"),(10.81,"Harga naik, cucuk atas"),(12.43,"STOP LOSS"),(13.19,"Lepas tu baru dia jatuh"),(15.15,"Kenapa?"),(15.85,"Sebab stop loss semua orang"),(17.23,"berkumpul atas dua top tu"),(18.85,"Jadi tunggu dia pecah atas dulu"),(20.85,"Lepas tu tengok candle merah"),(22.39,"pecah 2 support ke tak"),(23.79,"Dah pecah?"),(24.55,"Baru cari PUNCA"),(25.87,"Tunggu harga balik"),(27.01,"sell kat situ"),(27.87,"50 PIPS"),(29.03,"Save 3 langkah ni"),(30.19,"1. Tunggu top kena sapu"),(32.15,"2. Dua support pecah"),(33.85,"3. Sell kat PUNCA")]+tail(35.61,36.41,39.01,40.19,41.29,43.33,0,"tag kawan yang kena trap double top"),
     clicks=[4.9,5.7,8.15,22.4,22.95,27.2,30.19,32.15,33.85,35.61,36.07,36.69],dings=[24.95]))
# ---------- 3. Engulfing
def eg():
    g=Gen(12)
    g.leg(3645.0,7,3644.4,3649.6,a=3648.9)
    R2=3647.0;a=g.leg(3646.4,3,3644.6,R2);g.C[a][1]=R2
    g.leg(3643.4,4,3643.0,R2-.2);g.add(3643.4,3643.7,3642.3,3642.7)
    e1=g.add(3642.6,3644.0,3642.0,3643.8)
    R1=3645.1;b=g.leg(3644.4,2,3643.2,R1);g.C[b][1]=R1
    g.leg(3640.7,6,3640.2,R1-.3);g.add(3640.7,3640.9,3639.3,3639.8)
    e2=g.add(3639.7,3641.4,3638.8,3641.1)
    g.add(3641.1,3642.9,3640.9,3642.7);g.add(3642.7,3644.5,3642.5,3644.2);u1=g.add(3644.2,3646.2,3644.0,3645.9);u2=g.add(3645.9,3648.0,3645.7,3647.7);g.add(3647.7,3648.6,3647.2,3648.0)
    g.leg(3641.3,7,3641.0,3648.4);y=g.add(3641.3,3641.7,3640.2,3641.5);g.leg(3647.9,9,3640.8,3648.8)
    C=g.C;N=len(C);E=N-.001
    pA=e1+1.0;pL=cross(C,3641.3,False,e1+2,N);pB=cross(C,3640.8,False,y,N);pT=cross(C,3645.8,True,y+1,N)
    def under(x):
        if x.on(13.9):x.line(b,(u1+2) if x.t>17.6 else None,R1,PU,"R1");x.line(a,(u2+2) if x.t>17.6 else None,R2,PU,"R2")
        if x.on(24.5):x.zone(e2-1,3639.5,3641.2,G2,"ENGULFING FRESH" if x.p<y-4 else None,26)
        if x.on(19.9,24.5):x.line(e1,e2+2,3642.0,OR,"Low lama")
    def over(x):
        h=x.t<5.4
        if x.p>=e1+.9 and not x.on(19.3,24.5):
            x.rect(e1-1,e1,3644.0,3642.0,RD);x.txt(e1-.5,3642.0,"1",36,RD,'mm',40)
        if x.p>=e2+.9:
            x.rect(e2-1,e2,3641.4,3638.8,G2);x.txt(e2-.5,3638.8,"2",36,G2,'mm',40) if x.t<28.4 else None
        if x.on(14.8,17.6):x.txt(e1+9,(R1+R2)/2,"BELUM PECAH",29,PU,'mm')
        if x.on(20.6,24.5):x.txt(e2+1.5,3639.6,"LOW KENA SAPU",28,RD,'lm')
        if x.on(23.1,24.5):x.tag(u1,R1,"PECAH",PU,24,66)
        if x.on(23.5,24.5):x.tag(u2,R2,"PECAH",PU,24,66)
    return fin(dict(name='2_Engulfing_Satu_Kena_SL',au=3,dur=46.0,C=C,eo=2.2,under=under,over=over,tsave=28.5,
     P=[(0,e1+.7),(.7,pA+.1),(3.0,pL),(3.5,e2+1),(4.3,pB),(4.95,pT),(5.35,E),(5.45,E),(6.1,e1-.6),(6.8,e1+.02),(8.9,e1+.96),(10.3,e1+.99),(10.42,pA+.02),(11.4,b+1),(12.5,pL),(13.2,pL+.4),(17.6,pL+.8),(20.4,e2-.4),(21.3,e2+.9),(22.2,e2+1),(23.9,u2+1),(24.5,u2+1.8),(26.7,pB),(27.0,y+1),(27.6,pT),(28.6,E),(99,E)],
     pos=[dict(dir='BUY',en=3643.8,sl=3641.3,tp=None,win=0,p0=pA,p1=pL,k=e1+1,ay=3641.9,lx=106,ly=-20,nolab=[(3.5,6),(17.6,99)]),dict(dir='BUY',en=3640.8,sl=3638.3,tp=3645.8,win=1,p0=pB,p1=pT,k=y,ay=3640.0,lx=-122,ly=-36)],
     hits=[(3.0,0),(4.95,1),(12.5,0),(27.6,1)],hide=[(5.45,6.4)],
     HD=[(0,"2 ENGULFING SAMA. SATU JE JADI.",RD),(5.6,"ENGULFING 1: NAMPAK CANTIK...",RD),(13.2,"KENAPA ENGULFING NI GAGAL?",BKB),(17.6,"ENGULFING 2: NI BARU BETUL",G2),(28.5,"SAVE: CHECK 3 BENDA SEBELUM ENTRY",BKB)],
     steps=[("Low lama dah kena sapu",29.7),("2 resistance dah pecah",31.74),("Engulfing masih fresh",34.08)],cta=(37.1,37.38,37.8,38.32,42.08),
     CAP=[(0,"2 engulfing"),(1.22,"nampak sama je"),(2.5,"Satu kena STOP LOSS"),(3.6,"satu lagi jadi"),(4.72,"Kau tahu beza dia?"),(5.84,"Engulfing pertama ni"),(7.16,"candle biru telan candle merah"),(9.14,"Cantik"),(9.94,"Kau terus buy"),(10.96,"Tapi harga turun balik"),(12.5,"STOP LOSS"),(13.26,"Kenapa?"),(13.94,"Dia keluar kat tengah jalan"),(15.68,"1 resistance pun belum pecah"),(17.64,"Engulfing kedua ni lain"),(19.32,"Dia keluar lepas"),(20.36,"low lama kena sapu"),(21.86,"Lepas tu harga terus pecah"),(23.4,"2 resistance"),(24.56,"Bila harga balik ke engulfing ni"),(26.36,"baru buy"),(27.24,"50 PIPS"),(28.54,"Save 3 benda ni"),(29.7,"1. Low dah kena sapu"),(31.74,"2. Dua resistance dah pecah"),(34.08,"3. Engulfing tu masih fresh"),(36.16,"belum kena sentuh")]+tail(37.38,38.08,40.9,42.08,43.12,45.1,0,"tag kawan yang nampak engulfing terus buy"),
     clicks=[8.9,10.42,20.6,23.1,23.5,26.7,29.7,31.74,34.08,37.38,37.8,38.32],dings=[24.5]))
# ---------- 4. Trendline
def tl():
    g=Gen(77);TL=lambda k:3636.0+.28*(k-2)
    g.leg(3636.5,3,3636.0,3638.4,a=3637.6,j=.3);g.C[2][2]=3636.0
    g.leg(3640.3,4,3636.7,3640.9);k9=g.leg(3638.5,3,TL(9),3640.9,j=.3);g.C[k9][2]=round(TL(9),2)
    g.leg(3642.2,4,3638.6,3642.8);k16=g.leg(3640.4,3,TL(16),3642.8,j=.3);g.C[k16][2]=round(TL(16),2)
    R0=3643.7;h=g.leg(3643.0,3,3640.6,R0);g.C[h][1]=R0
    g.add(3643.0,3643.2,3641.9,3642.2);bk=g.add(3642.2,3642.4,3640.7,3640.9);S1=3639.6;f=g.add(3640.9,3641.2,S1,3640.2)
    g.leg(3643.3,4,3640.0,3643.6)
    z=g.add(3643.3,3645.6,3643.1,3645.1);S2=round(TL(9),2)
    r1=g.add(3645.1,3645.3,3642.7,3643.0);g.add(3643.0,3643.2,3640.6,3640.9);q1=g.add(3640.9,3641.0,3638.8,3639.1);e=g.add(3639.1,3639.3,3637.2,3637.4)
    g.add(3637.4,3637.8,3636.6,3637.0)
    g.leg(3643.3,8,3636.7,3643.6);y=g.add(3643.3,3644.5,3642.8,3643.2);g.leg(3636.6,8,3635.8,3643.8)
    C=g.C;N=len(C);E=N-.001
    pA=f+1.0;EA=C[f][3];SA=round(EA+2.5,2);pL=cross(C,SA,True,f+1,N);pB=cross(C,3643.9,True,y,N);pT=cross(C,3638.9,False,y+1,N);ps=cross(C,S2-.1,False,e,N)
    def under(x):
        d=x.d
        if x.t<23.1:
            k1=min(33,34);d.line([x.X(1),x.Y(TL(1)),x.X(k1),x.Y(TL(k1))],fill=(225,120,0),width=4)
        if x.on(11,23.1):x.line(h,z+3,R0,BLU,"R")
        if x.on(17.7):x.line(f,e+2,S1,PU,"S1");x.line(k9,e+2,S2,PU,"S2")
        if x.on(24.0):x.zone(z,3643.1,3645.6,G2,"PUNCA" if x.p<y-3 else None)
    def over(x):
        if x.on(5.4,9.6):x.circ(k9,TL(9),OR);x.txt(k9,TL(9),"1",32,OR,'mm',48)
        if x.on(6.5,9.6):x.circ(k16,TL(16),OR);x.txt(k16,TL(16),"2",32,OR,'mm',48)
        if x.on(0,4.5) or x.on(8.7,11):x.txt(f+1.5,TL(bk),"TRENDLINE PECAH",28,RD,'lm',62)
        if x.on(14.5,17.7):x.txt(f+2,3637.6,"AMARAN JE, BUKAN ENTRY",30,OR,'mm')
        if x.on(18.1,23.1):x.txt(z,3645.5,"R PECAH",29,BLU,'rm',-6)
        if x.on(20.2,23.1):x.tag(q1,S1,"PECAH",PU,24,66)
        if x.on(20.8,23.1):x.tag(e,S2,"PECAH",PU,24,66)
    return fin(dict(name='Trendline_Pecah_Jangan_Sell_Dulu',au=4,dur=43.6,C=C,eo=.6,sp=17.6,under=under,over=over,tsave=26.6,
     P=[(0,bk-.6),(1.0,bk+.95),(2.2,f+.6),(9.6,f+.97),(10.4,f+.99),(10.55,pA+.03),(11.2,pA+.5),(12.3,pL),(13.0,z+.7),(17.6,z+1),(19.8,r1+1.3),(20.25,q1+.85),(20.95,ps),(22.8,e+1.6),(25.0,pB),(25.25,y+1),(25.95,pT),(26.8,E),(99,E)],
     pos=[dict(dir='SELL',en=EA,sl=SA,tp=None,win=0,p0=pA,p1=pL,k=f+.3,ay=3641.4,lx=-112,ly=-34,nolab=[(13.9,99)]),dict(dir='SELL',en=3643.9,sl=3646.4,tp=3638.9,win=1,p0=pB,p1=pT,k=y,ay=3644.7,lx=-70,ly=58)],
     hits=[(12.3,0),(25.95,1)],
     HD=[(0,"TRENDLINE PECAH. SELL KE TUNGGU?",RD),(4.5,"2 KALI SENTUH NAIK. KALI KE-3 PECAH",BKB),(9.6,"RAMAI TERUS SELL...",RD),(14.4,"TRENDLINE PECAH = AMARAN JE",BKB),(17.7,"NI BARU PENGESAHAN SELL",G2),(26.6,"SAVE: 3 LANGKAH LEPAS TRENDLINE PECAH",BKB)],
     steps=[("Trendline pecah, tunggu dulu",27.79),("R pecah, lepas tu 2 support pecah",30.23),("SELL kat punca",33.13)],cta=(34.7,34.91,35.33,35.87,39.85),
     CAP=[(0,"Trendline dah pecah"),(1.33,"Kau sell, ke kau tunggu?"),(3.15,"Jawab dulu dalam hati"),(4.65,"2 kali harga sentuh trendline"),(6.53,"2 kali dia naik"),(7.97,"Kali ketiga, dia pecah"),(9.65,"Ramai yang terus sell"),(11.05,"Tapi harga naik balik"),(12.45,"buat high baru"),(13.55,"STOP LOSS"),(14.47,"Trendline pecah tu"),(15.49,"cuma amaran"),(16.55,"bukan entry"),(17.71,"Lepas R pecah"),(18.87,"baru candle merah jatuh"),(20.29,"pecah 2 support"),(21.45,"Yang ni baru pengesahan"),(23.13,"Tunggu harga balik ke PUNCA"),(24.65,"baru sell"),(25.49,"50 PIPS"),(26.67,"Save 3 langkah ni"),(27.79,"1. Trendline pecah, tunggu dulu"),(30.23,"2. R pecah"),(31.49,"lepas tu 2 support pecah"),(33.13,"3. Sell kat PUNCA")]+tail(34.91,35.61,38.73,39.85,40.83,42.77,0,"tag kawan yang selalu terus sell"),
     clicks=[5.5,6.6,8.8,10.55,20.25,20.95,25.0,27.79,30.23,33.13,34.91,35.33,35.87],dings=[24.0]))
ALL=[srr,dt,eg,tl]
