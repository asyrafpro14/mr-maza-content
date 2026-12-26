import random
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
        if lab:tx(s.d,s.X(k0)-8 if side=='l' else XR-10,s.Y(v)+(0 if side=='l' else -19),lab,F(28,1),c,'rm',4)
    def zone(s,k0,a,b,c,lab=None,z=29):
        s.d.rectangle([s.X(k0)-9,s.Y(max(a,b)),XR,s.Y(min(a,b))],fill=(*c,44),outline=c,width=3)
        if lab:tx(s.d,XR-10,s.Y((a+b)/2),lab,F(z,1),c,'rm',4)
    def txt(s,k,v,q,z,c,a='mm',dy=0):tx(s.d,s.X(k),s.Y(v)+dy,q,F(z,1),c,a,5)
    def circ(s,k,v,c,r=24):x,y=s.X(k),s.Y(v);s.d.ellipse([x-r,y-r,x+r,y+r],outline=c,width=5)
    def rect(s,k0,k1,a,b,c):s.d.rounded_rectangle([s.X(k0)-12,s.Y(max(a,b))-8,s.X(k1)+12,s.Y(min(a,b))+8],8,outline=c,width=5)
    def tag(s,k,v,q,c,z=26,dx=0,dy=0):box(s.d,s.X(k)+dx,s.Y(v)+dy,q,z,c,(255,255,255),pad=10)
def panel(d,t,steps,py=1046):
    d.rounded_rectangle([24,py,790,py+180],14,fill=(255,255,255,248),outline=BK,width=4)
    for j,(s,t0) in enumerate(steps):
        y=py+34+j*56;on=t>=t0
        d.ellipse([42,y-22,86,y+22],fill=G2 if on else (215,215,215));tx(d,64,y,str(j+1),F(32,1),(255,255,255),'mm')
        if on:tx(d,104,y,s,F(36,1),BK)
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
def caption(d,t,CAP,hots,low,cy=None):
    c=[q for q in CAP if q[0]<=t][-1];hot=any(h in c[1] for h in hots)
    z=int(60*(.88+.12*min(1,(t-c[0])/.12)));box(d,540,cy or (1290 if low else 1262),c[1],z,(0,0,0,235),GD if hot else (255,255,255),860,22)
def lapis_aktif(V,T):
    """V['lapis']: entry berlapis gaya demo. dict(a,b=mula/habis tekan, z=tamat, dir, h=[harga], sl, k=candle entry)."""
    for l in V.get('lapis',()):
        if l['a']<=T<l['z']:
            q=len(l['h']);return l,min(q,1+int((T-l['a'])/max(.01,l['b']-l['a'])*(q-1)+1e-6))
    return None,0
def lapis_chart(d,T,l,n,X,Y):
    jual=l['dir']=='SELL';y=Y(l['sl']);dash(d,0,XR,y,RD,3,14,7);g=-21 if jual else 21
    d.rectangle([4,y+g-17,176,y+g+17],fill=(255,255,255,230));tx(d,12,y+g,f"SL {l['sl']:.2f}",F(27,1),RD)
    for j,h in enumerate(l['h'][:n]):
        y=Y(h);baru=T<l['a']+(l['b']-l['a'])*j/(len(l['h'])-1)+.1;d.line([0,y,XR,y],fill=(*GN,255 if baru else 190),width=5 if baru else 2)
        q=X(l['k'])+14+j*15;r=9 if baru else 6;d.ellipse([q-r,y-r,q+r,y+r],fill=GN,outline=(255,255,255),width=2)
def lapis_atas(d,T,l,n):
    # butang SELL/BUY menyala setiap kali tekan, dan kaunter besar
    q=len(l['h']);f=(T-l['a'])/max(.01,l['b']-l['a'])*(q-1)%1;jual=l['dir']=='SELL';c=RD if jual else (40,110,235)
    if T<l['b']+1.1:
        k=1.16-.16*min(1,f/.5) if T<l['b'] else 1;t=f"{l['dir']} 0.1   x {n} LAYER";z=int(62*k);w=F(z,1).getlength(t)/2+30
        d.rounded_rectangle([540-w,338-52*k,540+w,338+52*k],18,fill=c);tx(d,540,338,t,F(z,1),(255,255,255),'mm');return True
def lapis_senarai(d,l,n,px,py):
    # senarai position macam tab Trade MT5: harga masuk -> harga sekarang, tiada angka untung
    d.rounded_rectangle([20,py,1000,1150],14,fill=(255,255,255,250),outline=BK,width=4);d.rounded_rectangle([20,py,1000,py+42],14,fill=BK)
    tx(d,40,py+21,"DEMO TRADE",F(27,1),GD);tx(d,980,py+21,f"{n} x 0.1 = {n/10:.2f} LOT",F(27,1),(255,255,255),'rm')
    b=(1150-py-50)/5
    for j,h in enumerate(l['h'][:n]):
        x=40+(j//5)*488;y=py+46+b*(j%5+.5);tx(d,x,y,f"{l['dir'].lower()} 0.1",F(27,1),RD if l['dir']=='SELL' else (40,110,235));tx(d,x+135,y,f"{h:.2f}  \u2192  {px:.2f}",F(27),BK)
def hookcard(d,T,L,t2):
    """Hook 3 saat: L=(baris kecil, baris BESAR, nota). Penuh dari frame pertama; 'TONTON SAMPAI HABIS' masuk saat t2."""
    def fit(q,z):
        while F(z,1).getlength(q)>880:z-=2
        return F(z,1)
    k=1+.05*max(0,1-T/.18);a,b,n=L;h=300
    d.rounded_rectangle([40,984,1040,984+h],24,fill=(10,12,18),outline=GD,width=6)
    tx(d,540,1036,a,fit(a,56),(255,255,255),'mm');tx(d,540,1120,b,fit(b,int(96*k)),GD,'mm')
    if n:tx(d,540,1179 if t2 else 1222,n,fit(n,30 if t2 else 40),(225,228,235),'mm')
    q=[x for a_,x in zip(t2,("TONTON","TONTON VIDEO NI","TONTON VIDEO NI SAMPAI HABIS")) if T>=a_]
    if q:
        l=[a_ for a_ in t2 if T>=a_][-1];g=1.1-.1*min(1,(T-l)/.15);w=F(int(44*g),1).getlength(q[-1])/2+36
        d.rounded_rectangle([540-w,1236-34*g,540+w,1236+34*g],16,fill=RD);tx(d,540,1236,q[-1],F(int(44*g),1),(255,255,255),'mm')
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
    Y=lambda v:YB-(v-LO)/(HI-LO)*(YB-YT)
    im=Image.new('RGB',(W,H),(255,255,255));d=ImageDraw.Draw(im,'RGBA')
    pr=ip(P,t);i=int(pr);cc=cur(i,pr-i);px=cc[3]
    toolbar(d);d.line([0,YT,XR,YT],fill=LN,width=2);d.line([XR,YT,XR,1412],fill=LN,width=2)
    v=int(LO/1.5+1)*1.5
    while v<HI-.3:
        yy=Y(v);dash(d,0,XR,yy,(240,240,240),1,4,6);d.line([XR,yy,XR+6,yy],fill=LN,width=2)
        if abs(v-px)>.5:tx(d,XR+13,yy,f"{v:.2f}",F(27),BK)
        v+=1.5
    for k in range(3,46,12):
        x=X(k);d.line([x,1412,x,1420],fill=LN,width=2)
        for q in range(YT,YB,10):d.line([x,q,x,q+4],fill=(242,242,242))
        mm=V['tm0']+(k-3)*5;tx(d,x+8,1434,f"{mm//60%24:02d}:{mm%60:02d}",F(26),BK)
    for E in V['EM']:
        q=[(X(k),Y(E[k])) for k in range(i+1)]
        if len(q)>1:d.line(q,fill=(216,216,216),width=2)
    x=Ctx(d,t,X,Y,pr);low=t>=V['tsave']
    if not low:tx(d,452,1172,"@asyrafmazaofficial",F(44),(228,228,228),'mm')
    else:tx(d,452,1030,"@asyrafmazaofficial",F(30),(215,215,215),'mm')
    V['under'](x)
    for k in range(i+1):
        o,h,l,c=C[k] if k<i else cc;q=round(X(k));col=BLU if c>o else RED if c<o else BK
        d.line([q,Y(h),q,Y(l)],fill=col,width=2);a,b=sorted((Y(o),Y(c)));d.rectangle([q-5,a,q+5,max(b,a+1)],fill=col)
        f=1 if k<i else pr-i;vh=min(66,(22+abs(C[k][3]-C[k][0])*13+k*7%17))*f;d.rectangle([q-4,1410-vh,q+4,1410],fill=(38,84,200) if c>=o else (236,85,50))
    d.line([0,YB,W,YB],fill=LN,width=2);d.line([0,1412,W,1412],fill=LN,width=2)
    tx(d,10,1348,"Volumes",F(25),BK);tx(d,XR+13,1348,"1450",F(27),BK);tx(d,XR+13,1396,"0",F(27),BK)
    ask=px+.16;dash(d,0,XR,Y(ask),RED,2);dash(d,0,XR,Y(px),(62,98,150),2)
    d.rectangle([XR+5,Y(ask)-17,1076,Y(ask)+17],fill=(233,51,35));tx(d,XR+13,Y(ask),f"{ask:.2f}",F(27),(255,255,255))
    d.rectangle([XR+5,Y(px)-17,1078,Y(px)+17],fill=(62,98,150));tx(d,XR+13,Y(px),f"{px:.2f}",F(27),(255,255,255))
    d.text((10,184),V.get('sym','XAUUSD'),font=F(28,1),fill=BK);q=10+F(28,1).getlength(V.get('sym','XAUUSD'))+10
    d.polygon([(q,195),(q+14,195),(q+7,207)],fill=BK);d.text((q+24,184)," M5, "+" ".join(f"{z:.2f}" for z in cc),font=F(28),fill=BK)
    d.text((10,219),V.get('symn','Gold Spot'),font=F(28),fill=BK);d.text((10,254),V.get("disc","Chart contoh (simulasi), untuk pendidikan"),font=F(23),fill=(120,120,120))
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
    ui.FOOT=V.get('foot',FOOT0);V['over'](x);lp,ln=lapis_aktif(V,T)
    if lp:lapis_chart(d,T,lp,ln,X,Y)
    bottom(d,px,ask)
    if lp and T<lp['b']+.12:
        f_=(T-lp['a'])/max(.01,lp['b']-lp['a'])*(len(lp['h'])-1)%1;j_=lp['dir']=='SELL';d.rectangle([0,1456,325,1552] if j_ else [755,1456,W,1552],fill=(*(RD if j_ else (40,110,235)),int(190*(1-f_))))
    z=1
    th=T if 'tmap' in V else t
    for q,win in V['hits']:z=max(z,es([(q-.35,1),(q+.05,1.13),(q+.6,1.13),(q+1.1,1)],th))
    if z>1.002:
        w,h=W/z,H/z;y0=(H-h)*.35;im=im.resize((W,H),Image.BICUBIC,box=(W-w,y0,W,y0+h));d=ImageDraw.Draw(im,'RGBA')
    for q,win in V['hits']:
        if q<=th<q+.3:d.rectangle([0,0,W,H],fill=(*(GD if win==2 else (30,190,90) if win else (235,30,30)),int(110*(1-(th-q)/.3))))
    if low and t<V.get('tkad',999):panel(d,t,V['steps'],V.get('py',1046))
    if si:
        for a_,k_,v_,q_,c_ in si['huruf']:
            if a_<=U<si.get('hurufhabis',99):
                g=1.5-.5*min(1,(U-a_)/.18);x_,y_=X(k_),Y(v_);R_=27*g;d.ellipse([x_-R_,y_-R_,x_+R_,y_+R_],fill=c_,outline=(255,255,255),width=3);tx(d,x_,y_,q_,F(int(36*g),1),(255,255,255),'mm')
        g=[q for q in si['hd'] if q[0]<=U][-1];box(d,540,338,g[1],54,g[2],(255,255,255),900,22)
        g=[q for q in si['kad'] if q[0]<=U][-1];hookcard(d,U-g[0],g[1],());return im
    kira=lapis_atas(d,T,lp,ln) if lp else None
    if hk:hookcard(d,T,hk[1],hk[2]);return im
    sl=V.get('sela');sl=sl if sl and sl['a']<=T<sl['b'] else None
    if lp and not low:lapis_senarai(d,lp,ln,px,V.get('py',930))
    if kira:pass
    elif sl:g=[q for q in sl['hd'] if q[0]<=T-sl['a']][-1];box(d,540,338,g[1],54,g[2],(255,255,255),900,22)
    elif t>=V['cta'][0]:V.get('ctafn',cta)(d,t,V['cta'])
    else:
        g=[q for q in V['HD'] if q[0]<=t][-1];box(d,540,338,g[1],54,g[2],(255,255,255),900,22)
    if sl:caption(d,T-sl['a'],sl['cap'],V['hot'],low,V.get('cy'))
    else:caption(d,t,V['CAP'],V['hot'],low,V.get('cy'))
    return im
