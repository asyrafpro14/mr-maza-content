//@pre VIDEO 57: 3 KEADAAN LEBIH BAIK JANGAN TRADE (Grand Finale batch 3, #42)
function setC(D,i,o,c,h,l){D.o[i]=o;D.c[i]=c;D.h[i]=h;D.l[i]=l;if(i+1<D.n)D.o[i+1]=c}
function mk(pts,seed,z=0.35){const c=[];let k=0;const n=pts[pts.length-1][0]+1;for(let i=0;i<n;i++){while(k<pts.length-2&&i>pts[k+1][0])k++;const [i0,v0]=pts[k],[i1,v1]=pts[k+1];c.push(lerp(v0,v1,cl((i-i0)/((i1-i0)||1)))+(rnd(i*5.1+seed)-0.5)*2*z)}return ohlc(c,seed)}
function row(x,y,w,col,lab,sub,q,dot){return q<=0?"":`<g opacity="${q}" transform="translate(${(1-q)*-60} 0)"><rect x="${x}" y="${y}" width="${w}" height="104" rx="18" fill="rgba(5,8,15,.85)" stroke="${col}" stroke-width="4"/>`+(dot?`<circle cx="${x+50}" cy="${y+52}" r="18" fill="${dot}"/>`:"")+txt(x+(dot?90:30),y+50,lab,INK,44,"start")+(sub?`<text x="${x+(dot?90:30)}" y="${y+88}" fill="${MUTE}" font-family="Pop" font-weight="700" font-size="26">${sub}</text>`:"")+`</g>`}
let H,N,R,Q;
const V={stamp:`<span style="font-size:150px;white-space:nowrap">BIJAK!</span>`,title:"BILA DUDUK<br>TEPI",sub:"Cara betul tahu",pill:"3 KEADAAN JANGAN TRADE",cta:true,seed:true,qfin:true,q:"KOMEN NOMBOR",
 msgRe:/^Tak trade bukan/,m1:"TAK TRADE",m2:"BUKAN RUGI",m3:"Itu sebahagian dari",
 msgTimes:()=>[S(I("Tak trade bukan")),W(I("Tak trade bukan"),2),S(I("Itu sebahagian")),W(I("Itu sebahagian"),3)],
 cheat:["Sebelum berita besar (NFP, kadar faedah): spread lebar, harga boleh lompat SL","Market range sempit, candle bertindih: tiada arah","Timeframe besar dan kecil bercanggah: peluang tak jelas","Semak kalendar ekonomi setiap pagi sebelum buka chart","Tulis peraturan tak trade dalam trading plan"],
 groups:[{p:[0,1],until:2},{p:[2]}],red:[[1,0],[1,1],[1,5],[2,1]],
 stampT:()=>W(1,5),
 init(){H=mk([[0,100],[5,102],[9,99.8],[14,102.2],[19,99.6],[24,102],[30,100.2]],3,0.55);
  N=mk([[0,100],[20,100.4],[28,100.2]],5,0.22);{const o=N.c[21];setC(N,22,o,104.6,105,o-0.6)}{const o=N.c[22];setC(N,23,o,103.4,105.2,102.9)}for(let i=24;i<=28;i++){const o=N.c[i-1],c=o+(rnd(i)-0.5)*0.8;setC(N,i,o,c,Math.max(o,c)+0.4,Math.min(o,c)-0.4)}
  R=mk([[0,100],[40,100]],7,0.0);for(let i=1;i<40;i++){const o=R.c[i-1],c=100+(rnd(i*3.7)-0.5)*1.4;setC(R,i,o,c,Math.max(o,c)+0.3+0.4*rnd(i),Math.min(o,c)-0.3-0.4*rnd(i*2))}},
 hits:()=>[S(1),W(1,5),S(2),S(I("Sebelum berita")),S(I("Spread")),S(I("dan harga boleh")),S(I("Market range")),S(I("cuma bunyi")),S(I("Timeframe besar")),S(I("Arah tak")),S(I("Semak kalendar")),S(I("Tulis peraturan")),S(I("supaya bukan"))],
 fl:()=>[[W(1,5),"#E7CE7C",.3],[S(I("dan harga boleh"))+0.5,"#E0465A",.4]],
 hook(t){const k=prog(t,0,S(2),30);const C=chart(H,k,{a:0,b:31,H:520,y0:120});let h=C.svg;
  if(t>=S(1))h+=`<g opacity="${fade(t,S(1),0.3)}"><circle cx="450" cy="380" r="200" fill="rgba(5,8,15,.6)" stroke="${GOLD}" stroke-width="12"/><path d="M450 380 m-120 0 h240" stroke="${GOLD}" stroke-width="16" stroke-linecap="round"/></g>`+popc(450,380,"TAK TRADE",GOLD,"#0F1B33",64,W(1,1),t);
  if(t>=S(2))["BERITA","RANGE","BERCANGGAH"].forEach((s,i)=>h+=popc(160+i*290,760,s,i===1?CY:RED,i===1?"#0F1B33":"#fff",38,S(2)+0.15*i,t));return h},
 steps:[
  (t,a,b)=>{let h="";const nT=S(I("Spread"));const jT=W(I("dan harga boleh"),3);const k=t<jT?prog(t,a,jT,21.8):21.8+prog(t,jT,jT+0.5,1.2)+prog(t,jT+0.6,b,5);const C=chart(N,k,{a:0,b:29,H:520,y0:200,extra:[105.4,99.2]});
   const xN=C.X(22)-C.cw/2;h+=`<line x1="${xN}" x2="${xN}" y1="140" y2="740" stroke="${RED}" stroke-width="4" stroke-dasharray="10 8" opacity="${fade(t,a+0.4)}"/>`+popc(450,130,"NFP / KADAR FAEDAH",RED,"#fff",36,a+0.4,t);
   if(t>=nT){const w=lerp(6,60,ease((t-nT)/1.2));const y=C.Y(100.4);h+=`<rect x="${C.X(14)}" y="${y-w/2}" width="${xN-C.X(14)}" height="${w}" fill="${CY}" opacity=".25" stroke="${CY}" stroke-width="3"/>`+popc(C.X(16),y-w/2-50,"SPREAD MELEBAR",CY,"#0F1B33",36,nT+0.1,t)}
   const sl=C.Y(102.2);h+=`<line x1="${C.X(10)}" x2="${C.X(28)}" y1="${sl}" y2="${sl}" stroke="${RED}" stroke-width="5" opacity="${fade(t,S(I("dan harga boleh")))}"/>`+(t>=S(I("dan harga boleh"))?txt(C.X(28)-4,sl+40,"SL",RED,36,"end"):"");
   h+=C.svg;if(t>=jT+0.4)h+=popc(C.X(22)+150,C.Y(105)-10,"LOMPAT SL",RED,"#fff",44,jT+0.4,t)+burst(C.X(22),sl,jT+0.4,t,20,RED,320,9,1);
   h+=popc(450,30,"BERITA BESAR",RED,"#fff",60,a+0.1,t);return h},
  (t,a,b)=>{const k=prog(t,a,S(I("Tiada arah")),39);const C=chart(R,k,{a:0,b:40,H:420,y0:230});let h=band(C.Y(101.2),C.Y(98.8),MUTE,fade(t,W(I("Market range"),1),0.5),0.1)+C.svg;
   h+=popc(450,30,"RANGE SEMPIT",CY,"#0F1B33",60,a+0.1,t)+popc(450,140,"CANDLE BERTINDIH",MUTE,"#0F1B33",42,S(I("candle kecil")),t);
   const nT=S(I("cuma bunyi"));if(t>=nT){let p="";for(let i=0;i<=60;i++){const x=i*15;p+=`${x},${740+Math.sin(i*1.7+t*14)*30*Math.sin(i*0.4)}${i<60?" ":""}`}h+=`<polyline points="${p}" fill="none" stroke="${RED}" stroke-width="5" opacity="${fade(t,nT)}"/>`+popc(450,830,"CUMA BUNYI",RED,"#fff",50,nT,t)}
   if(t>=S(I("Tiada arah")))h+=xk(800,140,S(I("Tiada arah")),t,0.7);return h},
  (t,a,b)=>{let h="";const card2=(x,lab,col,dir,t0)=>{if(t<t0)return"";const q=back((t-t0)/0.3);return `<g transform="translate(${x} 380) scale(${q})"><rect x="-190" y="-260" width="380" height="520" rx="26" fill="rgba(5,8,15,.85)" stroke="${col}" stroke-width="6"/>`+txt(0,-170,lab,col,80)+`</g>`+`<g opacity="${fade(t,t0+0.2)}">`+arrow(x,380-dir*120,dir,200,col,cl((t-t0-0.2)/0.4),16)+`</g>`};
   h+=card2(230,"H4",GOLD,-1,W(I("Timeframe besar"),1))+card2(670,"M30",RED,1,W(I("Timeframe besar"),3));h+=popc(450,30,"BERCANGGAH",RED,"#fff",60,W(I("Timeframe besar"),4),t);
   h+=popc(450,720,"ARAH TAK JELAS",MUTE,"#0F1B33",48,S(I("Arah tak")),t)+popc(450,830,"PELUANG TAK JELAS",RED,"#fff",48,S(I("jadi peluang")),t);return h},
  (t,a,b)=>{let h="";h+=popc(450,30,"KALENDAR EKONOMI",GOLD,"#0F1B33",58,a+0.1,t);const L=[["NFP","Data pekerjaan AS",RED],["KADAR FAEDAH","Keputusan bank pusat",RED],["CPI","Data inflasi",RED],["DATA LAIN","Impak rendah",MUTE]];
   const t0=W(I("Semak kalendar"),1);L.forEach((r,i)=>{h+=row(80,130+i*125,740,r[2],r[0],r[1],fade(t,t0+i*0.28,0.3),r[2])});
   h+=popc(450,690,"SETIAP PAGI",CY,"#0F1B33",50,W(I("Semak kalendar"),3),t)+popc(450,800,"SEBELUM BUKA CHART",GOLD,"#0F1B33",48,W(I("Semak kalendar"),5),t);return h},
  (t,a,b)=>{let h="";const q=fade(t,a+0.1,0.4);h+=`<g opacity="${q}"><rect x="90" y="80" width="720" height="600" rx="26" fill="rgba(244,241,232,.96)"/><rect x="90" y="80" width="720" height="110" rx="26" fill="${GOLD}"/></g>`+txt(450,155,"TRADING PLAN","#0F1B33",58,"middle",q);
   const R=["PERATURAN TAK TRADE:","1. Sebelum berita besar","2. Range sempit","3. Timeframe bercanggah"];const t0=W(I("Tulis peraturan"),2);R.forEach((s,i)=>{const tt=t0+i*0.35;if(t>=tt)h+=`<text x="140" y="${270+i*100}" fill="${i?"#0F1B33":RED}" font-family="${i?"Pop":"Anton"}" font-weight="700" font-size="${i?40:46}" opacity="${fade(t,tt)}">${s}</text>`+(i?tick(770,256+i*100,tt+0.2,t,0.55):"")});
   h+=popc(450,800,"BUKAN EMOSI YANG BUAT KEPUTUSAN",RED,"#fff",40,W(I("supaya bukan"),1),t);return h}
 ]};
