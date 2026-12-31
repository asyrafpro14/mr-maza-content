// Enjin "Cerita realiti trader" (6 babak). Perlu global V (config vNN.js) dan tl.json.
// V = {b:[teks permulaan frasa babak 1..6], sc:[{img|clip, chip:[label,nilai], tag, tone:"red|gold|navy", shake}], rules:[[pencetus,teks]x3], q:"KOMEN: ...", qAt:"teks soalan"}
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ease=p=>1-Math.pow(1-cl(p),3),back=p=>{p=cl(p);const c=1.9;return 1+(c+1)*Math.pow(p-1,3)+c*Math.pow(p-1,2)},lerp=(a,b,p)=>a+(b-a)*p;
const $=id=>document.getElementById(id);
let TL,P,BS=[],RT=[],QT=0,FT=0;
const norm=s=>s.toLowerCase().replace(/[^a-z0-9 ]/g,"").trim();
function I(txt,from=0){const k=norm(txt);for(let i=from;i<P.length;i++)if(norm(P[i].text).startsWith(k))return i;throw new Error("frasa tiada: "+txt)}
const ST=i=>P[i].start;
function el(tag,css,html=""){const e=document.createElement(tag);e.style.cssText=css;e.innerHTML=html;return e}
function build(tl){TL=tl;P=tl.p;
  BS=V.b.map((t,k)=>k===0?0:ST(I(t)));const L=I(V.b[5]);
  RT=V.rules.map(r=>ST(I(r[0],L+1)));QT=ST(I(V.qAt,L));FT=ST(I("Follow",L));
  const W=$("w");
  V.sc.forEach((s,k)=>{const d=el("div",`position:absolute;inset:0;opacity:0;overflow:hidden`);d.id="sc"+k;
    d.appendChild(el("img",`position:absolute;left:0;top:0;width:1080px;height:1920px;object-fit:cover;transform-origin:50% 42%`));d.firstChild.id="im"+k;
    if(!s.clip)d.firstChild.src=s.img;W.appendChild(d)});
  W.appendChild(el("div","position:absolute;inset:0;background:linear-gradient(180deg,rgba(5,8,15,.78) 0%,rgba(5,8,15,0) 22%,rgba(5,8,15,0) 52%,rgba(5,8,15,.55) 68%,rgba(5,8,15,.92) 100%)"));
  W.appendChild(el("div","position:absolute;inset:0;background:#05080F;opacity:0","")).id="dim";
  // kepala
  W.appendChild(el("div","position:absolute;left:60px;right:60px;top:70px;height:4px;background:#E7CE7C;border-radius:2px"));
  W.appendChild(el("div","position:absolute;left:60px;top:92px;font:700 26px Pop;color:#F4F1E8;letter-spacing:3px",`<span style="background:#E7CE7C;color:#0F1B33;padding:2px 10px;border-radius:6px;margin-right:12px">MR MAZA</span>KISAH TRADER`));
  W.appendChild(el("div","position:absolute;right:60px;top:94px;font:700 26px Pop;color:#9AA6BF;letter-spacing:2px")).id="bn";
  // chip masa / label
  W.appendChild(el("div","position:absolute;left:60px;top:170px;background:rgba(15,27,51,.92);border-left:8px solid #E7CE7C;padding:14px 26px 10px;border-radius:10px;opacity:0",`<div id="chk" style="font:700 22px Pop;color:#9AA6BF;letter-spacing:3px"></div><div id="chv" class="A" style="font-size:86px;color:#F4F1E8;line-height:1.05"></div>`)).id="chip";
  W.appendChild(el("div","position:absolute;left:60px;top:345px;padding:10px 24px;border-radius:12px;font-size:58px;opacity:0;transform-origin:0% 50%","")).id="tag";
  // senarai peraturan babak 6
  const R=el("div","position:absolute;left:70px;right:70px;top:330px");R.id="rl";
  R.appendChild(el("div","font-size:84px;color:#E7CE7C;margin-bottom:26px","")).id="rh";R.firstChild.className="A";
  V.rules.forEach((r,k)=>{const c=el("div","display:flex;align-items:center;gap:26px;background:rgba(15,27,51,.92);border:3px solid rgba(231,206,124,.45);border-radius:22px;padding:22px 28px;margin-bottom:22px;opacity:0",
    `<div class="A" style="flex:0 0 86px;height:86px;border-radius:16px;background:#E7CE7C;color:#0F1B33;font-size:64px;text-align:center;line-height:92px">${k+1}</div><div style="font:700 46px/1.22 Pop;color:#F4F1E8">${r[1]}</div>`);c.id="r"+k;R.appendChild(c)});
  W.appendChild(R);
  W.appendChild(el("div","position:absolute;left:0;right:0;top:1060px;text-align:center;opacity:0",`<span class="A" style="display:inline-block;background:#E0465A;color:#fff;font-size:76px;padding:10px 40px;border-radius:16px">${V.q}</span>`)).id="qp";
  W.appendChild(el("div","position:absolute;left:0;right:0;top:1250px;text-align:center;opacity:0",`<span class="A" style="font-size:110px;color:#E7CE7C">MR MAZA</span><span style="display:inline-block;margin-left:22px;vertical-align:28px;background:#E7CE7C;color:#0F1B33;font:700 36px Pop;padding:8px 22px;border-radius:30px">@asyraf_maza</span>`)).id="brand";
  // sarikata karaoke
  W.appendChild(el("div","position:absolute;left:70px;right:70px;top:1330px;text-align:center;font:700 62px/1.3 Pop;color:#fff;text-shadow:0 4px 18px rgba(0,0,0,.9),0 0 4px #000","")).id="sub";
  // bar bab
  let f="";BS.forEach((b,k)=>{const x=b/TL.total*900;f+=`<g transform="translate(${x} 0)"><path d="M0 -8 V-42 L28 -33 L0 -24" fill="#E0465A"/><text id="bl${k}" x="0" y="40" fill="#9AA6BF" font-family="Pop" font-weight="700" font-size="24" text-anchor="middle">0${k+1}</text></g>`});
  W.appendChild(el("div","position:absolute;left:90px;top:1660px;width:900px;height:80px",`<svg width="900" height="80" viewBox="0 -50 900 100" style="overflow:visible"><line x1="0" x2="900" y1="0" y2="0" stroke="rgba(255,255,255,.25)" stroke-width="6" stroke-linecap="round"/><line id="bp" x1="0" x2="0" y1="0" y2="0" stroke="#F4F1E8" stroke-width="6" stroke-linecap="round"/>${f}<circle id="bd" cx="0" cy="0" r="14" fill="#fff"/></svg>`)).id="bar";
  W.appendChild(el("div","position:absolute;left:0;right:0;top:1790px;text-align:center;font:500 24px Pop;color:#9AA6BF",V.foot||"Pendidikan sahaja. Bukan nasihat kewangan. Watak rekaan, visual AI."));
  W.appendChild(el("div","position:absolute;inset:0;background:#fff;opacity:0;mix-blend-mode:screen")).id="fl";
  return TL.total}
function bab(t){let k=0;BS.forEach((b,i)=>{if(t>=b)k=i});return k}
let PR=null;
function render(t){const k=bab(t),b0=BS[k],b1=k<5?BS[k+1]:TL.total,s=V.sc[k],p=(t-b0)/Math.max(0.1,b1-b0);
  V.sc.forEach((_,i)=>{$("sc"+i).style.opacity=i===k?1:0});
  const im=$("im"+k);let sx=0,sh=0;
  if(s.shake&&t-b0<0.6){const a=(1-(t-b0)/0.6)*18;sx=Math.sin(t*90)*a;sh=Math.cos(t*77)*a}
  if(s.clip){const fr=Math.min(s.clip.n,1+Math.floor((t-b0)*s.clip.fps)),src=`${s.clip.dir}/b${String(fr).padStart(4,"0")}.jpg`;if(im.dataset.s!==src){im.dataset.s=src;im.src=src;PR=im.decode().catch(()=>{})}
    im.style.transform=`translate(${sx}px,${sh}px) scale(${1.02+0.04*cl(p)})`}
  else{const dir=k%2?-1:1;im.style.transform=`translate(${sx+dir*30*(p-0.5)}px,${sh}px) scale(${1.06+0.12*ease(p)})`}
  const fp=t-b0;$("fl").style.opacity=k>0&&fp<0.18?0.35*(1-fp/0.18):0;
  $("bn").textContent=`0${k+1} / 06`;
  // chip & tag
  const ch=$("chip"),tg=$("tag");const fc=V.full0&&k===0?fp+1:fp; // V.full0: chip/tag babak 1 penuh dari frame 0
  if(s.chip&&k<5){ch.style.opacity=cl(fc/0.2);ch.style.transform=`translateX(${-40*(1-ease(fc/0.3))}px)`;$("chk").textContent=s.chip[0];$("chv").textContent=s.chip[1]}else ch.style.opacity=0;
  if(s.tag&&k<5){const q=fc-0.35;tg.style.opacity=q>0?1:0;tg.style.transform=`scale(${q>0?back(q/0.35):0}) rotate(${s.tone==="red"?-3:2}deg)`;
    tg.className="A";tg.textContent=s.tag;tg.style.background=s.tone==="gold"?"#E7CE7C":s.tone==="navy"?"#0F1B33":"#E0465A";tg.style.color=s.tone==="gold"?"#0F1B33":"#fff"}else tg.style.opacity=0;
  // babak 6: senarai
  const L=k===5;$("dim").style.opacity=L?0.55*cl(fp/0.5):0;$("rl").style.opacity=L?1:0;
  $("rh").textContent=V.rh||"3 PERATURAN";$("rh").style.opacity=L?cl(fp/0.3):0;
  V.rules.forEach((_,i)=>{const e=$("r"+i),q=t-RT[i];e.style.opacity=L&&q>0?cl(q/0.25):0;e.style.transform=`translateX(${q>0?-60*(1-ease(q/0.35)):-60}px)`});
  const qq=t-QT;$("qp").style.opacity=L&&qq>0?1:0;$("qp").style.transform=`scale(${qq>0?back(qq/0.35):0})`;
  const bb=t-FT;$("brand").style.opacity=L&&bb>0?cl(bb/0.3):0;
  // sarikata
  let cur=null;for(const ph of P){if(t>=ph.start-0.05&&t<=ph.end+0.25)cur=ph}
  const sub=$("sub");sub.style.top=L?"1400px":"1330px";
  if(cur){let h="";cur.words.forEach((w,i)=>{const nx=i+1<cur.words.length?cur.words[i+1][1]:cur.end;const on=t>=w[1]&&t<nx;
      h+=on?`<span style="background:#E0465A;border-radius:10px;padding:0 10px">${w[0]}</span> `:`<span>${w[0]}</span> `});sub.innerHTML=h}else sub.innerHTML="";
  // bar
  const x=cl(t/TL.total)*900;$("bd").setAttribute("cx",x);$("bp").setAttribute("x2",x);BS.forEach((b,i)=>$("bl"+i).setAttribute("fill",t>=b?"#E7CE7C":"#9AA6BF"));
  return PR}
