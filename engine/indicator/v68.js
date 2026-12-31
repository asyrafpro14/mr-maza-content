//@pre VIDEO 68: CHANNEL HARGA (batch 4)
function zig(pts,seed,z=0.3){const c=[];let k=0;const n=pts[pts.length-1][0]+1;for(let i=0;i<n;i++){while(k<pts.length-2&&i>pts[k+1][0])k++;const [i0,v0]=pts[k],[i1,v1]=pts[k+1];c.push(lerp(v0,v1,cl((i-i0)/((i1-i0)||1)))+(rnd(i*5.1+seed)-0.5)*2*z)}return ohlc(c,seed)}
function bounce(i0,i1,st,top,bot,upFirst,inset=0.2){const p=[];let u=upFirst;for(let i=i0;i<=i1;i+=st){p.push([i,u?top(i)-inset:bot(i)+inset]);u=!u}return p}
function ln(C,i1,v1,i2,v2,col,t0,t,w=6,dash="",dur=0.5){if(t<t0)return"";const q=ease(Math.min(1,(t-t0)/dur));const x1=C.X(i1),y1=C.Y(v1),x2=C.X(i2),y2=C.Y(v2);return `<line x1="${x1}" y1="${y1}" x2="${lerp(x1,x2,q)}" y2="${lerp(y1,y2,q)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" ${dash?`stroke-dasharray="${dash}"`:""} filter="url(#gw)"/>`}
let HK,CH,F4,B5;
const lo=i=>98+0.2*i,hi=i=>102+0.2*i,md=i=>100+0.2*i;
const V={stamp:`<span style="font-size:140px;white-space:nowrap">BELUM SAH!</span>`,title:"CHANNEL",sub:"Cara betul lukis",pill:"CHANNEL CARA BETUL",cta:true,seed:true,qfin:true,q:"KOMEN: BODY / EKOR",
 cheat:["Channel = trendline + garis selari di seberang","Garis utama min 2 sentuhan, garis seberang min 1","Channel naik: separuh bawah kawasan murah, separuh atas berhati-hati","Gagal sampai garis atas: tanda tenaga mula lemah","Candle tutup kukuh di luar channel: cerita mungkin berubah. Jangan paksa garis"],
 groups:[{p:[0,1],until:2},{p:[2]}],red:[[1,3],[2,3],[2,4]],
 stampT:()=>W(2,4),
 init(){HK=zig([[0,100],[4,104],[8,99.5],[12,105.5],[15,101],[19,108],[23,102.5],[27,106],[31,109]],3,0.3);
  CH=zig([...bounce(0,32,4,hi,lo,false,0.15),[35,104.8]],5,0.15);
  F4=zig([...bounce(0,24,4,hi,lo,false,0.15),[28,hi(28)-1.6],[32,lo(32)+0.3],[35,105]],7,0.15);
  B5=zig([...bounce(0,28,4,hi,lo,false,0.15),[30,lo(30)+0.6],[32,lo(32)-1.4],[35,lo(35)-2.6]],9,0.15)},
 hits:()=>[W(1,3),W(2,4),S(I("Channel ialah")),S(I("Satu trendline")),S(I("dan satu garis")),S(I("Garis utama")),S(I("dan garis seberang")),S(I("Dalam channel")),S(I("Separuh atas")),S(I("Harga gagal")),S(I("tanda tenaga")),S(I("Candle tutup")),S(I("Jangan paksa"))],
 fl:()=>[[W(2,4),"#E0465A",.4],[S(I("Candle tutup")),"#E0465A",.25]],
 hook(t){const D=HK,k=prog(t,0,S(2),32);const C=chart(D,k,{a:0,b:32,H:620,y0:110});let h=C.svg;
  h+=ln(C,0,99.5,31,104.5,CY,W(0,1),t,5,"",0.6)+ln(C,0,104,31,109,CY,W(0,1)+0.2,t,5,"",0.6);
  h+=popc(250,820,"LUKIS IKUT RASA",CY,"#0F1B33",42,W(0,1),t);
  if(t>=S(1))[12,19,23].forEach((i,j)=>{h+=xk(C.X(i),C.Y(j===2?D.l[i]:D.h[i]),S(1)+0.3+j*0.25,t,0.45)});
  if(t>=S(1))h+=popc(640,820,"HARGA TAK HORMAT",RED,"#fff",42,W(1,3),t);return h},
 steps:[
  (t,a,b)=>{const D=CH;const C=chart(D,33,{a:0,b:36,H:620,y0:120,extra:[hi(35),lo(0)]});let h=C.svg;
   const t1=S(I("Satu trendline")),t2=S(I("dan satu garis"));h+=ln(C,0,lo(0),35,lo(35),GOLD,t1,t,7)+ln(C,0,hi(0),35,hi(35),CY,t2,t,7);
   h+=popc(450,30,"DUA GARIS SELARI",GOLD,"#0F1B33",54,a+0.1,t);
   if(t>=t1)h+=popc(650,C.Y(lo(30))+60,"TRENDLINE",GOLD,"#0F1B33",40,t1+0.3,t);if(t>=t2)h+=popc(250,C.Y(hi(5))-50,"GARIS SELARI",CY,"#0F1B33",40,t2+0.3,t);return h},
  (t,a,b)=>{const D=CH;const C=chart(D,33,{a:0,b:36,H:620,y0:120,extra:[hi(35),lo(0)]});let h=C.svg;
   const t1=S(I("Garis utama")),t2=S(I("dan garis seberang"));
   const lows=[8,16],highs=[12];
   lows.forEach((i,j)=>{const tt=t1+0.4+j*0.4;h+=dot(C.X(i),C.Y(lo(i)),GOLD,tt,t,13)+popc(C.X(i),C.Y(lo(i))+65,String(j+1),GOLD,"#0F1B33",40,tt,t)});
   h+=ln(C,8,lo(8),35,lo(35),GOLD,t1+1.2,t,6);
   highs.forEach(i=>{h+=dot(C.X(i),C.Y(hi(i)),CY,t2+0.4,t,13)+popc(C.X(i),C.Y(hi(i))-65,"1",CY,"#0F1B33",40,t2+0.4,t)});h+=ln(C,0,hi(0),35,hi(35),CY,t2+0.8,t,6);
   h+=popc(450,30,"GARIS UTAMA: MIN 2 SENTUHAN",GOLD,"#0F1B33",44,t1,t);if(t>=t2)h+=popc(450,830,"GARIS SEBERANG: MIN 1",CY,"#0F1B33",46,t2,t);return h},
  (t,a,b)=>{const D=CH;const C=chart(D,33,{a:0,b:36,H:620,y0:120,extra:[hi(35),lo(0)]});const t1=W(I("separuh bawah"),0),t2=S(I("Separuh atas"));
   const pg=(f1,f2,col,q)=>q<=0?"":`<polygon points="${C.X(0)},${C.Y(f1(0))} ${C.X(35)},${C.Y(f1(35))} ${C.X(35)},${C.Y(f2(35))} ${C.X(0)},${C.Y(f2(0))}" fill="${col}" opacity="${0.18*q}"/>`;
   let h=pg(md,lo,GOLD,fade(t,t1,0.4))+pg(hi,md,RED,fade(t,t2,0.4))+C.svg;
   h+=ln(C,0,lo(0),35,lo(35),GOLD,a,t,6,"",0.01)+ln(C,0,hi(0),35,hi(35),CY,a,t,6,"",0.01)+ln(C,0,md(0),35,md(35),MUTE,a+0.3,t,4,"10 10");
   h+=popc(450,30,"CHANNEL NAIK",GOLD,"#0F1B33",54,a+0.1,t);
   if(t>=t1)h+=popc(450,830,"BAWAH: KAWASAN MURAH DALAM TREND",GOLD,"#0F1B33",38,W(I("separuh bawah"),3),t);
   if(t>=t2)h+=popc(270,220,"ATAS: BERHATI-HATI",RED,"#fff",38,t2+0.2,t);return h},
  (t,a,b)=>{const D=F4,k=prog(t,a,S(I("tanda tenaga")),33);const C=chart(D,k,{a:0,b:36,H:620,y0:120,extra:[hi(35),lo(0)]});let h=C.svg;
   h+=ln(C,0,lo(0),35,lo(35),GOLD,a,t,6,"",0.01)+ln(C,0,hi(0),35,hi(35),CY,a,t,6,"",0.01);
   h+=popc(450,30,"HARGA GAGAL SAMPAI ATAS",RED,"#fff",50,a+0.1,t);
   if(k>29){const i=hiIdx(D,25,31),x=C.X(i);const tt=tAt(i,C,a,S(I("tanda tenaga")));h+=`<line x1="${x}" x2="${x}" y1="${C.Y(D.h[i])-12}" y2="${C.Y(hi(i))+8}" stroke="${RED}" stroke-width="5" stroke-dasharray="8 8" opacity="${fade(t,tt)}"/>`+popc(x,C.Y(hi(i))-55,"TAK SAMPAI",RED,"#fff",36,tt+0.2,t)}
   if(t>=S(I("tanda tenaga")))h+=popc(450,830,"TENAGA MULA LEMAH",RED,"#fff",50,S(I("tanda tenaga")),t);return h},
  (t,a,b)=>{const D=B5,jp=S(I("Jangan paksa"));const k=prog(t,a,S(I("cerita mungkin")),36);const C=chart(D,k,{a:0,b:36,H:620,y0:120,extra:[hi(35),lo(0)]});let h=C.svg;
   h+=ln(C,0,lo(0),35,lo(35),GOLD,a,t,6,"",0.01)+ln(C,0,hi(0),35,hi(35),CY,a,t,6,"",0.01);
   h+=popc(450,30,"TUTUP KUKUH DI LUAR CHANNEL",RED,"#fff",44,a+0.1,t);
   if(k>32.5)h+=ring(C.X(32),C.Y(D.c[32]),tAt(32,C,a,S(I("cerita mungkin"))),t,RED,110,0.6,8);
   if(t>=S(I("cerita mungkin"))&&t<jp)h+=popc(450,800,"CERITA MUNGKIN BERUBAH",GOLD,"#0F1B33",46,S(I("cerita mungkin")),t);
   if(t>=jp){h+=`<polyline points="${C.X(24)},${C.Y(lo(24))} ${C.X(30)},${C.Y(lo(30))} ${C.X(35)},${C.Y(D.l[34]-0.2)}" fill="none" stroke="${RED}" stroke-width="5" stroke-dasharray="10 8"/>`+xk(C.X(33)+40,C.Y(D.l[34])+60,jp+0.3,t,0.55)+popc(450,800,"JANGAN PAKSA GARIS",RED,"#fff",46,jp,t)}return h}
 ]};
