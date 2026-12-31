//@pre VIDEO 66: PATTERN SEGI TIGA (batch 4)
function zig(pts,seed,z=0.3){const c=[];let k=0;const n=pts[pts.length-1][0]+1;for(let i=0;i<n;i++){while(k<pts.length-2&&i>pts[k+1][0])k++;const [i0,v0]=pts[k],[i1,v1]=pts[k+1];c.push(lerp(v0,v1,cl((i-i0)/((i1-i0)||1)))+(rnd(i*5.1+seed)-0.5)*2*z)}return ohlc(c,seed)}
// lantun antara dua garis (top(i), bot(i)) dari i0 hingga i1, setiap 'st' candle
function bounce(i0,i1,st,top,bot,upFirst,inset=0.25){const p=[];let u=upFirst;for(let i=i0;i<=i1;i+=st){p.push([i,u?top(i)-inset:bot(i)+inset]);u=!u}return p}
function ln(C,i1,v1,i2,v2,col,t0,t,w=6,dash="",dur=0.5){if(t<t0)return"";const q=ease(Math.min(1,(t-t0)/dur));const x1=C.X(i1),y1=C.Y(v1),x2=C.X(i2),y2=C.Y(v2);return `<line x1="${x1}" y1="${y1}" x2="${lerp(x1,x2,q)}" y2="${lerp(y1,y2,q)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" ${dash?`stroke-dasharray="${dash}"`:""} filter="url(#gw)"/>`}
function setC(D,i,o,c,h,l){D.o[i]=o;D.c[i]=c;D.h[i]=h;D.l[i]=l;if(i+1<D.n)D.o[i+1]=c}
let HK,AS,DS,SY,BK,FK;
const sT=i=>104-0.12*i,sB=i=>98+0.12*i; // simetri, bertemu ~i=25
const V={stamp:`<span style="font-size:140px;white-space:nowrap">KENA SAPU!</span>`,title:"SEGI TIGA",sub:"Cara betul baca",pill:"SEGI TIGA CARA BETUL",cta:true,seed:true,qfin:true,q:"KOMEN: SATU JE",
 cheat:["Ascending: atas rata, bawah naik. Pembeli makin agresif","Descending: bawah rata, atas turun. Penjual makin agresif","Symmetrical: dua garis menyempit. Arah belum pasti","Siap bila candle TUTUP di luar garis, bukan masa dalam","Breakout palsu selalu jadi: tunggu tutup + tengok reaksi"],
 groups:[{p:[0,1]}],red:[[0,5],[1,4]],
 stampT:()=>W(1,4),
 init(){
  HK=zig([...bounce(0,24,4,sT,sB,true),[26,101.9],[28,101.2]],3,0.18);
  {const o=HK.c[24];setC(HK,25,o,101.6,103.4,o-0.2)}{setC(HK,26,101.6,101.2,101.9,100.9)}{setC(HK,27,101.2,100.9,101.4,98.3)}{setC(HK,28,100.9,101.3,101.6,100.6)}
  AS=zig([...bounce(0,28,4,()=>104,i=>98+0.2*i,false,0.2),[31,103.6],[33,104.9],[36,106.2]],5,0.15);
  DS=zig([...bounce(0,28,4,i=>104-0.2*i,()=>98,true,0.2),[31,98.4],[33,97.1],[36,95.8]],7,0.15);
  SY=zig([...bounce(0,24,4,sT,sB,true),[34,101]],9,0.15);
  BK=zig([...bounce(0,22,4,sT,sB,false),[24,101.4],[26,103.6],[29,104.8],[32,106]],11,0.12);
  FK=zig([...bounce(0,22,4,sT,sB,false),[24,101.2],[30,99.8],[33,98.6],[36,97.6]],13,0.12);
  {const o=FK.c[23];setC(FK,24,o,101.3,103.5,o-0.2)}},
 hits:()=>[W(0,5),W(1,4),S(I("Ascending")),S(I("Pembeli")),S(I("Descending")),S(I("Penjual")),S(I("Symmetrical")),S(I("Arah belum")),S(I("Pattern dikira")),S(I("Bukan masa")),S(I("Breakout palsu")),S(I("Tunggu candle"))],
 fl:()=>[[W(1,4),"#E0465A",.4],[S(I("Breakout palsu")),"#E0465A",.25]],
 hook(t){const D=HK,k=prog(t,0,W(1,4)+0.3,29);const C=chart(D,k,{a:0,b:29,H:620,y0:110,extra:[sT(0),sB(0)]});let h=C.svg;
  h+=ln(C,0,sT(0),24,sT(24),CY,0.1,t,5,"",0.6)+ln(C,0,sB(0),24,sB(24),CY,0.2,t,5,"",0.6);
  if(k>25.3){h+=popc(C.X(25)-40,C.Y(103.4)-50,"TEKA NAIK?",GOLD,"#0F1B33",40,0,t);h+=xk(C.X(25)+70,C.Y(103.4)-40,tAt(25,C,0,W(1,4)+0.3)+0.25,t,0.55)}
  if(k>27.3){h+=popc(C.X(27)-60,C.Y(98.3)+70,"TEKA TURUN?",RED,"#fff",40,0,t);h+=xk(C.X(27)+90,C.Y(98.3)+60,tAt(27,C,0,W(1,4)+0.3)+0.25,t,0.55)}
  return h},
 steps:[
  (t,a,b)=>{const D=AS,k=prog(t,a,b-0.3,37);const C=chart(D,k,{a:0,b:37,H:620,y0:120});let h=C.svg;
   h+=ln(C,0,104,30,104,RED,S(I("Atas rata")),t,6,"14 10")+ln(C,0,98,30,104,GOLD,S(I("bawah makin")),t,6);
   h+=popc(450,30,"ASCENDING TRIANGLE",GOLD,"#0F1B33",54,a+0.1,t);
   h+=popc(240,C.Y(104)-50,"ATAS RATA",RED,"#fff",38,S(I("Atas rata")),t)+popc(560,C.Y(99)+40,"BAWAH NAIK",GOLD,"#0F1B33",38,S(I("bawah makin")),t);
   h+=popc(450,830,"PEMBELI MAKIN AGRESIF",GOLD,"#0F1B33",46,S(I("Pembeli")),t);return h},
  (t,a,b)=>{const D=DS,k=prog(t,a,b-0.3,37);const C=chart(D,k,{a:0,b:37,H:620,y0:120});let h=C.svg;
   h+=ln(C,0,98,30,98,GOLD,S(I("Bawah rata")),t,6,"14 10")+ln(C,0,104,30,98,RED,S(I("atas makin")),t,6);
   h+=popc(450,30,"DESCENDING TRIANGLE",RED,"#fff",54,a+0.1,t);
   h+=popc(240,C.Y(98)+50,"BAWAH RATA",GOLD,"#0F1B33",38,S(I("Bawah rata")),t)+popc(560,C.Y(103)-40,"ATAS TURUN",RED,"#fff",38,S(I("atas makin")),t);
   h+=popc(450,830,"PENJUAL MAKIN AGRESIF",RED,"#fff",46,S(I("Penjual")),t);return h},
  (t,a,b)=>{const D=SY,k=prog(t,a,S(I("Arah belum")),25);const C=chart(D,k,{a:0,b:34,H:620,y0:120,extra:[sT(0),sB(0)]});let h=C.svg;
   const tl=S(I("Dua-dua"));h+=ln(C,0,sT(0),25,sT(25),CY,tl,t,6)+ln(C,0,sB(0),25,sB(25),CY,tl+0.15,t,6);
   h+=popc(450,30,"SYMMETRICAL TRIANGLE",CY,"#0F1B33",52,a+0.1,t);
   const at=S(I("Arah belum"));if(t>=at){const x=C.X(29),y=C.Y(101);h+=`<g opacity="${fade(t,at)}">`+arrow(x,y-40,-1,120,GOLD,fade(t,at,0.4),9)+arrow(x,y+40,1,120,RED,fade(t,at,0.4),9)+`</g>`+popc(x,y,"?",INK,"#0F1B33",70,at,t)+popc(450,830,"ARAH BELUM PASTI",CY,"#0F1B33",50,at+0.2,t)}return h},
  (t,a,b)=>{const D=BK,bt=S(I("Bukan masa"));const kk=t<bt?prog(t,a,bt-0.2,23):23+prog(t,bt+0.2,b-0.2,10);const C=chart(D,kk,{a:0,b:33,H:620,y0:120,extra:[sT(0),sB(0)]});let h=C.svg;
   h+=ln(C,0,sT(0),24,sT(24),CY,a,t,5,"",0.01)+ln(C,0,sB(0),24,sB(24),CY,a,t,5,"",0.01);
   h+=popc(450,30,"SIAP BILA CANDLE TUTUP DI LUAR",GOLD,"#0F1B33",42,a+0.1,t);
   if(t<bt&&kk>20)h+=popc(C.X(22),C.Y(sB(22))+90,"MASIH DALAM: BELUM",RED,"#fff",36,a+0.8,t);
   if(t>=bt){h+=popc(450,830,"BUKAN MASA DALAM SEGI TIGA",RED,"#fff",42,bt,t);if(kk>26.5)h+=tick(C.X(26)+70,C.Y(D.c[26])-10,bt+1.2,t,0.7)}return h},
  (t,a,b)=>{const D=FK,tw=S(I("Tunggu candle"));const kk=t<tw?prog(t,a,tw-0.3,25):25+prog(t,tw+0.3,b-0.2,12);const C=chart(D,kk,{a:0,b:37,H:620,y0:120,extra:[sT(0),sB(0)]});let h=C.svg;
   h+=ln(C,0,sT(0),24,sT(24),CY,a,t,5,"",0.01)+ln(C,0,sB(0),24,sB(24),CY,a,t,5,"",0.01);
   h+=popc(450,30,"BREAKOUT PALSU SELALU JADI",RED,"#fff",46,a+0.1,t);
   if(kk>24.9){h+=popc(C.X(24)-90,C.Y(103.5)-40,"EKOR KELUAR",RED,"#fff",36,a+0.8,t)+xk(C.X(24)+60,C.Y(103.5)-110,a+1.1,t,0.5)+popc(C.X(24)+130,C.Y(D.c[24])+70,"TUTUP DALAM",GOLD,"#0F1B33",34,a+1.3,t)}
   if(t>=tw){h+=popc(450,830,"TUNGGU TUTUP + TENGOK REAKSI",GOLD,"#0F1B33",42,tw,t)}return h}
 ]};
