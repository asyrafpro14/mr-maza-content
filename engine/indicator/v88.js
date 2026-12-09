function setC(D,i,o,c,h,l){D.o[i]=o;D.c[i]=c;D.h[i]=h;D.l[i]=l;if(i+1<D.n)D.o[i+1]=c}
function mk(pts,seed,z=0.3){const c=[];let k=0;const n=pts[pts.length-1][0]+1;for(let i=0;i<n;i++){while(k<pts.length-2&&i>pts[k+1][0])k++;const [i0,v0]=pts[k],[i1,v1]=pts[k+1];c.push(lerp(v0,v1,cl((i-i0)/((i1-i0)||1)))+(rnd(i*5.1+seed)-0.5)*2*z)}return ohlc(c,seed)}
function lvl(C,v,col,q,lab,w=5){if(q<=0)return"";const y=C.Y(v);return `<line x1="0" x2="${900*q}" y1="${y}" y2="${y}" stroke="${col}" stroke-width="${w}" stroke-dasharray="14 10"/>`+(lab?txt(10,y-14,lab,col,34,"start",q):"")}
function zone(C,lo,hi,col,q,lab,op=0.22){if(q<=0)return"";const y1=C.Y(hi),y2=C.Y(lo);return `<rect x="0" y="${y1}" width="${900*q}" height="${y2-y1}" fill="${col}" opacity="${op}"/><line x1="0" x2="${900*q}" y1="${y1}" y2="${y1}" stroke="${col}" stroke-width="3"/><line x1="0" x2="${900*q}" y1="${y2}" y2="${y2}" stroke="${col}" stroke-width="3"/>`+(lab?txt(14,y1-14,lab,col,34,"start",q):"")}
// kad checklist yang boleh di-screenshot, muncul masa suara sebut "Save sekarang" / "Screenshot"
function mini(t,t0,title,lines,col=GOLD,saveT){if(t<t0)return"";const q=back(Math.min(1,(t-t0)/0.35));const h=150+lines.length*112;let g=`<g transform="translate(450 ${60+h/2}) scale(${q}) translate(-450 ${-(60+h/2)})"><rect x="10" y="60" width="880" height="${h}" rx="30" fill="rgba(5,8,15,.95)" stroke="${col}" stroke-width="6"/>`+txt(450,140,title,col,56);
 lines.forEach((s,i)=>{const y=232+i*112,ti=t0+0.25+i*0.12;if(t<ti)return;g+=`<circle cx="72" cy="${y-14}" r="32" fill="${col}"/>`+txt(72,y,String(i+1),"#0F1B33",40)+txt(122,y,s,INK,37,"start")});
 return g+`</g>`+popc(450,60+h+66,"SAVE SEKARANG",RED,"#fff",54,saveT??t0+0.9,t)}
//@pre VIDEO 88: LAWAN TREND (batch 6, brief #8)
let H,B;const PTS=[[0,95],[4,99],[7,97.5],[11,102],[14,100.3],[18,104.5],[21,102.8],[25,107],[28,105.3],[32,109]];
const V={stamp:`<span style="font-size:140px;white-space:nowrap">LAWAN ARUS!</span>`,title:"BACA<br>TREND NAIK",sub:"Sebelum teka puncak",pill:"TREND CARA BETUL",cta:true,seed:true,q:"KOMEN: IKUT / TEKA",
 get finIdx(){return I("Kau ikut")},msgRe:/^Trend bukan/,m1:"TREND",m3:"Cuma arah pada",m4:"STORY CHART",
 msgTimes:()=>[S(I("Trend bukan")),W(I("Trend bukan"),1),S(I("Ia cuma")),W(I("Ia cuma"),4)],
 cheat:["Trend naik = HIGHER HIGH + HIGHER LOW","Terlalu tinggi BUKAN sebab untuk sell","Tanda higher low TERAKHIR","Trend lemah: higher low pecah + candle TUTUP bawah","Sebelum itu: baca pullback ikut arah trend"],
 groups:[{p:[0,1],until:2},{p:[2]}],red:[[1,2],[1,6],[1,7],[2,4]],
 stampT:()=>W(2,4),
 init(){H=mk(PTS,11,0.2);B=mk([...PTS,[35,106.6],[38,104]],11,0.2)},
 hits:()=>[S(1),W(2,4),S(I("Trend naik maksudnya")),S(I("trend masih")),S(I("Terlalu tinggi")),S(I("Harga tinggi")),S(I("Tanda higher")),S(I("Tanda awal")),S(I("baca pullback")),S(I("bukan teka")),S(I("Save sekarang"))],
 fl:()=>[[W(2,4),"#E0465A",.4],[S(I("Terlalu tinggi")),"#E0465A",.25],[S(I("Ni lima")),"#E7CE7C",.25]],
 hook(t){const e=W(2,5);const k=prog(t,0,e,33);const C=chart(H,k,{a:0,b:33,H:680,y0:60,extra:[110,94]});let h=C.svg;
  const ts=tAt(25,C,0,e);if(k>25.4)h+=popc(C.X(25)-80,C.Y(107)-70,"TERLALU TINGGI",RED,"#fff",38,ts,t)+popc(C.X(25)+30,C.Y(107)+80,"SELL",RED,"#fff",40,ts+0.3,t);
  const tu=tAt(31,C,0,e);if(k>31.2)h+=arrow(C.X(32)+30,C.Y(107),-1,170,GOLD,fade(t,tu,0.4),9)+xk(C.X(25)+150,C.Y(107)+80,tu+0.2,t,0.6);
  return h},
 steps:[
  (t,a,b)=>{const t1=S(I("Trend naik maksudnya")),t3=S(I("trend masih"));const k=prog(t,a,t1+3,33);const C=chart(H,k,{a:0,b:33,H:620,y0:140,extra:[110,94]});let h=C.svg;
   [4,11,18,25,32].forEach(i=>{if(k>i+0.6){const j=hiIdx(H,i-2,Math.min(33,i+2));h+=popc(C.X(j),C.Y(H.h[j])-45,"HH",GOLD,"#0F1B33",28,tAt(i,C,a,t1+3),t)}});
   [7,14,21,28].forEach(i=>{if(k>i+0.6){const j=loIdx(H,i-2,i+2);h+=popc(C.X(j),C.Y(H.l[j])+50,"HL",CY,"#0F1B33",28,tAt(i,C,a,t1+3),t)}});
   h+=popc(450,40,"HH + HL = TREND NAIK",GOLD,"#0F1B33",56,t1,t);if(t>=t3)h+=popc(450,860,"TREND MASIH HIDUP",GOLD,"#0F1B33",50,t3,t);return h},
  (t,a,b)=>{const t1=S(I("Terlalu tinggi")),t2=S(I("Harga tinggi"));const k=25+prog(t,t2,t2+1.8,8);const C=chart(H,k,{a:0,b:33,H:620,y0:140,extra:[110,94]});let h=C.svg;
   h+=popc(C.X(25),C.Y(107)-70,"TERLALU TINGGI?",RED,"#fff",36,t1+0.3,t);h+=popc(450,40,"BUKAN SEBAB UNTUK SELL",RED,"#fff",50,t1,t);
   if(t>=t2)h+=arrow(C.X(31)+30,C.Y(106),-1,190,GOLD,fade(t,t2,0.5),9)+popc(450,860,"TINGGI BOLEH JADI LEBIH TINGGI",GOLD,"#0F1B33",42,t2+0.3,t);return h},
  (t,a,b)=>{const C=chart(H,33,{a:0,b:33,H:620,y0:140,extra:[110,94]});const j=loIdx(H,26,30);let h=C.svg+lvl(C,H.l[j],GOLD,fade(t,S(I("Tanda higher"))+0.3,0.6),"HIGHER LOW TERAKHIR",6);
   h+=dot(C.X(j),C.Y(H.l[j]),GOLD,S(I("Tanda higher"))+0.2,t,13);h+=popc(450,40,"TANDA HIGHER LOW TERAKHIR",GOLD,"#0F1B33",46,S(I("Tanda higher")),t);
   const t2=S(I("Itu garis"));if(t>=t2)h+=popc(450,860,"GARIS PENTING TREND",CY,"#0F1B33",50,t2,t);return h},
  (t,a,b)=>{const t1=S(I("Tanda awal")),tp=W(I("Tanda awal"),9);const k=32+prog(t,t1+0.6,tp+1.2,7);const C=chart(B,k,{a:0,b:39,H:620,y0:140,extra:[110,94]});const j=loIdx(B,26,30),L=B.l[j];let h=lvl(C,L,GOLD,1,"HIGHER LOW",6)+C.svg;
   h+=popc(450,40,"TANDA AWAL TREND LEMAH",RED,"#fff",50,t1,t);let br=-1;for(let i=33;i<39;i++)if(B.c[i]<L){br=i;break}
   if(br>0&&k>br+0.9){const tb=tAt(br,C,t1+0.6,tp+1.2)+0.1;h+=ring(C.X(br),C.Y(B.c[br]),tb,t,RED,100,0.6,9)+popc(450,860,"PECAH + TUTUP BAWAH",RED,"#fff",48,tb,t)+tick(780,860,tb+0.3,t,0.55)}return h},
  (t,a,b)=>{const nl=S(I("Ni lima"));let h="";
   if(t<nl){const C=chart(H,33,{a:0,b:33,H:600,y0:150,extra:[110,94]});const j=loIdx(H,26,30);h+=lvl(C,H.l[j],GOLD,1,"HIGHER LOW",5)+C.svg;const t1=S(I("Sebelum itu")),t2=S(I("baca pullback")),t3=S(I("bukan teka"));
    h+=popc(450,40,"SELAGI STRUKTUR KEKAL",CY,"#0F1B33",50,t1,t);if(t>=t2)h+=ring(C.X(j),C.Y(H.l[j]),t2,t,GOLD,120,0.7,9)+popc(C.X(j),C.Y(H.l[j])+80,"PULLBACK",GOLD,"#0F1B33",38,t2+0.1,t)+popc(450,780,"BACA PULLBACK IKUT TREND",GOLD,"#0F1B33",44,t2,t);
    if(t>=t3){const p=hiIdx(H,30,33);h+=popc(C.X(p)-40,C.Y(H.h[p])-60,"TEKA PUNCAK",RED,"#fff",36,t3,t)+xk(C.X(p)+90,C.Y(H.h[p])-60,t3+0.2,t,0.5)}}
   else h+=mini(t,nl,"5 LANGKAH BACA TREND",["HH + HL = trend naik","Terlalu tinggi bukan sebab sell","Tanda higher low terakhir","Pecah + TUTUP bawah = lemah","Baca pullback, bukan teka puncak"],GOLD,S(I("Save sekarang")));
   return h}
 ]};
