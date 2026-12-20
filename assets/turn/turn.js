(() => {
 const home=document.currentScript.dataset.meaTurn==='home'
 const root=document.documentElement
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const nav=window.navigation
 const linkSelector=home?'.home-entry h2 a[href]':'.post-next-prev a[href]'
 const linkFor=url=>Array.from(document.querySelectorAll(linkSelector)).find(a=>a.href===url)
 let pressed,reset
 function release(){
   clearTimeout(reset)
   pressed?.classList.remove('entering')
   pressed=null
 }
 function remember(e){
   const link=e.target.closest(linkSelector)
   if(!link || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey ||
      e.button!==0 || link.origin!==location.origin || link.hasAttribute('download') ||
      (link.target && link.target!=='_self'))return

   if(!home){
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
 if(home){
   addEventListener('keydown',e=>{if(e.key==='Escape')release()})
   addEventListener('pageshow',e=>{
     release()
     if(e.persisted || performance.getEntriesByType('navigation')[0]?.type==='back_forward'){
       restore()
       // Browsers may restore a document scroll offset after pageshow.
       requestAnimationFrame(()=>{
         restore()
         history.scrollRestoration='auto'
       })
     }
   })
 }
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
   if(!nav || !other?.url)return false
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
   if(!home && adjacent(event,other,vt))return
   if(!vt)return
   const arrival=event.type==='pagereveal'
   const link=home && other?.url ? linkFor(other.url.split('#')[0]) : null
   const entry=home ? link?.closest('.home-entry') : document.querySelector('.post_head_title')
   // Match the actual permalink, without assumptions about Typecho's route format.
   const matches=home ? !!link : other?.getState?.()?.meaPost===location.href.split('#')[0]
   if(reduced.matches || !matches || !entry){
     vt.skipTransition()
     return
   }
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
