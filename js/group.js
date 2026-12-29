// A continuous ensemble painting. Draw the ranks back to front, hit-test in reverse.
const Roll=(()=>{
 const c=$('group'),ctx=c.getContext('2d'),W=4400,cols=40,rows=Math.ceil(cast.length/cols),H=380+rows*137,poster=new Image();
 const source='art/scroll.jpg?v=5',snapshot=new Image();
 const groupPhoto='art/zhongyitang.png',photoW=1672,photoH=941;
 // Only mark the nine deliberately staged figures, in original PNG coordinates.
 const featured=[
   ['扈三娘',58,514,63,85],['武松',220,514,75,88],['鲁智深',433,494,76,84],
   ['吴用',691,479,61,87],['宋江',845,510,67,77],['卢俊义',1056,502,75,94],
   ['林冲',1364,516,64,87],['李逵',1556,533,79,90],['关胜',1109,392,47,65]
 ].map(([name,x,y,rx,ry])=>({i:byName.get(name),x,y,rx,ry}));
 let real=false,imageWidth=W,imageHeight=H;
 const section=$('scroll'),album=section.querySelectorAll('.album a');
 for(const {i} of featured){
   const b=el('button','',cast[i].name);b.onclick=ev=>openPerson(i,ev);$('photoNames').append(b)
 }
 snapshot.onload=paint;
 snapshot.onerror=()=>say('合影暂时无法加载，请稍后重试');
 let z=0,ox=0,oy=0,base=1,w,h,focus=-1,moved=0,ready,frame=0;
 const spots=[],pointers=new Map(),sky=new Image(),detail=new Map();
 let idle=0;
 // Place the principal cast centrally on the front ranks, facing inwards.
 let next=0;
 for(let r=0;r<rows;r++){
   const n=Math.min(cols,cast.length-next),size=113-r*.38,y=H-74-r*137;
   for(let k=0;k<n;k++){
     const j=(Math.floor(n/2)+(k%2?-(k+1)/2:k/2)+n)%n;
     spots.push({i:next++,x:W/2+(j-(n-1)/2)*108+(r%2?18:-18),y,size});
   }
 }
 function paint(){if(z&&!frame&&document.body.dataset.page==='scroll')frame=requestAnimationFrame(()=>{frame=0;ctx.clearRect(0,0,w,h);ctx.save();ctx.translate(ox,oy);ctx.scale(z,z);draw(ctx);ctx.restore()})}
 // Keep the poster while moving. Once settled, switch the whole viewport
 // to originals together so no transparent cutout is drawn over its JPEG.
 function nearby(pad=0){
   if(z<1)return [];
   const items=spots.filter(({x,y})=>(x+58+pad)*z+ox>=0&&(x-58-pad)*z+ox<=w&&
     (y+3+pad)*z+oy>=0&&(y-148-pad)*z+oy<=h);
   return items.length<=120?items:[]
 }
 async function photo(i){
   const img=new Image();img.src=await Portraits.src(i);await img.decode();return img
 }
 function refresh(){
   section.classList.toggle('photo-zoomed',real&&z>base+.001);
   paint();clearTimeout(idle);
   if(real)return;
   if(z<1){detail.clear();return}
   idle=setTimeout(async()=>{
     if(page!=='scroll'||real)return;
     const items=nearby(16),wanted=new Set(items.map(p=>p.i));
     for(const i of detail.keys())if(!wanted.has(i))detail.delete(i);
     if(!items.length)return;
     if(!sky.src)sky.src=window.offlineArt?.[0]||'art/sky.webp';
     const jobs=items.map(({i})=>{
       if(!detail.has(i)){
         const item={};detail.set(i,item);
         item.ready=photo(i).then(img=>{item.img=img}).catch(()=>{if(detail.get(i)===item)detail.delete(i)})
       }
       return detail.get(i).ready
     });
     try{await Promise.all([sky.decode(),...jobs]);paint()}catch{/* The original poster stays usable. */}
   },160)
 }
 function draw(g){
   if(real){
     if(snapshot.naturalWidth){g.imageSmoothingQuality='high';g.drawImage(snapshot,0,0,photoW,photoH)}
     return
   }
   const items=nearby();
   if(items.length&&sky.naturalWidth&&items.every(p=>detail.get(p.i)?.img)){
     g.imageSmoothingQuality='high';ground(g);
     for(let j=items.length-1;j>=0;j--)portrait(g,items[j],detail.get(items[j].i).img);
     labels(g,items)
   }else if(poster.naturalWidth){
     g.imageSmoothingQuality=z<.6?'high':'medium';g.drawImage(poster,0,0,W,H)
   }
   if(focus>=0){
     const {x,y}=spots[focus];g.lineWidth=3/z;g.strokeStyle='#ffce59';g.strokeRect(x-53,y-133,106,136)
   }
 }
 function ground(g){
   g.fillStyle='#c39458';g.fillRect(0,0,W,H);
   if(sky.naturalWidth)g.drawImage(sky,0,0,W,H);
   g.textAlign='center';g.fillStyle='#271a17';g.font='132px Brush,serif';g.fillText('水 浒 群 英 图',W/2,163);
   g.font='36px serif';g.fillText('梁山一百单八将　·　江湖诸人　　共 '+cast.length+' 位',W/2,230);
 }
 function portrait(g,{x,y,size:s},img){
   const scale=Math.min(s/img.naturalWidth,s*1.3/img.naturalHeight);
   const width=img.naturalWidth*scale,height=img.naturalHeight*scale;
   g.save();g.translate(x,y);if(x>W/2)g.scale(-1,1);
   g.drawImage(img,-width/2,-height,width,height);g.restore()
 }
 function labels(g,items){
   g.fillStyle='#181e20';g.fillRect(0,H-76,W,76);
   for(const {i,x,y} of items){
     g.fillStyle='#16191ae6';g.fillRect(x-50,y-25,100,27);
     g.font='24px Brush,serif';g.fillStyle='#ffe4a6';g.fillText(cast[i].name,x,y-4,94)
   }
 }
 // Export uses the same composition and positions as on-screen detail.
 async function print(){
   if(!sky.src)sky.src=window.offlineArt?.[0]||'art/sky.webp';
   await Promise.all([sky.decode(),document.fonts.ready]);
   const paper=el('canvas');paper.width=W;paper.height=H;
   const g=paper.getContext('2d');g.imageSmoothingQuality='high';ground(g);
   for(let end=spots.length;end>0;end-=24){
     const batch=spots.slice(Math.max(0,end-24),end).reverse();
     const photos=await Promise.all(batch.map(p=>photo(p.i)));
     batch.forEach((p,k)=>portrait(g,p,photos[k]))
   }
   labels(g,spots);return paper.toDataURL('image/jpeg',.96)
 }
 function fit(){z=base;focus=-1;ox=(w-imageWidth*z)/2;oy=(h-imageHeight*z)/2;refresh()}
 function bounds(){
   ox=imageWidth*z<=w?(w-imageWidth*z)/2:Math.min(0,Math.max(w-imageWidth*z,ox));
   oy=imageHeight*z<=h?(h-imageHeight*z)/2:Math.min(0,Math.max(h-imageHeight*z,oy));refresh()
 }
 function zoom(x,y,k){const nz=Math.max(base,Math.min(3,z*k));ox=x+(ox-x)*nz/z;oy=y+(oy-y)*nz/z;z=nz;bounds()}
 function locate(i){
   focus=i;z=Math.min(3,Math.max(1.5,base*2.5,Math.sqrt(w*h/1200000)));
   ox=w/2-spots[i].x*z;oy=h/2-(spots[i].y-65)*z;bounds();
   found.replaceChildren();search.value=cast[i].name;c.focus({preventScroll:true})
 }
 async function load(){
   poster.src=source;
   try{await poster.decode()}catch{
     poster.src=await print();await poster.decode()
   }
   paint();
   if(!real)$('groupCount').textContent='108 将 · '+(cast.length-108)+' 位配角';
 }
 function show(asPhoto=real){
   const switched=asPhoto!==real;
   real=asPhoto;
   imageWidth=real?photoW:W;imageHeight=real?photoH:H;
   section.classList.toggle('photograph',real);
   album.forEach((a,j)=>a.setAttribute('aria-current',j===Number(real)?'page':'false'));
   const tip=real?'拖动 · 缩放 · 点前排八人或关胜看人物卡':'拖动 · 缩放 · 点选任一人物';
   section.querySelector('.tip').textContent=tip;
   c.setAttribute('aria-label',(real?'忠义堂前写实合影':'全员合影')+'，'+tip);
   if(!$('saveall').disabled)$('saveall').textContent=real&&location.protocol==='file:'?'打开原图':'保存合影';
   if(real){
     if(!snapshot.src)snapshot.src=groupPhoto;
     $('groupCount').textContent='忠义堂前 · AI 生成';
   }else if(!ready){
     $('groupCount').textContent='正在展卷…';ready=load();document.fonts.ready.then(paint)
   }else if(poster.naturalWidth)$('groupCount').textContent='108 将 · '+(cast.length-108)+' 位配角';
   if(switched){pointers.clear();cap.textContent='';found.replaceChildren();search.value=''}
   if(!switched&&w===c.clientWidth&&h===c.clientHeight){refresh();return}
   const overview=switched||z<=base;
   if(!overview){ox+=(c.clientWidth-w)/2;oy+=(c.clientHeight-h)/2}
   w=c.clientWidth;h=c.clientHeight;const d=Math.min(2,devicePixelRatio);
   c.width=w*d;c.height=h*d;ctx.setTransform(d,0,0,d,0,0);base=Math.min(w/imageWidth,h/imageHeight);
   if(overview||z<=base)fit();else bounds()
 }
 function point(e){const r=c.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
 function nearest([a,b]){
   if(real){
     const u=(a-ox)/z,v=(b-oy)/z;
     return featured.find(p=>Math.abs(u-p.x)<p.rx&&v>p.y-p.ry&&v<p.y+p.ry+(p.i===byName.get('关胜')?0:240))?.i??-1
   }
   let best=-1,dist=Infinity;
   for(const {i,x,y} of spots){const dx=(a-ox)/z-x,dy=(b-oy)/z-y+65,d=dx*dx+dy*dy;
   if(Math.abs(dx)<55&&Math.abs(dy)<69&&d<dist){best=i;dist=d}}
   return best
 }
 function distance(){const [a,b]=[...pointers.values()];return Math.hypot(a[0]-b[0],a[1]-b[1])||1}
 const cap=$('caption');
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);pointers.set(e.pointerId,point(e));moved=pointers.size>1?10:0;cap.textContent=''};
 c.onpointermove=e=>{
   const a=point(e),b=pointers.get(e.pointerId);
   if(!b){
     const i=nearest(a);c.style.cursor=i>=0?'pointer':'grab';cap.textContent=cast[i]?.name||'';
     cap.style.left=Math.max(48,Math.min(w-48,a[0]))+'px';cap.style.top=e.clientY+'px';return
   }
   let d=pointers.size===2?distance():0;pointers.set(e.pointerId,a);
   if(d){
     const other=[...pointers.values()].find(p=>p!==a);
     ox+=(a[0]-b[0])/2;oy+=(a[1]-b[1])/2;
     zoom((other[0]+a[0])/2,(other[1]+a[1])/2,distance()/d);moved=12;return
   }
   moved+=Math.hypot(a[0]-b[0],a[1]-b[1]);ox+=a[0]-b[0];oy+=a[1]-b[1];bounds()
 };
 c.onpointerleave=()=>cap.textContent='';c.onpointercancel=e=>pointers.delete(e.pointerId);
 c.onpointerup=e=>{pointers.delete(e.pointerId);const i=nearest(point(e));if(moved<7&&i>=0){focus=i;paint();openPerson(i,e)}};
 c.onwheel=e=>{e.preventDefault();zoom(...point(e),Math.exp(-e.deltaY*.0018))};
 $('fit').onclick=fit;$('plus').onclick=()=>zoom(w/2,h/2,1.65);$('minus').onclick=()=>zoom(w/2,h/2,1/1.65);
 const search=$('locate'),found=$('found');
 search.oninput=()=>{
   const q=search.value.trim();found.replaceChildren();if(!q)return;
   const results=searchCast(q,false);
   for(const i of results.slice(0,12)){
     const p=cast[i],b=el('button','',p.name+' · '+(p.star||p.group));
     b.onclick=()=>locate(i);found.append(b)
   }
   found.scrollTop=0;
   if(!results.length)found.append('未找到该人物')
 };
 c.tabIndex=-1;
 c.onkeydown=e=>{if(e.key==='Enter'&&focus>=0)openPerson(focus)};
 search.parentElement.onkeydown=e=>{
   if(e.isComposing)return;
   if(e.key==='Enter'&&e.target===search)found.firstElementChild?.click();
   if(e.key==='Escape'&&found.hasChildNodes()){e.preventDefault();search.focus();found.replaceChildren()}
   if(e.key==='ArrowDown'||e.key==='ArrowUp'){
     e.preventDefault();
     if(!found.hasChildNodes())search.oninput();
     if(e.key==='ArrowDown')(e.target===search?found.firstElementChild:e.target.nextElementSibling)?.focus();
     else (e.target===search?found.lastElementChild:e.target.previousElementSibling||search)?.focus()
   }
 };
 search.onfocus=search.oninput;
 document.addEventListener('pointerdown',e=>{if(!e.target.closest('.locate'))found.replaceChildren()});
 $('saveall').onclick=async()=>{
   if(real){
     const a=el('a');a.href=groupPhoto;
     if(location.protocol==='file:'){a.target='_blank';a.rel='noopener'}
     else a.download='水浒世界-忠义堂前合影.png';
     a.click();return
   }
   const b=$('saveall');b.disabled=true;b.textContent='制图中';
   try{
     await ready;
     const a=el('a');
     // A link to a file: JPEG opens the photo in some browsers instead of downloading it.
     a.href=location.protocol==='file:'?await print():poster.src;
     a.download='水浒群英图.jpg';a.click()
   }catch{say('合影暂时无法保存，请稍后重试')}
   finally{b.disabled=false;b.textContent=real&&location.protocol==='file:'?'打开原图':'保存合影'}
 };
 addEventListener('resize',()=>{if(page==='scroll')show()});
 return {show,locate,print,isPhoto:()=>real};
})();
