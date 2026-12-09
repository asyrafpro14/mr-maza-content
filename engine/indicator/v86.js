function setC(D,i,o,c,h,l){D.o[i]=o;D.c[i]=c;D.h[i]=h;D.l[i]=l;if(i+1<D.n)D.o[i+1]=c}
function mk(pts,seed,z=0.3){const c=[];let k=0;const n=pts[pts.length-1][0]+1;for(let i=0;i<n;i++){while(k<pts.length-2&&i>pts[k+1][0])k++;const [i0,v0]=pts[k],[i1,v1]=pts[k+1];c.push(lerp(v0,v1,cl((i-i0)/((i1-i0)||1)))+(rnd(i*5.1+seed)-0.5)*2*z)}return ohlc(c,seed)}
function lvl(C,v,col,q,lab,w=5){if(q<=0)return"";const y=C.Y(v);return `<line x1="0" x2="${900*q}" y1="${y}" y2="${y}" stroke="${col}" stroke-width="${w}" stroke-dasharray="14 10"/>`+(lab?txt(10,y-14,lab,col,34,"start",q):"")}
function zone(C,lo,hi,col,q,lab,op=0.22){if(q<=0)return"";const y1=C.Y(hi),y2=C.Y(lo);return `<rect x="0" y="${y1}" width="${900*q}" height="${y2-y1}" fill="${col}" opacity="${op}"/><line x1="0" x2="${900*q}" y1="${y1}" y2="${y1}" stroke="${col}" stroke-width="3"/><line x1="0" x2="${900*q}" y1="${y2}" y2="${y2}" stroke="${col}" stroke-width="3"/>`+(lab?txt(14,y1-14,lab,col,34,"start",q):"")}
// kad checklist yang boleh di-screenshot, muncul masa suara sebut "Save sekarang" / "Screenshot"
function mini(t,t0,title,lines,col=GOLD,saveT){if(t<t0)return"";const q=back(Math.min(1,(t-t0)/0.35));const h=150+lines.length*112;let g=`<g transform="translate(450 ${60+h/2}) scale(${q}) translate(-450 ${-(60+h/2)})"><rect x="10" y="60" width="880" height="${h}" rx="30" fill="rgba(5,8,15,.95)" stroke="${col}" stroke-width="6"/>`+txt(450,140,title,col,56);
 lines.forEach((s,i)=>{const y=232+i*112,ti=t0+0.25+i*0.12;if(t<ti)return;g+=`<circle cx="72" cy="${y-14}" r="32" fill="${col}"/>`+txt(72,y,String(i+1),"#0F1B33",40)+txt(122,y,s,INK,37,"start")});
 return g+`</g>`+popc(450,60+h+66,"SAVE SEKARANG",RED,"#fff",54,saveT??t0+0.9,t)}
//@pre VIDEO 86: PECAH HIGH SEMALAM (batch 6, brief #6)
let D,G,PH,PL;
function base(seed){return mk([[0,100],[4,104],[8,101],[11,104.6],[15,102],[16,102],[20,103.6],[24,102.4],[28,104]],seed,0.22)}
function sep(C,q){if(q<=0)return"";const x=C.X(16.5);return `<line x1="${x}" x2="${x}" y1="${C.Y(C.mx)}" y2="${C.Y(C.mn)}" stroke="${MUTE}" stroke-width="3" stroke-dasharray="6 8" opacity="${q}"/>`+txt(x-20,C.Y(C.mn)-14,"SEMALAM",MUTE,30,"end",q)+txt(x+20,C.Y(C.mn)-14,"HARI INI",MUTE,30,"start",q)}
const V={stamp:`<span style="font-size:150px;white-space:nowrap">KENA TRAP!</span>`,title:"HIGH & LOW<br>SEMALAM",sub:"Cara betul baca",pill:"HIGH SEMALAM CARA BETUL",cta:true,seed:true,q:"KOMEN: KEJAR / TUNGGU",
 get finIdx(){return I("Bila harga pecah")},msgRe:/^Level bukan/,m1:"LEVEL",m3:"Cuma tempat untuk baca",m4:"STORY CHART",
 msgTimes:()=>[S(I("Level bukan")),W(I("Level bukan"),1),S(I("Ia cuma")),W(I("Ia cuma"),4)],
 cheat:["Tanda HIGH dan LOW hari sebelumnya","Di situ SL dan order breakout berkumpul","Harga boleh cucuk sekejap, sapu, patah balik","Breakout sah: candle TUTUP kukuh di luar + bertahan","Tutup balik bawah high semalam = sapuan, jangan kejar"],
 groups:[{p:[0],until:1},{p:[1]}],red:[[0,0],[1,2]],
 stampT:()=>W(1,2),
 init(){D=base(7);PH=Math.max(...D.h.slice(0,17));PL=Math.min(...D.l.slice(0,17));
  {const o=D.c[28];setC(D,29,o,PH-0.25,PH+1.3,o-0.2)}setC(D,30,PH-0.25,PH-1.2,PH,PH-1.5);setC(D,31,PH-1.2,PH-2,PH-1,PH-2.3);setC(D,32,PH-2,PH-2.6,PH-1.8,PH-2.9);
  G=base(7);{const o=G.c[28];setC(G,29,o,PH+1.2,PH+1.4,o-0.2)}setC(G,30,PH+1.2,PH+0.9,PH+1.4,PH+0.35);setC(G,31,PH+0.9,PH+1.8,PH+2,PH+0.7);setC(G,32,PH+1.8,PH+2.6,PH+2.8,PH+1.6)},
 hits:()=>[S(1),W(1,2),S(I("Tanda high")),S(I("Di situ")),S(I("sapu order")),S(I("kemudian patah")),S(I("Breakout sah")),S(I("Bukan ekor")),S(I("anggap")),S(I("Jangan kejar")),S(I("Save sekarang"))],
 fl:()=>[[W(1,2),"#E0465A",.4],[S(I("sapu order")),"#E0465A",.3],[S(I("Ni lima")),"#E7CE7C",.25]],
 hook(t){const e=W(1,4);const k=prog(t,0,e,33);const C=chart(D,k,{a:0,b:33,H:680,y0:60,extra:[PH+2,PL-0.5]});let h=lvl(C,PH,GOLD,fade(t,0.1,0.4),"HIGH SEMALAM",5)+sep(C,fade(t,0.2))+C.svg;
  const tb=tAt(29,C,0,e);if(k>29.4)h+=popc(C.X(29)-60,C.Y(PH+1.3)-60,"BUY",GOLD,"#0F1B33",44,tb,t);
  const tt=tAt(30,C,0,e);if(k>30.4)h+=ring(C.X(29),C.Y(PH+1.3),tt,t,RED,110,0.6,9)+arrow(C.X(31)+20,C.Y(PH-0.5),1,150,RED,fade(t,tt,0.4),9)+popc(C.X(30)-30,C.Y(PH-2.6)+40,"KENA TRAP",RED,"#fff",44,tt+0.2,t);
  return h},
 steps:[
  (t,a,b)=>{const C=chart(D,28.5,{a:0,b:33,H:620,y0:140,extra:[PH+2,PL-0.5]});let h=sep(C,fade(t,a+0.1))+C.svg;const t1=S(I("Tanda high")),t2=S(I("Ramai trader"));
   h+=lvl(C,PH,GOLD,fade(t,t1+0.3,0.6),"HIGH SEMALAM",6)+lvl(C,PL,CY,fade(t,t1+0.9,0.6),"LOW SEMALAM",6);
   h+=popc(450,40,"TANDA HIGH & LOW SEMALAM",GOLD,"#0F1B33",48,t1,t);if(t>=t2)h+=popc(450,830,"SEMUA ORANG TENGOK LEVEL SAMA",CY,"#0F1B33",42,t2,t);return h},
  (t,a,b)=>{const C=chart(D,28.5,{a:0,b:33,H:620,y0:140,extra:[PH+2.4,PL-0.5]});let h=lvl(C,PH,GOLD,1,"HIGH SEMALAM",6)+sep(C,1)+C.svg;const t1=S(I("Di situ"));
   const L=[["SL",RED,"#fff"],["BUY STOP",GOLD,"#0F1B33"],["SL",RED,"#fff"],["BUY STOP",GOLD,"#0F1B33"],["SL",RED,"#fff"]];
   L.forEach(([s,c,f],i)=>{h+=popc(470+(i%3)*150,C.Y(PH)-50-Math.floor(i/3)*70-(i%2)*10,s,c,f,28,t1+0.3+i*0.22,t)});
   h+=popc(450,40,"ORDER BERKUMPUL DI SINI",GOLD,"#0F1B33",50,t1,t);if(t>=W(I("Di situ"),3))h+=popc(450,830,"STOP LOSS + ORDER BREAKOUT",RED,"#fff",44,W(I("Di situ"),3),t);return h},
  (t,a,b)=>{const t1=S(I("Harga kadang")),t2=S(I("sapu order")),t3=S(I("kemudian patah"));const k=28+prog(t,t1+0.5,t3+1,5);const C=chart(D,k,{a:0,b:33,H:620,y0:140,extra:[PH+2.4,PL-0.5]});let h=lvl(C,PH,GOLD,1,"HIGH SEMALAM",6)+sep(C,1)+C.svg;
   for(let i=0;i<4;i++){const x=520+i*100,y=C.Y(PH)-60-(i%2)*30;if(t<t2)h+=popc(x,y,"SL",RED,"#fff",28,a+0.2+i*0.1,t);else h+=`<g opacity="${1-fade(t,t2+0.1,0.5)}">`+chip(x,y,"SL",RED,"#fff",28)+`</g>`}
   h+=popc(450,40,"CUCUK SEKEJAP",RED,"#fff",58,t1,t);if(k>29.3)h+=burst(C.X(29),C.Y(PH+1.3),t2,t,18,RED,300,9,0.8)+ring(C.X(29),C.Y(PH+1.3),t2,t,RED,120,0.6,10);
   if(t>=t3)h+=arrow(C.X(31)+20,C.Y(PH-0.4),1,140,RED,fade(t,t3,0.4),9)+popc(450,830,"PATAH BALIK MASUK RANGE",RED,"#fff",46,t3,t);return h},
  (t,a,b)=>{const t1=S(I("Breakout sah")),tw=W(I("Breakout sah"),11),t2=S(I("Bukan ekor"));const k=28+prog(t,t1,tw+0.6,5);const C=chart(G,k,{a:0,b:33,H:620,y0:140,extra:[PH+3,PL-0.5]});let h=lvl(C,PH,GOLD,1,"HIGH SEMALAM",6)+sep(C,1)+C.svg;
   h+=popc(450,40,"TUTUP KUKUH DI LUAR",GOLD,"#0F1B33",54,t1,t);if(k>29.9)h+=tick(C.X(29)-80,C.Y(PH+1.2)-40,tAt(29,C,t1,tw+0.6)+0.2,t,0.6);
   if(t>=tw)h+=popc(C.X(30),C.Y(PH)+70,"BERTAHAN",CY,"#0F1B33",38,tw,t);
   if(t>=t2)h+=popc(450,830,"BUKAN EKOR SAHAJA",RED,"#fff",50,t2,t)+xk(790,830,t2+0.2,t,0.55);return h},
  (t,a,b)=>{const nl=S(I("Ni lima"));let h="";
   if(t<nl){const C=chart(D,31,{a:0,b:33,H:600,y0:150,extra:[PH+2.4,PL-0.5]});h+=lvl(C,PH,GOLD,1,"HIGH SEMALAM",6)+sep(C,1)+C.svg;const t1=S(I("Kalau candle")),t2=S(I("anggap")),t3=S(I("Jangan kejar"));
    h+=ring(C.X(29),C.Y(PH-0.25),t1+0.6,t,RED,100,0.6,9)+popc(450,40,"TUTUP BALIK BAWAH",RED,"#fff",54,t1,t);
    if(t>=t2)h+=popc(450,760,"ITU SAPUAN",GOLD,"#0F1B33",52,t2,t);if(t>=t3)h+=popc(450,860,"JANGAN KEJAR",RED,"#fff",52,t3,t)+xk(760,860,t3+0.2,t,0.55)}
   else h+=mini(t,nl,"5 LANGKAH HIGH SEMALAM",["Tanda high & low semalam","SL + order berkumpul di situ","Cucuk sekejap = boleh jadi sapu","Breakout sah: TUTUP + bertahan","Tutup balik bawah: jangan kejar"],GOLD,S(I("Save sekarang")));
   return h}
 ]};
