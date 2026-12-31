function setC(D,i,o,c,h,l){D.o[i]=o;D.c[i]=c;D.h[i]=h;D.l[i]=l;if(i+1<D.n)D.o[i+1]=c}
function mk(pts,seed,z=0.3){const c=[];let k=0;const n=pts[pts.length-1][0]+1;for(let i=0;i<n;i++){while(k<pts.length-2&&i>pts[k+1][0])k++;const [i0,v0]=pts[k],[i1,v1]=pts[k+1];c.push(lerp(v0,v1,cl((i-i0)/((i1-i0)||1)))+(rnd(i*5.1+seed)-0.5)*2*z)}return ohlc(c,seed)}
function lvl(C,v,col,q,lab,w=5){if(q<=0)return"";const y=C.Y(v);return `<line x1="0" x2="${900*q}" y1="${y}" y2="${y}" stroke="${col}" stroke-width="${w}" stroke-dasharray="14 10"/>`+(lab?txt(10,y-14,lab,col,34,"start",q):"")}
function zone(C,lo,hi,col,q,lab,op=0.22){if(q<=0)return"";const y1=C.Y(hi),y2=C.Y(lo);return `<rect x="0" y="${y1}" width="${900*q}" height="${y2-y1}" fill="${col}" opacity="${op}"/><line x1="0" x2="${900*q}" y1="${y1}" y2="${y1}" stroke="${col}" stroke-width="3"/><line x1="0" x2="${900*q}" y1="${y2}" y2="${y2}" stroke="${col}" stroke-width="3"/>`+(lab?txt(14,y1-14,lab,col,34,"start",q):"")}
// kad checklist yang boleh di-screenshot, muncul masa suara sebut "Save sekarang" / "Screenshot"
function mini(t,t0,title,lines,col=GOLD,saveT){if(t<t0)return"";const q=back(Math.min(1,(t-t0)/0.35));const h=150+lines.length*112;let g=`<g transform="translate(450 ${60+h/2}) scale(${q}) translate(-450 ${-(60+h/2)})"><rect x="10" y="60" width="880" height="${h}" rx="30" fill="rgba(5,8,15,.95)" stroke="${col}" stroke-width="6"/>`+txt(450,140,title,col,56);
 lines.forEach((s,i)=>{const y=232+i*112,ti=t0+0.25+i*0.12;if(t<ti)return;g+=`<circle cx="72" cy="${y-14}" r="32" fill="${col}"/>`+txt(72,y,String(i+1),"#0F1B33",40)+txt(122,y,s,INK,37,"start")});
 return g+`</g>`+popc(450,60+h+66,"SAVE SEKARANG",RED,"#fff",54,saveT??t0+0.9,t)}
//@pre VIDEO 78: SENTUH RESISTANCE TERUS SELL (batch 5, brief #1)
let H,UP;const ZL=104.6,ZH=105.6;
const V={stamp:`<span style="font-size:140px;white-space:nowrap">KENA SAPU!</span>`,title:"PENGESAHAN<br>RESISTANCE",sub:"Cara betul tunggu",pill:"RESISTANCE CARA BETUL",cta:true,seed:true,q:"KOMEN: SENTUH / TOLAK",
 get finIdx(){return I("Kau sell masa")},msgRe:/^Level bukan/,m1:"LEVEL",m3:"Cuma tempat untuk baca",m4:"STORY CHART",
 msgTimes:()=>[S(I("Level bukan")),W(I("Level bukan"),1),S(I("Ia cuma")),W(I("Ia cuma"),4)],
 cheat:["Tanda resistance sebagai ZON, bukan garis nipis","Harga sampai zon: jangan masuk, tengok reaksi","Harga selalu cucuk atas zon, sapu SL yang sell awal","Tunggu candle TUTUP balik bawah zon + ekor atas panjang","Trend besar naik kuat? Resistance senang pecah"],
 groups:[{p:[0,1],until:2},{p:[2]}],red:[[1,2],[2,4]],
 stampT:()=>W(2,4),
 init(){H=mk([[0,100],[6,105.1],[12,101.2],[18,105],[24,101.6],[30,105]],3,0.25);
  {const o=H.c[30];setC(H,31,o,105.9,107.3,o-0.2)}{setC(H,32,105.9,104.0,106.2,103.7)}{setC(H,33,104.0,102.6,104.3,102.3)}{setC(H,34,102.6,101.8,103,101.4)}{setC(H,35,101.8,100.9,102.1,100.6)}{setC(H,36,100.9,100.2,101.2,99.9)}
  UP=mk([[0,96],[10,99],[14,98],[24,103],[28,102],[36,107]],9,0.25)},
 hits:()=>[S(1),W(2,4),S(I("bukan satu")),S(I("jangan masuk")),S(I("sapu stop")),S(I("dengan ekor")),S(I("resistance lebih")),S(I("Save sekarang"))],
 fl:()=>[[W(2,4),"#E0465A",.4],[S(I("sapu stop")),"#E0465A",.25],[S(I("Ni lima")),"#E7CE7C",.25]],
 hook(t){const D=H,k=prog(t,0,W(2,6),37);const C=chart(D,k,{a:0,b:37,H:680,y0:60,extra:[108,99]});let h=zone(C,ZL,ZH,RED,fade(t,0.1,0.4),"RESISTANCE")+C.svg;
  const s1=S(1);if(k>30.2)h+=popc(C.X(30)-120,C.Y(105)+80,"TERUS SELL",RED,"#fff",44,s1,t);
  if(k>31.5){h+=ring(C.X(31),C.Y(107.3),tAt(31,C,0,W(2,6))+0.1,t,RED,120,0.6,10)+popc(C.X(31)-40,C.Y(107.3)-50,"SL KENA",RED,"#fff",42,tAt(31,C,0,W(2,6))+0.1,t)}
  if(k>33.5)h+=arrow(C.X(35),C.Y(104),1,170,GOLD,fade(t,tAt(33,C,0,W(2,6)),0.4),9)+popc(C.X(34)-40,C.Y(100)+30,"BARU TURUN",GOLD,"#0F1B33",40,tAt(33,C,0,W(2,6))+0.2,t);
  return h},
 steps:[
  (t,a,b)=>{const C=chart(H,30,{a:0,b:37,H:620,y0:140,extra:[108,99]});let h=C.svg;const t1=S(I("Tanda resistance")),t2=S(I("bukan satu"));
   h+=lvl(C,105.1,MUTE,fade(t,a+0.2,0.4),"",4);
   if(t>=t2)h+=xk(820,C.Y(105.1)+80,t2,t,0.7)+popc(450,830,"BUKAN GARIS NIPIS",RED,"#fff",48,t2,t);
   h+=zone(C,ZL,ZH,GOLD,fade(t,t1+0.6,0.5),"ZON RESISTANCE");if(t>=t1+0.8)h+=tick(820,C.Y(ZH)-70,t1+0.9,t,0.7);
   h+=popc(450,40,"TANDA SEBAGAI ZON",GOLD,"#0F1B33",56,t1,t);return h},
  (t,a,b)=>{const k=prog(t,a,S(I("jangan masuk")),31);const C=chart(H,k,{a:0,b:37,H:620,y0:140,extra:[108,99]});let h=zone(C,ZL,ZH,GOLD,1,"ZON")+C.svg;
   const t1=S(I("jangan masuk"));if(t>=t1)h+=popc(450,40,"JANGAN MASUK LAGI",RED,"#fff",56,t1,t)+xk(C.X(30)+80,C.Y(105)-90,t1+0.2,t,0.7);
   const t2=S(I("Tengok dulu"));if(t>=t2){const q=cl((t-t2)/1.6);h+=`<circle cx="760" cy="${C.Y(101)}" r="58" fill="rgba(5,8,15,.8)" stroke="${MUTE}" stroke-width="6"/><path d="M760 ${C.Y(101)} L760 ${C.Y(101)-48}" stroke="${INK}" stroke-width="7" stroke-linecap="round" transform="rotate(${360*q} 760 ${C.Y(101)})"/>`+popc(450,830,"TENGOK REAKSI DULU",CY,"#0F1B33",50,t2,t)}return h},
  (t,a,b)=>{const k=27+prog(t,a,S(I("sapu stop"))+0.4,5);const C=chart(H,k,{a:0,b:37,H:620,y0:140,extra:[108,99]});let h=zone(C,ZL,ZH,GOLD,1,"ZON")+C.svg;
   const sw=S(I("sapu stop"));for(let i=0;i<5;i++){const x=470+i*85,y=C.Y(ZH)-60-(i%2)*34;if(t<sw)h+=popc(x,y,"SL",RED,"#fff",30,a+0.3+i*0.12,t);else h+=`<g opacity="${1-fade(t,sw+0.1,0.5)}">`+chip(x,y,"SL",RED,"#fff",30)+`</g>`}
   if(k>31.3)h+=ring(C.X(31),C.Y(107.3),sw,t,RED,130,0.6,10)+burst(C.X(31),C.Y(107.3),sw,t,18,RED,300,9,0.8);
   h+=popc(450,40,"CUCUK ATAS ZON",RED,"#fff",56,S(I("Harga selalu"))+0.3,t);if(t>=sw)h+=popc(450,830,"SL YANG SELL AWAL DISAPU",RED,"#fff",44,sw+0.2,t);return h},
  (t,a,b)=>{let h="";const Y=v=>820-v*7.4,x=450,zl=66,zh=74;const q=fade(t,a+0.1,0.4);h+=`<rect x="60" y="${Y(zh)}" width="${780*q}" height="${Y(zl)-Y(zh)}" fill="${GOLD}" opacity=".2"/>`+txt(70,Y(zh)-16,"ZON",GOLD,36,"start",q);
   const t1=S(I("Tunggu candle"));const cq=t<t1?0:ease((t-t1)/1.2);const c=lerp(70,54,cq);
   if(t>=a+0.3){const s=back((t-a-0.3)/0.3);h+=`<g transform="translate(${x} ${Y(62)}) scale(${s}) translate(${-x} ${-Y(62)})">`+bigC(x,62,t<t1?lerp(62,72,cl((t-a-0.3)/0.6)):c,lerp(64,100,cl((t-a-0.3)/0.8)),59,Y,150,c<62?RED:GOLD)+`</g>`}
   const t2=S(I("dengan ekor"));if(t>=t1+1.2)h+=popc(x+250,Y(45),"TUTUP BAWAH ZON",CY,"#0F1B33",40,t1+1.2,t)+tick(x-250,Y(52),t1+1.4,t,0.8);
   if(t>=t2)h+=popc(x+250,Y(95),"EKOR ATAS PANJANG",INK,"#0F1B33",40,t2,t);
   h+=popc(450,30,"TUNGGU CANDLE TUTUP",GOLD,"#0F1B33",58,t1,t);return h},
  (t,a,b)=>{const nl=S(I("Ni lima"));let h="";
   if(t<nl){const k=prog(t,a,S(I("resistance lebih"))+0.8,37);const C=chart(UP,k,{a:0,b:37,H:600,y0:150});h+=lvl(C,103.2,RED,fade(t,a+0.2),"RESISTANCE",5)+C.svg;
    h+=popc(450,40,"SEMAK TIMEFRAME BESAR",CY,"#0F1B33",50,a+0.1,t);const t2=S(I("Kalau trend"));if(t>=t2)h+=popc(200,C.Y(106),"H4 NAIK KUAT",GOLD,"#0F1B33",42,t2,t);
    const t3=S(I("resistance lebih"));if(t>=t3)h+=popc(450,830,"RESISTANCE SENANG PECAH",RED,"#fff",46,t3,t)}
   else h+=mini(t,nl,"5 LANGKAH DI RESISTANCE",["Tanda sebagai ZON","Sampai zon: jangan masuk lagi","Tunggu sapu atas zon","Candle TUTUP balik bawah zon","Semak arah timeframe besar"],GOLD,S(I("Save sekarang")));
   return h}
 ]};
