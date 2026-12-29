// Each support volume is 24 independent transparent WebPs. A classic
// script envelope keeps file: canvas exports safe without another image copy.
const Portraits=(()=>{
 const files=new Map(), images=new Map(), directory=window.PORTRAIT_INDEX;
 const hero=i=>window.offlineArt?.[i+1]||'art/stars/'+(i+1)+'.webp?v=3';
 window.registerPortraits=entries=>{
   for(const [name,payload] of Object.entries(entries))images.set(name,'data:image/webp;base64,'+payload);
 };
 function volume(id){
   if(!files.has(id)){
     const task=new Promise((resolve,reject)=>{
       const tag=document.createElement('script');tag.src='art/folk/'+id+'.js?v=5';
       tag.onload=()=>{tag.remove();resolve()};
       tag.onerror=()=>{tag.remove();files.delete(id);reject(new Error('无法读取肖像卷 '+id))};
       document.head.append(tag)
     });
     files.set(id,task)
   }
   return files.get(id)
 }
 async function src(i){
   if(i<108)return hero(i);
   const name=window.CAST[i].name;
   if(!images.has(name))await volume(directory[name]);
   if(!images.has(name))throw new Error('缺失肖像 '+name);
   return images.get(name)
 }
 function load(img,i){
   const name=window.CAST[i].name;
   img.dataset.person=String(i);
   const immediate=i<108?hero(i):images.get(name);
   if(immediate){img.src=immediate;return}
   img.removeAttribute('src');
   src(i).then(url=>{if(img.dataset.person===String(i))img.src=url},()=>{
     if(img.dataset.person===String(i))img.alt=name+' · 画像加载失败'
   })
 }
 const observer=new IntersectionObserver(list=>{
   for(const item of list)if(item.isIntersecting){
     const img=item.target;observer.unobserve(img);load(img,Number(img.dataset.person))
   }
 },{rootMargin:'300px'});
 function lazy(img,i){img.dataset.person=String(i);observer.observe(img)}
 function clear(){observer.disconnect()}
 return {src,load,lazy,clear,hero}
})();
