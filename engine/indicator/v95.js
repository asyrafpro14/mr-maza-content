function setC(D,i,o,c,h,l){D.o[i]=o;D.c[i]=c;D.h[i]=h;D.l[i]=l;if(i+1<D.n)D.o[i+1]=c}
function mk(pts,seed,z=0.3){const c=[];let k=0;const n=pts[pts.length-1][0]+1;for(let i=0;i<n;i++){while(k<pts.length-2&&i>pts[k+1][0])k++;const [i0,v0]=pts[k],[i1,v1]=pts[k+1];c.push(lerp(v0,v1,cl((i-i0)/((i1-i0)||1)))+(rnd(i*5.1+seed)-0.5)*2*z)}return ohlc(c,seed)}
function lvl(C,v,col,q,lab,w=5){if(q<=0)return"";const y=C.Y(v);return `<line x1="0" x2="${900*q}" y1="${y}" y2="${y}" stroke="${col}" stroke-width="${w}" stroke-dasharray="14 10"/>`+(lab?txt(10,y-14,lab,col,34,"start",q):"")}
function zone(C,lo,hi,col,q,lab,op=0.22){if(q<=0)return"";const y1=C.Y(hi),y2=C.Y(lo);return `<rect x="0" y="${y1}" width="${900*q}" height="${y2-y1}" fill="${col}" opacity="${op}"/><line x1="0" x2="${900*q}" y1="${y1}" y2="${y1}" stroke="${col}" stroke-width="3"/><line x1="0" x2="${900*q}" y1="${y2}" y2="${y2}" stroke="${col}" stroke-width="3"/>`+(lab?txt(14,y1-14,lab,col,34,"start",q):"")}
// kad checklist yang boleh di-screenshot, muncul masa suara sebut "Save sekarang" / "Screenshot"
function mini(t,t0,title,lines,col=GOLD,saveT){if(t<t0)return"";const q=back(Math.min(1,(t-t0)/0.35));const h=150+lines.length*112;let g=`<g transform="translate(450 ${60+h/2}) scale(${q}) translate(-450 ${-(60+h/2)})"><rect x="10" y="60" width="880" height="${h}" rx="30" fill="rgba(5,8,15,.95)" stroke="${col}" stroke-width="6"/>`+txt(450,140,title,col,56);
 lines.forEach((s,i)=>{const y=232+i*112,ti=t0+0.25+i*0.12;if(t<ti)return;g+=`<circle cx="72" cy="${y-14}" r="32" fill="${col}"/>`+txt(72,y,String(i+1),"#0F1B33",40)+txt(122,y,s,INK,37,"start")});
 return g+`</g>`+popc(450,60+h+66,"SAVE SEKARANG",RED,"#fff",54,saveT??t0+0.9,t)}
function ringS(x,y,r,col,w=8){return `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${col}" stroke-width="${w}" filter="url(#gw)"/>`}
//@pre VIDEO 95: WICK ATAU BODY (batch 7, Siri Candle 5/5, brief #5)
let S1,Q;const ZLO=99.0,ZHI=100.4;
const V={full0:true,series:"Siri Candle 5/5",stamp:`<span style="font-size:150px;white-space:nowrap">DUA-DUA!</span>`,title:"WICK<br>ATAU BODY",sub:"Cara betul tanda support",pill:"TANDA SUPPORT CARA BETUL",cta:true,seed:true,q:"KOMEN: WICK / BODY",
 get finIdx(){return I("Selama ni")},msgRe:/^Zon bukan/,m1:"ZON",m3:"Cuma tempat untuk baca",m4:"STORY CHART",
 msgTimes:()=>[S(I("Zon bukan")),W(I("Zon bukan"),1),S(I("Ia cuma")),W(I("Ia cuma"),4)],
 cheat:["Support bukan satu garis, ia satu ZON","Bawah zon: hujung wick paling rendah","Atas zon: body paling rendah","Ekor cucuk sikit keluar zon: biasa, belum tentu pecah","Pecah sah: candle TUTUP jelas di luar zon"],
 groups:[{p:[0]}],red:[[0,3],[0,5]],
 stampT:()=>S(2),
 init(){S1=mk([[0,108],[6,101.2],[11,106],[17,101],[22,105.5],[28,101.3],[31,104],[33,104]],15,0.25);
  setC(S1,6,101.8,100.9,102,99.4);setC(S1,7,100.9,102.4,102.6,100.7);setC(S1,17,101.5,100.4,101.7,99.0);setC(S1,18,100.4,101.9,102.1,100.2);setC(S1,28,101.9,100.8,102,99.6);setC(S1,29,100.8,102.2,102.4,100.6);
  Q=mk([[0,106],[6,101.2],[12,105],[18,101.1],[21,102.5],[23,101.4],[30,101]],16,0.2);
  setC(Q,6,101.8,100.9,102,99.4);setC(Q,7,100.9,102.3,102.5,100.7);setC(Q,18,101.6,100.6,101.8,99.3);setC(Q,19,100.6,101.9,102.1,100.4);
  setC(Q,24,101.3,100.9,101.5,98.3);setC(Q,25,100.9,101.8,102,100.7);setC(Q,26,101.8,100.6,102,100.4);setC(Q,27,100.6,99.8,100.8,99.5);setC(Q,28,99.8,97.6,100,97.3);setC(Q,29,97.6,97.2,97.9,96.9)},
 hits:()=>[S(2),S(I("Support bukan")),S(I("Ia satu zon")),S(I("Bawah zon")),S(I("Atas zon")),S(I("itu biasa")),S(I("Pecah sah")),S(I("Save sekarang"))],
 fl:()=>[[S(2),"#E7CE7C",.4],[S(I("Ia satu zon")),"#E7CE7C",.3],[S(I("Ni lima")),"#E7CE7C",.25]],
 hook(t){const C=chart(S1,32,{a:0,b:33,H:640,y0:60,extra:[109,98.2]});const t2=S(2);let h="";
  if(t>=t2)h+=zone(C,ZLO,ZHI,GOLD,fade(t,t2,0.4),"",0.3);
  h+=lvl(C,ZLO,RED,1,"",5)+lvl(C,ZHI,CY,1,"",5)+C.svg+chip(770,C.Y(ZLO)+50,"WICK?",RED,"#fff",44)+chip(770,C.Y(ZHI)-50,"BODY?",CY,"#0F1B33",44);
  return h},
 steps:[
  (t,a,b)=>{const C=chart(S1,32,{a:0,b:33,H:620,y0:140,extra:[109,98.2]});const t1=S(I("Support bukan")),t2=S(I("Ia satu zon"));let h="";
   if(t<t2)h+=lvl(C,99.7,MUTE,fade(t,t1,0.4),"SATU GARIS?",5);else h+=zone(C,ZLO,ZHI,GOLD,fade(t,t2,0.5),"ZON",0.28);h+=C.svg;
   h+=popc(450,40,"SUPPORT BUKAN SATU GARIS",GOLD,"#0F1B33",48,t1,t);if(t>=t1+0.6&&t<t2)h+=xk(820,C.Y(99.7)-60,t1+0.6,t,0.7);if(t>=t2)h+=popc(450,830,"IA SATU ZON",GOLD,"#0F1B33",58,t2+0.1,t)+tick(760,830,t2+0.3,t,0.7);return h},
  (t,a,b)=>{const C=chart(S1,32,{a:0,b:33,H:620,y0:140,extra:[109,98.2]});const t1=S(I("Bawah zon")),t2=S(I("tanda pada hujung"));let h=lvl(C,ZLO,RED,fade(t,t2,0.5),"",5)+C.svg;
   h+=popc(450,40,"BAWAH ZON",RED,"#fff",58,t1,t);[6,17,28].forEach((i,j)=>{if(t>=t1+0.2+j*0.25)h+=dot(C.X(i),C.Y(S1.l[i]),j===1?RED:MUTE,t1+0.2+j*0.25,t,j===1?14:9)});
   if(t>=t2)h+=ringS(C.X(17),C.Y(ZLO),40,RED)+popc(450,830,"HUJUNG WICK PALING RENDAH",RED,"#fff",44,t2,t);return h},
  (t,a,b)=>{const C=chart(S1,32,{a:0,b:33,H:620,y0:140,extra:[109,98.2]});const t1=S(I("Atas zon")),t2=S(I("tanda pada body"));let h=zone(C,ZLO,ZHI,GOLD,fade(t,t2+0.6,0.5),"",0.28)+lvl(C,ZLO,RED,1,"",4)+lvl(C,ZHI,CY,fade(t,t2,0.5),"",5)+C.svg;
   h+=popc(450,40,"ATAS ZON",CY,"#0F1B33",58,t1,t);if(t>=t2)h+=ringS(C.X(17),C.Y(ZHI),40,CY)+popc(450,830,"BODY PALING RENDAH",CY,"#0F1B33",48,t2,t);return h},
  (t,a,b)=>{const t1=S(I("Ekor yang")),t2=S(I("itu biasa")),t3=S(I("Belum tentu"));const k=22+prog(t,t1,t1+1.2,4);const C=chart(Q,k,{a:0,b:30,H:620,y0:140,extra:[107,96.5]});let h=zone(C,ZLO,ZHI,GOLD,1,"ZON",0.25)+C.svg;
   h+=popc(450,40,"EKOR CUCUK KELUAR ZON",GOLD,"#0F1B33",50,t1,t);if(k>24.9)h+=ringS(C.X(24),C.Y(98.6),45,CY);if(t>=t2)h+=popc(450,830,"ITU BIASA",CY,"#0F1B33",56,t2,t);if(t>=t3)h+=popc(C.X(24)+60,C.Y(97.6)+50,"BELUM TENTU PECAH",MUTE,"#0F1B33",36,t3,t);return h},
  (t,a,b)=>{const nl=S(I("Ni lima"));let h="";
   if(t<nl){const t1=S(I("Pecah sah"));const k=26+prog(t,t1,t1+2.2,4);const C=chart(Q,k,{a:0,b:30,H:620,y0:140,extra:[107,96.5]});h+=zone(C,ZLO,ZHI,GOLD,1,"ZON",0.25)+C.svg;
    h+=popc(450,40,"PECAH SAH = TUTUP DI LUAR",GOLD,"#0F1B33",48,a+0.1,t);if(k>28.95)h+=tick(C.X(28)+90,C.Y(97.4)+40,t1+1.7,t,0.8)+popc(450,830,"CANDLE TUTUP JELAS BAWAH ZON",RED,"#fff",42,t1+1.8,t)}
   else h+=mini(t,nl,"5 LANGKAH TANDA SUPPORT",["Support = zon, bukan garis","Bawah: wick paling rendah","Atas: body paling rendah","Ekor cucuk keluar: biasa","Pecah sah: tutup di luar zon"],GOLD,S(I("Save sekarang")));
   return h}
 ]};
