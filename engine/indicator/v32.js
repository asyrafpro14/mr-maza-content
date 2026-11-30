//@pre VIDEO 32: SMA vs EMA (Grand Finale batch 1, #18)
const SC="#7FD3FF",EC="#FF9F5A";
function mas(D,n=20){D.s=sma(D.c,n);D.e=ema(D.c,n);return D}
function xs(D,arr,a,b){const r=[];for(let i=Math.max(a,1);i<b;i++){if(arr[i]==null||arr[i-1]==null)continue;if((D.c[i-1]-arr[i-1])*(D.c[i]-arr[i])<0)r.push(i)}return r}
function wbars(ws,col,t0,t,lab){let h="";const mx=Math.max(...ws);ws.forEach((w,j)=>{const at=t0+j*0.08;if(t<at)return;const hh=260*w/mx*back(cl((t-at)/0.3));h+=`<rect x="${130+j*130}" y="${560-hh}" width="90" height="${hh}" rx="12" fill="${col}"/>`});
  h+=`<line x1="100" x2="800" y1="560" y2="560" stroke="${MUTE}" stroke-width="3"/>`+txt(130+45,610,"LAMA",MUTE,34)+txt(130+5*130+45,610,"TERKINI",MUTE,34)+(lab?txt(450,240,lab,col,52,"middle",fade(t,t0)):"");return h}
let H,R,SW,DLY;
const V={stamp:"LAMBAT!",title:"SMA / EMA",sub:"Cara betul pilih",pill:"SMA VS EMA",cta:true,seed:true,qfin:true,q:"KOMEN: SMA / EMA",
 cheat:["SMA: purata biasa, setiap candle sama berat","EMA: berat lebih pada candle terkini, lebih cepat ikut harga","Laju ada harga: EMA lebih kerap tipu masa sideways","SMA lebih stabil untuk trend besar, contoh SMA 200 daily","Pilih satu, guna konsisten, uji dalam jurnal"],
 groups:[{p:[0,1]}],red:[[0,4],[1,3]],
 stampT:()=>W(1,3),
 init(){H=mas(wave(80,i=>i<44?100+0.5*i+2*Math.sin(i/2.4):122-0.9*(i-44)+2*Math.sin(i/2.2),3,0.8));R=mas(wave(80,i=>i<46?100+0.45*i+2*Math.sin(i/2.3):120.7-0.85*(i-46)+1.8*Math.sin(i/2.1),5,0.8));
  SW=mas(wave(80,i=>100+2.2*Math.sin(i/2.1)+1.4*Math.sin(i/5.3),7,1.1));DLY=wave(400,i=>100+0.14*i+6*Math.sin(i/9)+3*Math.sin(i/3.1),9,1.2);DLY.s=sma(DLY.c,200)},
 hits:()=>[W(0,4),W(1,3),S(I("SMA kira")),S(I("Setiap candle")),S(I("EMA bagi")),S(I("Sebab tu")),S(I("Laju")),S(I("tapi lebih")),S(I("SMA lebih")),S(I("contohnya")),S(I("Pilih satu")),S(I("Jangan tukar"))],
 fl:()=>[[W(1,3),"#E0465A",.4],[S(I("tapi lebih")),"#E0465A",.25]],
 hook(t){const D=H,b=D.n,a=b-46,a1=W(1,3);const k=prog(t,0,a1,46);const C=chart(D,k,{a,b,H:700,y0:40,lines:[{arr:D.s,col:SC,w:6,glow:true}]});let h=C.svg;
  const top=hiIdx(D,a,b);let cx=-1;for(let i=top;i<b;i++)if(D.c[i]<D.s[i]){cx=i;break}
  if(cx>0){const ct=tAt(cx,C,0,a1);if(t>=ct){h+=dot(C.X(cx),C.Y(D.s[cx]),SC,ct,t,12)+popc(C.X(cx)+20,C.Y(D.s[cx])+80,"BARU CROSS",SC,"#0F1B33",40,ct,t);
    const q=fade(t,ct+0.2,0.5);h+=`<line x1="${C.X(top)}" x2="${lerp(C.X(top),C.X(cx),q)}" y1="${C.Y(D.h[top])-60}" y2="${C.Y(D.h[top])-60}" stroke="${RED}" stroke-width="6"/>`+txt((C.X(top)+C.X(cx))/2,C.Y(D.h[top])-80,"LAMBAT",RED,44,"middle",q)}}
  return h},
 steps:[
  (t,a,b)=>{let h="";h+=popc(450,30,"SMA = PURATA BIASA",SC,"#0F1B33",54,W(I("SMA kira"),1),t);h+=wbars([1,1,1,1,1,1],SC,W(I("Setiap candle"),0),t,"");
   if(t>=W(I("Setiap candle"),2))h+=popc(450,740,"SETIAP CANDLE SAMA BERAT",SC,"#0F1B33",46,W(I("Setiap candle"),2),t);return h},
  (t,a,b)=>{let h="";const t2=S(I("Sebab tu"));if(t<t2){h+=popc(450,30,"EMA = TERKINI LEBIH BERAT",EC,"#0F1B33",50,W(I("EMA bagi"),1),t);h+=wbars([0.35,0.45,0.58,0.74,0.95,1.25],EC,W(I("EMA bagi"),3),t,"");return h}
   const D=R,b0=D.n,a0=b0-46;const k=prog(t,t2,E(I("Sebab tu")),46);const C=chart(D,k,{a:a0,b:b0,H:700,y0:40,lines:[{arr:D.s,col:SC,w:6},{arr:D.e,col:EC,w:6,glow:true}]});h+=C.svg;
   const top=hiIdx(D,a0,b0);let ce=-1,cs=-1;for(let i=top;i<b0;i++){if(ce<0&&D.c[i]<D.e[i])ce=i;if(cs<0&&D.c[i]<D.s[i])cs=i}
   [[ce,EC,"EMA DULU"],[cs,SC,"SMA LEPAS"]].forEach(([i,col,s],j)=>{if(i<0)return;const at=tAt(i,C,t2,E(I("Sebab tu")));if(t>=at)h+=dot(C.X(i),C.Y(D.c[i]),col,at,t,11)+popc(C.X(i)+(j?60:-60),C.Y(D.c[i])+(j?120:-80),s,col,"#0F1B33",40,at,t)});
   h+=txt(20,770,"SMA 20",SC,38,"start")+txt(220,770,"EMA 20",EC,38,"start");return h},
  (t,a,b)=>{const D=SW,a1=E(I("tapi lebih"));const k=prog(t,a,a1,46);const C=chart(D,k,{H:700,y0:40,lines:[{arr:D.e,col:EC,w:6,glow:true}]});let h=C.svg;
   h+=popc(450,30,"LAJU ADA HARGANYA",EC,"#0F1B33",52,a+0.1,t);if(t>=S(I("tapi lebih"))){let n=0;xs(D,D.e,C.a,Math.min(C.last+1,C.b)).forEach(i=>{const at=Math.max(tAt(i,C,a,a1),S(I("tapi lebih")));if(t<at)return;n++;h+=xk(C.X(i),C.Y(D.e[i]),at,t,0.45)});
    h+=popc(450,800,"SIDEWAYS: "+n+" KALI TIPU",RED,"#fff",48,W(I("tapi lebih"),3),t)}return h},
  (t,a,b)=>{const D=DLY,b0=D.n,a0=b0-150,k=prog(t,a,E(I("contohnya")),150);const C=chart(D,k,{a:a0,b:b0,H:680,y0:60,lines:[{arr:D.s,col:SC,w:9,glow:true}]});let h=C.svg;
   h+=popc(450,30,"SMA LEBIH STABIL",SC,"#0F1B33",54,a+0.1,t);if(t>=S(I("contohnya")))h+=popc(640,780,"SMA 200 DAILY",SC,"#0F1B33",52,W(I("contohnya"),2),t)+popc(200,780,"D1",MUTE,"#0F1B33",48,S(I("contohnya")),t);
   if(t>=S(I("sesuai untuk")))h+=popc(450,120,"TREND BESAR",GOLD,"#0F1B33",46,W(I("sesuai untuk"),2),t);return h},
  (t,a,b)=>{let h="";const L=[["PILIH SATU",S(I("Pilih satu"))],["GUNA KONSISTEN",S(I("guna dengan"))],["UJI DALAM JURNAL",S(I("dan uji"))]];
   L.forEach(([s,at],j)=>{const q=fade(t,at,0.3);if(q<=0)return;const y=120+j*160;h+=`<g opacity="${q}"><rect x="80" y="${y-60}" width="740" height="120" rx="20" fill="rgba(5,8,15,.85)" stroke="${GOLD}" stroke-width="4"/>${txt(160,y+20,s,"#fff",58,"start")}</g>`+tick(740,y,at+0.15,t,0.8)});
   if(t>=S(I("Jangan tukar"))){const y=600;h+=`<g opacity="${fade(t,S(I("Jangan tukar")))}"><rect x="80" y="${y-60}" width="740" height="120" rx="20" fill="rgba(5,8,15,.85)" stroke="${RED}" stroke-width="4"/>${txt(160,y+20,"TUKAR IKUT MOOD","#fff",58,"start")}</g>`+xk(740,y,S(I("Jangan tukar"))+0.15,t,0.8)}return h}
 ]};
