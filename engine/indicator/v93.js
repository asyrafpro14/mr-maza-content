function setC(D,i,o,c,h,l){D.o[i]=o;D.c[i]=c;D.h[i]=h;D.l[i]=l;if(i+1<D.n)D.o[i+1]=c}
function mk(pts,seed,z=0.3){const c=[];let k=0;const n=pts[pts.length-1][0]+1;for(let i=0;i<n;i++){while(k<pts.length-2&&i>pts[k+1][0])k++;const [i0,v0]=pts[k],[i1,v1]=pts[k+1];c.push(lerp(v0,v1,cl((i-i0)/((i1-i0)||1)))+(rnd(i*5.1+seed)-0.5)*2*z)}return ohlc(c,seed)}
function lvl(C,v,col,q,lab,w=5){if(q<=0)return"";const y=C.Y(v);return `<line x1="0" x2="${900*q}" y1="${y}" y2="${y}" stroke="${col}" stroke-width="${w}" stroke-dasharray="14 10"/>`+(lab?txt(10,y-14,lab,col,34,"start",q):"")}
function zone(C,lo,hi,col,q,lab,op=0.22){if(q<=0)return"";const y1=C.Y(hi),y2=C.Y(lo);return `<rect x="0" y="${y1}" width="${900*q}" height="${y2-y1}" fill="${col}" opacity="${op}"/><line x1="0" x2="${900*q}" y1="${y1}" y2="${y1}" stroke="${col}" stroke-width="3"/><line x1="0" x2="${900*q}" y1="${y2}" y2="${y2}" stroke="${col}" stroke-width="3"/>`+(lab?txt(14,y1-14,lab,col,34,"start",q):"")}
// kad checklist yang boleh di-screenshot, muncul masa suara sebut "Save sekarang" / "Screenshot"
function mini(t,t0,title,lines,col=GOLD,saveT){if(t<t0)return"";const q=back(Math.min(1,(t-t0)/0.35));const h=150+lines.length*112;let g=`<g transform="translate(450 ${60+h/2}) scale(${q}) translate(-450 ${-(60+h/2)})"><rect x="10" y="60" width="880" height="${h}" rx="30" fill="rgba(5,8,15,.95)" stroke="${col}" stroke-width="6"/>`+txt(450,140,title,col,56);
 lines.forEach((s,i)=>{const y=232+i*112,ti=t0+0.25+i*0.12;if(t<ti)return;g+=`<circle cx="72" cy="${y-14}" r="32" fill="${col}"/>`+txt(72,y,String(i+1),"#0F1B33",40)+txt(122,y,s,INK,37,"start")});
 return g+`</g>`+popc(450,60+h+66,"SAVE SEKARANG",RED,"#fff",54,saveT??t0+0.9,t)}
function ringS(x,y,r,col,w=8){return `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${col}" stroke-width="${w}" filter="url(#gw)"/>`}
//@pre VIDEO 93: CANDLE HIJAU BESAR (batch 7, Siri Candle 3/5, brief #2)
let G;
const V={full0:true,series:"Siri Candle 3/5",stamp:`<span style="font-size:130px;white-space:nowrap">BELI KAT PUNCAK!</span>`,title:"CANDLE<br>BESAR",sub:"Cara betul baca",pill:"CANDLE BESAR CARA BETUL",cta:true,seed:true,q:"KOMEN: BARU / AKHIR",
 get finIdx(){return I("Candle besar lepas")},msgRe:/^Candle bukan/,m1:"CANDLE",m3:"Cuma pengesahan pada",m4:"STORY CHART",
 msgTimes:()=>[S(I("Candle bukan")),W(I("Candle bukan"),1),S(I("Ia cuma")),W(I("Ia cuma"),4)],
 cheat:["Candle besar pecah keluar range: tenaga baru","Candle besar lepas naik lama: boleh jadi tenaga terakhir","Paling besar dalam seluruh pergerakan: hati-hati","Candle selepasnya tak mampu sambung: pembeli penat","Jangan kejar, tunggu harga rehat dan tunjuk arah"],
 groups:[{p:[0]}],red:[[0,2],[0,4]],
 stampT:()=>S(1),
 init(){G=mk([[0,100],[11,100.6],[12,103.2],[26,110.6],[27,110.6],[33,110.6]],8,0.5);
  setC(G,11,100.5,100.7,101,100.2);setC(G,12,100.7,103.3,103.5,100.6);setC(G,27,110.6,115.2,115.5,110.4);
  setC(G,28,115.2,115.0,115.9,114.4);setC(G,29,115.0,114.1,115.4,113.8);setC(G,30,114.1,113.0,114.5,112.7);setC(G,31,113.0,113.5,113.9,112.6);setC(G,32,113.5,112.4,113.7,112.1)},
 hits:()=>[S(1),S(I("Candle besar yang")),S(I("itu tenaga baru")),S(I("boleh jadi")),S(I("hati-hati")),S(I("pembeli dah")),S(I("Jangan kejar")),S(I("Save sekarang"))],
 fl:()=>[[S(1),"#E0465A",.4],[S(I("boleh jadi")),"#E0465A",.3],[S(I("Ni lima")),"#E7CE7C",.25]],
 hook(t){const t1=S(1);const k=20+prog(t,t1+0.3,t1+1.8,5);const C=chart(G,k,{a:8,b:33,H:640,y0:60,extra:[117,102]});let h=C.svg;
  const x=C.X(27);h+=ringS(x,C.Y(113),70,GOLD)+chip(x-150,C.Y(115.5)-50,"CANDLE BESAR! BUY?",GOLD,"#0F1B33",42);
  if(k>22)h+=arrow(C.X(30)+20,C.Y(115.2),1,C.Y(112.6)-C.Y(115.2),RED,fade(t,t1+1,0.4),9);return h},
 steps:[
  (t,a,b)=>{const C=chart(G,13,{a:0,b:16,H:620,y0:140,extra:[104.5,99.2]});const t1=S(I("Candle besar yang")),t2=S(I("itu tenaga baru"));let h=band(C.Y(101.1),C.Y(99.8),MUTE,fade(t,a,0.4),0.15)+C.svg;
   h+=popc(450,40,"TENGOK DI MANA IA MUNCUL",GOLD,"#0F1B33",48,a+0.1,t)+popc(C.X(4),C.Y(101.1)-30,"RANGE",MUTE,"#0F1B33",36,a+0.3,t);
   if(t>=t1)h+=ringS(C.X(12),C.Y(102),60,GOLD)+popc(C.X(12)+120,C.Y(103.5)-60,"PECAH RANGE",GOLD,"#0F1B33",40,t1,t);if(t>=t2)h+=popc(450,830,"TENAGA BARU",GOLD,"#0F1B33",58,t2,t)+tick(760,830,t2+0.2,t,0.7);return h},
  (t,a,b)=>{const C=chart(G,20,{a:8,b:33,H:620,y0:140,extra:[117,102]});const t1=S(I("Candle besar selepas")),t2=S(I("boleh jadi"));let h=C.svg;
   h+=popc(450,40,"SELEPAS NAIK LAMA",GOLD,"#0F1B33",54,t1,t);if(t>=t1)h+=arrow(C.X(16),C.Y(106),-1,C.Y(106)-C.Y(111),CY,fade(t,t1,0.5),8);
   if(t>=t2)h+=ringS(C.X(27),C.Y(113),70,RED)+popc(450,830,"BOLEH JADI TENAGA TERAKHIR",RED,"#fff",46,t2,t);return h},
  (t,a,b)=>{const C=chart(G,20,{a:8,b:33,H:470,y0:140,extra:[117,102]});const t1=S(I("Bandingkan")),t2=S(I("Kalau ia")),t3=S(I("hati-hati"));let h=C.svg;
   h+=popc(450,40,"BANDINGKAN SAIZ",GOLD,"#0F1B33",56,t1,t);const base=780;
   for(let i=8;i<28;i++){const sz=Math.abs(G.c[i]-G.o[i]),bh=sz*34,ti=t1+0.2+(i-8)*0.04;if(t<ti)continue;const big=i===27;h+=`<rect x="${C.X(i)-C.cw*0.3}" y="${base-bh}" width="${C.cw*0.6}" height="${bh}" fill="${big?RED:MUTE}" opacity="${big?1:0.6}"/>`}
   h+=`<line x1="0" x2="900" y1="${base}" y2="${base}" stroke="${MUTE}" stroke-width="2"/>`+txt(10,base+40,"SAIZ BODY",MUTE,30,"start");
   if(t>=t2)h+=popc(C.X(27)-120,base-200,"PALING BESAR",RED,"#fff",38,t2,t);if(t>=t3)h+=popc(450,860,"HATI-HATI",RED,"#fff",56,t3,t);return h},
  (t,a,b)=>{const t1=S(I("Kalau harga tak")),t2=S(I("pembeli dah"));const k=20+prog(t,t1,t2,4);const C=chart(G,k,{a:8,b:33,H:620,y0:140,extra:[117,102]});let h=lvl(C,115.5,MUTE,fade(t,a+0.3),"",3)+C.svg;
   h+=popc(450,40,"TENGOK CANDLE SELEPASNYA",GOLD,"#0F1B33",48,a+0.1,t);if(k>21)h+=popc(C.X(29)-40,C.Y(116.4)-40,"TAK MAMPU SAMBUNG",CY,"#0F1B33",36,t1+0.5,t);
   if(t>=t2)h+=popc(450,830,"PEMBELI DAH PENAT",RED,"#fff",54,t2,t);return h},
  (t,a,b)=>{const nl=S(I("Ni lima"));let h="";
   if(t<nl){const C=chart(G,25,{a:8,b:33,H:620,y0:140,extra:[117,102]});const t1=S(I("Tunggu harga"));h+=C.svg;
    h+=popc(450,40,"JANGAN KEJAR CANDLE BESAR",RED,"#fff",48,a+0.1,t)+xk(C.X(27)+90,C.Y(115.5)-40,a+0.5,t,0.7);
    if(t>=t1)h+=band(C.Y(114),C.Y(112),CY,fade(t,t1,0.5),0.15)+popc(450,830,"TUNGGU REHAT + ARAH SEMULA",CY,"#0F1B33",44,t1+0.2,t)}
   else h+=mini(t,nl,"5 LANGKAH CANDLE BESAR",["Pecah range = tenaga baru","Lepas naik lama = mungkin akhir","Paling besar? Hati-hati","Tak mampu sambung = penat","Jangan kejar, tunggu rehat"],GOLD,S(I("Save sekarang")));
   return h}
 ]};
