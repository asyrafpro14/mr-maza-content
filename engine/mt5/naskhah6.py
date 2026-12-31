"""Batch mt5-6 (produksi harian 30 Dis 2026, siaran 31 Dis): 3 tempat Maza tak buy (SRR), zone Maza (supply zone, RSS), ascending triangle (RSS), SRR dalam 1 minit (SRR), buy stop (SRR).
Bentuk sama dengan naskhah5.py. Lihat kilang.py (dijana melalui batch6.py)."""
H="[hyped, high energy, excited, strong voice, natural pace] "
T="[calm, relaxed, teaching a friend, unhurried] "
P="[explaining slowly and clearly] "
C="[confident] "
Z="Tonton video ni sampai habis!"
E=('E',0)
CTA=" Like, share, tag member {}. Link kat bio, claim tujuh ebook dengan tujuh e-video percuma."
N=[
dict(slug='tiga-tempat-maza-tak-buy',buy=1,front='gen',shadow=1,hook=("INI 3 TEMPAT","MAZA TAK AKAN BUY"),steps=("Shadow cucuk R? Belum pecah","Support kena tembus? Jangan lawan","2 R baru pecah = haram zone"),
 tajuk="3 tempat Maza tak akan buy gold",B=[
 (H+"Ini tiga tempat Maza takkan tekan buy dekat gold! "+Z,),
 (T+"Satu. Shadow cucuk atas resistance. Kau ingat dah pecah, terus buy.","1. SHADOW CUCUK",('l1',1),'S12 shd'),
 ("Dua. Kat support. Kau buy, dia tembus buat low baru. Kena S L.","2. SUPPORT KENA TEMBUS",('z',1),'R'),
 ("Tapi low baru tu Maza suka. Tu S pecah, permulaan S R R.",),
 (P+"Lepas tu biru satu warna, body close atas dua resistance.","BODY CLOSE ATAS 2 R",('e',.98),'R S12 S! moment'),
 ("Tiga. Resistance yang baru pecah tu. Haram zone. Ramai kejar kat sini.","3. HARAM ZONE",('e',1.5),'haram S12'),
 ("Maza tunggu dia turun balik ke punca. Engulfing fresh keluar kat situ...","TUNGGU KAT PUNCA",('en',.98),'haram punca eng'),
 (C+"baru Maza masuk. Sepuluh layer, risk dah kira siap-siap.",'ENTRY'),
 (T+"Shadow, support, haram zone. Tiga tempat ni Maza skip.","3 TEMPAT NI SKIP",E,'R S12 punca'),
 ("Save tiga tempat ni."+CTA.format("yang selalu buy kat tiga tempat ni"),'SAVE')]),
dict(slug='zone-maza-rss',buy=0,front='gen',hook=("NAK TAHU KENAPA MAZA TAK PADAM","SUPPLY ZONE YANG KENA TEMBUS?"),steps=("Zone lama kena tembus = R pecah","Merah satu warna pecah 2 S","Sell kat punca, engulfing fresh"),
 tajuk="Kenapa Maza tak padam supply zone yang kena tembus",B=[
 (H+"Nak tahu kenapa Maza tak padam supply zone yang kena tembus?! "+Z,),
 (T+"Ramai tanda supply zone kat resistance lama ni. Harga sampai, terus sell.","ZONE KAU: RESISTANCE LAMA",('z',.05),'dz'),
 ("Dia tembus naik. Kena S L. Zone tu pun kau padam.","KENA TEMBUS, KENA SL",('z',1),'dz'),
 ("Maza tak padam. Zone tembus tu langkah pertama R S S.",),
 (P+"Zone kena tembus, tu resistance pecah. High baru.","R PECAH, HIGH BARU",('z',1),'R R!'),
 ("Pastu merah satu warna, body close bawah dua support.","2 SUPPORT PECAH",('e',.98),'R S12 S! moment'),
 ("Support pecah tu haram zone. Maza tunggu kat atas, kat punca dia mula jatuh.","MAZA TUNGGU KAT PUNCA",('en',.98),'haram punca eng'),
 (C+"Harga naik balik, engulfing fresh keluar, Maza masuk. Sepuluh layer, risk dah kira siap-siap.",'ENTRY'),
 (T+"Zone kau kena tembus? Jangan padam lagi. Tengok dua support pecah tak.","JANGAN PADAM ZONE LAGI",E,'S12 punca'),
 ("Save setup R S S ni."+CTA.format("yang zone dia asyik kena tembus"),'SAVE')]),
dict(slug='ascending-triangle-rss',buy=0,front='naik',h1=3657.2,rata=1,hook=("NAK TAHU RAHSIA MAZA BILA","ASCENDING TRIANGLE TEMBUS ATAS?"),steps=("Tembus atas = R pecah","Merah pecah trendline + 2 S","Sell kat punca, bukan kat bawah"),
 tajuk="Ascending triangle tembus atas? Rahsia Maza",B=[
 (H+"Nak tahu rahsia Maza bila ascending triangle tembus atas?! "+Z,),
 (T+"Ni ascending triangle. Atas rata, bawah makin tinggi.","ATAS RATA, BAWAH NAIK",('z',.05),'tl tlc R'),
 ("Dia tembus atas. Buku kata buy. Kau pun terus tekan buy.","TEMBUS ATAS, TERUS BUY",('z',1),'tl R'),
 ("Maza tengok lain. Tembus atas tu, R pecah. Permulaan R S S.",),
 (P+"High baru dah ada. Pastu Maza tunggu satu benda je.","HIGH BARU. TUNGGU",('z',1),'tl R R!'),
 ("Merah satu warna, pecah trendline, pecah dua support dengan body. Yang buy tadi, kena S L.","PECAH 2 SUPPORT. KENA SL",('e',.98),'tl S12 S! moment'),
 ("Support pecah tu haram zone. Maza tunggu dia naik balik kat punca.","HARAM ZONE. TUNGGU PUNCA",('en',.98),'haram punca eng'),
 (C+"Engulfing fresh keluar, Maza masuk. Sepuluh layer, risk dah kira siap-siap.",'ENTRY'),
 (T+"Triangle tembus atas? Jangan terus buy. Tengok dua support pecah tak.","JANGAN TERUS BUY",E,'tl punca'),
 ("Save setup R S S ni."+CTA.format("yang selalu buy bila triangle tembus atas"),'SAVE')]),
dict(slug='srr-satu-minit',buy=1,front='gen',hook=("NAK TAHU SETUP SRR MAZA","DALAM 1 MINIT?"),steps=("S: support pecah, low baru","R R: biru satu warna pecah 2 R","Buy kat punca, engulfing fresh"),
 tajuk="Setup SRR Maza dalam 1 minit",B=[
 (H+"Nak tahu setup S R R Maza dalam satu minit?! "+Z,),
 (T+"Ramai tanya, Maza buy kat mana. Bukan kat support, bukan kat resistance yang baru pecah.","BUKAN SUPPORT, BUKAN LEVEL PECAH",('z',.05),'R'),
 ("Maza nak tiga huruf dulu. S, R, R.","3 HURUF DULU",('z',.6),'R'),
 ("Jom tengok satu-satu atas chart ni. Setup S R R.",),
 (P+"Huruf S. Support pecah dulu. Harga buat low baru.","S: SUPPORT PECAH",('z',1),'R R!'),
 ("Huruf R, R. Biru satu warna, body close atas dua resistance.","R R: 2 RESISTANCE PECAH",('e',.98),'R S12 S! moment'),
 ("Resistance pecah tu haram zone. Jangan kejar. Maza tunggu dia turun ke punca.","HARAM ZONE. TUNGGU PUNCA",('en',.98),'haram punca eng'),
 (C+"Engulfing fresh keluar kat punca, Maza masuk. Sepuluh layer, risk dah kira siap-siap.",'ENTRY'),
 (T+"S, R, R, punca. Kurang satu, Maza tak masuk. Nak sell? Terbalikkan je, R S S.","KURANG SATU, TAK MASUK",E,'R S12 punca'),
 ("Save setup S R R ni."+CTA.format("yang baru belajar trading"),'SAVE')]),
dict(slug='buy-stop-srr',buy=1,front='gen',hook=("NAK TAHU KENAPA MAZA TAK PASANG","BUY STOP ATAS RESISTANCE?"),steps=("Support pecah dulu, low baru","Biru pecah 2 R = haram zone","Buy kat punca, bukan buy stop atas"),
 tajuk="Kenapa Maza tak pasang buy stop atas resistance",B=[
 (H+"Nak tahu kenapa Maza tak pasang buy stop atas resistance?! "+Z,),
 (T+"Kau pasang buy stop atas resistance. Dia pecah, order kau kena.","BUY STOP KENA",('e',.98),'S12 S!'),
 ("Lepas tu dia turun balik dulu. Kena S L. Baru dia naik.","TURUN DULU, KENA SL",('en',1.6),'haram'),
 ("Breakout tu betul. Order je kat tempat salah. Maza baca ikut S R R.",),
 (P+"Support pecah dulu. Harga buat low baru.","S PECAH, LOW BARU",('z',1),'R R!'),
 ("Pastu biru satu warna, body close atas dua resistance.","2 RESISTANCE PECAH",('e',.98),'R S12 S! moment'),
 ("Tempat buy stop kau tu, haram zone. Maza tunggu dia turun ke punca.","BUY STOP = HARAM ZONE",('en',.98),'haram punca eng'),
 (C+"Engulfing fresh close, baru Maza masuk. Sepuluh layer, risk dah kira siap-siap.",'ENTRY'),
 (T+"Malam ni check pending order kau. Duduk dalam haram zone tak?","CHECK PENDING ORDER KAU",E,'S12 punca'),
 ("Save setup S R R ni."+CTA.format("yang suka pasang buy stop"),'SAVE')]),
]
if __name__=='__main__':
    import re
    for v in N:
        t=' '.join(re.sub(r'\[.*?\]\s*','',q[0]) for q in v['B']);print(v['slug'],len(t.split()))
