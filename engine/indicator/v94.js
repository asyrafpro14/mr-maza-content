function setC(D,i,o,c,h,l){D.o[i]=o;D.c[i]=c;D.h[i]=h;D.l[i]=l;if(i+1<D.n)D.o[i+1]=c}
function mk(pts,seed,z=0.3){const c=[];let k=0;const n=pts[pts.length-1][0]+1;for(let i=0;i<n;i++){while(k<pts.length-2&&i>pts[k+1][0])k++;const [i0,v0]=pts[k],[i1,v1]=pts[k+1];c.push(lerp(v0,v1,cl((i-i0)/((i1-i0)||1)))+(rnd(i*5.1+seed)-0.5)*2*z)}return ohlc(c,seed)}
function lvl(C,v,col,q,lab,w=5){if(q<=0)return"";const y=C.Y(v);return `<line x1="0" x2="${900*q}" y1="${y}" y2="${y}" stroke="${col}" stroke-width="${w}" stroke-dasharray="14 10"/>`+(lab?txt(10,y-14,lab,col,34,"start",q):"")}
function zone(C,lo,hi,col,q,lab,op=0.22){if(q<=0)return"";const y1=C.Y(hi),y2=C.Y(lo);return `<rect x="0" y="${y1}" width="${900*q}" height="${y2-y1}" fill="${col}" opacity="${op}"/><line x1="0" x2="${900*q}" y1="${y1}" y2="${y1}" stroke="${col}" stroke-width="3"/><line x1="0" x2="${900*q}" y1="${y2}" y2="${y2}" stroke="${col}" stroke-width="3"/>`+(lab?txt(14,y1-14,lab,col,34,"start",q):"")}
// kad checklist yang boleh di-screenshot, muncul masa suara sebut "Save sekarang" / "Screenshot"
function mini(t,t0,title,lines,col=GOLD,saveT){if(t<t0)return"";const q=back(Math.min(1,(t-t0)/0.35));const h=150+lines.length*112;let g=`<g transform="translate(450 ${60+h/2}) scale(${q}) translate(-450 ${-(60+h/2)})"><rect x="10" y="60" width="880" height="${h}" rx="30" fill="rgba(5,8,15,.95)" stroke="${col}" stroke-width="6"/>`+txt(450,140,title,col,56);
 lines.forEach((s,i)=>{const y=232+i*112,ti=t0+0.25+i*0.12;if(t<ti)return;g+=`<circle cx="72" cy="${y-14}" r="32" fill="${col}"/>`+txt(72,y,String(i+1),"#0F1B33",40)+txt(122,y,s,INK,37,"start")});
 return g+`</g>`+popc(450,60+h+66,"SAVE SEKARANG",RED,"#fff",54,saveT??t0+0.9,t)}
function ringS(x,y,r,col,w=8){return `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${col}" stroke-width="${w}" filter="url(#gw)"/>`}
//@pre VIDEO 94: SHOOTING STAR (batch 7, Siri Candle 4/5, brief #3)
let U,D,R;const RLO=112.4,RHI=113.4;
const V={full0:true,series:"Siri Candle 4/5",stamp:`<span style="font-size:130px;white-space:nowrap">TENGOK LOKASI!</span>`,title:"SHOOTING<br>STAR",sub:"Cara betul baca",pill:"SHOOTING STAR CARA BETUL",cta:true,seed:true,q:"KOMEN: SIGNAL / BUKAN",
 get finIdx(){return I("Shooting star di tengah")},msgRe:/^Candle bukan/,m1:"CANDLE",m3:"Cuma pengesahan pada",m4:"STORY CHART",
 msgTimes:()=>[S(I("Candle bukan")),W(I("Candle bukan"),1),S(I("Ia cuma")),W(I("Ia cuma"),4)],
 cheat:["Ekor atas sekurang-kurangnya 2x body, ekor bawah pendek","Lokasi: lepas harga naik, di kawasan resistance","Bentuk sama lepas harga turun: inverted hammer","Di tengah range: cuma candle biasa","Pengesahan: candle seterusnya tutup bawah low dia"],
 groups:[{p:[0]}],red:[[0,1],[0,2],[0,4]],
 stampT:()=>S(1),
 init(){U=mk([[0,100],[8,105],[12,103.5],[24,110],[25,110],[29,110]],12,0.25);setC(U,24,110,109.7,113.1,109.5);setC(U,25,109.7,108.3,109.9,108.1);setC(U,26,108.3,107.6,108.6,107.2);setC(U,27,107.6,107.9,108.2,107.3);setC(U,28,107.9,107.2,108.1,106.9);
  D=mk([[0,112],[10,106],[14,107.5],[24,101],[27,101]],13,0.25);setC(D,24,101,101.3,103.6,100.9);
  R=mk([[0,104],[5,107.2],[10,103.5],[15,107.1],[20,103.6],[23,105.2],[27,105]],14,0.2);setC(R,23,105.2,104.95,106.7,104.85)},
 hits:()=>[S(1),S(I("Ekor atas")),S(I("sekurang")),S(I("di kawasan")),S(I("itu bukan")),S(I("Namanya")),S(I("ia cuma")),S(I("Candle seterusnya")),S(I("Save sekarang"))],
 fl:()=>[[S(1),"#E0465A",.4],[S(I("itu bukan")),"#E0465A",.3],[S(I("Ni lima")),"#E7CE7C",.25]],
 hook(t){const C=chart(U,21,{a:4,b:30,H:640,y0:60,extra:[114,99.5]});let h=zone(C,RLO,RHI,RED,1,"RESISTANCE",0.16)+C.svg;
  const x=C.X(24);h+=ringS(x,C.Y(111.3),80,GOLD)+chip(x-130,C.Y(113.1)-80,"SHOOTING STAR! SELL?",GOLD,"#0F1B33",40);
  if(t>=S(1))h+=popc(450,800,"DIA MUNCUL KAT MANA?",CY,"#0F1B33",48,S(1)+0.2,t);return h},
 steps:[
  (t,a,b)=>{const Y=v=>900-v*9.2;let h=popc(450,40,"ANATOMI SHOOTING STAR",GOLD,"#0F1B33",54,a+0.1,t);
   h+=bigC(450,38,32,72,30.5,Y,170,RED);const t1=S(I("Ekor atas panjang")),t2=S(I("sekurang")),t3=S(I("Ekor bawah"));
   if(t>=t1)h+=popc(700,Y(35),"BODY KECIL",RED,"#fff",40,t1,t);
   if(t>=t2){h+=`<line x1="290" x2="290" y1="${Y(72)}" y2="${Y(38)}" stroke="${CY}" stroke-width="8" stroke-linecap="round"/>`+popc(200,Y(55),"EKOR ≥ 2X BODY",CY,"#0F1B33",38,t2,t)}
   if(t>=t3)h+=popc(230,Y(26),"EKOR BAWAH PENDEK",MUTE,"#0F1B33",38,t3,t);return h},
  (t,a,b)=>{const C=chart(U,21,{a:4,b:30,H:620,y0:140,extra:[114,99.5]});const t1=S(I("Ia hanya")),t2=S(I("di kawasan"));let h=zone(C,RLO,RHI,RED,fade(t,t2,0.5),"RESISTANCE",0.18)+C.svg;
   h+=popc(450,40,"LOKASI > BENTUK",GOLD,"#0F1B33",58,a+0.1,t);if(t>=t1)h+=arrow(C.X(14),C.Y(104),-1,C.Y(104)-C.Y(109.5),GOLD,fade(t,t1,0.5),9)+popc(C.X(14),C.Y(103.2)+30,"LEPAS HARGA NAIK",GOLD,"#0F1B33",38,t1,t);
   if(t>=t2)h+=ringS(C.X(24),C.Y(111.3),75,GOLD)+popc(450,830,"SHOOTING STAR DI RESISTANCE",GOLD,"#0F1B33",44,t2+0.2,t);return h},
  (t,a,b)=>{const C=chart(D,21,{a:4,b:27,H:620,y0:140,extra:[113,100]});const t1=S(I("Bentuk sama")),t2=S(I("itu bukan")),t3=S(I("Namanya"));let h=C.svg;
   h+=popc(450,40,"BENTUK SAMA, LEPAS TURUN",GOLD,"#0F1B33",48,t1,t);h+=ringS(C.X(24),C.Y(102.2),70,t>=t3?GOLD:CY);
   if(t>=t2&&t<t3)h+=popc(450,830,"BUKAN SHOOTING STAR",RED,"#fff",50,t2,t)+xk(C.X(24)+110,C.Y(103.6)-50,t2+0.1,t,0.7);
   if(t>=t3)h+=popc(450,830,"INVERTED HAMMER",GOLD,"#0F1B33",56,t3,t);return h},
  (t,a,b)=>{const C=chart(R,24,{a:0,b:27,H:620,y0:140,extra:[108,102.8]});let h=lvl(C,107.3,MUTE,1,"ATAS RANGE",4)+lvl(C,103.5,MUTE,1,"BAWAH RANGE",4)+C.svg;
   const t1=S(I("Di tengah")),t2=S(I("ia cuma"));h+=popc(450,40,"DI TENGAH RANGE",GOLD,"#0F1B33",54,t1,t);
   h+=ringS(C.X(23),C.Y(105.7),70,CY);if(t>=t2)h+=popc(450,830,"CUMA CANDLE BIASA",MUTE,"#0F1B33",52,t2,t);return h},
  (t,a,b)=>{const nl=S(I("Ni lima"));let h="";
   if(t<nl){const t1=S(I("Candle seterusnya"));const k=13+prog(t,t1,t1+1.6,1);const C=chart(U,k,{a:12,b:30,H:620,y0:140,extra:[114,104]});
    h+=`<line x1="${C.X(21)}" x2="900" y1="${C.Y(109.5)}" y2="${C.Y(109.5)}" stroke="${CY}" stroke-width="4" stroke-dasharray="10 8"/>`+zone(C,RLO,RHI,RED,1,"",0.14)+C.svg;
    h+=popc(450,40,"TUNGGU PENGESAHAN",GOLD,"#0F1B33",56,a+0.1,t)+popc(C.X(19),C.Y(109.5)+40,"LOW SHOOTING STAR",CY,"#0F1B33",32,a+0.4,t);
    if(k>13.95)h+=tick(C.X(25)+80,C.Y(108.2)+60,t1+1.6,t,0.8)+popc(450,830,"TUTUP BAWAH LOW DIA",GOLD,"#0F1B33",48,t1+1.7,t)}
   else h+=mini(t,nl,"5 LANGKAH SHOOTING STAR",["Ekor atas ≥ 2x body","Lepas naik, di resistance","Lepas turun = inverted hammer","Tengah range: candle biasa","Tunggu tutup bawah low"],GOLD,S(I("Save sekarang")));
   return h}
 ]};
