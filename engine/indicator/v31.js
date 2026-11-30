//@pre VIDEO 31: ADX (Grand Finale batch 1, #17)
function adx(D,n=14){const N=D.n,tr=[0],pdm=[0],ndm=[0];for(let i=1;i<N;i++){const up=D.h[i]-D.h[i-1],dn=D.l[i-1]-D.l[i];pdm.push(up>dn&&up>0?up:0);ndm.push(dn>up&&dn>0?dn:0);tr.push(Math.max(D.h[i]-D.l[i],Math.abs(D.h[i]-D.c[i-1]),Math.abs(D.l[i]-D.c[i-1])))}
 const ws=a=>{const r=Array(N).fill(null);let s=0;for(let i=1;i<N;i++){if(i<=n){s+=a[i];if(i===n)r[i]=s}else{s=s-s/n+a[i];r[i]=s}}return r};
 const T=ws(tr),Pp=ws(pdm),Nn=ws(ndm);const pdi=T.map((v,i)=>v?100*Pp[i]/v:null),ndi=T.map((v,i)=>v?100*Nn[i]/v:null);const dx=pdi.map((v,i)=>v==null?null:100*Math.abs(v-ndi[i])/((v+ndi[i])||1));
 const ad=Array(N).fill(null);let c=0,s=0;for(let i=0;i<N;i++){if(dx[i]==null)continue;c++;if(c<n)s+=dx[i];else if(c===n){s+=dx[i];ad[i]=s/n}else ad[i]=(ad[i-1]*(n-1)+dx[i])/n}
 D.adx=ad;D.pdi=pdi;D.ndi=ndi;return D}
const AO=(C,k,D,o={})=>osc(C,k,{y0:520,H:300,range:[0,70],lines:[{arr:D.adx,col:"#fff",w:7,glow:true}],levels:[{v:25,col:GOLD,label:"25"},{v:20,col:MUTE,label:"20"}],title:"ADX 14",...o});
const DIL=D=>[{arr:D.pdi,col:GOLD,w:5},{arr:D.ndi,col:RED,w:5}];
let H,U,Dn,R,UD;
const V={stamp:"SALAH STRATEGI!",title:"ADX",sub:"Cara betul guna",pill:"ADX CARA BETUL",cta:true,seed:true,qfin:true,q:"KOMEN: YA / TAK",
 cheat:["ADX ukur KEKUATAN trend, bukan arah. Skala 0 hingga 100","Arah: DI+ atas DI- tekanan naik. Sebaliknya tekanan turun","Ramai anggap ADX atas 25 trend kuat, bawah 20 lemah atau range","ADX naik = trend makin kuat, naik atau turun","ADX rendah: strategi range. ADX tinggi: jangan lawan arah"],
 groups:[{p:[0,1]}],red:[[0,1],[0,6],[1,4]],
 stampT:()=>W(1,4),
 init(){const tr=(n,s0,dr,seed,amp=3)=>wave(n,i=>i<s0?100+amp*Math.sin(i/3.1):100+dr*(i-s0)+2.6*Math.sin((i-s0)/2.4),seed,0.9);
  H=adx(tr(80,40,0.6,3,3.2));U=adx(tr(80,30,0.55,5));Dn=adx(tr(80,30,-0.55,7));R=adx(wave(80,i=>100+4*Math.sin(i/3.3),9,0.9));UD=adx(tr(80,44,-0.6,11,3.5))},
 hits:()=>[W(0,1),W(1,4),S(I("ADX ukur")),S(I("bukan arah")),S(I("DI positif")),S(I("Sebaliknya")),S(I("Ramai trader")),S(I("Bawah dua")),S(I("ADX naik")),S(I("Bila ADX")),S(I("Bila tinggi"))],
 fl:()=>[[W(1,4),"#E0465A",.4],[S(I("Bila tinggi")),"#E0465A",.25]],
 hook(t){const D=H,b=D.n,a=b-46,ri=a+18;const sT=W(0,6),eT=W(1,4);const k=t<sT?prog(t,0,sT,ri-a+1):ri-a+1+prog(t,sT+0.2,eT,b-ri-1);
  const C=chart(D,k,{a,b,H:430});const O=AO(C,k,D);let h="";const top=Math.max(...D.h.slice(a,a+14)),bot=Math.min(...D.l.slice(a,a+14));
  if(t>=W(0,1)){const q=fade(t,W(0,1),0.4);h+=`<rect x="0" y="${C.Y(top)}" width="${C.X(ri)}" height="${C.Y(bot)-C.Y(top)}" fill="${CY}" opacity="${0.12*q}" stroke="${CY}" stroke-width="3" stroke-dasharray="10 8"/>`+txt(16,C.Y(top)-14,"RANGE?",CY,38,"start",q)}
  h+=C.svg+O.svg;if(t>=sT){const ey=C.Y(D.c[ri]);h+=`<line x1="${C.X(ri)}" x2="900" y1="${ey}" y2="${ey}" stroke="${RED}" stroke-width="4" stroke-dasharray="12 8"/>`+popc(C.X(ri)+30,ey+70,"SELL ATAS RANGE?",RED,"#fff",40,sT,t)}
  if(t>=S(1))h+=popc(640,C.head[1]+80,"TREND KUAT",GOLD,"#0F1B33",44,S(1)+0.2,t);if(t>=eT)h+=burst(C.head[0],C.head[1],eT,t,24,RED,360,10,1);return h},
 steps:[
  (t,a,b)=>{const up=t<S(I("bukan arah"))+0.6;const D=up?U:Dn,a0=up?a:S(I("bukan arah"))+0.6,a1=up?S(I("bukan arah"))+0.6:E(I("Nilainya"));const k=prog(t,a0,a1,46);const C=chart(D,k,{H:430});const O=AO(C,k,D,{range:[0,100],levels:[]});let h=C.svg+O.svg;
   h+=popc(450,30,"KEKUATAN, BUKAN ARAH",GOLD,"#0F1B33",52,W(I("ADX ukur"),1),t);if(!up)h+=popc(700,O.Y(80),"ADX TETAP NAIK",CY,"#0F1B33",40,a0+0.5,t);
   if(t>=S(I("Nilainya"))){h+=popc(70,O.Y(0)-20,"0",CY,"#0F1B33",50,W(I("Nilainya"),2),t)+popc(90,O.Y(100)+40,"100",CY,"#0F1B33",50,W(I("Nilainya"),4),t)}return h},
  (t,a,b)=>{const up=t<S(I("Sebaliknya"));const D=up?U:Dn,a0=up?a:S(I("Sebaliknya")),a1=up?E(I("tekanan naik")):E(I("tekanan turun"));const k=prog(t,a0,a1,46);const C=chart(D,k,{H:430});
   const O=osc(C,k,{y0:520,H:300,range:[0,60],lines:DIL(D),title:"DI+ / DI-"});let h=C.svg+O.svg;
   if(t>=S(I("DI positif")))h+=txt(880,560,"DI+",GOLD,44,"end",fade(t,S(I("DI positif"))))+txt(880,610,"DI-",RED,44,"end",fade(t,W(I("DI positif"),3)));
   if(up&&t>=S(I("tekanan naik")))h+=popc(450,30,"TEKANAN NAIK",GOLD,"#0F1B33",56,S(I("tekanan naik")),t);if(!up&&t>=S(I("tekanan turun")))h+=popc(450,30,"TEKANAN TURUN",RED,"#fff",56,S(I("tekanan turun")),t);return h},
  (t,a,b)=>{const D=UD,a1=E(I("trend lemah"));const k=prog(t,a,a1,46);const C=chart(D,k,{H:430});const z1=t>=W(I("Ramai trader"),4),z2=t>=S(I("Bawah dua"));
   const O=AO(C,k,D,{zones:[...(z1?[[25,70,GOLD,0.18]]:[]),...(z2?[[0,20,MUTE,0.2]]:[])]});let h=C.svg+O.svg;
   if(z1)h+=popc(250,O.Y(45),"ATAS 25: TREND KUAT",GOLD,"#0F1B33",38,W(I("Ramai trader"),5),t);if(z2)h+=popc(250,O.Y(10),"BAWAH 20: LEMAH / RANGE",MUTE,"#0F1B33",36,S(I("Bawah dua")),t);
   h+=popc(450,30,"RAMAI GUNA 25 DAN 20",CY,"#0F1B33",50,a+0.2,t);return h},
  (t,a,b)=>{const D=Dn,a1=E(I("tak kira"));const k=prog(t,a,a1,46);const C=chart(D,k,{H:430});const O=AO(C,k,D);let h=C.svg+O.svg;
   if(t>=W(I("ADX naik"),1)){h+=arrow(820,O.Y(40),-1,80,"#fff",fade(t,W(I("ADX naik"),1)),9)+popc(450,30,"ADX NAIK",CY,"#0F1B33",56,W(I("ADX naik"),1),t)}
   if(t>=S(I("tak kira")))h+=popc(640,C.head[1]-80,"HARGA TURUN PUN",RED,"#fff",42,S(I("tak kira")),t)+arrow(C.head[0]-20,C.head[1]-30,1,50,RED,fade(t,S(I("tak kira"))),8);return h},
  (t,a,b)=>{const lo=t<S(I("Bila tinggi"));const D=lo?R:U,a0=lo?a:S(I("Bila tinggi")),a1=lo?E(I("strategi range")):E(I("jangan lawan"));const k=prog(t,a0,a1,46);const C=chart(D,k,{H:430});const O=AO(C,k,D);let h=C.svg+O.svg;
   if(lo){h+=popc(450,30,"ADX RENDAH",MUTE,"#0F1B33",56,S(I("Bila ADX")),t);if(t>=S(I("strategi range"))){const top=Math.max(...D.h.slice(C.a,C.b)),bot=Math.min(...D.l.slice(C.a,C.b));h+=band(C.Y(top),C.Y(bot),CY,fade(t,S(I("strategi range")),0.5),0.12)+popc(450,470,"STRATEGI RANGE",CY,"#0F1B33",46,S(I("strategi range")),t)}}
   else{h+=popc(450,30,"ADX TINGGI",GOLD,"#0F1B33",56,a0,t);if(t>=S(I("jangan lawan")))h+=popc(450,470,"JANGAN LAWAN ARAH",RED,"#fff",48,S(I("jangan lawan")),t)}return h}
 ]};
