// Both sides of a connection can be followed. Count shortest routes in breadth-first
// order, then select a route by its ordinal without building a list of every path.
function shortestRoute(graph,a,b,ordinal=0){
 const start=Math.min(a,b),end=Math.max(a,b),queue=[end];
 const distance=Array(graph.length).fill(-1),ways=Array(graph.length).fill(0);
 distance[end]=0;ways[end]=1;
 for(const i of queue){
   if(i===start)break;
   for(const [j] of graph[i]){
     if(distance[j]<0){distance[j]=distance[i]+1;queue.push(j)}
     if(distance[j]===distance[i]+1)ways[j]+=ways[i]
   }
 }
 const count=ways[start];
 if(!count)return {path:[],count,index:0};
 const index=Number.isSafeInteger(ordinal)&&ordinal>=0&&ordinal<count?ordinal:0;
 let k=index,i=start;
 const path=[i];
 while(i!==end){
   for(const [j] of graph[i]){
     if(distance[j]!==distance[i]-1)continue;
     if(k>=ways[j]){k-=ways[j];continue}
     path.push(j);i=j;break
   }
 }
 return {path:a===start?path:path.reverse(),count,index}
}

const Connections=(()=>{
 const panel=$('connections'),chain=$('chain'),body=$('pathBody');
 const pickers=[...panel.querySelectorAll('.picker')];
 const narrow=matchMedia('(max-width:760px)');
 function layout(){
   const count=chain.querySelectorAll('.person-link').length;
   chain.className=(count>4||narrow.matches?'long-path':'short-path')+(count===4?' four':'')
 }
 narrow.addEventListener('change',()=>{if(chain.classList.contains('short-path')||chain.classList.contains('long-path'))layout()});
 let pair=[];
 function select(side,i){
   const next=pair.slice();next[side]=i;
   openPair(...next)
 }
 function dismiss(){
   pickers.forEach((p,side)=>{
     const input=p.querySelector('input'),list=p.querySelector('.choices');
     list.hidden=true;list.replaceChildren();
     input.value=cast[pair[side]]?.name||'';
     input.setAttribute('aria-expanded','false');input.removeAttribute('aria-activedescendant')
   })
 }
 function portrait(i){
   const pic=el('span','thumb'),img=el('img');img.alt='';Portraits.load(img,i);
   pic.append(img);return pic
 }
 function setupPicker(p,side){
   const input=p.querySelector('input'),list=p.querySelector('.choices');
   let active=0;
   function highlight(k){
     const opts=list.querySelectorAll('[role=option]');
     if(!opts.length)return;
     active=(k+opts.length)%opts.length;
     opts.forEach((b,i)=>b.setAttribute('aria-selected',String(i===active)));
     input.setAttribute('aria-activedescendant',opts[active].id);
     opts[active].scrollIntoView({block:'nearest'})
   }
   function results(query){
     const options=searchCast(query,false).filter(i=>i!==pair[1-side]).slice(0,8);
     input.removeAttribute('aria-activedescendant');
     list.replaceChildren();list.hidden=false;input.setAttribute('aria-expanded','true');
     if(!options.length)list.append(el('small','no-match','请换个称谓或选另一人'));
     for(const i of options){
       const opt=el('button'),person=cast[i];
       opt.setAttribute('role','option');opt.tabIndex=-1;opt.id=list.id+'-'+i;
       opt.append(portrait(i),el('b','',person.name),el('small','',aliases(person)[0]||person.role));
       opt.onclick=()=>{select(side,i);input.blur()};
       list.append(opt)
     }
     highlight(0)
   }
   input.onfocus=()=>{input.select();results('')};
   input.onclick=()=>{if(list.hidden){input.select();results('')}};
   input.oninput=()=>results(input.value.trim());
   input.onkeydown=e=>{
     if(e.isComposing)return;
     if(e.key==='ArrowDown'||e.key==='ArrowUp'){
       e.preventDefault();
       if(list.hidden)results(input.value.trim());else highlight(active+(e.key==='ArrowUp'?-1:1))
     }else if(e.key==='Enter'&&!list.hidden){
       e.preventDefault();list.querySelector('[aria-selected=true]')?.click()
     }else if(e.key==='Escape'&&!list.hidden){
       e.preventDefault();e.stopPropagation();dismiss();input.blur()
     }
   };
   list.onmousedown=e=>e.preventDefault();
   input.onblur=()=>{if(!list.hidden)dismiss()}
 }
 pickers.forEach(setupPicker);
 function node(i){
   const button=el('button','person-link'),p=cast[i];
   button.style.setProperty('--letters',p.name.length);
   button.append(portrait(i),el('b','',p.name),el('small','',aliases(p)[0]||p.role));
   button.onclick=e=>openPerson(i,e);
   return button
 }
 function bridge(i,j){
   // A description belongs to the entry that supplied it, even for reverse traversal.
   const text=links[i].get(j),inverse=text.startsWith('← ');
   const label=inverse?text.slice(2):text,owner=cast[inverse?j:i].name;
   const line=el('span','bridge');
   line.append(el('span','',label));line.title='摘自'+owner+'的人物卡';
   line.setAttribute('aria-label',line.title+'，'+label);return line
 }
 function show(a,b,k){
   pair=[a,b];dismiss();
   const head=$('steps'),pager=$('routes'),note=$('pathNote');
   const title=b==null?cast[a].name+'的江湖关系':cast[a].name+'与'+cast[b].name;
   document.title=title+' · 水浒世界';
   chain.replaceChildren();pager.replaceChildren();chain.className='';
   body.scrollTop=0;body.scrollLeft=0;panel.scrollTop=0;
   $('swap').disabled=b==null;$('pathShare').hidden=b==null;
   if(b==null){
     head.textContent='选一人，查看与'+cast[a].name+'的关系';
     const first=related[a].slice(0,3).map(([i])=>i);
     const second=related[a].flatMap(([i])=>related[i].map(([j])=>j)).filter(i=>i!==a&&!links[a].has(i));
     const options=[...first,...new Set(second)].slice(0,6);
     chain.className='suggestions';
     for(const i of options){
       const btn=node(i);btn.onclick=()=>select(1,i);chain.append(btn)
     }
     note.textContent='也可在上方输入姓名、绰号、星号或座次。';
     return
   }
   const {path,count,index}=shortestRoute(related,a,b,k);
   $('swap').onclick=()=>openPair(b,a,index);
   if(!count||a===b){
     head.textContent=a===b?'选中了同一位人物':'当前名录未收录能连接两人的关系';
     chain.className='separate';chain.append(node(a));
     if(a!==b)chain.append(el('span','break','⋯'),node(b));
     note.textContent='请在上方更换人物。';
     return
   }
   head.textContent=path.length===2?'直接关联':'中间经过 '+(path.length-2)+' 人';
   if(count>1){
     const arrow=(d,title)=>{
       const bttn=el('button','',d<0?'‹':'›');
       bttn.setAttribute('aria-label',title);bttn.title=title;
       bttn.onclick=()=>{openPair(a,b,(index+d+count)%count);pager.querySelector(d<0?'button:first-child':'button:last-child').focus({preventScroll:true})};
       return bttn
     };
     pager.append(arrow(-1,'上一条最短路径'),'路径 '+(index+1)+' / '+count,arrow(1,'下一条最短路径'))
   }
   path.forEach((i,n)=>{
     if(n)chain.append(bridge(path[n-1],i));
     chain.append(node(i))
   });
   layout();
   note.textContent=path.length===2?'点头像可查看人物卡。':'点头像查看人物卡。间接关联不代表两人相识。'
 }
 return {show}
})();
