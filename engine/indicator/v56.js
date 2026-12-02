//@pre VIDEO 56: TIMEFRAME BERCANGGAH (Grand Finale batch 3, #40)
function mk(pts,seed,z=0.35){const c=[];let k=0;const n=pts[pts.length-1][0]+1;for(let i=0;i<n;i++){while(k<pts.length-2&&i>pts[k+1][0])k++;const [i0,v0]=pts[k],[i1,v1]=pts[k+1];c.push(lerp(v0,v1,cl((i-i0)/((i1-i0)||1)))+(rnd(i*5.1+seed)-0.5)*2*z)}return ohlc(c,seed)}
function frame(x,y,w,h,col,lab,q=1){return q<=0?"":`<g opacity="${q}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="rgba(5,8,15,.55)" stroke="${col}" stroke-width="4"/>`+`<rect x="${x+16}" y="${y+14}" width="${lab.length*22+40}" height="50" rx="10" fill="${col}"/>`+txt(x+36+lab.length*11,y+52,lab,"#0F1B33",38)+`</g>`}
function mini(D,k,x,y,w,h,opt={}){const C=chart(D,k,Object.assign({H:h,y0:0},opt));return{svg:`<g transform="translate(${x} ${y}) scale(${w/900} 1)">${C.svg}</g>`,C,X:i=>x+C.X(i)*w/900,Y:v=>y+C.Y(v)}}
let H4,M30,M30b,H4b,CH,CM,HM;
const V={stamp:`<span style="font-size:140px;white-space:nowrap">IKUT MANA?</span>`,title:"TIMEFRAME<br>BERCANGGAH",sub:"Cara betul bila",pill:"TIMEFRAME BERCANGGAH",cta:true,seed:true,qfin:true,q:"KOMEN SATU JE",
 msgRe:/^Timeframe bukan/,m1:"TIMEFRAME",m3:"Cuma cara kau baca",
 msgTimes:()=>[S(I("Timeframe bukan")),W(I("Timeframe bukan"),1),S(I("Ia cuma")),W(I("Ia cuma"),5)],
 cheat:["Timeframe besar tentukan arah, kecil tunjuk gerak","M30 turun dalam H4 naik: selalunya cuma pullback","Jangan lawan H4 sebab M30 nampak cantik","Tunggu M30 buat struktur selari dengan H4 semula","Dua-dua tak selari? Duduk tepi lebih murah dari teka"],
 groups:[{p:[0,1,2]}],red:[[0,2],[1,2],[2,1],[2,3]],
 stampT:()=>W(2,3),
 init(){H4=mk([[0,100],[10,106],[14,103.6],[24,110],[29,107],[36,113]],3,0.4);
  M30=mk([[0,110],[24,107.1],[30,107.6]],5,0.22);
  M30b=mk([[0,110],[14,106.4],[19,108.3],[25,107.4],[30,108.9],[33,108.2],[40,111]],7,0.22);
  CH=mk([[0,100],[6,103],[12,100.5],[18,103.2],[24,100.6],[30,102.8]],9,0.5);CM=mk([[0,100],[5,101.6],[9,99.6],[14,101.8],[19,99.4],[24,101.4],[30,100]],11,0.45)},
 hits:()=>[S(0),S(1),S(2),W(2,3),S(I("Timeframe besar")),S(I("Timeframe kecil")),S(I("selalunya")),S(I("Bukan trend")),S(I("Jangan lawan")),S(I("Itu cara")),S(I("Tunggu M30")),S(I("Kalau dua")),S(I("Duduk tepi"))],
 fl:()=>[[S(2),"#E0465A",.35],[S(I("Itu cara")),"#E0465A",.35],[S(I("Duduk tepi")),"#E7CE7C",.25]],
 hook(t){let h="";const a=mini(H4,prog(t,0,S(1),36),20,90,410,520,{a:0,b:36});h+=frame(0,0,450,700,GOLD,"H4",fade(t,0,0.2))+a.svg;
  if(t>=W(0,2))h+=`<g transform="translate(225 640)">`+chip(0,0,"NAIK",GOLD,"#0F1B33",48,back((t-W(0,2))/0.25)*0+1)+`</g>`;
  const t1=S(1);if(t>=t1){const b=mini(M30,prog(t,t1,S(2),30),470,90,410,520,{a:0,b:30});h+=frame(450,0,450,700,RED,"M30",fade(t,t1,0.2))+b.svg;if(t>=W(1,2))h+=chip(675,640,"TURUN",RED,"#fff",48)}
  if(t>=S(2))h+=popc(450,800,"?",INK,"#0F1B33",90,S(2),t);return h},
 steps:[
  (t,a,b)=>{let h="";const k=prog(t,a,S(I("Timeframe kecil")),37);const C=chart(H4,k,{a:0,b:37,H:560,y0:120});h+=frame(-10,90,920,620,GOLD,"H4",1)+C.svg;
   const t1=W(I("Timeframe besar"),2);if(t>=t1)h+=`<line x1="80" y1="${C.Y(101)}" x2="${lerp(80,860,ease((t-t1)/0.6))}" y2="${lerp(C.Y(101),C.Y(113),ease((t-t1)/0.6))}" stroke="${GOLD}" stroke-width="14" stroke-linecap="round" opacity=".55"/>`+popc(450,40,"BESAR = ARAH",GOLD,"#0F1B33",60,t1,t);
   const t2=S(I("Timeframe kecil"));if(t>=t2){const m=mini(M30,prog(t,t2,t2+1.6,30),560,500,320,170,{a:0,b:30});h+=`<rect x="545" y="470" width="350" height="230" rx="16" fill="rgba(5,8,15,.92)" stroke="${CY}" stroke-width="4" opacity="${fade(t,t2)}"/>`+m.svg+popc(720,460,"M30",CY,"#0F1B33",34,t2,t);
    h+=popc(450,800,"KECIL = GERAK DALAM ARAH TU",CY,"#0F1B33",44,W(I("Timeframe kecil"),3),t)}return h},
  (t,a,b)=>{let h="";const C=chart(H4,36,{a:0,b:37,H:380,y0:80});h+=C.svg;const z=W(I("M30 turun"),3);const q=fade(t,z,0.4);
   const x1=C.X(24)-C.cw/2,x2=C.X(29)+C.cw/2,y1=C.Y(110.8),y2=C.Y(106.2);h+=`<rect x="${x1}" y="${y1}" width="${x2-x1}" height="${y2-y1}" fill="${CY}" opacity="${0.15*q}" stroke="${CY}" stroke-width="4" stroke-opacity="${q}"/>`;
   if(t>=z){h+=`<line x1="${x1}" y1="${y2}" x2="40" y2="500" stroke="${CY}" stroke-width="3" opacity="${q}"/><line x1="${x2}" y1="${y2}" x2="860" y2="500" stroke="${CY}" stroke-width="3" opacity="${q}"/>`;
    const m=mini(M30,prog(t,z,S(I("selalunya")),30),40,520,820,280,{a:0,b:30});h+=`<rect x="30" y="500" width="840" height="320" rx="16" fill="rgba(5,8,15,.8)" stroke="${CY}" stroke-width="4" opacity="${q}"/>`+m.svg+popc(110,520,"M30",CY,"#0F1B33",34,z,t)}
   h+=popc(450,30,"PULLBACK",CY,"#0F1B33",64,S(I("selalunya"))+0.3,t);if(t>=S(I("Bukan trend")))h+=popc(450,850,"BUKAN TREND BARU",RED,"#fff",48,S(I("Bukan trend")),t);return h},
  (t,a,b)=>{let h="";const sT=S(I("Itu cara"));if(t<sT){const m=mini(M30,prog(t,a,a+1.4,30),40,120,820,520,{a:0,b:30});h+=frame(20,90,860,600,RED,"M30",1)+m.svg+popc(640,580,"SELL?",RED,"#fff",50,W(I("Jangan lawan"),2),t)+popc(450,780,"M30 NAMPAK CANTIK",RED,"#fff",44,W(I("Jangan lawan"),6),t)}
   else{const k=29+prog(t,sT,sT+1.6,7);const C=chart(H4,k,{a:0,b:37,H:560,y0:120});h+=frame(-10,90,920,620,GOLD,"H4",1)+C.svg+xk(C.X(28),C.Y(106)+80,sT+0.2,t,0.8)+popc(450,800,"KENA SAPU",RED,"#fff",60,W(I("Itu cara"),3),t)}
   h+=popc(450,30,"JANGAN LAWAN H4",GOLD,"#0F1B33",56,a+0.2,t);return h},
  (t,a,b)=>{let h="";const k=prog(t,a,b-0.6,41);const C=chart(M30b,k,{a:0,b:41,H:560,y0:140});h+=frame(-10,110,920,620,CY,"M30",1)+C.svg;const lh=hiIdx(M30b,16,22),hl=loIdx(M30b,22,28),ll=loIdx(M30b,10,17);
   const t1=W(I("Tunggu M30"),3);if(t>=t1&&k>16)h+=popc(C.X(ll),C.Y(M30b.l[ll])+60,"BERHENTI TURUN",MUTE,"#0F1B33",34,t1,t);
   const t2=W(I("Tunggu M30"),6);if(k>hl+2&&t>=t2)h+=dot(C.X(hl),C.Y(M30b.l[hl])+18,GOLD,t2,t)+popc(C.X(hl)+40,C.Y(M30b.l[hl])+80,"HIGHER LOW",GOLD,"#0F1B33",34,t2,t);
   if(k>hl+2)h+=`<line x1="${C.X(lh)}" x2="${C.X(40)}" y1="${C.Y(M30b.h[lh])}" y2="${C.Y(M30b.h[lh])}" stroke="${GOLD}" stroke-width="4" stroke-dasharray="10 8" opacity="${fade(t,t2)}"/>`;
   const t3=W(I("Tunggu M30"),9);if(k>31)h+=popc(450,40,"SELARI DENGAN H4",GOLD,"#0F1B33",56,t3,t)+tick(C.X(31),C.Y(M30b.h[31])-90,t3+0.3,t,0.8);return h},
  (t,a,b)=>{let h="";const a1=mini(CH,prog(t,a,a+1.6,31),20,170,410,420,{a:0,b:31}),a2=mini(CM,prog(t,a,a+1.6,31),470,170,410,420,{a:0,b:31});
   h+=frame(0,90,450,560,MUTE,"H4",1)+a1.svg+frame(450,90,450,560,MUTE,"M30",1)+a2.svg;h+=popc(450,30,"TAK SELARI",RED,"#fff",60,W(I("Kalau dua"),3),t);
   h+=popc(450,720,"TAK TRADE = KEPUTUSAN",GOLD,"#0F1B33",48,S(I("tak trade")),t)+popc(450,830,"DUDUK TEPI > TEKA",CY,"#0F1B33",52,S(I("Duduk tepi")),t);return h}
 ]};
