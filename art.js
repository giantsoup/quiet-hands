// Posterior view, mirrored across x=150. The dots mark the spinal midline.
const motions = {
  settle: [121, 158, '', ''],
  glide: [119, 286, 'M0 0 V-133 V0', 'M119 286V153m-7 9 7-9 7 9'],
  fan: [116, 161, 'M0 0 Q-10 -10 -29 -12 Q-10 -10 0 0','M116 161Q106 151 87 149l10-5m-10 5 7 8'],
  upper: [110,175,'M0 0a7 7 0 1 1 14 0a7 7 0 1 1 -14 0','M110 175a7 7 0 1 1 3 6l6 1m-6-1 1 6'],
  lower: [108,271,'M0 0a9 9 0 1 1 18 0a9 9 0 1 1 -18 0','M108 271a9 9 0 1 1 3 7l7 1m-7-1 2 7'],
  sweep: [117,290,'M0 0 V-49 V0','M117 290v-49m-7 9 7-9 7 9'],
  waterfall: [119,286,'M0 0 V-133 V0','M119 286V153m-7 9 7-9 7 9',8],
  arc: [119,210,'M0 0V-39Q0 -56 -32 -61Q0 -56 0 -39V0','M119 210V171Q119 154 87 149l9-5m-9 5 7 8',8],
  gather: [101,146,'','',6],
  wave: [117,287,'M0 0V-37V0','M117 287V250m-6 7 6-7 6 7M111 280l6 7 6-7',6],
  loops: [111,280,'M0 0a7 7 0 1 1 14 0a7 7 0 1 1 -14 0v-12a7 7 0 1 1 14 0a7 7 0 1 1 -14 0V0','M111 280a7 7 0 1 1 14 0a7 7 0 1 1 -14 0v-12a7 7 0 1 1 3 6l6 1m-6-1 1 6',9],
  feather: [118,286,'M0 0V-133V0','M118 286V153m-7 9 7-9 7 9',8]
}
let illustrationId=0
function art(key,mini=false){
 const [x,y,path,line,duration=key==='glide'?8:5]=motions[key]
 const id='body'+(++illustrationId)
 const mirror='translate(300 0) scale(-1 1)'
 const both=markup=>markup+'<g transform="'+mirror+'">'+markup+'</g>'
 const paint=name=>'url(#'+id+name+')'
 const gradient=(name,colors,radial=false)=>{
   const type=radial?'radialGradient':'linearGradient'
   return `<${type} id="${id}${name}">${colors.map(([offset,color,opacity=1])=>`<stop offset="${offset}%" stop-color="${color}" stop-opacity="${opacity}"/>`).join('')}</${type}>`
 }
 const defs=`<defs>
 ${gradient('skin',[[0,'#ba704e'],[14,'#db9068'],[32,'#f1b78d'],[47,'#e9a67d'],[50,'#dc936e'],[53,'#e9a67d'],[68,'#f1b78d'],[86,'#db9068'],[100,'#ba704e']])}
 ${gradient('arm',[[0,'#b46b4a'],[29,'#e6a078'],[52,'#ecac81'],[88,'#bf7354'],[100,'#975037']])}
 ${gradient('light',[[0,'#ffe0b5',.65],[100,'#ffe0b5',0]],true)}
 ${gradient('shade',[[0,'#8b432e',.36],[100,'#8b432e',0]],true)}
 ${gradient('hair',[[0,'#714938'],[72,'#4e3028'],[100,'#352521']],true)}
 ${gradient('cloth',[[0,'#356c62'],[35,'#679d8d'],[70,'#538f7f'],[100,'#336c64']])}
 ${gradient('hand',[[0,'#f6d8b4'],[35,'#fff5da'],[75,'#ffedce'],[100,'#f1cea8']])}
 </defs>`
 const arms=both(`<path fill="${paint('arm')}" stroke="#a35e43" d="M88 116C62 117 52 132 50 156S45 190 42 214L37 245C33 258 29 267 28 282S26 326 21 364H50C51 340 65 302 65 276Q64 265 69 250C82 217 82 189 91 176Z"/>
 <path d="M38 257Q47 267 59 258Q45 272 38 257M55 168Q62 170 73 158Q66 172 55 168" fill="#9c553c" opacity=".37"/>
 <ellipse cx="48" cy="276" rx="14" ry="33" fill="${paint('light')}" opacity=".45"/>`)
 const torso=`<path fill="${paint('skin')}" stroke="none" d="M127 63C128 85 126 92 114 99Q103 106 78 117C62 124 55 144 68 166C76 179 75 192 80 211C86 233 93 247 91 267C90 293 75 303 75 330V360H225V330C225 303 210 293 209 267C207 247 214 233 220 211C225 192 224 179 232 166C245 144 238 124 222 117Q197 106 186 99C174 92 172 85 173 63Z"/>
 <ellipse cx="150" cy="88" rx="36" ry="26" fill="${paint('shade')}"/>
 ${both(`<ellipse cx="88" cy="140" rx="32" ry="24" fill="${paint('light')}"/>
 <path d="M128 87Q129 111 91 123Q127 105 128 87" fill="#b66d50" opacity=".62"/>
 <path d="M66 159C77 173 82 178 93 179C80 186 99 226 97 246Q90 235 81 205Q78 174 66 159" fill="#a45339" opacity=".27"/>
 <path d="M80 139Q102 126 111 143C119 159 109 182 113 197Q96 189 86 172Q99 186 109 190C109 174 115 151 107 142Q98 132 80 139" fill="#ac5c41" opacity=".26"/>
 <ellipse cx="96" cy="162" rx="24" ry="41" fill="${paint('light')}" transform="rotate(-17 96 162)"/>
 <path d="M127 140Q124 189 132 218T136 287Q142 258 137 220T127 140" fill="#ae5d43" opacity=".21"/>
 <ellipse cx="129" cy="229" rx="13" ry="84" fill="${paint('light')}" opacity=".6"/>
 <path d="M91 278Q118 286 134 307Q109 287 91 278" fill="#af6147" opacity=".48"/>
 <ellipse cx="127" cy="300" rx="6" ry="7" fill="${paint('shade')}"/>`)}
 <path d="M150 111V305" stroke="#914532" stroke-width="3" stroke-linecap="round" stroke-dasharray="3 7"/>
 <path fill="${paint('cloth')}" d="M74 313Q150 325 226 313L232 360H68Z"/>
 <path fill="none" stroke="#a5c9b8" stroke-width="3" d="M74 319Q150 331 226 319"/>
 <path fill="#31675d" opacity=".38" d="M73 329Q117 343 183 328Q101 349 69 341M227 333Q187 348 133 350Q204 349 229 344"/>`
 const head=`${both(`<path d="M119 46C107 37 110 68 119 69L125 59Z" fill="#cd825c" stroke="#a35e43"/>`)}
 <path d="M115 44C111 20 125 6 146 7C168 3 188 20 185 44C184 59 177 66 172 77L169 84Q151 79 131 84L127 75Q115 59 115 44" fill="${paint('hair')}"/>
 <path d="M121 42Q124 16 152 16M127 49Q137 25 166 23M139 51Q149 33 173 34" stroke="#946952" opacity=".38" stroke-width="2" stroke-linecap="round" fill="none"/>`
 const arrow=line?`<g stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${line}" stroke="#fff7e4" stroke-width="5"/><path d="${line}" stroke="#086355" stroke-width="2.8"/></g>`:''
 const circle=['upper','lower','loops'].includes(key)
 const hand=`<path d="M-11 34L-11 23C-11 15 -18 11 -18 -1L-20 -20C-20.5 -26 -15 -27 -14 -21L-11 -10L-13 -31C-13.5 -38 -7 -39 -6 -32L-4 -12L-5 -38C-5 -45 2 -45 2 -38L3 -12L4 -34C4 -41 11 -40 11 -33L11 -9Q11 -3 13 -2L19 -12C23 -18 28 -14 25 -8L18 7C16 13 10 16 10 23L11 34Q0 38 -11 34Z" fill="${paint('hand')}" stroke="#174e45" stroke-linejoin="round" stroke-width="1.9"/>
 <path d="M-10 8L-11 -9M-3 10L-4 -10M4 8L4 -9M7 12Q7 5 13 -2M-8 23Q0 25 7 22" stroke="#bb8769" opacity=".57" stroke-width="1.1" stroke-linecap="round" fill="none"/>
 <path d="M-18 -21l1 3M-10 -32l.3 4M-1.5 -39v4M7.5 -35v4M22 -11l-2 3" stroke="#fffdf1" stroke-width="3.4" stroke-linecap="round"/>`
 // Flex the finger pads while the palm stays in place.
 const knead=key==='gather'
 function flexFingers(){
   const open=hand.match(/d="([^"]+)"/)[1]
   const closed=open.replace('-20 -20C-20.5 -26 -15 -27 -14 -21','-19 -15C-19 -21 -14 -21 -13 -16')
     .replace('-13 -31C-13.5 -38 -7 -39 -6 -32','-12 -22C-12 -28 -7 -29 -6 -23')
     .replace('-5 -38C-5 -45 2 -45 2 -38','-5 -26C-5 -33 2 -33 2 -26')
     .replace('4 -34C4 -41 11 -40 11 -33','4 -23C4 -30 11 -30 11 -23')
   const outline=hand.split('/>')[0]
   return outline+`><animate attributeName="d" values="${open};${closed};${open};${open}" keyTimes="0;.35;.75;1" dur="6s" repeatCount="indefinite"/></path>`
 }
 function palm(right){
   const offset=right&&['wave','waterfall'].includes(key)?-duration/2:0
   // Reverse each arrow as its hand turns, including the initial still frame.
   const direction=key==='waterfall'?`<g transform="translate(119 219.5)"><g>
   <animateTransform attributeName="transform" type="rotate" calcMode="discrete" values="${right?'180;0':'0;180'}" keyTimes="0;0.5" dur="${duration}s" repeatCount="indefinite"/>
   <g transform="translate(-119 -219.5)">${arrow}</g></g></g>`:arrow
   const angle=key==='fan'?-32:knead?-17:5
   return `<g transform="${right?mirror:'translate(0 0)'}">${circle?'':direction}<g transform="translate(${x} ${y})"><g>
   ${path?`<animateMotion begin="${offset}s" dur="${duration}s" path="${path}" repeatCount="indefinite" calcMode="paced"/>`:''}
   ${key==='feather'?'<animate attributeName="opacity" values="1;1;.18;.18;1" keyTimes="0;.46;.5;.95;1" dur="8s" repeatCount="indefinite"/>':''}
   <g transform="rotate(${angle}) scale(.69)">${knead?flexFingers():hand}</g></g></g>${circle?arrow:''}</g>`
 }
 const hands=mini?'':palm(false)+palm(true)
 const zone=['lower','sweep','wave','loops'].includes(key)?'M118 242Q122 268 116 291':['glide','waterfall','feather'].includes(key)?'M104 144Q122 216 116 291':'M90 139Q116 146 117 186'
 const highlights=both(`<path d="${zone}" stroke="#14695d" stroke-width="38" stroke-linecap="round" opacity=".76" fill="none"/>`)
 return `<svg xmlns="http://www.w3.org/2000/svg" class="bodymap" viewBox="0 0 300 360" ${mini?'aria-hidden="true"':'role="img" aria-label="Back viewed from above, head at top. Keep clear of the dashed spine."'}>${defs}${arms}${torso}${head}${mini?highlights:hands}</svg>`
}
const hills = `<svg class="hills" aria-hidden="true" viewBox="0 0 480 240" preserveAspectRatio="xMaxYMax slice">
<circle cx="333" cy="108" r="66" fill="#ffcf8d"/>
<path fill="#aec8ad" d="M0 239Q114 106 209 130T480 90V240Z"/>
<path fill="#74a596" d="M0 240Q154 139 261 159T480 115V240Z"/>
<path fill="#427e71" d="M0 240Q90 155 248 190T480 150V240Z"/>
<path fill="#205b54" d="M130 240Q207 223 300 206T480 159V240Z"/>
<g stroke="#255e51" stroke-width="2" fill="none"><path d="M213 70q10-2 15 6 3-10 14-12M245 46q7 0 10 5 2-7 10-8"/></g>
</svg>`
