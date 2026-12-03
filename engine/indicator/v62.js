//@pre VIDEO 62: SUPERTREND (batch 4)
function mk(pts,seed,z=0.35){const c=[];let k=0;const n=pts[pts.length-1][0]+1;for(let i=0;i<n;i++){while(k<pts.length-2&&i>pts[k+1][0])k++;const [i0,v0]=pts[k],[i1,v1]=pts[k+1];c.push(lerp(v0,v1,cl((i-i0)/((i1-i0)||1)))+(rnd(i*5.1+seed)-0.5)*2*z)}return ohlc(c,seed)}
// ATR Wilder + Supertrend (ATR 10, darab 3), formula sebenar
function atr(D,n=10){const tr=D.c.map((c,i)=>i?Math.max(D.h[i]-D.l[i],Math.abs(D.h[i]-D.c[i-1]),Math.abs(D.l[i]-D.c[i-1])):D.h[i]-D.l[i]);const r=[];let a=null;tr.forEach((v,i)=>{if(i<n-1){r.push(null);return}if(i===n-1){a=tr.slice(0,n).reduce((x,y)=>x+y)/n}else a=(a*(n-1)+v)/n;r.push(a)});return r}
function supertrend(D,n=10,m=3){const A=atr(D,n),N=D.n,st=Array(N).fill(null),dir=Array(N).fill(null);let fu=null,fl=null,d=1;
 for(let i=0;i<N;i++){if(A[i]==null)continue;const hl=(D.h[i]+D.l[i])/2,ub=hl+m*A[i],lb=hl-m*A[i];
  if(fu==null){fu=ub;fl=lb}else{const pc=D.c[i-1];fu=(ub<fu||pc>fu)?ub:fu;fl=(lb>fl||pc<fl)?lb:fl}
  if(d===1&&D.c[i]<fl)d=-1;else if(d===-1&&D.c[i]>fu)d=1;dir[i]=d;st[i]=d===1?fl:fu}
 D.st=st;D.dir=dir;D.atr=A;return D}
// lukis supertrend ikut segmen warna (emas = naik, merah = turun)
function stl(C,D,op=1,w=7){let g="",pts=[],cur=null;const up=Math.min(C.last,C.b-1);const flush=()=>{if(pts.length>1)g+=poly(pts,cur===1?GOLD:RED,w,1,true);pts=[]};
 for(let i=C.a;i<=up;i++){if(D.st[i]==null)continue;if(D.dir[i]!==cur){flush();cur=D.dir[i]}pts.push([C.X(i),C.Y(D.st[i])])}flush();return `<g opacity="${op}">${g}</g>`}
function rng(amp,per,n,seed,z){const p=[[0,100]];let i=0,s=1;while(i<n){i+=per;p.push([Math.min(i,n),100+s*amp]);s=-s}return mk(p,seed,z)}
function flips(D,a,b){const r=[];for(let i=Math.max(a,1);i<b;i++)if(D.dir[i]!=null&&D.dir[i-1]!=null&&D.dir[i]!==D.dir[i-1])r.push(i);return r}
let HK,TR,UP,DN,LT,RG,RG2;
const V={stamp:`<span style="font-size:150px;white-space:nowrap">KENA TIPU!</span>`,title:"SUPERTREND",sub:"Cara betul guna",pill:"SUPERTREND CARA BETUL",cta:true,seed:true,qfin:true,q:"KOMEN SATU JE",
 cheat:["Supertrend: garis ikut harga, dikira guna ATR (lazim 10 dan 3)","Garis bawah harga: trend naik. Garis atas harga: trend turun","Dalam trend kuat, garis bagus untuk tahu trend masih hidup","Dalam range, tukar warna banyak kali: kebanyakannya bunyi","Semak struktur dulu. High dan low tak satu arah? Ketepikan"],
 groups:[{p:[0,1]}],red:[[0,1],[0,4],[1,5],[1,8]],
 stampT:()=>W(1,5),
 init(){HK=supertrend(rng(3,6,70,3,0.3));
  TR=supertrend(mk([[0,100],[12,101],[20,99.5],[40,108],[46,106.4],[60,113],[64,111.8],[72,116]],5,0.4));
  UP=supertrend(mk([[0,104],[14,100],[30,106],[36,104.6],[50,110],[55,108.8],[69,113]],7,0.4));
  DN=supertrend(mk([[0,100],[14,104],[30,98],[36,99.4],[50,93.5],[55,94.8],[69,90]],9,0.4));
  LT=supertrend(mk([[0,100],[10,98],[24,104],[29,102.6],[44,109],[49,107.8],[62,114],[66,112.9],[75,117]],11,0.45));
  RG=supertrend(rng(3.5,6,70,13,0.3));
  RG2=supertrend(rng(4,7,70,15,0.3))},
 hits:()=>[W(0,1),W(0,4),W(1,5),S(I("Supertrend ialah")),S(I("dikira")),S(I("ATR sepuluh")),S(I("darab tiga")),S(I("Garis di bawah")),S(I("Garis di atas")),S(I("Dalam trend kuat")),S(I("Dalam range")),S(I("padahal")),S(I("Semak struktur")),S(I("ketepikan"))],
 fl:()=>[[W(1,5),"#E0465A",.4],[S(I("padahal")),"#E0465A",.3]],
 hook(t){const D=HK,b=D.n,a=b-46,k=prog(t,0,W(1,5),46);const C=chart(D,k,{a,b,H:470,y0:250,lines:[{arr:D.st,col:"rgba(0,0,0,0)",w:1}]});let h=C.svg+stl(C,D);
  const fs=flips(D,a,b).filter(i=>i<=C.last);fs.forEach((i,j)=>{const tt=tAt(i,C,0,W(1,5)),up=D.dir[i]===1,y=C.Y(D.c[i]);h+=dot(C.X(i),y,up?GOLD:RED,tt,t,10);
   if(j<4)h+=popc(C.X(i),up?y-70:y+70,up?"BUY?":"SELL?",up?GOLD:RED,up?"#0F1B33":"#fff",32,tt,t);if(t>=W(1,5))h+=xk(C.X(i),up?y+80:y-80,W(1,5)+0.06*j,t,0.55)});
  h+=t<W(1,7)?popc(450,810,"TUKAR WARNA = MASUK?",INK,"#0F1B33",50,W(0,2),t):popc(450,810,"MARKET SIDEWAYS",MUTE,"#0F1B33",50,W(1,7),t);return h},
 steps:[
  (t,a,b)=>{const D=TR,bb=D.n,aa=bb-50,k=prog(t,a,S(I("ATR sepuluh")),50);const C=chart(D,k,{a:aa,b:bb,H:560,y0:150,lines:[{arr:D.st,col:"rgba(0,0,0,0)",w:1}]});let h=C.svg;
   const t1=S(I("Supertrend ialah"));if(t>=t1)h+=stl(C,D,fade(t,t1,0.4));h+=popc(450,40,"GARIS IKUT HARGA",GOLD,"#0F1B33",56,W(I("Supertrend ialah"),3),t);
   const t2=S(I("dikira"));if(t>=t2){const i=Math.min(C.last,bb-1)-1;if(D.st[i]!=null){const x=C.X(i),y1=C.Y((D.h[i]+D.l[i])/2),y2=C.Y(D.st[i]);h+=`<line x1="${x}" x2="${x}" y1="${y1}" y2="${y2}" stroke="${CY}" stroke-width="6" stroke-dasharray="10 6" opacity="${fade(t,t2)}"/>`+popc(Math.min(x,700),(y1+y2)/2,"JARAK = ATR",CY,"#0F1B33",38,t2+0.2,t)}}
   if(t>=S(I("Setting biasa")))h+=popc(450,740,"SETTING BIASA",MUTE,"#0F1B33",40,S(I("Setting biasa")),t);
   if(t>=S(I("ATR sepuluh")))h+=`<g>`+chip(300,840,"ATR 10",CY,"#0F1B33",64,2-back((t-S(I("ATR sepuluh")))/0.25))+`</g>`;
   if(t>=S(I("darab tiga")))h+=chip(620,840,"X 3",GOLD,"#0F1B33",64,2-back((t-S(I("darab tiga")))/0.25));return h},
  (t,a,b)=>{const dn=t>=S(I("Garis di atas"));const D=dn?DN:UP,a0=dn?S(I("Garis di atas")):a,a1=dn?E(I("trend turun")):E(I("trend naik"));const bb=D.n,aa=bb-50,k=prog(t,a0,a1,50);
   const C=chart(D,k,{a:aa,b:bb,H:600,y0:140,lines:[{arr:D.st,col:"rgba(0,0,0,0)",w:1}]});let h=C.svg+stl(C,D);
   if(!dn){h+=popc(450,40,"GARIS BAWAH HARGA",GOLD,"#0F1B33",52,S(I("Garis di bawah")),t);h+=popc(450,820,"TREND NAIK",GOLD,"#0F1B33",60,S(I("trend naik")),t);if(t>=S(I("trend naik")))h+=arrow(820,560,-1,120,GOLD,fade(t,S(I("trend naik"))),10)}
   else{h+=popc(450,40,"GARIS ATAS HARGA",RED,"#fff",52,S(I("Garis di atas")),t);h+=popc(450,820,"TREND TURUN",RED,"#fff",60,S(I("trend turun")),t);if(t>=S(I("trend turun")))h+=arrow(820,300,1,120,RED,fade(t,S(I("trend turun"))),10)}return h},
  (t,a,b)=>{const D=LT,bb=D.n,aa=bb-56,k=prog(t,a,b-0.4,56);const C=chart(D,k,{a:aa,b:bb,H:600,y0:140,lines:[{arr:D.st,col:"rgba(0,0,0,0)",w:1}]});let h=C.svg+stl(C,D);
   h+=popc(450,40,"TREND KUAT",GOLD,"#0F1B33",60,S(I("Dalam trend kuat")),t);
   const t2=S(I("garis ni"));if(t>=t2){h+=popc(450,820,"TREND MASIH HIDUP",GOLD,"#0F1B33",54,W(I("garis ni"),8),t);h+=tick(C.head[0]-60,C.head[1]-110,W(I("garis ni"),9),t,0.8)}return h},
  (t,a,b)=>{const D=RG,bb=D.n,aa=bb-50,k=prog(t,a,S(I("padahal")),50);const C=chart(D,k,{a:aa,b:bb,H:560,y0:150,lines:[{arr:D.st,col:"rgba(0,0,0,0)",w:1}]});let h=C.svg+stl(C,D);
   const top=Math.max(...D.h.slice(aa,bb)),bot=Math.min(...D.l.slice(aa,bb));h+=band(C.Y(top),C.Y(bot),CY,fade(t,S(I("Dalam range")),0.5),0.08);
   const fs=flips(D,aa,bb).filter(i=>i<=C.last);let n=0;fs.forEach(i=>{const tt=tAt(i,C,a,S(I("padahal")));if(t>=tt){n++;h+=dot(C.X(i),C.Y(D.st[i]),D.dir[i]===1?GOLD:RED,tt,t,10)}});
   h+=popc(450,40,"DALAM RANGE",CY,"#0F1B33",56,S(I("Dalam range")),t);if(t>=S(I("dia tukar")))h+=chip(450,790,"TUKAR WARNA: "+n+" KALI",INK,"#0F1B33",48);
   if(t>=S(I("Setiap tukar"))&&t<S(I("padahal")))h+=popc(450,130,"NAMPAK MACAM PELUANG",GOLD,"#0F1B33",42,W(I("Setiap tukar"),4),t);
   const pT=S(I("padahal"));if(t>=pT){h+=popc(450,130,"CUMA BUNYI",RED,"#fff",56,pT,t);fs.slice(0,6).forEach((i,j)=>h+=xk(C.X(i),C.Y(D.st[i]),pT+0.2+j*0.08,t,0.45))}return h},
  (t,a,b)=>{const D=RG2,bb=D.n,aa=bb-50,k=prog(t,a,S(I("Kalau high")),50);const kT=S(I("ketepikan"));const C=chart(D,k,{a:aa,b:bb,H:560,y0:150,lines:[{arr:D.st,col:"rgba(0,0,0,0)",w:1}]});
   let h=C.svg+stl(C,D,t>=kT?lerp(1,0.15,fade(t,kT,0.5)):1);h+=popc(450,40,"SEMAK STRUKTUR DULU",GOLD,"#0F1B33",52,S(I("Semak struktur")),t);
   const sT=S(I("Kalau high"));if(t>=sT){const hs=peaks(D.h,aa,bb,3).slice(0,5),ls=peaks(D.l,aa,bb,3,true).slice(0,5);
    h+=poly(hs.map(i=>[C.X(i),C.Y(D.h[i])-16]),GOLD,5,cl((t-sT)/0.8),false,"12 8")+poly(ls.map(i=>[C.X(i),C.Y(D.l[i])+16]),CY,5,cl((t-sT)/0.8),false,"12 8");
    hs.forEach(i=>h+=dot(C.X(i),C.Y(D.h[i])-16,GOLD,sT+0.3,t,9));ls.forEach(i=>h+=dot(C.X(i),C.Y(D.l[i])+16,CY,sT+0.3,t,9));
    h+=popc(450,130,"HIGH & LOW TAK SATU ARAH",RED,"#fff",42,W(I("Kalau high"),5),t)}
   if(t>=kT)h+=popc(450,800,"KETEPIKAN SUPERTREND",RED,"#fff",50,kT,t);return h}
 ]};
