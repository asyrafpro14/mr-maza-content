"""Batch mt5-2 (siaran 28 Dis 2026): SNR flip, range tembus, demand zone, bull flag, kena SL dulu.
Bentuk sama dengan naskhah15.py. Lihat kilang.py (dijana melalui batch2.py)."""
H="[hyped, high energy, excited, strong voice, natural pace] "
T="[calm, relaxed, teaching a friend, unhurried] "
P="[explaining slowly and clearly] "
C="[confident] "
Z="Tonton video ni sampai habis!"
E=('E',0)
CTA=" Like, share, tag member {}. Link kat bio, claim tujuh ebook dengan tujuh e-video percuma."
N=[
dict(slug='resistance-jadi-support',buy=1,front='gen',mid=1,hook=("RESISTANCE JADI SUPPORT?","MAZA TAK BUY KAT SITU"),steps=("Level pecah = haram zone","Jangan buy kat retest","Tunggu engulfing kat punca"),
 tajuk="Resistance jadi support? Maza tak buy situ",B=[
 (H+"Resistance pecah jadi support? Ini sebab Maza tak buy kat situ! "+Z,),
 (T+"Dua resistance dah pecah. Harga turun, sentuh resistance lama, keluar engulfing biru.","RETEST RESISTANCE LAMA",('mid',1.6),'S12 mid midr'),
 ("Ramai terus tekan buy kat sini. Tapi dia turun lagi. Kena S L.","BUY KAT RETEST? KENA SL",('y',.5),'haram mid'),
 ("Ni setup S R R.",),
 (P+"Support pecah dulu. Harga buat low baru.","SUPPORT PECAH DULU",('z',1),'R R!'),
 ("Pastu biru je, pecah dua resistance. Yang pecah tu, haram zone.","2 RESISTANCE PECAH",('e',1.5),'haram S! moment'),
 ("Maza tunggu dia turun sampai punca. Engulfing fresh keluar kat situ...","TUNGGU KAT PUNCA",('en',.98),'haram punca eng'),
 (C+"baru Maza masuk. Sepuluh layer, risk dah kira siap-siap.",'ENTRY'),
 (T+"Level pecah bukan tempat masuk. Punca tu tempat dia.","BUKAN KAT LEVEL PECAH",E,'haram punca'),
 ("Save setup S R R ni."+CTA.format("yang suka buy kat retest"),'SAVE')]),
dict(slug='range-tembus-atas',buy=0,front='side',hook=("HARGA TEMBUS ATAS RANGE?","INI RAHSIA MAZA"),steps=("Tembus atas = R pecah","Merah pecah 2 support","Sell kat punca je"),
 tajuk="Harga tembus atas range? Ini rahsia Maza",B=[
 (H+"Ini rahsia Maza bila harga tembus atas range! "+Z,),
 (T+"Harga main dalam kotak ni. Naik, turun, naik, turun.","RANGE: NAIK TURUN",('z',.05),'side'),
 ("Lepas tu dia tembus atas. Ramai terus buy. Tup tup, merah. Kena S L.","BUY BREAKOUT? KENA SL",('e',.4),'side R!'),
 ("Maza baca lain. Tu permulaan R S S.",),
 (P+"Tembus atas tu, resistance pecah. High baru.","RESISTANCE PECAH",('z',1),'side R R!'),
 ("Pastu candle merah je, terus pecah dua support.","2 SUPPORT PECAH",('e',.98),'side haram S! moment'),
 ("Support pecah tu haram zone. Maza tunggu dia naik balik kat punca.","HARAM ZONE. TUNGGU",('en',.98),'haram punca eng'),
 (C+"Engulfing fresh keluar, baru Maza masuk. Sepuluh layer, risk dah kira dulu.",'ENTRY'),
 (T+"Orang buy masa tembus. Maza tunggu cerita habis.","TUNGGU CERITA HABIS",E,'punca S12'),
 ("Save setup R S S ni."+CTA.format("yang selalu buy breakout"),'SAVE')]),
dict(slug='demand-zone-tembus',buy=1,front='gen',hook=("NAK TAHU KAT MANA MAZA BUY","LEPAS DEMAND ZONE TEMBUS?"),steps=("Zone tembus = S pecah","Biru pecah 2 resistance","Buy kat punca je"),
 tajuk="Demand zone asyik kena tembus?",B=[
 (H+"Nak tahu kat mana Maza buy, lepas demand zone tembus?! "+Z,),
 (T+"Kau tanda demand zone kat bawah ni. Harga sentuh, kau buy.","BUY KAT DEMAND ZONE",('z',.05),'dz'),
 ("Tiba-tiba dia tembus. Kena S L. Ramai give up kat sini.","KENA TEMBUS, KENA SL",('z',1),'dz'),
 ("Maza pulak mula fokus. Ni permulaan S R R.",),
 (P+"Zone tembus tu, support pecah. Low baru.","SUPPORT PECAH, LOW BARU",('z',1),'R R!'),
 ("Pastu candle biru je, naik pecah dua resistance.","2 RESISTANCE PECAH",('e',.98),'haram S! moment'),
 ("Resistance pecah tu haram zone. Maza tunggu dia turun balik kat punca.","HARAM ZONE. TUNGGU",('en',.98),'haram punca eng'),
 (C+"Engulfing fresh keluar, Maza masuk. Sepuluh layer, risk dah kira siap-siap.",'ENTRY'),
 (T+"Zone tembus bukan habis cerita. Kadang baru mula.","TEMBUS? BARU MULA",E,'S12 punca'),
 ("Save setup S R R ni."+CTA.format("yang zone dia asyik tembus"),'SAVE')]),
dict(slug='bull-flag-punca',buy=1,front='gen',flag=1,hook=("BULL FLAG?","MAZA TAK TUNGGU PECAH ATAS"),steps=("Tiang: pecah 2 resistance","Flag: turun balik ke punca","Buy bila engulfing fresh keluar"),
 tajuk="Bull flag, Maza tak tunggu pecah atas",B=[
 (H+"Bull flag, Maza tak tunggu dia pecah atas! "+Z,),
 (T+"Harga naik laju, tu tiang. Pastu turun slow-slow, tu flag.","TIANG + FLAG",('y',.5),'flag'),
 ("Ramai tunggu flag pecah kat atas. Dah lambat. Maza tunggu kat bawah.","MAZA TUNGGU KAT BAWAH",('y',.9),'flag'),
 ("Sebab dalam ni ada S R R.",),
 (P+"Sebelum tiang tu, harga buat low baru. Support pecah.","SUPPORT PECAH",('z',1),'R R!'),
 ("Tiang tu sendiri, biru je, pecah dua resistance sekali.","TIANG PECAH 2 RESISTANCE",('e',.98),'haram S! moment'),
 ("Resistance pecah tu haram zone. Kalau flag turun sampai punca, Maza dah tunggu kat situ.","HARAM ZONE. TUNGGU PUNCA",('en',.98),'haram flag punca eng'),
 (C+"Engulfing fresh keluar, Maza masuk. Sepuluh layer, risk dah kira dulu.",'ENTRY'),
 (T+"Kau masuk dari punca, bukan kejar kat atas.","MASUK DARI PUNCA",E,'punca S12'),
 ("Save setup S R R ni."+CTA.format("yang suka kejar flag"),'SAVE')]),
dict(slug='kena-sl-dulu',buy=0,front='gen',hook=("NAK TAHU CARA MAZA SELL","LEPAS ORANG LAIN KENA SL?"),steps=("Support pecah = haram zone","SL kau dalam laluan dia","Sell kat punca, atas sikit"),
 tajuk="Kenapa kena SL dulu, baru market jalan?",B=[
 (H+"Nak tahu cara Maza sell lepas orang lain dah kena S L?! "+Z,),
 (T+"Dua support pecah. Kau terus sell kat bawah. Arah dah betul dah.","SELL KAT BAWAH",('y',.2),'S12'),
 ("Tapi dia naik balik dulu. Kena S L. Lepas tu baru dia jatuh.","KENA SL, BARU JATUH",('en',1.6),'haram'),
 ("Masuk je tak kena tempat. Ni setup R S S.",),
 (P+"Mula-mula resistance pecah. Harga buat high baru.","RESISTANCE PECAH DULU",('z',1),'R R!'),
 ("Pastu merah je, pecah dua support. Yang pecah tu, haram zone.","HARAM ZONE",('e',1.5),'haram S! moment'),
 ("Dia naik balik sampai punca. Sebab tu S L kau kena. Maza tunggu kat situ.","DIA NAIK BALIK KE PUNCA",('en',.98),'haram punca eng'),
 (C+"Engulfing fresh keluar, Maza masuk. Sepuluh layer, risk dah kira.",'ENTRY'),
 (T+"Arah sama. Tempat lain. Tu je bezanya.","ARAH SAMA, TEMPAT LAIN",E,'haram punca'),
 ("Save setup R S S ni."+CTA.format("yang asyik kena S L dulu"),'SAVE')]),
]
