// Posterior view. Mirrored palms stay outside the dashed midline.
const motions = {
  settle: [121, 109, 'M0 0v0', ''],
  glide: [116, 202, 'M0 0 V-103 V0', 'M116 202V99m-6 8 6-8 6 8'],
  fan: [118, 108, 'M0 0 Q-8 -13 -30 -16 Q-8 -13 0 0','M118 108Q110 95 88 92l8-5m-8 5 5 8'],
  upper: [114,116,'M0 0a7 7 0 1 1 14 0a7 7 0 1 1 -14 0','M114 116a7 7 0 1 1 3 6l6 1m-6-1 1 6'],
  lower: [102,198,'M0 0a11 11 0 1 1 22 0a11 11 0 1 1 -22 0','M102 198a11 11 0 1 1 4 8l9 1m-9-1 2 8'],
  sweep: [113,209,'M0 0 V-39 V0','M113 209v-39m-6 8 6-8 6 8']
}
function art(key,mini=false){
 let [x,y,path,line]=motions[key]||motions.glide
 const half = flip => `<g transform="${flip?'translate(300 0) scale(-1 1)':''}">
 <path fill="#e8b491" stroke="#ab7157" stroke-width="1.4" d="M150 37H129 Q131 57 113 62 L72 73 Q51 79 49 108 L41 207 Q40 225 61 223 L76 137Q89 175 80 205L70 241H150"/>
 <path fill="#cf8b6a" opacity=".42" d="M76 103Q79 125 91 144Q83 183 90 202L76 233Q85 179 76 137L61 223L64 151Z"/>
 <path stroke="#b57658" stroke-width="1.4" fill="none" d="M76 109v28M78 86Q99 86 98 138Q88 133 83 119M91 212Q110 201 127 220M125 58Q131 75 140 80"/>
 </g>`
 const arrow=line?`<g stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${line}" stroke="#fff7e4" stroke-width="5"/><path d="${line}" stroke="#086355" stroke-width="2.8"/></g>`:''
 const hand=flip=>`<g transform="${flip?'translate(300 0) scale(-1 1)':''}">
 ${key==='upper'||key==='lower'?'':arrow}
 <g transform="translate(${x} ${y})"><g>
 <animateMotion dur="${key==='glide'?8:5}s" path="${path}" repeatCount="indefinite" calcMode="paced"/>
 <g transform="rotate(${key==='fan'?-41:9}) scale(.65)" fill="#fff7e4" stroke="#164f46" stroke-width="2">
 <path d="M-14 27L-13 17Q-20 10 -20 -2V-21a4 4 0 0 1 8 0v14v-22a4 4 0 0 1 8 0v21v-26a4 4 0 0 1 8 0v26v-21a4 4 0 0 1 8 0V0l6-10q8-7 8 2L18 10Q15 15 11 18L12 27Z"/>
 <path d="M-9 15Q0 18 8 15" fill="none"/></g></g></g>${key==='upper'||key==='lower'?arrow:''}</g>`
 return `<svg class="bodymap" viewBox="0 0 300 260" ${mini?'aria-hidden="true"':'role="img" aria-label="Back viewed from above, head at top. Keep clear of the dashed spine."'}>
 ${half(false)}${half(true)}<path d="M150 40V240" stroke="#e8b491" stroke-width="4"/>
 <ellipse cx="150" cy="32" rx="27" ry="30" fill="#604239"/><path d="M134 17q14-13 29-5" fill="none" stroke="#856154" stroke-width="4" stroke-linecap="round"/>
 <path d="M150 73V226" stroke="#984833" stroke-dasharray="4 5" stroke-width="3"/>
 <path d="M68 232Q150 242 232 232L237 260H63Z" fill="#488779"/>
 ${mini? [0,1].map(i=>`<rect x="${i?161:83}" y="${['lower','sweep'].includes(key)?169:81}" width="56" height="${['upper','fan','settle'].includes(key)?59:['lower','sweep'].includes(key)?54:139}" rx="26" fill="#14695d" opacity=".72"/>`).join(''):hand(false)+hand(true)}</svg>`
}
const hills = `<svg class="hills" aria-hidden="true" viewBox="0 0 480 240" preserveAspectRatio="xMaxYMax slice">
<circle cx="333" cy="108" r="66" fill="#ffcf8d"/>
<path fill="#aec8ad" d="M0 239Q114 106 209 130T480 90V240Z"/>
<path fill="#74a596" d="M0 240Q154 139 261 159T480 115V240Z"/>
<path fill="#427e71" d="M0 240Q90 155 248 190T480 150V240Z"/>
<path fill="#205b54" d="M130 240Q207 223 300 206T480 159V240Z"/>
<g stroke="#255e51" stroke-width="2" fill="none"><path d="M213 70q10-2 15 6 3-10 14-12M245 46q7 0 10 5 2-7 10-8"/></g>
</svg>`
