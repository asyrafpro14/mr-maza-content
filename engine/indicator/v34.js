//@pre VIDEO 34: INSIDE BAR (Grand Finale batch 1, #20)
function setC(D,i,o,c,h,l){D.o[i]=o;D.c[i]=c;D.h[i]=h;D.l[i]=l;if(i+1<D.n)D.o[i+1]=c}
function mk(pts,seed,z=0.35){const c=[];let k=0;const n=pts[pts.length-1][0]+1;for(let i=0;i<n;i++){while(k<pts.length-2&&i>pts[k+1][0])k++;const [i0,v0]=pts[k],[i1,v1]=pts[k+1];c.push(lerp(v0,v1,cl((i-i0)/((i1-i0)||1)))+(rnd(i*5.1+seed)-0.5)*2*z)}return ohlc(c,seed)}
// pasang mother bar di i, inside bar di i+1 (dan i+2 jika n2)
function ib(D,i,up=true,n2=false){const o=D.c[i-1],c=o+(up?3.2:-3.2);setC(D,i,o,c,Math.max(o,c)+0.6,Math.min(o,c)-0.6);const m=(o+c)/2;setC(D,i+1,c,m+(up?0.4:-0.4),Math.max(c,m)+0.1,Math.min(c,m)-0.3);
  if(n2)setC(D,i+2,D.c[i+1],m,Math.max(D.c[i+1],m)+0.2,Math.min(D.c[i+1],m)-0.2)}
function mbox(C,D,i,col,q,lab){if(q<=0)return"";const y1=C.Y(D.h[i]),y2=C.Y(D.l[i]);return `<rect x="${C.X(i)-C.cw*0.6}" y="${y1}" width="${(C.X(C.b-1)-C.X(i))*q+C.cw}" height="${y2-y1}" fill="${col}" opacity=".1" stroke="${col}" stroke-width="3" stroke-dasharray="10 8"/>`+(lab?txt(C.X(i)-C.cw,y1-14,lab,col,34,"start",q):"")}
let H,A,Bk,Wk,T,R;
const V={stamp:"TENAGA!",title:"INSIDE BAR",sub:"Cara betul baca",pill:"INSIDE BAR CARA BETUL",cta:true,seed:true,qfin:true,q:"KOMEN: YA / TAK",
 cheat:["Inside bar: high dan low dalam candle sebelumnya (mother bar)","Tanda market rehat, tenaga tengah dikumpul","Breakout sah: candle TUTUP di luar mother bar, bukan ekor je","Inside bar ikut arah trend TF besar lebih bermakna","Dalam range serabut, banyak yang palsu. Lokasi paling penting"],
 groups:[{p:[0,1]}],red:[[0,1],[1,4]],
 stampT:()=>W(1,4),
 init(){H=mk([[0,100],[10,103],[14,101.5],[22,104],[34,104],[45,112]],3,0.35);ib(H,24,true,true);for(let i=27;i<46;i++){const v=H.c[26]+(i-26)*0.42+(rnd(i)-0.5)*0.6;setC(H,i,H.c[i-1],v,Math.max(v,H.c[i-1])+0.3,Math.min(v,H.c[i-1])-0.3)}
  A=mk([[0,100],[20,104],[45,104]],5,0.35);ib(A,20,true);
  Bk=mk([[0,100],[18,103],[45,103]],7,0.3);ib(Bk,18,true,true);for(let i=21;i<46;i++)setC(Bk,i,Bk.c[i-1],Bk.c[i-1]+(i<24?0.05:0),Bk.c[i-1]+0.2,Bk.c[i-1]-0.2);
  T=mk([[0,96],[12,101],[16,99.5],[26,104],[45,104]],9,0.35);ib(T,26,true);for(let i=28;i<46;i++){const v=T.c[27]+(i===28?2.2:0.5+(i-28)*0.35)+(rnd(i+3)-0.5)*0.5;setC(T,i,T.c[i-1],v,Math.max(v,T.c[i-1])+0.3,Math.min(v,T.c[i-1])-0.3)}
  R=mk([[0,100],[4,103],[8,99.5],[12,103],[16,99.5],[20,103],[24,99.5],[28,103],[32,99.5],[36,103],[40,99.5],[45,102]],11,0.4)},
 hits:()=>[W(0,1),W(1,4),S(I("Inside bar ialah")),S(I("Candle besar")),S(I("Ia tanda")),S(I("Tenaga tengah")),S(I("Breakout dikira")),S(I("bukan bila")),S(I("Inside bar yang")),S(I("Di tengah")),S(I("Lokasi"))],
 fl:()=>[[W(1,4),"#E7CE7C",.4],[S(I("bukan bila")),"#E0465A",.25]],
 hook(t){const D=H,a1=W(1,4);const k=t<W(0,1)?prog(t,0,W(0,1),27):27+prog(t,W(1,2),a1+0.6,19);const C=chart(D,k,{a:0,b:46,H:700,y0:40});let h=C.svg;
  if(t>=W(0,1))h+=ring(C.X(25),C.Y((D.h[25]+D.l[25])/2),W(0,1),t,CY,110,0.6,10)+popc(C.X(25),C.Y(D.l[24])+80,"ABAIKAN?",CY,"#0F1B33",44,W(0,1),t);
  if(t>=a1)h+=popc(640,90,"BOOM",GOLD,"#0F1B33",64,a1,t)+burst(C.head[0],C.head[1],a1,t,24,GOLD,360,10,1);return h},
 steps:[
  (t,a,b)=>{const D=A;const C=chart(D,t>=S(I("Inside bar ialah"))?14:12,{a:8,b:30,H:620,y0:100});let h=C.svg;const t1=W(I("Inside bar ialah"),5),t2=S(I("Candle besar"));
   if(t>=t1){h+=ring(C.X(21),C.Y(D.c[21]),t1,t,CY,90,0.6,8)+popc(C.X(21)+170,C.Y(D.c[21])+20,"INSIDE BAR",CY,"#0F1B33",44,t1,t)}
   if(t>=t2){const q=fade(t,t2,0.4);const y1=C.Y(D.h[20]),y2=C.Y(D.l[20]);h+=`<rect x="${C.X(20)-C.cw*0.7}" y="${y1}" width="${C.X(21)-C.X(20)+C.cw*1.4}" height="${y2-y1}" fill="none" stroke="${GOLD}" stroke-width="4" stroke-dasharray="10 8" opacity="${q}"/>`+popc(C.X(20)-120,C.Y(D.l[20])+80,"MOTHER BAR",GOLD,"#0F1B33",44,W(I("Candle besar"),3),t)}
   h+=popc(450,20,"HIGH & LOW DALAM CANDLE SEBELUM",CY,"#0F1B33",40,W(I("Inside bar ialah"),8),t);return h},
  (t,a,b)=>{const D=Bk,a1=E(I("Tenaga tengah"));const k=prog(t,a,a1,26);const C=chart(D,k,{a:6,b:32,H:620,y0:100});let h=C.svg;h+=mbox(C,D,18,GOLD,fade(t,a+0.4,0.6),"");
   if(t>=S(I("Ia tanda")))h+=popc(450,20,"MARKET REHAT",CY,"#0F1B33",56,W(I("Ia tanda"),2),t);
   if(t>=S(I("Tenaga tengah"))){const v=cl((t-S(I("Tenaga tengah")))/1.2);h+=`<rect x="150" y="760" width="600" height="50" rx="25" fill="rgba(255,255,255,.08)" stroke="rgba(255,255,255,.2)" stroke-width="3"/><rect x="156" y="766" width="${588*v}" height="38" rx="19" fill="${GOLD}"/>`+txt(450,740,"TENAGA DIKUMPUL",GOLD,40,"middle",fade(t,S(I("Tenaga tengah"))))}return h},
  (t,a,b)=>{let h="";const Y=v=>860-(v-30)*11;const t1=W(I("Breakout dikira"),4),t2=S(I("bukan bila"));
   const mo=(x)=>bigC(x,40,70,73,37,Y,110,GOLD,0.9)+bigC(x+130,62,52,64,48,Y,80,RED,0.9);
   h+=mo(100)+`<line x1="40" x2="430" y1="${Y(73)}" y2="${Y(73)}" stroke="${GOLD}" stroke-width="4" stroke-dasharray="10 8"/>`;
   if(t>=t1){const g=ease((t-t1)/0.5);h+=bigC(370,53,lerp(53,80,g),lerp(54,82,g),51,Y,90,GOLD);if(t>=t1+0.5)h+=popc(250,Y(90),"TUTUP DI LUAR",GOLD,"#0F1B33",40,t1+0.5,t)+tick(380,Y(95),t1+0.7,t,0.8)}
   h+=mo(520)+`<line x1="470" x2="880" y1="${Y(73)}" y2="${Y(73)}" stroke="${GOLD}" stroke-width="4" stroke-dasharray="10 8"/>`;
   if(t>=t2){const g=ease((t-t2)/0.5);h+=bigC(790,53,lerp(53,58,g),lerp(54,80,g),51,Y,90,GOLD);if(t>=t2+0.5)h+=popc(680,Y(90),"EKOR JE",RED,"#fff",40,t2+0.5,t)+xk(800,Y(95),t2+0.7,t,0.8)}
   h+=popc(450,20,"BREAKOUT DIKIRA BILA TUTUP",CY,"#0F1B33",44,a+0.2,t);return h},
  (t,a,b)=>{const D=T,a1=E(I("Inside bar yang"));const k=prog(t,a,a1,46);const C=chart(D,k,{a:0,b:46,H:600,y0:140});let h=C.svg;
   h+=`<rect x="0" y="20" width="250" height="100" rx="18" fill="rgba(5,8,15,.7)" stroke="${GOLD}" stroke-width="3"/>`+txt(30,88,"H4",GOLD,50,"start")+arrow(170,95,-1,50,GOLD,1,8);
   const t1=Math.max(tAt(27,C,a,a1),W(I("Inside bar yang"),3));if(t>=t1)h+=ring(C.X(27),C.Y(D.c[27]),t1,t,CY,80,0.6,8)+mbox(C,D,26,GOLD,fade(t,t1,0.4),"");
   if(t>=W(I("Inside bar yang"),7))h+=popc(560,70,"IKUT TREND TF BESAR",GOLD,"#0F1B33",40,W(I("Inside bar yang"),7),t)+tick(C.X(29)+80,C.Y(D.h[29])-60,W(I("Inside bar yang"),8),t,0.7);return h},
  (t,a,b)=>{const D=R,a1=E(I("banyak inside"));const k=prog(t,a,a1,46);const C=chart(D,k,{a:0,b:46,H:600,y0:100});let h=C.svg;
   for(let i=1;i<45;i++){if(i>C.last)break;if(D.h[i]<=D.h[i-1]&&D.l[i]>=D.l[i-1]){const at=Math.max(tAt(i,C,a,a1),S(I("banyak inside")));if(t>=at)h+=xk(C.X(i),C.Y(D.h[i])-40,at,t,0.4)}}
   h+=popc(450,20,"RANGE SERABUT",RED,"#fff",54,S(I("Di tengah"))+0.2,t);if(t>=S(I("Lokasi")))h+=popc(450,780,"LOKASI PALING PENTING",GOLD,"#0F1B33",50,S(I("Lokasi")),t);return h}
 ]};
