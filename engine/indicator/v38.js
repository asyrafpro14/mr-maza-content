//@pre VIDEO 38: DOJI (Grand Finale batch 2, #23)
function setC(D,i,o,c,h,l){D.o[i]=o;D.c[i]=c;D.h[i]=h;D.l[i]=l;if(i+1<D.n)D.o[i+1]=c}
function mk(pts,seed,z=0.35){const c=[];let k=0;const n=pts[pts.length-1][0]+1;for(let i=0;i<n;i++){while(k<pts.length-2&&i>pts[k+1][0])k++;const [i0,v0]=pts[k],[i1,v1]=pts[k+1];c.push(lerp(v0,v1,cl((i-i0)/((i1-i0)||1)))+(rnd(i*5.1+seed)-0.5)*2*z)}return ohlc(c,seed)}
// pasang doji di i: buka ~ tutup, ekor atas wu, ekor bawah wd
function dj(D,i,wu=1.2,wd=1.2){const o=D.c[i-1],c=o+0.04;setC(D,i,o,c,Math.max(o,c)+wu,Math.min(o,c)-wd)}
// sambung siri dari i dengan langkah tetap
function run(D,i0,i1,step,z=0.5,seed=1){for(let i=i0;i<=i1&&i<D.n;i++){const o=D.c[i-1],v=o+step+(rnd(i*3.3+seed)-0.5)*z;setC(D,i,o,v,Math.max(o,v)+0.25+0.3*rnd(i+seed),Math.min(o,v)-0.25-0.3*rnd(i*2+seed))}}
function ring2(C,D,i,col,t0,t){if(t<t0)return"";const y=C.Y((D.h[i]+D.l[i])/2),r=Math.max(40,(C.Y(D.l[i])-C.Y(D.h[i]))/2+18);return ring(C.X(i),y,t0,t,col,110,0.6,10)+`<ellipse cx="${C.X(i)}" cy="${y}" rx="${C.cw*0.9}" ry="${r}" fill="none" stroke="${col}" stroke-width="5" opacity="${fade(t,t0,0.3)}"/>`}
let H,Rg,Zn,Cf;
const V={stamp:`<span style="font-size:140px;white-space:nowrap">BELUM TENTU!</span>`,title:"DOJI",sub:"Cara betul baca",pill:"DOJI CARA BETUL",cta:true,seed:true,qfin:true,q:"KOMEN: YA / TAK",
 cheat:["Doji: harga buka dan tutup hampir sama, badan nipis macam garisan","Pembeli dan penjual seimbang. Ragu-ragu, bukan arah","Lokasi paling penting: doji di zon support resistance selepas trend panjang","Tunggu candle seterusnya tutup kuat untuk petunjuk arah","Dragonfly ekor bawah panjang, gravestone ekor atas, long legged dua-dua"],
 groups:[{p:[0,1]}],red:[[0,1],[0,6],[1,0],[1,1]],
 stampT:()=>W(1,1),
 init(){H=mk([[0,100],[24,108],[40,114]],3,0.35);run(H,1,23,0.34,0.9,3);dj(H,24,1.0,1.1);run(H,25,39,0.4,0.9,5);
  Rg=mk([[0,100],[5,103],[10,99.6],[15,103],[20,99.6],[26,103],[31,99.8],[35,102]],5,0.3);dj(Rg,23,0.9,0.9);
  Zn=mk([[0,107],[4,110.4],[9,101],[29,110.6]],7,0.3);run(Zn,10,26,0.6,0.8,7);dj(Zn,27,0.9,0.6);
  Cf=mk([[0,100],[24,109],[31,104]],9,0.3);run(Cf,1,23,0.38,0.9,9);dj(Cf,24,0.9,0.7);{const o=Cf.c[24],c=o-3.1;setC(Cf,25,o,c,o+0.15,c-0.3)}run(Cf,26,31,-0.35,0.9,11)},
 hits:()=>[W(0,1),W(1,1),S(I("Doji ialah")),S(I("Badan dia")),S(I("Maksudnya")),S(I("Ragu-ragu")),S(I("Lokasi")),S(I("Doji di tengah")),S(I("Doji di zon")),S(I("Tunggu candle")),S(I("Candle yang tutup")),S(I("Dragonfly")),S(I("Gravestone")),S(I("Long legged"))],
 fl:()=>[[W(1,1),"#E0465A",.4],[S(I("Candle yang tutup")),"#E7CE7C",.25]],
 hook(t){const D=H,rT=W(0,3),pT=W(0,6),gT=S(1);const k=t<gT?prog(t,0,rT,25):25+prog(t,gT+0.1,S(2)-0.15,15);const C=chart(D,k,{a:0,b:40,H:700,y0:40});let h=C.svg;
  const x=C.X(24),yh=C.Y(D.h[24]);h+=ring2(C,D,24,CY,rT,t)+popc(x,yh-80,"DOJI",CY,"#0F1B33",48,rT,t);
  if(t>=pT){const q=fade(t,pT,0.4);h+=`<g opacity="${q*(t>=gT?0.5:1)}">`+arrow(x+70,C.Y(D.c[24]),1,170,RED,q,9)+`</g>`+popc(x+200,C.Y(D.c[24])+120,"PUSING?",RED,"#fff",46,pT,t);if(t>=W(1,0))h+=xk(x+70,C.Y(D.c[24])+120,W(1,0),t,0.6)}
  if(t>=gT+0.4)h+=burst(C.head[0],C.head[1],gT+0.4,t,22,GOLD,340,10,1);return h},
 steps:[
  (t,a,b)=>{let h="";const Y=v=>800-v*7.2,x=600,ob=W(I("Doji ialah"),5),cb=W(I("Doji ialah"),8),bd=S(I("Badan dia"));
   h+=bigC(210,32,74,84,22,Y,130,GOLD,0.3)+txt(210,Y(12),"CANDLE BIASA",MUTE,34,"middle",0.8);
   const s=back((t-a-0.1)/0.3);if(t>=a+0.1)h+=`<g transform="translate(${x} ${Y(55)}) scale(${s}) translate(${-x} ${-Y(55)})">`+bigC(x,55,55.6,90,20,Y,150,INK)+`</g>`;
   if(t>=ob)h+=`<line x1="${x-230}" x2="${x-80}" y1="${Y(55.6)}" y2="${Y(55.6)}" stroke="${CY}" stroke-width="5" stroke-dasharray="10 8" opacity="${fade(t,ob)}"/>`+popc(x-250,Y(55.6)-50,"BUKA",CY,"#0F1B33",40,ob,t);
   if(t>=cb)h+=`<line x1="${x+80}" x2="${x+230}" y1="${Y(55)}" y2="${Y(55)}" stroke="${GOLD}" stroke-width="5" stroke-dasharray="10 8" opacity="${fade(t,cb)}"/>`+popc(x+230,Y(55)+60,"TUTUP",GOLD,"#0F1B33",40,cb,t);
   h+=popc(450,30,"BUKA & TUTUP HAMPIR SAMA",CY,"#0F1B33",48,W(I("Doji ialah"),9),t);
   if(t>=bd)h+=ring(x,Y(55.3),bd,t,"#fff",140,0.6,10)+popc(x,Y(8),"BADAN NIPIS",INK,"#0F1B33",46,W(I("Badan dia"),2),t);return h},
  (t,a,b)=>{let h="";const sT=W(I("Maksudnya"),4),px=450,py=560,L=300;const ang=t<sT?14*Math.cos((t-a)*4.2)*Math.max(0.25,1-(t-a)/(sT-a)):14*Math.cos((sT-a)*4.2)*0.25*Math.exp(-(t-sT)*5)*Math.cos((t-sT)*9);
   const r=ang*Math.PI/180,ex=L*Math.cos(r),ey=L*Math.sin(r),lx=px-ex,ly=py-ey,rx=px+ex,ry=py+ey;
   const Yd=v=>470-v*3.6;h+=bigC(px,55,55.6,92,18,Yd,90,INK);
   h+=`<path d="M${px} ${py} L${px-70} ${py+170} L${px+70} ${py+170} Z" fill="rgba(255,255,255,.12)" stroke="${MUTE}" stroke-width="4"/>`;
   const pan=(x,y,col,lab)=>`<line x1="${x}" y1="${y}" x2="${x-60}" y2="${y+110}" stroke="${col}" stroke-width="4"/><line x1="${x}" y1="${y}" x2="${x+60}" y2="${y+110}" stroke="${col}" stroke-width="4"/><path d="M${x-80} ${y+110} Q${x} ${y+170} ${x+80} ${y+110} Z" fill="${col}" opacity=".9"/>`+txt(x,y+215,lab,col,40);
   h+=pan(lx,ly,GOLD,"PEMBELI")+pan(rx,ry,RED,"PENJUAL")+`<line x1="${lx}" y1="${ly}" x2="${rx}" y2="${ry}" stroke="#fff" stroke-width="12" stroke-linecap="round"/><circle cx="${px}" cy="${py}" r="16" fill="${GOLD}"/>`;
   h+=popc(450,30,"SEIMBANG",GOLD,"#0F1B33",56,sT,t);
   h+=popc(270,850,"RAGU-RAGU",CY,"#0F1B33",44,S(I("Ragu-ragu")),t)+popc(640,850,"BUKAN ARAH",RED,"#fff",44,S(I("bukan arah")),t);return h},
  (t,a,b)=>{const zz=t>=S(I("Doji di zon"));let h="";h+=popc(450,30,"LOKASI PALING PENTING",GOLD,"#0F1B33",52,S(I("Lokasi")),t);
   if(!zz){const D=Rg,k=prog(t,a,S(I("Doji di tengah"))+0.8,36);const C=chart(D,k,{a:0,b:36,H:600,y0:140});const top=Math.max(...D.h),bot=Math.min(...D.l);
    h+=band(C.Y(top),C.Y(bot),MUTE,fade(t,a+0.3,0.5),0.08)+C.svg;const t1=W(I("Doji di tengah"),2);h+=ring2(C,D,23,MUTE,t1,t)+popc(450,820,"TENGAH RANGE: MAKNA KURANG",MUTE,"#0F1B33",42,t1,t);if(t>=W(I("Doji di tengah"),5))h+=xk(C.X(23)+90,C.Y(D.h[23])-50,W(I("Doji di tengah"),5),t,0.6)}
   else{const a0=S(I("Doji di zon")),D=Zn,k=prog(t,a0,W(I("Doji di zon"),6),28);const C=chart(D,k,{a:0,b:30,H:600,y0:140});const zt=C.Y(110.9),zb=C.Y(109.6);
    h+=`<rect x="0" y="${zt}" width="${900*fade(t,W(I("Doji di zon"),2),0.5)}" height="${zb-zt}" fill="${RED}" opacity=".18" stroke="${RED}" stroke-width="3"/>`+txt(16,zt-14,"RESISTANCE",RED,36,"start",fade(t,W(I("Doji di zon"),2)));
    h+=C.svg;if(t>=W(I("Doji di zon"),5))h+=`<line x1="${C.X(9)}" y1="${C.Y(D.l[9])+30}" x2="${C.X(26)}" y2="${C.Y(D.l[26])+30}" stroke="${GOLD}" stroke-width="6" stroke-linecap="round" opacity="${fade(t,W(I("Doji di zon"),5))}"/>`+popc(330,C.Y(D.l[18])+90,"TREND PANJANG",GOLD,"#0F1B33",40,W(I("Doji di zon"),5),t);
    const t2=W(I("Doji di zon"),6);h+=ring2(C,D,27,CY,t2,t)+popc(C.X(27)-120,C.Y(D.l[27])+90,"DOJI",CY,"#0F1B33",44,t2,t);if(t>=W(I("Doji di zon"),9))h+=popc(450,820,"LEBIH PATUT DIPERHATI",GOLD,"#0F1B33",46,W(I("Doji di zon"),9),t)+tick(C.X(27)-10,C.Y(D.h[27])-70,W(I("Doji di zon"),9)+0.2,t,0.6)}
   return h},
  (t,a,b)=>{const D=Cf,cT=S(I("Candle yang tutup"));const k=t<cT?prog(t,a,S(I("Tunggu candle"))+0.6,25):25+prog(t,cT,cT+0.9,1)+prog(t,cT+1.4,E(I("Candle yang tutup")),4);
   const C=chart(D,k,{a:0,b:32,H:600,y0:140});let h=C.svg;const x=C.X(24);h+=ring2(C,D,24,CY,a+0.6,t)+popc(x-100,C.Y(D.h[24])-60,"DOJI",CY,"#0F1B33",40,a+0.6,t);
   h+=popc(450,30,"TUNGGU CANDLE SETERUSNYA",CY,"#0F1B33",46,S(I("Tunggu candle")),t);
   if(t>=S(I("Tunggu candle"))+0.6&&t<cT){const q=0.5+0.5*Math.sin(t*8),y1=C.Y(D.c[24]+1.6),y2=C.Y(D.c[24]-1.6),xx=C.X(25);h+=`<rect x="${xx-C.cw*0.4}" y="${y1}" width="${C.cw*0.8}" height="${y2-y1}" rx="6" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="10 8" opacity="${0.4+0.5*q}"/>`+txt(xx,y1-20,"?","#fff",64,"middle",0.6+0.4*q)}
   const kT=W(I("Candle yang tutup"),3);if(t>=kT)h+=popc(C.X(25)+150,C.Y(D.c[25]),"TUTUP KUAT",RED,"#fff",44,kT,t)+tick(C.X(25)+150,C.Y(D.c[25])+90,kT+0.3,t,0.6);
   h+=popc(450,820,"BARU ADA PETUNJUK ARAH",GOLD,"#0F1B33",46,W(I("Candle yang tutup"),7),t);return h},
  (t,a,b)=>{let h="";const Y=v=>720-v*5.6;h+=popc(450,30,"KENAL JENISNYA",GOLD,"#0F1B33",56,S(I("Kenal")),t);
   const K=[["Dragonfly","ekor bawah",150,87.5,89,91,10,GOLD,"DRAGONFLY","#0F1B33","EKOR BAWAH PANJANG",[[88,10]]],["Gravestone","ekor atas",450,12,10.5,92,9,RED,"GRAVESTONE","#fff","EKOR ATAS PANJANG",[[12,92]]],["Long legged","dua-dua",750,49.5,51,93,8,CY,"LONG LEGGED","#0F1B33","DUA-DUA PANJANG",[[50.5,93],[50,8]]]];
   K.forEach(([ph,sub,x,o,c,hi,lo,col,lab,fg,sl,wk])=>{const t0=S(I(ph));if(t<t0)return;const s=back((t-t0)/0.3);h+=`<g transform="translate(${x} ${Y(50)}) scale(${s}) translate(${-x} ${-Y(50)})">`+bigC(x,o,c,hi,lo,Y,120,col)+`</g>`+ring(x,Y(50),t0,t,col,160,0.6,10);
    const t1=S(I(sub));if(t>=t1){const q=fade(t,t1,0.4);wk.forEach(([y1,y2])=>{const bx=x+(ph==="Long legged"?-85:85),ya=Y(y1),yb=lerp(Y(y1),Y(y2),q);h+=`<line x1="${bx}" x2="${bx}" y1="${ya}" y2="${yb}" stroke="#fff" stroke-width="6" stroke-linecap="round" filter="url(#gw)"/><line x1="${bx-16}" x2="${bx+16}" y1="${ya}" y2="${ya}" stroke="#fff" stroke-width="6" stroke-linecap="round"/><line x1="${bx-16}" x2="${bx+16}" y1="${yb}" y2="${yb}" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`});h+=txt(x,Y(-23),sl,INK,30,"middle",q)}
    h+=popc(x,Y(-10),lab,col,fg,40,t0+0.1,t)});return h}
 ]};
