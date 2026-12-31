"""Batch mt5-4 (produksi harian 28 Dis 2026): breakout betul, resistance kena sapu, tanda chart, sampai zone, gold jatuh laju.
Bentuk sama dengan naskhah3.py. Lihat kilang.py (dijana melalui batch4.py)."""
H="[hyped, high energy, excited, strong voice, natural pace] "
T="[calm, relaxed, teaching a friend, unhurried] "
P="[explaining slowly and clearly] "
C="[confident] "
Z="Tonton video ni sampai habis!"
E=('E',0)
CTA=" Like, share, tag member {}. Link kat bio, claim tujuh ebook dengan tujuh e-video percuma."
N=[
dict(slug='breakout-betul-srr',buy=1,front='gen',hook=("NAK TAHU CARA MAZA TAHU","BREAKOUT TU BETUL?"),steps=("Support pecah dulu, low baru","Biru satu warna, close atas 2 R","Buy kat punca, bukan kat atas"),
 tajuk="Cara Maza tahu breakout tu betul",B=[
 (H+"Nak tahu cara Maza tahu breakout tu betul ke palsu?! "+Z,),
 (T+"Dua resistance pecah. Kau terus buy kat atas. Nampak macam breakout cantik.","BUY KAT ATAS",('y',.2),'S12'),
 ("Tapi dia turun balik dulu. Kena S L. Lepas tu baru dia naik.","KENA SL, BARU NAIK",('en',1.6),'haram'),
 ("Breakout tu betul. Masuk je salah tempat. Ni setup S R R.",),
 (P+"Mula-mula support pecah dulu. Harga buat low baru.","SUPPORT PECAH DULU",('z',1),'R R!'),
 ("Pastu biru satu warna, body close atas dua resistance. Tak ada dua benda ni, Maza tak kira breakout.","BIRU SATU WARNA",('e',.98),'S12 S! moment'),
 ("Resistance pecah tu haram zone. Maza tunggu dia turun balik kat punca.","HARAM ZONE. TUNGGU PUNCA",('en',.98),'haram punca eng'),
 (C+"Engulfing fresh keluar, Maza masuk. Sepuluh layer, risk dah kira siap-siap.",'ENTRY'),
 (T+"Breakout betul pun, Maza tetap tunggu kat punca.","BETUL PUN, TUNGGU PUNCA",E,'S12 punca'),
 ("Save setup S R R ni."+CTA.format("yang asyik kena tipu breakout"),'SAVE')]),
dict(slug='resistance-kena-sapu',buy=0,front='gen',hook=("NAK TAHU KENAPA MAZA SUKA","BILA RESISTANCE KENA SAPU?"),steps=("Resistance kena sapu = R pecah","Merah pecah 2 support","Sell kat punca, bukan level pecah"),
 tajuk="Kenapa Maza suka bila resistance kena sapu",B=[
 (H+"Nak tahu kenapa Maza suka bila resistance kena sapu?! "+Z,),
 (T+"Kau sell kat resistance ni. Nampak kuat, kan?","SELL KAT RESISTANCE",('z',.05),'R'),
 ("Tiba-tiba dia naik tembus. Kena sapu. Kena S L.","KENA SAPU, KENA SL",('z',1),'R'),
 ("Ramai give up kat sini. Maza pulak mula fokus. Ni permulaan R S S.",),
 (P+"Resistance yang kena sapu tadi, tu R pecah. High baru.","R PECAH, HIGH BARU",('z',1),'R R!'),
 ("Pastu merah je, satu warna, pecah dua support dengan body.","2 SUPPORT PECAH",('e',.98),'R S12 S! moment'),
 ("Support pecah tu haram zone. Maza tunggu dia naik balik kat punca.","HARAM ZONE. TUNGGU PUNCA",('en',.98),'haram punca eng'),
 (C+"Engulfing fresh keluar, Maza masuk. Sepuluh layer, risk dah kira siap-siap.",'ENTRY'),
 (T+"Lepas kena sapu, jangan tutup chart. Tengok dia pecah dua support tak.","JANGAN TUTUP CHART",E,'R S12 punca'),
 ("Save setup R S S ni."+CTA.format("yang selalu kena sapu kat resistance"),'SAVE')]),
dict(slug='tanda-chart-srr',buy=1,front='gen',hook=("NAK TAHU CARA MAZA","TANDA CHART SEBELUM BUY?"),steps=("Oren: support yang pecah dulu","Kelabu: 2 R pecah = haram zone","Hijau: punca, tunggu situ"),
 tajuk="Cara Maza tanda chart sebelum buy",B=[
 (H+"Nak tahu cara Maza tanda chart sebelum tekan buy?! "+Z,),
 (T+"Chart kau penuh garisan, sampai tak nampak candle?","CHART PENUH GARISAN?",('z',.5),''),
 ("Maza tanda tiga benda je. Tiga warna.","3 BENDA, 3 WARNA",('z',.9),''),
 ("Semua ikut setup S R R.",),
 (P+"Pertama, support yang pecah dulu, low baru. Garisan oren.","OREN: SUPPORT PECAH",('z',1),'R R!'),
 ("Kedua, biru satu warna pecah dua resistance dengan body. Kawasan tu kelabu. Haram zone.","KELABU: HARAM ZONE",('e',1.5),'R S12 haram S! moment'),
 ("Ketiga, punca dia mula naik. Kotak hijau. Situ je Maza tunggu.","HIJAU: PUNCA",('en',.98),'R haram punca eng'),
 (C+"Engulfing fresh keluar kat hijau, baru Maza masuk. Sepuluh layer, risk dah kira.",'ENTRY'),
 (T+"Malam ni padam semua garisan. Tanda tiga ni je.","TANDA 3 NI JE",E,'R S12 haram punca'),
 ("Save cara tanda S R R ni."+CTA.format("yang chart dia penuh garisan"),'SAVE')]),
dict(slug='sampai-zone-tunggu-engulfing',buy=1,front='gen',hook=("NAK TAHU KENAPA MAZA TAK BUY","BILA HARGA SAMPAI ZONE?"),steps=("Support pecah, biru satu warna pecah 2 R","Harga turun sampai punca","Tunggu engulfing fresh close"),
 tajuk="Kenapa Maza tak terus buy bila sampai zone",B=[
 (H+"Nak tahu kenapa Maza tak terus buy bila harga sampai zone?! "+Z,),
 (T+"Harga turun, sampai kat zone kau. Kau terus tekan buy.","SAMPAI ZONE, TERUS BUY",('y',.5),'punca'),
 ("Kalau dia tembus? Kena S L. Sampai zone je belum cukup.","SAMPAI JE BELUM CUKUP",('y',.9),'punca'),
 ("Maza tunggu satu candle dulu. Dalam setup S R R.",),
 (P+"Struktur dulu. Support pecah, low baru.","SUPPORT PECAH, LOW BARU",('z',1),'R R!'),
 ("Biru satu warna pecah dua resistance dengan body. Yang pecah tu haram zone.","HARAM ZONE",('e',1.5),'haram S12 S! moment'),
 ("Harga turun sampai punca. Maza tunggu engulfing fresh close dulu...","TUNGGU ENGULFING CLOSE",('en',.98),'haram punca eng'),
 (C+"baru Maza masuk. Sepuluh layer, risk dah kira siap-siap.",'ENTRY'),
 (T+"Sampai punca tu baru separuh. Engulfing fresh tu separuh lagi.","PUNCA + ENGULFING",E,'S12 punca'),
 ("Save setup S R R ni."+CTA.format("yang buy sebaik sampai zone"),'SAVE')]),
dict(slug='gold-jatuh-laju',buy=0,front='gen',hook=("NAK TAHU APA MAZA BUAT","BILA GOLD JATUH LAJU?"),steps=("R pecah, high baru","Merah satu warna pecah 2 support","Tunggu naik balik ke punca"),
 tajuk="Apa Maza buat bila gold jatuh laju",B=[
 (H+"Nak tahu apa Maza buat bila gold jatuh laju?! "+Z,),
 (T+"Merah besar-besar, laju gila. Kau takut terlepas, terus sell kat bawah.","TAKUT TERLEPAS, TERUS SELL",('e',.98),'S12 moment'),
 ("Maza duduk diam dulu. Tempat tu haram zone.","MAZA DUDUK DIAM",('e',1.5),'haram S!'),
 ("Laju tu bagus. Tapi Maza check R S S dulu.",),
 (P+"Sebelum dia jatuh, resistance pecah dulu. High baru.","R PECAH, HIGH BARU",('z',1),'R R!'),
 ("Pastu merah satu warna, pecah dua support dengan body. Tu yang laju tadi.","2 SUPPORT PECAH",('e',.98),'haram S12 S! moment'),
 ("Maza tunggu dia naik balik ke punca dia mula jatuh. Engulfing fresh keluar kat situ...","TUNGGU KAT PUNCA",('en',.98),'haram punca eng'),
 (C+"baru Maza masuk. Sepuluh layer, risk dah kira siap-siap.",'ENTRY'),
 (T+"Market laju, tangan kena slow.","MARKET LAJU, TANGAN SLOW",E,'S12 punca'),
 ("Save setup R S S ni."+CTA.format("yang panik sell bila gold jatuh laju"),'SAVE')]),
]
