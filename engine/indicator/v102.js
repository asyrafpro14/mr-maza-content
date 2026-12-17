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
//@pre VIDEO 102: MORNING STAR (batch 8, Siri Candle 6, brief #4)
let D;const AY=v=>840-v*6.2,XS=[230,450,670],CW=150;
function three(cs,q=[1,1,1]){let h="";cs.forEach((c,i)=>{if(q[i]>0)h+=bigC(XS[i],c[0],c[1],c[2],c[3],AY,CW,c[1]>=c[0]?GOLD:RED,q[i])});return h}
function midL(v,col,t0,t,lab){if(t<t0)return"";const q=ease((t-t0)/0.4);return `<line x1="${XS[0]-110}" x2="${lerp(XS[0]-110,860,q)}" y1="${AY(v)}" y2="${AY(v)}" stroke="${col}" stroke-width="5" stroke-dasharray="14 10"/>`+(lab?popc(XS[1],AY(v)-48,lab,col,"#0F1B33",32,t0+0.2,t):"")}
const MS=[[85,35,88,32],[28,25,33,20],[28,72,75,26]],RS=[[85,35,88,32],[28,25,33,20],[27,47,51,25]],ES=[[35,85,88,32],[92,95,100,88],[92,48,94,45]];
const V={full0:true,series:"Siri Candle 6",stamp:`<span style="font-size:130px;white-space:nowrap">PUSING?</span>`,title:"MORNING<br>STAR",sub:"Cara betul baca",pill:"MORNING STAR CARA BETUL",cta:true,seed:true,q:"KOMEN: PUSING / REHAT",
 get finIdx(){return I("Candle ketiga tak")},msgRe:/^Candle bukan/,m1:"CANDLE",m3:"Cuma pengesahan pada",m4:"STORY CHART",
 msgTimes:()=>[S(I("Candle bukan")),W(I("Candle bukan"),1),S(I("Ia cuma")),W(I("Ia cuma"),4)],
 cheat:["Muncul lepas harga turun: candle 1 merah dan besar","Candle 2 kecil: doji atau body pendek","Candle 3 hijau, tutup melepasi separuh body candle 1","Candle 3 tak sampai separuh: rehat, bukan pusing","Terbalik lepas harga naik: evening star"],
 groups:[{p:[0,1,2,3]}],red:[[3,1],[3,4]],
 stampT:()=>S(3)+0.5,
 init(){D=mk([[0,112],[9,107.5],[13,109],[22,103.4],[23,103.4],[30,105.5]],61,0.3);setC(D,23,103.4,100.4,103.6,100.1);setC(D,24,100.2,100.0,100.6,99.5);setC(D,25,100.1,102.7,102.9,99.9);setC(D,26,102.7,103.4,103.9,102.4);setC(D,27,103.4,104.6,104.9,103.1);setC(D,28,104.6,104.3,105.1,103.9);setC(D,29,104.3,105.5,105.8,104.1)},
 hits:()=>[S(1),S(2),S(3),S(I("Ia mesti")),S(I("Candle pertama")),S(I("Candle kedua")),S(I("Penjual")),S(I("Candle ketiga hijau")),S(I("Itu pengesahan")),S(I("Kalau candle")),S(I("bukan pusing")),S(I("Terbalikkan")),S(I("namanya")),S(I("Save sekarang"))],
 fl:()=>[[S(2),"#E7CE7C",.3],[S(I("bukan pusing")),"#E0465A",.3],[S(I("Ni lima")),"#E7CE7C",.25]],
 hook(t){const C=chart(D,26,{a:10,b:30,H:520,y0:160,extra:[110.5,98.8]});let h=C.svg;
  h+=`<rect x="${C.X(23)-40}" y="${C.Y(103.8)-20}" width="${C.X(25)-C.X(23)+80}" height="${C.Y(99.4)-C.Y(103.8)+40}" rx="18" fill="none" stroke="${GOLD}" stroke-width="6" filter="url(#gw)"/>`;
  [[23,"1",RED,"#fff"],[24,"2",MUTE,"#0F1B33"],[25,"3",GOLD,"#0F1B33"]].forEach(([i,s,c,f])=>{h+=`<circle cx="${C.X(i)}" cy="${C.Y(103.8)-60}" r="22" fill="${c}"/>`+txt(C.X(i),C.Y(103.8)-50,s,f,30)});
  h+=chip(170,780,"1 MERAH BESAR",RED,"#fff",36)+chip(470,780,"2 KECIL",MUTE,"#0F1B33",36)+chip(730,780,"3 HIJAU",GOLD,"#0F1B33",36);return h},
 steps:[
  (t,a,b)=>{const t1=S(I("Ia mesti")),t2=S(I("Candle pertama"));const C=chart(D,24,{a:4,b:31,H:620,y0:140,extra:[113,98.8]});let h=C.svg+popc(450,40,"LOKASI DULU",GOLD,"#0F1B33",58,a+0.1,t);
   if(t>=t1)h+=arrow(C.X(11),C.Y(110.5),1,C.Y(104.5)-C.Y(110.5),RED,fade(t,t1,0.5),9)+popc(C.X(11)+40,C.Y(111.2)-30,"LEPAS HARGA TURUN",RED,"#fff",38,t1+0.2,t);
   if(t>=t2)h+=ringS(C.X(23),C.Y(102),70,RED)+popc(450,830,"CANDLE 1: MERAH + BESAR",RED,"#fff",46,t2+0.2,t);return h},
  (t,a,b)=>{const t1=S(I("Candle kedua")),t2=S(I("Doji")),t3=S(I("Penjual"));let h=popc(450,40,"CANDLE 2: KECIL",GOLD,"#0F1B33",56,a+0.1,t)+three(MS,[1,fade(t,t1,0.3),0]);
   if(t>=t2)h+=ringS(XS[1],AY(26),75,GOLD)+popc(XS[1]+60,AY(5)+10,"DOJI / BODY PENDEK",GOLD,"#0F1B33",34,t2,t);
   if(t>=t3)h+=popc(450,830,"PENJUAL HILANG TENAGA",RED,"#fff",48,t3,t);return h},
  (t,a,b)=>{const p=I("Candle ketiga hijau"),t1=S(p),t2=W(p,4),t3=S(I("Itu pengesahan"));const g=fade(t,t1,0.3),gr=cl((t-t1)/1.2);const c3=[28,lerp(29,72,gr),lerp(30,75,gr),26];
   let h=popc(450,40,"CANDLE 3: HIJAU",GOLD,"#0F1B33",56,a+0.1,t)+midL(60,CY,t2,t,"SEPARUH BODY")+three([MS[0],MS[1],c3],[1,1,g]);
   if(t>=t3)h+=tick(XS[2]+130,AY(72),t3,t,0.8)+popc(450,830,"TUTUP ATAS SEPARUH = PENGESAHAN",GOLD,"#0F1B33",40,t3,t);return h},
  (t,a,b)=>{const t1=S(I("Kalau candle")),t2=S(I("itu baru")),t3=S(I("bukan pusing"));let h=popc(450,40,"TAK SAMPAI SEPARUH?",RED,"#fff",52,a+0.1,t)+midL(60,CY,a,t,"SEPARUH BODY")+three(RS,[1,1,fade(t,t1,0.3)]);
   if(t>=t1+0.6)h+=arrow(XS[2],AY(49)-20,-1,AY(49)-AY(58)-10,RED,fade(t,t1+0.6,0.4),7)+xk(XS[2]+120,AY(60)-60,t1+0.9,t,0.7);
   if(t>=t2)h+=popc(450,830,"REHAT, BUKAN PUSING",RED,"#fff",52,t2,t);return h},
  (t,a,b)=>{const nl=S(I("Ni lima"));let h="";
   if(t<nl){const t1=S(I("Terbalikkan")),t2=S(I("namanya"));h+=popc(450,40,"LEPAS HARGA NAIK",GOLD,"#0F1B33",54,a+0.1,t)+three(ES,[fade(t,t1,0.3),fade(t,t1+0.3,0.3),fade(t,t1+0.6,0.3)])+midL(60,CY,t1+0.9,t,"");
    if(t>=t2)h+=popc(450,830,"EVENING STAR",RED,"#fff",60,t2,t)}
   else h+=mini(t,nl,"5 LANGKAH MORNING STAR",["Lepas turun: merah besar","Candle 2 kecil / doji","Hijau tutup atas separuh","Tak sampai separuh: rehat","Terbalik: evening star"],GOLD,S(I("Save sekarang")));
   return h}
 ]};
