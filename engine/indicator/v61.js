//@pre VIDEO 61: HEIKIN ASHI (batch 4)
function mk(pts,seed,z=0.35){const c=[];let k=0;const n=pts[pts.length-1][0]+1;for(let i=0;i<n;i++){while(k<pts.length-2&&i>pts[k+1][0])k++;const [i0,v0]=pts[k],[i1,v1]=pts[k+1];c.push(lerp(v0,v1,cl((i-i0)/((i1-i0)||1)))+(rnd(i*5.1+seed)-0.5)*2*z)}return ohlc(c,seed)}
// Heikin Ashi sebenar: close = (O+H+L+C)/4, open = (HA open + HA close sebelum)/2, high/low = max/min(high/low, HA open, HA close)
function heikin(D){const o=[],c=[],h=[],l=[];for(let i=0;i<D.n;i++){const cc=(D.o[i]+D.h[i]+D.l[i]+D.c[i])/4,oo=i?(o[i-1]+c[i-1])/2:(D.o[0]+D.c[0])/2;o.push(oo);c.push(cc);h.push(Math.max(D.h[i],oo,cc));l.push(Math.min(D.l[i],oo,cc))}return{o,c,h,l,n:D.n}}
function lvl(C,v,col,q,lab,w=5,y0=0,y1=900){const y=C.Y(v);return `<line x1="0" x2="${900*q}" y1="${y}" y2="${y}" stroke="${col}" stroke-width="${w}" stroke-dasharray="14 10"/>`+(lab?txt(892,y-12,lab,col,34,"end",q):"")}
let D,HA,EX,TOP,FLIP,NOLO,NOUP,WK;
function rng(a,b){let mn=1e9,mx=-1e9;for(let i=a;i<b;i++){mn=Math.min(mn,D.l[i],HA.l[i]);mx=Math.max(mx,D.h[i],HA.h[i])}return[mn,mx]}
function two(k,b,a=0,top=60,H=330){const o={a,b,H,extra:rng(a,b)},g=H+90;const C1=chart(D,k,{...o,y0:top}),C2=chart(HA,k,{...o,y0:top+g});
  return{C1,C2,svg:`<rect x="0" y="${top-20}" width="900" height="${H+40}" rx="16" fill="rgba(5,8,15,.35)"/><rect x="0" y="${top+g-20}" width="900" height="${H+40}" rx="16" fill="rgba(5,8,15,.35)"/>`+txt(16,top+36,"CANDLE BIASA",MUTE,32,"start")+txt(16,top+g+36,"HEIKIN ASHI",CY,32,"start")+C1.svg+C2.svg}}
function gapIdx(a,b){let k=a;for(let i=a;i<b;i++)if(Math.abs(D.c[i]-HA.c[i])>Math.abs(D.c[k]-HA.c[k]))k=i;return k}
const V={stamp:`<span style="font-size:150px;white-space:nowrap">TAK NGAM!</span>`,title:"HEIKIN<br>ASHI",sub:"Cara betul guna",pill:"HEIKIN ASHI",cta:true,seed:true,qfin:true,q:"KOMEN: YA / TAK",
 cheat:["Candle purata: close = (O+H+L+C)/4, open = tengah HA sebelum","Harga HA bukan harga sebenar. Jangan tanda level atau ukur risiko di situ","Hijau tanpa ekor bawah: naik kuat. Merah tanpa ekor atas: turun kuat","Body kecil, ekor di dua hujung: momentum mula lemah","Dia lambat sikit. Baca arah di HA, semak level di candle biasa"],
 groups:[{p:[0,1]}],red:[[0,4],[0,5],[1,6]],
 stampT:()=>W(1,6),
 init(){D=mk([[0,100],[22,110],[27,110.8],[30,110.2],[52,100]],3,0.35);HA=heikin(D);let mn=1e9,mx=-1e9;for(let i=0;i<D.n;i++){mn=Math.min(mn,D.l[i],HA.l[i]);mx=Math.max(mx,D.h[i],HA.h[i])}EX=[mn,mx];
  TOP=0;for(let i=10;i<40;i++)if(D.c[i]>D.c[TOP])TOP=i;FLIP=TOP+1;while(FLIP<D.n-1&&HA.c[FLIP]>=HA.o[FLIP])FLIP++;
  const lw=i=>(Math.min(HA.o[i],HA.c[i])-HA.l[i])/(HA.h[i]-HA.l[i]||1),uw=i=>(HA.h[i]-Math.max(HA.o[i],HA.c[i]))/(HA.h[i]-HA.l[i]||1);
  NOLO=[];NOUP=[];for(let i=2;i<D.n;i++){if(HA.c[i]>HA.o[i]&&lw(i)<0.06&&i<TOP)NOLO.push(i);if(HA.c[i]<HA.o[i]&&uw(i)<0.06&&i>TOP)NOUP.push(i)}
  WK=TOP;let best=1e9;for(let i=TOP-6;i<=TOP+4;i++){const r=Math.abs(HA.c[i]-HA.o[i])/(HA.h[i]-HA.l[i]||1);if(lw(i)>0.2&&uw(i)>0.2&&r<best){best=r;WK=i}}},
 hits:()=>[S(1),W(1,6),S(I("Heikin Ashi ialah")),S(I("Close dia")),S(I("Open dia")),S(I("Sebab dia")),S(I("harga pada")),S(I("Jangan tanda")),S(I("Candle hijau")),S(I("Candle merah")),S(I("Body makin")),S(I("tanda momentum")),S(I("dia lambat")),S(I("Guna untuk")),S(I("kemudian semak"))],
 fl:()=>[[W(1,6),"#E0465A",.4],[S(I("Jangan tanda")),"#E0465A",.25]],
 hook(t){const k=prog(t,0,S(1),24);const T=two(k,24,0,250,230);let h=T.svg;const lT=W(0,2),G=gapIdx(14,23);
  if(t>=lT&&T.C2.last>=G){const v=HA.c[G],y2=T.C2.Y(v),y1=T.C1.Y(v),r=T.C1.Y(D.c[G]),x=T.C1.X(G);h+=lvl(T.C2,v,CY,fade(t,lT,0.4),"LEVEL HA",5)+`<line x1="0" x2="${900*fade(t,lT,0.4)}" y1="${y1}" y2="${y1}" stroke="${CY}" stroke-width="5" stroke-dasharray="14 10"/>`;
   const gT=S(1);if(t>=gT)h+=ring(x,r,gT,t,GOLD,90,0.6,8)+popc(cl(x-60,160,700),Math.min(r,y1)-70,"HARGA SEBENAR",GOLD,"#0F1B33",38,gT+0.1,t)+xk(x+90,(r+y1)/2,W(1,6),t,0.7)}return h},
 steps:[
  (t,a,b)=>{const Y=v=>820-(v-95)*50;let h="";const cT=S(I("Close dia")),oT=S(I("Open dia"));
   h+=bigC(230,100,104,106,98,Y,120,GOLD,fade(t,a+0.1))+txt(230,750,"CANDLE BIASA",MUTE,36,"middle",fade(t,a+0.1));
   [["O",100,cT+0.1],["H",106,W(I("high"),0)],["L",98,W(I("low dan"),0)],["C",104,W(I("low dan"),2)]].forEach(([s,v,t0])=>{h+=popc(90,Y(v),s,CY,"#0F1B33",44,t0,t)});
   h+=popc(450,40,"CANDLE PURATA",GOLD,"#0F1B33",56,a+0.1,t);
   if(t>=cT)h+=popc(450,125,"CLOSE = (O+H+L+C) / 4",CY,"#0F1B33",40,W(I("Close dia"),3),t);
   if(t>=oT){h+=bigC(560,97,99,100,96.5,Y,90,GOLD,0.55*fade(t,oT))+`<line x1="500" x2="760" y1="${Y(98)}" y2="${Y(98)}" stroke="${PU}" stroke-width="5" stroke-dasharray="10 8" opacity="${fade(t,W(I("Open dia"),4))}"/>`+popc(450,200,"OPEN = TENGAH HA SEBELUM",PU,"#0F1B33",38,W(I("Open dia"),4),t)}
   const hT=W(I("Open dia"),6);if(t>=hT)h+=bigC(700,98,102,106,98,Y,110,GOLD,fade(t,hT))+txt(690,750,"HEIKIN ASHI",CY,36,"middle",fade(t,hT));return h},
  (t,a,b)=>{const k=prog(t,a,S(I("harga pada"))+0.5,16);const T=two(k,40,24);let h=T.svg;const hT=S(I("harga pada")),i=gapIdx(30,40);
   if(t>=hT&&T.C1.last>=i){yr=T.C1.Y(D.c[i]),yh=T.C1.Y(HA.c[i]),x=T.C1.X(i);h+=`<line x1="${x-40}" x2="${x+40}" y1="${yr}" y2="${yr}" stroke="${GOLD}" stroke-width="8"/><line x1="${x-40}" x2="${x+40}" y1="${yh}" y2="${yh}" stroke="${CY}" stroke-width="8"/>`+arrow(x+60,yr,yh>yr?1:-1,Math.abs(yh-yr)-30,RED,fade(t,hT),6)+popc(700,110,"TAK SAMA",RED,"#fff",44,W(I("harga pada"),5),t)}
   h+=popc(450,30,"HARGA PURATA",CY,"#0F1B33",50,a+0.1,t);const jT=S(I("Jangan tanda"));if(t>=jT)h+=popc(450,445,"JANGAN UKUR LEVEL / RISIKO DI SINI",RED,"#fff",36,jT,t)+xk(840,640,W(I("Jangan tanda"),3),t,0.7);return h},
  (t,a,b)=>{const mT=S(I("Candle merah")),k=t<mT?prog(t,a,S(I("tanda trend"))+0.4,TOP+1):TOP+1+prog(t,mT,S(I("trend turun"))+0.6,D.n-TOP-1);const C=chart(HA,k,{a:0,b:D.n,H:640,y0:150});let h=C.svg;
   const gT=W(I("Candle hijau"),3);if(t>=gT)NOLO.forEach((i,j)=>{if(i<=C.last)h+=dot(C.X(i),C.Y(HA.l[i])+22,GOLD,gT+j*0.05,t,8)});
   const rT=W(I("Candle merah"),3);if(t>=rT)NOUP.forEach((i,j)=>{if(i<=C.last)h+=dot(C.X(i),C.Y(HA.h[i])-22,RED,rT+j*0.05,t,8)});
   h+=popc(250,830,"TANPA EKOR BAWAH",GOLD,"#0F1B33",40,gT,t)+popc(250,40,"NAIK KUAT",GOLD,"#0F1B33",50,S(I("tanda trend")),t);
   h+=popc(660,830,"TANPA EKOR ATAS",RED,"#fff",40,rT,t)+popc(660,40,"TURUN KUAT",RED,"#fff",50,S(I("trend turun")),t);return h},
  (t,a,b)=>{const C=chart(HA,WK+4,{a:0,b:WK+4,H:600,y0:170});let h=C.svg;const x=C.X(WK),y=C.Y((HA.h[WK]+HA.l[WK])/2),bT=W(I("Body makin"),2);
   if(t>=bT)h+=ring(x,y,bT,t,CY,130,0.7,8)+`<rect x="${x-C.cw}" y="${C.Y(HA.h[WK])-14}" width="${C.cw*2}" height="${C.Y(HA.l[WK])-C.Y(HA.h[WK])+28}" rx="10" fill="none" stroke="${CY}" stroke-width="5" opacity="${fade(t,bT)}"/>`;
   h+=popc(cl(x,220,680),C.Y(HA.h[WK])-90,"BODY KECIL",CY,"#0F1B33",42,bT,t)+popc(cl(x,220,680),C.Y(HA.l[WK])+90,"EKOR DUA HUJUNG",CY,"#0F1B33",42,W(I("Body makin"),5),t);
   h+=popc(450,40,"MOMENTUM MULA LEMAH",RED,"#fff",50,W(I("tanda momentum"),1),t);return h},
  (t,a,b)=>{const T=two(FLIP+3,D.n);let h=T.svg;const lT=S(I("dia lambat"));
   if(t>=a+0.2){const x1=T.C1.X(TOP),x2=T.C2.X(FLIP);h+=`<line x1="${x1}" x2="${x1}" y1="40" y2="410" stroke="${GOLD}" stroke-width="4" stroke-dasharray="8 8" opacity="${fade(t,a+0.2)}"/>`+popc(x1,440,"PUSING DI SINI",GOLD,"#0F1B33",32,a+0.3,t);
    if(t>=lT)h+=`<line x1="${x2}" x2="${x2}" y1="460" y2="830" stroke="${RED}" stroke-width="4" stroke-dasharray="8 8"/>`+seg2(x1,760,x2,760,RED,lT,t,7,0.4)+popc(Math.max(x2+150,330),760,"LAMBAT SIKIT",RED,"#fff",40,lT+0.2,t)}
   h+=popc(450,30,"SEBAB PURATA",CY,"#0F1B33",48,a+0.1,t);
   const gT=S(I("Guna untuk"));if(t>=gT)h+=popc(700,540,"BACA ARAH DI SINI",CY,"#0F1B33",36,gT,t)+tick(860,540,gT+0.3,t,0.55);
   const sT=S(I("kemudian semak"));if(t>=sT)h+=lvl(T.C1,D.h[TOP],GOLD,fade(t,sT,0.5),"",4)+popc(700,120,"SEMAK LEVEL DI SINI",GOLD,"#0F1B33",36,W(I("kemudian semak"),2),t)+tick(860,120,sT+0.5,t,0.55);return h}
 ]};
