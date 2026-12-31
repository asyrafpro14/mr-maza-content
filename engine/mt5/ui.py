from m import *
import os
# Ayat bawah ikut TARIKH SIARAN (env MT5_TARIKH=YYYY-MM-DD). Webinar Grand Finale tamat 29 Dis 2026.
WEBINAR_TAMAT="2026-12-29"
_t=os.environ.get("MT5_TARIKH","9999")
# Asyraf 31 Dis 2026: mulai Jan 2027 semua CTA ke webinar Blueprint Top Trader 20, 21, 22 Jan 2027
FOOT=("Join webinar hujung bulan ni" if _t<=WEBINAR_TAMAT else "Webinar 20, 21, 22 Jan, link di bio" if "2027-01-01"<=_t<="2027-01-22" else "Save, share, tag kawan")+"   |   @asyrafmazaofficial"
def toolbar(d):
    y=128;tx(d,34,y,"M5",F(46,1,1),G)
    d.line([412,y,430,y],fill=G,width=5);d.line([444,y,462,y],fill=G,width=5);d.line([437,y-25,437,y-7],fill=G,width=5);d.line([437,y+7,437,y+25],fill=G,width=5)
    d.text((540,y),"f",font=ImageFont.truetype('/usr/share/fonts/truetype/liberation/LiberationSerif-Italic.ttf',62),fill=G,anchor='mm')
    d.rectangle([620,y-6,642,y+18],outline=G,width=4);d.ellipse([632,y-26,662,y+4],outline=G,width=4);d.polygon([(648,y-4),(632,y+22),(664,y+22)],outline=G,fill=(255,255,255),width=4)
    d.pieslice([893,y-23,939,y+23],90,270,fill=(205,92,76));d.pieslice([893,y-23,939,y+23],-90,90,fill=(74,128,230));d.ellipse([901,y-15,931,y+15],fill=(235,235,235));d.line([916,y-9,916,y+1,922,y+7],fill=(130,140,150),width=4)
    d.rounded_rectangle([994,y-18,1044,y+18],5,fill=(74,128,230));d.rounded_rectangle([994,y-18,1019,y+18],5,fill=(205,92,76));d.rounded_rectangle([1006,y-8,1032,y+8],6,fill=(215,215,215))
def bottom(d,px,ask,dv=0,tick=None,tab=1,tekan=None):
    # dv: anjak ke atas bila skrin split. tick: +1 biru, -1 merah (macam MT5 sebenar). tekan: 'SELL'/'BUY' sedang ditekan
    a,b=1456+dv,1552+dv;c={1:(0,100,255),-1:(225,38,28)}.get(tick,(223,223,223));t=(255,255,255) if tick else BK
    d.rectangle([0,a,325,b],fill=c);d.rectangle([755,a,W,b],fill=c);d.line([0,a-1,W,a-1],fill=LN,width=2);d.line([0,b+1,W,b+1],fill=LN,width=2)
    if tekan:d.rectangle([0,a,325,b] if tekan=='SELL' else [755,a,W,b],fill=(0,0,0,90))
    for x,s,q in((16,"SELL",px),(771,"BUY",ask)):
        tx(d,x,1476+dv,s,F(25),t);u=f"{q:.2f}";tx(d,x+68,1535+dv,u[:-2],F(40,1,1),t,'ls');tx(d,x+68+F(40,1,1).getlength(u[:-2]),1535+dv,u[-2:],F(66,1,1),t,'ls')
    tx(d,540,1504+dv,"0.1",F(37),BK,'mm');d.line([372,1500+dv,384,1511+dv,396,1500+dv],fill=BK,width=6);d.line([684,1511+dv,696,1500+dv,708,1511+dv],fill=BK,width=6)
    d.rounded_rectangle([52,1562,1028,1702],68,fill=(249,249,249),outline=(238,238,238),width=2);xx=(352,540)[tab==2];d.rounded_rectangle([xx-102,1572,xx+102,1692],60,fill=(233,233,233))
    for n,(x,s) in enumerate(((163,"Quotes"),(352,"Chart"),(540,"Trade"),(727,"History"),(915,"Settings"))):
        c=(40,110,235) if n==tab else BK;icon(d,n,x,1610,c);tx(d,x,1666,s,F(25,1 if n==tab else 0),c,'mm')
    tx(d,540,1742,FOOT,F(29),(135,135,135),'mm')
