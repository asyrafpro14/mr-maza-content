//@pre VIDEO 30: 3 SOALAN SEBELUM BUKA CHART GOLD (Grand Finale batch 1, #35)
function qcard(x,y,n,s,col,q){if(q<=0)return"";return `<g opacity="${q}" transform="translate(${x} ${y}) scale(${0.8+0.2*q})"><rect x="-400" y="-70" width="800" height="140" rx="26" fill="rgba(5,8,15,.88)" stroke="${col}" stroke-width="5"/><circle cx="-320" cy="0" r="46" fill="${col}"/>${txt(-320,22,String(n),"#0F1B33",62)}${txt(-250,20,s,"#fff",50,"start")}</g>`}
let G1,UP,DN,RG,DX,GD;
const V={stamp:"SKIP?",title:"3 SOALAN",sub:"Sebelum buka chart:",pill:"3 SOALAN SEBELUM CHART",cta:true,seed:true,qfin:true,q:"KOMEN: 1 / 2 / 3",
 msgRe:/^Arah dulu/,m1:"ARAH",m2:"DULU",m3:"Baru",m4:"CHART",msgTimes:()=>[S(iMsg),W(iMsg,1),S(iMsg+1),W(iMsg+1,1)],
 cheat:["Ada berita besar hari ni? NFP, CPI, keputusan Fed","Mood pasaran? Dunia takut + dolar lemah, gold biasanya disokong","Struktur H4: naik, turun atau range?","Jawapan bercanggah: tunggu. Tak trade pun satu keputusan","Tulis jawapan dalam jurnal sebelum buka timeframe kecil"],
 groups:[{p:[0],until:1},{p:[1]}],red:[[0,1],[1,1],[1,3]],
 stampT:()=>W(1,1),
 init(){G1=seg([[20,0.1,.5],[2,0,.3],[1,-6,.3],[23,-0.2,.5]],3);UP=wave(46,i=>100+0.55*i+2.5*Math.sin(i/2.5),5,0.6);DN=wave(46,i=>130-0.55*i-2.5*Math.sin(i/2.5),7,0.6);RG=wave(46,i=>100+4*Math.sin(i/3.2),9,0.7);
  DX=[];GD=[];for(let i=0;i<40;i++){DX.push(0.75-0.012*i+0.05*Math.sin(i/2.2)+(rnd(i*2.3)-0.5)*0.03);GD.push(0.25+0.012*i+0.05*Math.sin(i/2.4+1)+(rnd(i*4.1)-0.5)*0.03)}},
 hits:()=>[W(0,3),W(1,1),S(I("Hari ni")),S(I("CPI")),S(I("Mood")),S(I("gold biasanya")),S(I("Struktur")),S(I("Naik")),S(I("turun")),S(I("atau tengah")),S(I("aku tunggu")),S(I("Tulis"))],
 fl:()=>[[W(1,1),"#E0465A",.4],[S(I("CPI")),"#E0465A",.3]],
 hook(t){let h="";["BERITA?","MOOD?","STRUKTUR H4?"].forEach((s,j)=>{const at=0.5+j*0.45;h+=qcard(450,120+j*180,j+1,s,j?CY:GOLD,fade(t,at,0.3))});
  if(t>=W(1,1))h+=xk(800,120,W(1,1),t)+popc(450,720,"RAMAI SKIP NOMBOR 1",RED,"#fff",50,W(1,1)+0.1,t);return h},
 steps:[
  (t,a,b)=>{let h="";const ev=[["NFP","Jumaat"],["CPI","Inflasi"],["FED","Kadar faedah"]];h+=popc(450,30,"BERITA BESAR?",GOLD,"#0F1B33",58,a+0.1,t);
   ev.forEach(([e,d],j)=>{const at=S(I("NFP"))+j*0.35;const q=fade(t,at,0.3);if(q<=0)return;const y=150+j*120;h+=`<g opacity="${q}"><rect x="60" y="${y-45}" width="780" height="96" rx="18" fill="rgba(5,8,15,.85)" stroke="rgba(255,255,255,.2)" stroke-width="3"/>${txt(100,y+18,e,"#fff",56,"start")}${txt(330,y+14,d,MUTE,38,"start")}`+[0,1,2].map(k=>`<rect x="${700+k*38}" y="${y-18}" width="26" height="40" rx="5" fill="${RED}"/>`).join("")+`</g>`});
   const D=G1,t2=W(I("CPI"),5);const k=prog(t,t2-0.6,E(I("CPI")),46);if(t>=t2-0.6){const C=chart(D,k,{a:0,b:46,H:300,y0:500});h+=C.svg;if(t>=t2)h+=popc(650,520,"TUKAR ARAH",RED,"#fff",48,t2+0.3,t)}return h},
  (t,a,b)=>{let h="";h+=popc(450,30,"MOOD PASARAN?",CY,"#0F1B33",58,a+0.1,t);const t1=S(I("Bila dunia")),t2=S(I("gold biasanya"));
   const map=arr=>arr.map((v,i)=>[80+i*20,140+(1-v)*500]);h+=`<rect x="60" y="130" width="800" height="520" rx="18" fill="rgba(5,8,15,.5)" stroke="rgba(255,255,255,.12)" stroke-width="2"/>`;
   const q1=t<t1?0:cl((t-t1)/(t2-t1+0.6));h+=poly(map(DX),"#8FA3C7",7,q1)+(q1>0.2?txt(880,map(DX)[39][1]+10,"DOLAR",MUTE,38,"end",q1):"");
   const q2=t<t2?0:cl((t-t2)/1.0);h+=poly(map(GD),GOLD,8,q2)+(q2>0.3?txt(860,map(GD)[39][1]-24,"GOLD",GOLD,44,"end",q2):"");
   if(t>=W(I("Bila dunia"),2))h+=popc(230,720,"DUNIA TAKUT",RED,"#fff",44,W(I("Bila dunia"),2),t);if(t>=W(I("Bila dunia"),5))h+=popc(640,720,"DOLAR LEMAH",MUTE,"#0F1B33",44,W(I("Bila dunia"),5),t);
   if(t>=t2+0.5)h+=popc(450,800,"GOLD BIASANYA DISOKONG",GOLD,"#0F1B33",46,t2+0.5,t);return h},
  (t,a,b)=>{let h="";h+=popc(450,30,"STRUKTUR H4?",GOLD,"#0F1B33",58,a+0.1,t);const L=[[UP,"NAIK",GOLD,S(I("Naik"))],[DN,"TURUN",RED,S(I("turun"))],[RG,"RANGE",CY,S(I("atau tengah"))]];
   L.forEach(([D,s,col,at],j)=>{const y0=110+j*235;const on=t>=at;const C=chart(D,on?46:0,{a:0,b:46,H:190,y0});h+=`<rect x="0" y="${y0-10}" width="900" height="210" rx="18" fill="rgba(5,8,15,.55)" stroke="${on?col:"rgba(255,255,255,.12)"}" stroke-width="${on?5:2}"/>`+(on?C.svg:"")+txt(20,y0+50,"H4",MUTE,36,"start");if(on)h+=popc(760,y0+40,s,col,col===RED?"#fff":"#0F1B33",48,at,t)});return h},
  (t,a,b)=>{let h="";const t1=S(I("Kalau jawapan")),t2=S(I("aku tunggu")),t3=S(I("Tak trade"));const A=[["BERITA","OK",GOLD],["MOOD","NAIK",GOLD],["H4","TURUN",RED]];
   A.forEach(([k,v,col],j)=>{const at=t1+j*0.3;const q=fade(t,at,0.3);if(q<=0)return;const y=110+j*130;h+=`<g opacity="${q}"><rect x="80" y="${y-50}" width="740" height="104" rx="18" fill="rgba(5,8,15,.85)" stroke="${col}" stroke-width="4"/>${txt(120,y+18,k,MUTE,48,"start")}${txt(780,y+18,v,col,56,"end")}</g>`});
   if(t>=W(I("Kalau jawapan"),4))h+=popc(450,500,"BERCANGGAH",RED,"#fff",60,W(I("Kalau jawapan"),4),t);
   if(t>=t2){const q=back(cl((t-t2)/0.3));h+=`<g transform="translate(450 600) scale(${q})"><circle r="70" fill="${CY}"/><rect x="-26" y="-32" width="18" height="64" rx="4" fill="#0F1B33"/><rect x="8" y="-32" width="18" height="64" rx="4" fill="#0F1B33"/></g>`+txt(450,710,"AKU TUNGGU",CY,52,"middle",fade(t,t2))}
   if(t>=t3)h+=popc(450,790,"TAK TRADE = KEPUTUSAN",GOLD,"#0F1B33",44,t3,t);return h},
  (t,a,b)=>{let h="";h+=card(450,350,760,560,GOLD,fade(t,a,0.3));h+=txt(450,130,"JURNAL HARI INI",GOLD,54,"middle",fade(t,a));
   const L=[["Berita:","ada CPI"],["Mood:","takut, dolar lemah"],["H4:","range"]];L.forEach(([k,v],j)=>{const at=W(I("Tulis"),2)+j*0.4;const q=fade(t,at,0.25);h+=txt(130,240+j*110,k,MUTE,46,"start",q)+txt(330,240+j*110,v.slice(0,Math.round(v.length*cl((t-at)/0.7))),"#fff",44,"start",q)});
   if(t>=W(I("Tulis"),6))h+=popc(450,700,"SEBELUM BUKA TF KECIL",CY,"#0F1B33",48,W(I("Tulis"),6),t);if(t>=S(I("supaya")))h+=popc(450,790,"TAK TUKAR CERITA",GOLD,"#0F1B33",46,S(I("supaya"))+0.4,t);return h}
 ]};
