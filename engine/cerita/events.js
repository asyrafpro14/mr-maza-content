// guna: node events.js v39  -> v39/ev.json (masa babak, peraturan, soalan, babak shake)
const {chromium}=require("playwright");const fs=require("fs"),path=require("path");
(async()=>{const d=process.argv[2];const b=await chromium.launch();const p=await b.newPage();await p.goto("file://"+path.resolve(d,"v.html"));
const ev=await p.evaluate(tl=>{build(tl);return{bs:BS,rt:RT,qt:QT,ft:FT,shake:V.sc.map((s,i)=>s.shake?BS[i]:null).filter(x=>x!==null),tags:V.sc.map((s,i)=>s.tag&&i<5?BS[i]+0.35:null).filter(x=>x!==null),total:TL.total}},JSON.parse(fs.readFileSync(path.resolve(d,"tl.json"))));
fs.writeFileSync(path.resolve(d,"ev.json"),JSON.stringify(ev));await b.close();console.log(JSON.stringify(ev))})();
