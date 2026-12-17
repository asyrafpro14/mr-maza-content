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
//@pre VIDEO 100: MACD VS RSI (batch 8, Siri Dilema 4, brief #7)
let D,R,M,E12,E26,SZL,SZH;
const MO=(C,k,y0,H,o={})=>osc(C,k,{y0,H,hist:M.h,lines:[{arr:M.m,col:CY,w:5},{arr:M.sg,col:GOLD,w:4,dash:"10 8"}],levels:[{v:0,col:MUTE}],title:"MACD",...o});
const RO=(C,k,y0,H,o={})=>osc(C,k,{y0,H,range:[0,100],lines:[{arr:R,col:PU,w:6,glow:true}],levels:[{v:70,col:RED,label:"70"},{v:30,col:GOLD,label:"30"}],title:"RSI 14",...o});
const V={full0:true,series:"Siri Dilema 4",stamp:`<span style="font-size:130px;white-space:nowrap">SIAPA BETUL?</span>`,title:"MACD VS<br>RSI",sub:"Cara betul guna",pill:"MACD + RSI CARA BETUL",cta:true,seed:true,q:"KOMEN: MACD / RSI",
 get finIdx(){return I("Selama ni")},msgRe:/^Indicator bukan/,m1:"INDICATOR",m3:"Cuma pengesahan pada",m4:"STORY CHART",
 msgTimes:()=>[S(I("Indicator bukan")),W(I("Indicator bukan"),1),S(I("Ia cuma")),W(I("Ia cuma"),4)],
 cheat:["Faham kerja: MACD dari moving average, lambat, tunjuk arah","RSI lebih laju, amaran awal momentum lemah","Bercanggah? Trend masih naik, momentum dah penat","MACD untuk arah, RSI untuk masa","Keputusan akhir: struktur harga dan level"],
 groups:[{p:[0,1,2]}],red:[[0,2],[1,2]],
 stampT:()=>S(2)+0.4,
 init(){D=mk([[0,100],[12,101],[30,112],[35,109.5],[46,119],[50,118.4],[58,120],[62,119.2]],41,0.7);R=rsi(D.c,14);M=macd(D.c);E12=M.fast;E26=M.slow;SZL=Math.min(D.l[34],D.l[35],D.l[36])-0.2;SZH=SZL+1.4},
 hits:()=>[S(1),S(2),S(I("Faham kerja")),S(I("MACD dibina")),S(I("Ia lambat")),S(I("RSI lebih")),S(I("Ia bagi")),S(I("Bila bercanggah")),S(I("Trend masih")),S(I("tapi momentum")),S(I("Guna MACD")),S(I("RSI untuk")),S(I("Jangan suruh")),S(I("Keputusan akhir")),S(I("Save sekarang"))],
 fl:()=>[[S(1),"#E0465A",.35],[S(I("Jangan suruh")),"#E0465A",.3],[S(I("Ni lima")),"#E7CE7C",.25]],
 hook(t){const C=chart(D,47,{a:20,b:62,H:300,y0:70,extra:[121,104]});const A=MO(C,47,400,150),B=RO(C,47,580,150,{zones:[[70,100,RED,0.2]]});
  let h=C.svg+A.svg+B.svg;const x=C.X(46);h+=`<line x1="${x}" x2="${x}" y1="60" y2="740" stroke="${INK}" stroke-width="3" stroke-dasharray="8 8" opacity=".6"/>`;
  h+=ringS(x,A.Y(M.m[46]),30,GOLD)+ringS(x,B.Y(R[46]),30,RED)+chip(270,A.Y(M.m[46])-10,"MACD: BUY",GOLD,"#0F1B33",44)+chip(270,B.Y(15)+0,"RSI: SELL",RED,"#fff",44);return h},
 steps:[
  (t,a,b)=>{const t1=S(I("MACD dibina")),t2=S(I("Ia lambat")),t3=S(I("tapi bagus"));const C=chart(D,47,{a:20,b:62,H:400,y0:140,extra:[121,104],lines:t>=t1?[{arr:E12,col:CY,w:5,p:cl((t-t1)/0.8)},{arr:E26,col:GOLD,w:5,p:cl((t-t1-0.3)/0.8)}]:[]});
   let h=C.svg+popc(450,40,"FAHAM KERJA MASING-MASING",GOLD,"#0F1B33",46,a+0.1,t);if(t>=t1)h+=popc(250,170,"MOVING AVERAGE",CY,"#0F1B33",36,t1+0.2,t);
   if(t>=t2){const A=MO(C,47,580,190);h+=`<g opacity="${fade(t,t2,0.4)}">${A.svg}</g>`+popc(720,600,"LAMBAT",RED,"#fff",38,t2+0.2,t)}
   if(t>=t3)h+=popc(450,830,"BAGUS UNTUK ARAH TREND",GOLD,"#0F1B33",46,t3,t);return h},
  (t,a,b)=>{const t1=S(I("RSI lebih")),t2=S(I("Ia bagi"));const k=40+prog(t,t1,t2+1,9);const C=chart(D,k,{a:20,b:62,H:300,y0:140,extra:[121,104]});const A=MO(C,k,460,140),B=RO(C,k,620,160);
   let h=C.svg+A.svg+B.svg+popc(450,40,"RSI LEBIH LAJU",PU,"#fff",54,t1,t);
   if(k>=47.5)h+=ringS(C.X(47),B.Y(R[47]),30,RED)+ringS(C.X(47),A.Y(M.m[47]),30,GOLD)+popc(450,830,"AMARAN AWAL: MOMENTUM LEMAH",RED,"#fff",40,t2+0.3,t);return h},
  (t,a,b)=>{const t1=S(I("dua-dua")),t2=S(I("Trend masih")),t3=S(I("tapi momentum"));const C=chart(D,58,{a:20,b:62,H:300,y0:140,extra:[121,104]});const A=MO(C,58,460,140),B=RO(C,58,620,160);
   let h=C.svg+A.svg+B.svg+popc(450,40,"BERCANGGAH? DUA-DUA BOLEH BETUL",GOLD,"#0F1B33",40,a+0.1,t);
   if(t>=t2)h+=arrow(C.X(30),C.Y(111),-1,C.Y(111)-C.Y(118.5),GOLD,fade(t,t2,0.4),9)+popc(260,180,"TREND MASIH NAIK",GOLD,"#0F1B33",36,t2+0.2,t)+tick(C.X(56),A.Y(M.m[56])-55,t2+0.3,t,0.6);
   if(t>=t3)h+=popc(450,830,"MOMENTUM DAH PENAT",RED,"#fff",50,t3,t)+ringS(C.X(47),B.Y(R[47]),30,RED);return h},
  (t,a,b)=>{const t1=S(I("Guna MACD")),t2=S(I("RSI untuk")),t3=S(I("Jangan suruh"));let h=popc(450,40,"SATU KERJA, SATU INDICATOR",GOLD,"#0F1B33",46,a+0.1,t);
   if(t>=t1)h+=card(240,380,380,330,CY,fade(t,t1,0.3))+(t>=t1?txt(240,350,"MACD",CY,80,"middle",fade(t,t1,0.3))+txt(240,440,"= ARAH",INK,64,"middle",fade(t,t1+0.2,0.3)):"");
   if(t>=t2)h+=card(660,380,380,330,PU,fade(t,t2,0.3))+txt(660,350,"RSI",PU,80,"middle",fade(t,t2,0.3))+txt(660,440,"= MASA",INK,64,"middle",fade(t,t2+0.2,0.3));
   if(t>=t3)h+=popc(450,680,"JANGAN DUA-DUA JAWAB",RED,"#fff",46,t3,t)+popc(450,770,"SOALAN YANG SAMA",RED,"#fff",46,t3+0.25,t);return h},
  (t,a,b)=>{const nl=S(I("Ni lima"));let h="";
   if(t<nl){const t1=S(I("Keputusan akhir"));const C=chart(D,58,{a:20,b:62,H:620,y0:140,extra:[121,104]});h+=zone(C,SZL,SZH,CY,fade(t,t1+0.4,0.5),"LEVEL",0.2)+C.svg;
    h+=popc(450,40,"KEPUTUSAN AKHIR",GOLD,"#0F1B33",58,a+0.1,t);if(t>=t1+0.8){const pts=[[24,D.l[24]],[30,D.h[hiIdx(D,27,33)]],[35,D.l[loIdx(D,32,38)]],[46,D.h[hiIdx(D,42,49)]]].map(([i,v])=>[C.X(i),C.Y(v)]);h+=poly(pts,GOLD,6,cl((t-t1-0.8)/0.8))}
    if(t>=t1+1.4)h+=popc(450,830,"STRUKTUR HARGA + LEVEL",GOLD,"#0F1B33",48,t1+1.4,t)}
   else h+=mini(t,nl,"5 LANGKAH MACD + RSI",["MACD: lambat, tunjuk arah","RSI: laju, amaran awal","Bercanggah: dua-dua betul","MACD arah, RSI masa","Keputusan: struktur + level"],GOLD,S(I("Save sekarang")));
   return h}
 ]};
