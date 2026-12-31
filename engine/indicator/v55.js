//@pre VIDEO 55: VOLUME (tick volume) (Grand Finale batch 3)
function setC(D,i,o,c,h,l){D.o[i]=o;D.c[i]=c;D.h[i]=h;D.l[i]=l;if(i+1<D.n)D.o[i+1]=c}
function mk(pts,seed,z=0.35){const c=[];let k=0;const n=pts[pts.length-1][0]+1;for(let i=0;i<n;i++){while(k<pts.length-2&&i>pts[k+1][0])k++;const [i0,v0]=pts[k],[i1,v1]=pts[k+1];c.push(lerp(v0,v1,cl((i-i0)/((i1-i0)||1)))+(rnd(i*5.1+seed)-0.5)*2*z)}return ohlc(c,seed)}
// tick volume = bilangan perubahan harga dalam candle: dianggar dari julat candle x aktiviti sesi
function tvol(D,act,seed){return D.c.map((_,i)=>Math.round((act[i]??1)*(40+120*(D.h[i]-D.l[i]))*(0.8+0.4*rnd(i*9.7+seed))))}
function lvl(C,v,col,q,lab,w=5){const y=C.Y(v);return `<line x1="0" x2="${900*q}" y1="${y}" y2="${y}" stroke="${col}" stroke-width="${w}" stroke-dasharray="14 10"/>`+(lab?txt(10,y-14,lab,col,34,"start",q):"")}
function vpanel(C,v,y0,H,col,title){return osc(C,0,{H,y0,range:[0,Math.max(...v.slice(C.a,C.b))*1.15],hist:v,histCol:col||((i)=>C&&i>=0?MUTE:MUTE),histOp:0.85,title:title||"TICK VOLUME",titleCol:MUTE})}
let H,Hv,A,Av,B,Bv,G,Gv,DV,DVv,SS,SSv;
const V={stamp:`<span style="font-size:150px;white-space:nowrap">PALSU!</span>`,title:"VOLUME",sub:"Cara betul baca",pill:"VOLUME CARA BETUL",cta:true,seed:true,qfin:true,q:"KOMEN: YA / TAK",
 cheat:["Volume gold di MT4/MT5 ialah tick volume: kira gerakan harga","Bukan duit masuk, tapi tetap tunjuk market aktif atau sunyi","Breakout dengan volume naik lebih meyakinkan","High baru tapi volume makin kecil: tenaga trend pudar","Banding dalam sesi sama. Asia memang lebih rendah dari London"],
 groups:[{p:[0,1]}],red:[[0,2],[1,5],[1,6]],
 stampT:()=>W(1,5),
 init(){H=mk([[0,100],[8,103],[16,100.5],[24,103.2],[28,101.8],[33,102]],3,0.28);{const o=H.c[28];setC(H,29,o,104.2,104.5,o-0.1)}{const o=H.c[29];setC(H,30,o,103.4,104.3,103.1)}{const o=H.c[30];setC(H,31,o,102.1,103.5,101.8)}{const o=H.c[31];setC(H,32,o,101.4,102.3,101.1)}
  Hv=tvol(H,H.c.map((_,i)=>i===29?0.25:1),3);Hv[29]=Math.min(Hv[29],60);
  A=mk([[0,100],[10,102],[20,101],[26,101.5],[34,106],[44,104.5]],5,0.3);Av=tvol(A,A.c.map((_,i)=>i<20?0.45:i<34?1.5:0.6),5);
  B=mk([[0,100],[6,103],[12,100.6],[16,103],[22,101],[23,101.2]],7,0.25);{const o=B.c[18];setC(B,19,o,104.6,104.9,o-0.1)}{const o=B.c[19];setC(B,20,o,105.4,105.8,104.3)}{const o=B.c[20];setC(B,21,o,106.1,106.4,105)}{const o=B.c[21];setC(B,22,o,106.8,107,105.8)}{const o=B.c[22];setC(B,23,o,107.4,107.7,106.5)}
  Bv=tvol(B,B.c.map((_,i)=>i>=19?2.4:0.8),7);
  G=mk([[0,100],[6,103],[12,100.6],[16,103],[22,101],[23,101.2]],9,0.25);{const o=G.c[18];setC(G,19,o,104.2,104.5,o-0.1)}{const o=G.c[19];setC(G,20,o,103.6,104.4,103.3)}{const o=G.c[20];setC(G,21,o,102.5,103.7,102.2)}{const o=G.c[21];setC(G,22,o,101.6,102.6,101.3)}{const o=G.c[22];setC(G,23,o,101,101.8,100.8)}
  Gv=tvol(G,G.c.map((_,i)=>i>=19?0.35:0.8),9);
  DV=mk([[0,100],[8,104],[12,102.6],[20,106],[24,104.8],[32,107],[35,106.2],[42,107.6]],11,0.25);DVv=tvol(DV,DV.c.map((_,i)=>i<9?1.9:i<21?1.3:i<33?0.8:0.45),11);
  SS=mk([[0,100],[16,100.8],[18,100.4],[22,102.5],[30,101.4],[36,104],[41,103.2]],13,0.18);SSv=tvol(SS,SS.c.map((_,i)=>i<18?0.45:1.7),13)},
 hits:()=>[W(0,2),S(1),W(1,5),S(I("volume gold")),S(I("bukan berapa")),S(I("tick volume tetap")),S(I("Breakout yang")),S(I("tapi volume")),S(I("Itu tanda")),S(I("Volume sesi"))],
 fl:()=>[[W(1,5),"#E0465A",.4],[S(I("Itu tanda")),"#E0465A",.25]],
 hook(t){const D=H,k=prog(t,0,S(1)+1.2,33);const C=chart(D,k,{a:0,b:33,H:440,y0:110});let h=lvl(C,103.6,RED,fade(t,0.1,0.4),"RESISTANCE")+C.svg;
  const vp=osc(C,k,{H:220,y0:600,range:[0,Math.max(...Hv)*1.15],hist:Hv.map((v,i)=>i<=C.last?v:null),histCol:i=>i===29?RED:MUTE,title:"VOLUME",titleCol:MUTE});h+=vp.svg;
  if(k>29.5){h+=popc(C.X(29)-120,C.Y(104.5)-30,"BREAKOUT",GOLD,"#0F1B33",42,0,t);h+=ring(C.X(29),vp.Y(Hv[29]),W(0,2),t,RED,100,0.6,8)+popc(C.X(29)-60,vp.Y(0)-130,"VOLUME LEMAH",RED,"#fff",40,W(0,2)+0.2,t)}
  if(t>=W(1,4))h+=xk(C.X(30)+70,C.Y(104.5)-60,W(1,4),t,0.7);return h},
 steps:[
  (t,a,b)=>{let h="";h+=popc(450,40,"MT4 / MT5",CY,"#0F1B33",56,a+0.1,t);const tv=S(I("volume gold"));
   if(t>=tv){h+=popc(450,140,"VOLUME GOLD = TICK VOLUME",GOLD,"#0F1B33",46,tv,t)}
   const kT=S(I("Dia kira"));if(t>=kT){const n=Math.min(9,Math.floor((t-kT)/0.22));const Y=v=>560-v*22;let pts=[];for(let j=0;j<=n;j++)pts.push([200+j*58,Y(5+3*Math.sin(j*1.7)+j*0.4)]);h+=poly(pts,GOLD,6,1,true);
    for(let j=1;j<=n;j++)h+=`<circle cx="${pts[j][0]}" cy="${pts[j][1]}" r="9" fill="${CY}"/>`;h+=`<g><rect x="300" y="600" width="300" height="130" rx="20" fill="rgba(5,8,15,.85)" stroke="${CY}" stroke-width="5"/>`+txt(450,645,"TICK",MUTE,32)+txt(450,712,"+"+n,CY,58)+`</g>`}
   const bT=S(I("bukan berapa"));if(t>=bT)h+=popc(450,800,"BUKAN DUIT MASUK",RED,"#fff",50,bT,t)+xk(720,800,W(I("bukan berapa"),3),t,0.6);return h},
  (t,a,b)=>{const D=A,k=prog(t,a,S(I("tick volume tetap"))+2,45);const C=chart(D,k,{a:0,b:45,H:420,y0:120});let h=C.svg;
   const vp=osc(C,k,{H:250,y0:580,range:[0,Math.max(...Av)*1.15],hist:Av.map((v,i)=>i<=C.last?v:null),histCol:i=>i>=20&&i<34?GOLD:MUTE,title:"TICK VOLUME",titleCol:MUTE});h+=vp.svg;
   const t1=W(I("tick volume tetap"),5);if(t>=t1)h+=`<rect x="${C.X(20)-C.cw/2}" y="580" width="${C.X(33)-C.X(20)+C.cw}" height="250" fill="${GOLD}" opacity=".12"/>`+popc(C.X(27),560,"AKTIF",GOLD,"#0F1B33",44,t1,t);
   const t2=W(I("tick volume tetap"),9);if(t>=t2)h+=popc(C.X(9),560,"SUNYI",MUTE,"#0F1B33",44,t2,t);
   h+=popc(450,40,"MASIH BERGUNA",CY,"#0F1B33",52,S(I("Walaupun")),t);return h},
  (t,a,b)=>{let h="";const half=(D,v,x0,col,ok,t0,lab)=>{const k=prog(t,t0,t0+2.2,24);const C=chart(D,k,{a:0,b:24,H:330,y0:150});const sx=0.48;let g=`<g transform="translate(${x0} 0) scale(${sx} 1)">`+lvl(C,103.6,RED,1,"",4)+C.svg;
     const vp=osc(C,k,{H:220,y0:520,range:[0,Math.max(...Bv,...Gv)*1.1],hist:v.map((q,i)=>i<=C.last?q:null),histCol:i=>i>=19?col:MUTE});g+=vp.svg+`</g>`;
     g+=popc(x0+216,90,lab,col,col===GOLD?"#0F1B33":"#fff",40,t0,t);if(k>23.5)g+=(ok?tick:xk)(x0+216,810,t0+2.3,t,0.8);return g};
   h+=half(B,Bv,0,GOLD,true,a+0.1,"VOLUME NAIK")+half(G,Gv,468,RED,false,W(I("Breakout yang"),8),"VOLUME LEMAH");
   h+=popc(450,30,"LEBIH MEYAKINKAN",GOLD,"#0F1B33",50,W(I("Breakout yang"),6),t);return h},
  (t,a,b)=>{const D=DV,k=prog(t,a,S(I("tapi volume"))+0.8,43);const C=chart(D,k,{a:0,b:43,H:420,y0:120});let h=C.svg;
   const vp=osc(C,k,{H:250,y0:580,range:[0,Math.max(...DVv)*1.15],hist:DVv.map((v,i)=>i<=C.last?v:null),histCol:()=>MUTE,title:"TICK VOLUME",titleCol:MUTE});h+=vp.svg;
   const hs=[hiIdx(D,0,12),hiIdx(D,13,26),hiIdx(D,27,43)],t1=S(I("Harga buat"));if(t>=t1){h+=poly(hs.map(i=>[C.X(i),C.Y(D.h[i])-20]),GOLD,6,cl((t-t1)/0.6));hs.forEach(i=>h+=dot(C.X(i),C.Y(D.h[i])-20,GOLD,t1,t))}
   const vs=[3,15,32],t2=S(I("tapi volume"));if(t>=t2){h+=poly(vs.map(i=>[C.X(i),vp.Y(DVv[i])-10]),RED,6,cl((t-t2)/0.6));h+=popc(450,550,"VOLUME MAKIN KECIL",RED,"#fff",40,W(I("tapi volume"),2),t)}
   h+=popc(450,40,"HIGH BARU",GOLD,"#0F1B33",50,t1+0.2,t);const t3=S(I("Itu tanda"));if(t>=t3)h+=popc(450,40,"TENAGA TREND PUDAR",RED,"#fff",54,t3,t);return h},
  (t,a,b)=>{const D=SS,k=prog(t,a,S(I("Volume sesi")),41);const C=chart(D,k,{a:0,b:41,H:400,y0:140});let h=C.svg;
   const vp=osc(C,k,{H:250,y0:580,range:[0,Math.max(...SSv)*1.15],hist:SSv.map((v,i)=>i<=C.last?v:null),histCol:i=>i<18?CY:GOLD,title:"TICK VOLUME",titleCol:MUTE});h+=vp.svg;
   const sT=S(I("Volume sesi"));const q=fade(t,sT,0.4);h+=`<rect x="0" y="120" width="${C.X(17)+C.cw/2}" height="710" fill="${CY}" opacity="${0.08*q}"/><line x1="${C.X(17)+C.cw/2}" x2="${C.X(17)+C.cw/2}" y1="120" y2="830" stroke="${MUTE}" stroke-width="3" stroke-dasharray="8 8" opacity="${q}"/>`;
   h+=popc(C.X(8),100,"ASIA",CY,"#0F1B33",42,sT+0.2,t)+popc(C.X(30),100,"LONDON",GOLD,"#0F1B33",42,W(I("Volume sesi"),7),t);
   h+=t<sT?popc(450,30,"BANDING DALAM SESI SAMA",CY,"#0F1B33",46,S(I("dalam sesi")),t):popc(450,30,"ASIA MEMANG LEBIH RENDAH",CY,"#0F1B33",46,sT,t);return h}
 ]};
