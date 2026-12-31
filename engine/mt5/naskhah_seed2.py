"""Seeding FB Jan 2027, batch 2: 10 video SRR/RSS (Asyraf 31 Dis 2026, 02:01: "dah ngam, dah perfect, buat macam ni semua").
Susunan: hook > jambatan DESIRE > pancing > jawapan > struktur > entry > save. Teks ini juga skrip ElevenLabs (HURUF BESAR = tekanan)."""
E=('E',0)
H="[hyped, high energy, excited, strong voice, natural pace] ";D="[still hyped, confident, building desire, strong voice] ";Q="[excited, punchy, strong voice] "
C="[confident, strong voice] ";T="[energetic, strong voice, teaching with passion] ";M="[hyped, strong voice] ";P="[proud, energetic] ";S="[excited, inviting, strong voice] "
Z="Tonton video ni sampai habis!"
N=[
# 1 TRENDLINE (sell, RSS)
dict(slug='trendline-pecah-sharp',seed=5101,gaya=1,buy=0,front='naik',h1=3655.6,hook=("TRENDLINE PECAH?","SINI MAZA MASUK!"),steps=("Trendline pecah = amaran","Merah pecah 2 support","Sell kat punca RSS"),B=[
 (H+"Trendline pecah! Tapi kat mana Maza dapat SHARP ENTRY?! "+Z,),
 (D+"Sebab sekali kau nampak SATU tempat ni, Maza percaya, kau takkan tengok trendline macam dulu lagi!","SATU TEMPAT NI JE!",E,'tl punca eng'),
 (Q+"Tempat mana?! Bukan kat garisan! Tapi kat PUNCA dia mula jatuh!","BUKAN KAT GARISAN!",('en',.98),'tl punca'),
 (C+"Ni setup Maza! R S S!",),
 (T+"Tengok! Harga ikut trendline naik, lepas tu resistance PECAH! High baru dah ada!","1. RESISTANCE PECAH",('z',1),'tl R R!'),
 ("Pastu MERAH satu warna! Trendline pecah, DUA support pun pecah sekali!","2. PECAH 2 SUPPORT",('e',.98),'tl S12 S! moment'),
 ("Orang lain sell kat bawah. Maza tunggu dia naik balik kat punca... engulfing fresh keluar!","3. TUNGGU KAT PUNCA",('en',.98),'tl punca eng'),
 (M+"Baru Maza MASUK! Sepuluh layer, risk dah kira siap-siap!",'ENTRY'),
 (P+"Trendline tu amaran je! Punca, tu baru tempat entry!","PUNCA = TEMPAT ENTRY",E,'tl punca'),
 (S+"Save setup R S S ni! Nak Maza ajar kau guna trendline, LIVE?! Meh!",'SAVE')]),
# 2 DOUBLE BOTTOM (buy, SRR)
dict(slug='double-bottom-sharp',seed=5202,gaya=2,buy=1,front='dtop',hook=("DOUBLE BOTTOM","YANG MAZA CARI!"),steps=("Bottom 2 rendah sikit","Biru pecah 2 resistance","Buy kat punca bottom 2"),B=[
 (H+"Ini double bottom yang Maza CARI untuk buy! "+Z,),
 (D+"Kalau kau pandai pilih yang ni je, Maza percaya, cara kau cari entry akan jadi lagi SHARP!","PILIH YANG NI JE!",E,'top1 top2 punca'),
 (Q+"Double bottom yang macam mana?! Yang bottom dua dia, RENDAH sikit dari bottom satu!","BOTTOM 2 RENDAH SIKIT!",('z',1),'top1 top2'),
 (C+"Sebab kat situ, S R R bermula!",),
 (T+"Bottom dua tu, support PECAH! Harga buat low baru!","1. SUPPORT PECAH",('z',1),'top1 top2 R'),
 ("Lepas tu BIRU satu warna! Naik, pecah DUA resistance!","2. PECAH 2 RESISTANCE",('e',.98),'S12 S! moment'),
 ("Jangan kejar kat neckline! Tunggu dia turun balik kat punca bottom dua!","3. TUNGGU PUNCA BOTTOM 2",('en',.98),'haram punca eng'),
 (M+"Engulfing biru yang fresh keluar, Maza MASUK! Sepuluh layer, risk dah kira dulu!",'ENTRY'),
 (P+"Nampak tak? Maza buy kat tempat dia MULA naik, bukan kat tengah jalan!","BUY KAT TEMPAT MULA NAIK",E,'S12 punca'),
 (S+"Save setup S R R ni! Nak Maza ajar kau cari yang macam ni, LIVE?! Meh!",'SAVE')]),
# 3 BEAR FLAG (sell, RSS)
dict(slug='bear-flag-sharp',seed=5303,gaya=3,buy=0,front='gen',flag=1,hook=("BEAR FLAG:","MAZA MASUK AWAL!"),steps=("High baru dulu","Tiang merah pecah 2 support","Sell bila flag sampai punca"),B=[
 (H+"Nak tahu macam mana Maza masuk bear flag, lagi AWAL dari orang lain?! "+Z,),
 (D+"Bayangkan, orang baru nak tunggu flag pecah, kau dah lama tunggu kat ATAS!","KAU DAH TUNGGU KAT ATAS!",E,'flag punca'),
 (Q+"Atas tu kat mana?! Kat PUNCA tiang dia jatuh!","PUNCA TIANG!",('en',.98),'punca'),
 (C+"Rahsia dia, setup R S S!",),
 (T+"Sebelum tiang tu jatuh, resistance PECAH dulu! Ada high baru!","1. RESISTANCE PECAH",('z',1),'R R!'),
 ("Tiang tu pulak, MERAH je! Terus pecah DUA support!","2. TIANG PECAH 2 SUPPORT",('e',.98),'S12 S! moment'),
 ("Lepas tu harga naik slow-slow. Tu flag! Dia tengah jalan balik kat punca!","3. FLAG BALIK KE PUNCA",('en',.98),'flag punca eng'),
 (M+"Engulfing fresh keluar, Maza MASUK! Sepuluh layer, risk dah kira siap-siap!",'ENTRY'),
 (P+"Sama flag, sama chart! Tapi tempat masuk Maza lagi SHARP!","TEMPAT MASUK LAGI SHARP",E,'S12 punca'),
 (S+"Save setup R S S ni! Nak Maza ajar kau chart pattern, LIVE?! Meh!",'SAVE')]),
# 4 SIDEWAY (buy, SRR)
dict(slug='sideway-sharp',seed=5404,gaya=4,buy=1,front='side',hook=("MARKET SIDEWAY?","MAZA TUNGGU NI!"),steps=("Harga keluar ikut bawah","Biru pecah 2 resistance","Buy kat punca SRR"),B=[
 (H+"Market sideway, Maza tunggu SATU benda ni je! "+Z,),
 (D+"Bila kau dah tahu apa yang kau tunggu, Maza percaya, kau takkan bosan tengok sideway lagi!","TUNGGU SATU BENDA NI!",E,'side punca'),
 (Q+"Tunggu apa?! Tunggu dia keluar ikut BAWAH, lepas tu patah balik!","KELUAR BAWAH, PATAH BALIK!",('e',.5),'side R!'),
 (C+"Tu permulaan setup S R R!",),
 (T+"Support sideway ni PECAH dulu! Low baru dah keluar!","1. SUPPORT PECAH",('z',1),'side R R!'),
 ("Pastu BIRU, BIRU, BIRU! Dua resistance terus pecah!","2. PECAH 2 RESISTANCE",('e',.98),'S12 S! moment'),
 ("Maza tak kejar kat atas! Maza tunggu dia turun balik, sampai kat punca!","3. TUNGGU KAT PUNCA",('en',.98),'S12 punca eng'),
 (M+"Engulfing fresh, Maza MASUK! Sepuluh layer, risk dah kira dulu!",'ENTRY'),
 (P+"Sabar sekejap, tapi dapat tempat yang CANTIK!","SABAR, DAPAT TEMPAT CANTIK",E,'S12 punca'),
 (S+"Save setup S R R ni! Nak Maza ajar kau baca sideway, LIVE?! Meh!",'SAVE')]),
# 5 ENGULFING FRESH (buy, SRR)
dict(slug='engulfing-fresh-sharp',seed=5505,gaya=1,buy=1,front='gen',hook=("RAHSIA MAZA BUY GOLD:","ENGULFING FRESH!"),steps=("Support pecah, low baru","Biru pecah 2 resistance","Engulfing fresh kat punca"),B=[
 (H+"Ini rahsia Maza cari SHARP BUY dekat gold! "+Z,),
 (D+"Satu candle ni, kalau kau kenal dia, Maza percaya, kau akan lagi YAKIN bila baca chart!","KENAL CANDLE NI!",E,'punca eng'),
 (Q+"Candle apa?! ENGULFING! Tapi bukan semua! Maza nak yang FRESH je!","ENGULFING FRESH!",('en',.98),'punca eng'),
 (C+"Dan dia kena ada setup S R R!",),
 (T+"SATU! Support pecah, harga buat low baru!","1. SUPPORT PECAH",('z',1),'R R!'),
 ("DUA! Candle biru je, naik pecah DUA resistance!","2. PECAH 2 RESISTANCE",('e',.98),'S12 S! moment'),
 ("TIGA! Harga turun balik kat punca, zone yang belum kena sentuh lagi!","3. PUNCA BELUM KENA SENTUH",('y',.9),'S12 punca'),
 (M+"Engulfing fresh keluar, Maza MASUK! Sepuluh layer, risk dah kira siap-siap!",'ENTRY'),
 (P+"Fresh tu yang buat dia SHARP! Kalau dah kena sentuh banyak kali, Maza skip!","TAK FRESH? MAZA SKIP",E,'S12 punca'),
 (S+"Save setup S R R ni! Nak Maza ajar kau cari yang fresh, LIVE?! Meh!",'SAVE')]),
# 6 RISING WEDGE (sell, RSS)
dict(slug='rising-wedge-sharp',seed=5606,gaya=2,buy=0,front='wedge',h1=3657.6,hook=("RISING WEDGE:","MAZA SELL KAT SINI!"),steps=("Tembus atas wedge","Merah pecah 2 support","Sell kat punca RSS"),B=[
 (H+"Rising wedge! Nak tahu kat mana Maza SELL?! "+Z,),
 (D+"Nampak tempat dia sekali je, Maza percaya, lepas ni kau akan cari wedge kat SEMUA chart kau!","KAU AKAN CARI WEDGE NI!",E,'tl tu punca'),
 (Q+"Bukan masa dia pecah bawah! Tapi masa dia naik BALIK kat punca!","NAIK BALIK KAT PUNCA!",('en',.98),'tl punca'),
 (C+"Sebab dalam wedge ni, ada R S S!",),
 (T+"Tengok kat atas! Dia tembus kejap, resistance PECAH! High baru!","1. TEMBUS ATAS: R PECAH",('z',1),'tl tu R R!'),
 ("Pastu terus MERAH satu warna! Keluar dari wedge, pecah DUA support!","2. PECAH 2 SUPPORT",('e',.98),'tl S12 S! moment'),
 ("Maza relax dulu! Tunggu dia naik balik kat punca, engulfing fresh keluar!","3. ENGULFING KAT PUNCA",('en',.98),'punca eng'),
 (M+"Kat SITU Maza masuk! Sepuluh layer, risk dah kira dulu!",'ENTRY'),
 (P+"Wedge bagi hint! R S S bagi tempat MASUK!","WEDGE: HINT. RSS: ENTRY",E,'tl punca'),
 (S+"Save setup R S S ni! Nak Maza ajar kau baca wedge, LIVE?! Meh!",'SAVE')]),
# 7 TRENDLINE TURUN (buy, SRR)
dict(slug='trendline-turun-sharp',seed=5707,gaya=3,buy=1,front='naik',h1=3655.6,hook=("CARA MAZA TANGKAP","BUY DARI BAWAH!"),steps=("Trendline turun, low baru","Biru pecah 2 resistance","Buy kat punca SRR"),B=[
 (H+"Nak tahu cara Maza tangkap BUY dari bawah?! "+Z,),
 (D+"Kau cuma perlu satu trendline dengan satu setup! Maza percaya, chart kau akan jadi lagi SIMPLE!","1 TRENDLINE + 1 SETUP!",E,'tl punca'),
 (Q+"Trendline yang mana?! Trendline TURUN! Tiga kali harga kena tolak!","TRENDLINE TURUN!",('z',.5),'tl tlc'),
 (C+"Setup dia pulak, S R R!",),
 (T+"Harga jatuh lagi sikit, support PECAH! Low baru!","1. SUPPORT PECAH",('z',1),'tl R R!'),
 ("Tiba-tiba BIRU satu warna! Trendline pecah, DUA resistance pun pecah!","2. PECAH 2 RESISTANCE",('e',.98),'tl S12 S! moment'),
 ("Tak payah kejar! Maza tunggu dia turun balik kat punca... engulfing fresh keluar!","3. TUNGGU KAT PUNCA",('en',.98),'tl punca eng'),
 (M+"Haa, SITU Maza masuk! Sepuluh layer, risk dah kira siap-siap!",'ENTRY'),
 (P+"Orang lain buy kat atas! Maza buy kat PUNCA!","MAZA BUY KAT PUNCA",E,'tl punca'),
 (S+"Save setup S R R ni! Nak Maza ajar kau tarik trendline, LIVE?! Meh!",'SAVE')]),
# 8 DOUBLE TOP (sell, RSS)
dict(slug='double-top-sharp',seed=5808,gaya=4,buy=0,front='dtop',hook=("SATU BEZA KECIL DALAM","DOUBLE TOP MAZA!"),steps=("Top 2 tinggi sikit","Merah pecah 2 support","Sell kat punca top 2"),B=[
 (H+"Ada SATU beza kecil dalam double top yang Maza cari! "+Z,),
 (D+"Beza kecil ni je, tapi Maza percaya, dia boleh ubah cara kau sell gold TERUS!","BEZA KECIL NI JE!",E,'top1 top2 punca'),
 (Q+"Beza apa?! Top dua dia TINGGI sikit dari top satu!","TOP 2 TINGGI SIKIT!",('z',1),'top1 top2'),
 (C+"Tu huruf pertama dalam R S S!",),
 (T+"Top dua lagi tinggi, maksudnya resistance dah PECAH!","1. RESISTANCE PECAH",('z',1),'top1 top2 R'),
 ("Lepas tu MERAH je! Support satu pecah! Support dua PECAH!","2. PECAH 2 SUPPORT",('e',.98),'S12 S! moment'),
 ("Kat neckline Maza tak sell! Tu haram zone! Maza tunggu kat punca top dua!","3. NECKLINE? HARAM ZONE",('en',.98),'haram punca eng'),
 (M+"Engulfing fresh keluar, baru Maza MASUK! Sepuluh layer, risk dah kira dulu!",'ENTRY'),
 (P+"Double top biasa, semua orang nampak! Yang ada R S S, tu yang Maza TUNGGU!","DOUBLE TOP + RSS",E,'S12 punca'),
 (S+"Save setup R S S ni! Nak Maza ajar kau step by step, LIVE?! Meh!",'SAVE')]),
# 9 CHANNEL TURUN (buy, SRR)
dict(slug='channel-turun-sharp',seed=5909,gaya=1,buy=1,front='channel',h1=3656.7,hook=("CHANNEL TURUN?","MAZA CARI BUY!"),steps=("Tembus bawah channel","Biru pecah 2 resistance","Buy kat punca SRR"),B=[
 (H+"Channel turun, tapi Maza cari BUY! Nak tahu kenapa?! "+Z,),
 (D+"Bila kau nampak apa yang Maza nampak, Maza percaya, kau akan start tengok chart dengan cara LAIN!","TENGOK APA MAZA NAMPAK!",E,'tl tu punca'),
 (Q+"Maza nampak apa?! Dia tembus BAWAH kejap, lepas tu terus lari naik!","TEMBUS BAWAH, LARI NAIK!",('e',.6),'tl tu tl!'),
 (C+"Dalam ni ada setup S R R!",),
 (T+"Masa dia tembus bawah, support PECAH! Low baru!","1. SUPPORT PECAH",('z',1),'tl tu R R!'),
 ("Masa dia naik, BIRU je! DUA resistance pecah sekali jalan!","2. PECAH 2 RESISTANCE",('e',.98),'tl S12 S! moment'),
 ("Sekarang tunggu! Dia turun balik kat punca... engulfing biru fresh keluar!","3. ENGULFING KAT PUNCA",('en',.98),'punca eng'),
 (M+"Maza MASUK! Sepuluh layer, risk dah kira siap-siap!",'ENTRY'),
 (P+"Channel tu cerita dia! S R R tu TEMPAT dia!","CHANNEL: CERITA. SRR: TEMPAT",E,'tl punca'),
 (S+"Save setup S R R ni! Nak Maza ajar kau baca channel, LIVE?! Meh!",'SAVE')]),
# 10 ASCENDING TRIANGLE (sell, RSS)
dict(slug='ascending-triangle-sharp',seed=6010,gaya=2,buy=0,front='naik',h1=3657.2,rata=1,hook=("TRIANGLE TEMBUS ATAS?","MAZA TUNGGU SELL!"),steps=("Tembus atas = R pecah","Merah pecah 2 support","Sell kat punca RSS"),B=[
 (H+"Triangle tembus ATAS, tapi Maza tunggu SELL! "+Z,),
 (D+"Rahsia ni bila kau dah faham, Maza percaya, kau takkan kelam-kabut kejar breakout lagi!","TAK PAYAH KEJAR BREAKOUT!",E,'punca eng'),
 (Q+"Kenapa sell?! Sebab tembus atas tu, baru huruf PERTAMA!","BARU HURUF PERTAMA!",('z',1),'tl R'),
 (C+"Setup penuh dia, R S S!",),
 (T+"R! Resistance pecah, high baru dah ada!","R: RESISTANCE PECAH",('z',1),'tl R R!'),
 ("S, S! MERAH satu warna, terus pecah DUA support!","S, S: PECAH 2 SUPPORT",('e',.98),'S12 S! moment'),
 ("Cukup tiga huruf! Maza tunggu dia naik balik kat punca, engulfing fresh keluar!","3 HURUF CUKUP. TUNGGU",('en',.98),'punca eng'),
 (M+"Baru Maza MASUK! Sepuluh layer, risk dah kira dulu!",'ENTRY'),
 (P+"Orang kejar breakout! Maza tunggu setup PENUH!","TUNGGU SETUP PENUH",E,'S12 punca'),
 (S+"Save setup R S S ni! Nak Maza ajar kau satu-satu, LIVE?! Meh!",'SAVE')]),
]
SUARA=['\n\n'.join(b[0] for b in v['B']) for v in N]
import re
def _papar(s):   # HURUF BESAR hanya untuk suara; kapsyen huruf biasa
    s=re.sub(r"\b[A-Z]{2,}\b",lambda m:m[0].lower(),s)
    return re.sub(r"(^|[.!?] )([a-z])",lambda m:m[1]+m[2].upper(),re.sub(r"\[.*?\]\s*","",s))
for v in N:
    v['tajuk']=' '.join(v['hook']);v['B']=[(_papar(b[0]),*b[1:]) for b in v['B']]
