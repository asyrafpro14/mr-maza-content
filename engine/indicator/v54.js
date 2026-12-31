//@pre VIDEO 54: WICK SAPU vs BREAKOUT SAH (Grand Finale batch 3, #26)
function setC(D,i,o,c,h,l){D.o[i]=o;D.c[i]=c;D.h[i]=h;D.l[i]=l;if(i+1<D.n)D.o[i+1]=c}
function mk(pts,seed,z=0.35){const c=[];let k=0;const n=pts[pts.length-1][0]+1;for(let i=0;i<n;i++){while(k<pts.length-2&&i>pts[k+1][0])k++;const [i0,v0]=pts[k],[i1,v1]=pts[k+1];c.push(lerp(v0,v1,cl((i-i0)/((i1-i0)||1)))+(rnd(i*5.1+seed)-0.5)*2*z)}return ohlc(c,seed)}
function lvl(C,v,col,q,lab,w=5){const y=C.Y(v);return `<line x1="0" x2="${900*q}" y1="${y}" y2="${y}" stroke="${col}" stroke-width="${w}" stroke-dasharray="14 10"/>`+(lab?txt(10,y-14,lab,col,34,"start",q):"")}
let H,R1,BO,RT,LV;
const V={stamp:`<span style="font-size:150px;white-space:nowrap">ITU SAPU!</span>`,title:"SAPU VS<br>BREAKOUT",sub:"Cara betul bezakan",pill:"SAPU VS BREAKOUT",cta:true,seed:true,qfin:true,q:"KOMEN: YA / TAK",
 msgRe:/^Level bukan/,m1:"LEVEL",m3:"Cuma tempat dalam",
 msgTimes:()=>[S(I("Level bukan")),W(I("Level bukan"),1),S(I("Ia cuma")),W(I("Ia cuma"),4)],
 cheat:["Stop loss ramai berkumpul atas high dan bawah low lama","Sapu: ekor panjang tembus, body tutup balik dalam range","Breakout sah: body tutup kukuh di luar level, bukan ekor","Breakout sah selalu retest, level lama tukar peranan","Jangan kejar candle baru tembus. Tunggu tutup dan reaksi"],
 groups:[{p:[0,1],until:2},{p:[2,3]}],red:[[2,2],[3,1]],
 stampT:()=>S(3),
 init(){H=mk([[0,100],[6,104.6],[12,101],[18,104.4],[24,100.8],[29,103.5],[32,101.6]],3,0.3);{const o=H.c[29];setC(H,30,o,o+0.5,106.6,o-0.2)}{const o=H.c[30];setC(H,31,o,103.2,o+0.3,102.9)}{const o=H.c[31];setC(H,32,o,101.6,o+0.2,101.3)}
  R1=mk([[0,100],[6,105],[12,101.5],[18,104.8],[24,96],[30,99.5],[34,104.5]],5,0.3);
  BO=mk([[0,100],[6,104.6],[12,101],[18,104.5],[24,101.2],[29,104],[36,109]],7,0.3);{const o=BO.c[29];setC(BO,30,o,107.2,107.5,o-0.2)}{const o=BO.c[30];setC(BO,31,o,108.2,108.6,106.9)}{const o=BO.c[31];setC(BO,32,o,106.9,108.4,106.6)}{const o=BO.c[32];setC(BO,33,o,105.4,107.2,104.9)}{const o=BO.c[33];setC(BO,34,o,106.8,107,104.8)}{const o=BO.c[34];setC(BO,35,o,108.4,108.7,106.5)}{const o=BO.c[35];setC(BO,36,o,109.6,110,108.1)}
  LV=104.9},
 hits:()=>[S(1),S(3),W(3,1),S(I("Harga suka")),S(I("Sapu biasanya")),S(I("tapi body")),S(I("Breakout sah,")),S(I("Bukan sekadar")),S(I("harga selalu")),S(I("dan level lama")),S(I("Jangan kejar")),S(I("Tunggu candle"))],
 fl:()=>[[S(3),"#E0465A",.4],[S(I("dan level lama")),"#E7CE7C",.25]],
 hook(t){const D=H,k=prog(t,0,S(1)+0.4,33);const C=chart(D,k,{a:0,b:33,H:700,y0:40,extra:[107]});let h=lvl(C,104.9,RED,fade(t,0.2,0.4),"HIGH LAMA")+C.svg;
  if(k>30.5)h+=ring(C.X(30),C.Y(106.6),S(1)-0.6,t,RED,120,0.6,10)+popc(C.X(30)-150,C.Y(106.6)-30,"TEMBUS?",GOLD,"#0F1B33",44,S(1)-0.6,t);
  if(t>=S(2))h+=popc(C.X(31)-60,C.Y(101)+100,"PATAH BALIK",RED,"#fff",48,S(2),t)+xk(C.X(30)+80,C.Y(106.6)-20,W(2,2),t,0.7);
  if(t>=S(3))h+=burst(C.X(30),C.Y(106.6),S(3),t,22,RED,340,10,1);return h},
 steps:[
  (t,a,b)=>{const D=R1,k=prog(t,a,S(I("ramai trader"))-0.2,35);const C=chart(D,k,{a:0,b:35,H:600,y0:150,extra:[107,94]});let h=C.svg;const hi=105.4,lo=96.2;
   h+=lvl(C,hi,RED,fade(t,W(I("Atas high"),1),0.4),"HIGH LAMA")+lvl(C,lo,GOLD,fade(t,W(I("Atas high"),4),0.4),"LOW LAMA");
   const sT=S(I("ramai trader"));if(t>=sT){for(let i=0;i<6;i++){const t0=sT+i*0.12;h+=popc(180+i*110,C.Y(hi)-55-(i%2)*36,"SL",RED,"#fff",30,t0,t);h+=popc(180+i*110,C.Y(lo)+60+(i%2)*36,"SL",GOLD,"#0F1B33",30,t0+0.06,t)}}
   const gT=S(I("Harga suka"));if(t>=gT){const q=ease((t-gT)/0.8);h+=arrow(820,C.Y(D.c[34]),-1,(C.Y(D.c[34])-C.Y(hi))*q,CY,1,9)+popc(450,30,"HARGA AMBIL ORDER DULU",CY,"#0F1B33",46,gT+0.2,t)}
   h+=popc(450,830,"ZON STOP LOSS BERKUMPUL",GOLD,"#0F1B33",42,sT+0.8,t);return h},
  (t,a,b)=>{let h="";const Y=v=>820-v*7.4,x=450,lv=70;const q=fade(t,a+0.1,0.4);h+=`<line x1="60" x2="${60+780*q}" y1="${Y(lv)}" y2="${Y(lv)}" stroke="${RED}" stroke-width="6" stroke-dasharray="14 10"/>`+txt(70,Y(lv)-16,"LEVEL",RED,36,"start",q);
   const wT=W(I("Sapu biasanya"),2);const wq=t<wT?0:ease((t-wT)/0.5);const hi=lerp(62,104,wq);
   if(t>=a+0.3){const s=back((t-a-0.3)/0.3);h+=`<g transform="translate(${x} ${Y(58)}) scale(${s}) translate(${-x} ${-Y(58)})">`+bigC(x,55,63,hi,48,Y,150,GOLD)+`</g>`}
   if(t>=wT)h+=popc(x+250,Y(96),"EKOR PANJANG",INK,"#0F1B33",42,wT+0.2,t);
   const bT=S(I("tapi body"));if(t>=bT){h+=ring(x,Y(59),bT,t,CY,160,0.6,10)+`<rect x="${x-100}" y="${Y(64)}" width="200" height="${Y(54)-Y(64)}" rx="14" fill="none" stroke="${CY}" stroke-width="6" opacity="${fade(t,bT)}"/>`+popc(x,Y(36),"BODY TUTUP DALAM RANGE",CY,"#0F1B33",42,W(I("tapi body"),2),t)}
   h+=popc(450,30,"SAPU",RED,"#fff",70,a+0.2,t);return h},
  (t,a,b)=>{let h="";const Y=v=>820-v*7.4,lv=70;const q=fade(t,a,0.4);h+=`<line x1="40" x2="${40+820*q}" y1="${Y(lv)}" y2="${Y(lv)}" stroke="${RED}" stroke-width="6" stroke-dasharray="14 10"/>`+txt(50,Y(lv)-16,"LEVEL",RED,36,"start",q);
   const t1=S(I("body candle"));if(t>=t1){const s=back((t-t1)/0.3);h+=`<g transform="translate(250 ${Y(75)}) scale(${s}) translate(-250 ${-Y(75)})">`+bigC(250,62,88,92,59,Y,140,GOLD)+`</g>`+popc(250,Y(48),"BODY DI LUAR",GOLD,"#0F1B33",40,W(I("body candle"),3),t)+tick(250,Y(28),W(I("body candle"),5),t,0.8)}
   const t2=S(I("Bukan sekadar"));if(t>=t2){const s=back((t-t2)/0.3);h+=`<g transform="translate(650 ${Y(70)}) scale(${s}) translate(-650 ${-Y(70)})">`+bigC(650,60,66,98,55,Y,140,MUTE,0.9)+`</g>`+popc(650,Y(48),"EKOR JE",MUTE,"#0F1B33",40,t2+0.1,t)+xk(650,Y(28),W(I("Bukan sekadar"),2),t,0.8)}
   h+=popc(450,30,"BREAKOUT SAH",GOLD,"#0F1B33",64,S(I("Breakout sah,")),t);return h},
  (t,a,b)=>{const D=BO,rT=S(I("harga selalu")),k=t<rT?prog(t,a,rT,32):32+prog(t,rT,S(I("dan level lama"))+0.6,5);const C=chart(D,k,{a:0,b:37,H:600,y0:150,extra:[111]});const sw=t>=S(I("dan level lama"));
   let h=lvl(C,LV,sw?GOLD:RED,1,sw?"SUPPORT BARU":"RESISTANCE",6)+C.svg;
   h+=popc(C.X(30)-60,C.Y(D.h[30])-60,"BREAKOUT",GOLD,"#0F1B33",40,W(I("Lepas breakout"),1),t);
   const rq=W(I("harga selalu"),3);if(t>=rq)h+=ring(C.X(33),C.Y(D.l[33]),rq,t,CY,120,0.6,10)+popc(C.X(33),C.Y(D.l[33])+90,"RETEST",CY,"#0F1B33",44,rq+0.1,t);
   if(sw)h+=popc(450,30,"LEVEL TUKAR PERANAN",GOLD,"#0F1B33",50,S(I("dan level lama"))+0.2,t)+tick(C.X(35),C.Y(D.h[35])-80,W(I("dan level lama"),3),t,0.7);return h},
  (t,a,b)=>{const D=H,tc=S(I("Tunggu candle"));let h="";const k=t<tc?29+prog(t,a,tc,1)*0.6:30+prog(t,tc,tc+1,1)+prog(t,tc+1.1,S(I("dan tengok"))+1,1);const C=chart(D,k,{a:0,b:33,H:600,y0:150,extra:[107]});
   h+=lvl(C,104.9,RED,1,"LEVEL")+C.svg;
   if(t<tc){h+=popc(450,30,"JANGAN KEJAR",RED,"#fff",60,a+0.2,t)+xk(C.X(30)+90,C.Y(105)-60,W(I("Jangan kejar"),1),t,0.7)}
   else{h+=popc(450,30,"TUNGGU CANDLE TUTUP",CY,"#0F1B33",52,tc,t);const q=cl((t-tc)/1.0);h+=`<circle cx="760" cy="230" r="58" fill="rgba(5,8,15,.8)" stroke="${MUTE}" stroke-width="6"/><path d="M760 230 L760 ${230-48}" stroke="${INK}" stroke-width="7" stroke-linecap="round" transform="rotate(${360*q} 760 230)"/>`;
    const rT=S(I("dan tengok"));if(t>=rT)h+=popc(450,830,"TENGOK REAKSI SETERUSNYA",GOLD,"#0F1B33",44,rT,t)}
   return h}
 ]};
