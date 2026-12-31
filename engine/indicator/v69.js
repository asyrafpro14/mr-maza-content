//@pre VIDEO 69: DOLLAR INDEX DAN GOLD (batch 4). Semua graf ialah ilustrasi sintetik, bukan data sebenar.
function path(pts,seed,z=0.25){const c=[];let k=0;const n=pts[pts.length-1][0]+1;for(let i=0;i<n;i++){while(k<pts.length-2&&i>pts[k+1][0])k++;const [i0,v0]=pts[k],[i1,v1]=pts[k+1];c.push(lerp(v0,v1,cl((i-i0)/((i1-i0)||1)))+(rnd(i*5.1+seed)-0.5)*2*z)}return c}
// panel garis: arr dilukis dalam kotak (x0,y0,w,h), q = progres 0..1
function lp(arr,x0,y0,w,h,col,q,label,op=1){if(q<=0)return"";const mn=Math.min(...arr),mx=Math.max(...arr),n=arr.length;const pts=arr.map((v,i)=>[x0+20+i/(n-1)*(w-40),y0+h-20-(v-mn)/(mx-mn||1)*(h-40)]);
 let g=`<g opacity="${op}"><rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="18" fill="rgba(5,8,15,.55)" stroke="rgba(255,255,255,.14)" stroke-width="2"/>`+txt(x0+20,y0+46,label,col,34,"start")+txt(x0+w-18,y0+h-14,"ilustrasi",MUTE,24,"end")+poly(pts,col,7,q)+`</g>`;
 const e=pts[Math.max(0,Math.round((n-1)*q))];return g+`<circle cx="${e[0]}" cy="${e[1]}" r="11" fill="${col}" filter="url(#gw)"/>`}
function flow(x1,y1,x2,y2,col,q){return q<=0?"":`<line x1="${x1}" y1="${y1}" x2="${lerp(x1,x2,q)}" y2="${lerp(y1,y2,q)}" stroke="${col}" stroke-width="7" stroke-linecap="round" stroke-dasharray="14 10" filter="url(#gw)"/>`}
let DU,GU,GD,D2,G2,D3,G3;
const V={stamp:`<span style="font-size:140px;white-space:nowrap">TAK SELALU!</span>`,title:"DOLLAR<br>& GOLD",sub:"Cara betul baca",pill:"DXY DAN GOLD CARA BETUL",cta:true,seed:true,qfin:true,q:"KOMEN: YA / TAK",
 msgRe:/^Fundamental bukan/,m1:"FUNDAMENTAL",m3:"Cuma konteks pada",
 cheat:["Gold diniagakan dalam dollar Amerika (XAU/USD)","Dollar kuat: gold lebih mahal untuk mata wang lain","Selalunya DXY dan gold lawan arah, tapi bukan selalu","Market takut: dua-dua boleh naik serentak (tempat selamat)","Kadar faedah sebenar dan bank pusat pun gerakkan gold. DXY = konteks, bukan alasan tunggal"],
 groups:[{p:[0,1,2]}],red:[[1,2],[2,0],[2,1]],
 stampT:()=>W(2,1),
 init(){DU=path([[0,100],[10,101.5],[20,103],[30,104.2]],3,0.3);GU=path([[0,100],[10,100.8],[20,102.6],[30,104]],5,0.3);GD=path([[0,100],[30,96.5]],7,0.1);
  D2=path([[0,100],[14,104],[30,100.5]],9,0.3);G2=path([[0,100],[14,96.5],[30,100]],11,0.3);
  D3=path([[0,100],[12,100.6],[30,103.8]],13,0.3);G3=path([[0,100],[12,100.4],[30,104.5]],15,0.3)},
 hits:()=>[W(1,2),W(2,1),S(I("Gold diniagakan")),S(I("Bila dollar")),S(I("gold jadi")),S(I("Sebab tu")),S(I("Tapi bila")),S(I("dua-dua")),S(I("sebab orang")),S(I("Kadar faedah")),S(I("Guna dollar")),S(I("bukan satu"))],
 fl:()=>[[W(2,1),"#E0465A",.4],[S(I("Tapi bila")),"#E0465A",.25]],
 hook(t){let h=lp(DU,40,140,820,300,CY,cl(t/S(1)),"DOLLAR INDEX (DXY)");
  h+=popc(720,180,"DXY NAIK",CY,"#0F1B33",38,W(0,1),t);
  if(t>=S(1)){const g=lp(GD,40,480,820,300,RED,cl((t-S(1))/0.8),"GOLD (XAUUSD)",t>=S(2)?0.35:1);h+=g.replace('stroke="'+RED+'" stroke-width="7"','stroke="'+RED+'" stroke-width="7" stroke-dasharray="14 12"');h+=popc(700,520,"MESTI TURUN?",RED,"#fff",38,W(1,1),t)}
  if(t>=S(2)){h+=lp(GU,40,480,820,300,GOLD,cl((t-S(2))/0.6),"");h+=xk(760,700,W(2,1),t,0.6)}return h},
 steps:[
  (t,a,b)=>{let h="";h+=popc(450,90,"XAU / USD",GOLD,"#0F1B33",96,S(I("Gold diniagakan")),t);if(t>=W(I("Gold diniagakan"),3))h+=popc(450,220,"HARGA GOLD DALAM DOLLAR",INK,"#0F1B33",40,W(I("Gold diniagakan"),3),t);
   const bd=S(I("Bila dollar"));if(t>=bd){const s=1+0.35*ease((t-bd)/0.6);h+=`<g transform="translate(450 420) scale(${s})"><circle r="90" fill="${CY}"/>`+txt(0,30,"$",NAVYC(),96)+`</g>`+arrow(600,470,-1,110,CY,fade(t,bd,0.5),9)+popc(450,560,"DOLLAR KUAT",CY,"#0F1B33",44,bd+0.2,t)}
   const gj=S(I("gold jadi"));if(t>=gj){["RM","EUR","YEN"].forEach((c,i)=>{h+=popc(200+i*250,690,c,MUTE,"#0F1B33",52,gj+0.4+i*0.2,t)});h+=popc(450,820,"GOLD LEBIH MAHAL UNTUK MEREKA",RED,"#fff",40,W(I("gold jadi"),4),t)}return h},
  (t,a,b)=>{const q=cl((t-a-0.3)/(b-a-0.8));let h=lp(D2,40,140,820,300,CY,q,"DXY")+lp(G2,40,480,820,300,GOLD,q,"GOLD");
   if(q>0.5){h+=popc(520,200,"NAIK",CY,"#0F1B33",36,0,t)+popc(520,720,"TURUN",RED,"#fff",36,0,t)}
   h+=popc(450,830,"SELALUNYA LAWAN ARAH",GOLD,"#0F1B33",48,W(I("Sebab tu"),6),t);return h},
  (t,a,b)=>{const d2=S(I("dua-dua"));const q=cl((t-d2)/1.6);let h=popc(450,60,"BILA MARKET TAKUT",RED,"#fff",54,S(I("Tapi bila")),t);
   h+=lp(D3,40,140,820,300,CY,q,"DXY",fade(t,S(I("Tapi bila"))))+lp(G3,40,480,820,300,GOLD,q,"GOLD",fade(t,S(I("Tapi bila"))));
   if(t>=d2+0.6)h+=popc(450,465,"DUA-DUA NAIK",GOLD,"#0F1B33",44,d2+0.6,t);
   if(t>=S(I("sebab orang")))h+=popc(450,830,"ORANG CARI TEMPAT SELAMAT",CY,"#0F1B33",44,S(I("sebab orang")),t);return h},
  (t,a,b)=>{let h="";const P0=I("Kadar faedah");const F=[["DOLLAR",a+0.1,CY],["KADAR FAEDAH SEBENAR",W(P0,0),GOLD],["BANK PUSAT BELI GOLD",W(P0,4),GOLD]];
   F.forEach(([l,t0,c],i)=>{const y=180+i*170;if(t<t0)return;h+=card(260,y,440,120,c,fade(t,t0))+txt(260,y+16,l,c,i?36:48,"middle",fade(t,t0))+flow(480,y,640,470,c,fade(t,t0+0.2,0.5))});
   const gt=W(P0,8);h+=card(740,470,240,170,GOLD,fade(t,gt),"rgba(231,206,124,.18)")+(t>=gt?txt(740,490,"GOLD",GOLD,64,"middle",fade(t,gt)):"");
   if(t>=gt)h+=popc(450,800,"BANYAK FAKTOR GERAKKAN GOLD",GOLD,"#0F1B33",42,gt+0.2,t);return h},
  (t,a,b)=>{let h="";const g1=S(I("Guna dollar")),g2=S(I("bukan satu"));
   h+=card(450,240,760,150,CY,fade(t,g1))+(t>=g1?txt(420,262,"DXY = KONTEKS ARAH",CY,58,"middle",fade(t,g1))+tick(770,240,W(I("Guna dollar"),5),t,0.8):"");
   h+=card(450,470,760,150,RED,fade(t,g2))+(t>=g2?txt(420,488,"ALASAN TUNGGAL MASUK",RED,52,"middle",fade(t,g2))+xk(780,470,W(g2>0?I("bukan satu"):0,2),t,0.8):"");
   if(t>=W(I("bukan satu"),3))h+=popc(450,700,"GABUNG DENGAN STRUKTUR CHART",GOLD,"#0F1B33",40,W(I("bukan satu"),3),t);return h}
 ]};
function NAVYC(){return "#0F1B33"}
