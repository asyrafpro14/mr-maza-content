//@pre VIDEO 29: 3 SEBAB RAMAI TRADER BLOW AKAUN (Grand Finale batch 1, #44)
// lengkung ekuiti (bukan harga): titik [x 0..1, y 0..1]
function eq(pts,x0,y0,w,h){return pts.map(([x,y])=>[x0+x*w,y0+(1-y)*h])}
function eqPts(n,f,seed){const r=[];for(let i=0;i<n;i++)r.push([i/(n-1),cl(f(i/(n-1))+(rnd(i*3.1+seed)-0.5)*0.03,0,1)]);return r}
function meter(x,y,w,v,col,lab){return `<rect x="${x}" y="${y}" width="${w}" height="54" rx="27" fill="rgba(255,255,255,.08)" stroke="rgba(255,255,255,.2)" stroke-width="3"/><rect x="${x+6}" y="${y+6}" width="${Math.max(0,(w-12)*v)}" height="42" rx="21" fill="${col}"/>`+(lab?txt(x,y-18,lab,MUTE,34,"start"):"")}
let N1,N2,N3,N4;
const V={stamp:"BLOW!",title:"3 SEBAB",sub:"Kenapa akaun blow:",pill:"3 SEBAB BLOW AKAUN",cta:true,seed:true,qfin:true,q:"KOMEN: 1 / 2 / 3",
 msgRe:/^Akaun tak blow/,m1:"AKAUN BLOW",m2:"BUKAN 1 TRADE",m3:"Ia blow sebab satu",m4:"TABIAT",msgTimes:()=>[S(iMsg),W(iMsg,4),S(iMsg+1),W(iMsg+1,4)],
 cheat:["Masuk tanpa stop loss: satu berita cukup habiskan akaun","Saiz posisi ikut emosi: yakin sangat, saiz besar","Tambah posisi bila rugi sebab harap harga patah balik","Elak: risiko kecil yang SAMA setiap trade, ditetapkan sebelum masuk","Elak: sampai had rugi harian, tutup chart. Esok masih ada"],
 groups:[{p:[0,1]}],red:[[0,3],[0,4],[1,4]],
 stampT:()=>W(1,2),
 init(){N1=seg([[30,0.05,.35],[3,-0.2,.3],[1,-7,.2],[12,-0.3,.4]],3);N2=seg([[20,-0.5,.4],[6,0.3,.3],[20,-0.55,.4]],5)},
 hits:()=>[W(0,3),W(1,2),S(I("Masuk tanpa")),S(I("Satu pergerakan")),S(I("Saiz posisi")),S(I("saiz besar")),S(I("rugi pun")),S(I("Tambah posisi")),S(I("Tetapkan")),S(I("tutup chart")),S(I("Esok"))],
 fl:()=>[[W(1,2),"#E0465A",.45],[S(I("Satu pergerakan")),"#E0465A",.35],[S(I("rugi pun")),"#E0465A",.3]],
 hook(t){const pts=eq(eqPts(60,x=>x<0.55?0.55+0.25*x:x<0.62?0.69-4*(x-0.55):Math.max(0.03,0.41-1.2*(x-0.62)),3),40,80,820,620);const q=cl(t/W(1,2));let h="";
  h+=`<line x1="40" x2="860" y1="700" y2="700" stroke="${MUTE}" stroke-width="3"/>`+txt(40,60,"BAKI AKAUN",MUTE,40,"start")+poly(pts,q>0.6?RED:GOLD,9,q);
  if(t>=W(1,2)){h+=popc(700,640,"0",RED,"#fff",70,W(1,2),t)+burst(pts[pts.length-1][0],pts[pts.length-1][1],W(1,2),t,24,RED,320,10,1)}
  if(t>=S(1))[0,1,2].forEach(j=>{h+=popc(200+j*240,780,String(j+1),RED,"#fff",60,S(1)+j*0.25,t)});return h},
 steps:[
  (t,a,b)=>{const D=N1,a1=E(I("Satu pergerakan"));const k=t<S(I("Satu pergerakan"))?prog(t,a,S(I("Satu pergerakan")),31):31+prog(t,S(I("Satu pergerakan")),a1,15);
   const C=chart(D,k,{a:0,b:46,H:560,y0:60});let h=C.svg;const ey=C.Y(D.c[24]);
   h+=`<line x1="${C.X(24)}" x2="900" y1="${ey}" y2="${ey}" stroke="${GOLD}" stroke-width="4" stroke-dasharray="12 8"/>`+popc(C.X(24),ey-60,"BUY",GOLD,"#0F1B33",46,a+0.3,t);
   if(t>=W(I("Masuk tanpa"),1))h+=popc(620,ey+120,"TIADA SL",RED,"#fff",56,W(I("Masuk tanpa"),1),t)+xk(820,ey+120,W(I("Masuk tanpa"),2),t,0.8);
   if(t>=S(I("Satu pergerakan")))h+=popc(450,40,"BERITA!",RED,"#fff",62,S(I("Satu pergerakan")),t)+burst(C.X(33),C.Y(D.c[33]),S(I("Satu pergerakan"))+0.3,t,20,RED,300,9,1);
   const v=t<S(I("Satu pergerakan"))?1:1-0.92*ease((t-S(I("Satu pergerakan"))-0.3)/1.2);h+=meter(60,720,780,v,v>0.4?GOLD:RED,"AKAUN");return h},
  (t,a,b)=>{let h="";const t1=S(I("Yakin")),t2=S(I("saiz besar")),t3=S(I("Bila salah")),t4=S(I("rugi pun"));
   h+=popc(450,30,"SAIZ IKUT EMOSI",CY,"#0F1B33",56,a+0.1,t);
   const sz=[0.2,0.25,0.22,t>=t2?0.95:0.3];sz.forEach((s,j)=>{const x=120+j*200,hh=lerp(60,520,s*fade(t,a+0.2+j*0.12,0.4));h+=`<rect x="${x}" y="${620-hh}" width="140" height="${hh}" rx="14" fill="${j===3?(t>=t2?RED:GOLD):GOLD}" opacity="${j===3?1:0.55}"/>`});
   h+=txt(120+70,670,"T1",MUTE,36)+txt(320+70,670,"T2",MUTE,36)+txt(520+70,670,"T3",MUTE,36)+txt(720+70,670,"T4",MUTE,36);
   if(t>=t1)h+=popc(790,130,"YAKIN!",GOLD,"#0F1B33",48,t1,t);if(t>=t2)h+=popc(450,760,"SAIZ BESAR",RED,"#fff",54,t2,t);
   if(t>=t4){const q=fade(t,t4,0.5);h+=`<g opacity="${q}"><rect x="40" y="200" width="820" height="420" fill="rgba(5,8,15,.82)" rx="24"/>${txt(450,390,"SALAH SEKALI",MUTE,64)}${txt(450,520,"RUGI BESAR",RED,120)}</g>`}return h},
  (t,a,b)=>{const D=N2,a1=E(I("sebab harap"));const k=prog(t,a,a1,46);const C=chart(D,k,{a:0,b:46,H:600,y0:80});let h=C.svg;
   const ent=[6,14,32,40];ent.forEach((i,j)=>{const at=Math.max(tAt(i,C,a,a1),j?S(I("Tambah posisi"))+j*0.3:a+0.2);if(t<at)return;const y=C.Y(D.c[i]);h+=`<line x1="${C.X(i)}" x2="900" y1="${y}" y2="${y}" stroke="${GOLD}" stroke-width="3" stroke-dasharray="8 8" opacity=".7"/>`+popc(C.X(i),y-46,j?"+"+j:"BUY",j?RED:GOLD,j?"#fff":"#0F1B33",38,at,t)});
   if(t>=S(I("sebab harap")))h+=popc(450,780,"HARAP PATAH BALIK...",MUTE,"#0F1B33",48,S(I("sebab harap")),t);return h},
  (t,a,b)=>{let h="";const t1=W(I("Tetapkan"),2),t2=S(I("sebelum masuk"));h+=popc(450,30,"RISIKO KECIL, SAMA",GOLD,"#0F1B33",56,a+0.1,t);
   for(let j=0;j<8;j++){const at=t1+j*0.1;if(t<at)continue;const x=70+j*100,q=back(cl((t-at)/0.3));h+=`<g transform="translate(${x+40} 470) scale(1 ${q})"><rect x="-34" y="-110" width="68" height="110" rx="10" fill="${GOLD}"/></g>`}
   h+=`<line x1="50" x2="850" y1="${470-110}" y2="${470-110}" stroke="${CY}" stroke-width="4" stroke-dasharray="12 8" opacity="${fade(t,t1+0.8)}"/>`+txt(850,470-130,"SAMA SETIAP TRADE",CY,36,"end",fade(t,t1+0.8));
   if(t>=t2)h+=popc(450,640,"DITETAPKAN SEBELUM MASUK",GOLD,"#0F1B33",48,t2,t)+tick(450,760,t2+0.3,t);return h},
  (t,a,b)=>{let h="";const pts=eq(eqPts(40,x=>0.85-0.55*x,9),60,100,780,480);const lim=100+(1-0.4)*480,t1=S(I("Bila sampai")),t2=S(I("tutup chart")),t3=S(I("Esok"));
   h+=`<line x1="40" x2="860" y1="${lim}" y2="${lim}" stroke="${RED}" stroke-width="6" stroke-dasharray="16 10"/>`+txt(860,lim+46,"HAD RUGI HARIAN",RED,38,"end");
   const q=t<t1?0:cl((t-t1)/(t2-t1));const cut=pts.filter(p=>p[1]<=lim+2);h+=poly(cut.length>1?cut:pts.slice(0,2),GOLD,8,q);
   if(t>=t2){const d=fade(t,t2,0.4);h+=`<rect x="-200" y="-500" width="1300" height="1900" fill="#05080F" opacity="${0.85*d}"/>`+popc(450,330,"TUTUP CHART",RED,"#fff",80,t2,t)}
   if(t>=t3)h+=popc(450,520,"ESOK MASIH ADA",GOLD,"#0F1B33",64,t3,t);return h}
 ]};
