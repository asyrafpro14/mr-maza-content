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
//@pre VIDEO 110: TREND HABIS ATAU REHAT (batch 9, brief #5, Siri Dilema 6)
let D,D2,HL,RB,NH,EHL,EBK,ELH,ELL;const EX={a:2,b:52,H:600,y0:150,extra:[116,96]};
const V={full0:true,series:"SIRI DILEMA 6",stamp:`<span style="font-size:110px;white-space:nowrap">HABIS? REHAT?</span>`,title:"TREND HABIS<br>ATAU REHAT",sub:"Cara betul beza",pill:"PULLBACK VS PUSING",cta:true,seed:true,q:"KOMEN: HABIS / REHAT",
 msgRe:/^Candle bukan/,m1:"CANDLE",m3:"Cuma pengesahan pada",m4:"STORY CHART",
 get finIdx(){return I("Merah besar")},
 msgTimes:()=>[S(I("Candle bukan")),W(I("Candle bukan"),1),S(I("Ia cuma")),W(I("Ia cuma"),4)],
 cheat:["Satu candle merah besar tak tukar trend: tengok struktur","Tanda low terakhir sebelum high baru: itu higher low","Selagi harga tutup atas higher low: cuma rehat (pullback)","Candle tutup bawah higher low: amaran trend mula pusing","Pengesahan: gagal buat high baru, dan buat low lebih rendah"],
 groups:[{p:[0,1,2]}],red:[[1,1],[1,2]],
 stampT:()=>S(2)+0.3,
 init(){D=mk([[0,97],[8,102.5],[12,100.6],[20,106.4],[24,104.4],[29,109.6],[30,109.8],[32,106.6],[36,107.8],[44,113],[51,115]],110,0.2);
  HL=loIdx(D,22,27);RB=31;setC(D,RB-3,107,107.9,108.2,106.8);setC(D,RB-2,107.9,108.9,109.1,107.7);setC(D,RB-1,108.9,109.8,110.1,108.7);setC(D,RB,109.8,106.7,110,106.4);NH=hiIdx(D,38,45);
  D2=mk([[0,97],[8,102.5],[12,100.6],[20,106.4],[24,104.4],[29,109.6],[30,109.8],[32,106.6],[35,108.4],[38,103.2],[41,105.4],[44,101.8],[51,99]],210,0.2);
  for(const i of[RB-3,RB-2,RB-1,RB,HL])["o","c","h","l"].forEach(f=>D2[f][i]=D[f][i]);EHL=HL;EBK=37;setC(D2,EBK,106.2,103.4,106.4,103.1);ELH=hiIdx(D2,39,43);ELL=loIdx(D2,43,50)},
 hits:()=>[S(1),S(I("Satu candle merah")),S(I("Tanda low")),S(I("Itu higher low")),S(I("Selagi")),S(I("Pullback")),S(I("Bila candle tutup")),S(I("Pengesahan")),S(I("Save sekarang"))],
 fl:()=>[[S(1),"#E0465A",.35],[S(I("Bila candle tutup")),"#E0465A",.3],[S(I("Ni lima")),"#E7CE7C",.25]],
 hook(t){const k=RB-2+prog(t,0,1.4,3);const C=chart(D,k,{a:2,b:40,H:560,y0:150,extra:[112,96]});let h=C.svg;
  if(k>=RB-1.1)h+=chip(C.X(RB-2),C.Y(D.h[RB-1])-80,"3 HIJAU",GOLD,"#0F1B33",38);if(k>=RB+0.9)h+=ringS(C.X(RB),C.Y((D.o[RB]+D.c[RB])/2),55,RED)+chip(C.X(RB)+40,C.Y(D.l[RB])+90,"1 MERAH BESAR",RED,"#fff",38);return h},
 steps:[
  (t,a,b)=>{const C=chart(D,RB+1,EX);const t1=S(I("Tengok struktur"));let h=C.svg+popc(450,40,"1 CANDLE BUKAN TREND",RED,"#fff",58,a+0.1,t)+ringS(C.X(RB),C.Y((D.o[RB]+D.c[RB])/2),55,RED);
   if(t>=t1)h+=popc(450,830,"TENGOK STRUKTUR",GOLD,"#0F1B33",48,t1,t);return h},
  (t,a,b)=>{const C=chart(D,RB+1,EX);const t1=S(I("Tanda low")),t2=S(I("Itu higher low"));let h=lvl(C,D.l[HL],CY,fade(t,t2,0.5),"",5)+C.svg+popc(450,40,"TANDA HIGHER LOW",CY,"#0F1B33",54,a+0.1,t);
   if(t>=t1)h+=dot(C.X(HL),C.Y(D.l[HL]),CY,t1+0.3,t,13);if(t>=t2)h+=popc(C.X(HL),C.Y(D.l[HL])+80,"HIGHER LOW",CY,"#0F1B33",40,t2,t);return h},
  (t,a,b)=>{const t1=S(I("Selagi")),t2=S(I("Pullback"));const k=RB+1+prog(t,t1,t2+0.8,NH+2-RB-1);const C=chart(D,k,EX);let h=lvl(C,D.l[HL],CY,1,"HIGHER LOW",5)+C.svg+popc(450,40,"TUTUP ATAS HIGHER LOW",CY,"#0F1B33",46,a+0.1,t);
   if(t>=S(I("ia cuma")))h+=popc(450,780,"CUMA REHAT",GOLD,"#0F1B33",50,S(I("ia cuma")),t);if(t>=t2)h+=tick(780,C.Y(D.h[NH]),t2,t,0.8)+popc(450,870,"PULLBACK",CY,"#0F1B33",44,t2,t);return h},
  (t,a,b)=>{const t1=S(I("Bila candle tutup")),t2=S(I("itu amaran"));const k=RB+1+prog(t,a,t1+1.2,EBK+1-RB-1);const C=chart(D2,k,EX);let h=lvl(C,D2.l[EHL],CY,1,"HIGHER LOW",5)+C.svg+popc(450,40,"KALAU TUTUP BAWAH?",RED,"#fff",50,a+0.1,t);
   if(k>=EBK+0.95)h+=ringS(C.X(EBK),C.Y(D2.c[EBK]),45,RED);if(t>=t2)h+=popc(450,830,"AMARAN: TREND MULA PUSING",RED,"#fff",42,t2,t);return h},
  (t,a,b)=>{const nl5=S(I("Ni lima"));let h="";
   if(t<nl5){const t1=S(I("Pengesahan")),t2=S(I("dan buat low"));const k=EBK+1+prog(t,a,t2+0.8,ELL+2-EBK-1);const C=chart(D2,k,EX);h+=lvl(C,D2.l[EHL],CY,1,"",5)+C.svg+popc(450,40,"PENGESAHAN PUSING",RED,"#fff",50,a+0.1,t);
    if(k>=ELH+0.95)h+=ringS(C.X(ELH),C.Y(D2.h[ELH]),40,RED)+popc(C.X(ELH),C.Y(D2.h[ELH])-70,"GAGAL HIGH BARU",RED,"#fff",34,t1,t);if(k>=ELL+0.95)h+=popc(C.X(ELL),C.Y(D2.l[ELL])+80,"LOW LEBIH RENDAH",RED,"#fff",34,t2,t)}
   else h+=mini(t,nl5,"5 LANGKAH PULLBACK VS PUSING",["1 candle tak tukar trend","Tanda higher low","Tutup atas HL: rehat","Tutup bawah HL: amaran","Gagal high baru + low rendah"],GOLD,S(I("Save sekarang")));
   return h}
 ]};
