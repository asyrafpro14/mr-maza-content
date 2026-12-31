function setC(D,i,o,c,h,l){D.o[i]=o;D.c[i]=c;D.h[i]=h;D.l[i]=l;if(i+1<D.n)D.o[i+1]=c}
function mk(pts,seed,z=0.3){const c=[];let k=0;const n=pts[pts.length-1][0]+1;for(let i=0;i<n;i++){while(k<pts.length-2&&i>pts[k+1][0])k++;const [i0,v0]=pts[k],[i1,v1]=pts[k+1];c.push(lerp(v0,v1,cl((i-i0)/((i1-i0)||1)))+(rnd(i*5.1+seed)-0.5)*2*z)}return ohlc(c,seed)}
function lvl(C,v,col,q,lab,w=5){if(q<=0)return"";const y=C.Y(v);return `<line x1="0" x2="${900*q}" y1="${y}" y2="${y}" stroke="${col}" stroke-width="${w}" stroke-dasharray="14 10"/>`+(lab?txt(10,y-14,lab,col,34,"start",q):"")}
function zone(C,lo,hi,col,q,lab,op=0.22){if(q<=0)return"";const y1=C.Y(hi),y2=C.Y(lo);return `<rect x="0" y="${y1}" width="${900*q}" height="${y2-y1}" fill="${col}" opacity="${op}"/><line x1="0" x2="${900*q}" y1="${y1}" y2="${y1}" stroke="${col}" stroke-width="3"/><line x1="0" x2="${900*q}" y1="${y2}" y2="${y2}" stroke="${col}" stroke-width="3"/>`+(lab?txt(14,y1-14,lab,col,34,"start",q):"")}
// kad checklist yang boleh di-screenshot, muncul masa suara sebut "Save sekarang" / "Screenshot"
function mini(t,t0,title,lines,col=GOLD,saveT){if(t<t0)return"";const q=back(Math.min(1,(t-t0)/0.35));const h=150+lines.length*112;let g=`<g transform="translate(450 ${60+h/2}) scale(${q}) translate(-450 ${-(60+h/2)})"><rect x="10" y="60" width="880" height="${h}" rx="30" fill="rgba(5,8,15,.95)" stroke="${col}" stroke-width="6"/>`+txt(450,140,title,col,56);
 lines.forEach((s,i)=>{const y=232+i*112,ti=t0+0.25+i*0.12;if(t<ti)return;g+=`<circle cx="72" cy="${y-14}" r="32" fill="${col}"/>`+txt(72,y,String(i+1),"#0F1B33",40)+txt(122,y,s,INK,37,"start")});
 return g+`</g>`+popc(450,60+h+66,"SAVE SEKARANG",RED,"#fff",54,saveT??t0+0.9,t)}
function ringS(x,y,r,col,w=8){return `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${col}" stroke-width="${w}" filter="url(#gw)"/>`}
function tfTag(x,y,s,col){return chip(x,y,s,col,col===GOLD||col===CY?"#0F1B33":"#fff",40)}
//@pre VIDEO 107: SUPPORT PECAH SIKIT (batch 9, brief #2)
let D,WK,BK,RT;const EX={a:2,b:50,H:600,y0:150,extra:[107,94]};const ZL=100,ZH=101.4;
const V={full0:true,stamp:`<span style="font-size:120px;white-space:nowrap">BELUM PECAH!</span>`,title:"SUPPORT<br>PECAH SIKIT",sub:"Cara betul baca",pill:"SUPPORT PECAH CARA BETUL",cta:true,seed:true,q:"KOMEN: SELL / TUNGGU",
 msgRe:/^Level bukan/,m1:"LEVEL",m3:"Cuma pengesahan pada",m4:"STORY CHART",
 get finIdx(){return I("Wick cucuk bawah support")},
 msgTimes:()=>[S(I("Level bukan")),W(I("Level bukan"),1),S(I("Ia cuma")),W(I("Ia cuma"),4)],
 cheat:["Support ialah ZON, bukan satu garis nipis","Wick cucuk bawah zon tapi candle tutup dalam zon: belum pecah","Pecah sah bila candle tutup jelas di luar zon","Lepas tu tengok retest: harga gagal naik semula atas zon","Sahkan di timeframe lebih besar, bukan M1 sahaja"],
 groups:[{p:[0,1,2]}],red:[[2,1]],
 stampT:()=>S(2)+0.4,
 init(){D=mk([[0,106],[7,101.9],[12,105.2],[18,102],[20,101.6],[25,104.6],[30,102.2],[33,101.8],[36,97.4],[38,98.2],[41,100.6],[43,99.6],[49,95.5]],107,0.25);
  WK=20;setC(D,WK,102.2,101.2,102.4,99.1);setC(D,WK+1,101.2,102.6,102.9,101);BK=35;setC(D,BK,101.4,97.9,101.6,97.6);RT=hiIdx(D,39,43);D.h[RT]=Math.min(D.h[RT],101.1)},
 hits:()=>[S(2),S(I("Support ialah")),S(I("Wick cucuk bawah zon")),S(I("Pecah sah")),S(I("Lepas tu tengok")),S(I("dan gagal")),S(I("Sahkan")),S(I("Save sekarang"))],
 fl:()=>[[S(2),"#E7CE7C",.3],[S(I("Pecah sah")),"#E0465A",.3],[S(I("Ni lima")),"#E7CE7C",.25]],
 hook(t){const k=WK-2+prog(t,0,1.4,4);const C=chart(D,k,{a:2,b:40,H:560,y0:150,extra:[107,97]});let h=zone(C,ZL,ZH,CY,1,"SUPPORT")+C.svg;
  if(k>=WK+0.9)h+=ringS(C.X(WK),C.Y(D.l[WK]),45,GOLD)+chip(C.X(WK)+40,C.Y(D.l[WK])+90,"CUCUK SIKIT",GOLD,"#0F1B33",38);if(k>=WK+1.9)h+=chip(C.X(WK)+120,C.Y(D.h[WK+1])-80,"NAIK BALIK",CY,"#0F1B33",38);return h},
 steps:[
  (t,a,b)=>{const C=chart(D,WK-1,EX);const t1=S(I("bukan satu garis"));let h=zone(C,ZL,ZH,CY,fade(t,a+0.1,0.6),"ZON SUPPORT")+C.svg+popc(450,40,"SUPPORT = ZON",CY,"#0F1B33",58,a+0.1,t);
   if(t>=t1)h+=popc(450,830,"BUKAN SATU GARIS NIPIS",RED,"#fff",44,t1,t);return h},
  (t,a,b)=>{const t1=S(I("Wick cucuk bawah zon")),t2=S(I("tapi candle tutup"));const k=WK-1+prog(t,t1,t1+0.8,2);const C=chart(D,k,EX);let h=zone(C,ZL,ZH,CY,1,"ZON")+C.svg+popc(450,40,"WICK CUCUK BAWAH ZON",GOLD,"#0F1B33",50,a+0.1,t);
   if(k>=WK+0.95)h+=ringS(C.X(WK),C.Y(D.l[WK]),45,GOLD);if(t>=t2)h+=ringS(C.X(WK),C.Y(D.c[WK]),35,CY)+tick(C.X(WK)+110,C.Y(D.c[WK]),t2+0.2,t,0.8)+popc(450,830,"TUTUP DALAM ZON = BELUM PECAH",CY,"#0F1B33",38,t2+0.3,t);return h},
  (t,a,b)=>{const t1=S(I("Pecah sah"));const k=WK+2+prog(t,a,t1+1.6,BK+1-WK-2);const C=chart(D,k,EX);let h=zone(C,ZL,ZH,CY,1,"ZON")+C.svg+popc(450,40,"BILA PECAH SAH?",RED,"#fff",54,a+0.1,t);
   if(k>=BK+0.95)h+=ringS(C.X(BK),C.Y(D.c[BK]),45,RED)+popc(450,830,"TUTUP JELAS DI LUAR ZON",RED,"#fff",44,t1+1.2,t);return h},
  (t,a,b)=>{const t1=S(I("Harga datang")),t2=S(I("dan gagal"));const k=BK+1+prog(t,a,t2+0.8,RT+3-BK-1);const C=chart(D,k,EX);let h=zone(C,ZL,ZH,CY,1,"ZON")+C.svg+popc(450,40,"TENGOK RETEST",GOLD,"#0F1B33",56,a+0.1,t);
   if(k>=RT+0.95)h+=ringS(C.X(RT),C.Y(D.h[RT]),45,GOLD);if(t>=t2)h+=xk(C.X(RT)+110,C.Y(ZH)-60,t2+0.3,t,0.8)+popc(450,830,"GAGAL NAIK SEMULA ATAS ZON",RED,"#fff",40,t2+0.4,t);return h},
  (t,a,b)=>{const nl5=S(I("Ni lima"));let h="";
   if(t<nl5){const t1=S(I("Sahkan")),t2=S(I("bukan M1"));h+=popc(450,40,"SAHKAN TIMEFRAME BESAR",GOLD,"#0F1B33",48,a+0.1,t);
    if(t>=t1){h+=tfTag(300,380,"H1",GOLD)+tfTag(600,380,"H4",GOLD)+tick(300,520,t1+0.3,t,0.9)+tick(600,520,t1+0.5,t,0.9)}
    if(t>=t2)h+=tfTag(450,680,"M1 SAHAJA",RED)+xk(450,800,t2+0.2,t,0.9)}
   else h+=mini(t,nl5,"5 LANGKAH SUPPORT PECAH",["Support = zon","Wick cucuk, tutup dalam: belum","Pecah sah: tutup luar zon","Retest gagal naik semula","Sahkan timeframe besar"],GOLD,S(I("Save sekarang")));
   return h}
 ]};
