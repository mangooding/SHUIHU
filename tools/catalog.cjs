// node tools/catalog.cjs   Keep the two source tables human-editable and usable from file:.
const fs=require("node:fs"), data="./data/";
const read=name=>JSON.parse(fs.readFileSync(data+name+".json","utf8").replace(/^\uFEFF/,""))
const people=read("stars").concat(read("support")), names=new Set(people.map(p=>p.name))
if(names.size!==people.length)throw Error("重名 "+people.map(x=>x.name).filter((x,i,a)=>a.indexOf(x)!==i))
const bios=new Map();
for(const p of people){
 if(bios.has(p.bio))throw Error('小传重复 '+p.name+' '+bios.get(p.bio))
 bios.set(p.bio,p.name)
}
const missing=new Set(), isolated=[];
for (const p of people) {
 if(!p.name||!p.bio||p.bio.length<4||!p.group||!p.role||!(p.chapter>=1&&p.chapter<=120))throw Error(JSON.stringify(p))
 for(let [other,term] of p.links) if(other===p.name||!names.has(other)||!term)missing.add(other);
 if(!p.links.some(([name])=>names.has(name))) isolated.push(p.name)
}
console.log(people.length,"人",people.reduce((t,p)=>t+p.links.length,0),"项关系","缺名",Array.from(missing).join(" "),"无出边",isolated.join(" "));
fs.writeFileSync(data+"cast.js","window.CAST="+JSON.stringify(people)+";\n")
if(missing.size||isolated.length)process.exitCode=1;