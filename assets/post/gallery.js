(() => {
 const article = document.querySelector('.mea-article')
 if (!article) return

 const images = [...article.querySelectorAll('img')].filter(img=>!img.closest('a,button,table,.emoji,.block-extra') && !img.classList.contains('emoji'))
 if(!images.length)return
 const dialog = document.createElement('dialog')
 dialog.className='viewer'
 dialog.setAttribute('aria-label','图片阅读')
 dialog.innerHTML='<div class="stage"><img alt=""></div><div class="caption" aria-live="polite"></div><footer><button aria-label="上一张">←</button><button aria-label="缩小">−</button><button title="切换原始尺寸与适应屏幕">100%</button><button aria-label="放大">＋</button><a target="_blank" rel="noopener">原图</a><button aria-label="下一张">→</button></footer><button class="dismiss" autofocus>关闭</button>'
 document.body.append(dialog)
 const stage=dialog.querySelector('.stage'), photo=stage.firstChild
 const [prev,minus,reset,plus,next,close]=dialog.querySelectorAll('button')
 const caption=dialog.querySelector('.caption')
 if(images.length===1)prev.hidden=next.hidden=true
 const fingers=new Map()
 let index,origin,fit,scale,x,y,lastTap=0,moved=false,serial=0
 const clamp=(v,n)=>Math.max(-n,Math.min(n,v))
 function paint(){
   x=clamp(x,Math.max(0,(photo.naturalWidth*scale-stage.clientWidth)/2))
   y=clamp(y,Math.max(0,(photo.naturalHeight*scale-stage.clientHeight)/2))
   photo.style.transform='translate(-50%,-50%) translate('+x+'px,'+y+'px) scale('+scale+')'
   reset.textContent=Math.round(scale*100)+'%'
 }
 function zoom(value,cx,cy){
   const rect=stage.getBoundingClientRect()
   const ox=cx==null?0:cx-rect.left-rect.width/2
   const oy=cy==null?0:cy-rect.top-rect.height/2
   const s=Math.max(fit,Math.min(6,value))
   x=ox-(ox-x)*s/scale
   y=oy-(oy-y)*s/scale
   scale=s
   paint()
 }
 function size(){
   if(!dialog.open||!photo.naturalWidth)return
   scale=fit=Math.min(1,(stage.clientWidth-22)/photo.naturalWidth,(stage.clientHeight-28)/photo.naturalHeight)
   x=y=0
   paint()
 }
 async function show(i,first=false){
   const request=++serial
   index=(i+images.length)%images.length
   const source=images[index]
   photo.hidden=true
   photo.src=dialog.querySelector('a').href=source.currentSrc || source.src
   photo.alt=source.alt
   caption.textContent='正在加载…'
   try{await photo.decode()}catch{if(request===serial)caption.textContent='加载失败，可查看原图或切换图片。';return}
   if(request!==serial||!dialog.open)return
   caption.textContent=(index+1)+' / '+images.length+'　'+(source.closest('figure')?.querySelector('figcaption')?.textContent || source.alt || '')
   photo.hidden=false
   size()
   if(first&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
     const r=source.getBoundingClientRect(),d=photo.getBoundingClientRect()
     const dx=r.left+r.width/2-d.left-d.width/2,dy=r.top+r.height/2-d.top-d.height/2
     photo.animate([{transform:'translate(-50%,-50%) translate('+dx+'px,'+dy+'px) scale('+r.width/photo.naturalWidth+')'},{transform:photo.style.transform}],{duration:220,easing:'ease-out'})
   }
 }
 images.forEach((img,i)=>{
   img.classList.add('zoom-image')
   img.tabIndex=0
   img.role='button'
   img.setAttribute('aria-label','放大查看 · '+img.alt)
   img.onclick=()=>{
     origin=img
     dialog.showModal()
     show(i,true)
   }
   img.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();img.click()}}
   img.onerror=()=>{
     img.hidden=true
     const retry=document.createElement('button')
     retry.textContent='图片加载失败 · 重试'
     img.after(retry)
     retry.onclick=()=>{retry.remove();img.hidden=false;img.src=img.getAttribute('src')}
   }
   if(img.complete&&!img.naturalWidth)img.onerror()
 })
 prev.onclick=()=>show(index-1)
 next.onclick=()=>show(index+1)
 plus.onclick=()=>zoom(scale*1.4)
 minus.onclick=()=>zoom(scale/1.4)
 reset.onclick=()=>zoom(scale>fit?fit:1)
 let closing=false
 close.onclick=async()=>{
   if(closing)return
   closing=true
   if(images[index]===origin&&!photo.hidden&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
     const r=origin.getBoundingClientRect(),s=stage.getBoundingClientRect()
     const dx=r.left+r.width/2-s.left-s.width/2,dy=r.top+r.height/2-s.top-s.height/2
     await photo.animate([{transform:photo.style.transform},{transform:'translate(-50%,-50%) translate('+dx+'px,'+dy+'px) scale('+r.width/photo.naturalWidth+')'}],{duration:170,easing:'ease-in-out'}).finished
   }
   dialog.close()
   closing=false
 }
 dialog.oncancel=e=>{e.preventDefault();close.click()}
 dialog.onclose=()=>{serial++;fingers.clear();origin.focus({preventScroll:true})}
 dialog.onkeydown=e=>{
   if(closing)return
   if(e.key==='ArrowLeft')prev.click()
   if(e.key==='ArrowRight')next.click()
   if(e.key==='+')plus.click()
   if(e.key==='-')minus.click()
 }
 window.addEventListener('resize',size)
 stage.onwheel=e=>{e.preventDefault();zoom(scale*Math.exp(-e.deltaY*.0015),e.clientX,e.clientY)}
 function points(){
   const [a,b=a]=fingers.values()
   return [(a.clientX+b.clientX)/2,(a.clientY+b.clientY)/2,Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)]
 }
 stage.onpointerdown=e=>{
   stage.setPointerCapture(e.pointerId)
   fingers.set(e.pointerId,e)
   moved=fingers.size>1
 }
 stage.onpointermove=e=>{
   if(!fingers.has(e.pointerId)||photo.hidden)return
   const [a,b,d]=points()
   fingers.set(e.pointerId,e)
   const [c,f,g]=points()
   if(c!==a||f!==b)moved=true
   x+=c-a;y+=f-b
   if(d&&g)zoom(scale*g/d,c,f)
   else paint()
 }
 stage.onpointerup=e=>{
   fingers.delete(e.pointerId)
   if(!moved&&!fingers.size){
     if(performance.now()-lastTap<330){zoom(scale>fit?fit:1,e.clientX,e.clientY);lastTap=0}
     else lastTap=performance.now()
   }
 }
 stage.onpointercancel=e=>fingers.delete(e.pointerId)
})()

