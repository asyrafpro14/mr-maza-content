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
//@pre VIDEO 103: BAHU KANAN / HEAD AND SHOULDERS (batch 8, brief #10)
let D,LS,N1,HD,N2,RS,SLN,BRK,RT;const EX={a:2,b:57,H:620,y0:140,extra:[118,102]};
const nl=i=>D.l[N1]+SLN*(i-N1);
function NL(C,t0,t,col=CY){if(t<t0)return"";const q=ease((t-t0)/0.6),x1=C.X(N1-6),x2=C.X(56),y1=C.Y(nl(N1-6)),y2=C.Y(nl(56));return `<line x1="${x1}" y1="${y1}" x2="${lerp(x1,x2,q)}" y2="${lerp(y1,y2,q)}" stroke="${col}" stroke-width="6" stroke-linecap="round" filter="url(#gw)"/>`}
const V={full0:true,stamp:`<span style="font-size:130px;white-space:nowrap">TUNGGU!</span>`,title:"HEAD AND<br>SHOULDERS",sub:"Cara betul baca",pill:"HEAD AND SHOULDERS CARA BETUL",cta:true,seed:true,q:"KOMEN: MASUK / TUNGGU",
 get finIdx(){return I("Bahu kanan siap")},msgRe:/^Pattern bukan/,m1:"PATTERN",m3:"Cuma pengesahan pada",m4:"STORY CHART",
 msgTimes:()=>[S(I("Pattern bukan")),W(I("Pattern bukan"),1),S(I("Ia cuma")),W(I("Ia cuma"),4)],
 cheat:["Tiga puncak: tengah paling tinggi (kepala), kiri dan kanan (bahu)","Neckline: sambung low antara bahu dan kepala","Harga masih atas neckline: pattern belum siap","Pattern sah bila harga pecah neckline dengan jelas","Lepas pecah, harga kadang uji semula neckline dari bawah"],
 groups:[{p:[0,1]}],red:[[0,4],[1,1]],
 stampT:()=>S(1)+0.6,
 init(){D=mk([[0,100],[13,112],[18,108],[25,116],[31,108.3],[37,112],[41,108.6],[44,105.5],[48,108],[55,103],[57,103]],71,0.3);
  LS=hiIdx(D,10,17);N1=loIdx(D,16,21);HD=hiIdx(D,22,28);N2=loIdx(D,29,34);RS=hiIdx(D,35,40);SLN=(D.l[N2]-D.l[N1])/(N2-N1);BRK=40;while(D.c[BRK]>=nl(BRK))BRK++;RT=hiIdx(D,45,51)},
 hits:()=>[S(1),S(I("Tiga puncak")),S(I("itu kepala")),S(I("itu bahu")),S(I("Lukis neckline")),S(I("Sambung low")),S(I("Selagi")),S(I("Ia masih")),S(I("Pattern sah")),S(I("Lepas pecah")),S(I("harga kadang")),S(I("Save sekarang"))],
 fl:()=>[[S(1),"#E0465A",.35],[S(I("Pattern sah")),"#E7CE7C",.3],[S(I("Ni lima")),"#E7CE7C",.25]],
 hook(t){const C=chart(D,RS+3,{a:2,b:45,H:560,y0:150,extra:[118,104]});let h=NL(C,-1,t)+C.svg;
  h+=ringS(C.X(RS),C.Y(D.h[RS]),55,GOLD)+chip(C.X(RS)-40,C.Y(D.h[RS])-90,"BAHU KANAN",GOLD,"#0F1B33",38)+chip(C.X(RS)+70,C.Y(D.h[RS])-175,"SELL?",RED,"#fff",44);
  h+=chip(250,C.Y(nl(10))+70,"NECKLINE BELUM PECAH",CY,"#0F1B33",34);return h},
 steps:[
  (t,a,b)=>{const C=chart(D,RS+3,EX);const t1=S(I("Tiga puncak")),t2=S(I("itu kepala")),t3=S(I("itu bahu"));let h=C.svg+popc(450,40,"TIGA PUNCAK",GOLD,"#0F1B33",58,a+0.1,t);
   if(t>=t1)[LS,HD,RS].forEach((i,k)=>{h+=dot(C.X(i),C.Y(D.h[i])-20,GOLD,t1+k*0.2,t,12)});
   if(t>=t2)h+=popc(C.X(HD),C.Y(D.h[HD])-70,"KEPALA",GOLD,"#0F1B33",42,t2,t);
   if(t>=t3)h+=popc(C.X(LS),C.Y(D.h[LS])-70,"BAHU",CY,"#0F1B33",40,t3,t)+popc(C.X(RS),C.Y(D.h[RS])-70,"BAHU",CY,"#0F1B33",40,t3+0.2,t);return h},
  (t,a,b)=>{const C=chart(D,RS+3,EX);const t1=S(I("Sambung low"));let h=NL(C,t1+0.3,t)+C.svg+popc(450,40,"LUKIS NECKLINE",CY,"#0F1B33",58,a+0.1,t);
   if(t>=t1)h+=dot(C.X(N1),C.Y(D.l[N1]),CY,t1,t,12)+dot(C.X(N2),C.Y(D.l[N2]),CY,t1+0.2,t,12);if(t>=t1+0.9)h+=popc(450,830,"SAMBUNG LOW ANTARA BAHU + KEPALA",CY,"#0F1B33",38,t1+0.9,t);return h},
  (t,a,b)=>{const C=chart(D,RS+3,EX);const t1=S(I("Selagi")),t2=S(I("pattern belum")),t3=S(I("Ia masih"));let h=NL(C,-1,t)+C.svg+popc(450,40,"HARGA MASIH ATAS NECKLINE",GOLD,"#0F1B33",46,a+0.1,t);
   if(t>=t1)h+=band(C.Y(D.h[HD]),C.Y(nl(RS+2)),GOLD,fade(t,t1,0.5),0.08);if(t>=t2)h+=popc(C.X(RS)-20,C.Y(D.l[RS+2])+90,"BELUM SIAP",RED,"#fff",44,t2,t);
   if(t>=t3)h+=popc(450,830,"BOLEH JADI PULLBACK BIASA",GOLD,"#0F1B33",44,t3,t);return h},
  (t,a,b)=>{const t1=S(I("Pattern sah"));const k=RS+3+prog(t,t1,t1+1.8,BRK+2-RS-3);const C=chart(D,k,EX);let h=NL(C,-1,t)+C.svg+popc(450,40,"BILA PATTERN SAH?",GOLD,"#0F1B33",54,a+0.1,t);
   if(k>=BRK+0.95)h+=ringS(C.X(BRK),C.Y(D.c[BRK]),45,RED)+tick(C.X(BRK)+110,C.Y(D.c[BRK])+40,t1+1.4,t,0.8)+popc(450,830,"PECAH NECKLINE DENGAN JELAS",RED,"#fff",44,t1+1.5,t);return h},
  (t,a,b)=>{const nl5=S(I("Ni lima"));let h="";
   if(t<nl5){const t1=S(I("harga kadang"));const k=BRK+2+prog(t,a,t1+1.5,RT+2-BRK-2);const C=chart(D,k,EX);h+=NL(C,-1,t)+C.svg+popc(450,40,"LEPAS PECAH",GOLD,"#0F1B33",56,a+0.1,t);
    if(k>=RT+0.95)h+=ringS(C.X(RT),C.Y(D.h[RT]),45,CY)+popc(450,830,"UJI SEMULA NECKLINE DARI BAWAH",CY,"#0F1B33",40,t1+1.3,t)}
   else h+=mini(t,nl5,"5 LANGKAH HEAD AND SHOULDERS",["3 puncak: kepala + 2 bahu","Neckline: sambung low","Atas neckline: belum siap","Sah bila pecah neckline","Kadang uji semula dari bawah"],GOLD,S(I("Save sekarang")));
   return h}
 ]};
