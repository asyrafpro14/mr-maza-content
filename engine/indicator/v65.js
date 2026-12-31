//@pre VIDEO 65: DONCHIAN CHANNEL (batch 4)
function mk(pts,seed,z=0.35){const c=[];let k=0;const n=pts[pts.length-1][0]+1;for(let i=0;i<n;i++){while(k<pts.length-2&&i>pts[k+1][0])k++;const [i0,v0]=pts[k],[i1,v1]=pts[k+1];c.push(lerp(v0,v1,cl((i-i0)/((i1-i0)||1)))+(rnd(i*5.1+seed)-0.5)*2*z)}return ohlc(c,seed)}
// Donchian: atas = high tertinggi n candle, bawah = low terendah n candle, tengah = purata
function donch(D,n=20,key="d"){const up=[],lo=[],mid=[];for(let i=0;i<D.n;i++){if(i<n-1){up.push(null);lo.push(null);mid.push(null);continue}let hh=-1e9,ll=1e9;for(let j=i-n+1;j<=i;j++){hh=Math.max(hh,D.h[j]);ll=Math.min(ll,D.l[j])}up.push(hh);lo.push(ll);mid.push((hh+ll)/2)}D[key]={up,lo,mid};return D}
// breakout: tutup di luar saluran candle sebelumnya
function brk(D,a,b,dir=1){const r=[];for(let i=Math.max(a,20);i<b;i++){const d=D.d;if(dir>0&&d.up[i-1]!=null&&D.c[i]>d.up[i-1])r.push(i);if(dir<0&&d.lo[i-1]!=null&&D.c[i]<d.lo[i-1])r.push(i)}return r}
const DL=(D,o={})=>[{arr:D.d.up,col:GOLD,w:5,...o},{arr:D.d.lo,col:RED,w:5,...o},{arr:D.d.mid,col:MUTE,w:3,dash:"10 8",...o}];
let HK,BD,TT,VO,RF,TB;
const V={stamp:`<span style="font-size:150px;white-space:nowrap">TUNGGU DULU!</span>`,title:"DONCHIAN<br>CHANNEL",sub:"Cara betul baca",pill:"DONCHIAN CARA BETUL",cta:true,seed:true,qfin:true,q:"KOMEN: YA / TAK",
 cheat:["Richard Donchian: atas = high 20 candle, bawah = low 20 candle, tengah = purata","Turtle Traders terkenal guna breakout 20 dan 55 hari","Saluran melebar: volatility naik. Menyempit: market rehat","Breakout paling banyak gagal masa market range. Semak struktur dan TF besar","Garis di seberang tunjuk di mana trend dikira patah"],
 groups:[{p:[0,1]}],red:[[0,1],[0,7],[1,0]],
 stampT:()=>S(1),
 init(){HK=donch(mk([[0,100],[8,103.6],[14,100.4],[22,103.8],[30,100.6],[38,103.7],[46,100.5],[54,103.5],[57,103.2],[59,105],[61,103.6],[65,101],[69,101.6]],3,0.3));
  BD=donch(mk([[0,100],[10,103],[18,100.8],[30,106],[36,104],[50,109],[56,107.2],[69,111]],5,0.35));
  TT=donch(donch(mk([[0,100],[20,99],[40,104],[50,102.5],[70,110],[78,108],[100,116],[106,114.5],[115,119]],7,0.4),55,"d55"));
  VO=donch(mk([[0,100],[30,100.6],[33,100],[36,104.5],[40,98.8],[44,105.5],[48,99.5],[52,102.5],[56,101.6],[60,102.2],[64,101.7],[68,102.1],[72,101.8],[79,102]],9,0.2));
  RF=donch(mk([[0,100],[6,104],[12,100.2],[18,104.1],[22,104.6],[26,101],[32,104],[36,100.3],[40,99.6],[44,103.4],[50,104.1],[53,104.8],[58,100.8],[64,103.6],[69,102]],11,0.3));
  TB=donch(mk([[0,100],[12,103],[18,101.6],[30,106],[35,104.6],[48,109],[52,108],[58,104],[62,102.5],[69,101.5]],13,0.35))},
 hits:()=>[W(0,1),W(0,7),S(1),S(I("Indicator ni")),S(I("Garis atas")),S(I("Garis bawah")),S(I("Garis tengah")),S(I("Kumpulan Turtle")),S(I("Saluran melebar")),S(I("Saluran menyempit")),S(I("Breakout paling")),S(I("Tengok struktur")),S(I("Garis di seberang"))],
 fl:()=>[[S(1),"#E0465A",.4],[W(I("Garis di seberang"),9),"#E0465A",.25]],
 hook(t){const D=HK,b=D.n,a=b-46,eT=S(1)+1.4,k=prog(t,0,eT,46);const C=chart(D,k,{a,b,H:560,y0:200,lines:DL(D)});let h=C.svg;const bi=brk(D,a,b)[0];
  if(bi!=null&&C.last>bi){const tb=tAt(bi,C,0,eT),y=C.Y(D.c[bi]);h+=dot(C.X(bi),y,GOLD,tb,t,12)+popc(C.X(bi)-40,y-80,"KEJAR?",GOLD,"#0F1B33",44,tb,t);if(t>=S(1)+0.9)h+=xk(C.X(bi)+90,y-80,S(1)+0.9,t,0.7)}
  h+=popc(450,820,"PECAH HIGH 20 CANDLE",GOLD,"#0F1B33",46,W(0,4),t);return h},
 steps:[
  (t,a,b)=>{const D=BD,bb=D.n,aa=bb-46,k=prog(t,a,S(I("Garis atas")),46);const L=[];const tA=S(I("Garis atas")),tB=S(I("Garis bawah")),tM=S(I("Garis tengah"));
   if(t>=tA)L.push({arr:D.d.up,col:GOLD,w:6,p:cl((t-tA)/0.8)});if(t>=tB)L.push({arr:D.d.lo,col:RED,w:6,p:cl((t-tB)/0.8)});if(t>=tM)L.push({arr:D.d.mid,col:MUTE,w:4,dash:"10 8",p:cl((t-tM)/0.8)});
   const C=chart(D,k,{a:aa,b:bb,H:560,y0:170,lines:L});let h=C.svg;h+=popc(450,40,"RICHARD DONCHIAN",GOLD,"#0F1B33",56,W(I("Indicator ni"),3),t);
   if(t>=tA)h+=popc(450,820,"ATAS = HIGH TERTINGGI 20",GOLD,"#0F1B33",44,tA+0.2,t);if(t>=tB)h+=popc(450,820,"BAWAH = LOW TERENDAH 20",RED,"#fff",44,S(I("low terendah")),t);if(t>=tM)h+=popc(450,820,"TENGAH = PURATA DUA-DUA",MUTE,"#0F1B33",44,S(I("purata dua")),t);return h},
  (t,a,b)=>{const D=TT,bb=D.n,aa=bb-60,k=prog(t,a,b-0.4,60);const tk=S(I("Kumpulan Turtle")),t20=W(I("Kumpulan Turtle"),7),t55=W(I("Kumpulan Turtle"),11);const L=[];
   if(t>=t20)L.push({arr:D.d.up,col:GOLD,w:5},{arr:D.d.lo,col:GOLD,w:5,op:0.6});if(t>=t55)L.push({arr:D.d55.up,col:CY,w:6},{arr:D.d55.lo,col:CY,w:6,op:0.6});
   const C=chart(D,k,{a:aa,b:bb,H:560,y0:170,lines:L});let h=C.svg;h+=popc(450,40,"TURTLE TRADERS",GOLD,"#0F1B33",60,tk+0.2,t);
   if(t>=t20)h+=popc(300,820,"20 HARI",GOLD,"#0F1B33",54,t20,t);if(t>=t55)h+=popc(620,820,"55 HARI",CY,"#0F1B33",54,t55,t);return h},
  (t,a,b)=>{const D=VO,bb=D.n,aa=bb-50,k=prog(t,a,S(I("market tengah"))+0.5,50);const C=chart(D,k,{a:aa,b:bb,H:560,y0:170,lines:DL(D)});let h="";
   const fillP=[];for(let i=aa;i<=Math.min(C.last,bb-1);i++)if(D.d.up[i]!=null)fillP.push([C.X(i),C.Y(D.d.up[i])]);const back_=[];for(let i=Math.min(C.last,bb-1);i>=aa;i--)if(D.d.lo[i]!=null)back_.push([C.X(i),C.Y(D.d.lo[i])]);
   if(fillP.length>1)h+=`<polygon points="${fillP.concat(back_).map(p=>p[0].toFixed(1)+","+p[1].toFixed(1)).join(" ")}" fill="${CY}" opacity=".1"/>`;h+=C.svg;
   const wi=aa+20,ni=bb-2;if(t>=S(I("Saluran melebar"))){const x=C.X(wi);h+=`<line x1="${x}" x2="${x}" y1="${C.Y(D.d.up[wi])}" y2="${C.Y(D.d.lo[wi])}" stroke="#fff" stroke-width="5" opacity="${fade(t,S(I("Saluran melebar")))}"/>`;h+=popc(450,40,"MELEBAR = VOLATILITY NAIK",GOLD,"#0F1B33",46,S(I("volatility naik")),t)}
   if(t>=S(I("Saluran menyempit"))&&C.last>=ni){const x=C.X(ni);h+=`<line x1="${x}" x2="${x}" y1="${C.Y(D.d.up[ni])}" y2="${C.Y(D.d.lo[ni])}" stroke="${CY}" stroke-width="5"/>`}
   if(t>=S(I("Saluran menyempit")))h+=popc(450,820,"MENYEMPIT = MARKET REHAT",CY,"#0F1B33",46,S(I("market tengah")),t);return h},
  (t,a,b)=>{const D=RF,bb=D.n,aa=bb-46,k=prog(t,a,S(I("Tengok struktur")),46);const C=chart(D,k,{a:aa,b:bb,H:560,y0:170,lines:DL(D)});let h=C.svg;
   const top=Math.max(...D.h.slice(aa,bb)),bot=Math.min(...D.l.slice(aa,bb));h+=band(C.Y(top),C.Y(bot),CY,fade(t,S(I("Breakout paling")),0.5),0.06);
   const bs=[...brk(D,aa,bb,1),...brk(D,aa,bb,-1)].sort((x,y)=>x-y).filter((i,j,A)=>j===0||i-A[j-1]>2);bs.forEach(i=>{if(i>C.last)return;const tt=tAt(i,C,a,S(I("Tengok struktur")));h+=xk(C.X(i),C.Y(D.c[i])+(D.c[i]>D.d.mid[i]?-70:70),Math.max(tt,W(I("Breakout paling"),3)),t,0.5)});
   h+=popc(450,40,"BANYAK GAGAL DALAM RANGE",RED,"#fff",48,W(I("Breakout paling"),3),t);h+=popc(450,820,"SEMAK STRUKTUR + TF BESAR",GOLD,"#0F1B33",46,S(I("Tengok struktur")),t);return h},
  (t,a,b)=>{const D=TB,bb=D.n,aa=bb-46,k=prog(t,a,b-0.5,46);const C=chart(D,k,{a:aa,b:bb,H:560,y0:170,lines:DL(D)});let h=C.svg;h+=popc(450,40,"TREND NAIK",GOLD,"#0F1B33",56,a+0.2,t);
   const bi=brk(D,aa,bb,-1)[0];if(bi!=null&&C.last>bi){const tb=Math.max(tAt(bi,C,a,b-0.5),S(I("Garis di seberang")));const y=C.Y(D.c[bi]);h+=dot(C.X(bi),y,RED,tb,t,13)+popc(Math.min(C.X(bi),700),y+80,"LOW 20 PECAH",RED,"#fff",42,tb,t);
    h+=popc(450,820,"TREND DIKIRA PATAH",RED,"#fff",54,Math.max(tb,W(I("Garis di seberang"),8)),t)}return h}
 ]};
