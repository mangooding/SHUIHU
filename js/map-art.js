"use strict";
// Coordinates refer to the 1536 × 1024 painting. Symbols are anchored at ground level.
const MapArt=(()=>{
 const use=(id,x=0,y=0,k=1,flip=false)=>`<use href="#ma-${id}" transform="translate(${x} ${y}) scale(${flip?-k:k} ${k})"/>`;
 const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
 const defs=`<defs>
 <g id="ma-flag">
  <path d="M0 0V-69" stroke-width="3"/><path d="M0-66C14-74 21-54 43-62L30-52 41-45C28-36 14-53 0-45Z" fill="#c43b19"/>
  <path d="M3-62Q12-65 20-59T33-57L24-52 31-48Q17-49 3-56Z" stroke="none" fill="#f59937"/>
  <path d="M-4-70L0-78 4-70 0-67Z" fill="#ffd371"/>
 </g>
 <g id="ma-roof">
  <path d="M-66-21L-48-8H44L66-21 7-33Z" fill="#6d271a"/>
  <path d="M-64-23Q-54-10 0-12T64-23L50-9H-49Z" fill="#171f22"/>
  ${repeat(12,i=>`<path d="M${i*8-45}-15v6" stroke="#df7434" stroke-width="3"/>`)}
  <path d="M-30-46Q-30-37-25-37H24Q34-37 30-46Q42-24 65-25Q54-15 0-16T-65-25Q-46-20-30-46Z" fill="#344645"/>
  ${repeat(15,i=>`<path d="M${i*4-28}-36q${i-7} 13 ${i*3.5-24.5} ${17-Math.abs(i-7)*.7}" stroke="#83947e" stroke-width="1.65"/>`)}
  <path d="M-66-26Q-58-16 0-16T66-26M-32-44Q-34-38-24-38H24Q34-38 32-44" fill="none" stroke-width="3" stroke="#ffcb74"/>
 </g>
 <g id="ma-house">
  <path d="M-48 0V-44H48V0Z" fill="#e8aa53"/>
  <path d="M-13 0V-32H13V0M-38-9V-28H-22V-9ZM22-9V-28H38V-9" fill="#3a241f"/>
  ${repeat(4,i=>`<path d="M${i*30-45} 0v-34" stroke-width="7"/><path d="M${i*30-45} 0v-34" stroke="#c5441c" stroke-width="4"/>`)}
  <path d="M-55 0H55L60 5H-60Z" fill="#c3925d"/>
  ${use('roof',0,-23)}
 </g>
 <g id="ma-hall">
  <path d="M-110-3L-74-27H70L113-4 54 7H-64Z" fill="#61391e"/>
  ${use('house',-61,-7,.68)}${use('house',61,-7,.68)}
  ${use('flag',-74,-13,1,true)}${use('flag',78,-14)}
  ${use('house',0,-49,.78)}${use('house',0,-4,1.13)}
  <path d="M-12-3H12L22 8H-21ZM-15 1H15M-19 5H19" fill="#f4d89f"/>
  <path d="M-16-42H16V-30H-16Z" fill="#2a3029" stroke="#f6b757"/>
  <path d="M-8-38v4M0-39v4M8-38v4" stroke-width="4" stroke="#ebae55"/>
 </g>
 <g id="ma-temple">
  ${use('house',-98,-12,.8)}${use('house',98,-12,.8)}${use('house',0,-86,1)}${use('house',0,-15,1.5)}
  <path d="M-22-14H22L35 9H-35ZM-25-6H25M-29 1H29" fill="#ece2ba"/>
  <path d="M-19-66H19V-51H-19Z" fill="#282a21" stroke="#edbe62"/>
  ${repeat(4,i=>`<path d="M${i*8-12}-61v5" stroke-width="4" stroke="#eeac44"/>`)}
 </g>
 <g id="ma-fence">
  ${repeat(14,i=>`<path transform="translate(${i*8-56} ${-Math.abs(i-6.5)})" d="M0 1v-16l4-8 4 8V1Z" fill="${i%2?'#d79d57':'#b47a3a'}"/>`)}
  <path d="M-56-14Q0-5 56-14M-56-7Q0 2 56-7" fill="none" stroke-width="3"/>
 </g>
 <g id="ma-gate">
  <path d="M-68-9L-68-31-38-20H38L68-31V-9L33 0H-33Z" fill="#9b693d"/>
  ${use('fence',0,0,1.12)}
  <path d="M-32 1V-38H32V1H12V-17Q0-34-12-17V1Z" fill="#dba463"/>
  <path d="M-12 0V-17Q0-34 12-17V0" fill="#241d18"/>
  ${use('house',0,-34,.68)}${use('flag',37,-23,.75)}
 </g>
 <g id="ma-fort">
  ${use('flag',-28,-22,1,true)}${use('house',-23,-17,.68)}${use('house',20,-20,.78)}
  ${use('flag',34,-19,.87)}${use('fence')}
  <path d="M-10 1V-18H10V1Z" fill="#42271a"/>
 </g>
 <g id="ma-inn">
  ${use('house',-21,-5,.55)}${use('house',9,0,.84)}
  <path d="M52 0V-84M47-80H79" stroke-width="4"/>
  <path d="M56-80H77V-38L66-44 56-37Z" fill="#b7351a"/>
  <text x="66" y="-55" text-anchor="middle" stroke="none" fill="#ffe29f" font-size="18" font-family="Brush,serif">酒</text>
 </g>
 <g id="ma-pavilion">
  <path d="M-27 0V-36H27V0M-11 0V-36M11 0V-36" fill="none" stroke="#532215" stroke-width="7"/>
  <path d="M-27 0V-36M27-36V0M-11 0V-36M11 0V-36" stroke="#f46526" stroke-width="3"/>
  <path d="M-36 0H36L43 6H-43Z" fill="#eac07a"/>${use('roof',0,-15,.77)}
  <path d="M-23-45Q-7-50 0-70 7-50 23-45Z" fill="#405353"/><circle cy="-69" r="4" fill="#f9bf45"/>
 </g>
 <g id="ma-boat">
  <path d="M-67 1Q-60 7-10 6T68-3M-35 12H30" fill="none" stroke="#f5ca76" stroke-width="2"/>
  <path d="M-59-21Q-2-7 61-21L39-2Q0 6-45-3Z" fill="#6b3822"/>
  <path d="M-51-15Q0-4 52-15" stroke="#edb35c" fill="none" stroke-width="3"/>
  <path d="M-35-17V-29H-3V-13Z" fill="#cb7932"/>
  <path d="M-43-24L-32-37H-5L5-22Z" fill="#2e3b36"/>
  <path d="M8-14V-100" stroke-width="4"/>
  <path d="M7-93Q37-74 36-26L-13-25Q0-48 7-93Z" fill="#f4cb83"/>
  <path d="M4-80L21-76M2-69L27-64M0-56L32-50M-6-41L34-38" fill="none" stroke="#9f653a" stroke-width="2"/>
  <path d="M8-100L37-94 8-88Z" fill="#ce3918"/>
 </g>
 <g id="ma-fleet">${use('boat',-49,-29,.73)}${use('boat',48,-12,.65)}${use('boat',-6,0,.94)}</g>
 <g id="ma-navy">
  <path d="M-87-5H80L103-19H-70Z" fill="#a66d42" stroke-width="3"/>
  <path d="M-71-18V0M-41-21V-1M48-21V0M74-21V0" stroke-width="5"/>
  ${use('fort',-5,-13,1.03)}${use('boat',-70,1,.65)}${use('boat',62,0,.74,true)}
 </g>
 <g id="ma-remains">
  <path d="M-73-6L-42-23-18-19 44-21 80-9 36 1H-43Z" fill="#a98150"/>
  <path d="M-58-8L-38-16 13-13-5-9ZM-5-4L21-16 62-10 44-2Z" fill="#dfba79"/>
  <path d="M-39-9L-19-16M-27-8L-8-15M37-7L18-11" stroke-width="3"/>
 </g>
 <g id="ma-beacon">
  <path d="M-32 0L-21-58H21L32 0ZM-26-50V-66H26V-50Z" fill="#d2a067"/>
  <path d="M-6-36V-45H6V-36ZM-8 0V-13H8V0Z" fill="#241f19"/>${use('flag',0,-64,.72)}
 </g>
 <g id="ma-banner">
  <path d="M0 6V-131" stroke-width="5"/>
  <path d="M1-127C32-143 70-108 126-120L104-83 127-53C76-34 44-73 1-59Z" fill="#f7b834" stroke="#832712" stroke-width="4"/>
  <path d="M3-120C30-131 77-104 115-112L96-83 116-58C76-48 46-81 3-65Z" fill="#ffda69" stroke="#cf5621"/>
  <text x="54" y="-86" transform="rotate(7 54 -86)" text-anchor="middle" stroke="none" fill="#351e16" font-size="22" font-family="Brush,serif">替天行道</text>
 </g>
 </defs>`;
 const gates=[[862,455],[749,527],[873,629]];
 const routes={
  11:'M1400 790Q1320 920 1040 849T777 744',
  20:'M200 835Q450 925 637 823T1160 868',
  58:'M1320 692Q1145 906 803 741',
  83:'M765 732Q1031 877 1208 839T1500 887',
  120:'M169 573Q152 819 551 819T779 727'
 };
 function draw(n){
  const art=$('atlasArt');
  const path=routes[n];
  let scene=path?`<path d="${path}" stroke="#263329" stroke-width="7" opacity=".6"/><path class="mapCurrent" d="${path}" stroke="#ffdb85" stroke-width="4" stroke-dasharray="12 12"/>`:'';
  const add=(...args)=>{scene+=use(...args)};

  if(n<83){
   gates.forEach(([x,y],j)=>add('gate',x,y,(n<58?.62:.78)+j*.06));
   add(n===11?'house':'hall',783,349,n===11?1.14:n<60?.85:1.01);
   if(n>=58){
    add('beacon',440,500,.64);add('beacon',1070,512,.76);
    add('beacon',577,273,.55);add('beacon',990,223,.48);
    add('inn',152,818,.92);add('inn',1360,796,.88);add('inn',444,914,.89);add('inn',329,78,.83);
   }
  }
  if(n===11||n===20)add('pavilion',651,603,1);
  if(n===11){
   add('inn',1356,792);add('boat',1040,846,.87,true);add('boat',824,749,.56,true)
  }
  if(n===20){
   add('house',484,372,.87);add('fence',484,372,1);
   add('house',1095,369,.83);add('boat',280,845,.78);add('fleet',451,892,.65);
   add('navy',900,781,1.18);add('boat',1134,848,.77,true);
   add('flag',325,855,.87);add('flag',262,862,.7)
  }
  if(n===58){
   add('fleet',894,780,.74,true); add('boat',1134,825,.65,true);add('boat',1307,704,.64,true);
   add('flag',692,714);add('flag',727,727,.83)
  }
  if(n===60){
   add('fort',479,397);add('fort',1108,392);add('fort',618,553);add('fort',685,204,.85);
   add('fort',912,195,.67);add('fort',998,211,.67);add('fort',645,708,.73);
   add('fort',1170,595,.73);add('navy',960,777);add('fleet',331,730,.71)
  }
  if(n===71){
   add('banner',874,147,.95);add('house',782,215,.81);
   add('gate',540,252,.7);add('gate',544,439,.74);add('gate',1008,432,.74);
   add('fort',650,132,.85);add('fort',305,454,.91);add('fort',1220,461,.91);add('fort',613,715);
   add('navy',230,242,.83);add('navy',1308,233,.86);add('navy',237,665,.94);add('navy',1301,674,.92);
   add('fleet',1015,835,.66,true);add('boat',450,775,.57);
  }
  if(n===83){
   add('remains',783,349,1.13);gates.forEach(([x,y])=>add('remains',x,y,.67));
   add('fleet',974,804,.81);add('boat',744,744,.61);add('boat',1303,839,.9);add('house',254,861,.86);add('house',172,810,.68)
  }
  if(n===120){
   add('temple',783,349,1);add('boat',357,804,.72);add('boat',175,666,.56);add('boat',682,765,.43);
   scene+='<g opacity=".45">'+gates.map(([x,y])=>use('gate',x,y,.66)).join('')+'</g>'
  }
  art.innerHTML=defs+'<g fill="none" stroke="#231e15" stroke-width="2.3">'+scene+'</g>'
 }
 return {draw,gates}
})();
