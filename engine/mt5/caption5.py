"""Caption + tajuk TikTok batch mt5-5. python3 caption5.py -> tambah item queue (status sedia) untuk slug yang failnya wujud."""
import json,os,sys
EK="Nak belajar live dengan Maza? Join webinar Blueprint Top Trader, 20, 21 dan 22 Januari 2027. Daftar kat link di bio.\n\nChart simulasi, tak semua setup jadi. Pendidikan sahaja, bukan nasihat kewangan."
C={
'support-pecah-body-rss':("Nak tahu kenapa Maza tak sell bila shadow tembus support? Tonton sampai habis.","Shadow tembus je tak kira pecah. Maza baca RSS: R pecah dulu, high baru. Pastu merah satu warna, BODY close bawah 2 support. Tu baru pecah. Maza tunggu kat punca, engulfing fresh.","Save setup RSS ni. Shadow tu cuma cucuk, body yang close tu baru kira.","Like, share, dan tag member yang selalu sell bila nampak shadow tembus.","#xauusd #tradermalaysia #tradelikemaza #mrmaza #rss #candlestick","Shadow tembus support? Kenapa Maza tak sell"),
'support-dua-kali-tahan-srr':("Nak tahu kenapa Maza tak buy kat support yang dah dua kali tahan? Tonton sampai habis.","Kali ketiga dia tembus, ramai kena SL dan give up. Bagi Maza, support tembus tu S pecah, langkah pertama SRR. Pastu biru satu warna pecah 2 resistance. Maza tunggu dia turun ke punca.","Save setup SRR ni.","Like, share, dan tag member yang suka buy kat support dua kali tahan.","#xauusd #tradermalaysia #tradelikemaza #mrmaza #srr #supportresistance","Kenapa Maza tak buy kat support dua kali tahan"),
'trader-a-b-srr':("Nak tahu beza trader yang kena SL dengan trader yang masuk sharp? Tonton sampai habis.","Trader A buy kat atas lepas resistance pecah, kena SL. Trader B tunggu SRR siap: support pecah dulu, biru pecah 2 resistance, tak kejar, tunggu engulfing fresh kat punca. Arah sama, tempat masuk lain.","Save setup SRR ni. Kau trader A ke B? Komen bawah.","Like, share, dan tag member yang selalu jadi trader A.","#xauusd #tradermalaysia #tradelikemaza #mrmaza #srr #priceaction","Trader A kena SL, trader B masuk sharp. Kau yang mana?"),
'beza-rss-srr':("Nak tahu beza RSS dengan SRR? Senang je. Tonton sampai habis.","Tengok huruf pertama, tu yang pecah dulu. RSS: R pecah, S, S = sell. SRR: S pecah, R, R = buy. Dua-dua Maza masuk kat punca, engulfing fresh, bukan kat level yang pecah.","Save dua-dua setup ni.","Like, share, dan tag member yang selalu keliru RSS dengan SRR.","#xauusd #tradermalaysia #tradelikemaza #mrmaza #rss #srr","Beza RSS dengan SRR, setup Maza"),
'satu-setup-semua-pattern':("Nak tahu kenapa Maza tak pening tengok wedge, flag, double top? Tonton sampai habis.","Pattern pecah tu amaran je. Maza check RSS dulu: resistance pecah, high baru? Merah satu warna pecah 2 support? Engulfing fresh kat punca? Pattern cantik macam mana pun, takde RSS, Maza tak layan.","Save cara Maza baca pattern ni.","Like, share, dan tag member yang hafal semua chart pattern.","#xauusd #tradermalaysia #tradelikemaza #mrmaza #rss #chartpattern","Kenapa Maza tak pening tengok chart pattern"),
}
if __name__=='__main__':
    os.chdir('/home/claude/mr-maza-content');s=open('queue.json').read();q=json.loads(s);ada={v['slug'] for v in q['videos']}
    for k,(h,n,sv,tag,ht,tt) in C.items():
        slug='mr-maza-mt5-'+k;f=f'docs/videos/{slug}.mp4'
        if slug in ada or not os.path.exists(f):continue
        cap=f"{h}\n\n{n}\n\n{sv}\n\n{tag}\n\n{EK}\n\n{ht}";assert len(tt)<=60 and '\u2014' not in cap
        q['videos'].append(dict(slug=slug,fail=f,kategori='srr-rss',caption=cap,status='sedia',ig_media_id=None,ig_posted_at=None,batch='mt5-5',ai_label=False,
            nota='Gaya MT5, batch mt5-5 (produksi harian Rizal 29 Dis). CTA caption ke webinar 20 hingga 22 Jan (arahan Asyraf 31 Dis). Skrip lulus Firdaus (4 dengan pembetulan).',tiktok_status='sedia',tiktok_caption=cap,gaya='mt5',tiktok_title=tt))
        print('tambah',slug)
    open('queue.json','w').write(json.dumps(q,ensure_ascii=False,indent=1)+'\n')
