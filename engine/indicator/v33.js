//@pre VIDEO 33: TRENDLINE 3 PERATURAN (Grand Finale batch 1, #19)
// lows/highs swing untuk trendline
function sw(D,a,b,lo,w=3){const r=[];for(let i=a+w;i<b-w;i++){let ok=true;for(let j=i-w;j<=i+w;j++){if(j===i)continue;if(lo?D.l[j]<D.l[i]:D.h[j]>D.h[i]){ok=false;break}}if(ok)r.push(i)}return r}
function zig(pts,seed,z=0.35,n){const c=[];let k=0;n=n||pts[pts.length-1][0]+1;for(let i=0;i<n;i++){while(k<pts.length-2&&i>pts[k+1][0])k++;const [i0,v0]=pts[k],[i1,v1]=pts[k+1];c.push(lerp(v0,v1,cl((i-i0)/((i1-i0)||1)))+(rnd(i*5.1+seed)-0.5)*2*z)}return ohlc(c,seed)}
let H,UPt,DNt,T3,F,ST;
const V={stamp:"SALAH LUKIS!",title:"TRENDLINE",sub:"Cara betul lukis",pill:"TRENDLINE CARA BETUL",cta:true,seed:true,qfin:true,q:"KOMEN: EKOR / BADAN",msgRe:/^Trendline bukan/,m1:"TRENDLINE",m3:"Cuma peta arah dalam",m4:"STORY CHART",
 cheat:["Uptrend: sambung low dengan low. Downtrend: high dengan high","2 titik untuk lukis. Sentuhan ke-3 yang sahkan","Jangan paksa garisan potong badan banyak candle","Pilih ekor atau badan, dan konsisten","Trendline terlalu curam senang pecah. Yang landai lebih tahan"],
 groups:[{p:[0,1]}],red:[[0,3],[0,4],[1,1]],
 stampT:()=>W(1,5),
 init(){H=zig([[0,100],[6,104],[10,101],[16,106],[20,103],[26,108],[30,104.5],[36,109],[40,103],[46,99]],3,0.5);
  UPt=zig([[0,100],[6,104],[10,101.5],[17,106],[21,103.5],[28,108.5],[32,106],[40,111],[45,109.5]],5,0.35);DNt=zig([[0,112],[6,108],[10,110.5],[17,106],[21,108.5],[28,104],[32,106.5],[40,102],[45,103.5]],7,0.35);
  T3=zig([[0,100],[6,104],[10,101.2],[17,106],[22,102.7],[29,107.5],[34,104.2],[42,109],[45,108]],9,0.3);
  F=zig([[0,100],[5,103],[9,101],[14,108],[17,104],[22,105.5],[26,103],[32,107],[36,104.5],[45,108]],11,0.35);
  ST=zig([[0,100],[4,101],[8,100.4],[12,103],[15,102.2],[18,106],[20,104.8],[23,108.5],[26,103.5],[30,105.5],[34,103.8],[40,107],[45,106]],13,0.3)},
 hits:()=>[W(0,3),W(1,5),S(I("Uptrend")),S(I("Downtrend")),S(I("Jangan terbalik")),S(I("Dua titik")),S(I("Sentuhan")),S(I("Jangan paksa")),S(I("Pilih sama")),S(I("Trendline terlalu")),S(I("Yang landai"))],
 fl:()=>[[W(1,5),"#E0465A",.4],[S(I("Trendline terlalu")),"#E0465A",.25]],
 hook(t){const D=H,a1=W(1,5);const k=prog(t,0,a1,46);const C=chart(D,k,{a:0,b:46,H:700,y0:40});let h=C.svg;
  if(t>=W(0,2))h+=tline(C,D,3,D.c[3],30,D.h[30]-1.5,CY,W(0,2),t,6,15,0.6)+popc(250,90,"IKUT SEDAP MATA?",CY,"#0F1B33",44,W(0,3),t);
  if(t>=S(1))h+=popc(450,760,"TEMBUS BADAN, SALAH ARAH",RED,"#fff",44,S(1)+0.2,t);if(t>=a1)h+=burst(C.head[0],C.head[1],a1,t,24,RED,360,10,1);return h},
 steps:[
  (t,a,b)=>{const up=t<S(I("Downtrend"));const D=up?UPt:DNt,a0=up?a:S(I("Downtrend")),a1=up?E(I("sambung low")):E(I("sambung high"));const k=prog(t,a0,a1,46);const C=chart(D,k,{a:0,b:46,H:620,y0:80});let h=C.svg;
   const s=sw(D,0,46,up,3);const p1=s[0],p2=s[Math.min(2,s.length-1)];const v=i=>up?D.l[i]:D.h[i];const at=up?S(I("sambung low")):S(I("sambung high"));
   if(t>=at)h+=dot(C.X(p1),C.Y(v(p1)),up?GOLD:RED,at,t,11)+dot(C.X(p2),C.Y(v(p2)),up?GOLD:RED,at+0.25,t,11)+tline(C,D,p1,v(p1),p2,v(p2),up?GOLD:RED,at+0.4,t,7,45-p2,0.6);
   h+=popc(450,20,up?"UPTREND: LOW KE LOW":"DOWNTREND: HIGH KE HIGH",up?GOLD:RED,up?"#0F1B33":"#fff",52,a0+0.1,t);
   if(t>=S(I("Jangan terbalik")))h+=popc(450,780,"JANGAN TERBALIK",RED,"#fff",54,S(I("Jangan terbalik")),t);return h},
  (t,a,b)=>{const D=T3,a1=E(I("Sentuhan"));const k=prog(t,a,a1,46);const C=chart(D,k,{a:0,b:46,H:620,y0:80});let h=C.svg;const s=sw(D,0,46,true,3);const p1=s[0],p2=s[1],p3=s[2]||s[1];
   const t1=W(I("Dua titik"),1);if(t>=t1)h+=dot(C.X(p1),C.Y(D.l[p1]),GOLD,t1,t,12)+popc(C.X(p1),C.Y(D.l[p1])+70,"1",GOLD,"#0F1B33",40,t1,t)+dot(C.X(p2),C.Y(D.l[p2]),GOLD,t1+0.3,t,12)+popc(C.X(p2),C.Y(D.l[p2])+70,"2",GOLD,"#0F1B33",40,t1+0.3,t)+tline(C,D,p1,D.l[p1],p2,D.l[p2],GOLD,t1+0.6,t,6,45-p2,0.6);
   const t3=Math.max(S(I("Sentuhan")),tAt(p3,C,a,a1));if(t>=t3)h+=ring(C.X(p3),C.Y(D.l[p3]),t3,t,CY,130,0.6,10)+popc(C.X(p3),C.Y(D.l[p3])+80,"3",CY,"#0F1B33",44,t3,t)+popc(450,20,"SENTUHAN KE-3 = SAH",CY,"#0F1B33",52,t3+0.2,t);
   if(t<S(I("Sentuhan")))h+=popc(450,20,"2 TITIK = LUKIS",GOLD,"#0F1B33",52,t1,t);return h},
  (t,a,b)=>{const D=F;const C=chart(D,46,{a:0,b:46,H:620,y0:80});let h=C.svg;const t1=W(I("Jangan paksa"),2),t2=W(I("Jangan paksa"),5);
   h+=tline(C,D,0,D.l[0],22,104.6,RED,t1,t,6,23,0.6);if(t>=t2){[14,15,16,17,18,22,23].forEach((i,j)=>{if(i<46)h+=xk(C.X(i),C.Y((D.o[i]+D.c[i])/2),t2+j*0.06,t,0.32)})}
   h+=popc(450,20,"JANGAN PAKSA",RED,"#fff",56,a+0.1,t);if(t>=S(I("Jangan paksa"))+1.2)h+=popc(450,780,"POTONG BADAN = BUKAN TRENDLINE",RED,"#fff",40,S(I("Jangan paksa"))+1.2,t);return h},
  (t,a,b)=>{const D=T3;const C=chart(D,46,{a:0,b:46,H:620,y0:80});let h=C.svg;const s=sw(D,0,46,true,3);const p1=s[0],p2=s[1];const bl=i=>Math.min(D.o[i],D.c[i]);
   const t1=W(I("Pilih sama"),4),t2=W(I("Pilih sama"),6);h+=tline(C,D,p1,D.l[p1],p2,D.l[p2],GOLD,t1,t,6,45-p2,0.5)+(t>=t1?popc(780,C.Y(D.l[p2])+60,"EKOR",GOLD,"#0F1B33",40,t1,t):"");
   h+=tline(C,D,p1,bl(p1),p2,bl(p2),CY,t2,t,6,45-p2,0.5)+(t>=t2?popc(780,C.Y(bl(p2))-70,"BADAN",CY,"#0F1B33",40,t2,t):"");
   h+=popc(450,20,"EKOR ATAU BADAN?",GOLD,"#0F1B33",52,a+0.1,t);if(t>=S(I("dan konsisten")))h+=popc(450,780,"PILIH SATU, KONSISTEN",GOLD,"#0F1B33",50,S(I("dan konsisten")),t);return h},
  (t,a,b)=>{const D=ST,a1=E(I("Yang landai"));const k=prog(t,a,a1,46);const C=chart(D,k,{a:0,b:46,H:620,y0:80});let h=C.svg;
   const t1=S(I("Trendline terlalu"));h+=tline(C,D,15,D.l[15],20,D.l[20],RED,t1,t,6,8,0.4)+(t>=t1?popc(560,120,"CURAM",RED,"#fff",48,t1,t):"");
   const bi=26;const bt=Math.max(W(I("Trendline terlalu"),3),tAt(bi,C,a,a1));if(t>=bt)h+=xk(C.X(bi),C.Y(D.c[bi]),bt,t,0.6)+popc(C.X(bi)+60,C.Y(D.c[bi])+100,"PECAH",RED,"#fff",44,bt,t);
   const t2=S(I("Yang landai"));h+=tline(C,D,2,D.l[2],34,D.l[34]-0.2,GOLD,t2,t,7,11,0.6)+(t>=t2?popc(250,780,"LANDAI: LEBIH TAHAN",GOLD,"#0F1B33",46,t2+0.3,t):"");return h}
 ]};
