//@pre VIDEO 67: WEDGE (batch 4)
function zig(pts,seed,z=0.3){const c=[];let k=0;const n=pts[pts.length-1][0]+1;for(let i=0;i<n;i++){while(k<pts.length-2&&i>pts[k+1][0])k++;const [i0,v0]=pts[k],[i1,v1]=pts[k+1];c.push(lerp(v0,v1,cl((i-i0)/((i1-i0)||1)))+(rnd(i*5.1+seed)-0.5)*2*z)}return ohlc(c,seed)}
function bounce(i0,i1,st,top,bot,upFirst,inset=0.2){const p=[];let u=upFirst;for(let i=i0;i<=i1;i+=st){p.push([i,u?top(i)-inset:bot(i)+inset]);u=!u}return p}
function ln(C,i1,v1,i2,v2,col,t0,t,w=6,dash="",dur=0.5){if(t<t0)return"";const q=ease(Math.min(1,(t-t0)/dur));const x1=C.X(i1),y1=C.Y(v1),x2=C.X(i2),y2=C.Y(v2);return `<line x1="${x1}" y1="${y1}" x2="${lerp(x1,x2,q)}" y2="${lerp(y1,y2,q)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" ${dash?`stroke-dasharray="${dash}"`:""} filter="url(#gw)"/>`}
let HK,RW,FW,RB,R5;
const rT=i=>102+0.16*i,rB=i=>98+0.32*i,fT=i=>106-0.32*i,fB=i=>102-0.16*i;
const V={stamp:`<span style="font-size:140px;white-space:nowrap">SALAH BACA!</span>`,title:"WEDGE",sub:"Cara betul baca",pill:"WEDGE CARA BETUL",cta:true,seed:true,qfin:true,q:"KOMEN: YA / TAK",
 cheat:["Rising wedge: dua garis naik dan makin rapat. Tenaga beli lemah","Falling wedge: dua garis turun dan makin rapat. Tenaga jual lemah","Beza dengan channel: garis wedge bertemu, bukan selari","Rising lazim pecah bawah, falling lazim pecah atas. Lazim, bukan pasti","Tunggu candle tutup di luar garis + tengok struktur selepas tu"],
 groups:[{p:[0,1],until:2},{p:[2,3]}],red:[[1,2],[3,2]],
 stampT:()=>W(3,2),
 init(){HK=zig([...bounce(0,24,4,rT,rB,false),[31,105.5]],3,0.15);
  RW=zig([...bounce(0,24,4,rT,rB,false),[26,104.6],[29,103],[32,101.5]],5,0.15);
  FW=zig([...bounce(0,24,4,fT,fB,true),[26,98.9],[29,100.4],[32,101.9]],7,0.15);
  RB=zig([...bounce(0,24,4,rT,rB,false),[27,104.2],[30,102.4],[33,100.8]],9,0.15);
  R5=zig([...bounce(0,24,4,rT,rB,false),[26,104.4],[28,102.6],[31,103.7],[34,101.6],[37,100.2]],11,0.12)},
 hits:()=>[W(1,2),W(3,2),S(I("Rising wedge")),S(I("Selalunya tanda")),S(I("Falling wedge")),S(I("Selalunya tenaga")),S(I("Beza dengan")),S(I("Bukan selari")),S(I("Rising wedge lazimnya")),S(I("bukan pasti")),S(I("Tunggu candle")),S(I("dan tengok"))],
 fl:()=>[[W(3,2),"#E0465A",.4],[S(I("bukan pasti")),"#E0465A",.25]],
 hook(t){const D=HK,k=prog(t,0,S(2),25);const C=chart(D,k,{a:0,b:32,H:620,y0:110,extra:[rT(28),rB(0)]});let h=C.svg;
  h+=ln(C,0,rT(0),28,rT(28),CY,S(1),t,5,"",0.5)+ln(C,0,rB(0),28,rB(28),CY,S(1)+0.15,t,5,"",0.5);
  h+=popc(260,820,"HARGA NAIK",GOLD,"#0F1B33",44,S(0),t);if(t>=S(1))h+=popc(640,820,"MAKIN SEMPIT",CY,"#0F1B33",44,W(1,1),t);
  if(t>=S(2)){const x=C.X(29),y=C.Y(rT(24))-60;h+=popc(x-60,y-40,"NAIK = BUY?",GOLD,"#0F1B33",40,S(2),t)+xk(x+110,y-40,W(3,2),t,0.6)}return h},
 steps:[
  (t,a,b)=>{const D=RW,k=prog(t,a,b-0.4,25);const C=chart(D,k,{a:0,b:33,H:620,y0:120,extra:[rT(28)]});let h=C.svg;
   const l1=S(I("Dua garis naik"));h+=ln(C,0,rT(0),28,rT(28),RED,l1,t,6)+ln(C,0,rB(0),28,rB(28),GOLD,l1+0.15,t,6);
   h+=popc(450,30,"RISING WEDGE",GOLD,"#0F1B33",56,a+0.1,t)+popc(250,C.Y(rB(2))+60,"NAIK + RAPAT",CY,"#0F1B33",40,W(I("Dua garis naik"),4),t);
   h+=popc(450,830,"TENAGA BELI MAKIN LEMAH",RED,"#fff",44,S(I("Selalunya tanda")),t);return h},
  (t,a,b)=>{const D=FW,k=prog(t,a,b-0.4,25);const C=chart(D,k,{a:0,b:33,H:620,y0:120,extra:[fB(28),fT(0)]});let h=C.svg;
   const l1=S(I("Dua garis turun"));h+=ln(C,0,fT(0),28,fT(28),RED,l1,t,6)+ln(C,0,fB(0),28,fB(28),GOLD,l1+0.15,t,6);
   h+=popc(450,30,"FALLING WEDGE",RED,"#fff",56,a+0.1,t)+popc(650,C.Y(fT(2))-40,"TURUN + RAPAT",CY,"#0F1B33",40,W(I("Dua garis turun"),4),t);
   h+=popc(450,830,"TENAGA JUAL MAKIN LEMAH",GOLD,"#0F1B33",44,S(I("Selalunya tenaga")),t);return h},
  (t,a,b)=>{let h="";const q1=fade(t,S(I("Beza dengan")),0.4),q2=fade(t,S(I("garis wedge")),0.4);
   const panel=(x0,lab,col,q,conv)=>{if(q<=0)return"";let g=`<g opacity="${q}"><rect x="${x0}" y="150" width="420" height="520" rx="22" fill="rgba(5,8,15,.6)" stroke="${col}" stroke-width="4"/>`;
    const top=u=>conv?250+u*0.55*1:250-u*0.35,bot=u=>conv?590-u*0.55*0.2-u*0.25:590-u*0.35;const pts=[];for(let j=0;j<=8;j++){const u=j*40;pts.push([x0+40+u,j%2?top(u)+10:bot(u)-10])}
    g+=`<line x1="${x0+40}" y1="${top(0)}" x2="${x0+380}" y2="${top(340)}" stroke="${col}" stroke-width="6"/><line x1="${x0+40}" y1="${bot(0)}" x2="${x0+380}" y2="${bot(340)}" stroke="${col}" stroke-width="6"/>`+poly(pts,INK,5,q,false)+`</g>`;return g+popc(x0+210,120,lab,col,col===GOLD?"#0F1B33":"#0F1B33",42,0,t)};
   h+=panel(20,"CHANNEL",CY,q1,false)+panel(460,"WEDGE",GOLD,q2,true);
   if(t>=S(I("garis wedge")))h+=popc(670,740,"BERTEMU DI DEPAN",GOLD,"#0F1B33",40,W(I("garis wedge"),2),t);
   if(t>=S(I("Bukan selari")))h+=popc(450,840,"BUKAN SELARI",RED,"#fff",52,S(I("Bukan selari")),t);
   if(t>=S(I("Beza dengan")))h+=popc(230,740,"SELARI",CY,"#0F1B33",40,S(I("Beza dengan"))+0.3,t);return h},
  (t,a,b)=>{let h="";const half=(D,x0,top,bot,col,t0,lab,dir)=>{const k=prog(t,t0,t0+2,33);const C=chart(D,k,{a:0,b:33,H:520,y0:150,extra:[top(28),bot(28),top(0),bot(0)]});
     let g=`<g transform="translate(${x0} 0) scale(0.48 1)">`+ln(C,0,top(0),28,top(28),MUTE,t0,t,5,"",0.01)+ln(C,0,bot(0),28,bot(28),MUTE,t0,t,5,"",0.01)+C.svg+`</g>`;
     if(t>=t0)g+=popc(x0+216,110,lab,col,col===GOLD?"#0F1B33":"#fff",38,t0,t);if(k>30)g+=`<g opacity="${fade(t,t0+1.6)}">`+arrow(x0+380,dir<0?560:330,-dir*-1,110,col,fade(t,t0+1.6,0.4),9)+`</g>`;return g};
   h+=half(RB,0,rT,rB,RED,a+0.1,"RISING: BAWAH",1)+half(FW,468,fT,fB,GOLD,S(I("falling wedge ke")),"FALLING: ATAS",-1);
   const lz=S(I("Lazim,"));if(t>=lz)h+=popc(300,800,"LAZIM",GOLD,"#0F1B33",56,lz,t);const bp=S(I("bukan pasti"));if(t>=bp)h+=popc(620,800,"BUKAN PASTI",RED,"#fff",56,bp,t);return h},
  (t,a,b)=>{const D=R5,ds=S(I("dan tengok"));const k=t<ds?prog(t,a,ds,28.5):28.5+prog(t,ds,b-0.3,9);const C=chart(D,k,{a:0,b:38,H:620,y0:120,extra:[rT(28)]});let h=C.svg;
   h+=ln(C,0,rT(0),28,rT(28),MUTE,a,t,5,"",0.01)+ln(C,0,rB(0),28,rB(28),CY,a,t,5,"",0.01);
   h+=popc(450,30,"TUNGGU CANDLE TUTUP DI LUAR",GOLD,"#0F1B33",46,a+0.1,t);
   if(k>28.5)h+=tick(C.X(28)+60,C.Y(D.c[28])+60,a+1.2,t,0.6);
   if(k>33.5){const i=hiIdx(D,29,34);h+=dot(C.X(i),C.Y(D.h[i])-18,RED,ds+0.8,t,11)+popc(C.X(i)+40,C.Y(D.h[i])-80,"LOWER HIGH",RED,"#fff",36,ds+0.9,t)}
   if(t>=ds)h+=popc(450,830,"TENGOK STRUKTUR SELEPAS TU",CY,"#0F1B33",44,ds,t);return h}
 ]};
