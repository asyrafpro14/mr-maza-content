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
function rIdx(R,a,b){let k=a;for(let i=a;i<b;i++)if(R[i]>R[k])k=i;return k}
//@pre VIDEO 99: RSI OVERBOUGHT VS TREND (batch 8, Siri Dilema 3, brief #6)
let D,R,h1,h2,h3,l1,l2,r1,r2,brk;
const RO=(C,k,o={})=>osc(C,k,{y0:580,H:190,range:[0,100],lines:[{arr:R,col:PU,w:6,glow:true}],levels:[{v:70,col:RED,label:"70"},{v:30,col:GOLD,label:"30"}],title:"RSI 14",...o});
const V={full0:true,series:"Siri Dilema 3",stamp:`<span style="font-size:130px;white-space:nowrap">IKUT MANA?</span>`,title:"RSI VS<br>TREND",sub:"Cara betul baca",pill:"RSI DALAM TREND CARA BETUL",cta:true,seed:true,q:"KOMEN: RSI / TREND",
 get finIdx(){return I("RSI atau trend")},msgRe:/^Indicator bukan/,m1:"INDICATOR",m3:"Cuma pengesahan pada",m4:"STORY CHART",
 msgTimes:()=>[S(I("Indicator bukan")),W(I("Indicator bukan"),1),S(I("Ia cuma")),W(I("Ia cuma"),4)],
 cheat:["Struktur dulu: high dan low makin tinggi = trend naik","Trend kuat: RSI boleh duduk atas 70 lama","Dalam trend naik, RSI rehat sekitar 40 hingga 50","Perhati: harga buat high baru, RSI tak ikut","Trend tukar bila struktur pecah: low lebih rendah"],
 groups:[{p:[0,1,2]}],red:[[0,2],[1,2]],
 stampT:()=>S(2)+0.5,
 init(){D=mk([[0,100],[12,103],[28,116],[34,109.8],[42,121],[48,114.8],[54,124.2],[60,117],[66,110],[68,110]],33,0.9);R=rsi(D.c,14);
  h1=hiIdx(D,24,32);l1=loIdx(D,31,38);h2=hiIdx(D,38,46);l2=loIdx(D,44,51);h3=hiIdx(D,50,58);r1=rIdx(R,38,46);r2=rIdx(R,50,57);
  brk=l2+1;while(brk<D.n-1&&D.c[brk]>=D.l[l2])brk++},
 hits:()=>[S(1),S(2),S(I("Tengok struktur")),S(I("High lebih")),S(I("itu trend")),S(I("RSI boleh")),S(I("Overbought bukan")),S(I("RSI selalu")),S(I("bukan bawah")),S(I("harga buat high")),S(I("Trend hanya")),S(I("Harga buat low")),S(I("Save sekarang"))],
 fl:()=>[[S(1),"#E0465A",.35],[S(I("Overbought bukan")),"#E0465A",.3],[S(I("Ni lima")),"#E7CE7C",.25]],
 hook(t){const C=chart(D,31,{a:8,b:46,H:380,y0:90,extra:[123,100]});const O=RO(C,31,{y0:520,H:200,zones:[[70,100,RED,0.2]]});
  let h=C.svg+O.svg+chip(260,150,"TREND NAIK",GOLD,"#0F1B33",46)+arrow(C.X(14),C.Y(104)+40,-1,C.Y(104)-C.Y(116),GOLD,1,9);
  h+=ringS(C.X(26),O.Y(R[26]),42,RED)+chip(560,800,"RSI OVERBOUGHT",RED,"#fff",48);return h},
 steps:[
  (t,a,b)=>{const C=chart(D,57,{a:8,b:68,H:620,y0:140,extra:[126,100]});let h=C.svg;const t1=S(I("High lebih")),t2=S(I("itu trend"));
   h+=popc(450,40,"TENGOK STRUKTUR DULU",GOLD,"#0F1B33",54,a+0.1,t);
   if(t>=t1){const pts=[h1,l1,h2,l2,h3].map((i,k)=>[C.X(i),C.Y(k%2?D.l[i]:D.h[i])]);h+=poly(pts,GOLD,6,cl((t-t1)/0.8));
    [[h2,"HH",0],[l1,"HL",1],[l2,"HL",1],[h3,"HH",0]].forEach(([i,s,lo],k)=>{h+=popc(C.X(i),lo?C.Y(D.l[i])+55:C.Y(D.h[i])-45,s,lo?CY:GOLD,"#0F1B33",38,t1+0.2+k*0.25,t)})}
   if(t>=t2)h+=popc(450,830,"HIGH + LOW MAKIN TINGGI = TREND NAIK",GOLD,"#0F1B33",38,t2,t);return h},
  (t,a,b)=>{const C=chart(D,31,{a:8,b:46,H:400,y0:140,extra:[123,100]});const O=RO(C,31,{zones:[[70,100,RED,0.22]]});const t1=S(I("RSI boleh")),t2=S(I("Overbought bukan"));
   let h=C.svg+O.svg+popc(450,40,"RSI ATAS 70 LAMA",RED,"#fff",54,a+0.1,t);
   if(t>=t1)h+=band(O.Y(100),O.Y(70),RED,fade(t,t1,0.6),0.12)+arrow(C.X(40),C.Y(110),-1,C.Y(110)-C.Y(119),GOLD,fade(t,t1+0.3,0.4),9)+popc(C.X(40)-40,C.Y(108)+40,"HARGA TERUS NAIK",GOLD,"#0F1B33",36,t1+0.4,t);
   if(t>=t2)h+=popc(450,830,"OVERBOUGHT BUKAN MESTI TURUN",RED,"#fff",42,t2,t);return h},
  (t,a,b)=>{const C=chart(D,51,{a:8,b:56,H:400,y0:140,extra:[123,100]});const t1=S(I("RSI selalu")),t2=S(I("bukan bawah"));const O=RO(C,51,{zones:t>=t1?[[40,50,GOLD,0.3]]:[]});
   let h=C.svg+O.svg+popc(450,40,"TREND NAIK: RSI REHAT DI MANA?",GOLD,"#0F1B33",42,a+0.1,t);
   if(t>=t1){h+=ringS(C.X(l1),O.Y(R[l1]),30,GOLD)+ringS(C.X(l2),O.Y(R[l2]),30,GOLD)+popc(660,O.Y(18),"40 HINGGA 50",GOLD,"#0F1B33",34,t1+0.3,t)}
   if(t>=t2)h+=popc(450,830,"BUKAN BAWAH 30",RED,"#fff",52,t2,t);return h},
  (t,a,b)=>{const C=chart(D,58,{a:8,b:62,H:400,y0:140,extra:[126,100]});const O=RO(C,58);const p=I("harga buat high"),t1=S(p),t2=W(p,5);
   let h=C.svg+O.svg+popc(450,40,"YANG PATUT KAU PERHATI",GOLD,"#0F1B33",50,a+0.1,t);
   h+=seg2(C.X(h2),C.Y(D.h[h2])-14,C.X(h3),C.Y(D.h[h3])-14,GOLD,t1,t,7,0.5);if(t>=t1)h+=popc(C.X(h3)-20,C.Y(D.h[h3])-60,"HIGH BARU",GOLD,"#0F1B33",36,t1+0.3,t);
   h+=seg2(C.X(r1),O.Y(R[r1])-10,C.X(r2),O.Y(R[r2])-10,RED,t2,t,7,0.5);if(t>=t2)h+=popc(450,830,"RSI TAK MAMPU IKUT",RED,"#fff",50,t2+0.3,t);return h},
  (t,a,b)=>{const nl=S(I("Ni lima"));let h="";
   if(t<nl){const t1=S(I("Trend hanya")),t2=S(I("Harga buat low"));const k=56+prog(t,t1,t2+0.8,brk+2-56);const C=chart(D,k,{a:8,b:68,H:620,y0:140,extra:[126,100]});
    h+=`<line x1="${C.X(l2)}" x2="900" y1="${C.Y(D.l[l2])}" y2="${C.Y(D.l[l2])}" stroke="${CY}" stroke-width="5" stroke-dasharray="14 10"/>`+C.svg+popc(C.X(l2)+20,C.Y(D.l[l2])+50,"LOW TERAKHIR",CY,"#0F1B33",34,a+0.3,t);
    h+=popc(450,40,"TREND TUKAR BILA STRUKTUR PECAH",GOLD,"#0F1B33",42,a+0.1,t);
    if(k>=brk+0.9)h+=xk(C.X(brk)-90,C.Y(D.l[brk])+70,t2,t,0.8)+popc(450,830,"LOW LEBIH RENDAH",RED,"#fff",52,t2+0.1,t)}
   else h+=mini(t,nl,"5 LANGKAH RSI DALAM TREND",["Struktur dulu: HH dan HL","Trend kuat: RSI atas 70 lama","Rehat sekitar 40 hingga 50","Awas: high baru, RSI lemah","Trend tukar bila low pecah"],GOLD,S(I("Save sekarang")));
   return h}
 ]};
