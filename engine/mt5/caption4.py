"""Caption + tajuk TikTok batch mt5-4. python3 caption3.py -> tambah item queue (status sedia) untuk slug yang failnya wujud."""
import json,os,sys
EK="Nak belajar lebih detail? Klik link di bio, claim 7 ebook + 7 e-video percuma.\n\nChart simulasi, tak semua setup jadi. Pendidikan sahaja, bukan nasihat kewangan."
C={
'breakout-betul-srr':("Nak tahu cara Maza tahu breakout tu betul ke palsu? Tonton sampai habis.","Support pecah dulu, low baru. Pastu biru satu warna, body close atas 2 resistance. Tak ada dua benda ni, Maza tak kira breakout. Betul pun, Maza tunggu kat punca.","Save setup SRR ni.","Like, share, dan tag member yang asyik kena tipu breakout.","#xauusd #tradermalaysia #tradelikemaza #mrmaza #srr #breakout","Cara Maza tahu breakout betul ke palsu"),
'resistance-kena-sapu':("Nak tahu kenapa Maza suka bila resistance kena sapu? Tonton sampai habis.","Resistance kena sapu tu R pecah, high baru. Pastu merah satu warna pecah 2 support. Maza tak sell kat support pecah, Maza tunggu kat punca.","Save setup RSS ni.","Like, share, dan tag member yang selalu kena sapu kat resistance.","#xauusd #tradermalaysia #tradelikemaza #mrmaza #rss #supportresistance","Resistance kena sapu? Maza suka, ini sebabnya"),
'tanda-chart-srr':("Nak tahu cara Maza tanda chart sebelum tekan buy? Tonton sampai habis.","3 benda, 3 warna je. Oren: support yang pecah dulu. Kelabu: 2 resistance pecah, haram zone. Hijau: punca, situ je Maza tunggu engulfing fresh.","Save, malam ni padam semua garisan dan tanda 3 ni je.","Like, share, dan tag member yang chart dia penuh garisan.","#xauusd #tradermalaysia #tradelikemaza #mrmaza #srr #priceaction","Cara Maza tanda chart dengan 3 warna"),
'sampai-zone-tunggu-engulfing':("Nak tahu kenapa Maza tak terus buy bila harga sampai zone? Tonton sampai habis.","Sampai punca tu baru separuh. Engulfing fresh tu separuh lagi. Struktur SRR dulu, pastu tunggu engulfing close kat punca, baru Maza masuk.","Save setup SRR ni.","Like, share, dan tag member yang buy sebaik sampai zone.","#xauusd #tradermalaysia #tradelikemaza #mrmaza #srr #engulfing","Kenapa Maza tak terus buy bila sampai zone"),
'gold-jatuh-laju':("Nak tahu apa Maza buat bila gold jatuh laju? Tonton sampai habis.","Merah besar-besar pecah 2 support, ramai takut terlepas terus sell kat bawah. Tu haram zone. Maza check RSS dulu, tunggu dia naik balik ke punca.","Save setup RSS ni. Market laju, tangan kena slow.","Like, share, dan tag member yang panik sell bila gold jatuh laju.","#xauusd #tradermalaysia #tradelikemaza #mrmaza #rss #momentum","Gold jatuh laju? Ini yang Maza buat"),
}
if __name__=='__main__':
    os.chdir('/home/claude/mr-maza-content');s=open('queue.json').read();q=json.loads(s);ada={v['slug'] for v in q['videos']}
    for k,(h,n,sv,tag,ht,tt) in C.items():
        slug='mr-maza-mt5-'+k;f=f'docs/videos/{slug}.mp4'
        if slug in ada or not os.path.exists(f):continue
        cap=f"{h}\n\n{n}\n\n{sv}\n\n{tag}\n\n{EK}\n\n{ht}";assert len(tt)<=60 and '\u2014' not in cap
        q['videos'].append(dict(slug=slug,fail=f,kategori='srr-rss',caption=cap,status='sedia',ig_media_id=None,ig_posted_at=None,batch='mt5-4',ai_label=False,
            nota='Gaya MT5, batch mt5-4 (produksi harian Rizal 28 Dis). Skrip lulus Firdaus (4 dengan pembetulan).',tiktok_status='sedia',tiktok_caption=cap,gaya='mt5',tiktok_title=tt))
        print('tambah',slug)
    open('queue.json','w').write(json.dumps(q,ensure_ascii=False,indent=1)+'\n')
