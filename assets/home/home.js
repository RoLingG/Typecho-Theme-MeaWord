(() => {
const list=document.querySelector('.post-loop .post_loop')
if(!list)return

let activeTitle
function closeTitle(){
 if(!activeTitle)return
 // 收起时保留展开方向，避免向下展开的标题突然跳回上方。
 activeTitle.classList.remove('expanded')
 activeTitle.querySelector('button').setAttribute('aria-expanded','false')
 activeTitle=null
}
function prepareTitle(heading,i){
 const link=heading.querySelector('a')
 link.removeAttribute('title')
 link.setAttribute('aria-label',link.textContent)
 const summary=document.createElement('span')
 summary.className='title-short'
 summary.textContent=link.textContent
 const full=document.createElement('span')
 full.className='title-full'
 full.id='full-title-'+i
 const text=document.createElement('span')
 text.textContent=summary.textContent
 full.append(text)
 full.setAttribute('aria-hidden','true')
 link.replaceChildren(summary,full)
 const toggle=document.createElement('button')
 toggle.type='button'
 toggle.className='title-toggle'
 toggle.setAttribute('aria-label','完整标题')
 toggle.setAttribute('aria-expanded','false')
 toggle.setAttribute('aria-controls',full.id)
 heading.append(toggle)
 const measure=()=>{
  heading.classList.remove('truncated')
  heading.classList.toggle('truncated',summary.scrollWidth>summary.clientWidth+1||summary.scrollHeight>summary.clientHeight+1)
 }
 measure()
 if(window.ResizeObserver)new ResizeObserver(measure).observe(heading)
 else window.addEventListener('resize',measure)
 function open(){
  if(!heading.classList.contains('truncated')||activeTitle===heading)return
  closeTitle()
  activeTitle=heading
  const available=Math.min(heading.getBoundingClientRect().top-100,100)
  const below=text.getBoundingClientRect().height-heading.offsetHeight>available
  heading.classList.toggle('below',below)
  if(below){
   const extra=full.getBoundingClientRect().height-heading.getBoundingClientRect().height
   heading.parentElement.style.setProperty('--extra',Math.max(0,extra)+'px')
  }
  heading.classList.add('expanded')
  toggle.setAttribute('aria-expanded','true')
 }
 link.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')open()})
 heading.addEventListener('pointerleave',e=>{
  if(e.pointerType==='mouse'&&activeTitle===heading&&!link.matches(':focus-visible'))closeTitle()
 })
 link.addEventListener('focus',()=>{if(link.matches(':focus-visible'))open()})
 heading.addEventListener('focusout',e=>{
  if(activeTitle===heading&&!heading.contains(e.relatedTarget))closeTitle()
 })
 toggle.onclick=()=>activeTitle===heading?closeTitle():open()
}
document.addEventListener('pointerdown',e=>{if(activeTitle&&!activeTitle.contains(e.target))closeTitle()})
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeTitle()})
window.addEventListener('resize',closeTitle)
window.addEventListener('blur',closeTitle)
function fit(word){
 const face=word.parentElement
 if(!face.clientWidth)return
 const max=face.clientWidth*.18
 const min=face.clientWidth<115?10:12
 let size=Math.round(max)
 word.textContent=word.dataset.full
 const overflow=()=>word.scrollHeight>word.clientHeight+1||word.scrollWidth>word.clientWidth+1
 word.style.fontSize=size+'px'
 while(size>min&&overflow())word.style.fontSize=--size+'px'
 if(overflow()){
  const chars=Array.from(word.dataset.full)
  let lo=0,hi=chars.length
  while(lo<hi){
   const mid=Math.ceil((lo+hi)/2)
   word.textContent=chars.slice(0,mid).join('')+'…'
   if(overflow())hi=mid-1
   else lo=mid
  }
  word.textContent=chars.slice(0,lo).join('')+'…'
 }
}

let sequence=0
function prepareEntry(row){
 if(!row.matches('.home-entry')||row.querySelector('.title-short'))return
 const heading=row.querySelector('h2')
 if(!heading?.querySelector('a'))return
 prepareTitle(heading,++sequence)
 const word=row.querySelector('.label-art .word')
 if(!word)return
 word.dataset.full=word.textContent
 fit(word)
 if(window.ResizeObserver)new ResizeObserver(()=>fit(word)).observe(word.closest('.label-art'))
 else window.addEventListener('resize',()=>fit(word))
}

for(const row of list.children)prepareEntry(row)
// 无限滚动追加的条目与首屏共用同一套交互。
new MutationObserver(records=>{
 for(const record of records){
  for(const node of record.addedNodes)if(node.nodeType===1)prepareEntry(node)
 }
}).observe(list,{childList:true})
})()
