// Liangshan theatre. The camera orbits the same model in every shot.
const Lake=(()=>{
 const shots=[
  ['芦花荡','芦花深处，忽见一叶轻舟。',[-2,4.8,5],.23,-.19,38,30,.07,.12,['张顺','阮小七','李俊']],
  ['水军寨','两岸旌旗动，船出石碣村。',[-11,2.4,11],-1.02,.25,17,13,.22,.35,['阮小二','阮小五','童威']],
  ['金沙滩','一声号箭，水面荡开千重浪。',[9,2,7],1.1,.25,20,13,.27,.12,['朱贵','林冲','鲁智深']],
  ['忠义堂','石碣受天文，群雄排座次。',[0,10,-7],.48,-.33,24,19,.14,.22,['宋江','卢俊义','吴用']],
  ['断金亭','半山风起，望尽八百里烟波。',[-13,7,-5],-.82,.1,21,15,.47,.2,['晁盖','花荣','公孙胜']],
  ['大聚义','一百单八星，今日聚梁山。',[0,6,0],-.42,.37,36,47,.19,.42,['武松','李逵','扈三娘']]
 ];
 const host=$('stage'),pins=$('markers'),toggle=$('toggle'),seek=$('seek');
 let renderer,scene,camera,T,water,land,sky,reflect,world,canvas,tex;
 let started=false,playing=true,active=false,paused=false,init,failed=false,frame,last=0,time=0,life=0,shot=-1,theta=0,phi=0,factor=1,resumeMusic=false;
 const banners=[],ships=[],gulls=[],buttons=[],pointers=new Map(),V=(x,y,z)=>new T.Vector3(x,y,z);
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 function build(){
   T=window.THREE;
   renderer=new T.WebGLRenderer({antialias:true,alpha:false,powerPreference:'high-performance'});
   renderer.setPixelRatio(Math.min(devicePixelRatio,1.55));
   canvas=renderer.domElement;host.replaceChildren(canvas);
   scene=new T.Scene();scene.background=new T.Color(0xffcc8a);scene.fog=new T.FogExp2(0xffd398,.013);
   sky=new T.TextureLoader().load(window.offlineArt?.[0]||'art/sky.webp');sky.colorSpace=T.SRGBColorSpace;sky.wrapS=T.MirroredRepeatWrapping;scene.background=sky;
   camera=new T.PerspectiveCamera(43,1,.15,210);
   world=new T.Group();scene.add(world);
   let seed=713,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
   const ink=0x182328,wood=0x683221,gold=0xeaa553,red=0xbb311a,roof=0x233c41,wall=0xe2ae63;
   // Batch all the brush-coloured faces of each static object into one geometry.
   const mat=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});
   let vertices=[],colors=[];
   function tri(a,b,c,col,v=1){vertices.push(...a,...b,...c);let t=new T.Color(col).multiplyScalar(v);for(let j=0;j<3;j++)colors.push(t.r,t.g,t.b)}
   function quad(a,b,c,d,col,v=1){tri(a,b,c,col,v);tri(a,c,d,col,v)}
   function bake(parent){
     let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
     const m=new T.Mesh(g,mat);parent.add(m);if(vertices.length>60){const lines=new T.LineSegments(new T.EdgesGeometry(g,42),new T.LineBasicMaterial({color:0x171615,transparent:true,opacity:.48}));m.add(lines);}vertices=[];colors=[];return m
   }
   function box(x,y,z,w,h,d,c){
     const ring=Y=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[x+a*w/2,Y,z+b*d/2]);
     let a=ring(y),b=ring(y+h);quad(...b,c,1.16);quad(...a,c,.41);
     for(let j=0;j<4;j++){let k=(j+1)%4;quad(a[j],a[k],b[k],b[j],c,[.4,.5,.84,1][j])}
   }
   function rock(x,y,z,w,h,d,c,n=7,top=.72){
     let a=[],b=[];
     for(let i=0;i<n;i++){let r=i*6.283185/n,u=Math.cos(r)*w,v=Math.sin(r)*d;
       a.push([x+u,y,z+v]);b.push([x+u*top,y+h*(.88+rand()*.12),z+v*top])}
     for(let i=0;i<n;i++){const j=(i+1)%n,k=.35+.55*rand();tri(a[i],b[i],a[j],c,k);tri(b[i],b[j],a[j],c,k*.83);tri(b[i],b[j],[x,y+h,z],c,1+rand()*.2)}
   }
   function pine(x,y,z,s){
     box(x,y,z,.13*s,2.45*s,.13*s,ink);
     for(let k=0;k<4;k++){const v=s*(1-.17*k),a=(k%2?-.33:.36)*v;
       rock(x+a,y+s*(.87+k*.46),z,v,.8*s,v*.85,k%2?0x224949:0x29564e,8,.23)
     }
   }
   // Four curved eaves and raised ridges, in receding ink and ochre bands.
   function tile(x,y,z,w,d,h){
     for(let side=0;side<4;side++){
       function pt(a,t,dy=0){
         let dx=side%2?(w-(d*.84)*t)/2:a*(w-d*.84*t)/2;
         let dz=side%2?a*d*(1-t)/2:d*(1-t)/2;
         return [x+(side===3?-dx:dx),y+h*(t*t*.57+.43*t+Math.pow(a,6)*.21*(1-t))+dy,z+(side===2?-dz:dz)]
       }
       for(let i=-10;i<10;i++){
         const a=i/10,b=(i+1)/10;
         for(let j=0;j<5;j++){let t=j/5,u=(j+1)/5;
           quad(pt(a,t),pt(a,u),pt(b,u),pt(b,t),roof,(i%2?.93:1.13)*[1,.52,.8,1.25][side]);
         }
         quad(pt(a,0),pt(b,0),pt(b,0,-.13),pt(a,0,-.13),ink);
         quad(pt(a,0,.015),pt(b,0,.015),pt(b,.035,.015),pt(a,.035,.015),gold);
       }
     }
     box(x,y+h,z,w-d*.83,.12,.16,ink);
     for(const s of [-1,1])box(x+s*(w-d*.83)*.5,y+h,z,.15,.32,.18,wood)
   }
   function hall(x,y,z,w,floors=1){
     const s=w/8;
     box(x,y,z,w*1.13,.45*s,w*.8,0x806d55);
     for(let j=0;j<floors;j++){
       const a=w*(1-j*.14),h=2.3*s,b=y+.45*s+j*3.15*s;
       box(x,b,z,a*.86,h,a*.56,wood);
       for(let k=-2;k<=2;k++){
         let u=x+k*a*.16;
         box(u,b+.24*s,z+.283*a,a*.14,h*.71,.1,k?wall:ink);
         for(let n=-1;n<=1;n++)box(u+n*a*.035,b+.24*s,z+.29*a,.043*s,h*.71,.08,wood)
       }
       for(let e of [-1,1]){
         for(let k=-3;k<=3;k++)box(x+k*a*.146,b,z+e*a*.324,.17*s,h,.17*s,red);
         box(x,b+h-.36*s,z+e*a*.32,a,.32*s,.24*s,red);
         box(x,b+h-.19*s,z+e*a*.33,a,.065*s,.27*s,gold)
       }
       tile(x,b+h,z,a*1.33,a*.91,1.65*s)
     }
   }
   function flag(x,y,z,s,large=false,parent=world){
     box(x,y,z,.075*s,4.6*s,.075*s,wood);rock(x,y+4.6*s,z,.15*s,.48*s,.15*s,gold,5,.01);
     const g=new T.PlaneGeometry(1,1,14,3),m=new T.Mesh(g,new T.MeshBasicMaterial({color:large?0xf8ca72:0xc73519,side:T.DoubleSide}));
     parent.add(m);m.position.set(x,y+4.45*s,z);banners.push({g,s,large,phase:x+z});
   }
   function plaque(words,x,y,z,w,h){
     const paint=el('canvas');paint.width=768;paint.height=256;
     const ctx=paint.getContext('2d');ctx.fillStyle='#231f1b';ctx.fillRect(0,0,768,256);
     ctx.strokeStyle='#dda955';ctx.lineWidth=10;ctx.strokeRect(13,13,742,230);ctx.strokeRect(30,30,708,196);
     ctx.fillStyle='#ffce78';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='170px Brush,serif';
     ctx.fillText(words,384,140,650);
     const map=new T.CanvasTexture(paint);map.colorSpace=T.SRGBColorSpace;
     const sign=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}));world.add(sign);sign.position.set(x,y,z)
   }
   plaque('忠 義 堂',0,8.67,-3.79,3.6,1.16);
   plaque('梁 山 泊',0,4.04,5.28,2.35,.76);
   for(let i=0;i<72;i++){
     const a=i/71*4.25-.55,x=-Math.cos(a)*(30+rand()*13),z=-Math.sin(a)*23-7,h=3+rand()*12;
     rock(x,-1,z,3+rand()*6,h,6,rand()>.55?0x356064:0x55716a,7,.34);
     if(i%2)pine(x,h*.9,z,.65+rand());
   }
   // Stone terraces, pine woods, landing stages and staircase.
   rock(0,-1,-8,19,4.1,12,0x53604a,18,.81);
   rock(0,2,-8,10,4,7,0x596140,12,.74);
   for(let i=0;i<125;i++){
     const side=i%2?-1:1,x=side*(6+rand()*14),z=rand()*16-13,y=Math.max(.5,6.6-Math.abs(x)*.21-rand()*2);
     rock(x,-.7,z,1+rand()*2.4,y+.7,2,rand()>.5?0x456055:0x5b6752);
     if(i%3!==0&&(z< -7||z> -2||Math.abs(x)>15))pine(x,y-.25,z,.6+rand()*1.2)
   }
   hall(0,6,-8,10,2);hall(-13,4,-5,5,3);hall(13,4,-5,5.5,2);
   for(const n of [-1,1]){
     hall(6*n,2.35,-1,4);hall(3.9*n,1,5,3.3);
     flag(6.7*n,5,-6,1.8,n<0);flag(n*2.18,1,5,1.25);
     for(let j=0;j<4;j++){hall(n*(9+j*3),.8,3+j%2*2,2.8);flag(n*(9+j*3),1,5,.74)}
   }
   for(let i=0;i<28;i++)box(0,.1,5.8-i*.378,4.8,1+i*.204,.42,i%2?0x9e8967:0xc1a078);
   for(let i=0;i<100;i++){
    const x=i*.44-22;if(Math.abs(x)<2.5)continue;
    box(x,0,6,.36,1.5+rand()*.3,.35,wood);
   }
   for(let s of [-1,1])box(12.25*s,.97,6.14,19.4,.19,.26,ink);
   for(let i=0;i<34;i++){box(0,.72,5.9+i*.36,4.45,.28,.342,i%2?0x9d5831:0xb36b3b);
    if(i%4===0)for(const s of [-1,1])box(2.2*s,-.1,6+i*.36,.2,1.64,.2,wood)}
   box(0,3.8,5,8.3,.56,.43,red);tile(0,4.36,5,7.8,2.6,1);
   // Reeds along the outer banks.
   for(let i=0;i<780;i++){
     const x=(i%2?-1:1)*(16+rand()*11),z=7+rand()*21,h=.4+rand()*1.3;
     tri([x-.09,0,z],[x+.09,0,z],[x+.52,h,z-.12],i%3?0x7d682a:0xc0953d)
   }
   bake(world);
   function junk(x,z,yaw,s,col){
     const ship=new T.Group();ship.position.set(x,.1,z);ship.rotation.y=yaw;ship.scale.setScalar(s);world.add(ship);
     // Curved hull planks and a battened sail bowed out by wind.
     for(let j=-8;j<8;j++){
       function side(k,f,dir){let t=k/8;return [t*5,.02+f*(1.05+.87*t**4),dir*(1.3-.92*t**4)*(.65+.35*f)]}
       for(let n of [-1,1]){
         for(let k=0;k<4;k++)quad(side(j,k/4,n),side(j+1,k/4,n),side(j+1,(k+1)/4,n),side(j,(k+1)/4,n),[ink,wood,0x933721,gold][k],k===3?.8:.64);
       }
       quad(side(j,1,1),side(j,1,-1),side(j+1,1,-1),side(j+1,1,1),0x7c4429)
     }
     box(0,1,0,.16,7.4,.16,ink);box(-2.3,1,0,2,1.24,1.6,wood);tile(-2.3,2.24,0,2.8,2,.65);
     const p=(a,b)=>[a*(2.3-.63*b)-b*.52,2+5.92*b+.4*b*a, .65*(1-a*a)+.18*a+.05*Math.sin(b*43)];
     for(let j=0;j<8;j++)for(let i=-6;i<6;i++){
       const u=i/6,v=(i+1)/6,k=j/8;
       quad(p(u,k),p(v,k),p(v,k+.125),p(u,k+.125),col,1-i*.038);
       quad(p(u,k-.005),p(v,k-.005),p(v,k+.008),p(u,k+.008),ink)
     }
     flag(-3.7,1.3,0,.83,false,ship);bake(ship);ships.push(ship);
   }
   junk(-11,11,.37,1.12,0xc84923);junk(11,11,-.5,.9,0xffc277);junk(-15,19,-.55,.57,0xe5a65f);
   junk(19,18,.26,.65,0xa53318);junk(8,24,.31,.44,0xefd594);
   for(let n=0;n<10;n++){
     for(let s of [-1,1])tri([0,0,.37],[s*.95,.3,0],[0,0,-.11],ink);
     const bird=bake(world);gulls.push(bird)
   }
   reflect=new T.WebGLRenderTarget(720,440);
   water=new T.Mesh(new T.PlaneGeometry(500,500),new T.ShaderMaterial({
     uniforms:{mirror:{value:reflect.texture},time:{value:0},size:{value:new T.Vector2()}},
     vertexShader:`varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
     fragmentShader:`uniform sampler2D mirror;uniform float time;uniform vec2 size;varying vec3 p;
     float hash(vec2 v){return fract(sin(dot(v,vec2(4.213,19.69)))*21433.1);}
     void main(){
       vec2 uv=gl_FragCoord.xy/size;
       float t=time*.72;
       float wave=sin(p.z*5.+sin(p.x*.79+t)+t)+.6*sin(p.z*17.+p.x*2.-t*2.);
       float r=hash(floor(p.xz*vec2(1.2,10.)+vec2(0.,t*.38)));
       vec3 ref=texture2D(mirror,uv+vec2(wave*.002,(wave+r)*.011)).rgb;
       vec3 c=mix(vec3(.028,.12,.126),vec3(.17,.29,.245),uv.y);
       c=mix(c,ref,.42)+.014*wave;
       float g=exp(-abs(uv.x-.23)*10.);
       if(r+.19*wave>1.21-g*.32)c+=vec3(.54,.36,.15)*(.35+g);
       gl_FragColor=vec4(c,1.);
       #include <colorspace_fragment>
     }`
   }));water.rotation.x=-Math.PI/2;scene.add(water);resize()
 }
 function resize(){
   if(!renderer||!host.clientWidth)return;
   const w=host.clientWidth,h=host.clientHeight;
   camera.aspect=w/h;camera.fov=w<h?59:43;camera.updateProjectionMatrix();
   renderer.setSize(w,h,false);renderer.getDrawingBufferSize(water.material.uniforms.size.value);
   reflect.setSize(Math.round(w*.6),Math.round(h*.6));
   sky.repeat.set(Math.min(1,w/h*.43),.93)
 }
 function setShot(k){
   shot=k;const [label,line,,,,,,,,people]=shots[k];
   $('act').textContent='第 '+'壹贰叁肆伍陆'[k]+' 景 · 水泊梁山';$('place').textContent=label;$('verse').textContent=line;
   buttons.forEach((b,i)=>b.classList.toggle('active',i===k));
   pins.replaceChildren();
   people.forEach((n,i)=>{const j=byName.get(n);let b=el('button','pin');b.innerHTML=thumb(j)+n;if(j>=108)Portraits.load(b.querySelector('img'),j);b.onclick=e=>openPerson(j,e);b.style.left=[24,52,78][i]+'%';b.style.top=[60,47,57][i]+'%';pins.append(b)});
 }
 const clock=t=>'0'+Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
 function show(){
   const k=Math.min(5,Math.floor(time/12)),u=(time-k*12)/12;
   if(k!==shot)setShot(k);
   $('clock').textContent=clock(time);seek.value=time;
   if(failed)return;
   const [,,a,q1,q2,d1,d2,h1,h2]=shots[k];
   const angle=q1+(q2-q1)*u+theta,d=(d1+(d2-d1)*u)*factor*(camera.aspect<1?1.35:1),h=clamp(h1+(h2-h1)*u+phi,.01,1.24);
   camera.position.set(a[0]+d*Math.sin(angle)*Math.cos(h),a[1]+d*Math.sin(h),a[2]+d*Math.cos(angle)*Math.cos(h));
   camera.lookAt(...a);camera.updateMatrixWorld();
   sky.offset.set((1-sky.repeat.x)*.48-angle*.105,.04-.30*h);
   for(const {g,s,phase,large} of banners){
     const attrs=g.attributes.position;
     for(let i=0;i<attrs.count;i++){
       const t=i%15/14,f=Math.floor(i/15)/3;
       attrs.setXYZ(i,s*2.18*t,s*(-1.4*f*(large?1:1-t)+.22*Math.sin(t*7-life*3+phase)*t),s*t*Math.sin(life*2+t*4+phase)*.4)
     }attrs.needsUpdate=true
   }
   ships.forEach((m,i)=>{m.position.y=.16+.072*Math.sin(life*1.4+i);m.rotation.z=.017*Math.sin(life*1.25+i*3)});
   gulls.forEach((b,i)=>{b.position.set((life*1.94+i*1.3)%64-32,13+i*.45+Math.sin(i),-8+i*.56);b.scale.y=1.4*Math.sin(life*3+i*.8)});
   const anchor=V(...a).project(camera);
   [...pins.children].forEach((b,i)=>{
     if(b.matches(':hover,:focus-visible'))return;
     const t=time*.74+i,bias=Math.sin(t)*.5;
     b.style.left=50*(anchor.x+1)+[-26,0,26][i]+(u-.5)*(i===1?4:-5)+'%';
     b.style.top=[60,46,56][i]+bias+Math.sin(angle*1.7+i)*3+'%';
   });
   water.visible=false;world.scale.y=-1;renderer.setRenderTarget(reflect);renderer.render(scene,camera);
   world.scale.y=1;renderer.setRenderTarget(null);water.material.uniforms.time.value=life;water.visible=true;renderer.render(scene,camera);
 }
 function refresh(){
   const state=time>=72?'重播':playing?'暂停':'继续';
   toggle.title=state+'巡游';toggle.setAttribute('aria-label',toggle.title);toggle.textContent=time>=72?'↺':playing?'Ⅱ':'▶'
 }
 function tick(t){
   if(!active||paused)return;
   const dt=last?Math.min((t-last)*.001,.15):0;last=t;life+=dt;
   if(playing){time+=dt;if(!track.paused&&Math.abs(track.currentTime-time)>.6&&track.currentTime>time)time=track.currentTime;if(time>=72){time=72;playing=false;refresh();music(false)}}
   show();frame=requestAnimationFrame(tick)
 }
 function reset(){theta=phi=0;factor=1}
 function jump(t){time=t;reset();if(!track.paused)track.currentTime=t;refresh();show()}
 toggle.onclick=()=>{if(time>=72){jump(0);playing=true}else playing=!playing;
 if(playing&&!muted){track.currentTime=time;music(true)}else music(false);refresh()};
 $('reset').onclick=reset;seek.oninput=()=>jump(+seek.value);
 shots.forEach((s,i)=>{const b=el('button','',s[0]);buttons.push(b);$('reel').append(b);b.onclick=()=>jump(i*12)});
 function manual(){if(playing){playing=false;music(false);refresh()}}
 const length=()=>{const [a,b]=pointers.values();return Math.hypot(a.x-b.x,a.y-b.y)||1};
 host.onpointerdown=e=>{host.setPointerCapture(e.pointerId);pointers.set(e.pointerId,e)};
 host.onpointerup=host.onpointercancel=e=>pointers.delete(e.pointerId);
 host.onpointermove=e=>{const prev=pointers.get(e.pointerId);if(!prev||failed)return;
   manual();const old=pointers.size===2?length():0;pointers.set(e.pointerId,e);
   if(old)factor=clamp(factor*old/length(),.48,1.85);
   else {theta-=(e.clientX-prev.clientX)*.005;phi=clamp(phi+(e.clientY-prev.clientY)*.004,-.3,1)}
 };
 host.onwheel=e=>{e.preventDefault();manual();factor=clamp(factor*Math.exp(e.deltaY*.001),.48,1.85)};
 addEventListener('resize',()=>{if(active&&!failed)resize()});
 function freeze(){paused=true;resumeMusic=!track.paused;if(resumeMusic)music(false);cancelAnimationFrame(frame)}
 function resume(){if(!active||!started)return;if(paused&&resumeMusic&&!muted)music(true);paused=false;last=0;cancelAnimationFrame(frame);frame=requestAnimationFrame(tick)}
 async function enter(){
   active=true;
   if(!init)init=new Promise(resolve=>{const lib=el('script');lib.src='vendor/three.js';
     function fallback(){failed=true;host.style.background='url(art/banner.webp) center/cover';$('hint').textContent='此设备未开启 WebGL，当前为平面导览';$('reset').hidden=true;resolve()}
     lib.onerror=fallback;lib.onload=()=>{try{build();resolve()}catch(err){console.warn('三维场景不可用',err);fallback()}};document.head.append(lib)
   });
   await init;started=true;if(!active)return;
   if(!failed)resize();if(time>=72){time=0;playing=true}
   refresh();show();if(!dialog.open)resume()
 }
 function leave(){active=false;cancelAnimationFrame(frame);pointers.clear()}
 return {enter,leave,freeze,resume}
})();
