//@pre VIDEO 63: CCI (batch 4)
function mk(pts,seed,z=0.35){const c=[];let k=0;const n=pts[pts.length-1][0]+1;for(let i=0;i<n;i++){while(k<pts.length-2&&i>pts[k+1][0])k++;const [i0,v0]=pts[k],[i1,v1]=pts[k+1];c.push(lerp(v0,v1,cl((i-i0)/((i1-i0)||1)))+(rnd(i*5.1+seed)-0.5)*2*z)}return ohlc(c,seed)}
function rng(amp,per,n,seed,z){const p=[[0,100]];let i=0,s=1;while(i<n){i+=per;p.push([Math.min(i,n),100+s*amp]);s=-s}return mk(p,seed,z)}
// CCI Lambert: (TP - SMA20(TP)) / (0.015 x mean deviation)
function cci(D,n=20){const tp=D.c.map((c,i)=>(D.h[i]+D.l[i]+c)/3),ma=sma(tp,n);D.tp=tp;D.ma=ma;D.cci=tp.map((v,i)=>{if(ma[i]==null)return null;let md=0;for(let j=i-n+1;j<=i;j++)md+=Math.abs(tp[j]-ma[i]);md/=n;return (v-ma[i])/(0.015*(md||1e-9))});return D}
const CO=(C,k,D,o={})=>osc(C,k,{y0:540,H:290,range:[-300,300],lines:[{arr:D.cci,col:"#fff",w:6,glow:true}],levels:[{v:100,col:GOLD,label:"+100"},{v:0,col:MUTE,label:"0"},{v:-100,col:RED,label:"-100"}],title:"CCI 20",...o});
let HK,TR,WV,UP,RV,PB;
const V={stamp:`<span style="font-size:140px;white-space:nowrap">LAWAN TREND!</span>`,title:"CCI",sub:"Cara betul baca",pill:"CCI CARA BETUL",cta:true,seed:true,qfin:true,q:"KOMEN NOMBOR",
 cheat:["CCI (Donald Lambert, 1980) ukur jarak harga dari purata","Pemalar 0.015: kebanyakan nilai antara +100 dan -100","Atas +100 bukan bermaksud mahal","Dalam trend kuat, CCI boleh duduk atas +100 lama","Pusing dari atas +100 dan jatuh bawah 0: momentum berubah. Guna ikut arah timeframe besar"],
 groups:[{p:[0,1]}],red:[[0,2],[0,4],[1,4]],
 stampT:()=>W(1,4),
 init(){HK=cci(mk([[0,100],[22,100.6],[30,104],[72,118]],3,0.5));TR=cci(mk([[0,100],[20,101],[34,98.8],[52,107],[58,104.5],[70,108]],5,0.35));
  WV=cci(rng(3,7,72,7,0.3));UP=cci(mk([[0,100],[24,100.4],[32,104],[72,117]],9,0.5));RV=cci(mk([[0,100],[30,100.5],[34,99.8],[44,106],[50,107.5],[72,100]],11,0.35));
  PB=cci(mk([[0,100],[16,101],[26,106],[31,102.5],[40,108],[46,104.6],[56,111],[62,108.2],[72,113]],13,0.3))},
 hits:()=>[W(0,4),W(1,4),S(I("CCI dicipta")),W(I("CCI dicipta"),5),S(I("Dia ukur")),S(I("Formula")),S(I("Atas seratus bukan")),S(I("CCI boleh")),S(I("Bila CCI")),S(I("baru momentum")),S(I("Guna CCI")),S(I("CCI dalam"))],
 fl:()=>[[W(1,4),"#E0465A",.4],[S(I("baru momentum")),"#E7CE7C",.25]],
 hook(t){const D=HK,b=D.n,a=b-46,sT=W(0,4),k=t<sT?prog(t,0,sT,24):24+prog(t,sT+0.1,W(1,6),22);const C=chart(D,k,{a,b,H:300,y0:180});const O=CO(C,k,D,{y0:520,H:270});let h=C.svg+O.svg;
  const i0=a+23;if(t>=W(0,2))h+=popc(150,O.Y(200),"ATAS +100",GOLD,"#0F1B33",38,W(0,2),t);
  if(t>=sT){const y=C.Y(D.c[i0]);h+=`<line x1="${C.X(i0)}" x2="900" y1="${y}" y2="${y}" stroke="${RED}" stroke-width="4" stroke-dasharray="12 8"/>`+popc(C.X(i0)+20,y+60,"SELL?",RED,"#fff",44,sT,t)}
  if(t>=W(1,5))h+=popc(640,C.head[1]-50,"TREND KUAT",GOLD,"#0F1B33",40,W(1,5),t);if(t>=W(1,4))h+=xk(C.X(i0),C.Y(D.c[i0])-70,W(1,4),t,0.7);return h},
 steps:[
  (t,a,b)=>{const D=TR,bb=D.n,aa=bb-46,uT=S(I("Dia ukur")),k=prog(t,a,uT+1.2,46);const C=chart(D,k,{a:aa,b:bb,H:560,y0:170,lines:t>=uT?[{arr:D.ma,col:CY,w:5,dash:"14 8"}]:[]});let h=C.svg;
   h+=popc(450,40,"DONALD LAMBERT",GOLD,"#0F1B33",56,W(I("CCI dicipta"),2),t)+popc(450,130,"1980",INK,"#0F1B33",56,W(I("CCI dicipta"),5),t);
   if(t>=uT){h+=popc(160,C.Y(D.ma[aa+20])+70,"PURATA",CY,"#0F1B33",38,uT+0.2,t);const i=Math.min(C.last,bb-1);if(i>aa+32){const x=C.X(i),y1=C.Y(D.ma[i]),y2=C.Y(D.tp[i]);
    h+=`<line x1="${x+18}" x2="${x+18}" y1="${y1}" y2="${y2}" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`+popc(Math.min(x-150,600),(y1+y2)/2,"JARAK DARI PURATA",INK,"#0F1B33",36,W(I("Dia ukur"),4),t)}}return h},
  (t,a,b)=>{const D=WV,bb=D.n,aa=bb-46,k=prog(t,a,b-0.5,46);const C=chart(D,k,{a:aa,b:bb,H:330,y0:150});const z=t>=W(I("Formula"),8);const O=CO(C,k,D,{zones:z?[[-100,100,CY,0.16]]:[]});let h=C.svg+O.svg;
   h+=popc(450,40,"PEMALAR 0.015",GOLD,"#0F1B33",58,W(I("Formula"),4),t);if(z)h+=popc(450,O.Y(0)-10,"KEBANYAKAN DI SINI",CY,"#0F1B33",40,W(I("Formula"),9),t);return h},
  (t,a,b)=>{const D=UP,bb=D.n,aa=bb-46,k=prog(t,a,b-0.4,46);const C=chart(D,k,{a:aa,b:bb,H:320,y0:150});const z=t>=S(I("CCI boleh"));const O=CO(C,k,D,{zones:z?[[100,300,GOLD,0.16]]:[]});let h=C.svg+O.svg;
   h+=popc(450,40,"BUKAN BERMAKSUD MAHAL",RED,"#fff",50,W(I("Atas seratus bukan"),3),t);if(t>=W(I("Atas seratus bukan"),5))h+=xk(800,40,W(I("Atas seratus bukan"),5),t,0.6);
   if(t>=S(I("Dalam trend kuat")))h+=popc(640,C.head[1]+40,"TREND KUAT",GOLD,"#0F1B33",40,S(I("Dalam trend kuat")),t);
   if(z)h+=popc(450,O.Y(190),"DUDUK ATAS +100 LAMA",GOLD,"#0F1B33",40,W(I("CCI boleh"),4),t);return h},
  (t,a,b)=>{const D=RV,bb=D.n,aa=bb-46,k=prog(t,a,S(I("baru momentum"))+0.3,46);const C=chart(D,k,{a:aa,b:bb,H:320,y0:150});const O=CO(C,k,D);let h=C.svg+O.svg;
   let ix=-1;for(let i=aa+20;i<bb;i++)if(D.cci[i-1]>=0&&D.cci[i]<0){ix=i;break}let pk=aa+8;for(let i=aa+8;i<(ix>0?ix:bb);i++)if(D.cci[i]>D.cci[pk])pk=i;
   if(k>pk-aa+1)h+=dot(C.X(pk),O.Y(cl(D.cci[pk],-300,300)),GOLD,tAt(pk,C,a,S(I("baru momentum"))+0.3),t)+popc(Math.max(170,C.X(pk)),O.Y(270)+10,"PUSING DARI ATAS",GOLD,"#0F1B33",34,tAt(pk,C,a,S(I("baru momentum"))+0.3),t);
   if(ix>0&&k>ix-aa+1){const tx=tAt(ix,C,a,S(I("baru momentum"))+0.3);h+=dot(C.X(ix),O.Y(0),RED,tx,t,13)+popc(Math.min(C.X(ix)+40,720),O.Y(-150),"BAWAH SIFAR",RED,"#fff",40,tx,t)}
   h+=popc(450,40,"MOMENTUM BERUBAH",RED,"#fff",54,S(I("baru momentum")),t);return h},
  (t,a,b)=>{const D=PB,bb=D.n,aa=bb-46,k=prog(t,a,S(I("CCI dalam"))+0.6,46);const C=chart(D,k,{a:aa,b:bb,H:320,y0:150});const O=CO(C,k,D);let h=C.svg+O.svg;
   h+=popc(450,40,"TIMEFRAME BESAR: NAIK",GOLD,"#0F1B33",48,W(I("Guna CCI"),4),t);if(t>=W(I("Guna CCI"),4))h+=arrow(850,300,-1,110,GOLD,fade(t,W(I("Guna CCI"),4)),9);
   const lows=peaks(D.cci,aa+4,bb,3,true).filter(i=>D.cci[i]<0).slice(0,2),hi=peaks(D.cci,aa+4,bb,3).filter(i=>D.cci[i]>100).slice(0,1);const cT=S(I("CCI dalam"));
   if(t>=cT){lows.forEach((i,j)=>{if(i<=C.last)h+=tick(C.X(i),O.Y(cl(D.cci[i],-300,300))+50,cT+0.2+j*0.2,t,0.6)});hi.forEach(i=>{if(i<=C.last)h+=xk(C.X(i),O.Y(cl(D.cci[i],-300,300))-40,W(I("CCI dalam"),8),t,0.6)});
    h+=popc(450,860,"IKUT ARAH > LAWAN ARAH",GOLD,"#0F1B33",44,W(I("CCI dalam"),5),t)}return h}
 ]};
