function setC(D,i,o,c,h,l){D.o[i]=o;D.c[i]=c;D.h[i]=h;D.l[i]=l;if(i+1<D.n)D.o[i+1]=c}
function mk(pts,seed,z=0.3){const c=[];let k=0;const n=pts[pts.length-1][0]+1;for(let i=0;i<n;i++){while(k<pts.length-2&&i>pts[k+1][0])k++;const [i0,v0]=pts[k],[i1,v1]=pts[k+1];c.push(lerp(v0,v1,cl((i-i0)/((i1-i0)||1)))+(rnd(i*5.1+seed)-0.5)*2*z)}return ohlc(c,seed)}
function lvl(C,v,col,q,lab,w=5){if(q<=0)return"";const y=C.Y(v);return `<line x1="0" x2="${900*q}" y1="${y}" y2="${y}" stroke="${col}" stroke-width="${w}" stroke-dasharray="14 10"/>`+(lab?txt(10,y-14,lab,col,34,"start",q):"")}
function zone(C,lo,hi,col,q,lab,op=0.22){if(q<=0)return"";const y1=C.Y(hi),y2=C.Y(lo);return `<rect x="0" y="${y1}" width="${900*q}" height="${y2-y1}" fill="${col}" opacity="${op}"/><line x1="0" x2="${900*q}" y1="${y1}" y2="${y1}" stroke="${col}" stroke-width="3"/><line x1="0" x2="${900*q}" y1="${y2}" y2="${y2}" stroke="${col}" stroke-width="3"/>`+(lab?txt(14,y1-14,lab,col,34,"start",q):"")}
// kad checklist yang boleh di-screenshot, muncul masa suara sebut "Save sekarang" / "Screenshot"
function mini(t,t0,title,lines,col=GOLD,saveT){if(t<t0)return"";const q=back(Math.min(1,(t-t0)/0.35));const h=150+lines.length*112;let g=`<g transform="translate(450 ${60+h/2}) scale(${q}) translate(-450 ${-(60+h/2)})"><rect x="10" y="60" width="880" height="${h}" rx="30" fill="rgba(5,8,15,.95)" stroke="${col}" stroke-width="6"/>`+txt(450,140,title,col,56);
 lines.forEach((s,i)=>{const y=232+i*112,ti=t0+0.25+i*0.12;if(t<ti)return;g+=`<circle cx="72" cy="${y-14}" r="32" fill="${col}"/>`+txt(72,y,String(i+1),"#0F1B33",40)+txt(122,y,s,INK,37,"start")});
 return g+`</g>`+popc(450,60+h+66,"SAVE SEKARANG",RED,"#fff",54,saveT??t0+0.9,t)}
//@pre VIDEO 85: TRIPLE TOP (batch 6, brief #5)
let H,T;const NK=101.8,TOP=105;
const V={stamp:`<span style="font-size:140px;white-space:nowrap">BELUM SIAP!</span>`,title:"TRIPLE<br>TOP",sub:"Cara betul baca",pill:"TRIPLE TOP CARA BETUL",cta:true,seed:true,q:"KOMEN: PUNCAK / NECKLINE",
 get finIdx(){return I("Kau masuk di")},msgRe:/^Pattern bukan/,m1:"PATTERN",m3:"Cuma pengesahan pada",m4:"STORY CHART",
 msgTimes:()=>[S(I("Pattern bukan")),W(I("Pattern bukan"),1),S(I("Ia cuma")),W(I("Ia cuma"),4)],
 cheat:["3 puncak hampir sama: belum pecah = masih RANGE","Tanda NECKLINE: support antara puncak","Siap bila candle TUTUP bawah neckline, bukan ekor","Puncak ke-3 tutup atas: pattern BATAL","Semak TF besar + harga tolak neckline dari bawah"],
 groups:[{p:[0,1],until:2},{p:[2]}],red:[[0,3],[1,2],[2,4]],
 stampT:()=>W(2,4),
 init(){H=mk([[0,96],[5,105],[10,101.8],[15,105.1],[20,101.9],[25,105],[26,105]],3,0.25);
  {const o=H.c[25];setC(H,26,o,106.4,107,o-0.2)}setC(H,27,106.4,107.6,108,106.1);setC(H,28,107.6,108.5,108.9,107.3);setC(H,29,108.5,109.3,109.7,108.2);setC(H,30,109.3,110,110.4,109);setC(H,31,110,110.5,110.9,109.7);
  T=mk([[0,96],[5,105],[10,101.8],[15,105.1],[20,101.9],[25,105],[30,102.3]],5,0.25);
  {const o=T.c[30];setC(T,31,o,100.6,o+0.3,100.3)}setC(T,32,100.6,101.5,101.9,100.4);setC(T,33,101.5,100.2,101.7,99.9);setC(T,34,100.2,99.1,100.4,98.8);setC(T,35,99.1,98.3,99.3,98)},
 hits:()=>[S(1),W(2,4),S(I("Tiga puncak")),S(I("ia cuma")),S(I("Tanda neckline")),S(I("Pattern hanya")),S(I("Bukan ekor")),S(I("pattern batal")),S(I("dan tengok")),S(I("Save sekarang"))],
 fl:()=>[[W(2,4),"#E0465A",.4],[S(I("pattern batal")),"#E0465A",.3],[S(I("Ni lima")),"#E7CE7C",.25]],
 hook(t){const k=prog(t,0,W(2,6),32);const C=chart(H,k,{a:0,b:32,H:680,y0:60,extra:[111,95]});let h=lvl(C,TOP,RED,fade(t,0.1,0.4),"3 PUNCAK",4)+C.svg;
  const tp=tAt(25,C,0,W(2,6));if(k>25.3)h+=popc(C.X(25)-90,C.Y(TOP)-70,"TERUS SELL",RED,"#fff",42,tp,t);
  const tb=tAt(27,C,0,W(2,6));if(k>27.3)h+=arrow(C.X(29)+30,C.Y(106),-1,180,GOLD,fade(t,tb,0.4),9)+popc(C.X(28)-80,C.Y(110)-60,"TEMBUS NAIK",GOLD,"#0F1B33",42,tb+0.2,t)+xk(C.X(25),C.Y(TOP)+90,tb+0.3,t,0.7);
  return h},
 steps:[
  (t,a,b)=>{const k=prog(t,a,S(I("Tiga puncak"))+1.4,31);const C=chart(T,k,{a:0,b:36,H:620,y0:140,extra:[106,97]});let h=C.svg;
   const pk=[hiIdx(T,2,9),hiIdx(T,12,19),hiIdx(T,22,29)];pk.forEach((i,j)=>{const ti=tAt(i,C,a,S(I("Tiga puncak"))+1.4);if(k>i+0.5)h+=dot(C.X(i),C.Y(T.h[i]),RED,ti,t,12)+popc(C.X(i),C.Y(T.h[i])-60,String(j+1),RED,"#fff",40,ti,t)});
   h+=popc(450,40,"3 PUNCAK HAMPIR SAMA",GOLD,"#0F1B33",54,S(I("Tiga puncak")),t);
   const t2=S(I("Selagi"));if(t>=t2)h+=band(C.Y(TOP),C.Y(NK),MUTE,fade(t,t2,0.5),0.18);const t3=S(I("ia cuma"));if(t>=t3)h+=popc(450,830,"BELUM PECAH = MASIH RANGE",CY,"#0F1B33",46,t3,t);return h},
  (t,a,b)=>{const C=chart(T,31,{a:0,b:36,H:620,y0:140,extra:[106,97]});let h=C.svg;const t1=S(I("Tanda neckline")),t2=S(I("iaitu support"));
   h+=lvl(C,NK,GOLD,fade(t,t1,0.6),"NECKLINE",6);[loIdx(T,7,14),loIdx(T,17,24)].forEach((i,j)=>{h+=dot(C.X(i),C.Y(T.l[i]),GOLD,t2+0.3+j*0.4,t,12)});
   h+=popc(450,40,"TANDA NECKLINE",GOLD,"#0F1B33",58,t1,t);if(t>=t2)h+=popc(450,830,"SUPPORT ANTARA PUNCAK",CY,"#0F1B33",48,t2,t);return h},
  (t,a,b)=>{const t1=S(I("Pattern hanya")),t2=S(I("Bukan ekor"));const k=30+prog(t,t1,t1+2.2,2);const C=chart(T,k,{a:0,b:36,H:620,y0:140,extra:[106,97]});let h=lvl(C,NK,GOLD,1,"NECKLINE",6)+C.svg;
   h+=popc(450,40,"SIAP BILA TUTUP BAWAH",GOLD,"#0F1B33",54,t1,t);if(k>31.95)h+=tick(C.X(31)+90,C.Y(100.6),t1+2.2,t,0.7);
   if(t>=t2){h+=card(450,690,560,190,RED,fade(t,t2));const Y=v=>690-(v-101.8)*45;if(t>=t2+0.15)h+=bigC(330,102.4,102.1,102.7,100.3,Y,60,GOLD)+`<line x1="230" x2="430" y1="${Y(101.8)}" y2="${Y(101.8)}" stroke="${GOLD}" stroke-width="4" stroke-dasharray="10 8"/>`+txt(560,690,"EKOR SAHAJA",INK,42)+xk(700,630,t2+0.4,t,0.6)}return h},
  (t,a,b)=>{const k=24+prog(t,a,S(I("pattern batal")),6);const C=chart(H,k,{a:0,b:32,H:620,y0:140,extra:[111,95]});let h=lvl(C,TOP,RED,1,"PUNCAK",4)+C.svg;
   const t1=S(I("Kalau puncak"));h+=popc(450,40,"PUNCAK KE-3 TUTUP ATAS",GOLD,"#0F1B33",50,t1,t);if(k>26.9)h+=ring(C.X(26),C.Y(106.4),tAt(26,C,a,S(I("pattern batal")))+0.1,t,GOLD,110,0.6,9);
   const t2=S(I("pattern batal"));if(t>=t2)h+=popc(450,830,"PATTERN BATAL",RED,"#fff",60,t2,t)+xk(800,830,t2+0.2,t,0.6);
   const t3=S(I("Itu boleh"));if(t>=t3)h+=arrow(C.X(30),C.Y(107),-1,160,GOLD,fade(t,t3,0.4),9)+popc(C.X(27),C.Y(110)-40,"BREAKOUT NAIK",GOLD,"#0F1B33",40,t3+0.2,t);return h},
  (t,a,b)=>{const nl=S(I("Ni lima"));let h="";
   if(t<nl){const t2=S(I("dan tengok"));const k=31+prog(t,t2,t2+2.4,5);const C=chart(T,k,{a:0,b:36,H:600,y0:150,extra:[106,97]});h+=lvl(C,NK,RED,1,"NECKLINE",6)+C.svg;
    h+=popc(450,40,"SEMAK TIMEFRAME BESAR",CY,"#0F1B33",50,a+0.1,t);if(k>32.9){const tr=tAt(32,C,t2,t2+2.4)+0.1;h+=ring(C.X(32),C.Y(101.9),tr,t,RED,110,0.6,9)+popc(450,830,"TOLAK NECKLINE DARI BAWAH",RED,"#fff",44,tr,t)}}
   else h+=mini(t,nl,"5 LANGKAH TRIPLE TOP",["3 puncak, belum pecah = range","Tanda neckline","Candle TUTUP bawah neckline","Tutup atas puncak = batal","Semak TF besar + tolakan"],GOLD,S(I("Save sekarang")));
   return h}
 ]};
