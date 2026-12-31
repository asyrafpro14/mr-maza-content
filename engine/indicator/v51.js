//@pre VIDEO 51: NOMBOR BULAT (Grand Finale batch 3, #25; dirender batch 4). Skala: 1 unit = $10, contoh chart lama (2,000 / 2,050), tiada level semasa.
function setC(D,i,o,c,h,l){D.o[i]=o;D.c[i]=c;D.h[i]=h;D.l[i]=l;if(i+1<D.n)D.o[i+1]=c}
function mk(pts,seed,z=0.35){const c=[];let k=0;const n=pts[pts.length-1][0]+1;for(let i=0;i<n;i++){while(k<pts.length-2&&i>pts[k+1][0])k++;const [i0,v0]=pts[k],[i1,v1]=pts[k+1];c.push(lerp(v0,v1,cl((i-i0)/((i1-i0)||1)))+(rnd(i*5.1+seed)-0.5)*2*z)}return ohlc(c,seed)}
function cap(D,v){for(let i=0;i<D.n;i++){if(D.h[i]>v)D.h[i]=v-rnd(i*3.7)*0.15;D.h[i]=Math.max(D.h[i],D.o[i],D.c[i])}return D}
function lvl(C,v,col,q,lab,w=5){const y=C.Y(v);return `<line x1="0" x2="${900*q}" y1="${y}" y2="${y}" stroke="${col}" stroke-width="${w}" stroke-dasharray="14 10"/>`+(lab?txt(892,y-14,lab,col,40,"end",q):"")}
let HK,ST,OV,SW,SP;
const V={stamp:`<span style="font-size:150px;white-space:nowrap">00 / 50</span>`,title:"NOMBOR<br>BULAT",sub:"Cara betul baca",pill:"NOMBOR BULAT",cta:true,seed:true,qfin:true,q:"KOMEN: YA / TAK",
 msgRe:/^Nombor bulat bukan/,m1:"NOMBOR BULAT",m3:"Cuma zon dalam",
 msgTimes:()=>[S(I("Nombor bulat bukan")),W(I("Nombor bulat bukan"),2),S(I("Ia cuma")),W(I("Ia cuma"),4)],
 cheat:["Nombor bulat: harga berhujung 00 atau 50","Order, take profit dan stop loss ramai berkumpul di situ","Baca sebagai zon. Harga selalu terlajak sikit dulu","Bertindih swing lama atau zon timeframe besar: lebih bermakna","Tembus sekejap bukan pecah. Tunggu candle tutup dan reaksi"],
 groups:[{p:[0,1]}],red:[[0,6],[0,7],[1,2]],
 stampT:()=>W(1,2),
 init(){HK=cap(mk([[0,96],[12,99.7],[16,98.3],[22,99.8],[26,98.6],[32,99.8],[37,98.2]],3,0.25),100.25);
  ST=cap(mk([[0,95],[18,99.6],[22,99.1],[30,99.8],[35,99.3]],5,0.22),100.3);
  OV=mk([[0,96],[14,99.6],[17,99.4]],7,0.22);{const o=OV.c[14];setC(OV,15,o,100.3,100.65,o-0.1)}{const o=OV.c[15];setC(OV,16,o,99.5,100.5,99.3)}{const o=OV.c[16];setC(OV,17,o,98.7,99.6,98.5)}
  SW=cap(mk([[0,99],[10,105],[20,99.4],[34,104.6],[38,103.4]],9,0.3),105.3);{const o=SW.c[9];setC(SW,10,o,104.8,105.25,o-0.2)}
  SP=mk([[0,96],[16,99.6],[19,99.4]],11,0.22);{const o=SP.c[16];setC(SP,17,o,99.7,100.9,o-0.15)}{const o=SP.c[17];setC(SP,18,o,99.2,99.9,99)}{const o=SP.c[18];setC(SP,19,o,98.6,99.4,98.4)}},
 hits:()=>[W(0,6),W(1,2),S(I("Nombor bulat ialah")),W(I("Nombor bulat ialah"),7),S(I("Mata manusia")),S(I("Sebab tu")),S(I("take profit")),S(I("Bila order")),S(I("harga selalu")),S(I("Baca sebagai")),S(I("bukan garis")),S(I("Harga selalu")),S(I("Nombor bulat yang")),W(I("Nombor bulat yang"),8),S(I("Tembus sekejap")),S(I("Tunggu candle"))],
 fl:()=>[[W(1,2),"#E7CE7C",.35],[S(I("Tembus sekejap")),"#E0465A",.25]],
 hook(t){const k=prog(t,0,S(1)+0.6,38);const C=chart(HK,k,{a:0,b:38,H:620,y0:200,extra:[100.8]});let h=lvl(C,100,GOLD,fade(t,0.2,0.5),"2,000")+C.svg;
  [12,22,32].forEach((i,j)=>{if(C.last>i)h+=ring(C.X(i),C.Y(HK.h[i]),tAt(i,C,0,S(1)+0.6),t,GOLD,90,0.6,8)+dot(C.X(i),C.Y(HK.h[i])-14,GOLD,tAt(i,C,0,S(1)+0.6),t,9)});
  if(t>=W(0,4))h+=popc(620,840,"BERHENTI LAGI?",RED,"#fff",44,W(0,4),t,-3);return h},
 steps:[
  (t,a,b)=>{let h="";const rows=[["1,987.40",MUTE,a+0.1],["1,994.85",MUTE,a+0.3],["2,000.00",GOLD,W(I("Nombor bulat ialah"),7)],["2,050.00",GOLD,W(I("Nombor bulat ialah"),10)]];
   rows.forEach(([s,c,t0],i)=>{if(t<t0)return;const y=150+i*150,q=fade(t,t0,0.3),big=c===GOLD;h+=`<g opacity="${q}"><rect x="140" y="${y-95}" width="620" height="130" rx="22" fill="rgba(5,8,15,.8)" stroke="${big?GOLD:"rgba(154,166,191,.35)"}" stroke-width="${big?6:3}"/></g>`+(big?`<text x="450" y="${y+10}" fill="${GOLD}" font-family="Anton" font-size="100" text-anchor="middle" opacity="${q}">${s.slice(0,3)}<tspan fill="${t>=t0+0.3?RED:GOLD}">${s.slice(3,5)}</tspan>${s.slice(5)}</text>`:txt(450,y+10,s,MUTE,84,"middle",q));
    if(big)h+=popc(820,y-40,i===2?"00":"50",RED,"#fff",48,t0+0.3,t)});
   const mT=S(I("Mata manusia"));if(t>=mT)h+=popc(450,780,"MATA SUKA NOMBOR CANTIK",CY,"#0F1B33",46,mT+0.1,t);return h},
  (t,a,b)=>{const k=prog(t,a,S(I("harga selalu"))+1.2,36);const C=chart(ST,k,{a:0,b:36,H:560,y0:260,extra:[100.8]});let h=lvl(C,100,GOLD,1,"2,000")+C.svg;const y=C.Y(100);
   const O=[["BUY LIMIT",CY,"#0F1B33",S(I("Sebab tu"))+0.6,150,-1],["TAKE PROFIT",GOLD,"#0F1B33",S(I("take profit")),420,-1],["STOP LOSS",RED,"#fff",W(I("take profit"),3),690,-1],["SELL LIMIT",PU,"#0F1B33",W(I("take profit"),5),300,1]];
   O.forEach(([s,c,f,t0,x,d],j)=>{h+=popc(x,y+d*(70+(j%2)*70),s,c,f,34,t0,t)});
   const bT=S(I("Bila order"));if(t>=bT)h+=`<rect x="0" y="${y-30}" width="900" height="60" fill="${GOLD}" opacity="${0.18*fade(t,bT)}"/>`+popc(450,40,"ORDER BERKUMPUL",GOLD,"#0F1B33",50,bT,t);
   const hT=S(I("harga selalu"));if(t>=hT)h+=popc(C.X(30)-80,y+190,"TERAGAK-AGAK",RED,"#fff",44,W(I("harga selalu"),2),t);return h},
  (t,a,b)=>{const hT=S(I("Harga selalu")),k=t<hT?14:14+prog(t,hT,hT+2.4,4);const C=chart(OV,k,{a:0,b:18,H:620,y0:160,extra:[101]});let h="";const y1=C.Y(100.4),y2=C.Y(99.6);
   h+=`<rect x="0" y="${y1}" width="${900*fade(t,a+0.2,0.5)}" height="${y2-y1}" fill="${GOLD}" opacity=".22" stroke="${GOLD}" stroke-width="3"/>`+popc(160,y1-50,"ZON",GOLD,"#0F1B33",50,a+0.3,t);
   const gT=S(I("bukan garis"));if(t>=gT&&t<hT+0.5)h+=`<line x1="0" x2="900" y1="${C.Y(100)}" y2="${C.Y(100)}" stroke="${INK}" stroke-width="2" opacity="${fade(t,gT)}"/>`+popc(620,y1-50,"BUKAN GARIS TEPAT",RED,"#fff",38,gT,t)+xk(820,C.Y(100),W(I("bukan garis"),2),t,0.6);
   h+=C.svg;if(C.last>=15)h+=ring(C.X(15),C.Y(OV.h[15]),W(I("Harga selalu"),2),t,RED,100,0.6,8)+popc(C.X(15)-170,C.Y(OV.h[15])-60,"TERLAJAK SIKIT",RED,"#fff",40,W(I("Harga selalu"),3),t);
   if(C.last>=17)h+=popc(C.X(15),C.Y(98)+100,"BARU BERTINDAK BALAS",CY,"#0F1B33",40,W(I("Harga selalu"),8),t);return h},
  (t,a,b)=>{const k=prog(t,a,W(I("Nombor bulat yang"),9)+0.5,39);const C=chart(SW,k,{a:0,b:39,H:600,y0:180,extra:[106]});let h="";
   const zT=W(I("Nombor bulat yang"),8);if(t>=zT){const y1=C.Y(105.6),y2=C.Y(104.4);h+=`<rect x="0" y="${y1}" width="${900*fade(t,zT,0.5)}" height="${y2-y1}" fill="${CY}" opacity=".16"/>`+popc(560,y2+55,"ZON H4",CY,"#0F1B33",38,zT+0.1,t)}
   h+=lvl(C,105,GOLD,1,"2,050")+C.svg;const sT=W(I("Nombor bulat yang"),5);if(t>=sT&&C.last>=10)h+=ring(C.X(10),C.Y(SW.h[10]),sT,t,GOLD,110,0.6,8)+popc(C.X(10),C.Y(SW.h[10])-90,"SWING LAMA",GOLD,"#0F1B33",40,sT+0.1,t);
   const bT=W(I("Nombor bulat yang"),3);h+=popc(450,40,"BERTINDIH",GOLD,"#0F1B33",58,bT,t);const mT=W(I("Nombor bulat yang"),11);if(t>=mT)h+=popc(620,C.Y(99)+60,"LEBIH BERMAKNA",GOLD,"#0F1B33",46,mT,t)+tick(840,C.Y(99)+60,mT+0.3,t,0.7);return h},
  (t,a,b)=>{const tc=S(I("Tunggu candle"));const k=t<tc?17+prog(t,a,W(I("Tembus sekejap"),1)+0.4,1)*0.95:18+prog(t,tc,tc+1,1)+prog(t,tc+1.1,W(I("Tunggu candle"),5)+0.8,1);const C=chart(SP,k,{a:0,b:20,H:600,y0:160,extra:[101.2]});
   let h=lvl(C,100,GOLD,1,"2,000")+C.svg;
   if(t<tc){h+=popc(450,40,"TEMBUS SEKEJAP",RED,"#fff",56,a+0.1,t)+popc(450,120,"BUKAN PECAH",RED,"#fff",48,W(I("Tembus sekejap"),2),t)+xk(C.X(17)+90,C.Y(100.8),W(I("Tembus sekejap"),3),t,0.7)}
   else{h+=popc(450,40,"TUNGGU CANDLE TUTUP",CY,"#0F1B33",52,tc,t);const q=cl((t-tc)/1.0);h+=`<circle cx="780" cy="240" r="58" fill="rgba(5,8,15,.8)" stroke="${MUTE}" stroke-width="6"/><path d="M780 240 L780 ${240-48}" stroke="${INK}" stroke-width="7" stroke-linecap="round" transform="rotate(${360*q} 780 240)"/>`;
    const rT=W(I("Tunggu candle"),4);if(t>=rT)h+=popc(450,840,"TENGOK REAKSI SELEPAS TU",GOLD,"#0F1B33",44,rT,t)}return h}
 ]};
