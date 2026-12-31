"""Caption + tajuk TikTok batch mt5-3. python3 caption3.py -> tambah item queue (status sedia) untuk slug yang failnya wujud."""
import json,os,sys
EK="Nak belajar lebih detail? Klik link di bio, claim 7 ebook + 7 e-video percuma.\n\nChart simulasi, tak semua setup jadi. Pendidikan sahaja, bukan nasihat kewangan."
C={
'momentum-satu-warna':("Nak tahu cara Maza baca momentum yang betul-betul kuat? Tonton sampai habis.","Kira warna candle masa dua support pecah. Merah satu warna, tak bagi can langsung, baru Maza layan. Merah biru merah biru? Skip.","Save setup RSS ni, sebelum tekan sell kira warna dulu.","Like, share, dan tag member yang suka sell market merangkak.","#xauusd #tradermalaysia #tradelikemaza #mrmaza #rss #momentum","Cara Maza baca momentum gold dalam 3 langkah"),
'huruf-r-dalam-rss':("Nak tahu huruf yang ramai tertinggal dalam setup RSS? Tonton sampai habis.","Dua support pecah je belum cukup. R tu resistance pecah, high baru dulu. R, S, S, baru Maza kira.","Save, malam ni check balik semua RSS kau. Ada R tak?","Like, share, dan tag member yang RSS dia tak ada R.","#xauusd #tradermalaysia #tradelikemaza #mrmaza #rss #priceaction","1 huruf yang ramai tertinggal dalam RSS"),
'falling-wedge-srr':("Nak tahu cara Maza buy falling wedge? Tonton sampai habis.","Wedge pecah tu amaran je. Tembus bawah, low baru, biru pecah 2 resistance. Maza tunggu kat punca, bukan kejar kat atas.","Save setup SRR ni untuk backtest.","Like, share, dan tag member yang suka kejar wedge pecah.","#xauusd #tradermalaysia #tradelikemaza #mrmaza #srr #fallingwedge","Cara Maza buy falling wedge, 3 langkah SRR"),
'channel-turun-srr':("Nak tahu cara Maza buy bila channel turun pecah? Tonton sampai habis.","Tembus bawah dulu, low baru. Pastu biru pecah 2 resistance. Atas channel tu haram zone, Maza tunggu kat punca.","Save setup SRR ni.","Like, share, dan tag member yang buy kat atas channel.","#xauusd #tradermalaysia #tradelikemaza #mrmaza #srr #channel","Channel turun pecah? Ini cara Maza buy"),
'tiga-soalan-sebelum-buy':("Nak tahu 3 soalan Maza tanya sebelum tekan buy? Tonton sampai habis.","Low baru dah ada? Biru pecah 2 resistance? Dah turun sampai punca? Satu je jawab tak, Maza duduk diam.","Save 3 soalan SRR ni, check sebelum tekan buy.","Like, share, dan tag member yang jari dia laju tekan buy.","#xauusd #tradermalaysia #tradelikemaza #mrmaza #srr #priceaction","3 soalan Maza sebelum tekan buy gold"),
'cara-cari-punca':("Nak tahu cara Maza cari punca breakout? Tonton sampai habis.","Bukan kat support yang pecah. Cari candle merah yang mula-mula tolak dia jatuh. Situ punca, situ Maza tunggu engulfing fresh.","Save setup RSS ni.","Like, share, dan tag member yang tak jumpa punca.","#xauusd #tradermalaysia #tradelikemaza #mrmaza #rss #engulfing","Cara Maza cari punca breakout dekat gold"),
'kejar-candle-biru-besar':("Nak tahu kenapa Maza tak kejar candle biru yang besar? Tonton sampai habis.","Candle besar tembus 2 resistance, semua orang buy. Tempat tu haram zone. Maza tunggu dia turun balik kat punca.","Save setup SRR ni.","Like, share, dan tag member yang asyik kejar candle biru.","#xauusd #tradermalaysia #tradelikemaza #mrmaza #srr #candlestick"),
}
C['kejar-candle-biru-besar']+=("Kenapa Maza tak kejar candle biru besar",)
if __name__=='__main__':
    os.chdir('/home/claude/mr-maza-content');s=open('queue.json').read();q=json.loads(s);ada={v['slug'] for v in q['videos']}
    for k,(h,n,sv,tag,ht,tt) in C.items():
        slug='mr-maza-mt5-'+k;f=f'docs/videos/{slug}.mp4'
        if slug in ada or not os.path.exists(f):continue
        cap=f"{h}\n\n{n}\n\n{sv}\n\n{tag}\n\n{EK}\n\n{ht}";assert len(tt)<=60 and '\u2014' not in cap
        q['videos'].append(dict(slug=slug,fail=f,kategori='srr-rss',caption=cap,status='sedia',ig_media_id=None,ig_posted_at=None,batch='mt5-3',ai_label=False,
            nota='Gaya MT5, batch mt5-3 (stok ke 30, arahan Asyraf 28 Dis). Skrip lulus Firdaus (5 dengan pembetulan, 1 pengganti).',tiktok_status='sedia',tiktok_caption=cap,gaya='mt5',tiktok_title=tt))
        print('tambah',slug)
    open('queue.json','w').write(json.dumps(q,ensure_ascii=False,indent=1)+'\n')
