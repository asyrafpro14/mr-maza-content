//@pre VIDEO 37: PARABOLIC SAR (Grand Finale batch 2, #21)
// Parabolic SAR Wilder: AF mula 0.02, +0.02 setiap extreme baru, maks 0.20. SAR tak boleh masuk julat 2 candle sebelum.
function psar(D,st=0.02,mx=0.2){const N=D.n,s=Array(N).fill(null),up=Array(N).fill(null),af=Array(N).fill(null);let bull=D.c[1]>=D.c[0],ep=bull?D.h[0]:D.l[0],sar=bull?D.l[0]:D.h[0],a=st;
 for(let i=1;i<N;i++){let ns=sar+a*(ep-sar);
  if(bull){ns=Math.min(ns,D.l[i-1],D.l[Math.max(0,i-2)]);if(D.l[i]<ns){bull=false;ns=ep;ep=D.l[i];a=st}else if(D.h[i]>ep){ep=D.h[i];a=Math.min(mx,a+st)}}
  else{ns=Math.max(ns,D.h[i-1],D.h[Math.max(0,i-2)]);if(D.h[i]>ns){bull=true;ns=ep;ep=D.h[i];a=st}else if(D.l[i]<ep){ep=D.l[i];a=Math.min(mx,a+st)}}
  s[i]=ns;up[i]=bull;af[i]=a;sar=ns}D.sar=s;D.up=up;D.af=af;return D}
// chart + titik SAR (fit termasuk titik)
function SC(D,k,o={}){const b=o.b??D.n,a=o.a??b-46;return chart(D,k,{H:700,y0:100,extra:D.sar.slice(a,b).filter(v=>v!=null),...o})}
function sdots(C,D,r=7){let g="";for(let i=C.a;i<Math.min(C.last,C.b);i++){if(D.sar[i]==null)continue;const col=D.up[i]?GOLD:RED;g+=`<circle cx="${C.X(i).toFixed(1)}" cy="${C.Y(D.sar[i]).toFixed(1)}" r="${r}" fill="${col}" stroke="#05080F" stroke-width="2"/>`}return g}
function flips(D,a,b){const r=[];for(let i=Math.max(a,1);i<b;i++)if(D.up[i]!==D.up[i-1]&&D.up[i-1]!=null)r.push(i);return r}
let H,U,Dn,A,T,R,F,FE;
const V={stamp:"TUNGGU DULU",title:"PARABOLIC SAR",sub:"Cara betul guna",pill:"PARABOLIC SAR CARA BETUL",cta:true,seed:true,qfin:true,q:"KOMEN: YA / TAK",
 cheat:["Titik bawah harga tanda uptrend. Titik atas tanda downtrend","Trend sambung: AF naik dari 0.02 hingga maksimum 0.20, titik makin rapat","Ramai trader guna titik SAR sebagai trailing stop","Market sideways: titik asyik tukar tempat, signal palsu berulang","Tapis dulu dengan ADX atau EMA sebelum percaya satu titik"],
 groups:[{p:[0,1]}],red:[[0,4],[1,0],[1,1]],
 stampT:()=>W(1,0),
 init(){H=psar(wave(80,i=>i<62?100+0.45*i:i<66?127.9-1.7*(i-62):121.1+0.75*(i-66),3,0.3));
  U=psar(wave(80,i=>i<36?110-0.3*i:99.2+0.5*(i-36),5,0.35));Dn=psar(wave(80,i=>i<36?100+0.3*i:110.8-0.5*(i-36),7,0.35));
  A=psar(wave(80,i=>i<38?120-0.4*i:104.8+0.012*(i-38)*(i-38)+0.25*(i-38),9,0.25));
  T=psar(wave(80,i=>i<34?110-0.3*i:99.8+0.55*(i-34)+1.2*Math.sin((i-34)/2.2),13,0.3));
  R=psar(wave(80,i=>i<30?100+0.3*i:109+3.2*Math.sin((i-30)/2.3),11,0.5));
  F=psar(wave(80,i=>130-0.4*i+3.2*Math.sin(i/2.6),15,0.4));FE=ema(F.c,30)},
 hits:()=>[W(0,4),W(1,0),S(I("Parabolic SAR dicipta")),S(I("Titik bawah")),S(I("Titik atas")),S(I("Bila trend")),S(I("dari kosong")),S(I("sampai maksimum")),S(I("Ramai trader")),S(I("Dalam market")),S(I("Itu signal")),S(I("Gabungkan")),S(I("sebelum percaya"))],
 fl:()=>[[W(1,0),"#E0465A",.4],[S(I("Itu signal")),"#E0465A",.25]],
 hook(t){const D=H,b=D.n,a=b-34,fi=63,sT=W(0,3),rT=W(0,4),gT=W(1,0);const k=t<gT?prog(t,0,sT,fi-a+1):fi-a+1+prog(t,gT,S(2)-0.15,b-fi-1);
  const C=SC(D,k,{a,H:700,y0:40});let h=C.svg+sdots(C,D,8);const fx=C.X(fi),fy=C.Y(D.sar[fi]);
  if(t>=rT){h+=ring(fx,fy,rT,t,RED,110,0.6,10)+`<circle cx="${fx}" cy="${fy}" r="16" fill="none" stroke="${RED}" stroke-width="5"/>`+popc(fx-60,fy-90,"REVERSE?",RED,"#fff",48,rT,t);if(t>=W(1,1))h+=xk(fx+90,fy-90,W(1,1),t,0.6)}
  if(t>=gT+0.5){const bi=flips(D,fi+1,b)[0];if(bi<C.last){const bt=gT+0.5;h+=ring(C.X(bi),C.Y(D.sar[bi]),bt,t,GOLD,90,0.5,8)+popc(700,690,"TREND SAMBUNG",GOLD,"#0F1B33",44,bt,t)}}
  return h},
 steps:[
  (t,a,b)=>{const up=t<S(I("Titik atas"));const D=up?U:Dn,a0=up?a:S(I("Titik atas")),a1=up?S(I("Titik atas")):E(I("Titik atas"));const k=prog(t,a0,a1,46);const C=SC(D,k);let h=C.svg+sdots(C,D);
   h+=popc(450,30,"WELLES WILDER, 1978",CY,"#0F1B33",50,W(I("Parabolic SAR dicipta"),3),t);
   if(up&&t>=S(I("Titik bawah")))h+=popc(450,850,"TITIK BAWAH = UPTREND",GOLD,"#0F1B33",50,S(I("Titik bawah")),t);
   if(!up)h+=popc(450,850,"TITIK ATAS = DOWNTREND",RED,"#fff",50,a0+0.1,t);return h},
  (t,a,b)=>{const D=A,a1=E(I("sampai maksimum"));const k=prog(t,a,a1,46);const C=SC(D,k,{H:400,y0:90});
   const O=osc(C,k,{y0:540,H:300,range:[0,0.27],lines:[{arr:D.af,col:CY,w:6,glow:true}],levels:[{v:0.02,col:MUTE},{v:0.2,col:GOLD}],title:"FAKTOR PECUTAN (AF)",titleCol:CY});let h=C.svg+sdots(C,D)+O.svg;
   h+=popc(450,30,"TREND SAMBUNG",GOLD,"#0F1B33",52,S(I("Bila trend")),t);
   const gap=(i,lab,t0)=>{if(t<t0||i>=C.last)return"";const x=C.X(i),y1=C.Y(D.l[i]),y2=C.Y(D.sar[i]),q=fade(t,t0,0.4);return `<line x1="${x}" x2="${x}" y1="${y1}" y2="${y2}" stroke="#fff" stroke-width="5" opacity="${q}"/><line x1="${x-14}" x2="${x+14}" y1="${y1}" y2="${y1}" stroke="#fff" stroke-width="5" opacity="${q}"/><line x1="${x-14}" x2="${x+14}" y1="${y2}" y2="${y2}" stroke="#fff" stroke-width="5" opacity="${q}"/>`+txt(x,y2+50,lab,"#fff",34,"middle",q)};
   const fl=flips(D,D.n-46,D.n)[0];h+=gap(fl+3,"JAUH",S(I("titik makin")))+gap(D.n-6,"RAPAT",W(I("titik makin"),2));
   if(t>=S(I("dari kosong")))h+=popc(130,O.Y(0.02)-30,"0.02",MUTE,"#0F1B33",40,S(I("dari kosong")),t);
   if(t>=S(I("sampai maksimum")))h+=popc(160,O.Y(0.2)+45,"MAKS 0.20",GOLD,"#0F1B33",40,S(I("sampai maksimum")),t);return h},
  (t,a,b)=>{const D=T,a1=E(I("Titik bergerak"));const k=prog(t,a,a1,46);const C=SC(D,k);let h=C.svg;
   const fl=flips(D,D.n-46,D.n)[0]??D.n-46;let p=[];for(let i=fl;i<Math.min(C.last,C.b);i++)p.push([C.X(i),C.Y(D.sar[i])]);if(p.length>1&&t>=W(I("Ramai trader"),5))h+=poly(p,RED,4,1,false,"10 8");
   h+=sdots(C,D);if(p.length&&t>=W(I("Ramai trader"),5)){const [x,y]=p[p.length-1];h+=chip(x,y+50,"SL",RED,"#fff",34)}
   h+=popc(450,30,"TRAILING STOP",RED,"#fff",54,W(I("Ramai trader"),5),t);
   if(t>=S(I("Titik bergerak")))h+=popc(450,850,"BERGERAK IKUT HARGA",GOLD,"#0F1B33",48,S(I("Titik bergerak")),t);return h},
  (t,a,b)=>{const D=R,a1=E(I("titik asyik"));const k=prog(t,a,a1,46);const C=SC(D,k,{y0:150,H:600});let h="";
   const top=Math.max(...D.h.slice(C.a,C.b)),bot=Math.min(...D.l.slice(C.a,C.b));h+=band(C.Y(top),C.Y(bot),MUTE,fade(t,S(I("Dalam market")),0.5),0.08);h+=C.svg+sdots(C,D);
   flips(D,C.a,C.b).forEach(i=>{if(i>=C.last)return;const at=Math.max(tAt(i,C,a,a1),S(I("titik asyik")));if(t>=at)h+=xk(C.X(i),D.up[i]?C.Y(D.sar[i])+42:C.Y(D.sar[i])-42,at,t,0.4)});
   h+=popc(450,30,"MARKET SIDEWAYS",MUTE,"#0F1B33",54,S(I("Dalam market"))+0.2,t);if(t>=S(I("Itu signal")))h+=popc(450,850,"SIGNAL PALSU BERULANG",RED,"#fff",48,S(I("Itu signal")),t);return h},
  (t,a,b)=>{const D=F,a1=E(I("sebelum percaya"));const k=prog(t,a,a1,46);const C=SC(D,k,{y0:150,H:600,lines:t>=S(I("contohnya"))?[{arr:FE,col:CY,w:6,glow:true}]:[],linesFull:false});let h=C.svg+sdots(C,D);
   h+=popc(450,30,"PENAPIS TREND DULU",GOLD,"#0F1B33",52,S(I("Gabungkan"))+0.2,t);
   if(t>=S(I("contohnya"))){const li=C.a+9;h+=popc(C.X(li),C.Y(FE[li])-55,"EMA",CY,"#0F1B33",38,S(I("contohnya"))+0.2,t)}
   if(t>=S(I("sebelum percaya")))flips(D,C.a,C.b).forEach((i,n)=>{if(i>=C.last)return;const at=S(I("sebelum percaya"))+0.12*n,y=D.up[i]?C.Y(D.sar[i])+45:C.Y(D.sar[i])-45;h+=D.up[i]?xk(C.X(i),y,at,t,0.45):tick(C.X(i),y,at,t,0.45)});
   if(t>=S(I("sebelum percaya")))h+=popc(450,850,"IKUT ARAH EMA",GOLD,"#0F1B33",50,S(I("sebelum percaya"))+0.5,t);return h}
 ]};
