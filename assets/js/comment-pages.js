(() => {
  const panel = document.querySelector('#comments[data-cid]');
  const list = panel?.querySelector('#threads');
  if (!list?.querySelector('.page-navigator') || !window.fetch || !window.AbortController) return;

  const frame = list.parentElement;
  const feedback = panel.querySelector('.page-feedback');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const key = href => href.split('#')[0];
  const number = root => Number(root.querySelector('.page-navigator .current')?.textContent) || 1;
  const cache = new Map();
  let pending;
  let warm, warmTimer;
  let incoming, outgoing, sizing;
  // The article permalink can render the first or last page by default.
  const initial = list.querySelector('.page-navigator .current a');
  if (initial) cache.set(key(initial.href), {html:list.innerHTML});

  // Typecho redirects to the original referrer plus #comment-ID after posting.
  // Remember only the page of the parent, even if the user browses further.
  const replyKey='mea-reply-page:'+panel.dataset.cid;
  let replyPage;
  list.addEventListener('click',e=>{
    if (e.target.closest('.answer a') && !e.ctrlKey && !e.metaKey && !e.shiftKey)
      replyPage=list.querySelector('.current a')?.href;
  },true);
  panel.querySelector('form')?.addEventListener('submit',e=>{
    if (e.defaultPrevented) return;
    try {
      sessionStorage.removeItem(replyKey);
      if (replyPage && !e.target.elements.parent?.disabled)
        sessionStorage.setItem(replyKey,JSON.stringify({url:replyPage,at:Date.now()}));
    } catch {}
  });

  async function read(url, signal) {
    if (cache.has(url)) return cache.get(url);
    const response = await fetch(url, {
      headers:{'X-Mea-Comments':'1', 'Accept':'application/json'},
      signal, mode:'same-origin', cache:'no-store'
    });
    if (!response.ok || response.redirected) throw Error('Invalid comment response');
    const data = await response.json();
    if (String(data.cid)!==panel.dataset.cid || typeof data.html!=='string') throw Error('Wrong article');
    if (cache.size>=8) cache.delete(cache.keys().next().value);
    cache.set(url, data);
    return data;
  }

  // Warm one likely destination only after deliberate hover or keyboard focus.
  function prepare(e) {
    const a=e.target.closest('.page-navigator a');
    if (!a || pending || a.origin!==location.origin || a.closest('.current') ||
        navigator.connection?.saveData || e.pointerType==='touch') return;
    const url=key(a.href);
    clearTimeout(warmTimer);
    warmTimer=setTimeout(()=>{
      if (pending || cache.has(url) || warm?.url===url || !a.isConnected) return;
      warm?.controller.abort();
      const controller=new AbortController();
      const timer=setTimeout(()=>controller.abort(),8000);
      const promise=read(url,controller.signal).catch(()=>null).finally(()=>{
        clearTimeout(timer);
        if (warm?.controller===controller) warm=null;
      });
      warm={url,controller,promise};
    },140);
  }
  list.addEventListener('pointerover',prepare);
  list.addEventListener('focusin',prepare);
  list.addEventListener('pointerout',()=>clearTimeout(warmTimer));
  list.addEventListener('focusout',()=>clearTimeout(warmTimer));

  function markPage() {
    list.querySelector('.current a')?.setAttribute('aria-current','page');
  }

  function stop() {
    clearTimeout(warmTimer);
    pending?.abort();
    pending = null;
    outgoing?.cancel();
    list.removeAttribute('aria-busy');
    list.querySelector('.pending')?.classList.remove('pending');
    feedback.replaceChildren();
  }

  async function change(href, keyboard=false, link=null, postedId=null) {
    stop();
    const url = key(href);
    const task = pending = new AbortController();
    link?.classList.add('pending');
    list.setAttribute('aria-busy','true');
    const timeout = setTimeout(()=>task.abort(),10000);
    try {
      const prepared = warm?.url===url ? warm : null;
      if (prepared) task.signal.addEventListener('abort',()=>prepared.controller.abort(),{once:true});
      const data = (prepared && await prepared.promise) || await read(url, task.signal);
      if (pending!==task) return;
      const template = document.createElement('template');
      template.innerHTML = data.html;
      if (postedId && !template.content.getElementById(postedId)) return;
      const page = number(template.content);
      const direction = page>number(list) ? 1 : -1;
      const motion = !reduced.matches && typeof list.animate==='function';
      if (motion) {
        incoming?.cancel();
        outgoing = list.animate([
          {opacity:1,transform:'none'},
          {opacity:0,transform:'translateX('+(-12*direction)+'px)'}
        ],{duration:120,easing:'ease-in',fill:'forwards'});
        await outgoing.finished;
      }
      if (pending!==task) return;
      const from = frame.getBoundingClientRect().height;
      sizing?.cancel();
      outgoing?.cancel();
      list.dispatchEvent(new Event('beforepage'));
      list.replaceChildren(template.content);
      list.dispatchEvent(new Event('afterpage'));
      markPage();
      const to = frame.getBoundingClientRect().height;
      if (motion) {
        frame.classList.add('moving');
        sizing = frame.animate([{height:from+'px'},{height:to+'px'}],
          {duration:300,easing:'cubic-bezier(.22,.65,.28,1)'});
        sizing.onfinish=()=>frame.classList.remove('moving');
        incoming = list.animate([
          {opacity:0,transform:'translateX('+(16*direction)+'px)'},
          {opacity:1,transform:'none'}
        ],{duration:250,easing:'ease-out'});
      } else frame.classList.remove('moving');
      if (keyboard) list.focus({preventScroll:true});
      // Do not replay the article's initial scroll from the top.
      if (postedId) {
        document.getElementById(postedId)?.scrollIntoView({block:'center',behavior:'instant'});
      } else if (list.getBoundingClientRect().top<80) {
        list.scrollIntoView({block:'start',behavior:motion?'smooth':'instant'});
      }
      const status = document.createElement('span');
      status.className='visually-hidden';
      status.textContent='评论第 '+page+' 页';
      feedback.replaceChildren(status);
    } catch (error) {
      if (pending!==task) return;
      const retry=document.createElement('button');
      retry.type='button';
      retry.textContent='重试';
      retry.onclick=()=>change(href,true);
      const fallback=document.createElement('a');
      fallback.href=href;
      fallback.textContent='打开原分页';
      feedback.replaceChildren('评论加载失败，',retry,' 或 ',fallback);
    } finally {
      clearTimeout(timeout);
      if (pending===task) {
        pending=null;
        link?.classList.remove('pending');
        list.removeAttribute('aria-busy');
      }
    }
  }
  markPage();
  try {
    const reply=JSON.parse(sessionStorage.getItem(replyKey));
    sessionStorage.removeItem(replyKey);
    const id=location.hash.slice(1);
    if (reply && Date.now()-reply.at<60000 && /^comment-\d+$/.test(id) &&
        !document.getElementById(id) && new URL(reply.url).origin===location.origin)
      change(reply.url,false,null,id);
  } catch {}
  list.addEventListener('click', e=>{
    const a=e.target.closest('.page-navigator a');
    if (!a || a.origin!==location.origin || e.defaultPrevented || e.button || e.metaKey ||
        e.ctrlKey || e.shiftKey || e.altKey || a.target || a.hasAttribute('download')) return;
    e.preventDefault();
    if (a.closest('.current')) return stop();
    change(a.href,e.detail===0,a);
  });
  addEventListener('pagehide',()=>{stop();warm?.controller.abort()});
})();
