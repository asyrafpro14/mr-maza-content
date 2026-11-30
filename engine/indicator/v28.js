// VIDEO 28: KELTNER vs BOLLINGER (Grand Finale batch 1, #16)
function wave(n,f,seed,z=0.5){const c=[];for(let i=0;i<n;i++)c.push(f(i)+(rnd(i*7.31+seed)-0.5)*2*z);return ohlc(c,seed)}
const I=s=>{const k=P.findIndex(p=>p.text.startsWith(s));if(k<0)throw new Error("frasa tiada: "+s);return k};
function sdev(a,n){return a.map((_,i)=>{if(i<n-1)return null;const s=a.slice(i-n+1,i+1),m=s.reduce((x,y)=>x+y)/n;return Math.sqrt(s.reduce((x,y)=>x+(y-m)**2,0)/n)})}
function atr(D,n=10){const tr=D.c.map((c,i)=>i?Math.max(D.h[i]-D.l[i],Math.abs(D.h[i]-D.c[i-1]),Math.abs(D.l[i]-D.c[i-1])):D.h[i]-D.l[i]);return ema(tr,n)}
function bands(D){const m=sma(D.c,20),s=sdev(D.c,20),e=ema(D.c,20),a=atr(D,10);D.bm=m;D.bu=m.map((v,i)=>v==null?null:v+2*s[i]);D.bl=m.map((v,i)=>v==null?null:v-2*s[i]);
  D.km=e.map((v,i)=>i<19?null:v);D.ku=e.map((v,i)=>i<19?null:v+2*a[i]);D.kl=e.map((v,i)=>i<19?null:v-2*a[i]);return D}
const KO="#FF9F5A";
const BBL=(D,p=1)=>[{arr:D.bu,col:CY,w:5,p},{arr:D.bm,col:CY,w:3,dash:"10 8",p,op:.7},{arr:D.bl,col:CY,w:5,p}];
const KCL=(D,p=1)=>[{arr:D.ku,col:KO,w:5,p},{arr:D.km,col:KO,w:3,dash:"10 8",p,op:.7},{arr:D.kl,col:KO,w:5,p}];
function tag(x,y,s,col,fg,t0,t,size=40){return popc(x,y,s,col,fg,size,t0,t)}
let H,A,B,Cv,T,Q;
const V={stamp:"PALSU!",title:"KELTNER",sub:"Bollinger vs",pill:"BOLLINGER VS KELTNER",cta:true,seed:true,qfin:true,q:"KOMEN: BB / KELTNER",
 cheat:["Bollinger: SMA 20 campur tolak 2 sisihan piawai","Keltner: EMA 20 campur tolak gandaan ATR","Bollinger kembang kecut cepat. Keltner lebih licin","Trend kuat: harga boleh tunggang band atas. Sentuh band bukan sebab lawan","Bollinger masuk dalam Keltner = volatility rendah, arah belum diketahui"],
 groups:[{p:[0,1]}],red:[[0,6],[1,5]],
 stampT:()=>W(1,5),
 init(){
  H=bands(seg([[24,0,.5],[6,0.5,.3],[22,1.15,.4],[14,1.0,.4]],3));
  A=bands(wave(70,i=>100+4*Math.sin(i/6)+1.5*Math.sin(i/2.3),5,1.0));
  B=bands(wave(70,i=>100+0.25*i+4*Math.sin(i/6),7,1.0));
  Cv=bands(seg([[30,0,.35],[6,0,.3],[4,2.4,1.6],[3,-2.6,1.6],[6,0.2,.4],[5,-1.6,1.2],[16,0,.35]],11));
  T=bands(seg([[22,0.05,.4],[48,1.05,.45]],13));
  Q=bands(seg([[22,0,.9],[26,0,.18],[3,1.6,.3],[19,1.1,.5]],17))},
 hits:()=>[W(0,6),W(1,5),S(I("Bollinger Band")),S(I("campur tolak dua")),S(I("Keltner Channel")),S(I("campur tolak gandaan")),S(I("Sebab tu")),S(I("Keltner lebih")),S(I("harga boleh")),S(I("Sentuh band")),S(I("Bila Bollinger")),S(I("Pergerakan besar"))],
 fl:()=>[[W(1,5),"#E0465A",.4],[S(I("Sentuh band")),"#E0465A",.25],[S(I("Pergerakan besar")),"#E7CE7C",.3]],
 hook(t){const D=H,b=D.n,a=b-46;let si=a+24;for(let i=a+14;i<b;i++)if(D.h[i]>=D.bu[i]){si=i;break}const tT=W(0,4),sT=W(0,6),eT=W(1,5);
  const k=t<tT?prog(t,0,tT,si-a+1):si-a+1+prog(t,sT+0.2,eT,b-si-1);const C=chart(D,k,{a,b,H:740,y0:60,lines:BBL(D)});let h=C.svg;
  if(t>=tT)h+=ring(C.X(si),C.Y(D.h[si]),tT,t,CY,120,0.6,10)+popc(C.X(si)-40,C.Y(D.h[si])-80,"SENTUH BAND",CY,"#0F1B33",42,tT,t);
  if(t>=sT){const ey=C.Y(D.c[si]);h+=`<line x1="${C.X(si)}" x2="900" y1="${ey}" y2="${ey}" stroke="${RED}" stroke-width="4" stroke-dasharray="12 8"/>`+popc(C.X(si)+40,ey+80,"SELL?",RED,"#fff",56,sT,t)}
  if(t>=S(1))h+=popc(250,760,"HARGA TERUS NAIK",GOLD,"#0F1B33",44,S(1)+0.3,t);
  if(t>=eT)h+=burst(C.head[0],C.head[1],eT,t,24,RED,360,10,1);return h},
 steps:[
  (t,a,b)=>{const D=A,k=prog(t,a,E(I("campur tolak dua")),46);const C=chart(D,k,{H:640,y0:110,lines:BBL(D)});let h=C.svg;
   h+=popc(450,40,"BOLLINGER BAND",CY,"#0F1B33",58,a+0.1,t);
   if(t>=W(I("Bollinger Band"),3)){const i=Math.min(C.last,C.b-1);h+=popc(220,C.Y(D.bm[i])+10,"SMA 20",CY,"#0F1B33",40,W(I("Bollinger Band"),3),t)}
   if(t>=S(I("campur tolak dua"))){h+=popc(450,820,"+/- 2 SISIHAN PIAWAI",CY,"#0F1B33",48,S(I("campur tolak dua")),t)}return h},
  (t,a,b)=>{const D=A,k=prog(t,a,E(I("campur tolak gandaan")),46);const C=chart(D,k,{H:640,y0:110,lines:KCL(D)});let h=C.svg;
   h+=popc(450,40,"KELTNER CHANNEL",KO,"#0F1B33",58,a+0.1,t);
   if(t>=W(I("Keltner Channel"),3)){const i=Math.min(C.last,C.b-1);h+=popc(220,C.Y(D.km[i])+10,"EMA 20",KO,"#0F1B33",40,W(I("Keltner Channel"),3),t)}
   if(t>=S(I("campur tolak gandaan")))h+=popc(450,820,"+/- GANDAAN ATR",KO,"#0F1B33",48,S(I("campur tolak gandaan")),t);return h},
  (t,a,b)=>{const D=Cv,k=prog(t,a,E(I("Sebab tu")),46);const kel=t>=S(I("Keltner lebih"));const C=chart(D,k,{H:640,y0:110,lines:kel?[...BBL(D),...KCL(D)]:BBL(D)});let h=C.svg;
   h+=popc(240,40,"BOLLINGER",CY,"#0F1B33",48,W(I("Sebab tu"),2),t);if(t>=W(I("Sebab tu"),3))h+=popc(640,40,"KEMBANG KECUT",CY,"#0F1B33",44,W(I("Sebab tu"),3),t);
   if(kel){h+=popc(450,820,"KELTNER: LICIN & STABIL",KO,"#0F1B33",50,S(I("Keltner lebih")),t)}return h},
  (t,a,b)=>{const D=T,a1=E(I("harga boleh"));const k=prog(t,a,a1,46);const C=chart(D,k,{H:640,y0:110,lines:KCL(D)});let h=C.svg;
   let last=-9;for(let i=C.a;i<=Math.min(C.last,C.b-1);i++){if(D.h[i]>=D.ku[i]-0.15&&i-last>2){last=i;const at=Math.max(tAt(i,C,a,a1),S(I("harga boleh")));if(t>=at)h+=dot(C.X(i),C.Y(D.h[i])-10,GOLD,at,t,9)}}
   h+=popc(450,40,"TUNGGANG BAND ATAS",GOLD,"#0F1B33",52,W(I("harga boleh"),2),t);
   if(t>=S(I("Sentuh band"))){h+=popc(450,820,"BUKAN SEBAB LAWAN ARAH",RED,"#fff",42,S(I("Sentuh band")),t)}return h},
  (t,a,b)=>{const D=Q,bb=D.n,a0=bb-46,a1=S(I("Pergerakan besar"))+0.3,k0=48-a0;const k=t<a1?prog(t,a,S(I("volatility"))+0.2,k0):k0+prog(t,a1,E(I("tapi arahnya")),46-k0);
   const C=chart(D,k,{a:a0,b:bb,H:640,y0:110,lines:[...BBL(D),...KCL(D)]});let h="";
   const sq=t>=W(I("Bila Bollinger"),3);if(sq){let x1=null,x2=null;for(let i=a0;i<=Math.min(C.last,bb-1);i++){if(D.bu[i]<D.ku[i]&&D.bl[i]>D.kl[i]){if(x1==null)x1=C.X(i);x2=C.X(i)}}if(x1!=null)h+=`<rect x="${x1-C.cw/2}" y="110" width="${x2-x1+C.cw}" height="640" fill="${PU}" opacity="${0.16*ease((t-W(I("Bila Bollinger"),3))/0.4)}"/>`}
   h+=C.svg;if(sq)h+=popc(300,40,"SQUEEZE",PU,"#fff",56,W(I("Bila Bollinger"),3),t);
   if(t>=S(I("volatility")))h+=popc(450,820,"VOLATILITY RENDAH",PU,"#fff",48,S(I("volatility")),t);
   if(t>=S(I("tapi arahnya"))){const q=ease((t-S(I("tapi arahnya")))/0.3);h+=`<g opacity="${q}">`+arrow(760,330,-1,90,GOLD,1,10)+arrow(760,560,1,90,RED,1,10)+txt(760,470,"?","#fff",90)+`</g>`+popc(640,40,"ARAH?",CY,"#0F1B33",52,S(I("tapi arahnya")),t)}return h}
 ]};
