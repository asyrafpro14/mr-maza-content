function setC(D,i,o,c,h,l){D.o[i]=o;D.c[i]=c;D.h[i]=h;D.l[i]=l;if(i+1<D.n)D.o[i+1]=c}
function mk(pts,seed,z=0.3){const c=[];let k=0;const n=pts[pts.length-1][0]+1;for(let i=0;i<n;i++){while(k<pts.length-2&&i>pts[k+1][0])k++;const [i0,v0]=pts[k],[i1,v1]=pts[k+1];c.push(lerp(v0,v1,cl((i-i0)/((i1-i0)||1)))+(rnd(i*5.1+seed)-0.5)*2*z)}return ohlc(c,seed)}
function lvl(C,v,col,q,lab,w=5){if(q<=0)return"";const y=C.Y(v);return `<line x1="0" x2="${900*q}" y1="${y}" y2="${y}" stroke="${col}" stroke-width="${w}" stroke-dasharray="14 10"/>`+(lab?txt(10,y-14,lab,col,34,"start",q):"")}
function zone(C,lo,hi,col,q,lab,op=0.22){if(q<=0)return"";const y1=C.Y(hi),y2=C.Y(lo);return `<rect x="0" y="${y1}" width="${900*q}" height="${y2-y1}" fill="${col}" opacity="${op}"/><line x1="0" x2="${900*q}" y1="${y1}" y2="${y1}" stroke="${col}" stroke-width="3"/><line x1="0" x2="${900*q}" y1="${y2}" y2="${y2}" stroke="${col}" stroke-width="3"/>`+(lab?txt(14,y1-14,lab,col,34,"start",q):"")}
// kad checklist yang boleh di-screenshot, muncul masa suara sebut "Save sekarang" / "Screenshot"
function mini(t,t0,title,lines,col=GOLD,saveT){if(t<t0)return"";const q=back(Math.min(1,(t-t0)/0.35));const h=150+lines.length*112;let g=`<g transform="translate(450 ${60+h/2}) scale(${q}) translate(-450 ${-(60+h/2)})"><rect x="10" y="60" width="880" height="${h}" rx="30" fill="rgba(5,8,15,.95)" stroke="${col}" stroke-width="6"/>`+txt(450,140,title,col,56);
 lines.forEach((s,i)=>{const y=232+i*112,ti=t0+0.25+i*0.12;if(t<ti)return;g+=`<circle cx="72" cy="${y-14}" r="32" fill="${col}"/>`+txt(72,y,String(i+1),"#0F1B33",40)+txt(122,y,s,INK,37,"start")});
 return g+`</g>`+popc(450,60+h+66,"SAVE SEKARANG",RED,"#fff",54,saveT??t0+0.9,t)}
// cincin statik (untuk frame 0 penuh)
function ringS(x,y,r,col,w=8){return `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${col}" stroke-width="${w}" filter="url(#gw)"/>`}
//@pre VIDEO 92: HAMMER (batch 7, Siri Candle 2/5, brief #1)
let H,R;const SUPLO=98.4,SUPHI=99.5;
const V={full0:true,series:"Siri Candle 2/5",stamp:`<span style="font-size:130px;white-space:nowrap">TAK SEMESTINYA!</span>`,title:"HAMMER",sub:"Cara betul baca",pill:"HAMMER CARA BETUL",cta:true,seed:true,q:"KOMEN: TERUS / TUNGGU",
 get finIdx(){return I("Nampak hammer,")},msgRe:/^Candle bukan/,m1:"CANDLE",m3:"Cuma pengesahan pada",m4:"STORY CHART",
 msgTimes:()=>[S(I("Candle bukan")),W(I("Candle bukan"),1),S(I("Ia cuma")),W(I("Ia cuma"),4)],
 cheat:["Ekor bawah sekurang-kurangnya 2x body, ekor atas pendek","Lokasi: lepas harga turun, di kawasan support","Hammer di tengah range: tiada cerita, abaikan","Warna body tak penting, ekor tunjuk tolakan","Pengesahan: candle seterusnya tutup atas body"],
 groups:[{p:[0]}],red:[[0,1],[0,3]],
 stampT:()=>S(1),
 init(){H=mk([[0,110],[7,106.5],[12,108],[24,101.2],[25,101.2]],4,0.25);
  setC(H,25,101.2,101.6,101.75,98.7);setC(H,26,101.6,103.1,103.3,101.4);setC(H,27,103.1,103.9,104.3,102.8);setC(H,28,103.9,104.3,104.7,103.6);setC(H,29,104.3,104.8,105,104);
  R=mk([[0,104],[5,107.3],[10,103.4],[15,107.2],[20,103.6],[23,105.2],[27,105]],6,0.2);setC(R,23,105.1,105.4,105.5,103.9)},
 hits:()=>[S(1),S(I("Ekor bawah")),S(I("sekurang")),S(I("Lokasi")),S(I("di kawasan")),S(I("Abaikan")),S(I("Warna")),S(I("ekor panjang")),S(I("Candle seterusnya")),S(I("Save sekarang"))],
 fl:()=>[[S(1),"#E0465A",.4],[S(I("Abaikan")),"#E0465A",.3],[S(I("Ni lima")),"#E7CE7C",.25]],
 hook(t){const C=chart(H,22,{a:4,b:30,H:640,y0:60,extra:[111,97.6]});let h=zone(C,SUPLO,SUPHI,GOLD,1,"SUPPORT",0.18)+C.svg;
  const x=C.X(25),y=C.Y(100.2);h+=ringS(x,y,80,GOLD);h+=chip(x-60,C.Y(101.75)-150,"HAMMER! BUY?",GOLD,"#0F1B33",46);
  if(t>=S(1))h+=xk(x+130,C.Y(101.75)-150,S(1)+0.1,t,0.8);return h},
 steps:[
  (t,a,b)=>{const Y=v=>900-v*9.2;let h=popc(450,40,"ANATOMI HAMMER",GOLD,"#0F1B33",58,a+0.1,t);
   h+=bigC(450,62,68,69.5,28,Y,170,GOLD);const t1=S(I("Ekor bawah")),t2=S(I("sekurang")),t3=S(I("Ekor atas"));
   if(t>=t1)h+=popc(700,Y(65),"BODY KECIL",GOLD,"#0F1B33",40,t1,t);
   if(t>=t2){h+=`<line x1="290" x2="290" y1="${Y(62)}" y2="${Y(28)}" stroke="${CY}" stroke-width="8" stroke-linecap="round"/>`+popc(200,Y(45),"EKOR ≥ 2X BODY",CY,"#0F1B33",38,t2,t)}
   if(t>=t3)h+=popc(230,Y(74),"EKOR ATAS PENDEK",MUTE,"#0F1B33",38,t3,t);return h},
  (t,a,b)=>{const C=chart(H,22,{a:4,b:30,H:620,y0:140,extra:[111,97.6]});const t1=S(I("Hammer hanya")),t2=S(I("di kawasan"));let h=zone(C,SUPLO,SUPHI,GOLD,fade(t,t2,0.5),"SUPPORT",0.2)+C.svg;
   h+=popc(450,40,"LOKASI > BENTUK",GOLD,"#0F1B33",58,a+0.1,t);if(t>=t1)h+=arrow(C.X(13),C.Y(108.5),1,C.Y(102)-C.Y(108.5),RED,fade(t,t1,0.5),9)+popc(C.X(13)+40,C.Y(109.5)-30,"LEPAS HARGA TURUN",RED,"#fff",38,t1,t);
   if(t>=t2)h+=ringS(C.X(25),C.Y(100.2),80,GOLD)+popc(450,830,"HAMMER DI SUPPORT",GOLD,"#0F1B33",48,t2+0.2,t);return h},
  (t,a,b)=>{const C=chart(R,24,{a:0,b:27,H:620,y0:140,extra:[108,102.8]});let h=lvl(C,107.3,MUTE,1,"ATAS RANGE",4)+lvl(C,103.5,MUTE,1,"BAWAH RANGE",4)+C.svg;
   const t1=S(I("Hammer di tengah")),t2=S(I("tiada cerita")),t3=S(I("Abaikan"));h+=popc(450,40,"HAMMER DI TENGAH RANGE",GOLD,"#0F1B33",50,t1,t);
   if(t>=t1)h+=ringS(C.X(23),C.Y(104.7),70,CY);if(t>=t2)h+=popc(450,830,"TIADA CERITA",RED,"#fff",56,t2,t);if(t>=t3)h+=xk(C.X(23)+120,C.Y(105.5)-60,t3,t,0.8);return h},
  (t,a,b)=>{const Y=v=>860-v*8.6;const t1=S(I("Warna")),t2=S(I("ekor panjang"));let h=popc(450,40,"WARNA TAK PENTING",GOLD,"#0F1B33",56,t1,t);
   h+=bigC(270,60,66,67.5,30,Y,140,GOLD)+bigC(630,66,60,67.5,30,Y,140,RED);h+=popc(270,Y(76),"HIJAU",GOLD,"#0F1B33",40,t1+0.2,t)+popc(630,Y(76),"MERAH",RED,"#fff",40,t1+0.4,t);
   if(t>=t2){h+=arrow(270,Y(20),-1,90,CY,fade(t,t2,0.4),9)+arrow(630,Y(20),-1,90,CY,fade(t,t2,0.4),9)+popc(450,830,"DITOLAK DARI BAWAH",CY,"#0F1B33",48,t2+0.2,t)}return h},
  (t,a,b)=>{const nl=S(I("Ni lima"));let h="";
   if(t<nl){const t1=S(I("Candle seterusnya"));const k=22+prog(t,t1,t1+1.6,1);const C=chart(H,k,{a:4,b:30,H:620,y0:140,extra:[111,97.6]});
    h+=`<line x1="${C.X(23)}" x2="900" y1="${C.Y(101.6)}" y2="${C.Y(101.6)}" stroke="${CY}" stroke-width="4" stroke-dasharray="10 8"/>`+zone(C,SUPLO,SUPHI,GOLD,1,"",0.15)+C.svg;
    h+=popc(450,40,"TUNGGU PENGESAHAN",GOLD,"#0F1B33",56,a+0.1,t)+popc(C.X(22),C.Y(101.6)-30,"BODY HAMMER",CY,"#0F1B33",34,a+0.4,t);
    if(k>22.95)h+=tick(C.X(26)+80,C.Y(103.3)-50,t1+1.6,t,0.8)+popc(450,830,"TUTUP ATAS BODY HAMMER",GOLD,"#0F1B33",46,t1+1.7,t)}
   else h+=mini(t,nl,"5 LANGKAH HAMMER SAH",["Ekor bawah ≥ 2x body","Lepas turun, di support","Tengah range: abaikan","Warna tak penting","Tunggu tutup atas body"],GOLD,S(I("Save sekarang")));
   return h}
 ]};
