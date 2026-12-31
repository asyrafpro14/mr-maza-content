import random
from PIL import ImageFilter
import m
from m import *
import ui
from padan_masa import ke_lama,ke_baru
from ui import toolbar,bottom
FOOT0=ui.FOOT
RD=(215,30,20);G2=(20,140,70);PU=(120,40,160);OR=(200,95,0)
class Gen:
    def __init__(s,seed):s.C=[];s.r=random.Random(seed);s.p=None
    def leg(s,b,n,lo,hi,a=None,j=.8):
        p=a if a is not None else s.p;a=p;u=s.r.uniform
        for k in range(1,n+1):
            q=b if k==n else a+(b-a)*k/n+u(-j,j)
            q=min(max(q,lo+.3),hi-.3)
            s.C.append([round(p,2),round(min(hi,max(p,q)+u(.1,.95)),2),round(max(lo,min(p,q)-u(.1,.95)),2),round(q,2)]);p=round(q+u(-.05,.05),2)
        s.p=p;return len(s.C)-1
    def add(s,o,h,l,c):s.C.append([o,h,l,c]);s.p=c;return len(s.C)-1
def cross(C,v,up,i0,i1):
    m.C=C
    for i in range(i0,i1):
        for q in range(1001):
            x=cur(i,q/1000)[3]
            if (x>=v if up else x<=v):return i+q/1000
    raise Exception('no cross',v)
def ema(C,n,o):
    e=C[0][3]+o;r=[]
    for c in C:e+=(c[3]-e)*2/(n+1);r.append(e)
    return r
class Ctx:
    def __init__(s,d,t,X,Y,p):s.d,s.t,s.X,s.Y,s.p=d,t,X,Y,p
    def on(s,a,b=999):return a<=s.t<b
    def line(s,k0,k1,v,c,lab=None,side='l',w=3):
        s.d.line([s.X(k0),s.Y(v),s.X(k1) if k1 is not None else XR,s.Y(v)],fill=c,width=w)
        if lab:
            if side=='l':a=s.X(k0)-8;w_=F(28,1).getlength(lab);s.d.rectangle([a-w_-4,s.Y(v)-16,a+4,s.Y(v)+16],fill=(255,255,255,235))
            tx(s.d,s.X(k0)-8 if side=='l' else XR-10,s.Y(v)+(0 if side=='l' else -19),lab,F(28,1),c,'rm',4)
    def zone(s,k0,a,b,c,lab=None,z=29):
        s.d.rectangle([s.X(k0)-9,s.Y(max(a,b)),XR,s.Y(min(a,b))],fill=(*c,44),outline=c,width=3)
        if lab:tx(s.d,XR-10,s.Y((a+b)/2),lab,F(z,1),c,'rm',4)
    def txt(s,k,v,q,z,c,a='mm',dy=0):tx(s.d,s.X(k),s.Y(v)+dy,q,F(z,1),c,a,5)
    def circ(s,k,v,c,r=24):x,y=s.X(k),s.Y(v);s.d.ellipse([x-r,y-r,x+r,y+r],outline=c,width=5)
    def rect(s,k0,k1,a,b,c):s.d.rounded_rectangle([s.X(k0)-12,s.Y(max(a,b))-8,s.X(k1)+12,s.Y(min(a,b))+8],8,outline=c,width=5)
    def tag(s,k,v,q,c,z=26,dx=0,dy=0):box(s.d,s.X(k)+dx,s.Y(v)+dy,q,z,c,(255,255,255),pad=10)
def panel(d,t,steps,py=1046,lembut=0):
    d.rounded_rectangle([24,py,790,py+180],14,fill=(255,255,255,248),outline=BK,width=4)
    for j,(s,t0) in enumerate(steps):
        y=py+34+j*56;on=t>=t0
        d.ellipse([42,y-22,86,y+22],fill=G2 if on else (215,215,215));tx(d,64,y,str(j+1),F(32,1),(255,255,255),'mm')
        if on or lembut:tx(d,104,y,s,F(36,1),BK if on else (185,185,185))
def cta(d,t,tm):
    # tm: save, like, share, tag, link
    if t>=tm[4]:box(d,540,338,"LINK DI BIO: 7 EBOOK + 7 E-VIDEO PERCUMA",54,GD,BK,900,22);return
    x=150
    for s,t0,c in(("SAVE",tm[0],(15,15,15)),("LIKE",tm[1],RD),("SHARE",tm[2],(40,110,235)),("TAG KAWAN",tm[3],G2)):
        w=F(44,1).getlength(s)+40
        if t>=t0:
            k=1.18-.18*min(1,(t-t0)/.15);cx=x+w/2
            d.rounded_rectangle([cx-w/2*k,338-38*k,cx+w/2*k,338+38*k],16,fill=c);tx(d,cx,338,s,F(int(44*k),1),(255,255,255),'mm')
        x+=w+16
def tajuk(d,q,c,u=9):
    # header duduk atas chart sahaja, tak masuk paksi harga; besar sekejap bila bertukar
    z=54
    while F(z,1).getlength(q)>842:z-=2
    box(d,466,338,q,int(z*(1+.09*max(0,1-u/.22))),c,(255,255,255),905,22)
def caption(d,t,CAP,hots,low,cy=None):
    c=[q for q in CAP if q[0]<=t][-1];hot=any(h in c[1] for h in hots)
    z=int(60*(.88+.12*min(1,(t-c[0])/.12)));box(d,466,cy or (1290 if low else 1262),c[1],z,(0,0,0,235),GD if hot else (255,255,255),850,22)
def lapis_aktif(V,T):
    """V['lapis']: entry berlapis gaya demo. dict(a,b=mula/habis tekan, z=tamat, dir, h=[harga], sl, k=candle entry)."""
    for l in V.get('lapis',()):
        if l['a']<=T<l['z']:
            q=len(l['h']);return l,min(q,1+int((T-l['a'])/max(.01,l['b']-l['a'])*(q-1)+1e-6))
    return None,0
def lapis_chart(d,T,l,n,X,Y):
    """Gaya MT5 sebenar (rujukan rakaman Asyraf 15 Sep): garisan putus-putus rapat, label bertindih, kotak harga di paksi."""
    jual=l['dir']=='SELL';c=(196,44,36) if jual else (0,100,220);y=Y(l['sl']);g=19
    dash(d,0,XR,y,(225,60,50),2,12,8);sy=l.get('senyap')
    if not sy:d.rectangle([4,y+g-15,166,y+g+15],fill=(255,255,255,220));tx(d,10,y+g,f"SL {l['sl']:.2f}",F(25),(215,50,40))
    for h in l['h'][:n]:
        y=Y(h);dash(d,0,XR,y,c,3,7,6)
        if not sy:tx(d,10,y-13,f"{l['dir']} 0.10",F(25),c)
        d.rectangle([XR+5,y-15,1076,y+15],fill=(255,255,255),outline=c,width=2);tx(d,XR+13,y,f"{h:.2f}",F(25),c)
def lapis_senarai(d,l,n,px,y0):
    # jadual Trade MT5. Simulasi: tiada lajur untung, tiada balance/equity
    d.rectangle([0,y0,W,1556],fill=(255,255,255));q=(16,196,392,520,690,870,1064)
    for x,a,k in zip(q,("Symbol","Time","Type","Volume","Price","S/L","Price"),"lrrrrrr"):tx(d,x+(0 if k=='l' else 0),y0+24,a,F(24),(135,135,135),k+'m')
    b=(1552-y0-48)/10
    for j,h in enumerate(l['h'][:n]):
        y=y0+48+b*(j+.5);jual=l['dir']=='SELL'
        if j%2:d.rectangle([0,y-b/2,W,y+b/2],fill=(249,250,252))
        for x,a,k,c in zip(q,("xauusd",l['jam'],l['dir'].lower(),"0.10",f"{h:.2f}",f"{l['sl']:.2f}",f"{px:.2f}"),"lrrrrrr",(BK,BK,(196,44,36) if jual else (0,100,220),BK,BK,BK,BK)):tx(d,x,y,a,F(27),c,k+'m')
def belah(V,T):
    # 0..1: skrin split semasa position terbuka (kecuali hook)
    for l in V.get('lapis',()):
        if l.get('belah') and l['a']-.45<=T<l['z']:
            u=max(0,min(1,(T-l['a']+.45)/.35,(l['z']-T)/.3));return u*u*(3-2*u)
    return 0
def hookcard(d,T,L,t2):
    """Hook 3 saat: L=(baris kecil, baris BESAR, nota). Penuh dari frame pertama; 'TONTON SAMPAI HABIS' masuk saat t2."""
    def fit(q,z):
        while F(z,1).getlength(q)>880:z-=2
        return F(z,1)
    k=1+.05*max(0,1-T/.18);a,b,n=L[:3];h=300;g=L[3] if len(L)>3 else 0
    # gaya: latar, bingkai, tulisan kecil, tulisan BESAR, nota, pil
    lt,bk,c1,c2,c3,pl={2:((200,24,20),(255,255,255),(255,255,255),(255,226,90),(255,225,220),(10,12,18)),3:((12,40,120),(120,190,255),(255,255,255),(130,225,255),(215,228,250),RD),4:((255,255,255),(15,15,15),(15,15,15),RD,(90,90,90),(15,15,15))}.get(g,((10,12,18),GD,(255,255,255),GD,(225,228,235),RD))
    d.rounded_rectangle([40,984,1040,984+h],24 if g!=4 else 4,fill=lt,outline=bk,width=6 if g!=4 else 12)
    tx(d,540,1036,a,fit(a,56),c1,'mm');tx(d,540,1120,b,fit(b,int(96*k)),c2,'mm')
    if n:tx(d,540,1179 if t2 else 1222,n,fit(n,30 if t2 else 40),c3,'mm')
    q=["TONTON VIDEO NI SAMPAI HABIS"] if t2 else []
    if q:
        l=t2[0];z_=1+(.12*max(0,1-(T-l)/.3) if T>=l else 0);w=F(int(44*z_),1).getlength(q[-1])/2+36
        d.rounded_rectangle([540-w,1236-34*z_,540+w,1236+34*z_],16,fill=pl);tx(d,540,1236,q[-1],F(int(44*z_),1),(255,255,255),'mm')
def frame(t,V):
    # V['selit']=(a,b,V1): guna carta V1 antara saat a dan b. V['tmap']: masa suara baru -> masa skrip asal (padan_masa.py). V['hook']=(tamat,L,t2)
    if 'selit' in V and V['selit'][0]<=t<V['selit'][1]:V=V['selit'][2]
    T=t
    if 'tmap' in V:t=ke_lama(V['tmap'],t)
    # V['sisip']: selitan jenama setup (SRR/RSS) antara a dan b; carta dibekukan pada masa asal 'beku'
    si=V.get('sisip');si=si if si and si['a']<=T<si['b'] else None
    if si:t=si['beku'];U=T-si['a']
    hk=V.get('hook') if T<V.get('hook',(0,))[0] else None
    C=V['C'];m.C=C;P=V['P'];LO=min(c[2] for c in C)-V.get('pad',5.7);HI=max(LO+19.8,max(c[1] for c in C)+V.get('top',4.6));sp=V.get('sp',18.1)
    X=lambda k:14+k*sp
    Y=lambda v:yb-(v-LO)/(HI-LO)*(yb-YT)
    if hk and V.get('klip'):
        im=Image.new('RGB',(W,H),(255,255,255));f=V['klip'];q=Image.open(f[min(len(f)-1,int(T*30))]);bg=q.resize((W,H)).filter(ImageFilter.GaussianBlur(30));im.paste(bg);im.paste(q,(0,150));d=ImageDraw.Draw(im,'RGBA')
        box(d,540,100,"RAKAMAN SKRIN MAZA, 15 SEP 2026",32,(0,0,0),(255,255,255),900,14);hookcard(d,T,hk[1],hk[2]);tx(d,540,1318,"Satu trade sahaja. Tak semua setup jadi. Trading berisiko.",F(28,1),(40,40,40),'mm');return im
    bl=belah(V,T);dv=int(-500*bl);yb=YB+dv;LO+=(V.get('pad',5.7)-2.5)*bl;HI-=(V.get('top',4.6)-V.get('topb',4.3))*bl
    im=Image.new('RGB',(W,H),(255,255,255));d=ImageDraw.Draw(im,'RGBA')
    pr=si['p'] if si and 'p' in si else ip(P,t);i=int(pr);cc=list(cur(i,pr-i));tk=int(T*6);R=lambda n:random.Random(n*7919).uniform(-.13,.13);cc[3]=round(cc[3]+R(tk),2);cc[1]=max(cc[1],cc[3]);cc[2]=min(cc[2],cc[3]);px=cc[3]
    pb=cur(int(ip(P,max(0,t-.17))),ip(P,max(0,t-.17))%1)[3]+R(tk-1);tick=1 if px>=pb else -1
    toolbar(d);d.line([0,YT,XR,YT],fill=LN,width=2);d.line([XR,YT,XR,1412+dv],fill=LN,width=2)
    v=int(LO/1.5+1)*1.5
    while v<HI-.3:
        yy=Y(v);dash(d,0,XR,yy,(240,240,240),1,4,6);d.line([XR,yy,XR+6,yy],fill=LN,width=2)
        if abs(v-px)>.5:tx(d,XR+13,yy,f"{v:.2f}",F(27),BK)
        v+=1.5
    for k in range(3,46,12):
        x=X(k);d.line([x,1412+dv,x,1420+dv],fill=LN,width=2)
        for q in range(YT,yb,10):d.line([x,q,x,q+4],fill=(242,242,242))
        mm=V['tm0']+(k-3)*5;tx(d,x+8,1434+dv,f"{mm//60%24:02d}:{mm%60:02d}",F(26),BK)
    for E in V['EM']:
        q=[(X(k),Y(E[k])) for k in range(i+1)]
        if len(q)>1:d.line(q,fill=(216,216,216),width=2)
    x=Ctx(d,t,X,Y,pr);low=t>=V['tsave']
    if bl>.01:tx(d,452,Y(LO)-40,"@asyrafmazaofficial",F(36),(228,228,228),'mm')
    elif not low:tx(d,452,V.get('wm',1172),"@asyrafmazaofficial",F(44),(228,228,228),'mm')
    else:tx(d,452,V['py']-40 if 'cys' in V else 1030,"@asyrafmazaofficial",F(30),(215,215,215),'mm')
    V['under'](x)
    for k in range(i+1):
        o,h,l,c=C[k] if k<i else cc;q=round(X(k));col=BLU if c>o else RED if c<o else BK
        d.line([q,Y(h),q,Y(l)],fill=col,width=2);a,b=sorted((Y(o),Y(c)));d.rectangle([q-5,a,q+5,max(b,a+1)],fill=col)
        f=1 if k<i else pr-i;vh=min(66,(22+abs(C[k][3]-C[k][0])*13+k*7%17))*f;d.rectangle([q-4,1410+dv-vh,q+4,1410+dv],fill=(38,84,200) if c>=o else (236,85,50))
    d.line([0,yb,W,yb],fill=LN,width=2);d.line([0,1412+dv,W,1412+dv],fill=LN,width=2)
    tx(d,10,1348+dv,"Volumes",F(25),BK);tx(d,XR+13,1348+dv,"1450",F(27),BK);tx(d,XR+13,1396+dv,"0",F(27),BK)
    ask=px+.16;dash(d,0,XR,Y(ask),RED,2);dash(d,0,XR,Y(px),(62,98,150),2)
    d.rectangle([XR+5,Y(ask)-17,1076,Y(ask)+17],fill=(233,51,35));tx(d,XR+13,Y(ask),f"{ask:.2f}",F(27),(255,255,255))
    d.rectangle([XR+5,Y(px)-17,1078,Y(px)+17],fill=(62,98,150));tx(d,XR+13,Y(px),f"{px:.2f}",F(27),(255,255,255))
    d.text((10,184),V.get('sym','XAUUSD'),font=F(28,1),fill=BK);q=10+F(28,1).getlength(V.get('sym','XAUUSD'))+10
    d.polygon([(q,195),(q+14,195),(q+7,207)],fill=BK);d.text((q+24,184)," M5, "+" ".join(f"{z:.2f}" for z in cc),font=F(28),fill=BK)
    d.text((10,219),V.get('symn','Gold Spot'),font=F(28),fill=BK);d.text((10,254),V.get("disc","Chart contoh (simulasi), untuk pendidikan"),font=F(25,1),fill=(95,95,95))
    hide=any(a<=t<b for a,b in V.get('hide',()))
    for o in V['pos']:
        if hide or pr<o['p0']:continue
        s=o['dir'];en=o['en'];win=o['win'];c=G2 if win else RD;ex=o['tp'] if win else o['sl']
        if pr<o['p1']:
            pl=(en-px)*10*(1 if s=='SELL' else -1);dash(d,0,XR,Y(en),GN,3,14,7);q=s if o.get('nopl') else f"{s} 0.1   {pl:+.2f}";w=F(27,1).getlength(q)
            dy=21 if s=='SELL' else -21
            d.rectangle([4,Y(en)+dy-17,w+20,Y(en)+dy+17],fill=(255,255,255,230));tx(d,12,Y(en)+dy,q,F(27,1),GN if pl>=0 else RD)
            for v,n,cl in((o['sl'],"SL",RD),(o.get('tp'),"TP",G2)):
                if v:
                    dash(d,0,XR,Y(v),cl,3,14,7);dy=21 if (n=="SL")==(s=='SELL') and win else -21
                    d.rectangle([4,Y(v)+dy-17,196,Y(v)+dy+17],fill=(255,255,255,230));tx(d,12,Y(v)+dy,f"{n} {v:.2f}",F(27,1),cl)
        k=o['k'];g=1 if s=='SELL' else -1;q=X(k);y=Y(o['ay'])-6*g
        d.polygon([(q-12,y-16*g),(q+12,y-16*g),(q,y)],fill=c);ys=sorted((y-32*g,y-15*g));d.rectangle([q-4,ys[0],q+4,ys[1]],fill=c)
        if pr>=o['p1']:
            a=(X(int(o['p0'])),Y(en));b=(X(int(o['p1'])),Y(ex));d.line([a,b],fill=c,width=3);d.ellipse([b[0]-9,b[1]-9,b[0]+9,b[1]+9],fill=(255,255,255),outline=c,width=4)
            if not (low and not win) and not any(a_<=t<b_ for a_,b_ in o.get('nolab',())):box(d,b[0]+o['lx'],b[1]+o['ly'],o.get('lab') or ("TP  +50 pips" if win else "SL  -25 pips"),32 if win else 29,c,(255,255,255),pad=12)
    ui.FOOT=V.get('foot',FOOT0);lp,ln=lapis_aktif(V,T)
    if lp:lapis_chart(d,T,lp,ln,X,Y)   # garisan dahulu, label pattern paling atas
    V['over'](x)
    tk_=None
    if lp and T<lp['b']+.1:
        f_=(T-lp['a'])/max(.01,lp['b']-lp['a'])*(len(lp['h'])-1)%1;tk_=lp['dir'] if f_<.5 else None
    if bl>.01:d.rectangle([0,1556+dv,W,1556],fill=(255,255,255))
    if lp and bl>.6:lapis_senarai(d,lp,ln,px,1562+dv)
    bottom(d,px,ask,dv,tick if 'tmap' in V else None,2 if bl>.5 else 1,tk_)
    if lp and T<lp['b']+.25:
        x_=170 if lp['dir']=='SELL' else 915;y_=1508+dv;r_=40 if tk_ else 50;d.ellipse([x_-r_,y_-r_,x_+r_,y_+r_],fill=(60,60,60,120),outline=(255,255,255,200),width=5)
    z=1
    th=T if 'tmap' in V else t
    for q,win in V.get('kilat',V['hits']):z=max(z,es([(q-.35,1),(q+.05,1.13),(q+.6,1.13),(q+1.1,1)],th))
    if z>1.002:
        w,h=W/z,H/z;y0=(H-h)*.35;im=im.resize((W,H),Image.BICUBIC,box=(W-w,y0,W,y0+h));d=ImageDraw.Draw(im,'RGBA')
    for q,win in V.get('kilat',V['hits']):
        if q<=th<q+.3:d.rectangle([0,0,W,H],fill=(*(GD if win==2 else (30,190,90) if win else (235,30,30)),int(110*(1-(th-q)/.3))))
    if low and t<V.get('tkad',999):panel(d,t,V['steps'],V.get('py',1046),'cys' in V)
    if si:
        for a_,k_,v_,q_,c_ in si['huruf']:
            if a_<=U<si.get('hurufhabis',99):
                g=1.5-.5*min(1,(U-a_)/.18);x_,y_=X(k_),Y(v_);R_=27*g;d.ellipse([x_-R_,y_-R_,x_+R_,y_+R_],fill=c_,outline=(255,255,255),width=3);tx(d,x_,y_,q_,F(int(36*g),1),(255,255,255),'mm')
        g=[q for q in si['hd'] if q[0]<=U][-1];tajuk(d,g[1],g[2])
        g=[q for q in si['kad'] if q[0]<=U][-1];hookcard(d,U-g[0],g[1],());return im
    pp=V.get('papar')
    if pp and pp[0]<=T<pp[1]:panel(d,T,[(q,pp[0]+.25+k*.35) for k,(q,_) in enumerate(V['steps'])],V['py'])
    kira=bl>.05
    if hk:hookcard(d,T,hk[1],hk[2]);return im
    sl=V.get('sela');sl=sl if sl and sl['a']<=T<sl['b'] else None
    if kira:pass
    elif sl:g=[q for q in sl['hd'] if q[0]<=T-sl['a']][-1];tajuk(d,g[1],g[2])
    elif t>=V['cta'][0]:V.get('ctafn',cta)(d,t,V['cta'])
    else:
        g=[q for q in V['HD'] if q[0]<=t][-1];tajuk(d,g[1],g[2],t-g[0])
    if sl:caption(d,T-sl['a'],sl['cap'],V['hot'],low,874 if bl>.5 else V.get('cys') if low and 'cys' in V else V.get('cy'))
    else:caption(d,t,V['CAP'],V['hot'],low,874 if bl>.5 else V.get('cys') if low and 'cys' in V else V.get('cy'))
    return im
