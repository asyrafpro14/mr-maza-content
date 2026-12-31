//@pre VIDEO 64: WILLIAMS %R (batch 4)
function mk(pts,seed,z=0.35){const c=[];let k=0;const n=pts[pts.length-1][0]+1;for(let i=0;i<n;i++){while(k<pts.length-2&&i>pts[k+1][0])k++;const [i0,v0]=pts[k],[i1,v1]=pts[k+1];c.push(lerp(v0,v1,cl((i-i0)/((i1-i0)||1)))+(rnd(i*5.1+seed)-0.5)*2*z)}return ohlc(c,seed)}
// Williams %R 14 = (HH14 - close) / (HH14 - LL14) x -100
function wr(D,n=14){D.hh=[];D.ll=[];D.wr=D.c.map((c,i)=>{if(i<n-1){D.hh.push(null);D.ll.push(null);return null}let hh=-1e9,ll=1e9;for(let j=i-n+1;j<=i;j++){hh=Math.max(hh,D.h[j]);ll=Math.min(ll,D.l[j])}D.hh.push(hh);D.ll.push(ll);return (hh-c)/((hh-ll)||1)*-100});return D}
const WO=(C,k,D,o={})=>osc(C,k,{y0:540,H:290,range:[-110,22],lines:[{arr:D.wr,col:"#fff",w:6,glow:true}],levels:[{v:-20,col:GOLD,label:"-20"},{v:-80,col:RED,label:"-80"}],title:"WILLIAMS %R 14",...o});
let HK,WN,SC,UP,NZ,PB;
const V={stamp:`<span style="font-size:150px;white-space:nowrap">PERANGKAP!</span>`,title:"WILLIAMS %R",sub:"Cara betul baca",pill:"WILLIAMS %R CARA BETUL",cta:true,seed:true,qfin:true,q:"KOMEN SATU JE",
 cheat:["Dicipta Larry Williams: banding harga tutup dengan high dan low 14 candle","Skala 0 hingga -100. Atas -20 overbought, bawah -80 oversold","Overbought bukan arahan untuk sell","Sangat laju: banyak bunyi di timeframe kecil","Lebih berguna bila keluar zon ekstrem ikut arah trend besar"],
 groups:[{p:[0,1,2]}],red:[[0,4],[0,6],[2,1]],
 stampT:()=>W(2,1),
 init(){HK=wr(mk([[0,100],[22,100.4],[30,103.5],[72,116]],3,0.45));WN=wr(mk([[0,100],[14,104],[24,101],[36,106],[46,103],[60,107.5],[66,105.8]],5,0.35));
  SC=wr(mk([[0,100],[10,104],[20,99],[30,105],[40,99.5],[50,104.5],[60,100],[70,104]],7,0.35));UP=wr(mk([[0,100],[24,100.5],[32,104],[72,117]],9,0.45));
  NZ=wr(mk([[0,100],[3,101.2],[6,99.6],[9,101.4],[12,99.5],[15,101.1],[18,99.7],[21,101.3],[24,99.4],[27,101.2],[30,99.8],[33,101.4],[36,99.5],[39,101.2],[42,99.7],[45,101.3],[48,99.6],[51,101.1],[54,99.8],[57,101.3],[60,99.6],[63,101.2],[66,99.8],[70,100.6]],11,0.35));
  PB=wr(mk([[0,100],[14,104],[22,100.6],[32,107],[40,103.6],[50,110],[58,106.8],[70,112]],13,0.3))},
 hits:()=>[W(0,4),W(0,6),W(2,1),S(I("Indicator ni")),S(I("Dia bandingkan")),S(I("Nilai dia")),S(I("Atas negatif")),S(I("Bawah negatif")),S(I("Overbought bukan")),S(I("harga boleh")),S(I("Dia sangat")),S(I("jadi banyak")),S(I("Dia lebih"))],
 fl:()=>[[W(2,1),"#E0465A",.4],[S(I("jadi banyak")),"#E0465A",.25]],
 hook(t){const D=HK,b=D.n,a=b-46,sT=W(0,6),k=t<sT?prog(t,0,sT,24):24+prog(t,sT+0.1,W(2,1)+0.6,22);const C=chart(D,k,{a,b,H:270,y0:240});const O=WO(C,k,D,{y0:560,H:250});let h=C.svg+O.svg;
  const i0=a+23;if(t>=W(0,4))h+=`<rect x="0" y="${O.Y(0)}" width="900" height="${O.Y(-20)-O.Y(0)}" fill="${GOLD}" opacity=".16"/>`+popc(170,O.Y(-50),"OVERBOUGHT",GOLD,"#0F1B33",36,W(0,4),t);
  if(t>=sT){const y=C.Y(D.c[i0]);h+=`<line x1="${C.X(i0)}" x2="900" y1="${y}" y2="${y}" stroke="${RED}" stroke-width="4" stroke-dasharray="12 8"/>`+popc(C.X(i0)+20,y+56,"SELL?",RED,"#fff",42,sT,t)}
  if(t>=S(1))h+=popc(660,C.head[1]-40,"TREND NAIK",GOLD,"#0F1B33",38,S(1),t);if(t>=W(2,1))h+=xk(C.X(i0),C.Y(D.c[i0])-64,W(2,1),t,0.65);return h},
 steps:[
  (t,a,b)=>{const D=WN,bb=D.n,aa=bb-46,bT=S(I("Dia bandingkan")),k=prog(t,a,bT,46);const C=chart(D,k,{a:aa,b:bb,H:560,y0:170});let h=C.svg;
   h+=popc(450,40,"LARRY WILLIAMS",GOLD,"#0F1B33",58,W(I("Indicator ni"),3),t);
   if(t>=bT){const i=bb-1,x1=C.X(i-13)-C.cw/2,x2=C.X(i)+C.cw/2,q=fade(t,bT,0.4);h+=`<rect x="${x1}" y="150" width="${x2-x1}" height="600" fill="${CY}" opacity="${0.1*q}" stroke="${CY}" stroke-width="3" stroke-dasharray="10 8" stroke-opacity="${q}"/>`;
    const t1=W(I("Dia bandingkan"),3),t2=W(I("Dia bandingkan"),7),t3=W(I("Dia bandingkan"),10),t4=W(I("Dia bandingkan"),13);
    if(t>=t1)h+=dot(C.X(i),C.Y(D.c[i]),INK,t1,t,12)+popc(C.X(i)-90,C.Y(D.c[i])+60,"TUTUP",INK,"#0F1B33",34,t1,t);
    if(t>=t2)h+=seg2(x1,C.Y(D.hh[i]),x2,C.Y(D.hh[i]),GOLD,t2,t,5)+popc(x1-110,C.Y(D.hh[i]),"HIGH",GOLD,"#0F1B33",34,t2,t);
    if(t>=t3)h+=seg2(x1,C.Y(D.ll[i]),x2,C.Y(D.ll[i]),RED,t3,t,5)+popc(x1-100,C.Y(D.ll[i]),"LOW",RED,"#fff",34,t3,t);
    if(t>=t4)h+=popc(450,830,"14 CANDLE",CY,"#0F1B33",58,t4,t)}return h},
  (t,a,b)=>{const D=SC,bb=D.n,aa=bb-46,k=prog(t,a,b-0.4,46);const C=chart(D,k,{a:aa,b:bb,H:340,y0:150});const z1=t>=S(I("Atas negatif")),z2=t>=S(I("Bawah negatif"));
   const O=WO(C,k,D,{zones:[...(z1?[[-20,22,GOLD,0.18]]:[]),...(z2?[[-110,-80,RED,0.18]]:[])]});let h=C.svg+O.svg;
   h+=popc(330,O.Y(0),"0",CY,"#0F1B33",44,W(I("Nilai dia"),3),t)+popc(330,O.Y(-100),"-100",CY,"#0F1B33",40,W(I("Nilai dia"),6),t);
   if(z1)h+=popc(450,40,"ATAS -20: OVERBOUGHT",GOLD,"#0F1B33",50,S(I("Atas negatif")),t);if(z2)h+=popc(450,130,"BAWAH -80: OVERSOLD",RED,"#fff",50,S(I("oversold")),t);return h},
  (t,a,b)=>{const D=UP,bb=D.n,aa=bb-46,k=prog(t,a,b-0.4,46);const C=chart(D,k,{a:aa,b:bb,H:320,y0:150});const O=WO(C,k,D,{zones:[[-20,22,GOLD,0.16]]});let h=C.svg+O.svg;
   h+=popc(450,40,"BUKAN ARAHAN SELL",RED,"#fff",54,W(I("Overbought bukan"),2),t);if(t>=W(I("Overbought bukan"),4))h+=xk(810,40,W(I("Overbought bukan"),4),t,0.6);
   if(t>=S(I("Dalam trend kuat")))h+=popc(640,C.head[1]+40,"TREND KUAT",GOLD,"#0F1B33",40,S(I("Dalam trend kuat")),t);
   if(t>=S(I("harga boleh")))h+=popc(450,O.Y(-50),"KEKAL DEKAT HIGH",GOLD,"#0F1B33",42,W(I("harga boleh"),3),t);return h},
  (t,a,b)=>{const D=NZ,bb=D.n,aa=bb-46,k=prog(t,a,b-0.4,46);const C=chart(D,k,{a:aa,b:bb,H:320,y0:150});const O=WO(C,k,D);let h=C.svg+O.svg;
   let n=0;for(let i=aa+1;i<=Math.min(C.last,bb-1);i++){const p=D.wr[i-1],c=D.wr[i];if((p<-20&&c>=-20)||(p>-80&&c<=-80)){n++;const tt=tAt(i,C,a,b-0.4);h+=dot(C.X(i),O.Y(c),c>=-20?GOLD:RED,tt,t,9)}}
   h+=popc(450,40,"SANGAT LAJU",CY,"#0F1B33",58,S(I("Dia sangat")),t);if(t>=S(I("jadi banyak")))h+=chip(450,130,"MASUK ZON: "+n+" KALI",INK,"#0F1B33",44)+popc(450,860,"BANYAK BUNYI DI TF KECIL",RED,"#fff",46,W(I("jadi banyak"),2),t);return h},
  (t,a,b)=>{const D=PB,bb=D.n,aa=bb-46,k=prog(t,a,b-0.4,46);const C=chart(D,k,{a:aa,b:bb,H:320,y0:150});const O=WO(C,k,D,{zones:[[-110,-80,RED,0.14]]});let h=C.svg+O.svg;
   h+=popc(450,40,"TREND BESAR: NAIK",GOLD,"#0F1B33",52,W(I("Dia lebih"),11),t);if(t>=W(I("Dia lebih"),11))h+=arrow(850,300,-1,110,GOLD,fade(t,W(I("Dia lebih"),11)),9);
   const tz=W(I("Dia lebih"),5);for(let i=aa+1;i<=Math.min(C.last,bb-1);i++){if(D.wr[i-1]<=-80&&D.wr[i]>-80){const tt=Math.max(tz,tAt(i,C,a,b-0.4));h+=tick(C.X(i),O.Y(-55),tt,t,0.55)}}
   h+=popc(450,860,"KELUAR ZON IKUT ARAH TREND",GOLD,"#0F1B33",44,tz,t);return h}
 ]};
