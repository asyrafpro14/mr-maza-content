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
//@pre VIDEO 106: TP NOMBOR BULAT (batch 9, brief #1)
let D,TOP,RT;const EX={a:2,b:56,H:600,y0:150,extra:[2404,2372]};const RN=2400;
function dots(C,t0,t,n=14){if(t<t0)return"";let g="";for(let k=0;k<n;k++){const tk=t0+k*0.05;if(t<tk)break;const x=360+k*36+(rnd(k)*14-7),y=C.Y(RN)+(rnd(k+3)-0.5)*16;g+=`<circle cx="${x}" cy="${y}" r="${9*Math.min(1,back((t-tk)/0.2))}" fill="${GOLD}"/>`}return g}
const V={full0:true,stamp:`<span style="font-size:120px;white-space:nowrap">KURANG $2!</span>`,title:"TP NOMBOR<br>BULAT",sub:"Cara betul letak",pill:"TP NOMBOR BULAT CARA BETUL",cta:true,seed:true,q:"KOMEN: TEPAT / SEBELUM",
 msgRe:/^Level bukan/,m1:"LEVEL",m3:"Cuma pengesahan pada",m4:"STORY CHART",
 get finIdx(){return I("TP kau")},
 msgTimes:()=>[S(I("Level bukan")),W(I("Level bukan"),1),S(I("Ia cuma")),W(I("Ia cuma"),4)],
 cheat:["Nombor bulat (hujung 00) jadi tempat ramai letak order","Order ambil untung berkumpul tepat kat nombor bulat","Ramai ambil untung kat situ: harga selalu tersekat dan berpatah","Tanda nombor bulat sebagai ZON, bukan satu garis nipis","Rancang target SEBELUM zon tu, bukan tepat atas nombor"],
 groups:[{p:[0,1]}],red:[[1,3]],
 stampT:()=>S(1)+0.6,
 init(){D=mk([[0,2372],[10,2382],[14,2378.5],[24,2391],[28,2387.5],[36,2397.6],[38,2397.9],[44,2386],[48,2389],[55,2378]],106,0.6);
  TOP=hiIdx(D,33,41);D.h[TOP]=2398.05;RT=loIdx(D,42,47)},
 hits:()=>[S(1),S(I("Nombor bulat")),S(I("Kajian")),S(I("Bila ramai")),S(I("harga selalu")),S(I("Jadi tanda")),S(I("Rancang")),S(I("Save sekarang"))],
 fl:()=>[[S(1),"#E0465A",.35],[S(I("harga selalu")),"#E0465A",.3],[S(I("Ni lima")),"#E7CE7C",.25]],
 hook(t){const k=TOP-2+prog(t,0,1.6,6);const C=chart(D,k,{a:2,b:48,H:560,y0:150,extra:[2401.5,2372]});let h=lvl(C,RN,GOLD,1,"TP 2400.00",6)+C.svg;
  if(k>=TOP+1)h+=ringS(C.X(TOP),C.Y(D.h[TOP]),50,RED)+chip(C.X(TOP)-60,C.Y(D.h[TOP])+110,"PATAH KAT 2398",RED,"#fff",38);return h},
 steps:[
  (t,a,b)=>{const C=chart(D,TOP+1,EX);const t1=S(I("yang hujungnya")),t2=S(I("jadi tempat"));let h=lvl(C,RN,GOLD,fade(t,a,0.5),"2400.00",6)+C.svg+popc(450,40,"NOMBOR BULAT",GOLD,"#0F1B33",58,a+0.1,t);
   if(t>=t1)h+=popc(700,C.Y(RN)-70,"HUJUNG 00",GOLD,"#0F1B33",42,t1,t);h+=dots(C,t2,t);if(t>=t2+0.6)h+=popc(450,830,"RAMAI LETAK ORDER KAT SINI",CY,"#0F1B33",40,t2+0.6,t);return h},
  (t,a,b)=>{const C=chart(D,TOP+1,EX);const t1=S(I("Kajian")),t2=S(I("order ambil"));let h=lvl(C,RN,GOLD,1,"2400.00",6)+C.svg+dots(C,-1,t,14)+popc(450,40,"KAJIAN FED NEW YORK",GOLD,"#0F1B33",50,a+0.1,t);
   if(t>=t2)h+=dots(C,t2,t,22)+popc(450,830,"ORDER TP BERKUMPUL TEPAT KAT 00",GOLD,"#0F1B33",38,t2+0.3,t);return h},
  (t,a,b)=>{const t1=S(I("harga selalu"));const k=TOP+1+prog(t,t1,t1+1.8,RT+2-TOP-1);const C=chart(D,k,EX);let h=lvl(C,RN,GOLD,1,"2400.00",6)+C.svg+popc(450,40,"HARGA TERSEKAT",RED,"#fff",56,a+0.1,t);
   if(t>=t1)h+=ringS(C.X(TOP),C.Y(D.h[TOP]),50,RED)+popc(C.X(TOP),C.Y(D.h[TOP])-80,"PATAH",RED,"#fff",42,t1+0.2,t);if(k>=RT)h+=popc(450,830,"TP TAK KENA, KURANG $2",RED,"#fff",44,t1+1.4,t);return h},
  (t,a,b)=>{const C=chart(D,RT+2,EX);const t1=S(I("bukan satu garis"));let h=zone(C,2397,2403,GOLD,fade(t,a+0.2,0.6),"ZON 2397 HINGGA 2403")+C.svg+popc(450,40,"TANDA SEBAGAI ZON",GOLD,"#0F1B33",54,a+0.1,t);
   if(t>=t1)h+=xk(820,C.Y(RN),t1,t,0.9)+popc(450,830,"BUKAN SATU GARIS NIPIS",RED,"#fff",44,t1+0.2,t);return h},
  (t,a,b)=>{const nl5=S(I("Ni lima"));let h="";
   if(t<nl5){const C=chart(D,RT+2,EX);const t1=S(I("Rancang")),t2=S(I("bukan tepat"));h+=zone(C,2397,2403,GOLD,1,"ZON")+lvl(C,2395,CY,fade(t,t1,0.5),"TP SINI: SEBELUM ZON",6)+C.svg+popc(450,40,"TARGET SEBELUM ZON",CY,"#0F1B33",52,a+0.1,t);
    if(t>=t1)h+=tick(820,C.Y(2395),t1+0.4,t,0.8);if(t>=t2)h+=xk(820,C.Y(RN)-50,t2,t,0.8)+popc(450,830,"BUKAN TEPAT ATAS 2400",RED,"#fff",44,t2+0.2,t)}
   else h+=mini(t,nl5,"5 LANGKAH TP NOMBOR BULAT",["Nombor 00: ramai letak order","Order TP berkumpul tepat kat 00","Harga selalu patah kat situ","Tanda sebagai zon","Target sebelum zon"],GOLD,S(I("Save sekarang")));
   return h}
 ]};
