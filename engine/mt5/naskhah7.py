"""Batch mt5-7 (produksi harian Rizal 31 Dis 2026, siaran 1 Jan 2027): head and shoulders (RSS), inverse H&S (SRR), descending triangle (SRR), trendline 3 sentuhan (RSS, ganti range-dua-trader yang ditolak Firdaus), rahsia tournament (RSS, engulfing).
Format seeding yang Asyraf luluskan (hook > jambatan desire > pancing > jawapan > struktur > entry > save), CTA organik ke webinar 20 hingga 22 Jan.
Seed unik 9301+, gaya berbeza setiap video (arahan 31 Dis: chart mesti berbeza)."""
import re
from naskhah_seed2 import _papar,H,D,Q,C,T,M,P,S,Z,E
from naskhah_seed3 import SELL,BUY,F
# varian dengan haram zone + body close (pembetulan Firdaus 31 Dis; jangan ubah naskhah_seed3)
OV={'inverse-hs-bukan-neckline':("SATU! Support kena tembus! Low baru dah keluar!","1. LOW BARU","DUA! Candle biru je, naik, body close atas resistance satu, resistance DUA!","2. RESISTANCE 1 DAN 2","TIGA! Resistance yang pecah tu haram zone! Maza tunggu harga turun balik kat punca, engulfing fresh muncul!","HARAM ZONE! TUNGGU PUNCA",1,"Kat SITU Maza masuk! Sepuluh layer, risk dah kira dulu!"),
 'trendline-tiga-sentuhan-rss':("R dulu! Resistance PECAH, harga naik buat high baru!","R: RESISTANCE PECAH","S, S! Candle merah pecahkan trendline, pecah DUA support, body close kat bawah!","S, S: 2 SUPPORT PECAH","Support yang pecah tu haram zone! Maza tunggu kat PUNCA, engulfing fresh keluar!","HARAM ZONE! TUNGGU PUNCA",1,"Maza MASUK kat situ! Sepuluh layer, siap kira risk dulu!"),
 'rahsia-tournament-rss':("Tengok sini! Resistance PECAH, harga buat high baru!","1. RESISTANCE PECAH","Pastu MERAH satu warna! Body close bawah DUA support!","2. PECAH 2 SUPPORT","Support pecah tu haram zone, jangan kejar! Tunggu dia naik balik kat PUNCA... engulfing fresh keluar!","HARAM ZONE! TUNGGU PUNCA",1,"Baru Maza MASUK! Sepuluh layer, risk dah kira siap-siap!")}
en=('en',.98);z=('z',1);e=('e',.98);PC=en
V=[]
def v(slug,cor,buy,var,gaya,h1,h2,hook,jam,jhd,pan,phd,ptar,ptok,setup,akhir,ahd,tag):V.append(locals())
v('head-shoulders-satu-shoulder','hs',0,'d',3,"HEAD AND SHOULDERS:","MAZA TUNGGU 1 SHOULDER!",
  "Head and shoulders! Ini rahsia SATU shoulder yang Maza tunggu sebelum sell!",
  "Sebab sekali kau nampak shoulder ni, Maza percaya, kau takkan sell kat neckline lagi!","TAKKAN SELL KAT NECKLINE!",
  "Shoulder mana?! Shoulder KANAN! Masa harga naik balik ke punca!","SHOULDER KANAN!",PC,'ls hd rs nl punca',
  "Sebab head dia ada R S S!","Neckline pecah nanti, tu tempat orang ramai! Shoulder kanan, tempat MAZA!","SHOULDER KANAN = TEMPAT MAZA",
  "yang selalu sell kat neckline")
v('inverse-hs-bukan-neckline','hs',1,'b',1,"INVERSE H&S:","1 TEMPAT MAZA BUY!",
  "Inverse head and shoulders! Ini SATU tempat Maza buy, bukan kat neckline!",
  "Tempat ni lagi bawah, lagi kemas! Maza percaya, lepas ni kau pun sanggup TUNGGU!","LAGI BAWAH, LAGI KEMAS!",
  "Kat mana?! Kat shoulder KANAN! Masa harga turun balik ke punca!","SHOULDER KANAN!",PC,'ls hd rs nl punca',
  "Sebab head dia buat S R R!","Neckline buat kau kejar! Punca buat kau TENANG!","PUNCA BUAT KAU TENANG",
  "yang selalu buy kat neckline")
v('descending-triangle-dua-r','tr',1,'d',4,"DESCENDING TRIANGLE?","MAZA TUNGGU 2 R PECAH!",
  "Descending triangle tembus bawah! Maza tak sell, Maza tunggu DUA resistance pecah!",
  "Bunyi terbalik kan?! Tapi Maza percaya, lepas ni kau tengok triangle dengan mata LAIN!","MATA LAIN!",
  "Kenapa tak sell?! Sebab dia tembus bawah, tapi tak JALAN!","TEMBUS, TAPI TAK JALAN!",z,'tl R',
  "Tu huruf S dalam setup S R R!","Tembus bawah tu baru satu huruf! Setup kena TIGA!","1 HURUF BELUM CUKUP",
  "yang selalu sell bila triangle tembus bawah")
v('trendline-tiga-sentuhan-rss','tl',0,'d',2,"TRENDLINE 3 SENTUHAN?","MAZA TUNGGU RSS!",
  "Trendline tiga sentuhan, kau yakin sangat?! Ini rahsia Maza tunggu R S S!",
  "Garisan tu semua orang boleh tarik! Maza percaya, yang buat kau sharp, apa yang kau tunggu LEPAS tu!","APA YANG KAU TUNGGU?",
  "Tiga kali sentuh, orang terus buy kat garisan! Maza tunggu SETUP dia!","TUNGGU SETUP DIA!",('z',.5),'tl tlc',
  "Setup nama dia, R S S!","Trendline bagi amaran! Punca bagi TEMPAT!","AMARAN + TEMPAT",
  "yang suka tarik trendline")
v('rahsia-tournament-rss','ge',0,'a',3,"RAHSIA MAZA MASA:","WORLD TRADING TOURNAMENT!",
  "Rahsia ni lah yang Maza guna waktu World Trading Tournament, yang Maza dapat nombor TIGA tu!",
  "Bukan indicator mahal! Setup simple je, dan Maza percaya, kau pun boleh BELAJAR benda ni!","SETUP SIMPLE JE!",
  "Setup apa?! Tunggu harga balik ke PUNCA, sampai engulfing fresh keluar!","PUNCA + ENGULFING FRESH",PC,'punca eng',
  "Nama dia, R S S!","Simple je kan?! Yang susah, SABAR tunggu punca!","YANG SUSAH, SABAR",
  "yang nak masuk tournament")
N=[];SUARA=[]
for i,x in enumerate(V):
    b=x['buy'];L=OV.get(x['slug']) or (BUY if b else SELL)[x['var']];f=dict(F[x['cor']]);g=f.pop('g');nm="S R R" if b else "R S S"
    if x['cor']=='hs':g='ls hd nl'
    g1=g if x['cor']!='fl' else ''
    st=("Support pecah, low baru","Biru pecah 2 resistance","Buy kat punca SRR") if b else ("Resistance pecah, high baru","Merah pecah 2 support","Sell kat punca RSS")
    k3=('haram ' if L[6] else (g if x['cor'] in('tl','wd','ch','fl') else 'S12')+' ')+'punca eng'
    t1=(g1+' R'+('' if x['cor'] in('dt','hs') else ' R!')).strip();t2=((g if x['cor'] in('tl','wd','ch') else '')+' S12 S! moment').strip()
    jt=(g+' punca').strip() if x['cor']!='ge' else 'punca eng'
    if x['cor']=='hs':jt='ls hd rs nl punca'
    B=[(H+x['hook']+' '+Z,),(D+x['jam'],x['jhd'],E,jt),(Q+x['pan'],x['phd'],x['ptar'],x['ptok']),(C+x['setup'],),
       (T+L[0],L[1],z,t1),(L[2],L[3],e,t2),(L[4],L[5],en,k3),(M+L[7],'ENTRY'),(P+x['akhir'],x['ahd'],E,'S12 punca'),
       (S+f"Save setup {nm} ni! Like, share, tag member {x['tag']}! Nak belajar LIVE dengan Maza? Join webinar dua puluh hingga dua puluh dua Januari! Link kat bio!",'SAVE')]
    SUARA.append('\n\n'.join(q[0] for q in B))
    n1=5+(i*3)%5 if x['cor']!='fl' else 7
    N.append(dict(slug=x['slug'],seed=9301+i*41,gaya=x['gaya'],n1=n1,n2=7+(i*5)%5,buy=b,hook=(x['h1'],x['h2']),steps=st,tajuk=x['h1']+' '+x['h2'],B=[(_papar(q[0]),*q[1:]) for q in B],**f))
if __name__=='__main__':
    import sys
    for v_,s in zip(N,SUARA):
        t=re.sub(r'\[.*?\]\s*','',s);print(v_['slug'],len(t.split()))
    if len(sys.argv)>1:open(sys.argv[1],'w').write('\n\n=====\n\n'.join(SUARA))
