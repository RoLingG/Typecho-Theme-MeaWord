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
 back.setAttribute('aria-label','返回顶部')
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
 const reduce = matchMedia('(prefers-reduced-motion: reduce)')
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
   back.style.setProperty('--read',progress*100+'%')
   back.title='返回顶部 · 已读 '+Math.round(progress*100)+'%'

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
 function cancel(){cancelAnimationFrame(move);landing?.cancel()}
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
