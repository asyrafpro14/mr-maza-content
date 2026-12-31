//@pre VIDEO 50: FLAG DAN PENNANT (Grand Finale batch 2, #24; dirender batch 4)
// saluran rehat: fl = flag (selari, condong turun), pn = pennant (menumpu), dp = rehat dalam (makan tiang), ff = flag gagal (pecah bawah)
const CH={fl:[i=>110.3-0.28*(i-15),i=>108.5-0.28*(i-15),10],ff:[i=>110.3-0.28*(i-15),i=>108.5-0.28*(i-15),10],pn:[i=>110.4-0.12*(i-15),i=>107.4+0.08*(i-15),11],dp:[i=>110.3-0.6*(i-15),i=>108.1-0.6*(i-15),10]};
function gen(kind,seed){const [up,lo,N]=CH[kind],c=[];for(let i=0;i<10;i++)c.push(100+(rnd(i*3.3+seed)-0.5)*0.8);[101.6,103.4,105.2,107,108.6,110].forEach(v=>c.push(v));
  for(let j=0;j<N;j++){const i=16+j;c.push(j%4<2?lo(i)+0.3+rnd(i+seed)*0.2:up(i)-0.3-rnd(i*2+seed)*0.2)}
  const e=16+N-1,n=kind==="dp"?e+1:34;let v=c[c.length-1];
  for(let i=e+1;i<n;i++){v+=kind==="ff"?-0.75-rnd(i)*0.3:i===e+1?(up(e)+1.1-v):0.7+rnd(i)*0.4;c.push(v)}
  const D=ohlc(c,seed);for(let i=16;i<=e;i++){D.h[i]=Math.min(D.h[i],up(i)+0.05);D.l[i]=Math.max(D.l[i],lo(i)-0.05);D.h[i]=Math.max(D.h[i],D.o[i],D.c[i]);D.l[i]=Math.min(D.l[i],D.o[i],D.c[i])}
  D.e=e;D.kind=kind;return D}
function chan(C,D,q,col=CY){if(q<=0)return"";const [up,lo]=CH[D.kind],i0=15.6,i1=i0+(D.e+0.5-i0)*q,X=i=>(i-C.a+0.5)*C.cw;
  return `<line x1="${X(i0)}" y1="${C.Y(up(i0))}" x2="${X(i1)}" y2="${C.Y(up(i1))}" stroke="${col}" stroke-width="6" stroke-linecap="round" filter="url(#gw)"/><line x1="${X(i0)}" y1="${C.Y(lo(i0))}" x2="${X(i1)}" y2="${C.Y(lo(i1))}" stroke="${col}" stroke-width="6" stroke-linecap="round" filter="url(#gw)"/>`}
function pole(C,D,t0,t,lab=true){if(t<t0)return"";const x=C.X(15)+C.cw*0.9,y1=C.Y(D.l[10]),y2=C.Y(D.h[15]),q=ease((t-t0)/0.5);
  return `<line x1="${x}" x2="${x}" y1="${y1}" y2="${lerp(y1,y2,q)}" stroke="${GOLD}" stroke-width="12" stroke-linecap="round" filter="url(#gw)"/>`+(lab?popc(x+110,(y1+y2)/2,"TIANG",GOLD,"#0F1B33",44,t0+0.2,t):"")}
let FG,PN,DP,FF;
const V={stamp:`<span style="font-size:150px;white-space:nowrap">SAMBUNG!</span>`,title:"FLAG &amp;<br>PENNANT",sub:"Cara betul baca",pill:"FLAG DAN PENNANT",cta:true,seed:true,qfin:true,q:"KOMEN: FLAG / PENNANT",
 cheat:["Tiang: gerakan laju, hampir lurus, dalam masa singkat","Flag: saluran kecil condong lawan tiang. Pennant: segi tiga kecil","Rehat sihat pendek, tak makan sebahagian besar tiang","Siap bila candle tutup di luar saluran, ikut arah tiang","Pecah lawan arah tiang: pattern gagal. Terima, jangan paksa"],
 groups:[{p:[0],until:1},{p:[1,2]}],red:[[1,2],[2,2]],
 stampT:()=>W(2,2),
 init(){FG=gen("fl",3);PN=gen("pn",5);DP=gen("dp",7);FF=gen("ff",9)},
 hits:()=>[S(1),W(2,2),S(I("Mula dengan")),S(I("Pergerakan")),S(I("Lepas tu")),S(I("Flag nampak")),S(I("Pennant nampak")),S(I("Rehat yang")),S(I("dan tak makan")),S(I("Pattern dikira")),S(I("ikut arah")),S(I("Bukan masa")),S(I("Kalau harga")),S(I("pattern gagal")),S(I("Terima"))],
 fl:()=>[[W(2,2),"#E7CE7C",.35],[S(I("pattern gagal")),"#E0465A",.3]],
 hook(t){const sT=S(2),k=t<sT?prog(t,0,S(1)+0.4,26):26+prog(t,sT,sT+1.2,8);const C=chart(FG,k,{a:0,b:34,H:700,y0:60});let h=C.svg+chan(C,FG,fade(t,S(1)-0.6,0.6),MUTE);
  if(t>=S(1)&&t<sT+0.3)h+=popc(C.X(22),C.Y(FG.l[22])+130,"REVERSAL?",RED,"#fff",50,W(1,2),t,-4);
  if(t>=sT){h+=popc(C.X(29)-40,C.Y(FG.h[33])-30,"SAMBUNG",GOLD,"#0F1B33",52,W(2,2),t);h+=burst(C.X(27),C.Y(FG.h[27]),W(2,2),t,20,GOLD,300,9,0.9)}return h},
 steps:[
  (t,a,b)=>{const k=prog(t,a,S(I("Pergerakan"))+0.8,16);const C=chart(FG,k,{a:0,b:26,H:640,y0:140});let h=C.svg+pole(C,FG,W(I("Mula dengan"),2),t);
   const pT=S(I("Pergerakan"));h+=popc(450,40,"MULA DENGAN TIANG",GOLD,"#0F1B33",52,a+0.1,t)+popc(260,C.Y(103),"LAJU + LURUS",CY,"#0F1B33",42,W(I("Pergerakan"),2),t)+popc(260,C.Y(103)+80,"MASA SINGKAT",CY,"#0F1B33",42,W(I("Pergerakan"),6),t);return h},
  (t,a,b)=>{const pT=S(I("Pennant nampak"));let h="";
   if(t<pT){const k=16+prog(t,S(I("Lepas tu")),S(I("Flag nampak"))+0.6,10);const C=chart(FG,k,{a:0,b:34,H:640,y0:140});h+=C.svg+pole(C,FG,a,t,false);
    const fT=S(I("Flag nampak"));h+=chan(C,FG,fade(t,W(I("Flag nampak"),4),0.8));h+=popc(450,40,"HARGA REHAT",CY,"#0F1B33",52,a+0.1,t);
    if(t>=fT){h+=popc(C.X(21),C.Y(CH.fl[0](21))-90,"FLAG",CY,"#0F1B33",52,fT,t);h+=popc(C.X(21)+40,C.Y(CH.fl[1](25))+120,"CONDONG LAWAN TIANG",RED,"#fff",38,W(I("Flag nampak"),7),t)}}
   else{const C=chart(PN,28,{a:0,b:34,H:640,y0:140});h+=C.svg+pole(C,PN,pT,t,false)+chan(C,PN,fade(t,pT+0.2,0.8),PU);h+=popc(C.X(22),C.Y(CH.pn[0](22))-90,"PENNANT",PU,"#0F1B33",52,pT+0.1,t)+popc(450,40,"SEGI TIGA KECIL",PU,"#0F1B33",52,W(I("Pennant nampak"),3),t)}
   return h},
  (t,a,b)=>{let h="";const half=(D,x0,col,ok,t0,lab)=>{if(t<t0)return"";const C=chart(D,26,{a:0,b:26,H:520,y0:220});let g=`<g transform="translate(${x0} 0) scale(0.48 1)">`+C.svg+chan(C,D,1,col)+pole(C,D,t0,t,false)+`</g>`;
     return g+popc(x0+216,170,lab,col,col===RED?"#fff":"#0F1B33",38,t0+0.1,t)+(ok?tick:xk)(x0+216,820,t0+0.5,t,0.8)};
   h+=half(FG,0,CY,true,a+0.1,"PENDEK")+half(DP,468,RED,false,S(I("dan tak makan")),"MAKAN TIANG");
   h+=popc(450,40,"REHAT SIHAT = PENDEK",GOLD,"#0F1B33",48,W(I("Rehat yang"),3),t);return h},
  (t,a,b)=>{const k=26+prog(t,W(I("Pattern dikira"),3),S(I("ikut arah"))+0.6,2);const C=chart(FG,k,{a:0,b:34,H:640,y0:140});let h=C.svg+chan(C,FG,1);
   const oT=W(I("Pattern dikira"),5);if(t>=oT&&C.last>=26)h+=ring(C.X(26),C.Y(FG.c[26]),oT,t,GOLD,110,0.6,8)+popc(C.X(26)-120,C.Y(FG.h[27])-90,"TUTUP DI LUAR",GOLD,"#0F1B33",42,oT+0.1,t)+tick(C.X(27)+70,C.Y(FG.c[27]),S(I("ikut arah"))+0.2,t,0.7);
   const bT=S(I("Bukan masa"));if(t>=bT){const i=21;h+=ring(C.X(i),C.Y(FG.c[i]),bT,t,RED,90,0.6,8)+xk(C.X(i),C.Y(CH.fl[1](i))+90,W(I("Bukan masa"),3),t,0.7)+popc(C.X(i),C.Y(CH.fl[1](i))+190,"MASIH REHAT",RED,"#fff",40,bT+0.1,t)}
   h+=popc(450,40,"PATTERN SIAP BILA",GOLD,"#0F1B33",50,a+0.1,t);return h},
  (t,a,b)=>{const k=26+prog(t,W(I("Kalau harga"),2),S(I("pattern gagal"))+0.4,8);const C=chart(FF,k,{a:0,b:34,H:640,y0:140});let h=C.svg+chan(C,FF,1,MUTE)+pole(C,FF,a,t,false);
   h+=popc(450,40,"PECAH LAWAN ARAH TIANG",RED,"#fff",46,W(I("Kalau harga"),3),t);const gT=S(I("pattern gagal"));if(t>=gT)h+=xk(C.X(30),C.Y(FF.c[30])-110,gT,t,0.9)+popc(450,120,"PATTERN GAGAL",RED,"#fff",46,gT+0.1,t);
   h+=popc(450,830,"TERIMA, JANGAN PAKSA",GOLD,"#0F1B33",48,S(I("Terima")),t);return h}
 ]};
