// VIDEO 27: RSI DIVERGENCE (Grand Finale batch 1, #15)
function wave(n,f,seed,z=0.5){const c=[];for(let i=0;i<n;i++)c.push(f(i)+(rnd(i*7.31+seed)-0.5)*2*z);return ohlc(c,seed)}
const I=s=>{const k=P.findIndex(p=>p.text.startsWith(s));if(k<0)throw new Error("frasa tiada: "+s);return k};
function hiIdx(D,a,b){let k=a;for(let i=a;i<b;i++)if(D.h[i]>D.h[k])k=i;return k}
function loIdx(D,a,b){let k=a;for(let i=a;i<b;i++)if(D.l[i]<D.l[k])k=i;return k}
function tick(x,y,t0,t){if(t<t0)return"";const q=back((t-t0)/0.3);return `<g transform="translate(${x} ${y}) scale(${q})"><circle r="44" fill="${GOLD}"/><path d="M-20 0 L-5 16 L22 -18" stroke="#0F1B33" stroke-width="10" fill="none" stroke-linecap="round"/></g>`}
function rIdx(D,i,hi=true){let k=i;for(let j=i-2;j<=i+2;j++)if(hi?D.r[j]>D.r[k]:D.r[j]<D.r[k])k=j;return k}
const RO=(C,k,D,o={})=>osc(C,k,{y0:540,H:300,range:[0,100],lines:[{arr:D.r,col:PU,w:6,glow:true}],levels:[{v:70,col:RED,label:"70"},{v:30,col:GOLD,label:"30"}],title:"RSI 14",...o});
function divLines(C,O,D,p1,p2,t0,t,hi=true,cP=GOLD,cR=RED,lp="",lr=""){if(t<t0)return"";const r1=rIdx(D,p1,hi),r2=rIdx(D,p2,hi),y=i=>hi?C.Y(D.h[i])-14:C.Y(D.l[i])+14;
  return seg2(C.X(p1),y(p1),C.X(p2),y(p2),cP,t0,t,7)+seg2(C.X(r1),O.Y(D.r[r1]),C.X(r2),O.Y(D.r[r2]),cR,t0+0.25,t,7)+dot(C.X(p2),y(p2),cP,t0,t,9)+dot(C.X(r2),O.Y(D.r[r2]),cR,t0+0.25,t,9)
   +(lp?txt(C.X(p2)-14,y(p2)+(hi?-26:56),lp,cP,38,"end",ease((t-t0)/0.3)):"")+(lr?txt(C.X(r2)-14,O.Y(D.r[r2])+(hi?-22:52),lr,cR,36,"end",ease((t-t0-0.25)/0.3)):"")}
let H,A,B,Cs,Z,Hd;
const V={stamp:"KENA LANYAK!",title:"DIVERGENCE",sub:"Cara betul baca",pill:"RSI DIVERGENCE",cta:true,seed:true,qfin:true,q:"KOMEN: YA / TAK",
 cheat:["Divergence: harga high baru, RSI high lebih rendah = tenaga lemah","Lemah bukan pusing. Trend kuat boleh ada 2 hingga 3 divergence","Tunggu struktur pecah: tutup bawah higher low terakhir","Divergence di zon SNR timeframe besar lebih bermakna","Hidden: harga higher low, RSI lower low = trend mungkin sambung"],
 groups:[{p:[0,1]}],red:[[0,3],[1,5]],
 stampT:()=>W(1,6),
 init(){
  H=seg([[24,0.05,.4],[12,1.3,.35],[5,-0.9,.35],[9,0.55,.35],[4,-0.7,.3],[16,1.25,.4]],3);H.r=rsi(H.c);
  A=seg([[24,0.05,.4],[12,1.3,.35],[5,-0.9,.35],[10,0.5,.35],[5,-0.7,.3],[6,0.2,.3]],5);A.r=rsi(A.c);
  B=seg([[16,0,.4],[8,1.4,.3],[3,-0.9,.3],[6,0.7,.3],[3,-0.8,.3],[7,0.5,.3],[3,-0.7,.3],[6,0.45,.3],[3,-0.6,.3],[12,1.2,.35]],9);B.r=rsi(B.c);
  Cs=seg([[22,0.05,.4],[12,1.2,.35],[5,-0.9,.3],[9,0.5,.3],[3,-0.4,.3],[2,0.3,.2],[8,-1.0,.35],[6,-0.5,.3]],13);Cs.r=rsi(Cs.c);
  Z=seg([[22,0.05,.4],[14,1.0,.35],[5,-0.9,.3],[10,0.45,.3],[8,-0.7,.3],[8,-0.3,.3]],17);Z.r=rsi(Z.c);
  Hd=seg([[22,0.1,.4],[10,1.1,.3],[3,-1.9,.3],[8,1.0,.3],[6,-0.45,.25],[14,1.0,.35]],21);Hd.r=rsi(Hd.c)},
 hits:()=>[W(0,1),W(0,3),W(1,6),S(I("Tenaga")),S(I("Lemah tak")),S(I("dan harga")),S(I("harga tutup")),S(I("Divergence di")),S(I("Kenal")),S(I("Itu tanda"))],
 fl:()=>[[W(1,6),"#E0465A",.4],[S(I("harga tutup")),"#E0465A",.3],[S(I("Itu tanda")),"#E7CE7C",.3]],
 hook(t){const D=H,b=D.n,a=b-46,p1=hiIdx(D,a,a+20),p2=hiIdx(D,a+20,a+31),dT=W(0,1),sT=W(0,3),eT=W(1,6);
  const k=t<sT?prog(t,0,sT,p2-a+2):p2-a+2+prog(t,sT+0.2,eT,b-p2-2);const C=chart(D,k,{a,b,H:470});const O=RO(C,k,D);let h=C.svg+O.svg;
  h+=divLines(C,O,D,p1,p2,dT,t,true,GOLD,RED,"","DIVERGENCE");
  if(t>=sT){const ey=C.Y(D.c[p2+1]);h+=`<line x1="${C.X(p2+1)}" x2="900" y1="${ey}" y2="${ey}" stroke="${RED}" stroke-width="4" stroke-dasharray="12 8"/>`+popc(C.X(p2+1)-30,ey+80,"SELL?",RED,"#fff",58,sT,t)}
  if(t>=S(1))h+=popc(700,40,"HARGA TERUS NAIK",GOLD,"#0F1B33",46,S(1)+0.4,t);
  if(t>=eT)h+=burst(C.head[0],C.head[1],eT,t,24,RED,360,10,1);return h},
 steps:[
  (t,a,b)=>{const D=A,bb=D.n,a0=bb-46,p1=hiIdx(D,a0,a0+20),p2=hiIdx(D,a0+20,bb),a1=E(I("Divergence jadi"));const k=prog(t,a,a1,46);const C=chart(D,k,{a:a0,b:bb,H:470});const O=RO(C,k,D);let h=C.svg+O.svg;
   h+=divLines(C,O,D,p1,p2,Math.max(W(I("Divergence jadi"),5),a1),t,true,GOLD,GOLD,"HIGH BARU","")+(t>=S(I("tapi RSI"))?divLines(C,O,D,p1,p2,S(I("tapi RSI")),t,true,"rgba(0,0,0,0)",RED,"","HIGH RENDAH"):"");
   if(t>=S(I("Tenaga")))h+=popc(450,500,"TENAGA LEMAH",RED,"#fff",56,S(I("Tenaga")),t);return h},
  (t,a,b)=>{const D=B,bb=D.n,a0=bb-46,a1=S(I("dan harga"));const k=prog(t,a,a1,46);const C=chart(D,k,{a:a0,b:bb,H:470});const O=RO(C,k,D);let h=C.svg+O.svg;
   const pk=[hiIdx(D,a0,a0+12),hiIdx(D,a0+12,a0+20),hiIdx(D,a0+20,a0+29),hiIdx(D,a0+29,a0+34)];const t0=S(I("divergence boleh"));
   for(let j=0;j<3;j++){const tj=t0+j*0.45;if(t>=tj){h+=divLines(C,O,D,pk[j],pk[j+1],tj,t,true,GOLD,RED);h+=popc(C.X(pk[j+1]),C.Y(D.h[pk[j+1]])-80,String(j+1),RED,"#fff",44,tj,t)}}
   if(t>=S(I("Lemah tak")))h+=popc(450,40,"LEMAH BUKAN PUSING",CY,"#0F1B33",58,S(I("Lemah tak")),t);
   if(t>=S(I("dan harga")))h+=popc(640,C.head[1]+90,"TETAP NAIK",GOLD,"#0F1B33",50,S(I("dan harga")),t)+arrow(C.head[0]-30,C.head[1]+40,-1,70,GOLD,ease((t-S(I("dan harga")))/0.3));return h},
  (t,a,b)=>{const D=Cs,bb=D.n,a0=bb-46,hl0=loIdx(D,a0+28,a0+34),a1=E(I("harga tutup"));const k=prog(t,a,a1,46);const C=chart(D,k,{a:a0,b:bb,H:500,y0:60});let h="";
   const lv=D.l[hl0],y=C.Y(lv),q=t>=S(I("Tunggu"))?ease((t-S(I("Tunggu")))/0.4):0;if(q>0)h+=`<line x1="${C.X(hl0)}" x2="${C.X(hl0)+(900-C.X(hl0))*q}" y1="${y}" y2="${y}" stroke="${CY}" stroke-width="5" stroke-dasharray="14 10"/>`+txt(C.X(hl0),y+50,"HIGHER LOW TERAKHIR",CY,36,"start",q);
   h+=C.svg;let bi=-1;for(let i=hl0+1;i<bb;i++)if(D.c[i]<lv){bi=i;break}
   if(bi>0){const bt=Math.max(tAt(bi,C,a,a1),S(I("harga tutup")));if(t>=bt)h+=ring(C.X(bi),C.Y(D.c[bi]),bt,t,RED,130,0.6,10)+popc(450,700,"STRUKTUR PECAH",RED,"#fff",62,bt,t)}
   h+=popc(450,30,"TUNGGU DULU",GOLD,"#0F1B33",56,W(I("Tunggu"),1),t);return h},
  (t,a,b)=>{const D=Z,bb=D.n,a0=bb-46,p1=hiIdx(D,a0,a0+24),p2=hiIdx(D,a0+24,a0+38),a1=W(I("Divergence di"),3);const k=prog(t,a,a1,46);const C=chart(D,k,{a:a0,b:bb,H:470});const O=RO(C,k,D);
   const zt=W(I("Divergence di"),2),zq=t>=zt?ease((t-zt)/0.4):0;let h="";const y2=C.Y(D.h[p2]);if(zq>0)h+=band(y2-40,y2+50,RED,zq,0.22)+txt(890,y2-52,"ZON SNR TF BESAR",RED,36,"end",zq);
   h+=C.svg+O.svg+divLines(C,O,D,p1,p2,a1,t,true,GOLD,RED);
   const mt=W(I("Divergence di"),12);if(t>=a1+0.3&&t<mt)h+=popc(450,500,"LEBIH BERMAKNA",GOLD,"#0F1B33",54,a1+0.3,t)+tick(C.X(p2)-60,y2-90,a1+0.5,t);
   if(t>=mt)h+=popc(450,500,"TENGAH JALAN = KURANG MAKNA",MUTE,"#0F1B33",44,mt,t);return h},
  (t,a,b)=>{const D=Hd,bb=D.n,a0=bb-46,l1=loIdx(D,a0+8,a0+16),l2=loIdx(D,a0+20,a0+30),a1=S(I("RSI buat lower"))+0.4;const k=prog(t,a,a1,l2-a0+3);const k2=t>a1?l2-a0+3+prog(t,S(I("Itu tanda")),E(I("bukan pusing")),bb-l2-3):k;
   const C=chart(D,k2,{a:a0,b:bb,H:470});const O=RO(C,k2,D,{levels:[{v:50,col:MUTE}]});let h=C.svg+O.svg;
   if(t>=S(I("Harga buat higher")))h+=divLines(C,O,D,l1,l2,S(I("Harga buat higher")),t,false,GOLD,"rgba(0,0,0,0)","HIGHER LOW","");
   if(t>=S(I("RSI buat lower")))h+=divLines(C,O,D,l1,l2,S(I("RSI buat lower")),t,false,"rgba(0,0,0,0)",RED,"","LOWER LOW");
   h+=popc(450,40,"HIDDEN DIVERGENCE",CY,"#0F1B33",56,W(I("Kenal"),1),t);if(t>=S(I("Itu tanda")))h+=popc(640,C.head[1]+90,"TREND SAMBUNG",GOLD,"#0F1B33",48,S(I("Itu tanda"))+0.3,t);return h}
 ]};
