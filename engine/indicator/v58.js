//@pre VIDEO 58: JURNAL TRADING 5 BENDA (Grand Finale batch 3, #56)
function mk(pts,seed,z=0.35){const c=[];let k=0;const n=pts[pts.length-1][0]+1;for(let i=0;i<n;i++){while(k<pts.length-2&&i>pts[k+1][0])k++;const [i0,v0]=pts[k],[i1,v1]=pts[k+1];c.push(lerp(v0,v1,cl((i-i0)/((i1-i0)||1)))+(rnd(i*5.1+seed)-0.5)*2*z)}return ohlc(c,seed)}
function typ(s,t0,t,cps=18){if(t<t0)return"";const n=Math.floor((t-t0)*cps);return s.slice(0,n)+(n<s.length&&Math.floor(t*4)%2?"|":"")}
function paper(x,y,w,h,q=1){return q<=0?"":`<g opacity="${q}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="24" fill="rgba(244,241,232,.97)"/><rect x="${x}" y="${y}" width="${w}" height="96" rx="24" fill="${GOLD}"/><rect x="${x}" y="${y+60}" width="${w}" height="36" fill="${GOLD}"/></g>`}
function ptxt(x,y,s,col="#0F1B33",size=40,font="Pop",anchor="start",op=1){return `<text x="${x}" y="${y}" fill="${col}" font-family="${font}" font-weight="700" font-size="${size}" text-anchor="${anchor}" opacity="${op}">${s}</text>`}
let BA,EN;
const ROWS=["TARIKH, SESI, TIMEFRAME","SEBAB MASUK","RISIKO & STOP LOSS","EMOSI","GAMBAR + PENGAJARAN"];
const V={stamp:`<span style="font-size:140px;white-space:nowrap">NOMBOR 4!</span>`,title:"JURNAL<br>TRADING",sub:"Cara betul tulis",pill:"JURNAL 5 BENDA",cta:true,seed:true,qfin:true,q:"KOMEN: YA / TAK",
 msgRe:/^Jurnal bukan/,m1:"JURNAL",m3:"Ia cermin pada",m4:`<span style="font-size:128px">STORY TRADING</span>`,
 msgTimes:()=>[S(I("Jurnal bukan")),W(I("Jurnal bukan"),1),S(I("Ia cermin")),W(I("Ia cermin"),3)],
 cheat:["Tarikh, sesi dan timeframe: tahu waktu paling kerap silap","Sebab masuk dalam satu ayat","Risiko dan stop loss yang diletak sebelum masuk","Emosi: takut, tamak, bosan, nak cover (paling ramai skip)","Gambar chart sebelum/selepas + 1 pengajaran. Baca balik lepas 20 trade"],
 groups:[{p:[0,1]}],red:[[1,0],[1,1],[1,3]],
 stampT:()=>W(1,3),
 init(){BA=mk([[0,100],[8,103],[13,101.2],[22,105],[26,104]],3,0.3);EN=mk([[0,100],[8,102.6],[14,100.8],[20,103.8]],5,0.3)},
 hits:()=>[S(1),W(1,3),S(I("Tarikh")),S(I("Supaya")),S(I("Sebab masuk")),S(I("Kalau tak")),S(I("Risiko")),S(I("dan di mana")),S(I("Emosi")),S(I("Takut")),S(I("tamak")),S(I("bosan")),S(I("nak cover")),S(I("padahal")),S(I("Gambar")),S(I("Lepas dua")),S(I("Corak"))],
 fl:()=>[[W(1,3),"#E0465A",.4],[S(I("padahal")),"#E0465A",.3]],
 hook(t){let h=paper(60,150,780,730,fade(t,0,0.25))+ptxt(450,218,"JURNAL TRADING","#0F1B33",56,"Anton","middle",fade(t,0,0.25));
  ROWS.forEach((r,i)=>{const t0=W(0,0)+i*0.32,y=280+i*116;if(t<t0)return;const bad=i===3&&t>=S(1);const q=fade(t,t0,0.25);
   h+=`<g opacity="${q}"><rect x="100" y="${y}" width="700" height="100" rx="16" fill="${bad?"rgba(224,70,90,.18)":"rgba(15,27,51,.08)"}" stroke="${bad?RED:"rgba(15,27,51,.25)"}" stroke-width="${bad?6:3}"/><rect x="118" y="${y+18}" width="68" height="68" rx="14" fill="${bad?RED:"#0F1B33"}"/></g>`+ptxt(152,y+68,String(i+1),bad?"#fff":GOLD,48,"Anton","middle",q)+ptxt(212,y+66,r,bad?RED:"#0F1B33",36,"Pop","start",q)});
  if(t>=S(1))h+=popc(700,280+3*116+6,"SKIP",RED,"#fff",44,W(1,2),t,8);return h},
 steps:[
  (t,a,b)=>{let h=paper(80,60,740,420,fade(t,a,0.3))+ptxt(450,128,"TRADE #12","#0F1B33",52,"Anton","middle",fade(t,a,0.3));
   [["Tarikh","Isnin",S(I("Tarikh"))],["Sesi","London",W(I("sesi dan"),0)],["Timeframe","H1",W(I("sesi dan"),2)]].forEach(([k,v,t0],i)=>{const y=230+i*80;if(t>=t0)h+=ptxt(130,y,k+":",MUTE.replace("#9AA6BF","#5A6785"),38)+ptxt(400,y,typ(v,t0+0.1,t),"#0F1B33",40)});
   const sT=S(I("Supaya"));if(t>=sT){const B=[["ASIA",0.35,MUTE],["LONDON",0.45,MUTE],["NEW YORK",1,RED]];B.forEach(([l,v,c],i)=>{const q=ease((t-sT-i*0.15)/0.5),x=200+i*250,hh=230*v*q;h+=`<rect x="${x-60}" y="${800-hh}" width="120" height="${hh}" rx="10" fill="${c}"/>`+txt(x,850,l,INK,34,"middle",fade(t,sT))});
    h+=popc(450,530,"WAKTU PALING KERAP SILAP",RED,"#fff",40,W(I("Supaya"),6),t)}return h},
  (t,a,b)=>{let h=paper(80,80,740,380,fade(t,a,0.3))+ptxt(450,148,"SEBAB MASUK","#0F1B33",52,"Anton","middle",fade(t,a,0.3));const kT=S(I("Kalau tak"));
   if(t<kT){h+=`<line x1="130" x2="770" y1="320" y2="320" stroke="#0F1B33" stroke-width="3" opacity=".3"/>`+ptxt(130,300,typ("Satu ayat yang jelas.",S(I("Tulis dalam")),t,16),"#0F1B33",44);h+=popc(450,560,"SATU AYAT",GOLD,"#0F1B33",56,S(I("Tulis dalam")),t)}
   else{h+=`<line x1="130" x2="770" y1="320" y2="320" stroke="${RED}" stroke-width="4"/>`+(Math.floor(t*3)%2?`<rect x="132" y="250" width="6" height="60" fill="#0F1B33"/>`:"")+xk(700,270,kT+0.4,t,0.8)+popc(450,580,"TAK BOLEH TULIS?",RED,"#fff",50,kT,t)+popc(450,720,"MUNGKIN TIADA SEBAB",RED,"#fff",50,S(I("mungkin")),t)}return h},
  (t,a,b)=>{const k=prog(t,a,S(I("dan di mana")),18);const C=chart(EN,k,{a:0,b:21,H:560,y0:160});let h=C.svg;const sl=C.Y(99.8),en=C.Y(101.3);
   const sT=W(I("dan di mana"),4);if(t>=sT)h+=seg2(0,sl,900,sl,RED,sT,t,6,0.5)+popc(780,sl+50,"STOP LOSS",RED,"#fff",38,sT+0.2,t);
   const eT=W(I("dan di mana"),6);if(t>=eT){h+=seg2(C.X(14),en,900,en,INK,eT,t,4,0.4)+popc(780,en-50,"MASUK",INK,"#0F1B33",38,eT+0.2,t);h+=popc(450,860,"SL DULU, BARU MASUK",GOLD,"#0F1B33",46,eT+0.5,t)}
   h+=popc(450,30,"RISIKO YANG KAU AMBIL",GOLD,"#0F1B33",52,a+0.1,t);return h},
  (t,a,b)=>{let h="";h+=popc(450,40,"EMOSI KAU MASA TU",GOLD,"#0F1B33",60,S(I("Emosi")),t);const E=[["TAKUT","Takut",230,250,CY],["TAMAK","tamak",670,250,GOLD],["BOSAN","bosan",230,460,MUTE],["NAK COVER","nak cover",670,460,RED]];
   E.forEach(([l,p,x,y,c],i)=>{const t0=S(I(p));if(t<t0)return;const s=back((t-t0)/0.3);h+=`<g transform="translate(${x} ${y}) scale(${s}) rotate(${i%2?3:-3})"><rect x="-190" y="-80" width="380" height="160" rx="30" fill="${c}"/>`+txt(0,26,l,c===RED?"#fff":"#0F1B33",72)+`</g>`});
   h+=popc(450,680,"PALING RAMAI SKIP",RED,"#fff",54,S(I("Ini yang")),t)+popc(450,820,"PUNCA KEBANYAKAN SILAP",GOLD,"#0F1B33",50,S(I("padahal")),t);return h},
  (t,a,b)=>{let h="";const lT=S(I("Lepas dua"));if(t<lT){const th=(x,lab,k,t0)=>{if(t<t0)return"";const C=chart(BA,k,{a:0,b:27,H:300,y0:0});return `<g transform="translate(${x} 150) scale(0.46 1)"><rect x="-20" y="-20" width="940" height="340" rx="20" fill="rgba(5,8,15,.7)" stroke="${MUTE}" stroke-width="5"/>${C.svg}</g>`+popc(x+207,130,lab,lab==="SEBELUM"?CY:GOLD,"#0F1B33",38,t0,t)};
    h+=th(20,"SEBELUM",16,S(I("Gambar")))+th(480,"SELEPAS",27,W(I("Gambar"),3));const pT=S(I("dan satu"));if(t>=pT)h+=paper(140,560,620,250,fade(t,pT))+ptxt(450,630,"PENGAJARAN","#0F1B33",48,"Anton","middle",fade(t,pT))+ptxt(190,720,typ("Tunggu candle tutup dulu.",pT+0.3,t,18),"#0F1B33",38)}
   else{for(let i=0;i<20;i++){const t0=lT+i*0.05;if(t<t0)continue;const x=100+(i%5)*175,y=120+Math.floor(i/5)*150,bad=[2,6,11,13,17].includes(i)&&t>=S(I("Corak"));h+=`<g opacity="${fade(t,t0,0.15)}"><rect x="${x-70}" y="${y}" width="140" height="120" rx="14" fill="${bad?"rgba(224,70,90,.25)":"rgba(244,241,232,.9)"}" stroke="${bad?RED:"none"}" stroke-width="6"/>`+ptxt(x,y+74,"#"+(i+1),bad?RED:"#0F1B33",40,"Anton","middle")+`</g>`}
    h+=popc(450,60,"LEPAS 20 TRADE, BACA BALIK",GOLD,"#0F1B33",48,lT,t)+popc(450,800,"CORAK SILAP NAMPAK SENDIRI",RED,"#fff",46,W(I("Corak"),2),t)}return h}
 ]};
