function setC(D,i,o,c,h,l){D.o[i]=o;D.c[i]=c;D.h[i]=h;D.l[i]=l;if(i+1<D.n)D.o[i+1]=c}
function mk(pts,seed,z=0.3){const c=[];let k=0;const n=pts[pts.length-1][0]+1;for(let i=0;i<n;i++){while(k<pts.length-2&&i>pts[k+1][0])k++;const [i0,v0]=pts[k],[i1,v1]=pts[k+1];c.push(lerp(v0,v1,cl((i-i0)/((i1-i0)||1)))+(rnd(i*5.1+seed)-0.5)*2*z)}return ohlc(c,seed)}
function lvl(C,v,col,q,lab,w=5){if(q<=0)return"";const y=C.Y(v);return `<line x1="0" x2="${900*q}" y1="${y}" y2="${y}" stroke="${col}" stroke-width="${w}" stroke-dasharray="14 10"/>`+(lab?txt(10,y-14,lab,col,34,"start",q):"")}
function zone(C,lo,hi,col,q,lab,op=0.22){if(q<=0)return"";const y1=C.Y(hi),y2=C.Y(lo);return `<rect x="0" y="${y1}" width="${900*q}" height="${y2-y1}" fill="${col}" opacity="${op}"/><line x1="0" x2="${900*q}" y1="${y1}" y2="${y1}" stroke="${col}" stroke-width="3"/><line x1="0" x2="${900*q}" y1="${y2}" y2="${y2}" stroke="${col}" stroke-width="3"/>`+(lab?txt(14,y1-14,lab,col,34,"start",q):"")}
// kad checklist yang boleh di-screenshot, muncul masa suara sebut "Save sekarang" / "Screenshot"
function mini(t,t0,title,lines,col=GOLD,saveT){if(t<t0)return"";const q=back(Math.min(1,(t-t0)/0.35));const h=150+lines.length*112;let g=`<g transform="translate(450 ${60+h/2}) scale(${q}) translate(-450 ${-(60+h/2)})"><rect x="10" y="60" width="880" height="${h}" rx="30" fill="rgba(5,8,15,.95)" stroke="${col}" stroke-width="6"/>`+txt(450,140,title,col,56);
 lines.forEach((s,i)=>{const y=232+i*112,ti=t0+0.25+i*0.12;if(t<ti)return;g+=`<circle cx="72" cy="${y-14}" r="32" fill="${col}"/>`+txt(72,y,String(i+1),"#0F1B33",40)+txt(122,y,s,INK,37,"start")});
 return g+`</g>`+popc(450,60+h+66,"SAVE SEKARANG",RED,"#fff",54,saveT??t0+0.9,t)}
//@pre VIDEO 87: SENTUHAN KEEMPAT (batch 6, brief #7)
let H;const R=105,TC=[6,14,22,30];
function gauge(t,t0,n){if(t<t0)return"";const v=[100,70,45,20][Math.min(3,n)],x=780,y=170,h=420,q=fade(t,t0,0.4);let g=`<g opacity="${q}"><rect x="${x}" y="${y}" width="80" height="${h}" rx="14" fill="none" stroke="${MUTE}" stroke-width="4"/><rect x="${x+6}" y="${y+h-6-(h-12)*v/100}" width="68" height="${(h-12)*v/100}" rx="10" fill="${v>40?GOLD:RED}"/>`+txt(x+40,y-20,"ORDER",INK,32)+txt(x+40,y+h+50,v+"%",v>40?GOLD:RED,44)+`</g>`;return g}
const V={stamp:`<span style="font-size:150px;white-space:nowrap">PECAH!</span>`,title:"LEVEL DIUJI<br>BERKALI-KALI",sub:"Cara betul baca",pill:"LEVEL DIUJI CARA BETUL",cta:true,seed:true,q:"KOMEN: KUAT / LEMAH",
 get finIdx(){return I("Level yang kerap")},msgRe:/^Level bukan/,m1:"LEVEL",m3:"Cuma tempat untuk baca",m4:"STORY CHART",
 msgTimes:()=>[S(I("Level bukan")),W(I("Level bukan"),1),S(I("Ia cuma")),W(I("Ia cuma"),4)],
 cheat:["Setiap sentuhan, sebahagian order di level habis","Lantunan makin kecil = level makin lemah","Low makin naik menghimpit = tekanan nak pecah","Sentuhan 1 dan 2 biasanya lebih bersih dari ke-4","Tak semestinya pecah: bersedia lantun ATAU pecah"],
 groups:[{p:[0,1],until:2},{p:[2]}],red:[[0,4],[1,2],[2,6]],
 stampT:()=>W(2,6),
 init(){H=mk([[0,96],[6,105],[10,99],[14,105],[18,101],[22,105],[25,102.8],[30,105],[32,104.2]],4,0.2);
  TC.forEach(i=>{H.h[i]=R+0.15;H.c[i]=Math.min(H.c[i],R-0.2)});
  {const o=H.c[32];setC(H,33,o,105.9,106.1,o-0.1)}setC(H,34,105.9,107,107.3,105.6);setC(H,35,107,107.9,108.2,106.8)},
 hits:()=>[S(1),W(2,6),S(I("Setiap kali")),S(I("sebahagian")),S(I("Tengok tolakan")),S(I("level makin")),S(I("Tengok low")),S(I("tekanan")),S(I("Sentuhan pertama")),S(I("lantun atau")),S(I("Save sekarang"))],
 fl:()=>[[W(2,6),"#E0465A",.4],[S(I("level makin")),"#E0465A",.25],[S(I("Ni checklist")),"#E7CE7C",.25]],
 hook(t){const e=W(2,6);const k=prog(t,0,e,36);const C=chart(H,k,{a:0,b:36,H:680,y0:60,extra:[109,95]});let h=lvl(C,R,RED,fade(t,0.1,0.4),"RESISTANCE",5)+C.svg;
  TC.forEach((i,j)=>{if(k>i+0.5)h+=popc(C.X(i),C.Y(R)-60,String(j+1),j<3?GOLD:RED,j<3?"#0F1B33":"#fff",40,tAt(i,C,0,e),t)});
  const tb=tAt(33,C,0,e);if(k>33.5)h+=burst(C.X(33),C.Y(R),tb,t,18,RED,300,9,0.8)+arrow(C.X(35)+20,C.Y(106),-1,150,GOLD,fade(t,tb,0.4),9);
  return h},
 steps:[
  (t,a,b)=>{const t1=S(I("Setiap kali")),t2=S(I("sebahagian"));const k=prog(t,a,t2+2,31);const C=chart(H,k,{a:0,b:36,H:620,y0:140,extra:[109,95]});let h=lvl(C,R,RED,1,"RESISTANCE",5)+C.svg;
   let n=-1;TC.forEach((i,j)=>{if(k>i+0.5){n=j;h+=ring(C.X(i),C.Y(R),tAt(i,C,a,t2+2),t,GOLD,80,0.5,7)}});
   h+=gauge(t,t1,Math.max(0,n));h+=popc(450,40,"SETIAP SENTUHAN",GOLD,"#0F1B33",56,t1,t);if(t>=t2)h+=popc(400,830,"ORDER MAKIN HABIS",RED,"#fff",48,t2,t);return h},
  (t,a,b)=>{const C=chart(H,31,{a:0,b:36,H:620,y0:140,extra:[109,95]});let h=lvl(C,R,RED,1,"RESISTANCE",5)+C.svg;const t1=S(I("Tengok tolakan")),t2=S(I("Kalau setiap")),t3=S(I("level makin"));
   const lo=[loIdx(H,7,13),loIdx(H,15,21),loIdx(H,23,29)],lab=["BESAR","SEDANG","KECIL"];
   lo.forEach((i,j)=>{const tj=t2+j*0.6;if(t<tj)return;const y1=C.Y(R),y2=C.Y(H.l[i]),q=ease(cl((t-tj)/0.4));h+=`<line x1="${C.X(i)}" x2="${C.X(i)}" y1="${y1}" y2="${lerp(y1,y2,q)}" stroke="${j<2?GOLD:RED}" stroke-width="9" stroke-linecap="round" filter="url(#gw)"/>`+popc(C.X(i),y2+50,lab[j],j<2?GOLD:RED,j<2?"#0F1B33":"#fff",32,tj+0.3,t)});
   h+=popc(450,40,"TENGOK TOLAKAN",GOLD,"#0F1B33",58,t1,t);if(t>=t3)h+=popc(450,860,"LEVEL MAKIN LEMAH",RED,"#fff",50,t3,t);return h},
  (t,a,b)=>{const C=chart(H,31,{a:0,b:36,H:620,y0:140,extra:[109,95]});let h=lvl(C,R,RED,1,"RESISTANCE",5)+C.svg;const t1=S(I("Tengok low")),t2=S(I("Kalau low")),t3=S(I("tekanan"));
   const l1=loIdx(H,7,13),l3=loIdx(H,23,29);h+=tline(C,H,l1,H.l[l1],l3,H.l[l3],CY,t2,t,7,6,0.8);[l1,loIdx(H,15,21),l3].forEach((i,j)=>{h+=dot(C.X(i),C.Y(H.l[i]),CY,t2+0.2+j*0.3,t,11)});
   h+=popc(450,40,"LOW MAKIN NAIK",CY,"#0F1B33",58,t1,t);if(t>=t3)h+=popc(450,830,"TEKANAN NAK PECAH",RED,"#fff",50,t3,t);return h},
  (t,a,b)=>{const C=chart(H,31,{a:0,b:36,H:620,y0:140,extra:[109,95]});let h=lvl(C,R,RED,1,"RESISTANCE",5)+C.svg;const t1=S(I("Sentuhan pertama")),tk=W(I("Sentuhan pertama"),9);
   h+=tick(C.X(TC[0]),C.Y(R)-80,t1+0.4,t,0.6)+tick(C.X(TC[1]),C.Y(R)-80,t1+0.9,t,0.6);if(t>=tk)h+=popc(C.X(TC[3]),C.Y(R)-80,"?",RED,"#fff",48,tk,t);
   h+=popc(450,40,"SENTUHAN 1 & 2 LEBIH BERSIH",GOLD,"#0F1B33",46,t1,t);if(t>=tk)h+=popc(450,830,"KE-4 MAKIN RAPUH",RED,"#fff",48,tk+0.2,t);return h},
  (t,a,b)=>{const nl=S(I("Ni checklist"));let h="";
   if(t<nl){const C=chart(H,31,{a:0,b:36,H:600,y0:150,extra:[109,95]});h+=lvl(C,R,RED,1,"RESISTANCE",5)+C.svg;const t1=S(I("Level lama")),t3=S(I("bersedia")),t4=S(I("lantun atau"));
    h+=popc(450,40,"TAK SEMESTINYA PECAH",CY,"#0F1B33",52,t1,t);const x=C.X(30)+70,y=C.Y(R);
    if(t>=t3){h+=arrow(x,y-10,-1,150,GOLD,fade(t,t3,0.4),9)+arrow(x+90,y+10,1,150,RED,fade(t,t3+0.2,0.4),9)}
    if(t>=t4)h+=popc(x-150,y-150,"PECAH",GOLD,"#0F1B33",40,t4+0.5,t)+popc(x-150,y+170,"LANTUN",RED,"#fff",40,t4,t)+popc(450,830,"BERSEDIA DUA KEMUNGKINAN",GOLD,"#0F1B33",44,t3,t)}
   else h+=mini(t,nl,"5 TANDA LEVEL LEMAH",["Setiap sentuhan, order habis","Lantunan makin kecil","Low makin naik menghimpit","Sentuhan ke-4 kurang bersih","Bersedia: lantun ATAU pecah"],GOLD,S(I("Save sekarang")));
   return h}
 ]};
