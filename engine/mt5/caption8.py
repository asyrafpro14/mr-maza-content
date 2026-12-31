"""Caption + tajuk TikTok batch mt5-8 (27 video stok umrah). python3 caption8.py [semak] -> tambah item queue (status sedia) bagi slug yang failnya wujud."""
import json,os,re,sys
import naskhah8 as n
EK="Nak belajar live dengan Maza? Join webinar Blueprint Top Trader, 20, 21 dan 22 Januari 2027. Daftar kat link di bio.\n\nChart simulasi, tak semua setup jadi. Pendidikan sahaja, bukan nasihat kewangan."
A=dict(zip(['satu','dua','tiga','lima','sepuluh'],'1 2 3 5 10'.split()))
def biasa(s):
    s=re.sub(r'\[.*?\]\s*','',s).replace('R S S','RSS').replace('S R R','SRR')
    s=re.sub(r'\b[A-Z]{2,}\b',lambda m:m[0] if m[0] in('RSS','SRR','SL') else m[0].lower(),s).replace('maza','Maza')
    return re.sub(r'([.!?]\s*|^)([a-z])',lambda m:m[1]+m[2].upper(),s.replace('?!','?').replace('!','.'))
PT=dict(tl='trendline',dt='doubletop',ch='pricechannel',wd='wedge',hs='headandshoulders',fl='flagpattern',sd='sideway',tr='trianglepattern',ge='goldtrader')
def buat(x):
    b=x['buy'];nm='SRR' if b else 'RSS'
    isi=("Support pecah dulu, low baru. Pastu biru satu warna, body close atas 2 resistance. Resistance pecah tu haram zone. Maza tunggu harga turun balik ke punca, engulfing fresh keluar." if b else
         "Resistance pecah dulu, high baru. Pastu merah satu warna, body close bawah 2 support. Support pecah tu haram zone. Maza tunggu harga naik balik ke punca, engulfing fresh keluar.")
    pt='doublebottom' if x['cor']=='dt' and b else PT[x['cor']]
    cap=f"{biasa(x['hook'])} Tonton sampai habis.\n\n{isi} {biasa(x['akhir'])}\n\nSave setup {nm} ni.\n\nLike, share, dan tag member {x['tag']}.\n\n{EK}\n\n#xauusd #tradermalaysia #tradelikemaza #mrmaza #{nm.lower()} #{pt}"
    tt=biasa(x['h1']+' '+x['h2'].lower()).strip(' .')
    assert '\u2014' not in cap and len(tt)<=60,tt
    return cap,tt
if __name__=='__main__':
    os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..'));q=json.load(open('queue.json'));ada={v['slug'] for v in q['videos']}
    for x in n.V:
        cap,tt=buat(x)
        if 'semak' in sys.argv:print(tt,'|',cap.split('\n')[0]);continue
        slug='mr-maza-mt5-'+x['slug'];f=f'docs/videos/{slug}.mp4'
        if slug in ada or not os.path.exists(f):continue
        q['videos'].append(dict(slug=slug,fail=f,kategori='srr-rss',caption=cap,status='sedia',ig_media_id=None,ig_posted_at=None,batch='mt5-8',ai_label=False,
            nota='Gaya MT5, batch mt5-8 (stok umrah Asyraf 3 hingga 10 Jan 2027). Skrip lulus Firdaus 1 Jan (15 lulus, 12 dengan pembetulan). CTA webinar 20 hingga 22 Jan.',tiktok_status='sedia',tiktok_caption=cap,gaya='mt5',tiktok_title=tt));print('tambah',slug)
    if 'semak' not in sys.argv:open('queue.json','w').write(json.dumps(q,ensure_ascii=False,indent=1)+'\n')
