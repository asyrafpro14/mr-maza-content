function setC(D,i,o,c,h,l){D.o[i]=o;D.c[i]=c;D.h[i]=h;D.l[i]=l;if(i+1<D.n)D.o[i+1]=c}
function mk(pts,seed,z=0.3){const c=[];let k=0;const n=pts[pts.length-1][0]+1;for(let i=0;i<n;i++){while(k<pts.length-2&&i>pts[k+1][0])k++;const [i0,v0]=pts[k],[i1,v1]=pts[k+1];c.push(lerp(v0,v1,cl((i-i0)/((i1-i0)||1)))+(rnd(i*5.1+seed)-0.5)*2*z)}return ohlc(c,seed)}
function lvl(C,v,col,q,lab,w=5){if(q<=0)return"";const y=C.Y(v);return `<line x1="0" x2="${900*q}" y1="${y}" y2="${y}" stroke="${col}" stroke-width="${w}" stroke-dasharray="14 10"/>`+(lab?txt(10,y-14,lab,col,34,"start",q):"")}
function zone(C,lo,hi,col,q,lab,op=0.22){if(q<=0)return"";const y1=C.Y(hi),y2=C.Y(lo);return `<rect x="0" y="${y1}" width="${900*q}" height="${y2-y1}" fill="${col}" opacity="${op}"/><line x1="0" x2="${900*q}" y1="${y1}" y2="${y1}" stroke="${col}" stroke-width="3"/><line x1="0" x2="${900*q}" y1="${y2}" y2="${y2}" stroke="${col}" stroke-width="3"/>`+(lab?txt(14,y1-14,lab,col,34,"start",q):"")}
// kad checklist yang boleh di-screenshot, muncul masa suara sebut "Save sekarang" / "Screenshot"
function mini(t,t0,title,lines,col=GOLD,saveT){if(t<t0)return"";const q=back(Math.min(1,(t-t0)/0.35));const h=150+lines.length*112;let g=`<g transform="translate(450 ${60+h/2}) scale(${q}) translate(-450 ${-(60+h/2)})"><rect x="10" y="60" width="880" height="${h}" rx="30" fill="rgba(5,8,15,.95)" stroke="${col}" stroke-width="6"/>`+txt(450,140,title,col,56);
 lines.forEach((s,i)=>{const y=232+i*112,ti=t0+0.25+i*0.12;if(t<ti)return;g+=`<circle cx="72" cy="${y-14}" r="32" fill="${col}"/>`+txt(72,y,String(i+1),"#0F1B33",40)+txt(122,y,s,INK,37,"start")});
 return g+`</g>`+popc(450,60+h+66,"SAVE SEKARANG",RED,"#fff",54,saveT??t0+0.9,t)}
function ringS(x,y,r,col,w=8){return `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${col}" stroke-width="${w}" filter="url(#gw)"/>`}
function tfTag(x,y,s,col){return chip(x,y,s,col,col===GOLD||col===CY?"#0F1B33":"#fff",40)}
//@pre VIDEO 108: KEJAR HARGA (batch 9, brief #4)
let D,BO,TOP,PB;const EX={a:2,b:54,H:600,y0:150,extra:[116,96]};const LV=101.5;
const V={full0:true,stamp:`<span style="font-size:130px;white-space:nowrap">SANGKUT!</span>`,title:"KEJAR<br>HARGA",sub:"Cara betul bila harga lari",pill:"BILA HARGA DAH LARI",cta:true,seed:true,q:"KOMEN: KEJAR / LEPAS",
 msgRe:/^Candle besar bukan/,m1:"CANDLE",m3:"Cuma pengesahan pada",m4:"STORY CHART",
 get finIdx(){return I("Kau kejar")},
 msgTimes:()=>[S(I("Candle besar bukan")),W(I("Candle besar bukan"),2),S(I("Ia cuma")),W(I("Ia cuma"),4)],
 cheat:["Tanya diri: masuk sebab setup, atau takut terlepas?","Makin jauh harga lari dari level, makin jauh SL, makin besar risiko","Tengok sebab harga bergerak masih ada, atau dah penat","Tunggu pullback ke level seterusnya, atau struktur baru","Tak ada setup? Lepaskan. Market buka setiap hari"],
 groups:[{p:[0,1,2]}],red:[[2,1]],
 stampT:()=>S(2)+0.4,
 init(){D=mk([[0,99],[10,101.2],[16,100.2],[22,101],[23,102.5],[29,112.6],[31,113.4],[33,112.8],[38,104],[41,103.4],[46,108.5],[53,113]],108,0.25);
  BO=23;TOP=hiIdx(D,28,34);PB=loIdx(D,36,43)},
 hits:()=>[S(2),S(I("Tanya diri")),S(I("Makin jauh harga")),S(I("makin besar")),S(I("Tengok sama")),S(I("Tunggu harga")),S(I("Kalau tak ada")),S(I("Save sekarang"))],
 fl:()=>[[S(2),"#E0465A",.35],[S(I("makin besar")),"#E0465A",.3],[S(I("Ni lima")),"#E7CE7C",.25]],
 hook(t){const k=TOP-3+prog(t,0,1.4,4);const C=chart(D,k,{a:2,b:40,H:560,y0:150,extra:[116,98]});let h=lvl(C,LV,CY,1,"LEVEL",5)+C.svg;
  h+=chip(C.X(TOP)-40,C.Y(D.h[TOP])-80,"KEJAR?",RED,"#fff",48);return h},
 steps:[
  (t,a,b)=>{const C=chart(D,TOP+1,EX);const t1=S(I("aku masuk")),t2=S(I("atau sebab takut"));let h=lvl(C,LV,CY,1,"LEVEL",5)+C.svg+popc(450,40,"TANYA DIRI",GOLD,"#0F1B33",60,a+0.1,t);
   if(t>=t1)h+=popc(260,800,"SEBAB SETUP?",CY,"#0F1B33",42,t1,t);if(t>=t2)h+=popc(660,800,"TAKUT TERLEPAS?",RED,"#fff",42,t2,t);return h},
  (t,a,b)=>{const C=chart(D,TOP+1,EX);const t1=S(I("makin jauh stop")),t2=S(I("makin besar"));const ex=D.c[TOP];let h=lvl(C,LV,CY,1,"LEVEL",5)+lvl(C,ex,GOLD,fade(t,a+0.2,0.4),"ENTRY KEJAR",5)+C.svg+popc(450,40,"MAKIN JAUH, MAKIN BAHAYA",RED,"#fff",46,a+0.1,t);
   if(t>=t1){const q=fade(t,t1,0.6),y1=C.Y(ex),y2=C.Y(LV-0.8);h+=`<line x1="760" x2="760" y1="${y1}" y2="${lerp(y1,y2,q)}" stroke="${RED}" stroke-width="8"/>`+lvl(C,LV-0.8,RED,q,"STOP LOSS",5)}
   if(t>=t2)h+=popc(450,830,"SL JAUH = RISIKO BESAR",RED,"#fff",46,t2,t);return h},
  (t,a,b)=>{const t1=S(I("Tengok sama")),t2=S(I("atau dah mula penat"));const k=TOP+1+prog(t,t1,t2+0.4,2);const C=chart(D,k,EX);let h=lvl(C,LV,CY,1,"LEVEL",5)+C.svg+popc(450,40,"SEBAB MASIH ADA?",GOLD,"#0F1B33",52,a+0.1,t);
   if(t>=t2)h+=ringS(C.X(TOP+1),C.Y(D.h[TOP+1]),55,GOLD)+popc(450,830,"CANDLE MENGECIL = PENAT",GOLD,"#0F1B33",42,t2+0.2,t);return h},
  (t,a,b)=>{const t1=S(I("Tunggu harga"));const k=TOP+3+prog(t,a,t1+1.8,PB+2-TOP-3);const C=chart(D,k,EX);let h=zone(C,LV,LV+2.6,CY,fade(t,t1,0.5),"LEVEL SETERUSNYA")+C.svg+popc(450,40,"TUNGGU PULLBACK",CY,"#0F1B33",54,a+0.1,t);
   if(k>=PB+0.95)h+=ringS(C.X(PB),C.Y(D.l[PB]),45,CY)+popc(450,830,"ATAU STRUKTUR BARU",GOLD,"#0F1B33",44,S(I("atau buat"))+0.1,t);return h},
  (t,a,b)=>{const nl5=S(I("Ni lima"));let h="";
   if(t<nl5){const t1=S(I("lepaskan")),t2=S(I("Market buka"));h+=popc(450,300,"TAK ADA SETUP?",RED,"#fff",62,a+0.1,t)+popc(450,520,"LEPASKAN",GOLD,"#0F1B33",90,t1,t)+popc(450,760,"MARKET BUKA SETIAP HARI",CY,"#0F1B33",46,t2,t)}
   else h+=mini(t,nl5,"5 LANGKAH BILA HARGA LARI",["Setup atau takut terlepas?","Jauh dari level: SL jauh","Sebab masih ada atau penat?","Tunggu pullback / struktur baru","Tiada setup: lepaskan"],GOLD,S(I("Save sekarang")));
   return h}
 ]};
