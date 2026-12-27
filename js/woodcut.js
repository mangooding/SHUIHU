/* 水浒 · 刻像。冠服、五官、须发均用独立的线版与色版排印。
   造型属艺术演绎。种子取自人名，人物次序变化不影响同一人的画像。 */
(() => {
  "use strict";
  const ink = "#231e20", soot = "#11171b", blue = "#29343e";
  const gold = "#e5aa53", light = "#ffda88", cream = "#ffdfac", scarlet = "#bb3222";
  // 衣色、背光、亮面
  const cloth = [
    ["#a93422","#581f1d","#e96832"], ["#23454c","#15252e","#4a7871"],
    ["#313c4d","#171c28","#57697f"], ["#aa6126","#5b3323","#d99a42"],
    ["#53766b","#243a39","#82a58c"], ["#b68e68","#614133","#e6c08e"],
    ["#642d3b","#371f2a","#9c5147"], ["#405979","#202f40","#698aaa"],
    ["#574435","#332620","#8f6b49"], ["#d3b689","#84604a","#ffe4b6"],
    ["#c5492b","#7f291d","#ef7834"], ["#246b66","#19383a","#5e9c89"]
  ];
  // 肤色、半明、暗面、眉骨与鼻梁的亮面
  const skins = [
    ["#ffce94","#e7a46c","#c4714d","#ffe2ac"], ["#f4b777","#d48450","#a35637","#ffd491"],
    ["#da8d53","#b8653b","#83412f","#f8b670"], ["#bb693c","#93412c","#612b22","#ec9852"],
    ["#eb9960","#c16846","#94382c","#ffc784"], ["#f3b981","#d68c60","#9f5542","#ffda9d"]
  ];
  // 冠饰、神情、胡须、肤色、衣色、体态、年龄
  const cast = {
    晁盖:      ["band","bold","fan",2,0,1.13],
    高俅:      ["wing","sly","needle",5,6,.88,"old"],
    高衙内:    ["brocade","sly","thin",0,3,.97,"young"],
    西门庆:    ["brocade","sly","thin",0,7,.93],
    潘金莲:    ["flower","sly","none",0,0,.94],
    武大郎:    ["wrap","wary","stubble",2,8,1.08],
    王婆:      ["kerchief","sly","none",2,6,.94,"old"],
    潘巧云:    ["flower","smile","none",0,11,1],
    阎婆惜:    ["flower","wary","none",0,6,.9],
    李师师:    ["flower","serene","none",0,4,.93],
    林娘子:    ["bun","wary","none",0,7,.97],
    金翠莲:    ["bun","serene","none",0,5,.96],
    蔡京:      ["wing","sly","long",5,0,1,"old"],
    童贯:      ["wing","cold","none",1,0,1.14,"old"],
    宿元景:    ["wing","serene","fork",5,6],
    宋徽宗:    ["royal","serene","needle",0,3,.96],
    赵佶:      ["royal","serene","needle",0,3,.96],
    方腊:      ["royal","cold","long",2,6,1.04],
    田虎:      ["helm","rage","fan",3,3,1.17],
    王庆:      ["helm","bold","fork",1,2,1.07],
    琼英:      ["plume","bold","none",0,0,.96],
    史文恭:    ["plume","cold","thin",1,9,.97],
    栾廷玉:    ["helm","bold","fork",2,1,1.12],
    曾弄:      ["fur","bold","fan",2,8,1.1,"old"],
    曾涂:      ["helm","cold","fan",2,1,1.15],
    曾密:      ["band","sly","thin",1,7,.95],
    曾索:      ["fur","rage","stubble",4,10,1.06],
    曾魁:      ["helm","bold","fork",3,3,.94],
    曾升:      ["plume","bold","none",1,6,.96],
    苏定:      ["cap","cold","fork",5,11,1.03],
    祝朝奉:    ["scholar","cold","fork",2,5,1.03,"old"],
    祝龙:      ["helm","bold","fork",1,0,1.08],
    祝虎:      ["band","rage","fan",2,2,1.13],
    祝彪:      ["plume","sly","thin",0,3,.92],
    扈太公:    ["scholar","wary","long",5,1,1,"old"],
    扈成:      ["brocade","serene","thin",1,6,.99],
    王进:      ["cap","bold","fork",1,1,1.06],
    白胜:      ["straw","sly","stubble",2,5,.9],
    孙二娘:    ["band","sly","none",1,0,1.03],
    顾大嫂:    ["kerchief","bold","none",2,3,1.11],
    吴月娘:    ["bun","serene","none",0,1,.9],
    阎婆:      ["kerchief","wary","none",1,8,.93,"old"],
    刘高:      ["wing","sly","needle",1,1,.87],
    黄文炳:    ["wing","sly","fork",1,7,.89],
    蔡九知府:  ["wing","cold","thin",0,11,.96],
    梁中书:    ["wing","serene","fork",0,0,.99],
    李固:      ["knot","sly","needle",2,4,.91],
    杨太尉:    ["wing","cold","fork",5,2,1],
    王教头:    ["band","bold","fork",1,7,1.07],
    李母:      ["kerchief","serene","none",2,5,.98,"old"],
    宋仁宗:    ["royal","serene","long",1,3,1.06],
    杨戬:      ["wing","sly","none",0,2,1.05,"old"],
    高廉:      ["wing","cold","fork",2,11,.97],
    张教头:    ["knot","wary","long",1,2,1.1,"old"],
    富安:      ["knot","sly","thin",1,8,.92],
    牛二:      ["wild","rage","fan",3,8,1.2],
    董超:      ["wrap","cold","stubble",2,2,1.1],
    薛霸:      ["band","sly","fork",3,1,1.04],
    任原:      ["band","rage","fan",2,3,1.24],
    裴如海:    ["monk","sly","none",0,1,.91],
    崔道成:    ["monk","rage","fan",3,2,1.13],
    邱小乙:    ["tao","sly","needle",2,8,.9],
    洪太尉:    ["wing","wary","fork",1,6,1.06],
    洪信:      ["wing","wary","fork",1,6,1.06],
    王伦:      ["scholar","wary","needle",0,9,.89],
    杜迁:      ["band","cold","fork",3,1,.92],
    郓哥:      ["kid","smile","none",1,3,1,"kid"],
    郑屠:      ["wrap","rage","fan",4,8,1.2],
    镇关西:    ["wrap","rage","fan",4,8,1.2],
    蒋门神:    ["band","rage","stubble",4,0,1.21],
    蒋忠:      ["band","rage","stubble",4,0,1.21],
    罗真人:    ["tao","serene","long",0,2,.94,"old"],
    智真长老:  ["monk","smile","long",5,3,1.09,"old"],
    张天师:    ["tao","serene","long",0,1,.9],
    九天玄女:  ["flower","serene","none",0,11,.9],
    宋太公:    ["scholar","serene","long",5,8,1,"old"],
    柴皇城:    ["scholar","serene","fork",1,7,1,"old"],
    何涛:      ["wrap","cold","stubble",2,1,1.05],
    陆谦:      ["cap","sly","needle",1,4,.95],
    李鬼:      ["wild","wary","fan",3,8,1.16],
    洪教头:    ["band","bold","fork",2,3,1.11],
    张都监:    ["cap","sly","fork",5,6,1.05],
    鲁智深:    ["monk","smile","fan",4,3,1.19],
    武松:      ["band","bold","thin",1,1,.99],
    林冲:      ["straw","cold","fork",5,2,.95],
    宋江:      ["cap","serene","fork",2,6,.98],
    吴用:      ["scholar","sly","needle",0,1,.9],
    李逵:      ["wild","rage","fan",3,8,1.19],
    公孙胜:    ["tao","serene","long",0,2,.96],
    关胜:      ["helm","bold","long",4,11,1.03],
    扈三娘:    ["plume","bold","none",0,11,.95]
  };
  window.woodcut = function woodcut(person, index = 0) {
    const name = String(person.name || index), desc = name + " " + [person.alias, person.role, person.look].join(" ");
    let seed = 273691;
    for (const c of name) seed = Math.imul(seed ^ c.codePointAt(0), 16777619);
    const rand = () => {
      seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5;
      return (seed >>> 0) / 4294967296;
    };
    const choose = (...items) => items[Math.floor(rand()*items.length)];
    const range = (a,b) => Math.round(a + rand()*(b-a));
    const [hat0,mood0,beard0,tone0,dye0,width0,age] = Object.hasOwn(cast,name) ? cast[name] : [];
    const female = person.gender === "女" || /女将|女侠|夫人|娘子|郡主|小姐|皇后|公主|女冠|女道/.test(desc) || ["flower","bun","kerchief"].includes(hat0);
    const child = /童子|小儿|幼子|幼女|孩童|孩儿|小童|小厮|小衙内|童儿|乳儿/.test(desc);
    const old = age ? age === "old" : !hat0 && !child && (/老人|老者|太公|老翁|长老|老汉|老妪|老母|婆婆|老丈|太师|老太|老院|长者/.test(desc) || rand() < .125);
    const young = age ? age === "kid" : child;
    const arms = /大将|将领|武官|先锋|统领|总管|提辖|教头|将军|驸马|副将|偏将|守将|军士|巡检|武将|兵马|统制|勇士|都监|指挥|元帅|节度使|校尉|刀手|副帅|监军|战将|武艺|守备|团练使|猛将|将甲|将官|都督|大王|主将|[宋辽金军贼敌]将/.test(desc);
    const mandarin = /朝廷|大臣|太傅|尚书|太尉|太守|太师|县令|知府|知州|知县|知事|通判|留守|府尹|刺史|判官|县尉|监察|官员|使臣|中书|枢密|丞相|御史|文官|翰林|太监|内侍|参政|侍郎/.test(desc) || person.group === "朝廷";
    const fighter = /山贼|强人|山寨|头领|寨主|杀手|贼首|猎户|响马|头目|好汉|盗贼|庄客|土匪|喽啰|大虫|打手|江湖|恶霸|泼皮|强盗/.test(desc);
    const north = person.group === "大辽" || /辽将|契丹|番将|番王/.test(desc);
    const literate = /相公|先生|秀才|书生|士人|员外|学士|文人|医者|郎中|财主|公子|教授|名士|军师|谋士|书吏|师爷|书院|商贾|商人|书办|庄主/.test(desc);
    const cap = hat0 || (
      young ? choose("kid","wrap") :
      female && /之妻|之母|母亲|女儿|家眷|侍女|夫人|小姐|主母|娘子/.test(desc) ? choose("kerchief","bun","bun") :
      /真人|道士|道童|道长|道人|道姑|仙翁|天师|仙人|法师|国师/.test(desc) ? "tao" :
      /和尚|僧人|禅师|住持|方丈|比丘|长老|沙弥|头陀|高僧|僧侣|尼姑|恶僧/.test(desc) ? "monk" :
      /皇帝|天子|国主|皇上|帝王/.test(desc) && !female ? "royal" :
      north && !female ? choose("fur","fur","helm") :
      arms ? choose("helm","plume","helm","cap") :
      female ? old ? choose("kerchief","bun") : /花魁|公主|妃|皇后|小姐|佳人|歌妓|名妓|千金/.test(desc) ? "flower" : choose("flower","bun","kerchief","bun") :
      mandarin ? choose("wing","wing","cap") :
      literate ? choose("brocade","scholar","scholar","cap") :
      fighter ? choose("band","wild","wrap","band") :
      /渔|樵|农|渡|船|艄|猎/.test(desc) ? choose("straw","straw","wrap") :
      choose("knot","wrap","wrap","band","straw","cap","knot"));
    const armor = /^(helm|plume|fur)$/.test(cap) || arms && cap === "cap";
    const official = /^(wing|royal)$/.test(cap), monk = cap === "monk";
    const gentle = female || young, quiet = gentle || official || literate || old || cap === "tao";
    const face = mood0 || (quiet ? choose("cold","serene","wary","smile","serene","sly") :
      armor || fighter ? choose("rage","cold","bold","bold","sly") : choose("cold","serene","smile","wary","bold","sly"));
    const angry = face === "rage", fierce = angry || face === "bold", sly = face === "sly", wary = face === "wary";
    const smile = face === "smile", beard = beard0 || (
      gentle || /太监|宦官|内侍|衙内|少年|小伙/.test(desc) ? "none" :
      old || cap === "tao" ? choose("long","fork","needle","long") :
      monk ? choose("none","stubble","fan") :
      quiet ? choose("fork","needle","thin","long","none") :
      choose("fork","stubble","thin","fan","none","fan","stubble"));
    const full = beard === "fan" || beard === "long";
    const [skin,shade,shadow,lit] = skins[tone0 ?? (gentle ? choose(0,5,0,1) : quiet ? choose(0,1,5,5,2) : choose(1,2,3,2,4,1))];
    const dye = dye0 ?? (official ? choose(0,6,1,11) : armor ? choose(0,7,1,6,3) : range(0,11));
    const [robe,fold,rim] = cloth[dye];
    const accent = dye === 0 || dye === 10 ? choose("#294757",gold,ink) : choose("#b92e20","#9e3020",gold,"#21625c");
    const hair = old ? choose("#d5ba91","#676163","#9b8e7a","#514747") : choose("#241f21","#14191d","#191a1e","#342121");
    const shine = old ? "#f3d8ab" : hair === "#342121" ? "#754338" : "#464147";
    const wide = width0 || (gentle ? range(89,99) : range(86,115))/100;
    const h = young ? .83 : range(93,99)/100;
    const rot = range(-6,5), flip = rand()>.5;
    const metal = choose("#5b6672","#38535d","#554945","#464a50","#4c5f69");
    const lines=[];
    const push = s => lines.push(s);
    const g = transform => push('<g transform="'+transform+'">');
    const end = () => push("</g>");
    const path = (d,fill=ink,w=0,stroke=ink) => push('<path fill="'+fill+'"'+(w?' stroke="'+stroke+'" stroke-width="'+w+'"':'')+' d="'+d+'"/>');
    const line = (d,w=1.3,color=ink) => path(d,"none",w,color);
    const dot = (x,y,r,c,w=0) => push('<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"'+(w?' stroke="'+ink+'" stroke-width="'+w+'"':'')+'/>');
    const ring = (x,y,r) => { dot(x,y,r,gold,2); dot(x,y,r*.7,ink); dot(x,y,r*.46,scarlet); dot(x-r*.17,y-r*.18,r*.17,cream); };
    const coil = (x,y,s,color) => {
      g("translate("+x+" "+y+") scale("+s+")");
      line("M-18 7 Q-7 7 -7 -2 C-7 -12 9 -11 9 -2 C9 6 -2 5 -2 0 Q-2 -4 3 -3 M8 -6 Q18 -9 18 2",2,color);
      end();
    };
    push('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="360" viewBox="0 0 300 360" stroke-linejoin="round" stroke-linecap="round">');
    if (flip) g("translate(300) scale(-1 1)");
    // 后襟和身后的兵器
    if (armor || fighter || cap === "band" && !gentle) {
      if (rand()<.52) {
        g("translate(268 57) rotate(21)");
        path("M-5 50 H5 V302 H-5Z","#773e27",2.5);
        path("M0 11 L-8 55 L0 68 L8 55Z","#a6b0ab",2);
        path("M0 18 V66 L6 55Z",blue);
        path("M-5 68 Q-20 85 -9 115 Q-8 102 3 94 L6 108 Q20 83 5 67 Z",scarlet,2);
        path("M-6 62 H6 V74 H-6Z",gold,1.6);end();
      } else {
        g("rotate(-35 78 226)");
        path("M74 118 H86 V280 H74Z",fold,2.5);
        line("M75 129 l10 6 -10 6 10 6 -10 6 10 6 -10 6 10 6",2,gold);
        path("M70 115 H90 V126 H70Z M54 170 Q79 181 104 170 L102 184 H56Z",gold,2);
        path("M69 185 H91 V300 H69Z",ink,2);
        line("M75 191 V300",2,robe);end();
      }
    }
    if(["wild","band","plume","bun","flower","kerchief","knot","tao"].includes(cap)) {
      const loose = ["wild","band","knot"].includes(cap);
      path("M118 109 Q75 145 85 182 Q77 204 52 215 L87 209 Q68 238 53 240 L118 237 L233 249 Q264 236 268 218 L248 221 Q267 214 269 191 Q238 199 235 151 Q230 95 195 85Z",hair,2.7);
      if(loose) path("M222 131 Q250 188 290 171 Q285 193 252 200 L275 202 Q244 211 251 225 L224 199 L211 150Z",hair,2);
      line("M224 152 Q227 204 248 210 M215 173 Q220 210 235 220 M93 155 Q100 192 84 201",2,shine);
    }
    // 身形
    path("M93 201 Q134 173 219 188 L245 221 C265 237 286 239 301 263 L309 380 H-8 L-5 288 Q11 244 44 231Z",robe,3.4);
    path("M-4 314 Q21 250 69 240 L31 274 L62 258 Q18 308 23 347 L65 308 L47 362 H-4Z M171 365 Q221 285 270 260 L234 307 L278 281 Q224 349 222 368Z M254 365 L304 285 L304 368Z",fold);
    path("M-6 281 Q19 239 77 226 Q23 252 12 278 Q18 265 43 252Z M240 229 Q290 245 300 263 L271 252 L282 264Z",rim);
    path("M111 169 L115 212 L83 228 L113 302 L206 241 L224 222 L199 187 L193 150Z",skin,3);
    path("M111 167 L113 208 L97 225 L125 265 L160 239 L193 189 L197 215 L218 221 L195 164Z",shadow);
    path("M114 246 Q161 221 188 190 L160 230 L137 252 L123 281Z",shade);
    path("M103 206 Q109 254 150 284 L112 353 Q72 265 74 222Z",fold,3);
    path("M99 214 Q109 257 145 282 L140 298 Q103 270 88 221Z",cream,1.6);
    path("M214 194 Q202 234 139 267 Q109 284 72 364 H135 Q160 319 242 252 L232 214Z",fold,3);
    path("M207 199 Q202 233 141 264 Q116 275 86 332 Q111 295 143 278 Q223 233 220 206Z",cream,1.5);
    line("M225 221 Q205 252 153 285 Q123 303 95 361 M81 227 L92 267",2.6,official||female||armor?gold:rim);
    path("M269 258 Q233 262 165 324 Q187 293 207 279 Q168 300 149 322 Q194 256 228 245Z",rim);
    path("M33 345 Q53 297 69 289 L62 292 Q52 309 49 317Z M185 345 Q207 307 258 285 Q226 303 185 345Z M159 358 Q179 326 198 311 Q174 334 168 356Z");
    if (official || cap==="brocade" || cap==="flower" || cap==="royal") {
      for (let i=0;i<4;i++) {
        g("translate("+(128+i*23)+" "+(333-23*i)+") rotate(-43)");coil(0,0,.73,gold);end();
      }
      line("M126 356 Q173 299 234 251",2,gold);
      coil(32,291,1.2,gold);coil(257,328,1.25,gold);coil(281,313,.8,gold);
      path("M264 315 Q295 288 302 268 Q299 291 290 298 L301 296 Q281 304 264 315Z",gold);
    } else if (monk) {
      path("M228 213 Q205 281 67 336 L55 360 H171 Q250 317 265 240Z",scarlet,3);
      line("M244 221 Q213 301 67 353 M256 238 Q224 322 112 367 M157 300 L181 340 M210 253 L232 283 M100 323 L121 360",2,gold);
      for (let i=0;i<11;i++) {
        const u=i*Math.PI/10, x=Math.round(150-89*Math.cos(u)), y=Math.round(228+86*Math.sin(u));
        dot(x,y,12,soot,2);dot(x-3,y-5,3,"#98715a");dot(x-4,y-6,1.4,cream);
      }
    } else if (armor) {
      // 分片式披膊及鳞甲
      path("M-6 270 Q27 214 69 228 Q64 279 87 312 L69 365 H-5Z M143 365 L183 288 Q207 250 247 229 Q286 234 304 275 V366Z",metal,3);
      for(let i=0;i<4;i++){
        g("translate(0 "+i*26+")");
        path("M-5 288 Q15 276 63 269 L72 285 Q22 286 -6 310Z M184 303 Q232 271 306 278 L306 304 Q255 288 177 320Z",blue,2);
        line("M-3 292 Q23 277 62 274 M185 308 Q237 277 304 284",2,gold);
        for(const x of [10,32,54,204,226,248,270,292]){
          const y=x<60?299-Math.round(x*.29):292+Math.round((x-272)**2*.0034);
          dot(x,y,2.6,gold,1);
        }
        end();
      }
      path("M-4 276 Q11 220 77 222 L84 246 L64 263 Q22 262 -4 283Z M178 291 Q185 230 238 219 Q290 218 308 286 Q251 250 178 306Z",metal,3);
      path("M-2 269 Q31 229 69 227 L51 240 L72 243 Q28 245 -2 269Z M183 282 Q206 225 256 226 Q225 233 210 254 L241 245Z",gold);
      line("M2 273 Q26 252 63 255 M185 293 Q243 247 299 275",4,gold);
      ring(244,255,20);coil(272,248,1,light);coil(215,261,.78,light);ring(47,247,13);
      path("M98 202 Q82 246 120 264 Q182 247 209 202 L242 216 Q181 296 89 313 L60 254 L73 219Z",robe,3.5);
      path("M71 227 Q75 266 114 277 L96 278 Q135 290 214 242 Q161 292 89 310 L66 257Z",fold);
      line("M85 247 Q97 284 175 249 M93 302 Q163 284 221 229",2.8,rim);
    }
    // 在颈部上方独立转头
    g("translate("+(149+range(-5,4))+" "+(young?211:195)+") rotate("+rot+") scale("+wide+" "+h+") translate(-150 -195)");
    const jaw = gentle ? 0 : range(0,10), chin = gentle ? 1 : range(1,10);
    const cheek = gentle ? 0 : range(0,6), lower = young ? -7 : range(-2,5);
    const head = gentle ? "M95 69 Q120 38 180 56 Q216 63 219 109 L207 155 Q174 196 139 208 Q128 213 117 205 Q84 175 85 134 L86 118 Q81 91 95 69Z" :
      `M95 69 Q120 38 180 56 Q216 63 219 109 L207 155 L188 ${184+jaw} L${145+chin} ${208+lower} Q134 ${213+lower} ${122-chin} ${207+lower} L${101-jaw} 185 L${88-cheek} 151 L83 134 L86 118 Q81 91 95 69Z`;
    path(head,skin,3.2);
    path(`M85 117 L88 88 L108 64 L175 55 L214 95 L206 154 L187 ${182+jaw} L${144+chin} ${207+lower} L${129-chin} ${209+lower} L154 194 L176 171 L184 143 L176 121 L162 95 L123 83 L93 91Z`,shade);
    path(`M180 88 L217 106 L204 153 L188 ${182+jaw} L${148+chin} ${205+lower} Q177 177 182 157 L170 168 L187 140Z`,shadow);
    path("M86 120 L99 119 L112 129 L109 145 L99 155 L106 171 L102 179 L94 159 L85 135Z",shade);
    path(gentle ? "M136 128 Q159 109 174 118 L165 135 L140 135Z M91 117 L111 124 L111 130 L92 127Z" :
      "M134 122 Q162 105 181 123 L170 135 L147 140 L135 139 L145 154 L131 158 L121 151Z M91 109 L112 115 L115 130 L92 127Z",shade);
    path("M95 96 L107 86 L147 88 L116 92 L105 100 L91 102Z M141 147 L162 139 L176 140 L153 151Z M127 186 Q136 182 146 186 L126 191 L116 189Z",lit);
    if (!gentle) path("M146 156 L173 147 L162 156 L166 160 L150 171 L156 181 L145 172 L135 167Z",shade);
    if (female) path("M90 141 L103 144 L99 148 L91 146Z M146 145 Q163 141 174 143 L157 151 L148 150 L159 146Z","#e88a59");
    // 鬓、耳
    if (!monk && cap!=="kid") {
      path("M83 120 Q63 53 128 41 Q194 12 220 78 Q237 99 219 156 L196 147 L186 172 Q188 133 175 111 L169 83 Q143 92 118 76 L98 83 L89 101 L86 115Z",hair,2.2);
      path("M161 78 Q190 84 188 131 Q181 90 163 92 L169 87 Q150 86 146 80Z",ink);
      path("M178 83 Q203 90 194 129 Q195 107 178 83Z M204 88 Q220 95 214 119Z",shine);
    }
    path("M191 134 Q202 112 216 124 Q230 137 209 156 Q205 171 194 166 L190 159",skin,2.6);
    path("M198 146 Q201 125 213 129 Q220 138 206 149 L202 159 L197 157 L202 145Z",shadow);
    line("M195 145 Q207 118 215 135 M197 156 L202 146 L208 146",1.3);
    if (female && !young || north || cap==="wild" && rand()<.42) {
      dot(201,164,4.3,gold,1.4);
      line("M201 168 L202 181",1.7,gold);
      path("M202 174 Q191 190 202 192 Q211 190 202 174Z",female?accent:gold,1.6);
      dot(201,184,1.7,cream);
    }
    // 眉眼以鼻梁为中心。表情由眉梢和眼梢各自的倾角控制
    const browHeight = gentle ? 5 : range(7,12), browAngle = fierce ? -16 : wary ? 11 : sly ? -8 : range(-5,4);
    const eyeH = angry || young ? 7 : sly || old || smile ? 3 : range(4,6);
    const spacing = range(0,5), look = range(-4,4);
    for (const far of [true,false]) {
      const scl = far ? -.68 : 1, x=far ? 111-spacing : 134+spacing, y=far ? 130 : 128;
      g("translate("+x+" "+y+") scale("+scl+" 1) rotate("+(far?browAngle+4:browAngle)+")");
      const b=-(wary?16:angry?6:11);
      if (female) path(`M-2 ${b+2} Q16 ${b-12} 41 ${b-4} Q22 ${b-7} 3 ${b+4}Z`,hair,.55);
      else {
        path(`M-4 ${b} Q10 ${b-3} 24 ${b-browHeight} L20 ${b-browHeight+4} L41 ${b-browHeight-3} L35 ${b-browHeight+1} L46 ${b-8} Q39 ${b-2} 24 ${b-2} L3 ${b+5}Z`,old ? hair:ink,1);
        if(fierce || old) path(`M7 ${b-1} L36 ${b-browHeight+1} L20 ${b-3}Z`,shine);
      }
      g("rotate("+Math.round(-browAngle*.47)+")");
      path(`M0 1 Q11 ${-eyeH-3} 34 -3 Q22 ${eyeH+4} 0 1Z`,"#fff0cf",1.3);
      const iris=far ? 21-look : 14+look;
      dot(iris,-.2,eyeH*.7+(gentle?1.6:1),soot);
      if(eyeH>3) dot(iris-1,-2,1.15,cream);
      path(`M-1 2 Q10 ${-eyeH-6} 30 -5 L${female?43:38} -8 L33 -2 Q15 ${-eyeH-2} -1 2Z`);
      if (!gentle) path(`M6 ${eyeH+2} L18 ${eyeH+4} L32 3 Q26 ${eyeH+7} 6 ${eyeH+2}Z`);
      if(old || smile) line("M32 0 L40 2 M30 4 L37 8",1.2,shadow);
      end();
      end();
    }
    // 鼻、口
    const nose=gentle?0:range(1,6), ny=young?149:range(154,159);
    path(`M119 122 Q122 136 ${110-nose} ${ny-3} L117 ${ny+4} L${gentle?126:137} ${ny+1} L${gentle?124:131} ${ny-7} L124 126Z`,shade);
    path(`M119 125 L${111-nose} ${ny-3} L${117-nose} ${ny} L126 ${ny-5}Z`,lit);
    path(`M117 ${gentle?135:119} Q118 136 ${107-nose} ${ny-3} Q${105-nose} ${ny} 120 ${ny+5} L${110-nose} ${ny-3} Q122 132 117 ${gentle?135:119}Z`,gentle?shadow:ink);
    path(`M123 ${ny+4} Q128 ${ny-3} 134 ${ny} L132 ${ny+3}Z`);
    if(!gentle) {
      line(`M135 ${ny-6} Q143 ${ny+1} 136 ${ny+4}`,1.6);
      if(old || angry || sly) path("M137 159 Q156 164 161 182 Q151 167 137 159Z M107 161 Q101 166 103 174 L105 168Z");
      if(fierce || wary) path("M119 119 Q127 110 124 102 Q130 110 119 119Z M113 113 L115 102 L116 116Z");
    }
    if (old) line("M98 97 Q123 102 142 95 M108 103 Q128 105 135 101 M166 164 L168 175 M98 155 L99 160 M150 190 L145 196",1.2,shadow);
    const my=young ? 169 : range(174,179), lift=smile ? -8 : sly ? -6 : wary || fierce ? 4 : range(-2,2);
    g("translate(127 "+my+") scale("+(female ? .8 : 1)+" 1)");
    if (angry || smile && !female && rand()<.6) {
      const m = angry ? 3 : -6;
      path(`M-20 0 Q-7 -7 25 ${m} Q6 ${angry?23:20} -20 0Z`,"#671f19",2.5);
      path(`M-17 0 Q0 -4 22 ${m+1} Q4 5 -12 4Z`,cream);
      path("M-7 8 Q0 5 8 8 Q1 11 -7 8Z","#e17c51");
    } else {
      path(`M-19 0 L-8 -3 L-3 -2 L2 -4 L23 ${lift} Q-5 16 -19 0Z`,female?"#bf3729":shade);
      path(`M-20 0 Q-11 -2 -6 0 Q3 0 24 ${lift-2} L21 ${lift+1} Q3 4 -20 0Z`,female?"#7e241f":ink);
      path("M-10 7 L3 10 L12 6 Q-5 9 -10 7Z",female?scarlet:shadow);
      if(female) line("M-6 4 L2 4",1.3,cream);
    }
    end();
    if (beard === "stubble") {
      for (let j=0;j<26;j++) {
        const x=range(0,71), y=Math.round(199-(x-30)**2*.012)+range(-6,3);
        line("M"+(104+x)+" "+y+"l"+choose(-1,1,2)+" 4",1.4,hair);
      }
    }
    if (full || beard==="fork" || beard==="needle") {
      const beardH = beard==="long" ? range(101,126) : beard==="fan" ? range(45,68) : range(31,89);
      g("translate(0 193) scale(1 "+beardH/90+")");
      if (full) {
        path("M93 -33 Q103 -5 123 -1 L137 -5 L137 1 Q163 -7 182 -41 L188 -60 Q198 -19 185 11 L194 3 Q182 42 154 55 L161 54 Q145 75 117 87 L119 79 L95 94 L103 74 L85 80 Q94 66 88 43 L81 57 Q76 38 90 20 Q81 22 79 31 Q95 -2 93 -33Z",hair,2.6);
        path("M97 36 Q107 49 98 73 Q116 50 97 36Z M125 26 Q132 52 112 72 Q143 54 125 26Z M169 0 Q163 30 140 45 Q172 36 169 0Z",shine);
        line("M116 17 Q122 28 115 36 M103 9 L101 22 M151 15 Q146 41 135 48 M180 -23 Q173 3 160 11",2,shine);
      } else if(beard==="fork") {
        path("M106 0 Q127 10 157 -9 Q150 15 155 28 Q143 24 146 13 Q149 66 112 85 Q129 59 123 37 Q118 79 90 92 Q107 76 103 52 Q95 63 88 62 Q105 43 106 0Z",hair,2.2);
        path("M113 10 Q119 45 104 68 Q124 59 113 10Z M142 15 Q144 54 128 66 Q149 56 142 15Z",shine);
      } else {
        path("M116 1 Q124 -10 138 0 Q132 16 137 42 L129 29 Q128 74 110 92 Q119 62 114 44 L107 56 Q119 17 116 1Z",hair,1.8);
        line("M125 11 Q130 43 118 67",2,shine);
      }
      end();
    }
    if (!["none","stubble"].includes(beard)) {
      if (full || beard==="fork") {
        path("M120 163 Q99 161 91 184 L85 189 L92 189 L83 198 Q100 196 107 179 Q116 175 120 163Z M123 164 Q141 159 159 172 Q168 181 182 172 Q178 183 166 182 L178 187 Q156 192 142 177 Q128 176 123 164Z",hair,2);
        path("M100 181 Q109 166 117 167Z M130 166 L157 176 L144 168Z",shine);
      } else {
        path("M119 163 Q106 162 97 177 L91 178 Q99 181 109 172 Q116 172 119 163Z M124 164 Q134 161 152 168 Q162 172 169 163 Q167 177 148 173 Q126 171 124 164Z",hair,1.3);
      }
    }
    if (name==="潘金莲" || name==="王婆") dot(155,180,1.9,ink);
    if (name==="武大郎") {dot(147,161,1.3,shadow);dot(152,160,1.1,shadow);dot(156,157,1.6,shadow);}
    // 冠帽最后套印
    if (cap==="helm" || cap==="plume" || cap==="fur") {
      if(cap==="plume"){
        path("M136 45 Q181 -13 234 21 Q255 35 266 25 Q259 43 234 40 Q250 49 260 46 Q247 62 211 43 Q179 22 144 55Z",scarlet,2.6);
        path("M151 43 Q182 2 228 30 Q175 12 151 43Z",light);
      }
      path("M189 87 Q240 84 226 144 L253 206 L213 191 L211 174 L203 186 L207 144Z",metal,3);
      line("M219 120 Q224 171 238 191 M214 150 L224 153 M212 164 L230 171 M216 179 L239 188",2,gold);
      path("M75 99 Q64 47 134 34 Q188 16 219 63 L232 114 L212 126 L185 99 L126 93Z",metal,3.3);
      path("M129 37 L140 33 Q186 53 190 86 L168 82 Q167 55 129 37Z M158 32 Q210 39 210 101 L199 92 Q210 67 158 32Z",blue);
      path("M78 86 Q84 51 118 46 L104 55 L113 52 L89 78Z",light);
      if(cap==="fur"){
        path("M70 111 L61 99 L66 90 L58 86 L72 78 L77 68 L87 73 L91 67 L99 69 Q145 49 179 69 L194 68 L197 76 L209 72 L213 81 L221 79 L233 99 L229 116 L223 111 L219 124 L191 107 L181 109 L174 101 L159 103 L150 96 L136 99 L125 95 L112 100 L105 97 L92 104 L84 102Z","#e3b776",2.8);
        path("M64 90 L91 79 L77 91 L103 79 L93 97 L75 104Z M147 92 L183 75 L171 88 L201 81 L198 93 L223 92 L220 115Z","#926039");
        ring(136,79,13);
      } else {
        path("M69 110 L62 86 Q132 56 212 91 L233 123 L213 127 Q168 76 69 110Z",gold,3);
        path("M79 97 Q131 73 189 95 L167 90 L173 94 Q133 82 79 97Z",ink);
        for(let j=0;j<6;j++) dot([80,101,155,176,194,207][j],[91,85,83,88,95,104][j],3.1,light,1.3);
        const crest = choose(
          "M112 37 L132 16 L148 37 L129 55Z M131 39 L119 75 L96 61 L105 81 L131 105 L165 76 L158 60 L141 72Z",
          "M74 65 L62 28 L84 52 L84 34 L111 65 L119 62 L116 39 L137 24 L150 45 L141 65 L150 70 L186 36 L185 55 L213 25 L205 65 L156 94 L132 104Z",
          "M81 79 Q118 81 106 53 L95 33 L121 51 L130 17 L145 50 L172 34 Q143 77 181 76 L130 99Z"
        );
        path(crest,gold,2.5);
        path("M130 60 L134 41 L139 61Z M124 76 L100 68 L123 83Z M142 74 L158 63 L147 82Z","#985628");
        ring(131,78,12);coil(185,69,.8,gold);
        line("M132 42 Q170 27 206 63",2.5,gold);
      }
    } else if (official || cap==="cap" || cap==="brocade" || cap==="scholar") {
      const rich=cap==="brocade", hat=rich?robe:soot;
      if (official) {
        path("M116 76 Q73 66 31 63 L30 72 L107 91Z M205 63 L260 43 L264 53 Q236 76 202 85Z",ink,2);
        line("M33 67 L84 79 M229 60 L256 49",1.4,cap==="royal"?gold:shine);
      } else if(cap==="cap" || rich) {
        path("M192 72 Q273 41 286 91 L257 121 L255 96 Q213 112 199 87Z",hat,2.7);
        path("M254 71 Q226 81 222 92 Q249 79 267 82Z",rich?rim:blue);
      }
      if (cap==="scholar") {
        path("M76 93 L82 32 L102 29 L110 16 L193 26 L211 64 L202 108 L151 76 L92 96Z",hat,3);
        path("M88 80 L93 34 L103 33 L108 25 L177 30 L116 40 L108 58 L171 35 L152 60Z",blue);
        line("M88 43 L101 38 L111 28 L169 32 M179 40 L186 63",2,rim);
      } else {
        path("M78 94 Q65 49 101 36 L125 33 L134 22 Q188 3 209 45 L220 91 L196 111 L157 83Z",hat,3);
        path("M80 77 Q77 39 124 40 L93 53 L127 47Z M137 29 Q182 4 204 47 Q177 27 137 29Z",rich?rim:blue);
        line("M127 35 Q164 43 176 74",2.2,rich?fold:blue);
      }
      path("M76 78 Q152 39 209 89 L202 110 Q140 69 79 99Z",rich?fold:ink,3);
      line("M80 94 Q142 65 200 104",2,official||rich?gold:shine);
      if(official || rich) {
        ring(128,74,11);coil(166,77,.72,gold);coil(99,81,.62,gold);
        if(cap==="royal") {
          path("M129 36 L106 21 L128 22 L145 10 L161 21 L185 13 L173 36Z",gold,2.3);
          ring(144,23,8);line("M81 82 Q144 51 205 93",3,light);
        }
      }
    } else if (monk || cap==="kid") {
      path("M84 119 Q71 48 126 36 Q186 17 215 70 Q228 92 214 123 L195 132 L181 99 L155 93 L120 89 L89 111Z",skin);
      path("M146 33 Q192 30 212 69 L216 115 L196 131 L186 107 Q199 53 146 33Z",shade);
      path("M94 80 Q101 47 137 47 L113 57 L144 49 Q114 65 94 80Z",lit);
      line("M84 119 Q71 48 126 36 Q186 17 215 70 Q228 92 215 123",3);
      if (monk) for(let i=0;i<6;i++) dot(118+(i%3)*15,53+Math.floor(i/3)*13-(i%3)*2,2.5,shadow);
      else {
        dot(181,45,24,hair,2);dot(91,57,18,hair,2);
        path("M105 55 Q114 81 146 79 Q161 71 159 51Z",hair,2);
        line("M159 54 L200 67 M84 74 L107 63",4,scarlet);
      }
    } else if (cap==="straw") {
      path("M16 128 Q47 74 109 36 L150 24 Q225 40 285 91 Q285 132 216 147 L217 117 L184 93 Q66 92 16 128Z","#68452c",3.4);
      path("M16 128 Q59 62 109 33 L150 25 Q235 41 285 91 Q161 57 16 128Z","#c48743",3.3);
      path("M25 114 Q94 18 162 36 L140 40 L109 56 L120 44Z",gold);
      line("M57 82 Q141 30 235 61 M42 98 Q136 42 262 76 M107 34 L55 101 M113 34 L84 91 M121 35 L110 85 M134 33 L136 79 M146 32 L166 78 M154 33 L204 79 M167 34 L236 83",1.4,"#6d422a");
      line("M22 118 Q142 54 280 88",3,light);
      line("M193 117 Q164 222 129 212 Q99 214 83 112",2);
    } else if (cap==="flower" || cap==="bun" || cap==="kerchief") {
      path("M89 104 Q59 55 108 47 Q87 14 134 17 Q174 4 191 30 Q206 43 197 56 Q230 66 221 121 L197 143 L183 116 L146 100 L134 83 Q94 94 89 104Z",hair,2.7);
      path("M92 88 Q76 58 132 56 Q92 65 92 88Z M108 41 Q116 14 161 26 Q131 27 108 41Z M158 62 Q215 56 213 113 Q198 72 158 62Z",shine);
      line("M138 62 Q140 106 178 104 M103 87 Q133 76 132 61 M182 73 Q204 91 193 135",1.6,ink);
      if (cap==="kerchief") {
        path("M73 95 Q71 34 150 26 Q235 23 228 120 L219 135 Q207 55 146 61 Q96 65 73 95Z M228 116 Q265 132 249 180 L231 157 L218 169Z",robe,2.5);
        path("M90 66 Q143 8 211 56 L168 42 L181 49 Q150 40 90 66Z",rim);
      } else {
        line("M115 61 L223 30",4,gold);dot(221,30,6,light,1.5);
        if(cap==="flower") {
          line("M193 53 Q222 74 222 114 M195 60 L232 65 L232 97",2.4,gold);
          for(let i=0;i<5;i++){
            dot(223,78+i*9,3,cream,1);dot(232,65+i*8,2.5,gold,1);
          }
          const petals = choose(scarlet,cream,"#df7043",gold);
          for(const [x,y,r] of [[190,54,10],[164,59,6],[202,75,6]]) {
            for(let i=0;i<5;i++) dot(Math.round(x+Math.cos(i*1.257)*r),Math.round(y+Math.sin(i*1.257)*r),r*.87,petals,1.3);
            dot(x,y,r*.58,light,1.4);
          }
          ring(121,71,5);
        } else ring(190,45,8);
      }
    } else {
      const scarf=cap==="wrap"?robe:accent;
      if (cap==="wild") {
        path("M78 112 Q75 86 53 96 Q62 75 75 79 Q51 62 81 48 Q79 64 99 55 L92 26 Q111 47 116 44 L137 16 L151 36 L176 14 Q166 46 198 36 L223 18 Q213 46 228 52 L251 44 L240 77 L256 90 L236 112 L224 139 L214 120 L191 124 Q190 105 156 87 L148 99 L123 77Z",hair,3);
        path("M80 77 Q111 69 120 48 Q117 75 80 77Z M184 51 Q227 60 224 108 Q209 69 184 51Z",shine);
      } else if(cap==="wrap") {
        path("M77 92 Q60 64 94 42 L117 34 L140 17 Q173 23 180 34 L213 53 L223 95 L199 117 Q164 67 77 92Z",scarf,3.1);
        path("M91 57 L129 32 L146 29 L110 64 L149 47 L131 60 L79 76Z",rim);
        path("M160 32 Q151 56 120 70 L157 62 L208 91 Q184 56 167 53 L192 56Z",fold);
      } else {
        path("M102 66 Q76 11 135 19 Q172 -1 187 41 L175 63 L136 73Z",hair,3);
        path("M102 39 Q112 19 131 25 L119 37 L144 23 L116 50Z M154 21 Q179 25 179 48Z",shine);
        line("M106 57 Q140 45 172 55",6,scarf);
        if(cap==="tao") {
          path("M105 54 L108 23 L128 26 L150 13 L165 32 L181 28 L174 56Z",robe,2.8);
          ring(144,38,12);line("M93 37 L205 28",3.5,gold);
        }
      }
      if (cap==="band" || cap==="wrap" || cap==="wild") {
        path("M202 74 Q258 41 271 66 L255 72 L284 90 Q239 82 218 95 Q242 100 251 120 L274 127 L249 138 Q218 129 206 113Z",scarf,2.8);
        path("M73 82 Q130 48 208 81 L214 105 Q127 72 76 108Z",scarf,3);
        path("M75 95 Q101 68 151 73 Q102 74 75 95Z M129 84 Q180 69 211 94Z",cap==="wrap"?rim:light);
        line("M79 103 Q135 74 207 99",1.8,ink);
      }
    }
    end();
    // 手边物件与前襟
    if (cap==="flower" && (name==="潘金莲" || name==="李师师" || rand()<.45)) {
      g("translate(241 298) rotate(23)");
      path("M-5 45 H5 V120 H-5Z","#7b3927",2.5);
      dot(0,0,61,gold,3);dot(0,0,56,"#ffdda1",1.6);
      path("M-39 39 Q-14 15 -6 21 L4 16 L5 2 L23 -31 L9 7 L10 21 L-9 28 Q-26 29 -31 46Z");
      line("M7 5 L-9 -13 L-24 -16 M-11 22 L-17 9 L-38 -4 M15 -13 L33 -15 L44 -22 M-7 -12 L-3 -31",2.1);
      for (const [x,y] of [[17,-24],[-3,-31],[34,-17],[-18,4],[-26,-14],[-18,19]]) {
        for(let j=0;j<5;j++) dot(Math.round(x+Math.cos(j*1.257)*4),Math.round(y+Math.sin(j*1.257)*4),3.3,scarlet);
        dot(x,y,1.8,gold);
      }
      line("M19 24 Q26 13 31 24 Q36 18 42 21 M-38 -28 Q-30 -34 -28 -28 L-20 -33",1.6,ink);
      end();
    } else if (cap==="brocade" || cap==="scholar" && rand()<.32) {
      // 扇骨与留白
      g("translate(201 388) rotate(-9)");
      path("M-17 0 L-45 -122 Q1 -156 104 -119 L18 0Z",cream,2.2);
      for(let i=-3;i<8;i++) line("M0 0 L"+(i*13)+" "+(-134+Math.floor((i-2)**2*.7)),1.1,"#ca8644");
      path("M-21 -4 L-51 -119 L-43 -126 L-11 -4Z M10 0 L99 -124 L108 -119 L21 0Z","#8e4125",2.2);
      path("M-33 -89 L-18 -101 L-14 -95 L5 -119 L17 -102 L24 -107 L34 -93 L43 -99 L60 -84 L43 -89 L38 -87 L23 -96 L20 -85 L4 -108 L-17 -92Z","#776c55");
      path("M-25 -71 Q-1 -77 6 -100 L10 -90 L14 -94 L24 -83 L33 -91 L49 -82 L39 -83 L31 -80 L24 -76 L7 -87Z","#334d49");
      dot(64,-108,8,scarlet);end();
    } else if (cap==="royal" || official && rand()<.4) {
      g("translate(230 322) rotate(-18)");
      path("M-5 -63 L24 -63 L8 74 L-17 74Z",cream,2.7);
      line("M0 -57 L-10 71",2,gold);end();
    } else if (fighter || armor && rand()<.38) {
      path("M20 252 Q33 243 47 238 Q39 285 130 359 L67 371 Q14 328 20 252Z","#753924",3);
      line("M24 262 Q35 331 85 363 M42 262 Q47 289 113 360",2,gold);
      ring(57,319,14);ring(34,275,5);
    }
    if (flip) end();
    push("</svg>");
    return lines.join("");
  };
})();
