function setC(D,i,o,c,h,l){D.o[i]=o;D.c[i]=c;D.h[i]=h;D.l[i]=l;if(i+1<D.n)D.o[i+1]=c}
function mk(pts,seed,z=0.3){const c=[];let k=0;const n=pts[pts.length-1][0]+1;for(let i=0;i<n;i++){while(k<pts.length-2&&i>pts[k+1][0])k++;const [i0,v0]=pts[k],[i1,v1]=pts[k+1];c.push(lerp(v0,v1,cl((i-i0)/((i1-i0)||1)))+(rnd(i*5.1+seed)-0.5)*2*z)}return ohlc(c,seed)}
function lvl(C,v,col,q,lab,w=5){if(q<=0)return"";const y=C.Y(v);return `<line x1="0" x2="${900*q}" y1="${y}" y2="${y}" stroke="${col}" stroke-width="${w}" stroke-dasharray="14 10"/>`+(lab?txt(10,y-14,lab,col,34,"start",q):"")}
function zone(C,lo,hi,col,q,lab,op=0.22){if(q<=0)return"";const y1=C.Y(hi),y2=C.Y(lo);return `<rect x="0" y="${y1}" width="${900*q}" height="${y2-y1}" fill="${col}" opacity="${op}"/><line x1="0" x2="${900*q}" y1="${y1}" y2="${y1}" stroke="${col}" stroke-width="3"/><line x1="0" x2="${900*q}" y1="${y2}" y2="${y2}" stroke="${col}" stroke-width="3"/>`+(lab?txt(14,y1-14,lab,col,34,"start",q):"")}
// kad checklist yang boleh di-screenshot, muncul masa suara sebut "Save sekarang" / "Screenshot"
function mini(t,t0,title,lines,col=GOLD,saveT){if(t<t0)return"";const q=back(Math.min(1,(t-t0)/0.35));const h=150+lines.length*112;let g=`<g transform="translate(450 ${60+h/2}) scale(${q}) translate(-450 ${-(60+h/2)})"><rect x="10" y="60" width="880" height="${h}" rx="30" fill="rgba(5,8,15,.95)" stroke="${col}" stroke-width="6"/>`+txt(450,140,title,col,56);
 lines.forEach((s,i)=>{const y=232+i*112,ti=t0+0.25+i*0.12;if(t<ti)return;g+=`<circle cx="72" cy="${y-14}" r="32" fill="${col}"/>`+txt(72,y,String(i+1),"#0F1B33",40)+txt(122,y,s,INK,37,"start")});
 return g+`</g>`+popc(450,60+h+66,"SAVE SEKARANG",RED,"#fff",54,saveT??t0+0.9,t)}
//@pre VIDEO 89: RISK 1% VS 5% (batch 6, brief #12). Nombor peratus sahaja, tiada angka wang, tiada galakan lot.
function Ls(t,t0,n,dur,y=120){let g="";for(let i=0;i<10;i++){const ti=t0+i*dur/10;if(t<ti)break;g+=popc(90+i*80,y,"L",RED,"#fff",36,ti,t)}return g}
function acct(t,t0,r,dur=2.2){if(t<t0)return"";const kk=Math.min(10,Math.floor(cl((t-t0)/dur)*10.999));const v=100*Math.pow(1-r/100,kk);let g="";const base=760,sc=4.6,x=150,w=220,top=base-100*sc;
 g+=Ls(t,t0,10,dur,110);g+=`<rect x="${x}" y="${top}" width="${w}" height="${100*sc}" rx="16" fill="none" stroke="${MUTE}" stroke-width="5" stroke-dasharray="12 8"/>`;
 g+=`<rect x="${x}" y="${base-v*sc}" width="${w}" height="${v*sc}" rx="14" fill="${v>75?GOLD:RED}" opacity=".9"/>`+txt(x+w/2,base+56,"AKAUN",MUTE,40);
 g+=card(640,400,380,320,v>75?GOLD:RED,fade(t,t0+0.1))+(t>=t0+0.2?txt(640,330,"RISK "+r+"%",INK,52)+txt(640,410,"KALAH "+kk+"X",MUTE,40)+txt(640,520,Math.round(v)+"%",v>75?GOLD:RED,120):"");return g}
const V={stamp:`<span style="font-size:150px;white-space:nowrap">TINGGAL 60%!</span>`,title:"KIRA-KIRA<br>RISIKO",sub:"Setiap trade",pill:"JADUAL RISIKO",cta:true,seed:true,q:"KOMEN: TETAP / RASA",
 get finIdx(){return I("Risk kau")},msgRe:/^Risk bukan/,m1:"RISK",m2:"BUKAN PILIHAN",m3:"Ia asas pada",m4:"SETIAP TRADE",
 msgTimes:()=>[S(I("Risk bukan")),W(I("Risk bukan"),1),S(I("Ia asas")),W(I("Ia asas"),3)],
 cheat:["Kalah 10 kali berturut BOLEH berlaku","Risk 1%: lepas 10 kalah, baki 90%","Risk 2%: lepas 10 kalah, baki 82%","Risk 5%: baki 60%, perlu +67% untuk balik","Formula: baki = (1 tolak risiko) kuasa bil. kalah"],
 groups:[{p:[0],until:1},{p:[1,2]}],red:[[0,1],[2,3]],
 stampT:()=>W(2,3),
 init(){},
 hits:()=>[W(0,1),S(1),W(2,3),S(I("Kalah sepuluh")),S(I("baki sembilan")),S(I("baki lapan")),S(I("baki enam")),S(I("perlu untung")),S(I("Screenshot")),S(I("satu tolak")),S(I("Risiko kecil"))],
 fl:()=>[[W(2,3),"#E0465A",.4],[S(I("baki enam")),"#E0465A",.3],[S(I("Ni jadual")),"#E7CE7C",.25]],
 hook(t){return acct(t,S(1),5,2.6)},
 steps:[
  (t,a,b)=>{let h=Ls(t,S(I("Kalah sepuluh"))+0.2,10,2.2,300);h+=popc(450,40,"10 KALAH BERTURUT",RED,"#fff",56,a+0.2,t);const t2=S(I("walaupun"));
   if(t>=W(I("Kalah sepuluh"),4))h+=popc(450,500,"BOLEH BERLAKU",GOLD,"#0F1B33",60,W(I("Kalah sepuluh"),4),t);if(t>=t2)h+=popc(450,680,"WALAUPUN STRATEGI BAGUS",CY,"#0F1B33",48,t2,t);return h},
  (t,a,b)=>acct(t,S(I("Risk satu")),1,2.6)+(t>=S(I("baki sembilan"))?popc(450,860,"BAKI 90%",GOLD,"#0F1B33",56,S(I("baki sembilan")),t):""),
  (t,a,b)=>acct(t,S(I("Risk dua")),2,2.2)+(t>=S(I("baki lapan"))?popc(450,860,"BAKI 82%",GOLD,"#0F1B33",56,S(I("baki lapan")),t):""),
  (t,a,b)=>{const nj=S(I("Ni jadual")),t2=S(I("Untuk balik"));if(t>=nj)return mini(t,nj,"10 KALAH BERTURUT",["Risk 1%  >  baki 90%","Risk 2%  >  baki 82%","Risk 5%  >  baki 60%","Dari 60%  >  perlu +67%","Kalah 10 kali boleh berlaku"],GOLD,S(I("Screenshot")));
   let h=acct(t,S(I("Risk lima peratus,")),5,2.0);if(t>=t2)h+=popc(450,860,"BALIK MODAL: PERLU +67%",RED,"#fff",50,t2+0.3,t);return h},
  (t,a,b)=>{let h="";const t0=S(I("Formula")),t1=S(I("satu tolak")),t2=S(I("kuasa")),t3=S(I("Risiko kecil"));h+=popc(450,30,"FORMULA",GOLD,"#0F1B33",64,t0,t);
   h+=card(450,300,840,320,GOLD,fade(t,t1));if(t>=t1+0.2){h+=txt(450,250,"BAKI = (1 tolak RISK)",INK,60)+txt(450,330,"kuasa BIL. KALAH",INK,56,"middle",fade(t,t2))+txt(450,420,"0.95 kuasa 10 = 60%",GOLD,60,"middle",fade(t,t2+0.6))}
   if(t>=t3)h+=popc(450,620,"RISIKO KECIL",CY,"#0F1B33",54,t3,t)+popc(450,740,"= MASA UNTUK BETULKAN SILAP",GOLD,"#0F1B33",44,W(I("Risiko kecil"),3),t);return h}
 ]};
