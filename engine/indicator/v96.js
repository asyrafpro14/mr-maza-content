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
//@pre VIDEO 96: D1 RESISTANCE VS M15 BREAKOUT (batch 7, Siri Dilema 2, brief #8)
let D,M,M2;const RZL=119.8,RZH=121;
const V={full0:true,series:"Siri Dilema 2",stamp:`<span style="font-size:130px;white-space:nowrap">SEMAK RUANG!</span>`,title:"D1 VS<br>M15",sub:"Cara betul baca breakout",pill:"BREAKOUT TF KECIL CARA BETUL",cta:true,seed:true,q:"KOMEN: D1 / M15",
 get finIdx(){return I("D1 atau M15")},msgRe:/^Breakout bukan/,m1:"BREAKOUT",m3:"Cuma pengesahan pada",m4:"STORY CHART",
 msgTimes:()=>[S(I("Breakout bukan")),W(I("Breakout bukan"),1),S(I("Ia cuma")),W(I("Ia cuma"),4)],
 cheat:["Mula dari TF besar: tanda resistance D1 dulu","Breakout M15 tepat bawah resistance D1: ruang sempit","Ruang ke D1 lebih kecil dari risiko: tak berbaloi","Di resistance besar, breakout kecil mudah ditolak balik","Tunggu harga TUTUP atas resistance D1, baru ruang terbuka"],
 groups:[{p:[0,1,2]}],red:[[0,0],[1,0],[2,1]],
 stampT:()=>S(2)+0.5,
 init(){D=mk([[0,100],[10,120.6],[16,110],[27,119.4],[29,119.4]],21,0.3);setC(D,10,119.6,120.4,121,119.2);
  M=mk([[0,117.4],[8,118.4],[16,117.3],[24,118.5],[30,118.2],[40,118]],22,0.12);
  setC(M,31,118.3,119.4,119.6,118.2);setC(M,32,119.4,119.5,119.95,119.2);setC(M,33,119.5,118.6,119.6,118.4);setC(M,34,118.6,117.9,118.8,117.6);setC(M,35,117.9,117.3,118,117.1);setC(M,36,117.3,117.6,117.8,117.2);
  M2=mk([[0,117.4],[8,118.4],[16,117.3],[24,118.5],[30,118.2],[38,118]],22,0.12);
  setC(M2,31,118.3,119.4,119.6,118.2);setC(M2,32,119.4,119.7,119.95,119.2);setC(M2,33,119.7,119.5,120.2,119.3);setC(M2,34,119.5,121.5,121.7,119.4);setC(M2,35,121.5,122.0,122.3,121.2);setC(M2,36,122.0,122.5,122.8,121.8)},
 hits:()=>[S(1),S(2),S(I("Mula dari")),S(I("Tanda resistance")),S(I("ruang untuk")),S(I("ganjaran")),S(I("breakout kecil")),S(I("Baru ruang")),S(I("Save sekarang"))],
 fl:()=>[[S(2),"#E0465A",.35],[S(I("ganjaran")),"#E0465A",.3],[S(I("Ni lima")),"#E7CE7C",.25]],
 hook(t){let h="";const A=chart(D,29,{a:0,b:29,H:250,y0:110,extra:[122,99]});h+=zone(A,RZL,RZH,RED,1,"",0.22)+A.svg+tfTag(60,100,"D1",RED)+chip(640,A.Y(RZH)-30,"RESISTANCE D1",RED,"#fff",34);
  const B=chart(M,22,{a:10,b:41,H:300,y0:440,extra:[RZH,116.8]});h+=zone(B,RZL,RZH,RED,1,"",0.22)+B.svg+tfTag(70,435,"M15",CY);
  h+=ringS(B.X(31),B.Y(118.9),45,GOLD)+chip(B.X(31)-170,B.Y(118.9)+60,"BREAKOUT",GOLD,"#0F1B33",36);return h},
 steps:[
  (t,a,b)=>{const C=chart(D,29,{a:0,b:29,H:620,y0:140,extra:[122,99]});const t1=S(I("Mula dari")),t2=S(I("Tanda resistance"));let h=zone(C,RZL,RZH,RED,fade(t,t2,0.5),"RESISTANCE D1",0.22)+C.svg+tfTag(70,140,"D1",RED);
   h+=popc(450,40,"MULA DARI TF BESAR",GOLD,"#0F1B33",54,t1,t);if(t>=t2)h+=ringS(C.X(10),C.Y(120.6),45,RED)+popc(450,830,"TANDA DULU, BARU BUKA M15",GOLD,"#0F1B33",44,t2+0.3,t);return h},
  (t,a,b)=>{const C=chart(M,22,{a:10,b:41,H:620,y0:140,extra:[RZH,116.8]});const t1=S(I("Breakout M15")),t2=S(I("ruang untuk"));let h=zone(C,RZL,RZH,RED,1,"RESISTANCE D1",0.22)+C.svg+tfTag(70,140,"M15",CY);
   h+=popc(450,40,"BREAKOUT BAWAH RESISTANCE D1",GOLD,"#0F1B33",44,t1,t);h+=ringS(C.X(31),C.Y(118.9),45,GOLD);
   if(t>=t2){h+=band(C.Y(119.4),C.Y(RZL),RED,fade(t,t2,0.4),0.35)+popc(450,830,"RUANG SANGAT SEMPIT",RED,"#fff",52,t2+0.1,t)}return h},
  (t,a,b)=>{const C=chart(M,22,{a:10,b:41,H:620,y0:140,extra:[RZH,116.8]});const t1=S(I("Ukur ruang")),t2=S(I("Kalau jarak")),t3=S(I("ganjaran"));let h=zone(C,RZL,RZH,RED,1,"",0.22)+C.svg;
   h+=popc(450,40,"UKUR RUANG",GOLD,"#0F1B33",58,t1,t);const x1=C.X(34),x2=C.X(38);
   if(t>=t2){h+=arrow(x1,C.Y(119.4),-1,C.Y(119.4)-C.Y(RZL)-14,GOLD,fade(t,t2,0.4),8)+popc(x1,C.Y(RZH)-40,"RUANG",GOLD,"#0F1B33",36,t2+0.2,t);
    h+=arrow(x2,C.Y(119.4),1,C.Y(117.1)-C.Y(119.4)-22,RED,fade(t,t2+0.6,0.4),8)+popc(x2,C.Y(117)+40,"RISIKO",RED,"#fff",36,t2+0.8,t)}
   if(t>=t3)h+=popc(450,830,"GANJARAN TAK BERBALOI",RED,"#fff",50,t3,t)+xk(800,40,t3+0.2,t,0.6);return h},
  (t,a,b)=>{const t1=S(I("breakout kecil"));const k=22+prog(t,t1,t1+2,5);const C=chart(M,k,{a:10,b:41,H:620,y0:140,extra:[RZH,116.8]});let h=zone(C,RZL,RZH,RED,1,"RESISTANCE D1",0.22)+C.svg;
   h+=popc(450,40,"DI RESISTANCE BESAR",GOLD,"#0F1B33",54,a+0.1,t);if(k>26.5)h+=arrow(C.X(33),C.Y(119.9),1,C.Y(117.6)-C.Y(119.9),RED,fade(t,t1+1.2,0.4),9)+popc(450,830,"KENA TOLAK BALIK",RED,"#fff",56,t1+1.3,t);return h},
  (t,a,b)=>{const nl=S(I("Ni lima"));let h="";
   if(t<nl){const t1=S(I("Tunggu harga")),t2=S(I("Baru ruang"));const k=22+prog(t,t1,t2,4);const C=chart(M2,k,{a:10,b:38,H:620,y0:140,extra:[123,116.8]});h+=zone(C,RZL,RZH,RED,1,"RESISTANCE D1",0.22)+C.svg;
    h+=popc(450,40,"TUNGGU TUTUP ATAS D1",GOLD,"#0F1B33",52,a+0.1,t);if(k>24.9)h+=tick(C.X(34)+80,C.Y(121.6)-50,t2,t,0.8)+popc(450,830,"BARU RUANG TERBUKA",GOLD,"#0F1B33",52,t2+0.1,t)}
   else h+=mini(t,nl,"5 LANGKAH BREAKOUT TF KECIL",["Tanda resistance D1 dulu","Bawah D1 = ruang sempit","Ruang < risiko: tak berbaloi","Breakout kecil mudah ditolak","Tunggu tutup atas D1"],GOLD,S(I("Save sekarang")));
   return h}
 ]};
