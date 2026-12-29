"use strict";
const Atlas=(()=>{
 const viewport=$('atlasView'),plane=$('atlasPlane'),places=$('atlasPlaces');
 // Position of each label under its illustrated landmark, in painting coordinates.
 const coords={
  hall:[783,350],inn:[1348,797],ferry:[1040,847],beach:[645,735],pavilion:[628,606],gates:[919,617],
  arsenal:[1095,371],ambush:[310,864],navy:[965,785],prison:[481,373],
  beacon:[439,507],eastInn:[1352,807],westInn:[169,820],southInn:[484,912],northInn:[315,74],
  front:[581,556],left:[472,400],right:[1111,396],back:[680,209],rear:[960,217],duck:[1194,599],
  yantai:[803,222],eastGate:[1016,437],westGate:[539,442],northGate:[518,251],
  northFort:[636,113],eastFort:[1284,464],southFort:[613,723],westFort:[268,461],
  nw:[208,247],ne:[1323,238],sw:[234,668],se:[1300,676],
  shore:[235,864],boats:[947,811],return:[1311,845],dream:[819,631],lake:[352,812]
 };
 const defaultEra=mapEras.find(e=>e.chapter===71);
 let era,site,scale=1,x=0,y=0,w=0,h=0;
 const path=()=>`map/${era.chapter}/${site[0]}`;
 const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
 function layout(){
   if(!viewport.clientWidth)return;
   if(w&&h){x*=viewport.clientWidth/w;y*=viewport.clientHeight/h}
   w=viewport.clientWidth;h=viewport.clientHeight;
   paint()
 }
 function paint(){
   const width=w*scale,height=h*scale;
   x=clamp(x,w-width,0);y=clamp(y,h-height,0);
   plane.style.cssText=`width:${width}px;height:${height}px;transform:translate3d(${x}px,${y}px,0)`;
   $('zoomOut').disabled=scale<=1;$('zoomIn').disabled=scale>=3;
 }
 function zoom(next,cx=w/2,cy=h/2){
   next=clamp(next,1,3);
   x=cx-(cx-x)*next/scale;y=cy-(cy-y)*next/scale;scale=next;
   paint()
 }
 function reveal(key){
   const [u,v]=coords[key],px=u*w*scale/1536,py=v*h*scale/1024;
   if(px+x<64||px+x>w-64||py+y<68||py+y>h-66){
     x=w/2-px;y=h/2-py;paint()
   }
 }
 const chapters=$('eras');
 for(const e of mapEras){
   const a=el('a');a.href='#map/'+e.chapter;a.setAttribute('aria-label',`第${e.chapter}回 ${e.title}`);
   a.append(el('small','','第'+e.chapter+'回'),el('span','eraLong',e.title),el('span','eraShort',e.short));
   a.onclick=ev=>{
     // Follow the same landmark across editions of the map when it is still present.
     if(ev.ctrlKey||ev.shiftKey||ev.metaKey||ev.altKey||site[0]==='hall'||!e.spots.some(s=>s[0]===site[0]))return;
     ev.preventDefault();
     location.hash='map/'+e.chapter+'/'+site[0]
   };
   chapters.append(a)
 }
 function period(e){
   era=e;
   $('eraTitle').textContent=e.title;$('eraStory').textContent=e.intro;
   const source=$('mapChapter');
   source.textContent='原著 · 第'+e.chapter+'回 ↗';
   source.href='https://zh.wikisource.org/zh-hans/水滸傳_(120回本)/第'+String(e.chapter).padStart(3,'0')+'回';
   Array.from(chapters.children).forEach((a,i)=>a.setAttribute('aria-current',mapEras[i]===e?'step':'false'));
   MapArt.draw(e.chapter);
   places.replaceChildren();
   for(const [k,label] of e.spots){
     const [u,v]=coords[k],b=el('button','mapPin',label);
     b.style.cssText=`left:${u/15.36}%;top:${v/10.24}%`;
     b.dataset.site=k;
     if(/水寨|水军|湖|泊|芦|分舟/.test(label))b.classList.add('onWater');
     if(/酒店/.test(label))b.classList.add('tavern');
     b.onclick=()=>select(k);
     b.onfocus=()=>{if(b.matches(':focus-visible'))reveal(k)};
     places.append(b)
   }
   $('atlasNotes').scrollTop=0
 }
 function select(key){
   if(key===site[0]){reveal(key);return}
   location.hash='map/'+era.chapter+'/'+key
 }
 function show(chapter,key){
   const e=mapEras.find(a=>a.chapter===Number(chapter))||defaultEra;
   const s=e.spots.find(p=>p[0]===key)||e.spots[0];
   const switched=era!==e;
   if(switched)period(e);
   if(w!==viewport.clientWidth||h!==viewport.clientHeight)layout();
   if(site===s)return;
   site=s;
   const [id,label,story,people]=s;
   const i=e.spots.indexOf(s);
   for(const b of places.children)b.setAttribute('aria-pressed',String(b.dataset.site===id));
   $('siteNumber').textContent=`${i+1} / ${e.spots.length}`;
   $('siteName').textContent=label;
   $('siteStory').textContent=story;
   const panel=$('sitePeople');panel.replaceChildren();
   for(const n of people){
     const j=byName.get(n),b=el('button');
     b.innerHTML=thumb(j);b.append(n);
     if(j>=108)Portraits.load(b.querySelector('img'),j);
     b.title='查看'+n+'人物卡';b.onclick=ev=>openPerson(j,ev);
     panel.append(b)
   }
   if(!switched||key)reveal(id);
   if(!switched){
     const notes=$('atlasNotes'),article=$('atlasSite');
     if(article.getBoundingClientRect().bottom>notes.getBoundingClientRect().bottom)
       notes.scrollTop+=article.getBoundingClientRect().top-notes.getBoundingClientRect().top
   }
 }
 function cycle(delta){
   const a=era.spots;
   select(a[(a.indexOf(site)+delta+a.length)%a.length][0])
 }
 $('sitePrev').onclick=()=>cycle(-1);
 $('siteNext').onclick=()=>cycle(1);
 $('zoomIn').onclick=()=>zoom(scale*1.4);
 $('zoomOut').onclick=()=>zoom(scale/1.4);
 $('fitMap').onclick=()=>zoom(1);
 new ResizeObserver(layout).observe(viewport);
 viewport.onwheel=ev=>{
   ev.preventDefault();
   const r=viewport.getBoundingClientRect();
   zoom(scale*Math.exp(-ev.deltaY*.0016),ev.clientX-r.left,ev.clientY-r.top)
 };
 viewport.onkeydown=ev=>{
   if(ev.key==='+'||ev.key==='=')zoom(scale*1.4);
   else if(ev.key==='-')zoom(scale/1.4);
   else if(ev.key==='0')zoom(1);
   else if(ev.key==='ArrowLeft'||ev.key==='ArrowRight')cycle(ev.key==='ArrowLeft'?-1:1);
   else return;
   ev.preventDefault()
 };
 // Drag to pan. With two pointers, preserve the painting beneath their midpoint.
 const touches=new Map();
 const sample=()=>{
   const [a,b=a]=touches.values();
   return [(a[0]+b[0])/2,(a[1]+b[1])/2,Math.hypot(a[0]-b[0],a[1]-b[1])]
 };
 let moved=false,start;
 // The buildings and boats above the labels are also touch targets.
 plane.onclick=ev=>{
   if(ev.target.closest('button'))return;
   const rect=plane.getBoundingClientRect();
   const u=(ev.clientX-rect.left)*1536/rect.width,v=(ev.clientY-rect.top)*1024/rect.height;
   let key,dist=1;
   for(const [id] of era.spots){
     const points=[coords[id]];
     if(id==='dream'||id==='gates')points.push(...MapArt.gates);
     if(id==='beacon')points.push([1070,512],[577,273],[990,223]);
     for(const [cx,cy] of points){
       const d=((u-cx)/92)**2+((v-cy+38)/54)**2;
       if(d<dist){key=id;dist=d}
     }
   }
   if(key)select(key)
 };
 plane.onpointerdown=ev=>{
   if(ev.button!==0||touches.size>=2)return;
   if(!touches.size){moved=false;start=[ev.clientX,ev.clientY]}
   touches.set(ev.pointerId,[ev.clientX,ev.clientY]);
   ev.target.setPointerCapture(ev.pointerId)
 };
 plane.onpointermove=ev=>{
   if(!touches.has(ev.pointerId))return;
   const [px,py,d]=sample();
   touches.set(ev.pointerId,[ev.clientX,ev.clientY]);
   const [cx,cy,next]=sample();
   if(!moved&&touches.size===1&&Math.hypot(cx-start[0],cy-start[1])<5)return;
   moved=true;
   x+=cx-px;y+=cy-py;
   const r=viewport.getBoundingClientRect();
   zoom(d?scale*next/d:scale,cx-r.left,cy-r.top)
 };
 plane.onlostpointercapture=plane.onpointerup=plane.onpointercancel=ev=>touches.delete(ev.pointerId);
 plane.addEventListener('click',ev=>{if(moved&&ev.detail)ev.stopPropagation()},true);
 return {path,show}
})();
