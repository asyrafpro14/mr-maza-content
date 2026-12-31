//@pre VIDEO 35: ALIH SL (Grand Finale batch 1, #45)
function zig(pts,seed,z=0.35){const c=[];let k=0;const n=pts[pts.length-1][0]+1;for(let i=0;i<n;i++){while(k<pts.length-2&&i>pts[k+1][0])k++;const [i0,v0]=pts[k],[i1,v1]=pts[k+1];c.push(lerp(v0,v1,cl((i-i0)/((i1-i0)||1)))+(rnd(i*5.1+seed)-0.5)*2*z)}return ohlc(c,seed)}
function hl(C,v,col,lab,x0=0,w=5,dash="14 10"){const y=C.Y(v);return `<line x1="${x0}" x2="900" y1="${y}" y2="${y}" stroke="${col}" stroke-width="${w}" stroke-dasharray="${dash}"/>`+(lab?txt(890,y-14,lab,col,36,"end"):"")}
let H,A,U;
const V={stamp:"RUGI BESAR!",title:"STOP LOSS",sub:"Cara betul urus",pill:"STOP LOSS CARA BETUL",cta:true,seed:true,qfin:true,q:"KOMEN: YA / TAK",
 msgRe:/^Stop loss bukan/,m1:"STOP LOSS",m2:"BUKAN MUSUH",m3:"Ia insurans",m4:"AKAUN KAU",msgTimes:()=>[S(iMsg),W(iMsg,2),S(iMsg+1),W(iMsg+1,3)],
 cheat:["Letak SL di tempat idea terbukti salah: luar swing atau zon","Tetapkan sebelum masuk, masa kepala tenang","Harga hampir kena: jangan alih jauh. Loss kecil jadi besar","SL boleh dialih untuk KURANGKAN risiko, bukan tambah","SL ikut struktur terlalu jauh: kecilkan saiz posisi, bukan dekatkan SL"],
 groups:[{p:[0,1]}],red:[[0,0],[0,1],[1,5]],
 stampT:()=>W(1,5),
 init(){H=zig([[0,100],[8,103],[12,101.5],[20,105],[24,102.5],[30,101.3],[34,100.4],[40,97.5],[45,96.5]],3,0.3);
  A=zig([[0,104],[8,100],[12,102.5],[16,99.2],[22,103.5],[26,101.8],[34,106],[45,108]],5,0.3);U=zig([[0,100],[8,104],[12,102],[20,106.5],[24,104.3],[32,109],[36,107],[45,111]],7,0.3)},
 hits:()=>[W(0,1),W(1,5),S(I("Letak SL")),S(I("contohnya")),S(I("Tetapkan")),S(I("Bila harga")),S(I("Itu cuma")),S(I("SL boleh")),S(I("bukan untuk")),S(I("Kalau SL")),S(I("bukan dekatkan"))],
 fl:()=>[[W(1,5),"#E0465A",.4],[S(I("Itu cuma")),"#E0465A",.3]],
 hook(t){const D=H,ent=24,sl1=101.6,sl2=97.2,a1=W(1,5);const k=t<W(0,4)?prog(t,0,W(0,4),31):31+prog(t,S(1),a1,15);const C=chart(D,k,{a:0,b:46,H:700,y0:40,extra:[sl2-0.6]});let h=C.svg;
  h+=hl(C,D.c[ent],GOLD,"BUY",C.X(ent));const mv=t<W(0,1)?0:ease(cl((t-W(0,1))/0.6));const sl=lerp(sl1,sl2,mv);h+=hl(C,sl,RED,"SL",C.X(ent));
  if(t>=W(0,1)&&t<W(0,1)+0.9)h+=arrow(C.X(ent)+120,C.Y(sl1),1,C.Y(sl2)-C.Y(sl1)-30,RED,mv,7);if(t>=W(0,1))h+=popc(250,C.Y(sl)+60,"ALIH SL!",RED,"#fff",44,W(0,1),t);
  if(t>=a1){h+=popc(640,90,"LOSS BERGANDA",RED,"#fff",48,a1,t)+burst(C.head[0],C.head[1],a1,t,24,RED,360,10,1)}return h},
 steps:[
  (t,a,b)=>{const D=A,a1=E(I("contohnya"));const k=prog(t,a,S(I("Letak SL"))+0.6,23);const C=chart(D,k,{a:0,b:46,H:640,y0:90});let h=C.svg;const sw=loIdx(D,12,20);
   if(t>=W(I("Letak SL"),5))h+=hl(C,D.l[sw]-0.7,RED,"SL",C.X(sw)-40)+popc(450,C.Y(D.l[sw])+110,"IDEA SALAH DI SINI",RED,"#fff",44,W(I("Letak SL"),5),t);
   if(t>=S(I("contohnya")))h+=ring(C.X(sw),C.Y(D.l[sw]),S(I("contohnya")),t,CY,110,0.6,9)+popc(C.X(sw)+230,C.Y(D.l[sw])-30,"LUAR SWING",CY,"#0F1B33",40,W(I("contohnya"),3),t);
   h+=popc(450,20,"SL IKUT STRUKTUR",GOLD,"#0F1B33",54,a+0.1,t);return h},
  (t,a,b)=>{let h="";h+=card(450,330,720,420,GOLD,fade(t,a,0.3));h+=txt(450,190,"SEBELUM MASUK",GOLD,62,"middle",fade(t,a));
   [["Titik masuk",W(I("Tetapkan"),1)],["Stop loss",W(I("Tetapkan"),2)],["Saiz posisi",S(I("masa kepala"))]].forEach(([s,at],j)=>{const q=fade(t,at,0.3);h+=txt(220,300+j*90,s,"#fff",50,"start",q)+tick(640,285+j*90,at+0.1,t,0.6)});
   if(t>=S(I("masa kepala")))h+=popc(450,690,"KEPALA MASIH TENANG",CY,"#0F1B33",50,W(I("masa kepala"),2),t);return h},
  (t,a,b)=>{let h="";const t1=W(I("jangan alih"),1),t2=S(I("Itu cuma"));h+=popc(450,20,"HARGA HAMPIR KENA?",RED,"#fff",54,a+0.1,t);
   const bar=(x,v,col,lab,at)=>{const q=ease(cl((t-at)/0.6));const hh=440*v*q;return `<rect x="${x}" y="${700-hh}" width="220" height="${hh}" rx="16" fill="${col}"/>`+txt(x+110,750,lab,MUTE,40,"middle",fade(t,at))};
   h+=`<line x1="80" x2="820" y1="700" y2="700" stroke="${MUTE}" stroke-width="3"/>`;h+=bar(170,0.25,GOLD,"IKUT PLAN",S(I("Bila harga"))+0.3);
   if(t>=t1)h+=bar(510,1,RED,"ALIH SL",t2);if(t>=t1)h+=popc(450,140,"JANGAN ALIH JAUH",RED,"#fff",48,t1,t);
   if(t>=W(I("Itu cuma"),4))h+=popc(280,350,"LOSS KECIL",GOLD,"#0F1B33",40,W(I("Itu cuma"),4),t);if(t>=W(I("Itu cuma"),7))h+=popc(620,200,"LOSS BESAR",RED,"#fff",44,W(I("Itu cuma"),7),t);return h},
  (t,a,b)=>{const D=U,a1=E(I("SL boleh"));const k=prog(t,a,a1,46);const C=chart(D,k,{a:0,b:46,H:640,y0:90});let h=C.svg;const e=10,s0=loIdx(D,9,14),s1=loIdx(D,22,27);
   const mv=fade(t,W(I("SL boleh"),3),0.6);const sl=lerp(D.l[s0]-0.6,D.l[s1]-0.6,t>=tAt(s1+3,C,a,a1)?mv:0);h+=hl(C,D.c[e],GOLD,"MASUK",C.X(e))+hl(C,sl,RED,"SL",C.X(e));
   if(mv>0&&t>=tAt(s1+3,C,a,a1))h+=arrow(C.X(30),C.Y(D.l[s0]),-1,C.Y(D.l[s0])-C.Y(sl)-20,GOLD,mv,7)+popc(450,20,"KURANGKAN RISIKO",GOLD,"#0F1B33",52,W(I("SL boleh"),5),t)+tick(820,90,W(I("SL boleh"),6),t,0.7);
   if(t>=S(I("bukan untuk")))h+=popc(450,780,"TAMBAH RISIKO",RED,"#fff",50,S(I("bukan untuk")),t)+xk(680,780,S(I("bukan untuk"))+0.2,t,0.6);return h},
  (t,a,b)=>{let h="";const t1=S(I("Kalau SL")),t2=S(I("kecilkan")),t3=S(I("bukan dekatkan"));h+=popc(450,20,"SL JAUH IKUT STRUKTUR",CY,"#0F1B33",50,t1,t);
   h+=`<rect x="120" y="150" width="60" height="460" rx="12" fill="${RED}" opacity="${fade(t,t1)}"/>`+txt(150,660,"SL",RED,40,"middle",fade(t,t1));
   const q=fade(t,t2,0.6);const sz=lerp(1,0.4,q);h+=`<rect x="${560-170*sz}" y="${380-170*sz}" width="${340*sz}" height="${340*sz}" rx="20" fill="${GOLD}" opacity="${fade(t,t1)}"/>`+txt(560,660,"SAIZ POSISI",GOLD,44,"middle",fade(t,t1));
   if(t>=t2)h+=popc(560,130,"KECILKAN SAIZ",GOLD,"#0F1B33",48,t2,t)+tick(780,130,t2+0.2,t,0.7);if(t>=t3)h+=popc(450,780,"BUKAN DEKATKAN SL",RED,"#fff",48,t3,t)+xk(760,780,t3+0.2,t,0.6);return h}
 ]};
