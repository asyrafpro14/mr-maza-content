"""Video IKLAN Meta (kempen webinar Jan 2027). Tiada angka untung/pips, ada ayat risiko, zon selamat 9:16 (caption atas 65%)."""
from eng import *
def kad(d,t):
    u=min(1,(t-46.4)/.25);dy=int((1-u)*60)
    d.rounded_rectangle([60,872+dy,1020,1140+dy],22,fill=(12,14,20),outline=GD,width=5)
    tx(d,540,918+dy,"BELAJAR BACA CHART DARI KOSONG",F(48,1),(255,255,255),'mm')
    tx(d,540,972+dy,"Live dengan Mr Maza  |  Top 3 World Trading Tournament Sarawak",F(27,1),GD,'mm')
    b=int(9*abs(((t*1.6)%2)-1)) if t>49.8 else 0
    tx(d,540,1040+dy,"DAFTAR WEBINAR, TEKAN LINK KAT BAWAH",F(42,1),GD,'mm')
    for x in(400,540,680):d.polygon([(x-26,1080+dy+b),(x+26,1080+dy+b),(x,1112+dy+b)],fill=GD)
def acta(d,t,tm):
    if t<46.4:
        for q,(s,t0,c) in enumerate((("SAVE",35.9,(15,15,15)),("SHARE",44.2,(40,110,235)))):
            k=1.18-.18*min(1,(t-t0)/.15);cx=400+q*280;w=115*k;d.rounded_rectangle([cx-w,338-40*k,cx+w,338+40*k],16,fill=c);tx(d,cx,338,s,F(int(48*k),1),(255,255,255),'mm')
    else:
        box(d,540,338,"NAK BELAJAR BACA CHART MACAM NI?",54,GD,BK,900,22);kad(d,t)
def ads():
    g=Gen(91);R0,S1,S2,RT=3658.2,3655.0,3653.2,3660.4;v=6.0
    g.leg(3657.6,6,3653.4,R0,a=3654.5);g.C[-1][1]=R0;t1=5
    l2=g.leg(3653.9,4,S2,R0);g.C[l2][2]=S2
    t2=g.leg(3657.4,6,S2+.5,R0);g.C[t2][1]=R0
    l1=g.leg(3655.6,3,S1,R0-.2);g.C[l1][2]=S1
    g.leg(3658.9,4,S1+.2,3659.2)
    z=g.add(3658.9,RT,3658.7,3659.9);r1=g.add(3659.9,3660.1,3657.4,3657.7);g.add(3657.7,3658.0,3655.4,3655.7);g.add(3655.7,3655.8,3653.6,3653.8);e=g.add(3653.8,3654.0,3651.9,3652.2)
    g.add(3652.2,3652.5,3651.0,3651.6)
    g.leg(3658.3,8,3651.3,3658.6);y=g.add(3658.3,3659.7,3657.9,3658.2);g.leg(3651.6,10,3650.8,3658.9)
    C=g.C;N=len(C);E=N-.001
    EA=round(C[t2][3],2);SA=round(EA+2.4,2);pA=t2+1.0;pL=cross(C,SA,True,t2+2,N);pB=cross(C,3659.3,True,y,N)
    def under(x):
        if x.on(5.4,31):x.line(t1-1,z+2 if x.p>z-1 else t2+3,R0,OR)
        if x.on(23.4):x.line(l1,e+2,S1,PU,"S1");x.line(l2,e+2,S2,PU,"S2")
        if x.on(31.1):x.zone(z,3658.7,RT,G2,"PUNCA" if x.p<y-3 else None)
    def over(x):
        if x.on(6.9,12.4):x.circ(t1,R0,OR);x.txt(t1,R0,"1",32,OR,'mm',-48)
        if x.on(7.5,9.7):x.circ(t2,R0,OR);x.txt(t2,R0,"2",32,OR,'mm',-48)
        if x.on(18.4,22):x.circ(t2,R0,RD,30);x.txt(t2,R0,"SALAH TEMPAT MASUK",29,RD,'mm',-92)
        if x.on(22.1,27.8):x.txt(z,RT,"ATAS KENA SAPU",30,BLU,'rm',-8)
        if x.on(24.7,27.8):x.tag(r1+2,S1,"PECAH",PU,24,66)
        if x.on(25.2,27.8):x.tag(e,S2,"PECAH",PU,24,66)
        if x.on(27.8,31.1):x.rect(r1,e,3660.0,3651.9,RED);x.txt(z-1.2,3660.1,"MULA DARI MANA?",38,RD,'rm')
        if x.on(31.1):x.txt(z-1,3659.9,"PUNCA BREAKOUT",33,G2,'rm')
        if x.on(34.2,35.9):x.txt(e-1.5,3651.2,"JANGAN KEJAR KAT BAWAH",28,RD,'rm',4)
    V=dict(name='Ads_Kenapa_Harga_Sapu_SL_Dulu',au=0,dur=53.4,C=C,under=under,over=over,tsave=35.9,tkad=46.4,py=930,cy=1200,pad=7.6,tm0=915,
     disc="Chart contoh. Trading berisiko, tiada jaminan keuntungan.",foot="Pendidikan sahaja, bukan nasihat kewangan   |   @asyrafmazaofficial",
     P=[(0,pA+.05),(.7,l1+.7),(1.75,pL),(2.4,z+1),(4.1,e+1.6),(4.35,e+1.6),(5.3,t1+2.5),(8.3,t2+.98),(9.8,t2+.99),(9.95,pA+.03),(12.4,l1+.7),(14.3,pL),(15.1,z+1),(17.3,e+1.3),(31.1,e+1.95),(33.7,pB),(34.0,y+1),(36.5,E),(99,E)],
     pos=[dict(dir='SELL',en=EA,sl=SA,tp=None,win=0,nopl=1,lab="KENA SL",p0=pA,p1=pL,k=t2,ay=R0,lx=106,ly=48,nolab=[(18.4,99)])],
     hits=[(1.75,0),(14.3,0)],hide=[(4.35,9.0)],
     HD=[(0,"KENAPA HARGA SAPU SL DULU?",RD),(4.3,"TENGOK CHART NI BETUL-BETUL",BK),(8.6,"RAMAI TERUS SELL KAT SINI",RD),(17.4,"ARAH BETUL. TEMPAT MASUK SALAH.",BK),(20.4,"CARA BACA YANG BETUL",G2),(35.9,"SAVE PETA NI",BK)],
     steps=[("Tunggu atas kena sapu",36.92),("Tunggu 2 support pecah",39.1),("Cari punca, baru fikir",41.28)],cta=(44.2,),ctafn=acta,
     CAP=[(0,"Kenapa harga selalu"),(1.2,"sapu STOP LOSS dulu"),(2.6,"lepas tu baru dia jatuh?"),(4.38,"Tengok chart ni"),(5.36,"Harga sampai resistance"),(6.96,"2 kali dia tak lepas"),(8.58,"Ramai trader terus sell kat sini"),(10.66,"Stop loss letak atas sikit"),(12.5,"Harga naik sekejap"),(13.68,"sapu semua STOP LOSS"),(15.1,"Lepas tu baru dia jatuh laju"),(17.42,"Arah dah betul"),(18.42,"yang salah, tempat masuk"),(20.48,"Cuba baca macam ni pulak"),(22.08,"Atas dah kena sapu"),(23.38,"Lepas tu candle merah"),(24.7,"pecah 2 support"),(26.1,"Sekarang cari satu benda je"),(27.82,"Candle merah tu"),(28.86,"mula jatuh dari mana?"),(30.56,"Ha, situ PUNCA breakout"),(32.62,"Tunggu harga balik ke situ"),(34.18,"Jangan kejar kat bawah"),(35.9,"Save peta ni"),(36.92,"1. Tunggu atas kena sapu"),(39.1,"2. Tunggu 2 support pecah"),(41.28,"3. Cari PUNCA"),(42.8,"baru fikir nak masuk"),(44.2,"Share dengan kawan"),(45.04,"yang tengah belajar trading"),(46.44,"Nak belajar baca chart dari kosong"),(48.38,"live dengan aku, Mr Maza"),(50.06,"tekan link kat bawah"),(51.2,"daftar webinar sekarang")],
     hot=("STOP LOSS","PUNCA","Save","daftar","Jangan"),clicks=[6.96,7.5,9.95,24.7,25.2,36.92,39.1,41.28,44.2],dings=[31.1,46.4,51.2])
    V['EM']=(ema(C,14,-1.8),ema(C,40,-3));return V
ALL=[ads]
