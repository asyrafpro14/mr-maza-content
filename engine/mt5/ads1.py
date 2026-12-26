"""Video IKLAN Meta (kempen webinar Jan 2027), versi bahasa borak trader. Tiada angka untung/pips, ada ayat risiko, zon selamat 9:16 (caption atas 65%)."""
from eng import *
def kad(d,t):
    u=min(1,(t-48.3)/.25);dy=int((1-u)*60)
    d.rounded_rectangle([60,872+dy,1020,1140+dy],22,fill=(12,14,20),outline=GD,width=5)
    tx(d,540,918+dy,"BELAJAR BACA CHART DARI ZERO",F(48,1),(255,255,255),'mm')
    tx(d,540,972+dy,"Live dengan Mr Maza  |  Top 3 World Trading Tournament Sarawak",F(27,1),GD,'mm')
    b=int(9*abs(((t*1.6)%2)-1)) if t>51.1 else 0
    tx(d,540,1040+dy,"JOIN WEBINAR, TEKAN LINK KAT BAWAH",F(42,1),GD,'mm')
    for x in(400,540,680):d.polygon([(x-26,1080+dy+b),(x+26,1080+dy+b),(x,1112+dy+b)],fill=GD)
def acta(d,t,tm):
    if t<48.3:
        for q,(s,t0,c) in enumerate((("SAVE",37.4,(15,15,15)),("SHARE",45.96,(40,110,235)))):
            k=1.18-.18*min(1,(t-t0)/.15);cx=400+q*280;w=115*k;d.rounded_rectangle([cx-w,338-40*k,cx+w,338+40*k],16,fill=c);tx(d,cx,338,s,F(int(48*k),1),(255,255,255),'mm')
    else:
        box(d,540,338,"NAK BACA CHART MACAM NI JUGAK?",54,GD,BK,900,22);kad(d,t)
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
        if x.on(4.3,31.5):x.line(t1-1,z+2 if x.p>z-1 else t2+3,R0,OR)
        if x.on(24.9):x.line(l1,e+2,S1,PU,"S1");x.line(l2,e+2,S2,PU,"S2")
        if x.on(31.5):x.zone(z,3658.7,RT,G2,"PUNCA" if x.p<y-3 else None)
    def over(x):
        if x.on(5.9,12.3):x.circ(t1,R0,OR);x.txt(t1,R0,"1",32,OR,'mm',-48)
        if x.on(6.4,9.6):x.circ(t2,R0,OR);x.txt(t2,R0,"2",32,OR,'mm',-48)
        if x.on(20,22.9):x.circ(t2,R0,RD,30);x.txt(t2,R0,"MASUK TAK KENA TEMPAT",28,RD,'mm',-92)
        if x.on(23.7,28.8):x.txt(z,RT,"ATAS KENA MAKAN",30,BLU,'rm',-8)
        if x.on(26,28.8):x.tag(r1+2,S1,"PECAH",PU,24,66)
        if x.on(26.4,28.8):x.tag(e,S2,"PECAH",PU,24,66)
        if x.on(28.8,31.5):x.rect(r1,e,3660.0,3651.9,RED);x.txt(z-1.2,3660.1,"START DARI MANA?",38,RD,'rm')
        if x.on(31.5):x.txt(z-1,3659.9,"PUNCA BREAKOUT",33,G2,'rm')
        if x.on(35.1,37.4):x.txt(e-1.5,3651.2,"JANGAN KEJAR KAT SINI",28,RD,'rm',4)
    V=dict(name='Ads_Why_Kena_SL_Dulu_Baru_Jalan',au=0,dur=54.2,C=C,under=under,over=over,tsave=37.4,tkad=48.3,py=930,cy=1200,pad=7.6,tm0=915,
     disc="Chart contoh. Trading berisiko, tiada jaminan keuntungan.",foot="Pendidikan sahaja, bukan nasihat kewangan   |   @asyrafmazaofficial",
     P=[(0,pA+.05),(.5,l1+.7),(1.3,pL),(1.9,z+1),(3.4,e+1.6),(3.55,e+1.6),(4.4,t1+2.5),(6.9,t2+.98),(9.5,t2+.99),(9.75,pA+.03),(12.3,l1+.7),(14.9,pL),(15.7,z+1),(18.0,e+1.3),(31.5,e+1.95),(34.6,pB),(34.9,y+1),(37.6,E),(99,E)],
     pos=[dict(dir='SELL',en=EA,sl=SA,tp=None,win=0,nopl=1,lab="KENA SL",p0=pA,p1=pL,k=t2,ay=R0,lx=106,ly=48,nolab=[(20,99)])],
     hits=[(1.3,0),(14.9,0)],hide=[(3.55,8.0)],
     HD=[(0,"WHY KENA SL DULU, BARU JALAN?",RD),(3.5,"TENGOK NI BRO",BK),(7.7,"RAMAI TERUS TEKAN SELL",RD),(13.7,"HABIS. KENA SL.",RD),(18.8,"ARAH DAH BETUL, TAPI...",BK),(21.9,"CUBA TENGOK BALIK",G2),(37.4,"SAVE YANG NI",BK)],
     steps=[("Biar atas kena makan dulu",38.3),("Tunggu 2 support pecah",40.7),("Cari punca, baru fikir nak masuk",42.9)],cta=(45.96,),ctafn=acta,
     CAP=[(0,"Bro"),(.66,"why kena SL dulu"),(2.12,"baru market nak jalan?"),(3.56,"Tengok ni"),(4.34,"2 kali sampai atas"),(5.9,"dua-dua kali tak lepas"),(7.72,"Ramai nampak macam ni"),(8.96,"terus tekan sell"),(10.4,"SL letak atas sikit je"),(12.4,"Sekali dia naik kejap"),(13.78,"Habis"),(14.4,"kena SL"),(15.5,"Lepas tu baru dia jalan"),(17.5,"Sakit weh"),(18.8,"Arah dah betul dah"),(20.04,"Masuk je tak kena tempat"),(21.88,"Cuba tengok balik"),(22.94,"Atas tu dah kena makan"),(24.56,"Pastu candle merah"),(25.66,"terus pecah 2 support"),(27.28,"Sekarang tanya satu je"),(28.86,"Merah ni start jatuh dari mana?"),(30.98,"Ha, situ"),(32.34,"Tu la PUNCA breakout"),(33.76,"Tunggu dia balik situ"),(35.12,"Jangan gatal tangan"),(36.18,"kejar kat bawah"),(37.4,"Save yang ni"),(38.3,"1. Biar atas kena makan dulu"),(40.7,"2. Tunggu 2 support pecah"),(42.9,"3. Cari PUNCA"),(44.42,"baru fikir nak masuk"),(45.96,"Share kat member"),(46.64,"yang asyik kena SL dulu"),(48.3,"Nak belajar baca chart dari zero"),(50.12,"live dengan aku?"),(51.16,"Tekan link kat bawah"),(52.34,"join webinar aku")],
     hot=("kena SL","PUNCA","Save","join","Jangan","Sakit"),clicks=[5.9,6.46,9.75,26,26.4,38.3,40.7,42.9,45.96],dings=[31.5,48.3,52.3])
    V['EM']=(ema(C,14,-1.8),ema(C,40,-3));return V
ALL=[ads]
