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
//@pre VIDEO 101: TRENDLINE PECAH (batch 8, Siri Dilema 5, brief #9)
let D,a1,a2,SL,H0,L1,H1,L2,H2,brk;const PI=37,EX={a:4,b:68,H:620,y0:140,extra:[118.5,100]};
const lv=i=>D.l[a1]+SL*(i-a1);
function TLN(C,col=CY,q=1,to=66){const x1=C.X(a1),y1=C.Y(D.l[a1]),x2=C.X(to),y2=C.Y(lv(to));return q<=0?"":`<line x1="${x1}" y1="${y1}" x2="${lerp(x1,x2,q)}" y2="${lerp(y1,y2,q)}" stroke="${col}" stroke-width="6" stroke-linecap="round" filter="url(#gw)"/>`}
const V={full0:true,series:"Siri Dilema 5",stamp:`<span style="font-size:130px;white-space:nowrap">DAH TUKAR?</span>`,title:"TRENDLINE<br>PECAH",sub:"Cara betul baca",pill:"TRENDLINE PECAH CARA BETUL",cta:true,seed:true,q:"KOMEN: GARIS / STRUKTUR",
 get finIdx(){return I("Kau percaya")},msgRe:/^Trendline bukan/,m1:"TRENDLINE",m3:"Cuma pengesahan pada",m4:"STORY CHART",
 msgTimes:()=>[S(I("Trendline bukan")),W(I("Trendline bukan"),1),S(I("Ia cuma")),W(I("Ia cuma"),4)],
 cheat:["Trend naik = high dan low makin tinggi, bukan garis","Trendline pecah cuma lampu amaran","Harga selalu cucuk bawah garis, kemudian sambung naik","Tengok high seterusnya: gagal buat high baru, amaran kuat","Trend tukar bila low terakhir pecah dan candle tutup bawah"],
 groups:[{p:[0,1]}],red:[[0,1],[1,2]],
 stampT:()=>S(1)+0.6,
 init(){D=mk([[0,100],[8,106],[12,103.5],[20,110],[24,107.5],[32,114],[36,110.3],[46,116.5],[52,113],[58,115.3],[66,109],[68,109]],52,0.35);
  a1=loIdx(D,9,16);a2=loIdx(D,20,28);SL=(D.l[a2]-D.l[a1])/(a2-a1);H0=hiIdx(D,29,35);L1=loIdx(D,35,40);H1=hiIdx(D,42,50);L2=loIdx(D,49,55);H2=hiIdx(D,55,61);brk=L2+1;while(D.c[brk]>=D.l[L2])brk++},
 hits:()=>[S(1),S(I("Trend naik")),S(I("Itu definisi")),S(I("bukan garis")),S(I("Trendline pecah cuma")),S(I("Momentum")),S(I("Banyak kali")),S(I("kemudian")),S(I("Tengok high")),S(I("amaran makin")),S(I("Trend tukar")),S(I("Save sekarang"))],
 fl:()=>[[S(1),"#E0465A",.35],[S(I("amaran makin")),"#E0465A",.3],[S(I("Ni lima")),"#E7CE7C",.25]],
 hook(t){const C=chart(D,PI+1,{a:4,b:50,H:560,y0:140,extra:[118.5,100]});let h=TLN(C,CY,1,48)+C.svg;
  h+=ringS(C.X(PI),C.Y(D.l[PI]),60,RED)+chip(C.X(PI)+40,C.Y(D.l[PI])+120,"TRENDLINE PECAH!",RED,"#fff",46)+chip(250,190,"TREND NAIK",GOLD,"#0F1B33",44);return h},
 steps:[
  (t,a,b)=>{const C=chart(D,35,EX);const t1=S(I("Trend naik")),t2=S(I("Itu definisi")),t3=S(I("bukan garis"));let h=C.svg+popc(450,40,"APA ITU TREND NAIK?",GOLD,"#0F1B33",54,a+0.1,t);
   if(t>=t1){const pts=[a1,H0>a2?a2:a2,H0].length;const zz=[[a1,0],[hiIdx(D,15,22),1],[a2,0],[H0,1]].map(([i,u])=>[C.X(i),C.Y(u?D.h[i]:D.l[i])]);h+=poly(zz,GOLD,6,cl((t-t1)/0.8));
    [[hiIdx(D,15,22),"HH",0],[a2,"HL",1],[H0,"HH",0]].forEach(([i,s,lo],k)=>{h+=popc(C.X(i),lo?C.Y(D.l[i])+55:C.Y(D.h[i])-45,s,lo?CY:GOLD,"#0F1B33",38,t1+0.4+k*0.3,t)})}
   if(t>=t2)h+=popc(450,830,"ITU DEFINISI TREND",GOLD,"#0F1B33",50,t2,t);
   if(t>=t3)h+=TLN(C,MUTE,fade(t,t3,0.4),40)+xk(C.X(38),C.Y(lv(38))+70,t3+0.3,t,0.7);return h},
  (t,a,b)=>{const C=chart(D,PI+1,EX);const t1=S(I("Trendline pecah cuma")),t2=S(I("Momentum"));let h=TLN(C,CY,1,45)+C.svg+popc(450,40,"TRENDLINE PECAH",RED,"#fff",56,a+0.1,t);
   h+=ringS(C.X(PI),C.Y(D.l[PI]),55,GOLD);if(t>=t1+0.6)h+=popc(450,830,"CUMA LAMPU AMARAN",GOLD,"#0F1B33",52,t1+0.6,t);
   if(t>=t2)h+=popc(C.X(PI)+60,C.Y(D.h[H0])-40,"MOMENTUM PERLAHAN",MUTE,"#0F1B33",36,t2,t);return h},
  (t,a,b)=>{const t1=S(I("Banyak kali")),t2=S(I("kemudian"));const k=PI+1+prog(t,t2,t2+1.5,H1+1-PI-1);const C=chart(D,k,EX);let h=TLN(C,CY,1,50)+C.svg+popc(450,40,"CUCUK BAWAH, SAMBUNG NAIK",GOLD,"#0F1B33",46,a+0.1,t);
   if(t>=t1)h+=ringS(C.X(PI),C.Y(D.l[PI]),55,RED)+popc(C.X(PI)+30,C.Y(D.l[PI])+110,"CUCUK",RED,"#fff",40,t1+0.2,t);
   if(k>=H1+0.9)h+=tick(C.X(H1),C.Y(D.h[H1])-70,t2+1.5,t,0.8)+popc(450,830,"TREND SAMBUNG",GOLD,"#0F1B33",54,t2+1.6,t);return h},
  (t,a,b)=>{const t1=S(I("Tengok high")),t2=S(I("Kalau harga")),t3=S(I("amaran makin"));const k=H1+1+prog(t,t1,t2+0.8,H2+3-H1-1);const C=chart(D,k,EX);
   let h=`<line x1="${C.X(H1)}" x2="900" y1="${C.Y(D.h[H1])}" y2="${C.Y(D.h[H1])}" stroke="${GOLD}" stroke-width="4" stroke-dasharray="12 10"/>`+C.svg+popc(450,40,"TENGOK HIGH SETERUSNYA",GOLD,"#0F1B33",48,a+0.1,t)+popc(C.X(H1),C.Y(D.h[H1])-45,"HIGH",GOLD,"#0F1B33",36,a+0.3,t);
   if(k>=H2+2.5)h+=xk(C.X(H2),C.Y(D.h[H2])-70,t2+0.8,t,0.7)+popc(450,830,"GAGAL BUAT HIGH BARU",RED,"#fff",50,t2+0.9,t);
   if(t>=t3)h+=popc(C.X(H2)-40,C.Y(D.l[L2])+90,"AMARAN MAKIN KUAT",RED,"#fff",36,t3,t);return h},
  (t,a,b)=>{const nl=S(I("Ni lima"));let h="";
   if(t<nl){const t1=S(I("Trend tukar"));const k=H2+3+prog(t,t1,t1+2.2,brk+1-H2-3);const C=chart(D,k,EX);
    h+=`<line x1="${C.X(L2)}" x2="900" y1="${C.Y(D.l[L2])}" y2="${C.Y(D.l[L2])}" stroke="${CY}" stroke-width="5" stroke-dasharray="14 10"/>`+C.svg+popc(C.X(L2),C.Y(D.l[L2])+50,"LOW TERAKHIR",CY,"#0F1B33",34,a+0.2,t);
    h+=popc(450,40,"BILA TREND TUKAR?",GOLD,"#0F1B33",56,a+0.1,t);if(k>=brk+0.95)h+=ringS(C.X(brk),C.Y(D.c[brk]),40,RED)+popc(450,830,"LOW PECAH + TUTUP BAWAH",RED,"#fff",46,t1+2.2,t)}
   else h+=mini(t,nl,"5 LANGKAH TRENDLINE PECAH",["Trend = HH + HL, bukan garis","Pecah = lampu amaran","Selalu cucuk, sambung naik","Gagal high baru: amaran kuat","Tukar: low pecah, tutup bawah"],GOLD,S(I("Save sekarang")));
   return h}
 ]};
