function setC(D,i,o,c,h,l){D.o[i]=o;D.c[i]=c;D.h[i]=h;D.l[i]=l;if(i+1<D.n)D.o[i+1]=c}
function mk(pts,seed,z=0.3){const c=[];let k=0;const n=pts[pts.length-1][0]+1;for(let i=0;i<n;i++){while(k<pts.length-2&&i>pts[k+1][0])k++;const [i0,v0]=pts[k],[i1,v1]=pts[k+1];c.push(lerp(v0,v1,cl((i-i0)/((i1-i0)||1)))+(rnd(i*5.1+seed)-0.5)*2*z)}return ohlc(c,seed)}
function lvl(C,v,col,q,lab,w=5){if(q<=0)return"";const y=C.Y(v);return `<line x1="0" x2="${900*q}" y1="${y}" y2="${y}" stroke="${col}" stroke-width="${w}" stroke-dasharray="14 10"/>`+(lab?txt(10,y-14,lab,col,34,"start",q):"")}
function zone(C,lo,hi,col,q,lab,op=0.22){if(q<=0)return"";const y1=C.Y(hi),y2=C.Y(lo);return `<rect x="0" y="${y1}" width="${900*q}" height="${y2-y1}" fill="${col}" opacity="${op}"/><line x1="0" x2="${900*q}" y1="${y1}" y2="${y1}" stroke="${col}" stroke-width="3"/><line x1="0" x2="${900*q}" y1="${y2}" y2="${y2}" stroke="${col}" stroke-width="3"/>`+(lab?txt(14,y1-14,lab,col,34,"start",q):"")}
// kad checklist yang boleh di-screenshot, muncul masa suara sebut "Save sekarang" / "Screenshot"
function mini(t,t0,title,lines,col=GOLD,saveT){if(t<t0)return"";const q=back(Math.min(1,(t-t0)/0.35));const h=150+lines.length*112;let g=`<g transform="translate(450 ${60+h/2}) scale(${q}) translate(-450 ${-(60+h/2)})"><rect x="10" y="60" width="880" height="${h}" rx="30" fill="rgba(5,8,15,.95)" stroke="${col}" stroke-width="6"/>`+txt(450,140,title,col,56);
 lines.forEach((s,i)=>{const y=232+i*112,ti=t0+0.25+i*0.12;if(t<ti)return;g+=`<circle cx="72" cy="${y-14}" r="32" fill="${col}"/>`+txt(72,y,String(i+1),"#0F1B33",40)+txt(122,y,s,INK,37,"start")});
 return g+`</g>`+popc(450,60+h+66,"SAVE SEKARANG",RED,"#fff",54,saveT??t0+0.9,t)}
//@pre VIDEO 82: KIRA-KIRA DRAWDOWN (batch 5, brief #9). Nombor peratus sahaja, tiada angka wang.
function dd(t,t0,loss,need,col=RED){if(t<t0)return"";let g="";const base=700,sc=4.6,x=140,w=200,q=ease(cl((t-t0)/0.8)),l=loss*q,top=base-100*sc;
 g+=`<rect x="${x}" y="${top}" width="${w}" height="${100*sc}" rx="16" fill="none" stroke="${MUTE}" stroke-width="5" stroke-dasharray="12 8"/>`;
 g+=`<rect x="${x}" y="${base-(100-l)*sc}" width="${w}" height="${(100-l)*sc}" rx="14" fill="${GOLD}" opacity=".9"/>`;
 if(l>0)g+=`<rect x="${x}" y="${top}" width="${w}" height="${l*sc}" rx="14" fill="${col}" opacity=".35"/>`;
 g+=txt(x+w/2,base+60,"AKAUN",MUTE,40)+txt(x+w/2,base-(100-l)*sc+56,Math.round(100-l)+"%","#0F1B33",48);
 g+=popc(x+w/2,top-40,"RUGI "+loss+"%",RED,"#fff",44,t0+0.3,t);
 const t2=t0+1.0;if(t>=t2){const q2=ease(cl((t-t2)/0.6));g+=`<path d="M${x+w+30} ${base-(100-loss)*sc} Q ${x+w+150} ${base-(100-loss)*sc} ${x+w+150} ${lerp(base-(100-loss)*sc,top,q2)}" fill="none" stroke="${CY}" stroke-width="8"/>`;
  g+=card(650,330,400,300,CY,fade(t,t2+0.2))+(t>=t2+0.3?txt(650,290,"PERLU UNTUNG",INK,44)+txt(650,420,"+"+need+"%",GOLD,120):"")}
 return g}
const V={stamp:`<span style="font-size:150px;white-space:nowrap">+100%!</span>`,title:"KIRA-KIRA<br>DRAWDOWN",sub:"Setiap trader kena tahu",pill:"JADUAL DRAWDOWN",cta:true,seed:true,q:"KOMEN: PERLAHAN / KEJAR",
 get finIdx(){return I("Lepas rugi")},msgRe:/^Risk bukan/,m1:"RISK",m2:"BUKAN PILIHAN",m3:"Ia asas pada",m4:"SETIAP TRADE",
 msgTimes:()=>[S(I("Risk bukan")),W(I("Risk bukan"),1),S(I("Ia asas")),W(I("Ia asas"),3)],
 cheat:["Rugi 10%, perlu untung 11% untuk balik","Rugi 20%, perlu untung 25%","Rugi 30%, perlu untung hampir 43%","Rugi 50%, perlu 100%. Rugi 75%, perlu 300%","Formula: % rugi bahagi % baki. Jaga risiko kecil"],
 groups:[{p:[0,1],until:2},{p:[2]}],red:[[0,1],[2,4]],
 stampT:()=>W(2,4),
 init(){},
 hits:()=>[W(0,1),S(1),W(2,4),S(I("perlu untung sebelas")),S(I("perlu dua puluh")),S(I("perlu hampir")),S(I("perlu seratus")),S(I("perlu tiga ratus")),S(I("Screenshot")),S(I("peratus rugi")),S(I("Sebab tu"))],
 fl:()=>[[W(2,4),"#E0465A",.4],[S(I("perlu tiga ratus")),"#E0465A",.3],[S(I("Ni jadual")),"#E7CE7C",.25]],
 hook(t){let h=dd(t,0.2,50,100);const t1=S(1);if(t>=t1&&t<S(2))h+=popc(650,640,"NAIK RISIKO?",RED,"#fff",44,t1,t)+xk(860,640,t1+0.4,t,0.55);return h},
 steps:[
  (t,a,b)=>dd(t,S(I("Rugi sepuluh")),10,11)+popc(450,30,"RUGI KECIL, SENANG BALIK",GOLD,"#0F1B33",48,a+0.2,t),
  (t,a,b)=>dd(t,S(I("Rugi dua puluh")),20,25)+popc(450,30,"MULA MAKIN BERAT",GOLD,"#0F1B33",52,a+0.2,t),
  (t,a,b)=>dd(t,S(I("Rugi tiga puluh")),30,43)+popc(450,30,"HAMPIR 43%",RED,"#fff",56,S(I("perlu hampir")),t),
  (t,a,b)=>{const nj=S(I("Ni jadual")),t75=S(I("Rugi tujuh"));if(t>=nj)return mini(t,nj,"JADUAL DRAWDOWN",["Rugi 10%  >  perlu +11%","Rugi 20%  >  perlu +25%","Rugi 30%  >  perlu +43%","Rugi 50%  >  perlu +100%","Rugi 75%  >  perlu +300%"],GOLD,S(I("Screenshot")));
   return (t<t75?dd(t,a+0.3,50,100):dd(t,t75,75,300))+popc(450,30,t<t75?"SEPARUH AKAUN":"TIGA SUKU AKAUN",RED,"#fff",54,t<t75?a+0.2:t75,t)},
  (t,a,b)=>{let h="";const t1=S(I("peratus rugi")),t2=S(I("Sebab tu"));h+=popc(450,30,"FORMULA",GOLD,"#0F1B33",64,S(I("Formula")),t);
   h+=card(450,300,820,300,GOLD,fade(t,t1));if(t>=t1+0.2){h+=txt(450,270,"PERLU = RUGI ÷ BAKI",INK,64)+txt(450,380,"50% ÷ 50% = 100%",GOLD,70,"middle",fade(t,W(I("peratus rugi"),4)))}
   if(t>=t2)h+=popc(450,620,"RISIKO KECIL SETIAP TRADE",CY,"#0F1B33",48,t2,t)+popc(450,740,"LEBIH PENTING DARI KEJAR BALIK",GOLD,"#0F1B33",42,W(I("Sebab tu"),6),t);return h}
 ]};
