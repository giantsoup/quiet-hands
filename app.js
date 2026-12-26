const moves = {
 settle:['Resting palms','Rest both palms lightly on soft tissue between the shoulder blades and spine.','Ask if the touch feels comfortable. Keep your wrists relaxed and let your hands stay still.','A quiet start gives you time to agree on pressure before adding movement.','Leaning on your partner or resting on the shoulder blades.'],
 glide:['Long glides','Slide up both sides of the back. Return with a featherlight touch.','Start above the waist, staying on soft muscle. Stop below the shoulders. If your hands drag, shorten the stroke or use a little familiar lotion.','A broad stroke spreads pressure and helps you find a comfortable range.','Crossing the spine, sliding onto ribs or pushing through a tender spot.'],
 fan:['Shoulder fans','Sweep gently out toward the shoulders, then float back.','Start beside the upper spine. Follow the soft slope toward each shoulder. Stop before the bony tip.','Following the shoulder contour lets you cover a wider area with very little force.','Pressing into the neck or hooking fingers under a shoulder blade.'],
 upper:['Upper circles','Trace small, slow circles on soft muscle beside the upper spine.','Use flat palms. Keep circles small enough to stay between the spine and the inner edge of each shoulder blade. Use still touch if space is limited.','Small circles let you vary the direction of touch without digging into one spot.','Using thumbs or trying to work out a knot.'],
 lower:['Lower circles','Make small, light circles just above the waistband, beside the spine.','Keep your palms on soft muscle between the lowest ribs and pelvis. Make the circles smaller if you feel bone.','This keeps the movement local and lets your partner guide how much touch feels good.','Pushing into the sides of the waist, ribs or hip bones.'],
 sweep:['Short glides','Glide up from the waistband a short distance. Soften on the return.','Keep both hands parallel to the spine. Turn back before the ribs. Shorten the path to fit the space.','A short stroke gives you control over pressure in the small area above the pelvis.','Rocking your weight forward or arching your partner’s lower back.']
}
const routines=[
 ['Quick reset','A little of both','glide','settle glide fan lower sweep'],
 ['Upper back','Shoulders & upper back','upper','settle fan upper fan upper settle upper fan upper settle'],
 ['Lower back','Just above the waist','lower','sweep lower sweep lower sweep lower sweep lower sweep lower'],
 ['Full back','Upper & lower together','glide','settle glide fan upper fan upper settle fan upper glide sweep lower sweep lower sweep lower sweep lower glide settle']
].map(([name,desc,zone,steps])=>({name,desc,zone,steps:steps.split(' ')}))
const main=document.querySelector('main')
const btn=(label,fn,cls='')=>`<button class="${cls}" onclick="${fn}">${label}</button>`
function visit(view,index){
 const current=history.state
 if(current?.view!==view||current.index!==index) history.pushState({view,index},'')
}
function page(content){
 main.innerHTML=content
 const heading=main.querySelector('h1')
 document.title=heading.textContent+' · Quiet Hands'
 main.tabIndex=-1
 main.focus({preventScroll:true})
 window.scrollTo(0,0)
 main.querySelector('.active')?.setAttribute('aria-current','page')
 main.querySelectorAll('a').forEach(a=>{a.target='_blank';a.rel='noopener'})
 if(matchMedia('(prefers-reduced-motion: reduce)').matches) document.querySelectorAll('.bodymap').forEach(s=>s.pauseAnimations())
}
function nav(tab){
 return `<header><div class="brand"><i>❧</i> Quiet Hands</div><nav>${['Sessions','Learn','Safety'].map((t,i)=>btn(t,'home('+i+')',tab===i?'active':'')).join('')}</nav></header>`
}
function home(tab=0){
 visit('home',tab)
 page(nav(tab)+[sessions,learn,safety][tab]())
}
function sessions(){
 return `<section class="hero">${hills}<div><small>Partner massage</small><h1>Take it slow.</h1><p>Six gentle strokes.<br>Learn at your pace.</p>${btn('Start learning &nbsp; →','lesson(0)','primary')}</div></section>
 <div class="row"><h2>Choose a session</h2><span>Silent guides</span></div><div class="grid">${routines.map((r,i)=>btn(`<span class="thumb">${art(r.zone,true)}</span><span><small>${r.steps.length} min</small><strong>${r.name}</strong><span>${r.desc}</span></span><b>›</b>`,'setup('+i+')','card')).join('')}</div>
 <p class="foot">All sessions use light touch, face down on a bed. Setup is untimed.</p>`
}
function learn(){
 return `<h1>Learn the strokes</h1><p>Practice one movement at a time. The drawings show direction, not exact anatomy or required speed. Head at the top, dashed line down the spine.</p>
 ${btn('Read setup & safety first →','home(2)','link')}
 <div class="grid">${Object.entries(moves).map(([k,m],i)=>btn(`<span class="thumb">${art(k,true)}</span><span><small>Lesson 0${i+1}</small><strong>${m[0]}</strong></span><b>›</b>`,'lesson('+i+')','card')).join('')}</div>${videos()}`
}
function videos(){
 return `<article><h2>Watch real hands</h2><p><a href="https://www.youtube.com/watch?v=W5abVKH7ZlQ&amp;t=11s" target="_blank" rel="noopener">WebMD · Back massage ↗</a> — Watch 0:11–0:21 for gliding alongside the spine. Stop before the body-weight technique.</p><p><a href="https://www.youtube.com/watch?v=2Y9znxQ8IiI" target="_blank" rel="noopener">Children’s Hospital of Philadelphia · Caregiver massage ↗</a> — Pediatric demonstration for context on gentle touch. Skip tools and other body regions.</p></article>`
}
function lesson(i){
 visit('lesson',i)
 const key=Object.keys(moves)[i],m=moves[key]
 page(nav(1)+btn('‹ All lessons','home(1)','link')+`<div class="split"><div class="demo">${art(key)}${key==='settle'?'<span class="still">Still touch · No movement</span>':btn(matchMedia('(prefers-reduced-motion: reduce)').matches?'Play motion':'Pause motion','toggleArt()','link')}</div>
 <article><small>Lesson ${i+1} of 6</small><h1>${m[0]}</h1><p class="cue">${m[1]}</p><p>${m[2]}</p><h3>Why this move</h3><p>${m[3]}</p><h3>Avoid</h3><p>${m[4]}</p>
 ${i===5?btn('Choose a session →','home()','primary'):btn('Next lesson →','lesson('+(i+1)+')','primary')}</article></div>${videos()}`)
}
function toggleArt(){
 const s=document.querySelector('.bodymap')
 if(s.animationsPaused())s.unpauseAnimations();else s.pauseAnimations()
 document.querySelector('.demo button').textContent=s.animationsPaused()?'Play motion':'Pause motion'
}
const position=`<h3>Settle face down</h3><p>Keep nose and mouth completely clear and neck comfortable. Try a thin pillow under the hips and lower abdomen if it eases back strain. Remove it if worse. Never bury the face in bedding. If breathing or positioning feels awkward, skip this session.</p>
<h3>Get close without leaning</h3><p>Work from beside the bed with relaxed shoulders. Move around the bed if needed. Use one hand at a time if reaching across is uncomfortable. Keep the other hand off the spine.</p>`
const stopText=`<p>Agree on a stop signal. Use light, flat palms on soft muscle only. Avoid the dashed spine, neck, bones, ribs and flanks. Stop for discomfort, tingling, spreading pain, dizziness or trouble breathing.</p>`
function safety(){
 return `<article class="reading"><h1>Before you begin</h1><p>For consenting adults with familiar, mild muscle tension. These routines offer comfort. They cannot diagnose pain or correct spinal alignment.</p>
 <h3>When to skip massage</h3><p>Seek emergency help for chest pain, trouble breathing, new bladder or bowel changes, numbness around the groin, sudden weakness or pain after a serious accident. Seek urgent care for fever with back pain or rapidly worsening pain.</p>
 <p>Get medical advice first for unexplained or persistent upper back pain, recent injury or surgery, fragile bones, clotting problems, blood thinners, cancer or reduced sensation. Avoid broken, infected, inflamed or bruised skin.</p>
 ${position}<h3>Check in often</h3>${stopText}<p>Ask “Is this still comfortable?” at each change. No elbows, knuckles, deep pressure, cracking or forced stretches. If soreness persists or pain returns repeatedly, seek assessment.</p>
 <h2>Evidence & limits</h2><p>Massage can offer short-term relief for some people. Effects vary. The minute-long blocks are pacing aids, not a medical dose. Shorten or skip any step. The illustrations are simplified teaching aids.</p>
 <ul><li><a href="https://www.mayoclinic.org/diseases-conditions/back-pain/in-depth/sleeping-positions/art-20546852">Mayo Clinic · Pillow support when lying down</a></li><li><a href="https://streaming.mdanderson.org/transcript/vod_back_mass_tx.html">MD Anderson · Gentle caregiver strokes</a> (side-lying example)</li>
 <li><a href="https://www.nccih.nih.gov/health/massage-therapy-what-you-need-to-know">NIH · Massage research and risks</a></li>
 <li><a href="https://www.nhs.uk/conditions/back-pain/">NHS · Back pain warning signs</a></li>
 <li><a href="https://pubmed.ncbi.nlm.nih.gov/21727288/">Cherkin et al. · Low-back pain trial</a></li>
 <li><a href="https://www.nice.org.uk/guidance/ng59/chapter/Recommendations">NICE · Manual therapy alongside exercise</a></li></ul>${btn('Explore lessons →','home(1)','primary')}</article>`
}
function setupSafety(i){
 visit('safety',i)
 const back=btn('‹ Return to '+routines[i].name,'setup('+i+')','link return')
 page(back+safety()+back)
}
function setup(i){
 visit('setup',i)
 let r=routines[i]
 page(btn('‹ Sessions','home()','link')+`<article class="reading"><small>${r.steps.length} minutes · Untimed setup</small><h1>${r.name}</h1>
 <details><summary>Preview the sequence</summary><ol>${r.steps.map(k=>'<li>'+moves[k][0]+' · 1 min</li>').join('')}</ol></details>
 ${position}<h3>Check comfort & consent</h3>${stopText}
 ${btn('Read safety & when to skip →','setupSafety('+i+')','link')}
 <p>Each move changes automatically after one minute. Keep this page visible. If the screen locks, the session pauses when the browser reports it’s hidden.</p>
 <label><input type="checkbox" onchange="document.querySelector('#start').disabled=!this.checked"> We’ve checked safety, breathing and comfort.</label>
 <button class="primary" id="start" disabled onclick="start(${i})">Start session →</button></article>`)
}
let run=null, timer, wake
async function screenOn(){
 try{
 const lock=await navigator.wakeLock.request('screen')
 if(!run||run.paused||wake&&!wake.released)await lock.release()
 else wake=lock
 }catch{}
}
function screenOff(){wake?.release().catch(()=>{});wake=null}
function start(i){
 if(run||!document.querySelector('input:checked'))return
 visit('guide',i)
 run={r:routines[i],index:0,elapsed:0,last:performance.now(),paused:false}
 screenOn()
 draw()
 timer=setInterval(tick,125)
}
const clock=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0')
function draw(){
 const focused=Array.from(main.querySelectorAll('.controls button')).indexOf(document.activeElement)
 const {r,index,paused}=run,k=r.steps[index],m=moves[k],next=r.steps[index+1]
 page(`<div class="player"><div class="row"><small>${r.name} · ${index+1}/${r.steps.length}</small>${btn('End','endSession()','link')}</div>
 <div class="meter"><div></div></div><div class="stage"><div class="demo">${art(k)}</div>
 <div class="info"><div id="time"></div><small id="left"></small><h1 aria-live="polite">${m[0]}</h1><p class="cue">${m[1]}</p><p class="hint">Light touch · Stay off the spine · Stop if painful</p></div></div>
 <div class="next">Up next &nbsp; <strong>${next?moves[next][0]:'Finish & check in'}</strong></div>
 <div class="controls">${btn('↺ Repeat','jump(0)')}${btn(paused?'Resume':'Pause','pausePlay()','primary')}${btn(next?'Skip →':'Finish','jump(1)')}</div></div>`)
 if(focused>=0) main.querySelectorAll('.controls button')[focused].focus({preventScroll:true})
 if(paused) document.querySelector('svg').pauseAnimations()
 paint()
}
function paint(){
 let {r,index,elapsed,paused}=run,remaining=Math.ceil((60000-elapsed)/1000)
 document.querySelector('#time').textContent=clock(remaining)
 document.querySelector('#left').textContent=(paused?'Paused · ':'')+clock((r.steps.length-index-1)*60+remaining)+' total left'
 document.querySelector('.meter div').style.width=(index+elapsed/60000)/r.steps.length*100+'%'
 document.querySelector('.next').classList.toggle('soon',remaining<=5&&!paused)
}
function tick(){
 if(!run||run.paused)return
 const now=performance.now(),delta=now-run.last
 run.last=now
 if(delta>3000){pausePlay(true);return}
 run.elapsed+=delta
 if(run.elapsed>=60000){
 run.elapsed-=60000
 if(++run.index>=run.r.steps.length)return finish()
 draw()
 }else paint()
}
function jump(n){
 if((run.index+=n)>=run.r.steps.length)return finish()
 run.last=performance.now()
 run.elapsed=0
 draw()
}
function pausePlay(interrupted=false){
 const svg=main.querySelector('.bodymap')
 const now=performance.now()
 if(!run.paused){
   if(!interrupted)run.elapsed=Math.min(59999,run.elapsed+now-run.last)
   svg.pauseAnimations()
   screenOff()
 }else{
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches)svg.unpauseAnimations()
   run.last=now
 }
 run.paused=!run.paused
 if(!run.paused)screenOn()
 main.querySelector('.controls .primary').textContent=run.paused?'Resume':'Pause'
 paint()
}
function endSession(){
 const resume=!run.paused
 if(resume)pausePlay()
 if(confirm('End this session?')){cleanup();history.replaceState({view:'home',index:0},'');home()}
 else if(resume&&!document.hidden)pausePlay()
}
function cleanup(){clearInterval(timer);run=null;screenOff()}
function finish(){
 cleanup()
 history.replaceState({view:'home',index:0},'')
 page(`<article class="reading"><small>End of guide</small><h1>Take a moment.</h1><p class="cue">Lift your hands slowly. Ask how the back feels before your partner sits up.</p><p>If a stroke felt uncomfortable, leave it out next time. Check again tomorrow for soreness.</p>${btn('Back to sessions','home()','primary')}</article>`)
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&run&&!run.paused)pausePlay(true)})
window.addEventListener('pagehide',()=>{if(run&&!run.paused)pausePlay(true)})
function restore({view,index}={}){
 if(view==='lesson')lesson(index)
 else if(view==='safety')setupSafety(index)
 else if(view==='setup'||view==='guide'){
   history.replaceState({view:'setup',index},'')
   setup(index)
 }else home(index||0)
}
window.addEventListener('popstate',event=>{
 if(run){
   if(!run.paused)pausePlay(true)
   if(!confirm('Leave this session?')){
     visit('guide',routines.indexOf(run.r))
     return
   }
   cleanup()
 }
 restore(event.state||{})
})
if(!history.state)history.replaceState({view:'home',index:0},'')
restore(history.state)
