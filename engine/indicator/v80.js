function setC(D,i,o,c,h,l){D.o[i]=o;D.c[i]=c;D.h[i]=h;D.l[i]=l;if(i+1<D.n)D.o[i+1]=c}
function mk(pts,seed,z=0.3){const c=[];let k=0;const n=pts[pts.length-1][0]+1;for(let i=0;i<n;i++){while(k<pts.length-2&&i>pts[k+1][0])k++;const [i0,v0]=pts[k],[i1,v1]=pts[k+1];c.push(lerp(v0,v1,cl((i-i0)/((i1-i0)||1)))+(rnd(i*5.1+seed)-0.5)*2*z)}return ohlc(c,seed)}
function lvl(C,v,col,q,lab,w=5){if(q<=0)return"";const y=C.Y(v);return `<line x1="0" x2="${900*q}" y1="${y}" y2="${y}" stroke="${col}" stroke-width="${w}" stroke-dasharray="14 10"/>`+(lab?txt(10,y-14,lab,col,34,"start",q):"")}
function zone(C,lo,hi,col,q,lab,op=0.22){if(q<=0)return"";const y1=C.Y(hi),y2=C.Y(lo);return `<rect x="0" y="${y1}" width="${900*q}" height="${y2-y1}" fill="${col}" opacity="${op}"/><line x1="0" x2="${900*q}" y1="${y1}" y2="${y1}" stroke="${col}" stroke-width="3"/><line x1="0" x2="${900*q}" y1="${y2}" y2="${y2}" stroke="${col}" stroke-width="3"/>`+(lab?txt(14,y1-14,lab,col,34,"start",q):"")}
// kad checklist yang boleh di-screenshot, muncul masa suara sebut "Save sekarang" / "Screenshot"
function mini(t,t0,title,lines,col=GOLD,saveT){if(t<t0)return"";const q=back(Math.min(1,(t-t0)/0.35));const h=150+lines.length*112;let g=`<g transform="translate(450 ${60+h/2}) scale(${q}) translate(-450 ${-(60+h/2)})"><rect x="10" y="60" width="880" height="${h}" rx="30" fill="rgba(5,8,15,.95)" stroke="${col}" stroke-width="6"/>`+txt(450,140,title,col,56);
 lines.forEach((s,i)=>{const y=232+i*112,ti=t0+0.25+i*0.12;if(t<ti)return;g+=`<circle cx="72" cy="${y-14}" r="32" fill="${col}"/>`+txt(72,y,String(i+1),"#0F1B33",40)+txt(122,y,s,INK,37,"start")});
 return g+`</g>`+popc(450,60+h+66,"SAVE SEKARANG",RED,"#fff",54,saveT??t0+0.9,t)}
//@pre VIDEO 80: RETEST SAH (batch 5, brief #3)
let FK,GD,HT;const LV=104;
const V={stamp:`<span style="font-size:140px;white-space:nowrap">KENA TRAP!</span>`,title:"RETEST<br>YANG SAH",sub:"Cara betul baca",pill:"RETEST CARA BETUL",cta:true,seed:true,q:"KOMEN: PERNAH / BELUM",
 get finIdx(){return I("Kau pernah")},msgRe:/^Level bukan/,m1:"LEVEL",m3:"Cuma tempat untuk baca",m4:"STORY CHART",
 msgTimes:()=>[S(I("Level bukan")),W(I("Level bukan"),1),S(I("Ia cuma")),W(I("Ia cuma"),4)],
 cheat:["Breakout asal: candle TUTUP kukuh di luar level","Retest sihat: datang balik perlahan, candle kecil","Level tukar peranan, candle tutup menolak ikut arah","Retest ikut arah timeframe besar lebih kuat","Candle tutup balik dalam range: retest gagal"],
 groups:[{p:[0,1],until:2},{p:[2]}],red:[[1,3],[2,3]],
 stampT:()=>W(2,3),
 init(){FK=mk([[0,100],[5,103.7],[10,100.4],[15,103.8],[20,100.5],[25,103.6]],4,0.2);
  {const o=FK.c[25];setC(FK,26,o,104.3,105.2,o-0.1)}{setC(FK,27,104.3,104.6,104.9,104.1)}{setC(FK,28,104.6,104.1,104.7,103.8)}{setC(FK,29,104.1,102.4,104.3,102.1)}{setC(FK,30,102.4,101.2,102.6,100.9)}{setC(FK,31,101.2,100.5,101.5,100.2)}
  GD=mk([[0,100],[5,103.7],[10,100.4],[15,103.8],[20,100.5],[25,103.6]],6,0.2);
  {const o=GD.c[25];setC(GD,26,o,106.2,106.5,o-0.1)}{setC(GD,27,106.2,106.9,107.2,105.9)}{setC(GD,28,106.9,106.3,107,106.1)}{setC(GD,29,106.3,105.6,106.4,105.4)}{setC(GD,30,105.6,105,105.7,104.8)}{setC(GD,31,105,104.6,105.2,104.1)}{setC(GD,32,104.6,105.9,106.1,104.2)}{setC(GD,33,105.9,107.1,107.4,105.7)}{setC(GD,34,107.1,108,108.3,106.8)}
  HT=mk([[0,95],[8,99],[12,97.5],[20,102],[24,100.5],[32,105]],8,0.25)},
 hits:()=>[W(1,3),W(2,3),S(I("Bukan ekor")),S(I("Bukan candle")),S(I("Resistance jadi")),S(I("kemudian candle")),S(I("retest gagal")),S(I("Save sekarang"))],
 fl:()=>[[W(1,3),"#E0465A",.4],[S(I("retest gagal")),"#E0465A",.25],[S(I("Ni tiga")),"#E7CE7C",.25]],
 hook(t){const D=FK,end=W(1,3)+0.4,k=prog(t,0,end,32);const C=chart(D,k,{a:0,b:32,H:680,y0:60,extra:[106,99.5]});let h=lvl(C,LV,RED,fade(t,0.1,0.4),"LEVEL")+C.svg;
  const t28=tAt(28,C,0,end);if(k>28.3)h+=popc(C.X(28)-60,C.Y(104.7)-70,"BUY RETEST",GOLD,"#0F1B33",40,t28,t);
  if(k>29.5)h+=popc(C.X(29)+20,C.Y(101)+90,"TERUS TEMBUS",RED,"#fff",42,tAt(29,C,0,end)+0.1,t)+xk(C.X(28)+120,C.Y(104.7)-70,tAt(29,C,0,end)+0.2,t,0.6);
  return h},
 steps:[
  (t,a,b)=>{let h="";const Y=v=>820-v*7.4,lv=70;const q=fade(t,a,0.4);h+=`<line x1="40" x2="${40+820*q}" y1="${Y(lv)}" y2="${Y(lv)}" stroke="${RED}" stroke-width="6" stroke-dasharray="14 10"/>`+txt(50,Y(lv)-16,"LEVEL",RED,36,"start",q);
   const t1=S(I("Breakout asal"));if(t>=t1+0.4){const s=back((t-t1-0.4)/0.3);h+=`<g transform="translate(250 ${Y(75)}) scale(${s}) translate(-250 ${-Y(75)})">`+bigC(250,62,88,92,59,Y,140,GOLD)+`</g>`+popc(250,Y(46),"TUTUP KUKUH",GOLD,"#0F1B33",40,W(I("Breakout asal"),4),t)+tick(250,Y(28),W(I("Breakout asal"),5),t,0.8)}
   const t2=S(I("Bukan ekor"));if(t>=t2){const s=back((t-t2)/0.3);h+=`<g transform="translate(650 ${Y(70)}) scale(${s}) translate(-650 ${-Y(70)})">`+bigC(650,60,66,98,55,Y,140,MUTE,0.9)+`</g>`+popc(650,Y(46),"EKOR JE",MUTE,"#0F1B33",40,t2+0.1,t)+xk(650,Y(28),W(I("Bukan ekor"),1),t,0.8)}
   h+=popc(450,30,"BREAKOUT ASAL",GOLD,"#0F1B33",60,t1,t);return h},
  (t,a,b)=>{const k=22+prog(t,a,S(I("Bukan candle"))-0.2,10);const C=chart(GD,k,{a:0,b:35,H:600,y0:150,extra:[109,99.5]});let h=lvl(C,LV,RED,1,"LEVEL")+C.svg;
   const t1=S(I("harga datang"));if(t>=t1)h+=popc(450,830,"PERLAHAN, CANDLE KECIL",GOLD,"#0F1B33",46,t1+0.4,t)+tick(C.X(30)+20,C.Y(108),W(I("harga datang"),5),t,0.6);
   const t2=S(I("Bukan candle"));if(t>=t2){const Y=v=>560-v*5;const s=back((t-t2)/0.3);h+=card(760,330,230,380,RED,fade(t,t2))+`<g transform="translate(760 330) scale(${s}) translate(-760 -330)">`+bigC(760,60,30,62,27,Y,90,RED)+`</g>`+popc(760,560,"LAJU = BAHAYA",RED,"#fff",32,t2+0.2,t)+xk(760,170,t2+0.4,t,0.55)}
   h+=popc(450,40,"MASA RETEST",CY,"#0F1B33",56,S(I("Masa retest")),t);return h},
  (t,a,b)=>{const sw=S(I("Resistance jadi")),k=29+prog(t,a,S(I("kemudian candle"))+1.2,6);const C=chart(GD,k,{a:0,b:35,H:600,y0:150,extra:[109,99.5]});const on=t>=sw;
   let h=lvl(C,LV,on?GOLD:RED,1,on?"SUPPORT BARU":"RESISTANCE",6)+C.svg;
   h+=popc(450,40,"LEVEL TUKAR PERANAN",GOLD,"#0F1B33",52,a+0.2,t);
   const t1=S(I("Harga sentuh"));if(t>=t1&&k>31.3)h+=ring(C.X(31),C.Y(104.1),t1,t,CY,110,0.6,9)+popc(C.X(31)+10,C.Y(104.1)+80,"SENTUH",CY,"#0F1B33",38,t1,t);
   const t2=S(I("kemudian candle"));if(t>=t2&&k>32.3)h+=tick(C.X(32)+80,C.Y(106.1)-60,t2+0.6,t,0.7)+popc(450,830,"CANDLE TUTUP MENOLAK",GOLD,"#0F1B33",48,t2+0.4,t);return h},
  (t,a,b)=>{const k=prog(t,a,S(I("Retest yang"))+1.2,33);const C=chart(HT,k,{a:0,b:33,H:600,y0:150});let h=C.svg;
   h+=popc(450,40,"SEMAK TIMEFRAME BESAR",CY,"#0F1B33",52,a+0.1,t)+popc(170,C.Y(104.5),"H4 NAIK",GOLD,"#0F1B33",42,a+0.8,t);
   if(k>25)h+=`<rect x="${C.X(23)}" y="${C.Y(102.6)}" width="${C.X(27)-C.X(23)}" height="${C.Y(99.8)-C.Y(102.6)}" rx="10" fill="none" stroke="${CY}" stroke-width="5" opacity="${fade(t,S(I("Retest yang")))}"/>`;
   const t2=S(I("Retest yang"));if(t>=t2)h+=popc(450,830,"IKUT ARAH BESAR = LEBIH KUAT",GOLD,"#0F1B33",42,t2+0.3,t);return h},
  (t,a,b)=>{const nl=S(I("Ni tiga"));let h="";
   if(t<nl){const k=24+prog(t,a,S(I("retest gagal"))+0.4,8);const C=chart(FK,k,{a:0,b:32,H:600,y0:150,extra:[106,99.5]});h+=lvl(C,LV,RED,1,"LEVEL")+C.svg;
    if(k>29.3)h+=popc(C.X(29)+10,C.Y(101.6)+80,"TUTUP DALAM RANGE",RED,"#fff",36,S(I("retest gagal"))-0.6,t);
    const t1=S(I("retest gagal"));if(t>=t1)h+=xk(C.X(29)+150,C.Y(104.5)-80,t1,t,0.7)+popc(450,40,"RETEST GAGAL",RED,"#fff",60,t1,t);
    const t2=S(I("Terima"));if(t>=t2)h+=popc(450,830,"TERIMA, JANGAN PAKSA",GOLD,"#0F1B33",50,t2,t)}
   else h+=mini(t,nl,"3 TANDA RETEST SAH",["Breakout TUTUP kukuh di luar level","Retest perlahan, candle kecil","Candle tutup menolak ikut arah"],GOLD,S(I("Save sekarang")));
   return h}
 ]};
