// Check the exact assets loaded by the site, without executing the script wrappers.
const fs=require('node:fs'),{createHash}=require('node:crypto');
const heroes=require('../data/stars.json'),folk=require('../data/support.json');
const read=(id,prefix,suffix)=>{
 const raw=fs.readFileSync('art/folk/'+id+'.js','utf8').trim();
 if(!raw.startsWith(prefix)||!raw.endsWith(suffix))throw Error('图册格式错误 '+id);
 return JSON.parse(raw.slice(prefix.length,-suffix.length))
};
const index=read('index','window.PORTRAIT_INDEX=',';'),names=new Set(folk.map(p=>p.name)),seen=new Map();
function check(name,bytes){
 if(bytes.toString('ascii',0,4)!=='RIFF'||bytes.toString('ascii',8,12)!=='WEBP'||bytes.readUInt32LE(4)+8!==bytes.length)throw Error('图像格式错误 '+name);
 const hash=createHash('sha256').update(bytes).digest('hex');
 if(seen.has(hash))throw Error('重复肖像 '+name+' '+seen.get(hash));
 seen.set(hash,name)
}
heroes.forEach(({name},i)=>check(name,fs.readFileSync('art/stars/'+(i+1)+'.webp')));
for(const id of new Set(Object.values(index))){
 if(!/^\d+$/.test(id))throw Error('图册编号错误 '+id);
 const entries=read(id,'window.registerPortraits(',');');
 for(const [name,encoded] of Object.entries(entries)){
   if(index[name]!==id||!names.delete(name))throw Error('图册错位 '+name);
   check(name,Buffer.from(encoded,'base64'))
 }
}
if(names.size||Object.keys(index).length!==folk.length)throw Error('图册索引不完整 '+Array.from(names).join(' '));
console.log('独立 WebP 肖像',seen.size,'张，其中好汉',heroes.length,'张，配角',folk.length,'张');
