"""Batch mt5-5 (produksi harian 29 Dis 2026, siaran 30 Dis): support pecah betul (body vs shadow), support dua kali tahan SRR, trader A lawan B SRR, beza RSS SRR, satu setup semua pattern.
Bentuk sama dengan naskhah4.py. Lihat kilang.py (dijana melalui batch5.py). shadow=1: candle l1 ada shadow tembus S2 tapi close atas (overlay 'shd')."""
H="[hyped, high energy, excited, strong voice, natural pace] "
T="[calm, relaxed, teaching a friend, unhurried] "
P="[explaining slowly and clearly] "
C="[confident] "
Z="Tonton video ni sampai habis!"
E=('E',0)
CTA=" Like, share, tag member {}. Link kat bio, claim tujuh ebook dengan tujuh e-video percuma."
N=[
dict(slug='support-pecah-body-rss',buy=0,front='gen',shadow=1,hook=("NAK TAHU KENAPA MAZA TAK SELL","BILA SHADOW TEMBUS SUPPORT?"),steps=("Shadow tembus = belum kira","R pecah dulu, high baru","Body close bawah 2 support"),
 tajuk="Kenapa Maza tak sell bila shadow tembus support",B=[
 (H+"Nak tahu kenapa Maza tak sell bila shadow tembus support?! "+Z,),
 (T+"Shadow tembus support. Kau terus sell, ingat dah pecah.","SHADOW TEMBUS, TERUS SELL",('l1',1),'S12 shd'),
 ("Tak lama, dia naik balik. Sampai buat high baru. Kena S L.","NAIK BALIK, KENA SL",('z',1),'S12 shd'),
 ("Shadow je tak kira bro. Maza baca ikut R S S.",),
 (P+"High baru tadi tu, resistance pecah. Tu R dia.","R PECAH, HIGH BARU",('z',1),'R R!'),
 ("Pastu merah satu warna. Body close bawah dua support, bukan shadow je.","BODY CLOSE BAWAH",('e',.98),'R S12 S! moment'),
 ("Kawasan yang pecah tu haram zone. Maza naik atas, tunggu kat punca.","HARAM ZONE. TUNGGU PUNCA",('en',.98),'haram punca eng'),
 (C+"Engulfing fresh close, baru Maza masuk. Sepuluh layer, risk dah kira siap-siap.",'ENTRY'),
 (T+"Shadow tu cuma cucuk. Body yang close tu baru kira pecah.","SHADOW CUCUK, BODY KIRA",E,'S12 punca'),
 ("Save setup R S S ni."+CTA.format("yang selalu sell bila nampak shadow tembus"),'SAVE')]),
dict(slug='support-dua-kali-tahan-srr',buy=1,front='gen',hook=("NAK TAHU KENAPA MAZA TAK BUY","KAT SUPPORT DUA KALI TAHAN?"),steps=("Support tembus, low baru = S pecah","Biru satu warna pecah 2 R","Buy kat punca, bukan level pecah"),
 tajuk="Kenapa Maza tak buy kat support dua kali tahan",B=[
 (H+"Nak tahu kenapa Maza tak buy kat support yang dah dua kali tahan?! "+Z,),
 (T+"Support ni dah dua kali tahan. Kau pun buy kat situ.","BUY KAT SUPPORT",('z',.05),'R'),
 ("Kali ketiga, dia jatuh tembus. Habis. Kena S L.","TEMBUS, KENA SL",('z',1),'R'),
 ("Kau terus give up. Bagi Maza pulak, support pecah tu baru langkah pertama S R R.",),
 (P+"Support yang tembus tu, S pecah. Low baru.","S PECAH, LOW BARU",('z',1),'R R!'),
 ("Lepas tu biru je, pecah dua resistance dengan body.","2 RESISTANCE PECAH",('e',.98),'R S12 S! moment'),
 ("Resistance pecah tu haram zone. Maza tunggu dia turun balik ke punca.","HARAM ZONE. TUNGGU PUNCA",('en',.98),'haram punca eng'),
 (C+"Engulfing fresh keluar kat bawah, Maza masuk. Sepuluh layer, risk dah kira siap-siap.",'ENTRY'),
 (T+"Support dah tembus? Jangan gatal tangan buy. Tengok biru pecah dua resistance tak.","SUPPORT TEMBUS? TUNGGU DULU",E,'R S12 punca'),
 ("Save setup S R R ni."+CTA.format("yang suka buy kat support dua kali tahan"),'SAVE')]),
dict(slug='trader-a-b-srr',buy=1,front='gen',hook=("NAK TAHU BEZA TRADER","KENA SL DENGAN MASUK SHARP?"),steps=("Support pecah dulu, low baru","2 R pecah = haram zone, jangan kejar","Buy kat punca, engulfing fresh"),
 tajuk="Beza trader A dan B buy gold",B=[
 (H+"Nak tahu beza trader yang kena S L dengan trader yang masuk sharp?! "+Z,),
 (T+"Dua trader, chart gold yang sama. Trader A buy kat atas, lepas resistance pecah.","TRADER A: BUY KAT ATAS",('y',.2),'S12'),
 ("Harga turun balik dulu. Trader A kena S L.","TRADER A KENA SL",('en',1.6),'haram'),
 ("Trader B pulak tunggu setup S R R siap.",),
 (P+"Dia check, support pecah dulu tak? Ada, low baru.","B: SUPPORT PECAH DULU",('z',1),'R R!'),
 ("Biru satu warna pecah dua resistance? Ada. Tapi B tak kejar. Tu haram zone.","B: TAK KEJAR",('e',1.5),'haram S12 S! moment'),
 ("B tunggu harga turun sampai punca. Engulfing fresh keluar kat situ...","B: TUNGGU KAT PUNCA",('en',.98),'haram punca eng'),
 (C+"baru Trader B masuk. Sepuluh layer, risk dah kira siap-siap.",'ENTRY'),
 (T+"Arah sama, tempat masuk lain. Kau trader A ke B? Komen bawah.","KAU A KE B?",E,'S12 punca'),
 ("Save setup S R R ni."+CTA.format("yang selalu jadi trader A"),'SAVE')]),
dict(slug='beza-rss-srr',buy=0,front='gen',hook=("NAK TAHU BEZA","RSS DENGAN SRR?"),steps=("RSS: R pecah > S > S = sell","SRR: S pecah > R > R = buy","Dua-dua masuk kat punca"),
 tajuk="Beza RSS dengan SRR, setup Maza",B=[
 (H+"Nak tahu beza R S S dengan S R R? Senang je! "+Z,),
 (T+"Ramai keliru. Mana satu buy, mana satu sell?","MANA BUY, MANA SELL?",('z',.5),''),
 ("Tengok huruf pertama je. Tu yang pecah dulu.","TENGOK HURUF PERTAMA",('z',.9),''),
 ("Chart ni, setup R S S.",),
 (P+"R S S untuk sell. R dulu, resistance pecah, high baru.","R DULU = SELL",('z',1),'R R!'),
 ("Pastu S, S. Merah satu warna pecah dua support dengan body.","PASTU S, S",('e',.98),'R S12 S! moment'),
 ("Support pecah tu haram zone. Maza tunggu dia naik balik kat punca.","HARAM ZONE. TUNGGU PUNCA",('en',.98),'haram punca eng'),
 (C+"Engulfing fresh keluar, Maza masuk. Sepuluh layer, risk dah kira siap-siap.",'ENTRY'),
 (T+"S R R terbalik. S pecah dulu, biru pecah dua R, buy kat punca bawah.","SRR = TERBALIK",E,'R S12 punca'),
 ("Save dua-dua setup ni."+CTA.format("yang selalu keliru R S S dengan S R R"),'SAVE')]),
dict(slug='satu-setup-semua-pattern',buy=0,front='gen',hook=("NAK TAHU KENAPA MAZA TAK PENING","TENGOK WEDGE, FLAG, DOUBLE TOP?"),steps=("Pattern pecah = amaran je","R pecah, merah pecah 2 S","Engulfing fresh kat punca atas"),
 tajuk="Kenapa Maza tak pening tengok chart pattern",B=[
 (H+"Nak tahu kenapa Maza tak pening tengok wedge, flag, double top?! "+Z,),
 (T+"Bentuk dia hafal semua, tapi kau masih kena S L kan?","HAFAL SEMUA, MASIH KENA SL?",('z',.5),''),
 ("Pattern pecah tu amaran je. Maza tak terus masuk.","PECAH = AMARAN JE",('z',.9),''),
 ("Maza check satu benda dulu. Ada R S S ke tak.",),
 (P+"Ada resistance pecah tak? Ada high baru?","R PECAH?",('z',1),'R R!'),
 ("Ada merah satu warna pecah dua support dengan body?","2 SUPPORT PECAH?",('e',.98),'R S12 S! moment'),
 ("Support pecah tu haram zone. Ada engulfing fresh kat punca atas?","ENGULFING FRESH KAT PUNCA?",('en',.98),'haram punca eng'),
 (C+"Tiga-tiga ada, baru Maza masuk. Sepuluh layer, risk dah kira siap-siap.",'ENTRY'),
 (T+"Pattern cantik macam mana pun, takde R S S, Maza tak layan.","PATTERN CANTIK PUN SKIP",E,'R S12 punca'),
 ("Save cara Maza baca pattern ni."+CTA.format("yang hafal semua chart pattern"),'SAVE')]),
]
if __name__=='__main__':
    import re
    for v in N:
        t=' '.join(re.sub(r'\[.*?\]\s*','',q[0]) for q in v['B']);print(v['slug'],len(t.split()))
