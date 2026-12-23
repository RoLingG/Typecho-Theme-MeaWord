(() => {
 const mode=(document.currentScript || document.querySelector('script[data-mea-turn]'))?.dataset.meaTurn || 'page'
 const home=mode==='home'
 const post=mode==='post'
 const root=document.documentElement
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const nav=window.navigation
 const PAPER_KEY='meaPaperTurn'
 const PAPER_TTL=5000
 const tabSelector='.header-menu a[href], .head_top .logo[href], #mea-drawer nav a[href], #right-canvas .menu a[href]'
 const linkSelector=home?'.home-entry h2 a[href]':(post?'.post-next-prev a[href]':'')
 const linkFor=url=>linkSelector?Array.from(document.querySelectorAll(linkSelector)).find(a=>a.href===url):null

 const normUrl=href=>{
   try{
     const u=new URL(href,location.href)
     return u.origin+u.pathname+u.search
   }catch{return ''}
 }

 // 5-frame stop-motion hand-drawn origami paper ball SVG.
 const PAPER_SVG=`<svg class="mea-paper-stage" viewBox="0 0 600 420" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <g class="sm-frame" data-f="1" stroke="var(--p-ink)" stroke-width="1.6" stroke-linejoin="round">
   <ellipse cx="300" cy="368" rx="210" ry="16" fill="var(--p-shadow)" stroke="none"/>
   <polygon points="122,68 470,62 518,116 510,312 454,352 138,354 88,302 92,114" fill="var(--p-lit)"/>
   <g stroke="var(--p-line)" stroke-width="3" stroke-linecap="round" opacity=".55">
    <line x1="252" y1="112" x2="348" y2="112"/>
    <line x1="158" y1="168" x2="404" y2="164"/>
    <line x1="158" y1="194" x2="432" y2="191" stroke-width="2"/>
    <line x1="158" y1="214" x2="366" y2="212" stroke-width="2"/>
    <line x1="158" y1="264" x2="390" y2="260"/>
    <line x1="158" y1="288" x2="418" y2="285" stroke-width="2"/>
   </g>
   <polygon points="122,68 158,128 92,114" fill="var(--p-deep)" opacity=".45" stroke="none"/>
   <polygon points="470,62 442,126 518,116" fill="var(--p-deep)" opacity=".45" stroke="none"/>
   <polygon points="510,312 444,296 454,352" fill="var(--p-deep)" opacity=".48" stroke="none"/>
   <polygon points="88,302 152,292 138,354" fill="var(--p-deep)" opacity=".48" stroke="none"/>
   <polygon points="122,68 152,118 92,114" fill="var(--p-shade)"/>
   <polygon points="470,62 448,118 518,116" fill="var(--p-back)"/>
   <polygon points="510,312 450,302 454,352" fill="var(--p-shade)"/>
   <polygon points="88,302 146,298 138,354" fill="var(--p-back)"/>
   <path d="M152,118 L272,188 L448,118" fill="none" stroke="var(--p-ink)" stroke-width="1" opacity=".32" stroke-dasharray="6 5"/>
   <path d="M146,298 L314,228 L450,302" fill="none" stroke="var(--p-ink)" stroke-width="1" opacity=".28" stroke-dasharray="6 5"/>
  </g>
  <g class="sm-frame" data-f="2" stroke="var(--p-ink)" stroke-width="1.7" stroke-linejoin="round">
   <ellipse cx="302" cy="348" rx="146" ry="15" fill="var(--p-shadow)" stroke="none"/>
   <polygon points="184,116 284,84 374,98 446,154 432,248 378,314 266,322 178,284 152,196" fill="var(--p-mid)"/>
   <polygon points="184,116 284,84 294,186 152,196" fill="var(--p-lit)"/>
   <polygon points="284,84 374,98 358,194 294,186" fill="var(--p-back)"/>
   <polygon points="374,98 446,154 432,248 358,194" fill="var(--p-shade)"/>
   <polygon points="152,196 294,186 266,322 178,284" fill="var(--p-shade)"/>
   <polygon points="294,186 358,194 378,314 266,322" fill="var(--p-deep)"/>
   <polygon points="358,194 432,248 378,314" fill="var(--p-mid)"/>
   <g stroke="var(--p-line)" stroke-width="2.5" stroke-linecap="round" opacity=".55">
    <line x1="202" y1="154" x2="264" y2="140"/>
    <line x1="208" y1="170" x2="256" y2="160" stroke-width="1.8"/>
    <line x1="306" y1="142" x2="352" y2="150"/>
    <line x1="214" y1="242" x2="262" y2="256" stroke-width="2"/>
   </g>
   <polyline points="184,116 294,186 374,98" fill="none" stroke="var(--p-lit)" stroke-width="1.5" opacity=".75"/>
  </g>
  <g class="sm-frame" data-f="3" stroke="var(--p-ink)" stroke-width="1.8" stroke-linejoin="round">
   <ellipse cx="300" cy="316" rx="84" ry="12" fill="var(--p-shadow)" stroke="none"/>
   <polygon points="236,162 288,128 348,142 384,190 374,254 328,292 264,290 222,250 218,198" fill="var(--p-mid)"/>
   <polygon points="236,162 288,128 294,202 218,198" fill="var(--p-lit)"/>
   <polygon points="288,128 348,142 332,198 294,202" fill="var(--p-back)"/>
   <polygon points="348,142 384,190 332,198" fill="var(--p-shade)"/>
   <polygon points="218,198 294,202 264,290 222,250" fill="var(--p-shade)"/>
   <polygon points="294,202 332,198 374,254 328,292 264,290" fill="var(--p-deep)"/>
   <polygon points="332,198 384,190 374,254" fill="var(--p-mid)"/>
   <polygon points="274,174 316,184 298,224 264,210" fill="var(--p-lit)"/>
   <polygon points="298,224 316,184 338,226" fill="var(--p-shade)"/>
   <line x1="252" y1="168" x2="274" y2="160" stroke="var(--p-line)" stroke-width="2" stroke-linecap="round" opacity=".6"/>
   <line x1="280" y1="196" x2="304" y2="201" stroke="var(--p-line)" stroke-width="1.8" stroke-linecap="round" opacity=".55"/>
  </g>
  <g class="sm-frame" data-f="4" stroke="var(--p-ink)" stroke-width="1.8" stroke-linejoin="round">
   <ellipse cx="300" cy="306" rx="54" ry="8" fill="var(--p-shadow)" opacity=".72" stroke="none"/>
   <g transform="translate(0,-18) rotate(-8 300 210)">
    <polygon points="256,174 294,150 336,162 356,198 344,240 306,260 264,250 246,214" fill="var(--p-mid)"/>
    <polygon points="256,174 294,150 302,198 246,214" fill="var(--p-lit)"/>
    <polygon points="294,150 336,162 326,204 302,198" fill="var(--p-back)"/>
    <polygon points="336,162 356,198 344,240 326,204" fill="var(--p-shade)"/>
    <polygon points="246,214 302,198 306,260 264,250" fill="var(--p-shade)"/>
    <polygon points="302,198 326,204 344,240 306,260" fill="var(--p-deep)"/>
    <polygon points="282,188 314,192 302,222" fill="var(--p-lit)"/>
   </g>
   <g stroke="var(--p-ink)" stroke-width="1.7" stroke-linecap="round" opacity=".65">
    <line x1="234" y1="158" x2="220" y2="146"/>
    <line x1="364" y1="152" x2="378" y2="140"/>
    <line x1="370" y1="226" x2="386" y2="232"/>
   </g>
  </g>
  <g class="sm-frame" data-f="5" stroke="var(--p-ink)" stroke-width="1.7" stroke-linejoin="round">
   <ellipse cx="300" cy="304" rx="28" ry="5" fill="var(--p-shadow)" opacity=".42" stroke="none"/>
   <g transform="translate(300 162) rotate(14) scale(.62) translate(-300 -205)">
    <polygon points="256,174 294,150 336,162 356,198 344,240 306,260 264,250 246,214" fill="var(--p-mid)"/>
    <polygon points="256,174 294,150 302,198 246,214" fill="var(--p-lit)"/>
    <polygon points="294,150 336,162 326,204 302,198" fill="var(--p-back)"/>
    <polygon points="336,162 356,198 344,240 326,204" fill="var(--p-shade)"/>
    <polygon points="246,214 302,198 306,260 264,250" fill="var(--p-deep)"/>
    <polygon points="302,198 326,204 344,240 306,260" fill="var(--p-deep)"/>
   </g>
  </g>
 </svg>`

 // Check pending unfold flag (set inline in <head> or read directly when loaded sync).
 let pendingPaper=false
 let activePaper=false
 if(!reduced.matches){
   if(root.dataset.meaPaper==='unfold'){
     pendingPaper=true
     activePaper=true
   }else{
     try{
       const raw=sessionStorage.getItem(PAPER_KEY)
       if(raw){
         const data=JSON.parse(raw)
         const navType=performance.getEntriesByType?.('navigation')?.[0]?.type
         if(data && Date.now()-data.t<PAPER_TTL && navType!=='reload'){
           pendingPaper=true
           activePaper=true
           root.dataset.meaPaper='unfold'
         }
         sessionStorage.removeItem(PAPER_KEY)
       }
     }catch{}
   }
 }

 let paperTimers=[]
 let paperOverlay=null
 let paperRun=0
 let paperLeaving=false
 let pendingDest=''

 const paperBox=()=>document.querySelector('.post-box') || document.querySelector('.missing-page .error-sheet') || document.querySelector('.mk-stage')

 function schedulePaper(fn,ms){
   const id=setTimeout(fn,ms)
   paperTimers.push(id)
   return id
 }

 function clearPaperTimers(){
   while(paperTimers.length)clearTimeout(paperTimers.pop())
 }

 function mountOverlay(box){
   if(!paperOverlay){
     paperOverlay=document.createElement('div')
     paperOverlay.className='mea-paper-overlay'
     paperOverlay.setAttribute('aria-hidden','true')
     paperOverlay.innerHTML=PAPER_SVG
     document.body.append(paperOverlay)
   }
   const rect=box.getBoundingClientRect()
   const topBound=Math.max(rect.top,96)
   const visH=Math.min(rect.height,Math.max(300,innerHeight-topBound-40))
   const cy=Math.max(210,Math.min(innerHeight-150,topBound+visH*0.44))
   paperOverlay.style.paddingTop=Math.max(36,Math.round(cy-210))+'px'
   const frames=[...paperOverlay.querySelectorAll('.sm-frame')]
   return n=>frames.forEach(f=>f.classList.toggle('show',Number(f.dataset.f)===n))
 }

 function clearPaper(){
   clearPaperTimers()
   paperRun++
   paperLeaving=false
   activePaper=false
   pendingDest=''
   delete root.dataset.meaPaper
   if(paperOverlay){
     paperOverlay.remove()
     paperOverlay=null
   }
   const box=paperBox()
   if(box){
     box.style.removeProperty('opacity')
     box.style.removeProperty('transform')
     box.style.removeProperty('transform-origin')
     box.style.removeProperty('transition')
   }
   const scene=document.querySelector('#mea-scene')
   if(scene){
     scene.style.removeProperty('opacity')
     scene.style.removeProperty('transform')
     scene.style.removeProperty('transition')
   }
 }

 function runSequence(runId,showFrame,steps,done){
   let i=0
   const next=()=>{
     if(runId!==paperRun)return
     if(i>=steps.length){done();return}
     const [frame,hold]=steps[i++]
     showFrame(frame)
     schedulePaper(next,hold)
   }
   next()
 }

 function paperOrigin(box){
   const rect=box.getBoundingClientRect()
   const visTop=Math.max(0,-rect.top)
   const visH=Math.min(rect.height-visTop,innerHeight)
   const y=Math.max(120,Math.min(Math.max(120,Math.round(rect.height-80)),Math.round(visTop+Math.max(visH,220)*0.42)))
   return `50% ${y}px`
 }

 function runUnfold(){
   const box=paperBox()
   if(!box || reduced.matches){
     clearPaper()
     return
   }
   const runId=++paperRun
   const showFrame=mountOverlay(box)
   const scene=document.querySelector('#mea-scene')
   box.style.transition='none'
   box.style.opacity='0'
   box.style.transformOrigin=paperOrigin(box)
   box.style.transform='scale(.95)'
   paperOverlay.classList.add('active')
   runSequence(runId,showFrame,[[5,48],[4,66],[3,80],[2,76],[1,78]],()=>{
     if(runId!==paperRun)return
     paperOverlay.classList.remove('active')
     void box.offsetWidth
     box.style.transition='transform 200ms cubic-bezier(.22,.82,.26,1), opacity 120ms ease-out'
     box.style.opacity='1'
     box.style.transform='none'
     if(scene){
       scene.style.transition='opacity .32s ease-out, transform .36s cubic-bezier(.22,.72,.24,1)'
       scene.style.opacity='1'
       scene.style.transform='none'
     }
     schedulePaper(()=>{
       if(runId===paperRun)clearPaper()
     },240)
   })
   schedulePaper(()=>{
     if(runId===paperRun)clearPaper()
   },1400)
 }

 function startCrumple(link){
   const dest=link.href
   // If already crumpling out, seamlessly retarget the destination to the latest click.
   if(paperLeaving){
     pendingDest=dest
     try{sessionStorage.setItem(PAPER_KEY,JSON.stringify({t:Date.now(),to:normUrl(dest)}))}catch{}
     return
   }
   const box=paperBox()
   pendingDest=dest
   try{sessionStorage.setItem(PAPER_KEY,JSON.stringify({t:Date.now(),to:normUrl(dest)}))}catch{}
   if(!box || reduced.matches){
     location.assign(dest)
     return
   }
   const openSheet=link.closest('dialog[open]')
   if(openSheet){
     openSheet.classList.remove('active')
     openSheet.close?.()
   }
   clearPaperTimers()
   const runId=++paperRun
   paperLeaving=true
   activePaper=true
   root.dataset.meaPaper='crumple'
   const showFrame=mountOverlay(box)

   box.style.transformOrigin=paperOrigin(box)
   box.style.transition='transform 70ms ease-in, opacity 60ms ease-in'
   box.style.transform='scale(.93)'
   box.style.opacity='0'

   schedulePaper(()=>{
     if(runId!==paperRun)return
     paperOverlay.classList.add('active')
     runSequence(runId,showFrame,[[1,72],[2,70],[3,78],[4,66],[5,52]],()=>{
       if(runId!==paperRun)return
       paperOverlay.classList.remove('active')
       location.assign(pendingDest || dest)
     })
   },60)

   // Fallback recovery if navigation is cancelled or stays on the same document.
   schedulePaper(()=>{
     if(paperLeaving && runId===paperRun)clearPaper()
   },2600)
 }

 if(pendingPaper){
   const kick=()=>{
     if(!pendingPaper)return
     pendingPaper=false
     runUnfold()
   }
   if(document.readyState==='loading'){
     document.addEventListener('DOMContentLoaded',kick,{once:true})
   }else{
     kick()
   }
   schedulePaper(()=>{
     if(root.dataset.meaPaper==='unfold')clearPaper()
   },2000)
 }

 let pressed,reset
 function release(){
   clearTimeout(reset)
   pressed?.classList.remove('entering')
   pressed=null
 }
 function remember(e){
   if(e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button!==0)return
   const tab=e.target.closest(tabSelector)
   if(tab && tab.origin===location.origin && !tab.hasAttribute('download') && (!tab.target || tab.target==='_self')){
     const sameDoc=normUrl(tab.href)===normUrl(location.href)
     if(!sameDoc && !reduced.matches){
       e.preventDefault()
       startCrumple(tab)
       return
     }
   }
   if(!linkSelector)return
   const link=e.target.closest(linkSelector)
   if(!link || link.origin!==location.origin || link.hasAttribute('download') ||
      (link.target && link.target!=='_self'))return

   if(post){
     if(!nav?.updateCurrentEntry)return
     const step={
       href:link.href.split('#')[0],next:!!link.closest('.post-next'),
       top:link.getBoundingClientRect().top,keyboard:e.detail===0,
       fixed:document.querySelector('.headbox')?.classList.contains('fixednav')
     }
     nav.updateCurrentEntry({state:{...nav.currentEntry.getState(),meaStep:step}})
     return
   }
   release()
   pressed=link
   pressed.classList.add('entering')
   reset=setTimeout(release,1500)
   const state={
     href:link.href, top:link.closest('h2').getBoundingClientRect().top,
     fixed:document.querySelector('.headbox')?.classList.contains('fixednav'),
     keyboard:e.detail===0
   }
   // Keep the anchor on this list entry, including the URL maintained by infinite scroll.
   history.scrollRestoration='manual'
   history.replaceState({...history.state,meaReturn:state},'')
   if(nav?.updateCurrentEntry){
     nav.updateCurrentEntry({state:{...nav.currentEntry.getState(),meaPost:link.href}})
   }
 }
 function restore(){
   if(!home)return
   const state=history.state?.meaReturn
   if(!state)return
   const from=nav?.activation?.from?.url
   if(from && from.split('#')[0]!==state.href)return
   const link=linkFor(state.href)
   if(!link)return
   root.classList.add('mea-restoring')
   const header=document.querySelector('.headbox')
   const heading=link.closest('h2')
   const destination=()=>scrollY+heading.getBoundingClientRect().top-state.top
   header?.classList.toggle('fixednav',state.fixed)
   // After a cold return to page N, earlier batches are no longer in the DOM.
   if(state.fixed && destination()<=900)header?.classList.remove('fixednav')
   const y=destination()
   if(Math.abs(scrollY-y)>1)scrollTo({top:y,behavior:'instant'})
   if(state.keyboard && document.activeElement!==link)link.focus({preventScroll:true})
   requestAnimationFrame(()=>root.classList.remove('mea-restoring'))
 }
 document.addEventListener('click',remember)
 addEventListener('keydown',e=>{
   if(e.key==='Escape'){
     release()
     if(paperLeaving)clearPaper()
   }
 })
 addEventListener('pageshow',e=>{
   release()
   if(e.persisted){
     clearPaper()
   }
   if(home && (e.persisted || performance.getEntriesByType('navigation')[0]?.type==='back_forward')){
     restore()
     // Browsers may restore a document scroll offset after pageshow.
     requestAnimationFrame(()=>{
       restore()
       history.scrollRestoration='auto'
     })
   }
 })
 // Keep snapshot geometry fixed. Native group keyframes otherwise resize both
 // boxes on every frame, even when only the line count changed.
 function moveSnapshots(){
   for(const animation of document.getAnimations()){
     const effect=animation.effect
     const group=effect?.pseudoElement
     if(group!=='::view-transition-group(turn-title)' && group!=='::view-transition-group(turn-letter)')continue
     const [start,end]=effect.getKeyframes()
     if(!start?.transform || !end?.transform || !end.width)continue
     const w=parseFloat(start.width),h=parseFloat(start.height)
     const width=parseFloat(end.width),height=parseFloat(end.height)
     if(!(w>0&&width>0&&h>0&&height>0))continue
     const matrix=new DOMMatrix(start.transform)
     // The group scales about its centre. Keep the top left of each line fixed.
     const scale=w/width
     matrix.translateSelf(-w/2,-h/2)
     matrix.scaleSelf(scale)
     matrix.translateSelf(width/2,height/2)
     matrix.e+=(w-width)/2
     matrix.f+=(h-height)/2
     effect.setKeyframes([
       {transform:matrix.toString(),easing:start.easing},
       {transform:end.transform}
     ])
   }
 }

 // Read the clicked link's history entry on both sides of the navigation.
 // The destination need not have a reciprocal link.
 function adjacent(event,other,vt){
   if(!post || !nav || !other?.url)return false
   const arrival=event.type==='pagereveal'
   const activation=arrival?nav.activation:event.activation
   const back=activation?.navigationType==='traverse' &&
     activation.entry.index<activation.from.index
   const atLink=arrival===back
   const step=(atLink?nav.currentEntry:other)?.getState?.()?.meaStep
   if(!step || step.href!==(atLink?other.url:location.href).split('#')[0])return false
   const el=atLink?linkFor(step.href):document.querySelector('.post_head_title h1')
   if(!el)return false
   if(arrival && back){
     document.querySelector('.headbox')?.classList.toggle('fixednav',step.fixed)
     const delta=el.getBoundingClientRect().top-step.top
     if(Math.abs(delta)>1)scrollBy({top:delta,behavior:'instant'})
     if(step.keyboard)el.focus({preventScroll:true})
   }
   if(!vt || reduced.matches)return false
   root.dataset.meaStep=step.next!==back?'next':'prev'
   root.classList.add('mea-turning')
   const rect=el.getBoundingClientRect()
   if(rect.bottom>0 && rect.top<innerHeight)
     el.style.viewTransitionName=atLink?'step-link':'step-heading'
   const cleanup=()=>{
     delete root.dataset.meaStep
     root.classList.remove('mea-turning')
     el.style.removeProperty('view-transition-name')
   }
   vt.finished.then(cleanup,cleanup)
   return true
 }
 function pair(event,other){
   const vt=event.viewTransition
   vt?.ready.catch(()=>{})
   if(activePaper || root.dataset.meaPaper){
     vt?.skipTransition()
     return
   }
   if(post && adjacent(event,other,vt))return
   if(!vt || (!home && !post))return
   const arrival=event.type==='pagereveal'
   const link=home && other?.url ? linkFor(other.url.split('#')[0]) : null
   const entry=home ? link?.closest('.home-entry') : document.querySelector('.post_head_title')
   // Match the actual permalink, without assumptions about Typecho's route format.
   const matches=home ? !!link : other?.getState?.()?.meaPost===location.href.split('#')[0]
   if(reduced.matches){vt.skipTransition();return}
   if(!matches || !entry)return
   const heading=entry.querySelector(home?'h2':'h1')
   const full=heading.querySelector('.title-full')
   const title=full && getComputedStyle(full).visibility==='visible' &&
     Number(getComputedStyle(full).opacity)>.65 ? full : heading
   const rect=!home && arrival ? null : title.getBoundingClientRect()
   if(rect && (rect.bottom<=0 || rect.top>=innerHeight)){
     vt.skipTransition()
     return
   }
   const letter=entry.querySelector('.post_beici')
   root.classList.add('mea-turning')
   title.style.viewTransitionName='turn-title'
   if(letter)letter.style.viewTransitionName='turn-letter'
   if(arrival && window.DOMMatrix && document.getAnimations)vt.ready.then(moveSnapshots,()=>{})
   const cleanup=()=>{
     root.classList.remove('mea-turning')
     title.style.removeProperty('view-transition-name')
     letter?.style.removeProperty('view-transition-name')
     release()
   }
   vt.finished.then(cleanup,cleanup)
 }
 addEventListener('pageswap',e=>pair(e,e.activation?.entry))
 addEventListener('pagereveal',e=>{
   if(home && nav?.activation?.navigationType==='traverse')restore()
   pair(e,nav?.activation?.from)
 })
})()
