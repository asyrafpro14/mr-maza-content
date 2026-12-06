function setC(D,i,o,c,h,l){D.o[i]=o;D.c[i]=c;D.h[i]=h;D.l[i]=l;if(i+1<D.n)D.o[i+1]=c}
function mk(pts,seed,z=0.3){const c=[];let k=0;const n=pts[pts.length-1][0]+1;for(let i=0;i<n;i++){while(k<pts.length-2&&i>pts[k+1][0])k++;const [i0,v0]=pts[k],[i1,v1]=pts[k+1];c.push(lerp(v0,v1,cl((i-i0)/((i1-i0)||1)))+(rnd(i*5.1+seed)-0.5)*2*z)}return ohlc(c,seed)}
function lvl(C,v,col,q,lab,w=5){if(q<=0)return"";const y=C.Y(v);return `<line x1="0" x2="${900*q}" y1="${y}" y2="${y}" stroke="${col}" stroke-width="${w}" stroke-dasharray="14 10"/>`+(lab?txt(10,y-14,lab,col,34,"start",q):"")}
function zone(C,lo,hi,col,q,lab,op=0.22){if(q<=0)return"";const y1=C.Y(hi),y2=C.Y(lo);return `<rect x="0" y="${y1}" width="${900*q}" height="${y2-y1}" fill="${col}" opacity="${op}"/><line x1="0" x2="${900*q}" y1="${y1}" y2="${y1}" stroke="${col}" stroke-width="3"/><line x1="0" x2="${900*q}" y1="${y2}" y2="${y2}" stroke="${col}" stroke-width="3"/>`+(lab?txt(14,y1-14,lab,col,34,"start",q):"")}
// kad checklist yang boleh di-screenshot, muncul masa suara sebut "Save sekarang" / "Screenshot"
function mini(t,t0,title,lines,col=GOLD,saveT){if(t<t0)return"";const q=back(Math.min(1,(t-t0)/0.35));const h=150+lines.length*112;let g=`<g transform="translate(450 ${60+h/2}) scale(${q}) translate(-450 ${-(60+h/2)})"><rect x="10" y="60" width="880" height="${h}" rx="30" fill="rgba(5,8,15,.95)" stroke="${col}" stroke-width="6"/>`+txt(450,140,title,col,56);
 lines.forEach((s,i)=>{const y=232+i*112,ti=t0+0.25+i*0.12;if(t<ti)return;g+=`<circle cx="72" cy="${y-14}" r="32" fill="${col}"/>`+txt(72,y,String(i+1),"#0F1B33",40)+txt(122,y,s,INK,37,"start")});
 return g+`</g>`+popc(450,60+h+66,"SAVE SEKARANG",RED,"#fff",54,saveT??t0+0.9,t)}
//@pre VIDEO 81: TUNGGU CANDLE TUTUP (batch 5, brief #4)
let D2,BK;const LV=104;
// candle hidup: badan naik dulu, kemudian patah balik bila hampir tutup
function liveC(x,Y,w,t,t0,t1,o,peak,cEnd,hiEnd,lo){const q=cl((t-t0)/(t1-t0));const up=ease(cl(q/0.5)),dn=ease(cl((q-0.5)/0.5));const c=q<0.5?lerp(o,peak,up):lerp(peak,cEnd,dn);const hi=Math.max(o,c,q<0.5?lerp(o,peak+2,up):lerp(peak+2,hiEnd,dn));return bigC(x,o,c,hi,lo,Y,w,c>=o?GOLD:RED)}
function clockF(cx,cy,r,q,col=INK){return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="rgba(5,8,15,.85)" stroke="${MUTE}" stroke-width="7"/>`+[0,1,2,3].map(i=>`<line x1="${cx}" y1="${cy-r}" x2="${cx}" y2="${cy-r+22}" stroke="${GOLD}" stroke-width="7" transform="rotate(${i*90} ${cx} ${cy})"/>`).join("")+`<path d="M${cx} ${cy} L${cx} ${cy-r*0.8}" stroke="${col}" stroke-width="8" stroke-linecap="round" transform="rotate(${360*q} ${cx} ${cy})"/><circle cx="${cx}" cy="${cy}" r="10" fill="${col}"/>`}
const V={stamp:`<span style="font-size:120px;white-space:nowrap">SIGNAL HILANG!</span>`,title:"TUNGGU<br>CANDLE TUTUP",sub:"Cara betul",pill:"TUNGGU CANDLE TUTUP",cta:true,seed:true,q:"KOMEN: TUNGGU / TERUS",
 get finIdx(){return I("Kau tunggu")},msgRe:/^Candle bukan/,m1:"CANDLE",m3:"Cuma pengesahan pada",m4:"STORY CHART",
 msgTimes:()=>[S(I("Candle bukan")),W(I("Candle bukan"),1),S(I("Ia cuma")),W(I("Ia cuma"),4)],
 cheat:["Candle belum tutup masih boleh berubah bentuk","Cross RSI atau MA sebelum tutup boleh hilang balik","Tembus dengan badan, tutup dengan ekor: bukan breakout","Kenal masa tutup timeframe kau (M15: setiap suku jam)","Candle dah tutup, baru semak checklist kau"],
 groups:[{p:[0],until:1},{p:[1]}],red:[[0,3],[1,4]],
 stampT:()=>W(1,4),
 init(){D2=mk([[0,104],[10,101],[16,102.5],[24,99.5],[30,100.8]],7,0.25);BK=mk([[0,100],[6,103.4],[12,100.6],[18,103.5],[24,101],[29,103.2],[31,103]],9,0.2)},
 hits:()=>[S(1),W(1,4),S(I("Engulfing")),S(I("Cross RSI")),S(I("itu bukan")),S(I("M15")),S(I("baru semak")),S(I("Save sekarang"))],
 fl:()=>[[W(1,4),"#E0465A",.4],[S(I("itu bukan")),"#E0465A",.25],[S(I("Ni lima")),"#E7CE7C",.25]],
 hook(t){let h="";const Y=v=>860-v*7.6,t1=S(1)+0.8;
  h+=bigC(250,72,52,74,49,Y,130,RED);h+=liveC(600,Y,150,t,0.2,t1,52,80,54,86,50);
  if(t>=0.6&&t<t1-0.6)h+=popc(600,Y(80)-90,"ENGULFING! BUY",GOLD,"#0F1B33",44,0.6,t);
  if(t>=t1){h+=popc(600,Y(86)-80,"TUTUP: DOJI",RED,"#fff",44,t1,t)+xk(800,Y(60),t1+0.2,t,0.7)}
  const cq=cl(t/t1);h+=clockF(110,140,70,cq);return h},
 steps:[
  (t,a,b)=>{let h="";const Y=v=>860-v*7.6,t0=S(I("Selagi")),te=S(I("Engulfing")),t1=W(I("Engulfing"),9);
   h+=bigC(250,72,52,74,49,Y,130,RED);h+=liveC(600,Y,150,t,t0,t1,52,80,54,86,50);
   h+=popc(450,30,"BELUM TUTUP = BOLEH BERUBAH",GOLD,"#0F1B33",44,t0,t);
   if(t>=te&&t<t1-0.5)h+=popc(600,Y(80)-90,"NAMPAK ENGULFING",GOLD,"#0F1B33",40,te,t);
   if(t>=t1)h+=popc(600,Y(86)-80,"BILA TUTUP: DOJI",RED,"#fff",42,t1,t);
   h+=clockF(110,180,60,cl((t-t0)/(t1-t0)));return h},
  (t,a,b)=>{const t0=S(I("Cross RSI")),t1=W(I("Cross RSI"),9);const q=cl((t-t0)/(t1-t0));const i=30;const o=D2.c[29];
   const c=q<0.5?lerp(o,o+2.6,ease(q/0.5)):lerp(o+2.6,o-0.3,ease((q-0.5)/0.5));const keep=[D2.c[i],D2.h[i],D2.l[i],D2.o[i]];D2.o[i]=o;D2.c[i]=c;D2.h[i]=Math.max(o,c,o+(q<0.5?2.6*ease(q/0.5):2.6))+0.2;D2.l[i]=Math.min(o,c)-0.2;
   const e=ema(D2.c,9);const C=chart(D2,31,{a:0,b:31,H:620,y0:140,lines:[{arr:e,col:CY,w:5}],extra:[105,98.5]});let h=C.svg;
   const crossed=c>e[i];if(t>=t0)h+=popc(C.X(i)-80,C.Y(Math.max(c,e[i]))-90,crossed?"CROSS!":"HILANG BALIK",crossed?GOLD:RED,crossed?"#0F1B33":"#fff",40,t0+0.2,t);
   [D2.c[i],D2.h[i],D2.l[i],D2.o[i]]=keep;
   h+=popc(450,40,"INDICATOR PUN SAMA",CY,"#0F1B33",54,S(I("Indicator pun")),t)+popc(170,C.Y(e[20])-60,"MA",CY,"#0F1B33",36,a+0.3,t);
   if(t>=t1)h+=popc(450,830,"TUNGGU TUTUP, BARU SAH",GOLD,"#0F1B33",46,t1,t);return h},
  (t,a,b)=>{const t0=S(I("Harga tembus")),t1=S(I("itu bukan"));const C=chart(BK,30,{a:0,b:32,H:620,y0:140,extra:[106,99.5]});let h=lvl(C,103.8,RED,1,"LEVEL")+C.svg;
   const x=C.X(30),Yc=C.Y,o=BK.c[29];const q=cl((t-t0)/(t1-t0));const c=q<0.5?lerp(o,105.2,ease(q/0.5)):lerp(105.2,103.4,ease((q-0.5)/0.5));const hi=q<0.5?Math.max(o,c)+0.1:105.4;
   h+=`<line x1="${x}" x2="${x}" y1="${Yc(hi)}" y2="${Yc(Math.min(o,c)-0.15)}" stroke="${c>=o?GOLD:RED}" stroke-width="3"/><rect x="${x-C.cw*0.32}" y="${Yc(Math.max(o,c))}" width="${C.cw*0.64}" height="${Math.max(2,Math.abs(Yc(o)-Yc(c)))}" fill="${c>=o?GOLD:RED}"/>`;
   if(t>=t0+0.4&&q<0.6)h+=popc(x-60,Yc(105.4)-60,"TEMBUS DENGAN BADAN",GOLD,"#0F1B33",36,t0+0.4,t);
   if(q>=0.9)h+=popc(x-80,Yc(105.4)-60,"TUTUP: EKOR JE",RED,"#fff",38,S(I("tapi tutup"))+0.8,t);
   if(t>=t1)h+=popc(450,830,"ITU BUKAN BREAKOUT",RED,"#fff",52,t1,t)+xk(800,Yc(104.6),t1+0.2,t,0.7);
   h+=popc(450,40,"BREAKOUT ATAU BUKAN?",GOLD,"#0F1B33",52,a+0.2,t);return h},
  (t,a,b)=>{let h="";const t0=S(I("Kenal")),t1=S(I("M15"));const q=cl((t-a)/(b-a))*1.0;h+=clockF(450,470,220,q);
   h+=popc(450,40,"KENAL MASA CANDLE TUTUP",GOLD,"#0F1B33",50,t0,t);
   if(t>=t1){[":00",":15",":30",":45"].forEach((s,i)=>{const ang=i*Math.PI/2;h+=popc(450+Math.sin(ang)*300,470-Math.cos(ang)*300,s,GOLD,"#0F1B33",40,t1+0.3+i*0.25,t)});h+=popc(450,830,"M15 TUTUP SETIAP SUKU JAM",CY,"#0F1B33",46,t1+0.2,t)}
   return h},
  (t,a,b)=>{const nl=S(I("Ni lima"));let h="";
   if(t<nl){const Y=v=>820-v*7.4,t1=S(I("baru semak")),t2=S(I("Lambat sikit")),t3=S(I("tapi signal"));h+=bigC(300,52,74,78,49,Y,140,GOLD)+popc(300,Y(84)-40,"DAH TUTUP",GOLD,"#0F1B33",40,a+0.4,t)+tick(300,Y(40),a+0.8,t,0.8);
    if(t>=t1){h+=card(650,Y(64),330,300,CY,fade(t,t1));["ARAH TF BESAR","HARGA DI LEVEL","CANDLE SAH"].forEach((s,i)=>{if(t>=t1+0.3+i*0.3)h+=txt(520,Y(64)-70+i*80,s,INK,36,"start")+tick(800,Y(64)-82+i*80,t1+0.4+i*0.3,t,0.45)})}
    if(t>=t2)h+=popc(450,40,"LAMBAT SIKIT",MUTE,"#0F1B33",56,t2,t);if(t>=t3)h+=popc(450,830,"TAPI SIGNAL BETUL-BETUL WUJUD",GOLD,"#0F1B33",42,t3,t)}
   else h+=mini(t,nl,"5 LANGKAH TUNGGU TUTUP",["Belum tutup = boleh berubah","Cross indicator pun boleh hilang","Tutup dengan ekor: bukan breakout","Kenal masa tutup timeframe kau","Dah tutup, baru semak checklist"],GOLD,S(I("Save sekarang")));
   return h}
 ]};
