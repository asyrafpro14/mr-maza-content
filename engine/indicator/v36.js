//@pre VIDEO 36: KURANGKAN INDICATOR (Grand Finale batch 1, #46)
function cci(D,n=20){const tp=D.c.map((c,i)=>(D.h[i]+D.l[i]+c)/3),m=sma(tp,n);return tp.map((v,i)=>{if(m[i]==null)return null;let md=0;for(let j=i-n+1;j<=i;j++)md+=Math.abs(tp[j]-m[i]);md/=n;return (v-m[i])/(0.015*(md||1e-9))})}
function sdev(a,n){return a.map((_,i)=>{if(i<n-1)return null;const s=a.slice(i-n+1,i+1),m=s.reduce((x,y)=>x+y)/n;return Math.sqrt(s.reduce((x,y)=>x+(y-m)**2,0)/n)})}
function all(D){D.r=rsi(D.c);D.k=stoch(D).k;D.cc=cci(D);D.e20=ema(D.c,20);D.e50=ema(D.c,50);D.s100=sma(D.c,100);const m=sma(D.c,20),s=sdev(D.c,20);D.bu=m.map((v,i)=>v==null?null:v+2*s[i]);D.bl=m.map((v,i)=>v==null?null:v-2*s[i]);D.m=macd(D.c);return D}
function mini(C,k,y0,H,arr,col,title,range){return osc(C,k,{y0,H,range,lines:[{arr,col,w:5}],title}).svg}
let H,A,Cl;
const V={stamp:"KELIRU!",title:"INDICATOR",sub:"Cara betul susun",pill:"KURANGKAN INDICATOR",cta:true,seed:true,qfin:true,q:"KOMEN NOMBOR",
 cheat:["Banyak indicator kira benda sama: RSI, Stochastic, CCI = momentum","Semua setuju: yakin palsu. Bercanggah: kau beku","Pilih ikut tugas: satu trend, satu momentum. Cukup","Chart bersih: ruang baca harga, struktur dan zon","Uji gabungan dalam jurnal, sekurang-kurangnya 20 trade"],
 groups:[{p:[0,1],until:2},{p:[2,3]}],red:[[0,2],[1,2],[3,1]],
 stampT:()=>W(1,2),
 init(){H=all(wave(140,i=>100+0.12*i+4*Math.sin(i/4.5)+1.5*Math.sin(i/1.9),3,0.9));A=all(wave(140,i=>100+5*Math.sin(i/4)+1.2*Math.sin(i/1.7),5,0.8));Cl=all(wave(140,i=>100+0.18*i+3.5*Math.sin(i/4.2),7,0.8))},
 hits:()=>[W(0,3),W(1,2),S(2),S(I("Banyak indicator")),S(I("RSI")),S(I("Bila semua")),S(I("Bila bercanggah")),S(I("Pilih ikut")),S(I("Cukup")),S(I("Chart bersih")),S(I("Uji gabungan"))],
 fl:()=>[[W(1,2),"#E0465A",.4],[S(2),"#E7CE7C",.3]],
 hook(t){const D=H,clean=t>=S(2);const k=46;const L=clean?[{arr:D.e50,col:CY,w:6}]:[{arr:D.e20,col:CY,w:4},{arr:D.e50,col:"#FF9F5A",w:4},{arr:D.s100,col:PU,w:4},{arr:D.bu,col:"#9AA6BF",w:3},{arr:D.bl,col:"#9AA6BF",w:3}];
  const C=chart(D,k,{H:clean?640:330,y0:40,lines:L.map((q,j)=>({...q,p:clean?1:cl((t-0.1-j*0.25)/0.6)}))});let h=C.svg;
  if(!clean){const ps=[[D.r,PU,"RSI",[0,100]],[D.k,CY,"STOCH",[0,100]],[D.cc,"#FF9F5A","CCI",null],[D.m.h,GOLD,"MACD",null]];ps.forEach(([arr,col,ti,rg],j)=>{if(t<0.3+j*0.3)return;h+=mini(C,k,390+j*115,100,arr,col,ti,rg||undefined)});
   if(t>=W(1,2))h+=popc(450,420,"???",RED,"#fff",90,W(1,2),t)}
  else{h+=popc(450,760,"KURANGKAN",GOLD,"#0F1B33",60,S(2),t)}return h},
 steps:[
  (t,a,b)=>{const D=A,k=prog(t,a,S(I("RSI"))+0.3,46);const C=chart(D,k,{H:240,y0:40});let h=C.svg;const ps=[[D.r,PU,"RSI",[0,100],S(I("RSI"))],[D.k,CY,"STOCHASTIC",[0,100],W(I("Stochastic"),0)],[D.cc,"#FF9F5A","CCI",undefined,W(I("Stochastic"),2)]];
   ps.forEach(([arr,col,ti,rg,at],j)=>{if(t<at)return;h+=mini(C,k,320+j*165,140,arr,col,ti,rg)});
   if(t>=W(I("Stochastic"),4))h+=popc(450,830,"SEMUA UKUR MOMENTUM",RED,"#fff",44,W(I("Stochastic"),4),t);return h},
  (t,a,b)=>{let h="";const t1=S(I("Bila semua")),t2=S(I("Bila bercanggah"));const ag=t<t2;const nm=["RSI","STOCH","CCI","MACD"];
   nm.forEach((s,j)=>{const at=(ag?t1:t2)+j*0.15;const q=fade(t,at,0.3);if(q<=0)return;const y=120+j*130;const ok=ag||j%2===0;h+=`<g opacity="${q}"><rect x="140" y="${y-50}" width="620" height="100" rx="18" fill="rgba(5,8,15,.85)" stroke="${ok?GOLD:RED}" stroke-width="4"/>${txt(190,y+18,s,"#fff",50,"start")}${txt(720,y+18,ok?"BUY":"SELL",ok?GOLD:RED,50,"end")}</g>`});
   if(ag&&t>=S(I("kau rasa")))h+=popc(450,700,"YAKIN PALSU",RED,"#fff",60,S(I("kau rasa")),t);if(!ag&&t>=S(I("kau beku")))h+=popc(450,700,"KAU BEKU",CY,"#0F1B33",60,S(I("kau beku")),t);return h},
  (t,a,b)=>{const D=Cl;const t1=S(I("Satu untuk trend")),t2=S(I("satu untuk momentum")),t3=S(I("Cukup"));const C=chart(D,46,{H:430,y0:40,lines:t>=t1?[{arr:D.e50,col:CY,w:7,glow:true}]:[]});let h=C.svg;
   if(t>=t1)h+=popc(200,60,"TREND: EMA 50",CY,"#0F1B33",42,t1,t);if(t>=t2){h+=osc(C,46,{y0:520,H:240,range:[0,100],lines:[{arr:D.r,col:PU,w:6}],title:"MOMENTUM: RSI"}).svg}
   h+=popc(450,0,"PILIH IKUT TUGAS",GOLD,"#0F1B33",50,a+0.1,t);if(t>=t3)h+=popc(450,820,"CUKUP",GOLD,"#0F1B33",64,t3,t)+tick(640,820,t3+0.2,t,0.7);return h},
  (t,a,b)=>{const D=Cl,a0=94;const C=chart(D,46,{H:640,y0:90});let h="";const hi=Math.max(...D.h.slice(a0,140)),lo=Math.min(...D.l.slice(a0,140));
   const t1=W(I("Chart bersih"),5),t2=S(I("struktur dan")),t3=W(I("struktur dan"),2);if(t>=t3)h+=band(C.Y(lo)-10,C.Y(lo)+45,GOLD,fade(t,t3,0.5),0.18)+txt(890,C.Y(lo)+90,"ZON",GOLD,40,"end",fade(t,t3));h+=C.svg;
   if(t>=t1)h+=popc(450,20,"BACA HARGA",CY,"#0F1B33",52,t1,t);
   if(t>=t2){const sl=[];for(let i=a0+3;i<137;i++){if(D.h[i]>=Math.max(...D.h.slice(i-3,i+4)))sl.push([i,1]);if(D.l[i]<=Math.min(...D.l.slice(i-3,i+4)))sl.push([i,0])}
    sl.slice(-6).forEach(([i,up],j)=>{const at=t2+j*0.12;h+=popc(C.X(i),up?C.Y(D.h[i])-50:C.Y(D.l[i])+60,up?"H":"L",up?GOLD:RED,up?"#0F1B33":"#fff",36,at,t)})}return h},
  (t,a,b)=>{let h="";h+=card(450,300,760,420,GOLD,fade(t,a,0.3))+txt(450,160,"UJI DALAM JURNAL",GOLD,56,"middle",fade(t,a));
   const n=Math.min(20,Math.floor(cl((t-W(I("Uji gabungan"),3))/1.6)*20));for(let j=0;j<20;j++){const x=140+(j%10)*62,y=260+Math.floor(j/10)*90;h+=`<rect x="${x}" y="${y}" width="46" height="60" rx="8" fill="${j<n?GOLD:"rgba(255,255,255,.08)"}" stroke="rgba(255,255,255,.2)" stroke-width="2"/>`}
   h+=txt(450,490,n+" / 20 TRADE","#fff",56,"middle",fade(t,W(I("Uji gabungan"),3)));if(t>=W(I("Uji gabungan"),9))h+=popc(450,640,"BARU NILAI, BARU TUKAR",CY,"#0F1B33",48,W(I("Uji gabungan"),9),t);return h}
 ]};
