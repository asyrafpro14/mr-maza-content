function setC(D,i,o,c,h,l){D.o[i]=o;D.c[i]=c;D.h[i]=h;D.l[i]=l;if(i+1<D.n)D.o[i+1]=c}
function mk(pts,seed,z=0.3){const c=[];let k=0;const n=pts[pts.length-1][0]+1;for(let i=0;i<n;i++){while(k<pts.length-2&&i>pts[k+1][0])k++;const [i0,v0]=pts[k],[i1,v1]=pts[k+1];c.push(lerp(v0,v1,cl((i-i0)/((i1-i0)||1)))+(rnd(i*5.1+seed)-0.5)*2*z)}return ohlc(c,seed)}
function lvl(C,v,col,q,lab,w=5){if(q<=0)return"";const y=C.Y(v);return `<line x1="0" x2="${900*q}" y1="${y}" y2="${y}" stroke="${col}" stroke-width="${w}" stroke-dasharray="14 10"/>`+(lab?txt(10,y-14,lab,col,34,"start",q):"")}
function zone(C,lo,hi,col,q,lab,op=0.22){if(q<=0)return"";const y1=C.Y(hi),y2=C.Y(lo);return `<rect x="0" y="${y1}" width="${900*q}" height="${y2-y1}" fill="${col}" opacity="${op}"/><line x1="0" x2="${900*q}" y1="${y1}" y2="${y1}" stroke="${col}" stroke-width="3"/><line x1="0" x2="${900*q}" y1="${y2}" y2="${y2}" stroke="${col}" stroke-width="3"/>`+(lab?txt(14,y1-14,lab,col,34,"start",q):"")}
// kad checklist yang boleh di-screenshot, muncul masa suara sebut "Save sekarang" / "Screenshot"
function mini(t,t0,title,lines,col=GOLD,saveT){if(t<t0)return"";const q=back(Math.min(1,(t-t0)/0.35));const h=150+lines.length*112;let g=`<g transform="translate(450 ${60+h/2}) scale(${q}) translate(-450 ${-(60+h/2)})"><rect x="10" y="60" width="880" height="${h}" rx="30" fill="rgba(5,8,15,.95)" stroke="${col}" stroke-width="6"/>`+txt(450,140,title,col,56);
 lines.forEach((s,i)=>{const y=232+i*112,ti=t0+0.25+i*0.12;if(t<ti)return;g+=`<circle cx="72" cy="${y-14}" r="32" fill="${col}"/>`+txt(72,y,String(i+1),"#0F1B33",40)+txt(122,y,s,INK,37,"start")});
 return g+`</g>`+popc(450,60+h+66,"SAVE SEKARANG",RED,"#fff",54,saveT??t0+0.9,t)}
//@pre VIDEO 79: STOP LOSS BAWAH SUPPORT (batch 5, brief #2)
let H;const SUP=100.6,ZL=100.1,ZH=100.9;
const V={stamp:`<span style="font-size:140px;white-space:nowrap">KENA SAPU!</span>`,title:"STOP LOSS<br>DI SUPPORT",sub:"Cara betul letak",pill:"SL DI SUPPORT CARA BETUL",cta:true,seed:true,q:"KOMEN: GARIS / ZON",
 get finIdx(){return I("Stop loss kau")},msgRe:/^Level bukan/,m1:"LEVEL",m3:"Cuma tempat untuk baca",m4:"STORY CHART",
 msgTimes:()=>[S(I("Level bukan")),W(I("Level bukan"),1),S(I("Ia cuma")),W(I("Ia cuma"),4)],
 cheat:["SL ramai berkumpul betul-betul bawah garis support","Harga selalu cucuk bawah support, sapu SL, baru naik","Tanda support sebagai ZON: ekor paling bawah hingga badan","SL di LUAR zon + ruang ikut ATR, bukan di garis","SL lebih jauh = saiz posisi lebih kecil, risiko sama"],
 groups:[{p:[0],until:1},{p:[1,2]}],red:[[0,3],[1,4]],
 stampT:()=>W(1,4),
 init(){H=mk([[0,104],[6,100.5],[12,103.6],[18,100.6],[24,103.2],[29,100.9]],5,0.22);
  {const o=H.c[29];setC(H,30,o,101.1,101.4,99.0)}{setC(H,31,101.1,102.2,102.5,100.9)}{setC(H,32,102.2,103.1,103.4,101.9)}{setC(H,33,103.1,103.9,104.2,102.8)}{setC(H,34,103.9,104.8,105.1,103.6)}{setC(H,35,104.8,105.3,105.7,104.5)}{setC(H,36,105.3,106,106.3,105)}},
 hits:()=>[W(0,3),W(1,4),S(I("Situlah")),S(I("sapu semua")),S(I("baru naik")),S(I("bukan di garis")),S(I("supaya risiko")),S(I("Save sekarang"))],
 fl:()=>[[W(1,4),"#E0465A",.4],[S(I("sapu semua")),"#E0465A",.25],[S(I("Ni checklist")),"#E7CE7C",.25]],
 hook(t){const D=H,end=S(2)+0.6,k=prog(t,0,end,37);const C=chart(D,k,{a:0,b:37,H:680,y0:60,extra:[107,98.5]});let h=lvl(C,SUP,GOLD,fade(t,0.1,0.4),"SUPPORT")+C.svg;
  h+=lvl(C,SUP-0.25,RED,fade(t,0.6,0.4),"",3)+popc(760,C.Y(SUP-0.25)+40,"SL KAU",RED,"#fff",36,0.7,t);
  const t30=tAt(30,C,0,end);if(k>30.4)h+=ring(C.X(30),C.Y(99),t30,t,RED,120,0.6,10)+popc(C.X(30)-130,C.Y(99)+60,"KENA SAPU",RED,"#fff",42,t30+0.1,t);
  if(k>32)h+=arrow(C.X(33),C.Y(102),-1,200,GOLD,fade(t,tAt(32,C,0,end),0.4),9)+popc(C.X(33)-30,C.Y(106.3)-20,"BARU NAIK",GOLD,"#0F1B33",40,S(2),t);
  return h},
 steps:[
  (t,a,b)=>{const C=chart(H,29,{a:0,b:37,H:600,y0:150,extra:[107,98.5]});let h=lvl(C,SUP,GOLD,1,"SUPPORT")+C.svg;const t1=S(I("Ramai trader")),t2=S(I("betul-betul"));
   for(let i=0;i<7;i++)h+=popc(380+i*72,C.Y(SUP)+42+(i%2)*38,"SL",RED,"#fff",28,t1+0.4+i*0.15,t);
   if(t>=t2)h+=arrow(820,C.Y(SUP)+200,-1,90,RED,fade(t,t2,0.4),8);
   h+=popc(450,40,"SEMUA LETAK DI SITU",RED,"#fff",54,t1+0.2,t);h+=popc(450,830,"ZON SL BERKUMPUL",GOLD,"#0F1B33",50,S(I("Situlah")),t);return h},
  (t,a,b)=>{const k=26+prog(t,a,S(I("baru naik"))+0.6,11);const C=chart(H,k,{a:0,b:37,H:600,y0:150,extra:[107,98.5]});let h=lvl(C,SUP,GOLD,1,"SUPPORT")+C.svg;
   const sw=S(I("sapu semua"));for(let i=0;i<7;i++){const x=380+i*72,y=C.Y(SUP)+42+(i%2)*38;h+=`<g opacity="${1-fade(t,sw+0.1,0.5)}">`+chip(x,y,"SL",RED,"#fff",28)+`</g>`}
   if(k>30.3)h+=ring(C.X(30),C.Y(99),sw,t,RED,130,0.6,10)+burst(C.X(30),C.Y(99),sw,t,18,RED,300,9,0.8);
   h+=popc(450,40,"CUCUK BAWAH SUPPORT",RED,"#fff",54,a+0.6,t);const t3=S(I("baru naik"));if(t>=t3)h+=popc(450,830,"LEPAS SAPU, BARU NAIK",GOLD,"#0F1B33",48,t3,t);return h},
  (t,a,b)=>{const C=chart(H,29,{a:0,b:37,H:600,y0:150,extra:[107,98.5]});let h=C.svg;const t1=S(I("Tanda support")),t2=S(I("dari ekor"));
   h+=lvl(C,SUP,MUTE,1-fade(t,t1+0.6,0.4),"",4);h+=zone(C,ZL,ZH,GOLD,fade(t,t1+0.4,0.5),"ZON SUPPORT");
   if(t>=t2){h+=popc(700,C.Y(ZL)+50,"EKOR PALING BAWAH",CY,"#0F1B33",36,t2+0.4,t)+popc(700,C.Y(ZH)-50,"BADAN CANDLE",CY,"#0F1B33",36,W(I("dari ekor"),5),t)}
   h+=popc(450,40,"SUPPORT = ZON",GOLD,"#0F1B33",58,t1,t);return h},
  (t,a,b)=>{const C=chart(H,36,{a:0,b:37,H:600,y0:150,extra:[107,97.6]});let h=zone(C,ZL,ZH,GOLD,1,"ZON")+C.svg;const t1=S(I("Letak stop loss di luar")),t2=S(I("bukan di garis")),t3=S(I("dan tambah")),t4=S(I("iaitu purata"));
   const yG=C.Y(SUP-0.15),yS=C.Y(98.5);
   if(t>=t2)h+=`<line x1="0" x2="900" y1="${yG}" y2="${yG}" stroke="${RED}" stroke-width="4" stroke-dasharray="10 8" opacity="${fade(t,t2)}"/>`+popc(160,yG+40,"SL DI GARIS",RED,"#fff",34,t2,t)+xk(330,yG+40,t2+0.3,t,0.55);
   h+=`<line x1="0" x2="${900*fade(t,t1+0.3,0.5)}" y1="${yS}" y2="${yS}" stroke="${GOLD}" stroke-width="6" stroke-dasharray="14 10"/>`;
   if(t>=t3){const yz=C.Y(ZL),q=fade(t,t3,0.5);h+=`<line x1="760" x2="760" y1="${yz}" y2="${lerp(yz,yS,q)}" stroke="${CY}" stroke-width="6"/><line x1="735" x2="785" y1="${yz}" y2="${yz}" stroke="${CY}" stroke-width="6"/>`+(q>=1?`<line x1="735" x2="785" y1="${yS}" y2="${yS}" stroke="${CY}" stroke-width="6"/>`:"")+popc(600,(yz+yS)/2,"RUANG ATR",CY,"#0F1B33",36,t3+0.4,t)}
   h+=popc(200,yS+44,"SL LUAR ZON",GOLD,"#0F1B33",34,t1+0.5,t)+tick(380,yS+44,t1+0.8,t,0.55);
   if(t>=t4)h+=popc(450,830,"ATR = PURATA JARAK GERAK CANDLE",CY,"#0F1B33",40,t4,t);
   h+=popc(450,40,"SL DI LUAR ZON",GOLD,"#0F1B33",58,t1,t);return h},
  (t,a,b)=>{const nl=S(I("Ni checklist"));let h="";
   if(t<nl){const t2=S(I("supaya risiko"));const row=(y,slw,box,lab,col,t0)=>{if(t<t0)return"";const q=fade(t,t0,0.4);return `<g opacity="${q}"><rect x="60" y="${y}" width="${slw}" height="40" rx="10" fill="${RED}" opacity=".85"/>`+txt(70,y-14,"JARAK SL",MUTE,30,"start")+`<rect x="${600-box/2}" y="${y+20-box/2}" width="${box}" height="${box}" rx="16" fill="${col}" opacity=".9"/>`+txt(600,y+20+box/2+46,lab,col,36)+`</g>`};
    h+=row(250,180,200,"SL DEKAT: SAIZ BESAR",GOLD,a+0.3)+row(560,420,100,"SL JAUH: SAIZ KECIL",CY,a+1.4);
    h+=popc(450,40,"SL JAUH = SAIZ KECIL",GOLD,"#0F1B33",56,a+0.2,t);if(t>=t2)h+=popc(450,830,"RISIKO KAU KEKAL SAMA",RED,"#fff",50,t2,t)+tick(800,830,t2+0.4,t,0.7)}
   else h+=mini(t,nl,"CHECKLIST SL DI SUPPORT",["Jangan letak betul-betul bawah garis","Harga selalu sapu bawah support","Tanda support sebagai ZON","SL di luar zon + ruang ATR","SL jauh: saiz posisi lebih kecil"],GOLD,S(I("Save sekarang")));
   return h}
 ]};
