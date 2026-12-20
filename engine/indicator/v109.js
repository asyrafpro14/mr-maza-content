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
//@pre VIDEO 109: BERITA BAGUS, GOLD TURUN (batch 9, brief #3)
let D,NW,LH;const EX={a:2,b:56,H:600,y0:150,extra:[113,95]};
function newsLine(C,t0,t){if(t<t0)return"";const x=C.X(NW)-C.cw*0.5,q=fade(t,t0,0.4);return `<line x1="${x}" x2="${x}" y1="${C.Y(113)}" y2="${lerp(C.Y(113),C.Y(95),q)}" stroke="${PU}" stroke-width="5" stroke-dasharray="12 10"/>`+chip(x,C.Y(113)-10,"BERITA",PU,"#fff",34)}
function bar(x,yb,h,col,lab,val,q){return `<rect x="${x-70}" y="${yb-h*q}" width="140" height="${h*q}" rx="10" fill="${col}"/>`+txt(x,yb+50,lab,INK,34)+txt(x,yb-h*q-20,val,col,46)}
const V={full0:true,stamp:`<span style="font-size:120px;white-space:nowrap">INI SEBABNYA</span>`,title:"BERITA<br>BAGUS",sub:"Cara betul baca reaksi harga",pill:"BERITA BAGUS, GOLD TURUN",cta:true,seed:true,q:"KOMEN: TAJUK / CHART",
 msgRe:/^Berita bukan/,m1:"BERITA",m3:"Cuma pengesahan pada",m4:"STORY CHART",
 get finIdx(){return I("Kau ikut tajuk")},
 msgTimes:()=>[S(I("Berita bukan")),W(I("Berita bukan"),1),S(I("Ia cuma")),W(I("Ia cuma"),4)],
 cheat:["Sebelum berita, harga dah ada jangkaan. Ramai dah beli awal","Yang gerakkan harga: beza keputusan dan jangkaan","Bagus tapi kurang dari jangkaan? Harga boleh jatuh","Berita keluar, yang beli awal ambil untung (buy the rumor, sell the news)","Jangan baca tajuk sahaja: tengok jangkaan, kemudian struktur chart"],
 groups:[{p:[0,1,2]}],red:[[1,1]],
 stampT:()=>S(2)+0.4,
 init(){D=mk([[0,98],[12,101.5],[18,100.6],[30,108.4],[34,109.4],[35,109.6],[39,103.2],[42,105.4],[45,104.6],[51,99.5],[55,98.6]],109,0.25);
  NW=36;setC(D,NW,109.4,104.2,111.6,103.8);LH=hiIdx(D,40,45)},
 hits:()=>[S(1),S(I("Sebelum berita")),S(I("Ramai dah beli")),S(I("Yang gerakkan")),S(I("Harga boleh jatuh")),S(I("Bila berita")),S(I("sell the news")),S(I("Jangan baca")),S(I("Save sekarang"))],
 fl:()=>[[S(1),"#E0465A",.35],[S(I("sell the news")),"#E0465A",.3],[S(I("Ni lima")),"#E7CE7C",.25]],
 hook(t){const k=NW-1+prog(t,0,1.4,4);const C=chart(D,k,{a:2,b:44,H:560,y0:150,extra:[113,99]});let h=newsLine(C,0,t)+C.svg;
  h+=chip(C.X(NW)-180,C.Y(112)-30,"BERITA BAGUS!",GOLD,"#0F1B33",40);if(k>=NW+0.9)h+=ringS(C.X(NW),C.Y(D.c[NW]),45,RED)+chip(C.X(NW)+60,C.Y(D.l[NW])+90,"TURUN?",RED,"#fff",44);return h},
 steps:[
  (t,a,b)=>{const t1=S(I("harga dah ada")),t2=S(I("Ramai dah beli"));const k=10+prog(t,a,t2+0.8,NW-10);const C=chart(D,k,EX);let h=C.svg+popc(450,40,"SEBELUM BERITA",PU,"#fff",56,a+0.1,t);
   if(t>=t1)h+=popc(450,830,"HARGA DAH ADA JANGKAAN",PU,"#fff",44,t1,t);if(t>=t2)h+=arrow(C.X(NW-6),C.Y(D.l[NW-6])+60,-1,90,GOLD,fade(t,t2,0.4))+popc(C.X(NW-12),C.Y(D.h[NW-2])-60,"RAMAI BELI AWAL",GOLD,"#0F1B33",38,t2+0.2,t);return h},
  (t,a,b)=>{const t1=S(I("Yang gerakkan")),t2=S(I("bukan bagus"));const q=fade(t,t1+0.3,0.6);let h=popc(450,40,"BEZA, BUKAN BAGUS",GOLD,"#0F1B33",56,a+0.1,t)+bar(300,720,380,PU,"JANGKAAN","3.5",q)+bar(600,720,330,GOLD,"KEPUTUSAN","3.2",fade(t,t1+0.8,0.6));
   if(t>=t2)h+=popc(450,830,"YANG GERAK: BEZA DUA-DUA",CY,"#0F1B33",42,t2,t);return h},
  (t,a,b)=>{const t1=S(I("tapi kurang")),t2=S(I("Harga boleh jatuh"));const k=NW+prog(t,t2,t2+0.8,1);const C=chart(D,k,EX);let h=newsLine(C,a,t)+C.svg+popc(450,40,"BAGUS, TAPI...",GOLD,"#0F1B33",58,a+0.1,t);
   if(t>=t1)h+=popc(450,830,"KURANG DARI JANGKAAN",RED,"#fff",46,t1,t);if(k>=NW+0.95)h+=ringS(C.X(NW),C.Y(D.c[NW]),45,RED);return h},
  (t,a,b)=>{const t1=S(I("yang beli awal")),t2=S(I("Orang panggil"));const k=NW+1+prog(t,a,t1+1.4,4);const C=chart(D,k,EX);let h=newsLine(C,-1,t)+C.svg+popc(450,40,"YANG BELI AWAL AMBIL UNTUNG",RED,"#fff",40,a+0.1,t);
   if(t>=t2)h+=popc(450,780,"BUY THE RUMOR",GOLD,"#0F1B33",44,t2,t)+popc(450,860,"SELL THE NEWS",RED,"#fff",44,S(I("sell the news")),t);return h},
  (t,a,b)=>{const nl5=S(I("Ni lima"));let h="";
   if(t<nl5){const t1=S(I("Tengok jangkaan")),t2=S(I("kemudian tengok"));const k=NW+5+prog(t,t2,t2+1.6,LH+5-NW-5);const C=chart(D,k,EX);h+=newsLine(C,-1,t)+C.svg+popc(450,40,"JANGAN BACA TAJUK SAHAJA",RED,"#fff",42,a+0.1,t);
    if(t>=t1)h+=popc(250,830,"1. JANGKAAN",PU,"#fff",40,t1,t);if(t>=t2)h+=popc(650,830,"2. STRUKTUR",GOLD,"#0F1B33",40,t2,t);if(k>=LH+1)h+=ringS(C.X(LH),C.Y(D.h[LH]),40,RED)+popc(C.X(LH),C.Y(D.h[LH])-70,"LOWER HIGH",RED,"#fff",34,t2+1,t)}
   else h+=mini(t,nl5,"5 LANGKAH BACA BERITA",["Harga dah ada jangkaan","Beza keputusan vs jangkaan","Bagus tapi kurang: boleh jatuh","Buy the rumor, sell the news","Jangkaan dulu, kemudian struktur"],GOLD,S(I("Save sekarang")));
   return h}
 ]};
