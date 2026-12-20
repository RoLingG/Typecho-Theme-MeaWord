(() => {
 const $=s=>document.querySelector(s);
 const finder=$('#mea-finder'),drawer=$('#mea-drawer'),input=$('#mea-keyword'),hits=$('#mea-hits');
 const find=$('#mea-find'),browse=$('#mea-browse'),erase=$('#mea-erase');
 if(!finder || !finder.showModal || !window.fetch) return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const header=$('.headbox'), menu=$('.header-menu');
 const results=finder.querySelector('.results'), status=finder.querySelector('[role=status]');
 const more=finder.querySelector('.more'), form=finder.querySelector('form');
 for(const button of [find,browse]){
   button.removeAttribute('data-bs-toggle');
   button.removeAttribute('data-bs-target');
   button.setAttribute('aria-controls',button===find?finder.id:drawer.id);
   button.setAttribute('aria-expanded','false');
 }
 for(const link of menu.querySelectorAll('li > a')){
   const copy=link.cloneNode(true);
   if(link.closest('.current-menu-item'))copy.setAttribute('aria-current','page');
   drawer.querySelector('nav').append(copy);
 }
 // Fold long, user-configured menus before they collide with the logo.
 function fit(){
   header.classList.remove('compact');
   if(innerWidth<=992)return;
   const logo=header.querySelector('.logo'),name=logo.querySelector('b');
   if(logo.scrollWidth>logo.clientWidth || (name && name.scrollWidth>name.clientWidth) ||
       menu.getBoundingClientRect().left-logo.getBoundingClientRect().right<12)header.classList.add('compact');
 }
 fit();
 document.fonts?.ready.then(fit);
 let selected=-1;
 function choose(index,scroll=false){
   const links=hits.querySelectorAll('a');
   if(!links.length)return;
   selected=(index+links.length)%links.length;
   links.forEach((a,i)=>a.classList.toggle('chosen',i===selected));
   if(scroll)links[selected].scrollIntoView({block:'nearest',behavior:'instant'});
 }
 function highlight(node,text,word){
   const pos=text.toLowerCase().indexOf(word);
   if(!word||pos<0){node.textContent=text;return}
   const mark=document.createElement('mark');
   mark.textContent=text.slice(pos,pos+word.length);
   node.append(text.slice(0,pos),mark,text.slice(pos+word.length));
 }
 let request, timer, page=1, waiting=false, sizing;
 function cancel(){
   clearTimeout(timer);
   request?.abort();
   request=null;
   waiting=false;
 }
 function filter(delay=0){
   cancel();
   const word=input.value.trim();
   erase.hidden=!input.value;
   page=1;
   selected=-1;
   hits.inert=true;
   hits.querySelector('.chosen')?.classList.remove('chosen');
   more.hidden=true;
   results.scrollTop=0;
   status.textContent='正在搜索…';
   waiting=true;
   timer=setTimeout(()=>load(word),delay);
 }
 async function load(word){
   const controller=request=new AbortController();
   waiting=true;
   more.hidden=true;
   const url=new URL(form.action);
   url.searchParams.set('mea_search',word);
   url.searchParams.set('mea_page',page);
   const timeout=setTimeout(()=>controller.abort(),9000);
   try{
     const response=await fetch(url,{mode:'same-origin',signal:controller.signal});
     if(!response.ok)throw Error();
     const data=await response.json();
     if(request!==controller||input.value.trim()!==word||!finder.open)return;
     const before=results.offsetHeight;
     sizing?.cancel();
     if(page===1)hits.replaceChildren();
     hits.inert=false;
     for(const item of data.items){
       const a=document.createElement('a');
       a.href=item.url;
       if(!/^https?:$/.test(a.protocol))continue;
       const name=document.createElement('strong'),snippet=document.createElement('small');
       highlight(name,item.title,word.toLowerCase());
       highlight(snippet,[item.category,item.summary].filter(Boolean).join('  ·  '),word.toLowerCase());
       a.append(name,snippet);
       a.addEventListener('pointermove',()=>choose([...hits.children].indexOf(a)));
       hits.append(a);
     }
     const count=hits.childElementCount;
     status.textContent=word?(data.more?'已显示 ':'找到 ')+count+' 篇':'最近文章';
     if(!count){
       const p=document.createElement('p');
       p.textContent=word?'没有匹配的文章，试试更短的关键词。':'还没有公开文章。';
       hits.append(p);
     }else if(word && page===1)choose(0);
     more.textContent='加载更多';
     more.hidden=!data.more;
     const after=results.offsetHeight;
     if(!reduced.matches && results.animate && before!==after){
       sizing=results.animate([{height:before+'px'},{height:after+'px'}],
         {duration:230,easing:'cubic-bezier(.22,.7,.24,1)'});
     }
     page++;
   }catch{
     if(request!==controller||!finder.open)return;
     status.textContent='搜索暂时不可用';
     if(page===1)hits.replaceChildren();
     hits.inert=false;
     more.textContent='重试';
     more.hidden=false;
   }finally{
     clearTimeout(timeout);
     if(request===controller)waiting=false;
   }
 }
 more.onclick=()=>{if(!waiting)load(input.value.trim())};
 form.onsubmit=e=>e.preventDefault();
 let opened=null;
 function dismiss(immediate=false){
   const sheet=opened;
   if(!sheet)return;
   cancel();
   sheet.classList.remove('active');
   const button=sheet===finder?find:browse;
   if(sheet===finder)button.classList.add('collapsed');
   button.setAttribute('aria-expanded','false');
   const finish=()=>{
     if(opened!==sheet||sheet.classList.contains('active'))return;
     sheet.close();
     opened=null;
     if(!immediate)button.focus({preventScroll:true});
   };
   if(immediate||reduced.matches)finish();
   else Promise.allSettled(sheet.getAnimations().map(a=>a.finished)).then(finish);
 }
 function show(sheet){
   if(opened&&opened!==sheet)dismiss(true);
   opened=sheet;
   if(sheet===finder){filter()}
   const button=sheet===finder?find:browse;
   if(sheet===finder)button.classList.remove('collapsed');
   button.setAttribute('aria-expanded','true');
   if(!sheet.open)sheet.showModal();
   void sheet.offsetWidth;
   sheet.classList.add('active');
   if(sheet===finder){input.focus({preventScroll:true});input.select()}
 }
 for(const sheet of [finder,drawer]){
   sheet.querySelector('.dismiss').onclick=()=>dismiss();
   sheet.oncancel=e=>{e.preventDefault();dismiss()};
   sheet.addEventListener('click',e=>{
     if(e.target!==sheet)return;
     const box=sheet.getBoundingClientRect();
     if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)dismiss();
   });
 }
 find.onclick=()=>show(finder);
 browse.onclick=()=>show(drawer);
 erase.onclick=()=>{input.value='';filter();input.focus()};
 input.oninput=e=>{if(!e.isComposing)filter(160)};
 input.addEventListener('compositionend',()=>filter(160));
 document.addEventListener('keydown',e=>{
   if(document.querySelector('dialog[open]:not(.nav-sheet)'))return;
   if(e.isComposing||e.ctrlKey||e.metaKey||e.altKey)return;
   if(e.key==='/'&&!e.target.closest('input,textarea,[contenteditable]')&&opened!==drawer){
     e.preventDefault();show(finder);return;
   }
   if(e.target!==input||hits.inert)return;
   if(e.key==='ArrowDown'||e.key==='ArrowUp'){
     e.preventDefault();
     choose(selected<0?(e.key==='ArrowDown'?0:-1):selected+(e.key==='ArrowDown'?1:-1),true);
   }else if(e.key==='Enter'){
     e.preventDefault();
     hits.querySelector('a.chosen')?.click();
   }
 });
 addEventListener('resize',()=>{
   fit();
   if(opened===drawer&&innerWidth>992&&!header.classList.contains('compact'))dismiss(true);
 });
 addEventListener('pagehide',()=>dismiss(true));
})();
