(() => {
 const article = document.querySelector('.mea-article')
 if (!article) return
 const root=document.documentElement
 const $=s=>document.querySelector(s)
 const estimate=document.createElement('span')
 $('.post_head_title .post_loop_info').append(estimate)
 const prose = article.cloneNode(true)
 prose.querySelectorAll('pre,.snippet,details,.table-bar').forEach(el=>el.remove())
 const count = prose.textContent.match(/[\u3400-\u9fff]|[a-z0-9]+/gi)?.length || 0
 const lines = article.querySelectorAll('.source-line').length
 estimate.textContent = '约 '+Math.max(1,Math.ceil(count/400+lines/35))+' 分钟阅读'
 const back = $('.scrollToTopBtn')
 const reduce = matchMedia('(prefers-reduced-motion: reduce)')
 let kalClipRect=null, kalWaterline=null, kalFlight=0
 if (back) {
   back.setAttribute('aria-label','返回顶部')
   back.classList.add('mea-kal-top')
   back.innerHTML = `<svg class="kal-svg" viewBox="0 0 112 118" width="112" height="118" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
     <clipPath id="kal-fill-clip"><rect id="kal-clip-rect" x="0" y="109" width="112" height="0"/></clipPath>
     <clipPath id="kal-body-mask"><g transform="translate(68 58) scale(-0.9 0.9) translate(-165 -54)">
      <path d="M152 90V103Q152 109 157 109Q162 109 162 103V90Z M167 90V103Q167 109 172 109Q177 109 177 103V90Z"/>
      <path d="M153 66Q144 78 146 89Q147 93 152 94H176Q181 93 182 89Q183 78 174 66Z"/>
      <path d="M150 71Q139 76 138 86Q138 92 143 92Q148 92 149 85Z"/>
      <path d="M154 69L156 66C140 65 131 58 132 46Q133 36 140 31C141 21 143 11 148 11Q153 10 160 19Q165 5 171 10Q178 15 185 25C195 28 201 41 197 51Q193 62 174 65L176 69Z"/>
     </g></clipPath>
    </defs>
    <ellipse class="kal-ground" cx="68" cy="109" rx="20" ry="3.8" fill="var(--kal-shadow)"/>
    <g class="kal-steam" fill="#ffffff" stroke="var(--kal-steam-stroke)" stroke-width="1.6" stroke-linejoin="round">
     <circle cx="28" cy="24" r="5.2"/><circle cx="36" cy="17" r="3.8"/><circle cx="20" cy="18" r="2.8"/>
    </g>
    <circle cx="22" cy="12" r="3.4" fill="var(--kal-metal)" stroke="#26362b" stroke-width="1.8"/>
    <line class="kal-cord" x1="22" y1="15.5" x2="36.5" y2="60" stroke="var(--kal-rope)" stroke-width="2.3" stroke-linecap="round"/>
    <g class="kal-handle" transform="translate(36.5 60) rotate(-18)">
     <path d="M0 0L-8.2 14Q-9.2 16.6 -5.8 16.6H5.8Q9.2 16.6 8.2 14Z" fill="none" stroke="#26362b" stroke-width="4.5" stroke-linejoin="round"/>
     <path d="M0 0L-8.2 14Q-9.2 16.6 -5.8 16.6H5.8Q9.2 16.6 8.2 14Z" fill="none" stroke="#d9b27a" stroke-width="2" stroke-linejoin="round"/>
    </g>
    <g class="kal-body">
     <g transform="translate(68 58) scale(-0.9 0.9) translate(-165 -54)" fill="var(--kal-unfill)" stroke="var(--kal-ink-dim)" stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round">
      <path d="M152 90V103Q152 109 157 109Q162 109 162 103V90Z M167 90V103Q167 109 172 109Q177 109 177 103V90Z"/>
      <path d="M153 66Q144 78 146 89Q147 93 152 94H176Q181 93 182 89Q183 78 174 66Z"/>
      <path d="M155 69L158 93L171 93L170 68Z" fill="var(--kal-vest-dim)"/>
      <path d="M149 71Q139 76 138 86Q138 92 143 92Q147.5 92 148.5 85"/>
      <path class="kal-pull-sleeve" d="M175 72Q185 73 194 72Q200 72.5 200 77.5Q199.5 82.5 193 82.5Q184 82.5 177 82"/>
      <g class="kal-head">
       <path d="M154 69L156 66C140 65 131 58 132 46Q133 36 140 31C141 21 143 11 148 11Q153 10 160 19Q165 5 171 10Q178 15 185 25C195 28 201 41 197 51Q193 62 174 65L176 69Z"/>
       <path d="M160 19L164 25M171 59h1.3" fill="none"/>
       <g class="kal-eyes-calm">
        <g class="kal-eye-iris" fill="var(--kal-eye-dim)"><path d="M154 49Q154 56 159 55Q163 55 162 48ZM179 48Q179 55 183 54Q187 54 187 47Z"/></g>
        <path d="M152 48.5l11.5-.5m14.5 0 11-1" fill="none"/>
       </g>
       <g class="kal-eyes-effort" fill="none" stroke="var(--kal-ink-dim)" stroke-width="2.4"><path d="M153 48.5l8 2.8-8 2.5M188 47.5l-8 2.8 8 2.5"/></g>
      </g>
      <path d="M151 68Q163 70 176 67Q181 67 179 72Q162 76 150 73Q147 72 151 68Z" fill="var(--kal-choker-dim)"/>
     </g>
     <g clip-path="url(#kal-fill-clip)">
      <g transform="translate(68 58) scale(-0.9 0.9) translate(-165 -54)" fill="var(--bs-main)" stroke="#26362b" stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round">
       <path d="M152 90V103Q152 109 157 109Q162 109 162 103V90Z M167 90V103Q167 109 172 109Q177 109 177 103V90Z"/>
       <path d="M153 66Q144 78 146 89Q147 93 152 94H176Q181 93 182 89Q183 78 174 66Z"/>
       <path d="M155 69L158 93L171 93L170 68Z" fill="var(--kal-vest-fill)"/>
       <path d="M149 71Q139 76 138 86Q138 92 143 92Q147.5 92 148.5 85"/>
       <path class="kal-pull-sleeve" d="M175 72Q185 73 194 72Q200 72.5 200 77.5Q199.5 82.5 193 82.5Q184 82.5 177 82"/>
       <g class="kal-head">
        <path d="M154 69L156 66C140 65 131 58 132 46Q133 36 140 31C141 21 143 11 148 11Q153 10 160 19Q165 5 171 10Q178 15 185 25C195 28 201 41 197 51Q193 62 174 65L176 69Z"/>
        <path d="M160 19L164 25M171 59h1.3" fill="none"/>
        <g class="kal-eyes-calm">
         <g class="kal-eye-iris" fill="#f5fae6"><path d="M154 49Q154 56 159 55Q163 55 162 48ZM179 48Q179 55 183 54Q187 54 187 47Z"/></g>
         <path d="M152 48.5l11.5-.5m14.5 0 11-1" fill="none"/>
        </g>
        <g class="kal-eyes-effort" fill="none" stroke="#26362b" stroke-width="2.4"><path d="M153 48.5l8 2.8-8 2.5M188 47.5l-8 2.8 8 2.5"/></g>
       </g>
       <path d="M151 68Q163 70 176 67Q181 67 179 72Q162 76 150 73Q147 72 151 68Z" fill="#323734"/>
      </g>
     </g>
     <g clip-path="url(#kal-body-mask)"><line id="kal-waterline" x1="30" y1="109" x2="108" y2="109" stroke="#ffffff" stroke-opacity="0" stroke-width="1.6"/></g>
    </g>
   </svg>`
   kalClipRect = back.querySelector('#kal-clip-rect')
   kalWaterline = back.querySelector('#kal-waterline')
   const cord = back.querySelector('.kal-cord')
   const handle = back.querySelector('.kal-handle')
   const sleeves = [...back.querySelectorAll('.kal-pull-sleeve')]
   let pullAnim=0, launchTimer=0, pulling=false, currentPull=0, suppressClick=false, dragStartY=0, pointerId=null
   const easeOutCubic = t => 1 - Math.pow(1 - t, 3)
   const easeOutBack = t => 1 + 3.4 * Math.pow(t - 1, 3) + 2.4 * Math.pow(t - 1, 2)
   const setPull = dy => {
     currentPull = dy
     const ringX = 36.5, ringY = 60 + dy
     const deg = -Math.atan2(ringX - 22, ringY - 15.5) * 180 / Math.PI
     const ldy = dy / 0.9
     const sleeveD = `M175 72Q185 ${(73 + ldy * 0.45).toFixed(1)} 194 ${(72 + ldy).toFixed(1)}Q200 ${(72.5 + ldy).toFixed(1)} 200 ${(77.5 + ldy).toFixed(1)}Q199.5 ${(82.5 + ldy).toFixed(1)} 193 ${(82.5 + ldy).toFixed(1)}Q184 ${(82.5 + ldy * 0.45).toFixed(1)} 177 82`
     cord?.setAttribute('x2', String(ringX))
     cord?.setAttribute('y2', ringY.toFixed(1))
     handle?.setAttribute('transform', `translate(${ringX} ${ringY.toFixed(1)}) rotate(${deg.toFixed(1)})`)
     sleeves.forEach(p => p.setAttribute('d', sleeveD))
   }
   const animatePullTo = (target, duration, easing, done) => {
     cancelAnimationFrame(pullAnim)
     const from = currentPull, t0 = performance.now()
     const step = now => {
       const t = Math.min(1, (now - t0) / duration)
       setPull(from + (target - from) * easing(t))
       if (t < 1) pullAnim = requestAnimationFrame(step)
       else { pullAnim = 0; done?.() }
     }
     pullAnim = requestAnimationFrame(step)
   }
   const springToTop = () => {
     cancelAnimationFrame(kalFlight)
     if (reduce.matches) { window.scrollTo({ top: 0, behavior: 'instant' }); return }
     const startY = window.scrollY
     if (startY <= 0) return
     const duration = Math.min(680, Math.max(400, startY * 0.13)), t0 = performance.now()
     const easeOutExpo = t => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t))
     const step = now => {
       const t = Math.min(1, (now - t0) / duration)
       window.scrollTo({ top: Math.round(startY * (1 - easeOutExpo(t))), behavior: 'instant' })
       if (t < 1) kalFlight = requestAnimationFrame(step)
       else kalFlight = 0
     }
     kalFlight = requestAnimationFrame(step)
   }
   const triggerPull = (alreadyPulled = false) => {
     if (pulling) return
     clearTimeout(launchTimer)
     if (reduce.matches) { springToTop(); return }
     pulling = true
     const fire = () => {
       back.classList.remove('is-pulling', 'is-dragging')
       back.classList.add('is-launching')
       animatePullTo(0, 420, easeOutBack)
       springToTop()
       launchTimer = setTimeout(() => { back.classList.remove('is-launching'); pulling = false }, 540)
     }
     if (alreadyPulled) fire()
     else { back.classList.add('is-pulling'); animatePullTo(13, 175, easeOutCubic, fire) }
   }
   back.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && !pulling && !back.classList.contains('is-dragging') && !reduce.matches) animatePullTo(3.5, 160, easeOutCubic) })
   back.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' && !pulling && !back.classList.contains('is-dragging') && !reduce.matches) animatePullTo(0, 200, easeOutCubic) })
   back.addEventListener('click', e => {
     e.preventDefault(); e.stopImmediatePropagation()
     if (suppressClick) { suppressClick = false; return }
     if (!e.detail) $('.headbox .logo')?.focus({ preventScroll: true })
     triggerPull(false)
   }, true)
   back.addEventListener('pointerdown', e => {
     if (e.button !== 0 || pulling || reduce.matches) return
     pointerId = e.pointerId; dragStartY = e.clientY
     try { back.setPointerCapture(pointerId) } catch {}
   })
   back.addEventListener('pointermove', e => {
     if (e.pointerId !== pointerId) return
     const dy = e.clientY - dragStartY
     if (dy > 3) { cancelAnimationFrame(pullAnim); back.classList.add('is-dragging'); setPull(Math.min(18, dy * 0.45)) }
   })
   const endDrag = e => {
     if (e.pointerId !== pointerId) return
     try { back.releasePointerCapture(pointerId) } catch {}
     pointerId = null
     if (!back.classList.contains('is-dragging')) return
     suppressClick = true
     const enough = currentPull >= 9
     back.classList.remove('is-dragging')
     if (enough) triggerPull(true)
     else animatePullTo(0, 260, easeOutBack)
   }
   back.addEventListener('pointerup', endDrag)
   back.addEventListener('pointercancel', endDrag)
 }
 const toc = $('.reader-toc')
 const headings = [...article.querySelectorAll('h1,h2,h3,h4')]
 headings.forEach((h,i)=>{
   if(h.id && document.getElementById(h.id)===h)return
   let id='toc-heading-'+i
   while(document.getElementById(id))id+='-section'
   h.id=id
 })
 const toggle = document.createElement('button')
 toggle.className = 'toc-open'
 toggle.innerHTML = '<i class="bi bi-list-ul" aria-hidden="true"></i> <span>目录</span>'
 toc.id = 'reader-toc'
 toggle.setAttribute('aria-controls',toc.id)
 toc.before(toggle)
 const rail = document.createElement('button')
 rail.className='toc-rail'
 rail.setAttribute('aria-label','展开文章目录')
 rail.setAttribute('aria-controls','toc-paper')
 const panel=document.createElement('div')
 panel.id='toc-paper'
 panel.className='toc-paper'
 toc.append(rail,panel)
 const title = document.createElement('strong')
 title.textContent='文章目录'
 const counter=document.createElement('small')
 title.append(counter)
 panel.append(title)
 const list = document.createElement('div')
 list.className='toc-items'
 panel.append(list)
 const links = headings.map(h=>{
   const a = document.createElement('a')
   a.href = '#'+h.id
   a.textContent = h.textContent
   a.style.setProperty('--level',Number(h.tagName[1])-1)
   const tick=document.createElement('i')
   tick.style.setProperty('--level',Number(h.tagName[1])-1)
   rail.append(tick)
   list.append(a)
   return a
 })
 const wideScreen = matchMedia('(min-width: 1380px) and (hover:hover)')
 const banner = $('.nei_top')
 const header = $('.headbox')
 function positionRail(){
   if(!wideScreen.matches || !links.length)return
   const bottom = Math.max(header?.offsetHeight || 0, banner?.getBoundingClientRect().bottom || 0)
   toc.style.setProperty('--banner-bottom',Math.ceil(bottom)+'px')
 }
 let open=false, active=-1, leaveTimer
 rail.style.setProperty('--ticks',links.length)
 function reveal(){
   const link=links[active]
   if(!link || !list.clientHeight) return
   const y=link.offsetTop
   if(list.contains(document.activeElement)&&document.activeElement!==link)return
   if(y<list.scrollTop || y+link.offsetHeight>list.scrollTop+list.clientHeight)
     list.scrollTop=y-list.clientHeight*.36
 }
 function setOpen(value){
   clearTimeout(leaveTimer)
   open=value
   toc.classList.toggle('opened',open)
   toggle.querySelector('span').textContent=open?'收起':'目录'
   toggle.setAttribute('aria-expanded',open)
   rail.setAttribute('aria-expanded',open)
   rail.setAttribute('aria-label',open?'文章目录，定位当前章节':'展开文章目录')
   panel.inert = !open
   if(open) reveal()
 }
 function layout(){
   root.dataset.toc = wideScreen.matches ? 'lines' : 'bookmark'
   toggle.hidden = !links.length || root.dataset.toc!=='bookmark'
   rail.hidden=root.dataset.toc!=='lines'
   toc.hidden = !links.length
   positionRail()
   setOpen(false)
   reveal()
 }
 wideScreen.addEventListener('change',layout)
 layout()
 function focusCurrent(){
   setOpen(true)
   links[active]?.focus({preventScroll:true})
 }
 toggle.onclick=()=>open?setOpen(false):focusCurrent()
 rail.onclick=focusCurrent
 toc.onpointerenter=e=>{
   if(root.dataset.toc==='lines' && e.pointerType!=='touch')setOpen(true)
 }
 toc.onpointerleave=()=>{
   if(root.dataset.toc!=='lines')return
   leaveTimer=setTimeout(()=>{
     if(!toc.matches(':hover') && !toc.querySelector(':focus-visible'))setOpen(false)
   },130)
 }
 toc.onfocusin=e=>{
   if(e.target!==rail||rail.matches(':focus-visible'))setOpen(true)
 }
 toc.onkeydown=e=>{
   if(!['ArrowUp','ArrowDown','Home','End'].includes(e.key))return
   e.preventDefault()
   const i=links.indexOf(document.activeElement)
   const to=e.key==='Home'?0:e.key==='End'?links.length-1:i<0?active:i+(e.key==='ArrowDown'?1:-1)
   setOpen(true)
   links[Math.min(links.length-1,Math.max(0,to))]?.focus()
 }
 document.addEventListener('focusin',e=>{if(open&&!toc.contains(e.target)&&e.target!==toggle)setOpen(false)})
 document.addEventListener('pointerdown',e=>{if(!toc.contains(e.target)&&!toggle.contains(e.target))setOpen(false)})
 document.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&open){
     if(!toggle.hidden)toggle.focus({preventScroll:true})
     else if(!rail.hidden&&toc.contains(document.activeElement))rail.focus({preventScroll:true})
     setOpen(false)
   }
 })
 window.addEventListener('blur',()=>setOpen(false))
 window.addEventListener('pageshow',()=>{setOpen(false);queue()})
 let frame=0
 function read(){
   frame=0
   positionRail()
   const r=article.getBoundingClientRect()
   const progress=Math.min(1,Math.max(0,(200-r.top)/Math.max(1,r.height-innerHeight+200)))
   if (back) {
     back.style.setProperty('--read',progress*100+'%')
     back.title='返回顶部 · 已读 '+Math.round(progress*100)+'%'
     if (kalClipRect) {
       const h = +(95 * progress).toFixed(2)
       const topY = +(109 - h).toFixed(2)
       kalClipRect.setAttribute('y', String(topY))
       kalClipRect.setAttribute('height', String(h))
       if (kalWaterline) {
         kalWaterline.setAttribute('y1', String(topY))
         kalWaterline.setAttribute('y2', String(topY))
         kalWaterline.setAttribute('stroke-opacity', progress > 0.04 && progress < 0.97 ? '0.65' : '0')
       }
     }
   }

   let next=0
   headings.forEach((h,i)=>{if(h.getBoundingClientRect().top<=201)next=i})
   if(progress>=1)next=headings.length-1
   if(active!==next){
     links[active]?.removeAttribute('aria-current')
     rail.children[active]?.classList.remove('current')
     active=next
     links[active]?.setAttribute('aria-current','location')
     rail.children[active]?.classList.add('current')
     rail.style.setProperty('--cursor',(active+.5)*100/links.length+'%')
     counter.textContent=String(active+1).padStart(2,'0')+' / '+links.length
     reveal()
   }
 }
 function queue(){if(!frame)frame=requestAnimationFrame(read)}
 addEventListener('scroll',queue,{passive:true})
 addEventListener('resize',queue)
 const observer=new ResizeObserver(queue)
 for(const el of [article,banner,header])if(el)observer.observe(el)
 read()
 let move=0
 let landing
 function cancel(e){
   cancelAnimationFrame(move); landing?.cancel()
   if (!e || e.type !== 'pointerdown' || !back?.contains(e.target)) { cancelAnimationFrame(kalFlight); kalFlight = 0 }
 }
 for(const type of ['wheel','touchstart','pointerdown','keydown','popstate'])addEventListener(type,cancel,{passive:true})
 function go(target){
   cancel()
   const from=scrollY
   const start=performance.now()
   function step(now){
     const t=reduce.matches?1:Math.min(1,Math.max(0,(now-start)/420))
     const fraction=t<.5?4*t*t*t:1-(-2*t+2)**3/2
     const delta=scrollY+target.getBoundingClientRect().top-200-from
     scrollTo({top:from+delta*fraction,behavior:'instant'})
     if(t<1)move=requestAnimationFrame(step)
     else if(!reduce.matches&&target.matches('h1,h2,h3,h4')){
       landing=target.animate([{color:'var(--tone)',backgroundColor:'var(--wash)'},{backgroundColor:'transparent'}],{duration:650,easing:'ease-out'})
     }
   }
   move=requestAnimationFrame(step)
 }
 function bind(a){
   if(!/^https?:$/.test(a.protocol)||a.hasAttribute('download'))return
   if(a.origin!==location.origin){a.target='_blank';a.rel='noopener noreferrer';return}
   a.removeAttribute('target')
   if(a.pathname!==location.pathname||a.search!==location.search||!a.hash)return
   a.addEventListener('click',e=>{
     if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
     let id
     try { id=decodeURIComponent(a.hash.slice(1)) } catch { return }
     const target=document.getElementById(id)
     if(!target)return
     e.preventDefault()
     if(location.hash!==a.hash)history.pushState(null,'',a.hash)
     target.tabIndex=-1
     target.focus({preventScroll:true})
     setOpen(false)
     go(target)
   })
 }
 ;[...links,...article.querySelectorAll('a[href]')].forEach(bind)
})()
