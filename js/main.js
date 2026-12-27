"use strict";
const $=id=>document.getElementById(id),cast=window.CAST,byName=new Map(cast.map((p,i)=>[p.name,i]));
const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=txt;return e};
const escapeText=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const thumb=i=>'<span class="thumb"><img alt="" '+(i<108?'src="'+Portraits.hero(i)+'"':'data-folk="'+i+'"')+'></span>';
const links=cast.map(p=>new Map(p.links.map(([n,t])=>[byName.get(n),t])));
cast.forEach((p,i)=>{p.links.forEach(([n,t])=>{const j=byName.get(n);if(j!=null&&!links[j].has(i))links[j].set(i,'← '+t)})});
const related=links.map((m,i)=>Array.from(m).filter(([j])=>j!=null&&i!==j));
const match=(p,q)=>[p.name,p.alias,p.star,p.role,p.group,p.bio].some(s=>s?.includes(q));
const saveBlob=(data,name)=>{const a=el('a');a.href=URL.createObjectURL(data);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)};
let tm;function say(message){const e=$('toast');($('card').open?$('card'):document.body).append(e);e.textContent=message;e.className='show';clearTimeout(tm);tm=setTimeout(()=>e.className='',2300)}
const track=$('track'),sound=$('sound'),dialog=$('card'),leaf=dialog.querySelector('.leaf');
let muted=false;
function music(on){if(on){track.volume=.58;track.play().catch(()=>say("点右上角声波开启配乐"))}else track.pause()}
function audioLabel(){sound.classList.toggle('on',!track.paused);sound.setAttribute('aria-label',sound.title=track.paused?'播放配乐':'暂停配乐')}
track.onplay=track.onpause=audioLabel;sound.onclick=()=>{muted=!track.paused;music(!muted)};
$('enter').onclick=()=>{if(!muted)music(true)};
$('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();
if(!document.fullscreenEnabled)$('full').hidden=true;
let page='home',current=-1,stack=[],pos=[0,0],sheet=0,group='全部',visible=cast.map((_,i)=>i);
function openPerson(i,ev){
 if(!cast[i]||current===i)return;
 pos=ev?.clientX?[ev.clientX-innerWidth/2,ev.clientY-innerHeight/2]:[0,0];
 location.hash=page+'/'+encodeURIComponent(cast[i].name);
}
function closeCard(){
 if(current>=0){history.replaceState(null,'','#'+page);route()}
}
function change(n){
 const a=page==='book'&&visible.includes(current)&&visible.length>1?visible:cast.map((_,i)=>i);
 openPerson(a[(a.indexOf(current)+n+a.length)%a.length]);
}
function route(){
 const [url,name]=location.hash.slice(1).split('/'),next=['lake','scroll','book'].includes(url)?url:'home';
 let target;try{target=byName.get(decodeURIComponent(name||''))}catch{}
 const changed=next!==page;
 if(changed&&page==='lake')Lake.leave();
 page=next;document.body.dataset.page=page;
 document.querySelectorAll('main section').forEach(s=>s.hidden=s.id!==page);
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+page));
 if(page==='book'&&!$('list').childElementCount)renderBook();
 if(page==='scroll')Roll.show();
 if(page==='lake'&&changed)Lake.enter();
 if(target===undefined){
   current=-1;stack=[];dialog.close();document.title='水浒世界 · 梁山聚义';
   if(page==='lake')Lake.resume();
 }else{
   if(page==='lake')Lake.freeze();
   if(stack.at(-1)===target)stack.pop();else if(current>=0&&current!==target)stack.push(current);
   current=target;sheet=0;renderCard();
 }
}
function renderCard(){
 const p=cast[current],index=current+1;
 document.title=p.name+' · 水浒世界';
 $('goBack').textContent=stack.length?'‹ '+cast[stack.at(-1)].name:'‹ 返回';
 $('name').textContent=p.name;$('name').style.fontSize=p.name.length>3?'clamp(21px,3.6vw,45px)':'';
 $('alias').textContent=(p.alias||p.group).split(' ').slice(0,2).join(' · ');
 $('rank').textContent=p.star?'第 '+index+' 席 · '+p.star:p.group;
 Portraits.load($('face'),current);$('face').alt=p.name;
 $('role').textContent=p.role;$('story').textContent=p.bio;
 $('source').innerHTML=(p.chapter?'<a target="_blank" rel="noopener" href="https://zh.wikisource.org/zh-hans/水滸傳_(120回本)/第'+String(p.chapter).padStart(3,'0')+'回">原著 · 第'+p.chapter+'回 ↗</a>':'百二十回本')+(p.alias?'　'+escapeText(p.alias.split(' ').slice(2).join(' · ')):'');
 graph();if(!dialog.open)dialog.showModal();
 leaf.scrollTop=0;leaf.classList.remove('flip');leaf.style.setProperty('--x',pos[0]*.55+'px');leaf.style.setProperty('--y',pos[1]*.55+'px');
 void leaf.offsetWidth;leaf.classList.add('flip');pos=[0,0];
}
function graph(){
 const arr=related[current],limit=6,N=Math.ceil(arr.length/limit);
 $('degree').textContent=arr.length+' 人'+(arr.slice(sheet*limit,sheet*limit+limit).some(x=>x[1].startsWith('←'))?' · ← 反向':'');$('pager').textContent='';
 if(N>1){const move=(label,d)=>{const b=el('button','',label);b.onclick=()=>{sheet=(sheet+d+N)%N;graph()};return b};
 $('pager').append(move('‹',-1),(sheet+1)+' / '+N,move('›',1))}
 const g=$('graph'),slice=arr.slice(sheet*limit,sheet*limit+limit);
 let lines='',html='';
 slice.forEach(([i,r],k)=>{
  const n=slice.length,x=k%2?80:20,rows=k%2?Math.floor(n/2):Math.ceil(n/2),y=50+(Math.floor(k/2)-(rows-1)/2)*33;
  lines+='<line x1="50%" y1="50%" x2="'+x+'%" y2="'+y+'%"/>';
  html+='<button data-i="'+i+'" style="left:'+x+'%;top:'+y+'%;animation-delay:'+k*38+'ms">'+thumb(i)+'<span><b>'+escapeText(cast[i].name)+'</b><small>'+escapeText(r)+'</small></span></button>';
 });
 g.innerHTML='<svg aria-hidden="true">'+lines+'</svg>'+html+'<span class="center">'+escapeText(cast[current].name)+'</span>';
 g.querySelectorAll('img[data-folk]').forEach(img=>Portraits.load(img,+img.dataset.folk));
 g.querySelectorAll('button').forEach(b=>b.onclick=e=>openPerson(+b.dataset.i,e));
 $('degree').title='← 表示从相邻人物指向本人的关联';
}
$('goBack').onclick=()=>stack.length?openPerson(stack.at(-1)):closeCard();
$('close').onclick=closeCard;$('prev').onclick=()=>change(-1);$('next').onclick=()=>change(1);
dialog.oncancel=e=>{e.preventDefault();closeCard()};dialog.onclick=e=>{if(e.target===dialog)closeCard()};
$('inScroll').onclick=()=>{const i=current;history.replaceState(null,'','#scroll');route();Roll.locate(i)};
$('share').onclick=async()=>{try{await navigator.clipboard.writeText(location.href);say('人物链接已复制')}catch{prompt('人物链接',location.href)}};
$('download').onclick=async()=>{
 try{
 const i=current,p=cast[i],a=new Image();a.src=await Portraits.src(i);await a.decode();
 const c=el('canvas');c.width=900;c.height=1200;const ctx=c.getContext('2d');ctx.fillStyle='#f4d79d';ctx.fillRect(0,0,900,1200);
 ctx.fillStyle='#a3331e';ctx.beginPath();ctx.arc(450,480,340,0,Math.PI*2);ctx.fill();
 const scale=Math.min(760/a.naturalWidth,960/a.naturalHeight),width=a.naturalWidth*scale,height=a.naturalHeight*scale;
 ctx.drawImage(a,(900-width)/2,960-height,width,height);
 ctx.fillStyle='#1c2120';ctx.fillRect(0,950,900,250);ctx.textAlign='center';ctx.fillStyle='#ffe8b5';ctx.font='102px Brush,serif';ctx.fillText(p.name,450,1070);
 ctx.font='34px serif';ctx.fillText([p.star||p.group,p.alias?.split(' ')[0],p.role].filter(Boolean).join('　·　'),450,1140,834);
 ctx.strokeStyle='#cba45d';ctx.lineWidth=3;ctx.strokeRect(20,20,860,1160);c.toBlob(b=>saveBlob(b,p.name+'-水浒.png'))
 }catch{say('画像暂时无法保存，请稍后重试')}
};
let swipe;dialog.querySelector('.portrait').ontouchstart=e=>swipe=e.touches[0].clientX;
dialog.querySelector('.portrait').ontouchend=e=>{const d=e.changedTouches[0].clientX-swipe;if(Math.abs(d)>58)change(d>0?-1:1)};
document.addEventListener('keydown',e=>{if(dialog.open){if(e.key==='ArrowRight')change(1);if(e.key==='ArrowLeft')change(-1)}else if(page==='lake'&&e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();$('toggle').click()}});
$('total').textContent=cast.length;
for(const [i,x,y] of [[13,31,56],[0,42,45],[5,64,31],[12,85,32],[21,81,59]]){
 const b=el('button');b.innerHTML=thumb(i)+cast[i].name;b.onclick=e=>openPerson(i,e);$('lineup').append(b);
 const pin=el('button');pin.style.cssText='left:'+x+'%;top:'+y+'%';pin.append(el('span','',cast[i].name));pin.onclick=b.onclick;$('pins').append(pin)
}
const groups=['全部','梁山好汉','其他人物',...new Set(cast.map(p=>p.group))];
groups.forEach((v,i)=>{const b=el('button',i?'':'chosen',v);b.onclick=()=>{group=v;$('filters').querySelector('.chosen').classList.remove('chosen');b.className='chosen';renderBook()};$('filters').append(b)});
function renderBook(){
 Portraits.clear();
 const q=$('query').value.trim();visible=[];const out=document.createDocumentFragment();
 cast.forEach((p,i)=>{
 if(!(group==='全部'||p.group===group||group==='梁山好汉'&&i<108||group==='其他人物'&&i>=108)||!match(p,q))return;
 visible.push(i);const b=el('button','entry'),img=el('img');img.alt='';img.loading='lazy';Portraits.lazy(img,i);
 const s=el('span','',p.name);s.append(el('small','',p.alias?.split(' ')[0]||p.role));b.append(img,s);
 b.onclick=e=>openPerson(i,e);out.append(b);
 });
 $('count').textContent=visible.length+' / '+cast.length+' 人';
 if(!visible.length)out.append('未找到人物，请换个称谓或选择全部。');
 $('list').replaceChildren(out)
}
$('query').oninput=renderBook;
window.addEventListener('hashchange',route);
window.addEventListener('DOMContentLoaded',route);
