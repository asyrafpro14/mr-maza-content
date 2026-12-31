"""Caption + tajuk TikTok 15 video kilang (naskhah15). python3 caption15.py -> tambah item queue (status sedia) untuk slug yang failnya wujud."""
import json,os,re,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import naskhah15
EK="Nak belajar lebih detail? Klik link di bio, claim 7 ebook + 7 e-video percuma.\n\nChart simulasi, tak semua setup jadi. Pendidikan sahaja, bukan nasihat kewangan."
TAG={'engulfing-tempat-dia':"yang layan semua engulfing",'engulfing-fresh':"yang selalu masuk zone dah basi",'solid-vs-blend':"yang tengok bentuk candle je",
 'engulfing-haram-zone':"yang suka buy kat haram zone",'engulfing-awal-sangat':"yang suka masuk engulfing awal",'trendline-amaran-maza':"yang terus sell bila trendline pecah",
 'retest-trendline':"yang selalu sell kat retest",'trendline-turun-srr':"yang suka tarik trendline",'trendline-tembus-kejap':"yang panik bila trendline kena tembus",
 'channel-naik':"yang sell kat bawah channel",'double-top-maza':"yang selalu kena trap double top",'double-bottom-maza':"yang buy kat neckline",
 'rising-wedge-maza':"yang kejar wedge pecah",'sideway-srr':"yang bosan tunggu market sideway",'bear-flag-punca':"yang tunggu flag pecah kat bawah"}
HT={'engulfing':'#engulfing','trendline':'#trendline','channel':'#trendline','double-top':'#doubletop','double-bottom':'#doublebottom','wedge':'#chartpattern','sideway':'#priceaction','flag':'#chartpattern','fresh':'#engulfing','blend':'#engulfing'}
def bersih(s):return re.sub(r'\[.*?\]\s*','',s).replace('R S S','RSS').replace('S R R','SRR').replace('?!','?').replace('S L','SL').strip()
if __name__=='__main__':
    os.chdir('/home/claude/mr-maza-content');q=json.load(open('queue.json'));ada={v['slug'] for v in q['videos']}
    for v in naskhah15.N:
        k=v['slug'];slug='mr-maza-mt5-'+k;f=f'docs/videos/{slug}.mp4'
        if slug in ada or not os.path.exists(f):continue
        st='SRR' if v['buy'] else 'RSS';hook=bersih(v['B'][0][0]).replace('Tonton video ni sampai habis!','Tonton sampai habis.')
        nilai='. '.join(v['steps'])+'. Maza tunggu kat punca, bukan kat level yang pecah.'
        ht=next(h for key,h in HT.items() if key in k)
        cap=f"{hook}\n\n{nilai}\n\nSave setup {st} ni.\n\nLike, share, dan tag member {TAG[k]}.\n\n{EK}\n\n#xauusd #tradermalaysia #tradelikemaza #mrmaza #{st.lower()} {ht}"
        tt=v['tajuk'];assert len(tt)<=60 and '\u2014' not in cap
        q['videos'].append(dict(slug=slug,fail=f,kategori='srr-rss',caption=cap,status='sedia',ig_media_id=None,ig_posted_at=None,batch='mt5-kilang15',ai_label=False,
            nota='Gaya MT5, 15 video kilang (naskhah15, 27 Dis). Suara hujung masih CTA lama "ajar live? Meh"; caption ikut CTA baru.',tiktok_status='sedia',tiktok_caption=cap,gaya='mt5',tiktok_title=tt))
        print('tambah',slug)
    open('queue.json','w').write(json.dumps(q,ensure_ascii=False,indent=1)+'\n')
