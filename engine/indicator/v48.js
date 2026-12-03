//@pre VIDEO 48: ICHIMOKU 3 BENDA (Grand Finale batch 2, #22; dirender batch 4)
function mk(pts,seed,z=0.35){const c=[];let k=0;const n=pts[pts.length-1][0]+1;for(let i=0;i<n;i++){while(k<pts.length-2&&i>pts[k+1][0])k++;const [i0,v0]=pts[k],[i1,v1]=pts[k+1];c.push(lerp(v0,v1,cl((i-i0)/((i1-i0)||1)))+(rnd(i*5.1+seed)-0.5)*2*z)}return ohlc(c,seed)}
// Ichimoku sebenar: Tenkan 9, Kijun 26, Senkou A = (T+K)/2 anjak 26 ke depan, Senkou B = titik tengah 52 anjak 26, Chikou = close anjak 26 ke belakang
function hl2(D,i,n){let hh=-1e9,ll=1e9;for(let j=i-n+1;j<=i;j++){hh=Math.max(hh,D.h[j]);ll=Math.min(ll,D.l[j])}return (hh+ll)/2}
function ichi(D){const n=D.n,T=[],K=[],SA=new Array(n).fill(null),SB=new Array(n).fill(null),CH=new Array(n).fill(null);
  for(let i=0;i<n;i++){T.push(i>=8?hl2(D,i,9):null);K.push(i>=25?hl2(D,i,26):null);if(i>=25&&i+26<n)SA[i+26]=(T[i]+K[i])/2;if(i>=51&&i+26<n)SB[i+26]=hl2(D,i,52);if(i>=26)CH[i-26]=D.c[i]}
  return{T,K,SA,SB,CH}}
function cloud(C,Q,i0,i1,op=0.3){let g="";for(let i=Math.max(i0,C.a);i<Math.min(i1,C.b-1);i++){const a=Q.SA[i],b=Q.SB[i],a2=Q.SA[i+1],b2=Q.SB[i+1];if(a==null||b==null||a2==null||b2==null)continue;
  const col=a>=b?GOLD:RED;g+=`<polygon points="${C.X(i)},${C.Y(a)} ${C.X(i+1)},${C.Y(a2)} ${C.X(i+1)},${C.Y(b2)} ${C.X(i)},${C.Y(b)}" fill="${col}" opacity="${op}"/>`}return g}
function reg(D,Q,i){const a=Q.SA[i],b=Q.SB[i];if(a==null||b==null)return null;return D.c[i]>Math.max(a,b)?1:D.c[i]<Math.min(a,b)?-1:0}
function rep(D,Q,r,a,b){const L=[];for(let i=a;i<=b;i++)if(reg(D,Q,i)===r)L.push(i);return L.length?L[Math.floor(L.length/2)]:null}
const A0=58,B0=130,NOW=104;
let D,Q,RU,RI,RD,CX,TH,TN;
const V={stamp:`<span style="font-size:150px;white-space:nowrap">3 BENDA!</span>`,title:"ICHIMOKU",sub:"Cara betul baca",pill:"ICHIMOKU CARA BETUL",cta:true,seed:true,qfin:true,q:"KOMEN: YA / TAK",
 cheat:["Harga atas awan naik, bawah awan turun, dalam awan keliru","Tenkan 9 candle (laju), Kijun 26 candle (perlahan)","Tenkan atas Kijun: momentum naik. Cross dalam awan: lemah","Awan dilukis 26 candle ke depan: zon yang menanti","Awan tebal susah ditembusi, awan nipis senang pecah"],
 groups:[{p:[0,1]}],red:[[0,3],[1,4]],
 stampT:()=>W(1,4),
 init(){D=mk([[0,100],[56,112],[66,113.5],[80,111.2],[90,108],[104,103],[129,101.5]],3,0.35);Q=ichi(D);
  RU=rep(D,Q,1,A0,NOW);RI=rep(D,Q,0,A0,NOW);RD=rep(D,Q,-1,A0,NOW);
  CX=[];for(let i=A0+1;i<=NOW;i++){const s0=Q.T[i-1]-Q.K[i-1],s1=Q.T[i]-Q.K[i];if(s0*s1<0)CX.push(i)}
  let mx=-1,mn=1e9;TH=NOW;TN=NOW;for(let i=A0;i<B0;i++){if(Q.SA[i]==null||Q.SB[i]==null)continue;const d=Math.abs(Q.SA[i]-Q.SB[i]);if(d>mx){mx=d;TH=i}if(d<mn){mn=d;TN=i}}},
 hits:()=>[S(1),W(1,4),S(I("Harga atas awan")),S(I("Harga bawah awan")),S(I("Harga dalam awan")),S(I("Tenkan-sen")),S(I("Kijun-sen")),S(I("Tenkan atas")),S(I("maknanya")),S(I("Awan dilukis")),S(I("Jadi kau")),S(I("Awan tebal")),S(I("Awan nipis"))],
 fl:()=>[[W(1,4),"#E0465A",.4],[S(I("maknanya")),"#E0465A",.25]],
 hook(t){const k=prog(t,0,S(1)+0.3,NOW-A0+1);const C=chart(D,k,{a:A0,b:B0,H:720,y0:40,lines:[{arr:Q.T,col:CY,w:4},{arr:Q.K,col:PU,w:4},{arr:Q.CH,col:INK,w:3,op:0.55},{arr:Q.SA,col:GOLD,w:2,op:0.7},{arr:Q.SB,col:RED,w:2,op:0.7}]});
  let h=cloud(C,Q,A0,Math.min(B0-1,C.last+26))+C.svg;
  if(t>=W(0,3))h+=popc(240,60,"SERABUT?",RED,"#fff",56,W(0,3),t,-4);
  if(t>=S(1))h+=popc(640,800,"CUMA 3 BENDA",GOLD,"#0F1B33",50,S(1)+0.2,t);return h},
 steps:[
  (t,a,b)=>{const k=prog(t,a,S(I("market tengah"))+0.6,NOW-A0+1);const C=chart(D,k,{a:A0,b:B0,H:620,y0:140,lines:[{arr:Q.SA,col:GOLD,w:3,op:0.8,linesFull:true},{arr:Q.SB,col:RED,w:3,op:0.8}]});
   let h=cloud(C,Q,A0,B0-1,0.32)+C.svg;const lab=[[RU,"ATAS AWAN = NAIK",GOLD,"#0F1B33",S(I("Harga atas awan")),-1],[RD,"BAWAH AWAN = TURUN",RED,"#fff",S(I("Harga bawah awan")),1],[RI,"DALAM AWAN = KELIRU",CY,"#0F1B33",S(I("Harga dalam awan")),-1]];
   lab.forEach(([i,s,c,f,t0,dir],j)=>{if(i==null||t<t0||i>C.last)return;const y=C.Y(D.c[i]);h+=dot(C.X(i),y,c,t0,t,13);h+=popc(cl(C.X(i),200,700),cl(y+dir*110,60,820),s,c,f,38,t0+0.1,t)});
   h+=popc(450,40,"HARGA VS AWAN",GOLD,"#0F1B33",54,a+0.15,t);return h},
  (t,a,b)=>{const tT=S(I("Tenkan-sen")),kT=S(I("Kijun-sen"));const C=chart(D,NOW-A0+1,{a:A0,b:B0,H:620,y0:140,lines:[{arr:Q.T,col:CY,w:6,glow:true,p:cl((t-tT)/1.2)},{arr:Q.K,col:PU,w:6,glow:true,p:cl((t-kT)/1.2)}]});
   let h=C.svg;const box=(n,col,t0,y)=>{if(t<t0)return"";let hh=-1e9,ll=1e9;for(let j=NOW-n+1;j<=NOW;j++){hh=Math.max(hh,D.h[j]);ll=Math.min(ll,D.l[j])}const x1=C.X(NOW-n+1)-C.cw/2,x2=C.X(NOW)+C.cw/2,q=fade(t,t0,0.4);
     return `<rect x="${x1}" y="${C.Y(hh)}" width="${(x2-x1)*q}" height="${C.Y(ll)-C.Y(hh)}" fill="${col}" opacity=".12" stroke="${col}" stroke-width="4"/>`+popc(cl((x1+x2)/2,120,780),y==null?cl(C.Y(ll)+60,200,840):y,n+" CANDLE",col,"#0F1B33",38,t0+0.3,t)};
   h+=box(9,CY,W(I("titik tengah"),5),null)+box(26,PU,W(I("dua puluh enam"),1),40);
   h+=popc(240,t<kT?40:110,"TENKAN = LAJU",CY,"#0F1B33",44,tT,t)+popc(260,190,"KIJUN = PERLAHAN",PU,"#0F1B33",44,kT,t);return h},
  (t,a,b)=>{const C=chart(D,NOW-A0+1,{a:A0,b:B0,H:620,y0:140,lines:[{arr:Q.T,col:CY,w:5},{arr:Q.K,col:PU,w:5}]});let h=cloud(C,Q,A0,NOW+1,0.3)+C.svg;
   const good=CX.find(i=>reg(D,Q,i)!==0&&Q.T[i]>Q.K[i])??CX.find(i=>reg(D,Q,i)!==0),weak=CX.find(i=>reg(D,Q,i)===0);
   h+=popc(450,40,"TENKAN ATAS KIJUN",CY,"#0F1B33",50,a+0.1,t)+popc(450,112,"MOMENTUM NAIK",GOLD,"#0F1B33",44,W(I("Tenkan atas"),4),t);
   if(good!=null)h+=ring(C.X(good),C.Y(Q.T[good]),W(I("Tenkan atas"),3),t,GOLD,110,0.6,8)+tick(C.X(good),C.Y(Q.T[good])-90,W(I("Tenkan atas"),5),t,0.7);
   const cT=S(I("Tapi cross"));if(t>=cT){const i=weak??CX[CX.length-1];if(i!=null){const x=C.X(i),y=C.Y(Q.T[i]);h+=ring(x,y,W(I("Tapi cross"),4),t,RED,110,0.6,8)+popc(cl(x,220,680),cl(y+120,200,820),"CROSS DALAM AWAN",RED,"#fff",38,W(I("Tapi cross"),4),t)+xk(x,y-90,S(I("maknanya")),t,0.7)}
    h+=popc(450,184,"MAKNANYA LEMAH",RED,"#fff",48,S(I("maknanya")),t)}return h},
  (t,a,b)=>{const C=chart(D,NOW-A0+1,{a:A0,b:B0,H:620,y0:140,lines:[{arr:Q.SA,col:GOLD,w:2,op:0.5},{arr:Q.SB,col:RED,w:2,op:0.5}]});const dT=W(I("Awan dilukis"),3),q=ease((t-dT)/1.2);
   let h=cloud(C,Q,A0,NOW,0.25)+(t>=dT?cloud(C,Q,NOW,Math.round(NOW+25*q),0.45):"")+C.svg;const x0=C.X(NOW),x1=C.X(B0-1);
   h+=`<line x1="${x0}" x2="${x0}" y1="140" y2="760" stroke="${INK}" stroke-width="3" stroke-dasharray="8 8" opacity="${fade(t,a+0.2)}"/>`+popc(x0-70,800,"SEKARANG",INK,"#0F1B33",34,a+0.3,t);
   if(t>=dT){const y=170;h+=seg2(x0+10,y,x1-10,y,CY,dT,t,7,0.8)+`<path d="M${x1-10} ${y-18} L${x1+14} ${y} L${x1-10} ${y+18} Z" fill="${CY}" opacity="${fade(t,dT+0.6)}"/>`+popc((x0+x1)/2-40,110,"26 CANDLE KE DEPAN",CY,"#0F1B33",38,dT+0.2,t)}
   const zT=W(I("Jadi kau"),5);if(t>=zT){let hh=-1e9,ll=1e9;for(let i=NOW;i<B0;i++){if(Q.SA[i]==null)continue;hh=Math.max(hh,Q.SA[i],Q.SB[i]);ll=Math.min(ll,Q.SA[i],Q.SB[i])}h+=`<rect x="${x0}" y="${C.Y(hh)}" width="${x1-x0+C.cw/2}" height="${C.Y(ll)-C.Y(hh)}" fill="none" stroke="${GOLD}" stroke-width="6" rx="14" opacity="${fade(t,zT)}"/>`+popc(x0-130,cl(C.Y(ll)+70,200,840),"ZON MENANTI",GOLD,"#0F1B33",44,zT+0.2,t)}
   h+=popc(450,40,"AWAN = MASA DEPAN",GOLD,"#0F1B33",50,a+0.1,t);return h},
  (t,a,b)=>{const C=chart(D,NOW-A0+1,{a:A0,b:B0,H:620,y0:140,lines:[{arr:Q.SA,col:GOLD,w:3,op:0.8},{arr:Q.SB,col:RED,w:3,op:0.8}]});let h=cloud(C,Q,A0,B0-1,0.36)+C.svg;
   const mark=(i,s,col,f,t0,dy)=>{if(t<t0)return"";const y1=C.Y(Q.SA[i]),y2=C.Y(Q.SB[i]),x=C.X(i);return `<line x1="${x}" x2="${x}" y1="${y1}" y2="${y2}" stroke="${col}" stroke-width="10" stroke-linecap="round" filter="url(#gw)"/>`+ring(x,(y1+y2)/2,t0,t,col,120,0.6,8)+popc(cl(x,220,680),cl((y1+y2)/2+dy,200,840),s,col,f,40,t0+0.1,t)};
   h+=mark(TH,"TEBAL = SUSAH TEMBUS",GOLD,"#0F1B33",W(I("Awan tebal"),1),-150)+mark(TN,"NIPIS = SENANG PECAH",RED,"#fff",W(I("Awan nipis"),1),150);
   h+=popc(450,40,"TEBAL VS NIPIS",GOLD,"#0F1B33",54,a+0.1,t);return h}
 ]};
