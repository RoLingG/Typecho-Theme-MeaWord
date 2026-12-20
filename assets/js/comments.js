(() => {
 const panel=document.querySelector('#comments.post-comment');
 if(!panel)return;
 const $=s=>panel.querySelector(s);
 panel.addEventListener('error',e=>{
   if(e.target.matches('.portrait img'))e.target.hidden=true;
 },true);
 panel.querySelectorAll('.portrait img').forEach(img=>{
   if(img.complete&&!img.naturalWidth)img.hidden=true;
 });
 const form=$('#comment-form');
 if(!form)return;
 const field=$('#textarea'), list=$('#threads'), slot=$('#compose-slot');
 const drafts=new Map();
 let target=null;
 const parent=document.createElement('input');
 parent.type='hidden';
 parent.name='parent';
 parent.id='comment-parent';
 form.append(parent);
 const reduce = matchMedia('(prefers-reduced-motion: reduce)');
 function reveal(el) {
   el.scrollIntoView({block:'nearest',behavior:reduce.matches?'instant':'smooth'});
 }
 let visible=false, composing=false, group=0, matches=[], token=null, cursor=0;
 const editor=$('.editor'), write=$('#write'), picker=$('#faces'), smile=$('#smile');
 const observer=new IntersectionObserver(([entry])=>{
   document.body.classList.toggle('editing-comment',entry.isIntersecting&&visible);
 });
 observer.observe(editor);
 const categories=[
   ['表情','😀 grin 开心 大笑','😄 smile 笑 微笑','😂 joy 笑哭','🤣 rofl 笑翻','😊 blush 害羞','😅 sweat 汗','🥹 touched 感动','🤔 think 思考 疑惑','🧐 look 研究','🙃 upside 倒脸','😎 cool 酷','😭 cry 哭','😮 wow 惊讶','🥲 tear 含泪','😴 sleep 睡','🤯 mind 爆炸','😋 yum 馋','😍 love 喜欢'],
   ['手势','👍 good 赞 +1','👏 clap 鼓掌','🙏 thanks 谢谢','👌 ok 好','👋 wave 你好','🤝 shake 握手','💪 strong 加油','✌️ victory 胜利','🙌 hands 举手','👀 eyes 看','🤞 lucky 好运','🫶 heart 比心'],
   ['常用','❤️ heart 爱心','🎉 party 庆祝','🚀 rocket 火箭','✨ shine 闪亮','💡 idea 想法','🐛 bug 虫','✅ yes 对','❌ no 错','🔥 fire 火','☕ coffee 咖啡','💻 code 电脑','🌱 seed 发芽','🐱 cat 猫','🐶 dog 狗','📌 pin 标记','⚠️ warning 注意']
 ];
 const all=categories.flatMap(row=>row.slice(1));
 const segmenter=typeof Intl.Segmenter==='function'?new Intl.Segmenter('zh'):null;
 function resize(){
   const text=field.value;
   $('#length').textContent=text ? (segmenter?Array.from(segmenter.segment(text)):Array.from(text)).length : '';
   field.style.height='auto';
   field.style.height=field.scrollHeight+'px';
 }
 const faceContent=$('.face-content');
 function fitFaces(){
   picker.style.setProperty('--faces-height',faceContent.offsetHeight+'px');
 }
 new ResizeObserver(fitFaces).observe(faceContent);
 picker.addEventListener('transitionend',e=>{
   if(e.propertyName!=='height'||picker.inert||token)return;
   if(picker.contains(document.activeElement)||document.activeElement===smile)reveal(picker);
 });
 function hide(){
   picker.inert=true;
   smile.setAttribute('aria-expanded','false');
   token=null;
   $('#suggestion').textContent='';
 }
 function highlight(){
   [...$('.choices').children].forEach((b,i)=>b.classList.toggle('selected',!!token&&i===cursor));
   if(token) $('#suggestion').textContent=matches[cursor]+'，方向键选择，回车插入';
 }
 function show(items,range=null){
   matches=items;
   token=range;
   cursor=0;
   smile.setAttribute('aria-expanded','true');
   $('.groups').hidden=!!range;
   $('.choices').replaceChildren(...items.map((item,i)=>{
     const b=document.createElement('button');
     b.type='button';
     b.textContent=item.split(' ')[0];
     b.title=item;
     b.setAttribute('aria-label',item);
     b.onclick=()=>insert(i);
     return b;
   }));
   highlight();
   fitFaces();
   picker.inert=false;
 }
 function insert(i){
   const start=token?token.start:field.selectionStart;
   const end=token?token.end:field.selectionEnd;
   field.setRangeText(matches[i].split(' ')[0],start,end,'end');
   hide();
   field.focus({preventScroll:true});
   field.setCustomValidity('');
   resize();
   reveal(field);
 }
 function browse(i){
   group=i;
   [...$('.groups').children].forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
   show(categories[i].slice(1));
 }
 categories.forEach(([label],i)=>{
   const b=document.createElement('button');
   b.type='button';
   b.textContent=label;
   b.onclick=()=>browse(i);
   $('.groups').append(b);
 });
 smile.onclick=()=>{
   if(!picker.inert&&!token) return hide();
   browse(group);
   if(reduce.matches)reveal(picker);
 };
 function suggest(){
   const end=field.selectionEnd;
   const m=field.value.slice(0,end).match(/[:：]([a-zA-Z\u4e00-\u9fff+0-9]{1,16})$/);
   if(!m||field.selectionStart!==end)return hide();
   const results=all.filter(item=>item.toLowerCase().includes(m[1].toLowerCase())).slice(0,5);
   if(!results.length)return hide();
   show(results,{start:end-m[0].length,end});
 }
 document.addEventListener('pointerdown',e=>{
   if(!picker.inert&&!picker.contains(e.target)&&!smile.contains(e.target))hide();
 });
 field.addEventListener('compositionstart',()=>{composing=true;hide()});
 field.addEventListener('compositionend',()=>{composing=false;suggest()});
 field.oninput=e=>{
   field.setCustomValidity('');
   resize();
   if(!composing&&!e.isComposing)suggest();
 };
 field.addEventListener('selectionchange',()=>{
   if(token&&(field.selectionEnd!==token.end||field.selectionStart!==token.end))hide();
 });
 form.onkeydown=e=>{
   if(e.isComposing||composing||e.keyCode===229)return;
   if(e.key==='Escape'){
     e.preventDefault();
     if(!picker.inert){hide();field.focus({preventScroll:true})}
     else close();
   }else if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){
     e.preventDefault();form.requestSubmit();
   }else if(token&&e.target===field){
     if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();insert(cursor)}
     else if(/^Arrow(Up|Down|Left|Right)$/.test(e.key)){
       e.preventDefault();
       cursor=(cursor+(/Up|Left/.test(e.key)?-1:1)+matches.length)%matches.length;
       highlight();
     }else if(e.key==='Tab')hide();
   }
 };
 function sync(){
   const expanded=visible&&!target;
   write.setAttribute('aria-expanded',String(expanded));
   write.innerHTML=expanded?'<i class="bi bi-chevron-down"></i> 收起':'<i class="bi bi-pencil"></i> '+(drafts.get('root')?'继续写':'写评论');
   list.querySelectorAll('.answer a').forEach(b=>b.setAttribute('aria-expanded',String(visible&&b.closest('.message')===target)));
 }
 function open(next, focus=false){
   form.querySelectorAll('.checked').forEach(el=>el.classList.remove('checked'));
   if(visible) drafts.set(target?.dataset.coid || 'root',field.value);
   hide();
   target=next;
   visible=focus;
   parent.disabled=!next;
   parent.value=next?next.dataset.coid:'';
   observer.unobserve(editor);
   observer.observe(editor);
   if(!visible){
     editor.inert=true;
     editor.classList.remove('open');
     sync();
     return;
   }
   const dest=target?target.parentNode:slot;
   if(editor.parentNode!==dest || (target&&target.nextElementSibling!==editor)){
     editor.classList.remove('open');
     if(target)target.after(editor);
     else slot.append(editor);
     void editor.offsetHeight;
   }
   field.value=drafts.get(target?.dataset.coid || 'root')||'';
   field.setCustomValidity('');
   $('.composer-head').hidden=!next;
   $('.composer-head strong').textContent=next?'回复 '+next.querySelector('strong').textContent:'';
   editor.inert=false;
   resize();
   editor.classList.add('open');
   sync();
   if(focus){
     field.focus({preventScroll:true});
     if(reduce.matches)reveal(field);
   }
 }
 editor.addEventListener('transitionend',e=>{
   if(e.target===editor&&visible&&document.activeElement===field)reveal(field);
 });
 function close(){
   const anchor=target?.isConnected?target.querySelector('.answer a'):write;
   open(null);
   anchor.focus({preventScroll:true});
   reveal(anchor);
 }

 // Keep Typecho's permalink as the fallback for modified clicks and script-free navigation.
 list.addEventListener('click',e=>{
   const link=e.target.closest('.answer a[onclick*="TypechoComment.reply"]');
   if(!link||e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
   e.preventDefault();
   e.stopPropagation();
   const next=link.closest('.message');
   if(visible&&target===next)close();
   else open(next,true);
 },true);
 write.onclick=()=>visible&&!target?close():open(null,true);
 $('#cancel').onclick=close;
 form.addEventListener('invalid',e=>e.target.classList.add('checked'),true);
 form.addEventListener('input',e=>e.target.classList.remove('checked'));
 form.addEventListener('submit',e=>{
   if(!field.value.trim()){
     e.preventDefault();
     field.setCustomValidity('请填写评论内容');
     field.reportValidity();
   }
 });
 const url=new URL(form.action);
 const replyId=url.searchParams.get('parent');
 const initial=replyId && [...list.querySelectorAll('.message')].find(el=>el.dataset.coid===replyId);
 if(replyId){
   url.searchParams.delete('parent');
   form.action=url.href;
 }
 if(field.value)drafts.set(initial?.dataset.coid || 'root',field.value);
 list.addEventListener('beforepage',()=>{
   if(list.contains(editor))slot.append(editor);
 });
 list.addEventListener('afterpage',()=>{
   if(target){
     const same=[...list.querySelectorAll('.message')].find(el=>el.dataset.coid===target.dataset.coid);
     if(same){
       target=same;
       same.after(editor);
     }
   }
   sync();
 });
 write.hidden=false;
 panel.classList.add('enhanced');
 open(initial||null,Boolean(initial||field.value||location.hash==='#'+editor.id));
 requestAnimationFrame(()=>requestAnimationFrame(()=>panel.classList.add('motion-ready')));
})();
