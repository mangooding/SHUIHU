"use strict";
const $=id=>document.getElementById(id),cast=window.CAST,byName=new Map(cast.map((p,i)=>[p.name,i]));
const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=txt;return e};
const escapeText=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const thumb=i=>'<span class="thumb"><img alt="" '+(i<108?'src="'+Portraits.hero(i)+'"':'data-folk="'+i+'"')+'></span>';
const links=cast.map(p=>new Map(p.links.map(([n,t])=>[byName.get(n),t])));
cast.forEach((p,i)=>{p.links.forEach(([n,t])=>{const j=byName.get(n);if(j!=null&&!links[j].has(i))links[j].set(i,'← '+t)})});
const related=links.map((m,i)=>Array.from(m).filter(([j])=>j!=null&&i!==j));
// Numeric searches cover the 108 seats. Keep exact names ahead of matches in biographies.
const seats=new Map();
const numerals='零一二三四五六七八九';
for(let n=1;n<=108;n++){
 const tens=Math.floor(n/10),ones=n%10;
 const cn=n>100?'一百零'+numerals[ones]:n===100?'一百':
   (tens?(tens>1?numerals[tens]:'')+'十':'')+(ones?numerals[ones]:'');
 seats.set(cn,n-1);seats.set(String(n),n-1)
}
const aliases=p=>(p.alias||'').split(/[、\s]+/).filter(Boolean);
const identities=cast.map(p=>[p.name,...aliases(p),p.star].filter(Boolean));
function searchCast(query,full=true){
 const q=query.normalize('NFKC').replace(/\s+/g,'');
 if(!q)return cast.map((_,i)=>i);
 const seat=q.match(/^第?([0-9零一二三四五六七八九十百]+)(?:席|位|名)?$/);
 if(seat&&(/[0-9]/.test(q)||seat[1]!==q)){
   const token=seat[1].replace(/^0+/,'');
   return seats.has(token)?[seats.get(token)]:[]
 }
 const buckets=[[],[],[],[],[],[]];
 cast.forEach((p,i)=>{
   const names=identities[i];
   if(p.name===q)buckets[0].push(i);
   else if(names.includes(q))buckets[1].push(i);
   else if(names.some(s=>s.startsWith(q)))buckets[2].push(i);
   else if(names.some(s=>s.includes(q)))buckets[3].push(i);
   else if(full&&(p.role.includes(q)||p.group.includes(q)))buckets[4].push(i);
   else if(full&&p.bio.includes(q))buckets[5].push(i)
 });
 return buckets.flat()
}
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
let page='home',current=-1,stack=[],view=null,pos=[0,0],sheet=0,group='全部',visible=cast.map((_,i)=>i);
const keyOf=i=>encodeURIComponent(cast[i].name);
function openPerson(i,ev){
 if(!cast[i]||current===i&&!view?.pair)return;
 pos=ev?.clientX?[ev.clientX-innerWidth/2,ev.clientY-innerHeight/2]:[0,0];
 location.hash=page+'/'+keyOf(i)
}
function openPair(i,j,k=0){
 const hash='#'+page+'/'+keyOf(i)+'/'+(j==null?'~':keyOf(j))+(k?'/'+(k+1):'');
 if(view?.pair){history.replaceState(null,'',hash);route()}
 else location.hash=hash
}
function closeCard(){
 if(current>=0){history.replaceState(null,'','#'+page);route()}
}
function returnToPrevious(){
 const prev=stack.at(-1);
 if(!prev){closeCard();return}
 history.replaceState(null,'',prev.hash);route()
}
function change(n){
 const a=page==='book'&&visible.includes(current)&&visible.length>1?visible:cast.map((_,i)=>i);
 openPerson(a[(a.indexOf(current)+n+a.length)%a.length])
}
function route(){
 const [url,name,other,option]=location.hash.slice(1).split('/'),next=['lake','scroll','book'].includes(url)?url:'home';
 const person=raw=>{try{return byName.get(decodeURIComponent(raw))}catch{return undefined}};
 const target=person(name),end=person(other),pair=other==='~'||end!==undefined;
 const changed=next!==page;
 if(changed&&page==='lake')Lake.leave();
 if(changed)stack=[];
 page=next;document.body.dataset.page=page;
 document.querySelectorAll('main section').forEach(s=>s.hidden=s.id!==page);
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+page));
 if(page==='book'&&!$('list').childElementCount)renderBook();
 if(page==='scroll')Roll.show();
 if(page==='lake'&&changed)Lake.enter();
 if(target===undefined){
   current=-1;stack=[];view=null;dialog.close();document.title='水浒世界 · 梁山聚义';
   if(page==='lake')Lake.resume();
   return
 }
 if(page==='lake'&&(!dialog.open||changed))Lake.freeze();
 let prior;
 if(stack.at(-1)?.hash===location.hash)prior=stack.pop();
 else if(view&&!changed&&view.hash!==location.hash&&!(view.pair&&pair))stack.push({...view,sheet});
 current=target;sheet=prior?.sheet??0;
 view={i:target,pair,hash:location.hash};
 const last=stack.at(-1),back=last?(last.pair?'‹ 关系谱':'‹ '+cast[last.i].name):'‹ 返回';
 $('goBack').textContent=$('pathBack').textContent=back;
 dialog.setAttribute('aria-label',pair?'江湖关系谱':'人物卡与关系图');
 leaf.hidden=pair;$('connections').hidden=!pair;
 if(pair)Connections.show(current,end,Number(option||1)-1);
 else renderCard();
 if(!dialog.open)dialog.showModal();
 if(dialog.contains(document.activeElement)&&document.activeElement.closest('[hidden]'))$(pair?'pathBack':'goBack').focus()
}
function renderCard(){
 const p=cast[current],index=current+1;
 document.title=p.name+' · 水浒世界';
 $('name').textContent=p.name;$('name').style.setProperty('--letters',p.name.length);
 const names=aliases(p),lead=names.slice(0,2).join(' · ').length>10?1:2;
 $('alias').textContent=names.slice(0,lead).join(' · ')||p.group;
 $('rank').textContent=p.star?'第 '+index+' 席 · '+p.star:p.group;
 Portraits.load($('face'),current);$('face').alt=p.name;
 $('role').textContent=p.role;$('story').textContent=p.bio;
 $('source').innerHTML=(p.chapter?'<a target="_blank" rel="noopener" href="https://zh.wikisource.org/zh-hans/水滸傳_(120回本)/第'+String(p.chapter).padStart(3,'0')+'回">原著 · 第'+p.chapter+'回 ↗</a>':'百二十回本')+(names.length>lead?'　'+escapeText(names.slice(lead).join(' · ')):'');
 graph();
 leaf.scrollTop=0;leaf.classList.remove('flip');leaf.style.setProperty('--x',pos[0]*.55+'px');leaf.style.setProperty('--y',pos[1]*.55+'px');
 void leaf.offsetWidth;leaf.classList.add('flip');pos=[0,0];
}
function graph(){
 const arr=related[current],limit=6,N=Math.ceil(arr.length/limit);
 $('degree').textContent=arr.length+' 人'+(arr.slice(sheet*limit,sheet*limit+limit).some(x=>x[1].startsWith('←'))?' · ← 反向':'');$('pager').textContent='';
 if(N>1){const move=(label,d)=>{const b=el('button','',label);b.setAttribute('aria-label',d<0?'上一页关系':'下一页关系');b.onclick=()=>{sheet=(sheet+d+N)%N;graph()};return b};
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
$('goBack').onclick=$('pathBack').onclick=returnToPrevious;
$('pairCard').onclick=()=>openPair(current);
$('pairBook').onclick=()=>openPair(byName.get('林冲'),byName.get('武松'));
$('pathClose').onclick=closeCard;
$('close').onclick=closeCard;$('prev').onclick=()=>change(-1);$('next').onclick=()=>change(1);
dialog.oncancel=e=>{e.preventDefault();closeCard()};dialog.onclick=e=>{if(e.target===dialog)closeCard()};
$('inScroll').onclick=()=>{const i=current;history.replaceState(null,'','#scroll');route();Roll.locate(i)};
$('share').onclick=$('pathShare').onclick=async()=>{
 const url=location.protocol==='file:'?'https://mangooding.github.io/SHUIHU/'+location.hash:location.href;
 try{await navigator.clipboard.writeText(url);say('链接已复制')}catch{prompt('复制链接',url)}
};
$('download').onclick=async()=>{
 try{
 const i=current,p=cast[i],a=new Image();a.src=await Portraits.src(i);await a.decode();
 const c=el('canvas');c.width=900;c.height=1200;const ctx=c.getContext('2d');ctx.fillStyle='#f4d79d';ctx.fillRect(0,0,900,1200);
 ctx.fillStyle='#a3331e';ctx.beginPath();ctx.arc(450,480,340,0,Math.PI*2);ctx.fill();
 const scale=Math.min(760/a.naturalWidth,960/a.naturalHeight),width=a.naturalWidth*scale,height=a.naturalHeight*scale;
 ctx.drawImage(a,(900-width)/2,960-height,width,height);
 ctx.fillStyle='#1c2120';ctx.fillRect(0,950,900,250);ctx.textAlign='center';ctx.fillStyle='#ffe8b5';ctx.font='102px Brush,serif';ctx.fillText(p.name,450,1070);
 ctx.font='34px serif';ctx.fillText([p.star||p.group,aliases(p)[0],p.role].filter(Boolean).join('　·　'),450,1140,834);
 ctx.strokeStyle='#cba45d';ctx.lineWidth=3;ctx.strokeRect(20,20,860,1160);c.toBlob(b=>saveBlob(b,p.name+'-水浒.png'))
 }catch{say('画像暂时无法保存，请稍后重试')}
};
let swipe;dialog.querySelector('.portrait').ontouchstart=e=>swipe=e.touches[0].clientX;
dialog.querySelector('.portrait').ontouchend=e=>{const d=e.changedTouches[0].clientX-swipe;if(Math.abs(d)>58)change(d>0?-1:1)};
document.addEventListener('keydown',e=>{if(dialog.open){if(view?.pair)return;if(e.key==='ArrowRight')change(1);if(e.key==='ArrowLeft')change(-1)}else if(page==='lake'&&e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();$('toggle').click()}});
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
 for(const i of searchCast(q)){
 const p=cast[i];
 if(!(group==='全部'||p.group===group||group==='梁山好汉'&&i<108||group==='其他人物'&&i>=108))continue;
 visible.push(i);const b=el('button','entry'),img=el('img');img.alt='';img.loading='lazy';Portraits.lazy(img,i);
 const s=el('span','',p.name);
 const subtitle=aliases(p).find(a=>q&&a.includes(q))||aliases(p)[0]||p.role;
 s.append(el('small','',(i<108?'第'+(i+1)+'席 · ':'')+subtitle));b.append(img,s);
 b.onclick=e=>openPerson(i,e);out.append(b);
 }
 $('count').textContent=visible.length+' / '+cast.length+' 人';
 if(!visible.length)out.append('未找到人物，请换个称谓或选择全部。');
 $('list').replaceChildren(out)
}
$('query').oninput=renderBook;
$('query').onkeydown=e=>{
 if(e.key==='Enter'&&!e.isComposing&&visible.length&&$('query').value.trim()){
   $('query').blur();openPerson(visible[0])
 }
};
window.addEventListener('hashchange',route);
window.addEventListener('DOMContentLoaded',route);
