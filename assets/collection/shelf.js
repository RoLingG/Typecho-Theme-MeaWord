(() => {
    const shelf = document.querySelector('#mea-shelf')
    const scene = document.querySelector('#mea-scene')
    document.querySelector('.nei_top').append(scene)
    const groups = [...shelf.querySelectorAll('[data-group]')]
    const tabs = shelf.querySelectorAll('[data-tab]')
    const anchor={anime:[187,77],movie:[184,78],comic:[166,80],game:[142,50]}
    const box={anime:[169,66,31,26],movie:[167,58,30,34],comic:[144,68,42,26],game:[127,13,77,80]}
    function make(tag, attrs, parent = scene) {
        const node = document.createElementNS(scene.namespaceURI, tag)
        for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value)
        parent.append(node)
        return node
    }
    const overlay=make('g',{'pointer-events':'none'})

    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let playing = []
    function animate(node,frames,duration,delay=0) {
       playing.push(node.animate(frames,{duration,delay,fill:'both'}))
    }
    function clearGear() {
       playing.forEach(animation=>animation.cancel())
       playing=[]
       overlay.replaceChildren()
    }
    reduced.addEventListener?.('change',clearGear)
    function handGroup(key) {
       return (key==='game' || key==='comic') ? key : 'snack'
    }
    function changeScene(key) {
       const from=scene.dataset.type, to=key
       clearGear()
       scene.dataset.type=key
       if (!anchor[from] || !anchor[to] || from===to || reduced.matches || !scene.animate) return
       // 只移动配件，双手在指针换装的空隙切换。
       const fromHand=handGroup(from), toHand=handGroup(to)
       if (fromHand!==toHand) {
           for (const node of scene.querySelectorAll('[data-hand='+fromHand+']')) {
               animate(node,[{opacity:1},{opacity:0}],90,570)
           }
           for (const node of scene.querySelectorAll('[data-hand='+toHand+']')) {
               animate(node,[{opacity:0},{opacity:1}],90,660)
           }
       }
       drag(from,to)
       const batch=playing
       Promise.allSettled(batch.map(a=>a.finished)).then(()=>{
           if (batch===playing) clearGear()
       })
    }
    const move=(x,y)=>'translate('+x+'px,'+y+'px)'
    function drag(from,to) {
       const pointer=make('g',{},overlay)
       make('path',{d:'M0 0L3 19L7 14L11 22L15 20L11 12L18 12Z',fill:'#26333b',stroke:'white','stroke-width':1.4,'stroke-linejoin':'round'},pointer)
       const [x,y]=anchor[from], [u,v]=anchor[to]
       const lift=key=>key==='game'?-7:-22
       const frames=[
           [0,x+28,y+19,0],[.12,x,y,1],[.21,x,y,1],[.34,x+36,y+lift(from)*.7,1],[.43,x+78,y+lift(from),1],
           [.54,u+78,v+lift(to),1],[.62,u+78,v+lift(to),1],[.76,u+24,v+lift(to)*.55,1],
           [.85,u,v,1],[.91,u,v,1],[1,u+19,v+14,0]
       ]
       animate(pointer,frames.map(([offset,a,b,opacity])=>({offset,transform:move(a,b),opacity})),1350)
       for (const key of [from,to]) {
           const incoming=key===to
           const [bx,by,w,h]=box[key]
           const border=make('g',{stroke:'#276ed5','stroke-width':1,fill:'none'},overlay)
           make('rect',{x:bx,y:by,width:w,height:h,'stroke-dasharray':'3 2'},border)
           for(const a of [bx,bx+w]) for(const b of [by,by+h]) make('rect',{x:a-1.6,y:b-1.6,width:3.2,height:3.2,fill:'white'},border)
           const dy=lift(key)
           const track=incoming?[[0,78,dy,0],[.54,78,dy,0],[.62,78,dy,1],[.76,24,dy*.55,1],[.85,0,0,1],[1,0,0,1]]:
               [[0,0,0,1],[.21,0,0,1],[.34,36,dy*.7,.9],[.43,78,dy,0],[1,78,dy,0]]
           const path=track.map(([offset,a,b,opacity])=>({offset,transform:move(a,b),opacity}))
           for(const node of scene.querySelectorAll('[data-gear='+key+']'))animate(node,path,1350)
           animate(border,path.map(({offset,transform})=>({offset,transform})),1350)
           animate(border, incoming?
               [{offset:0,opacity:0},{offset:.54,opacity:0},{offset:.61,opacity:1},{offset:.87,opacity:1},{offset:.91,opacity:0},{offset:1,opacity:0}]:
               [{offset:0,opacity:0},{offset:.12,opacity:0},{offset:.16,opacity:1},{offset:.32,opacity:1},{offset:.43,opacity:0},{offset:1,opacity:0}],1350)
       }
       overlay.append(pointer)
    }
    function select() {
        const key = new URLSearchParams(location.search).get('shelf')
        const current = groups.find(group => group.dataset.group === key) || groups[0]
        if (!current) return
        if (scene.dataset.type === current.dataset.group) return
        groups.forEach(group => {
            group.hidden = group !== current
            group.classList.toggle('shelf-enter', !group.hidden && !!scene.dataset.type)
        })
        changeScene(current.dataset.group)
        tabs.forEach(tab => tab.setAttribute('aria-current', String(tab.dataset.tab === scene.dataset.type)))
    }
    tabs.forEach(tab => {
        const url = new URL(location.href)
        url.searchParams.set('shelf', tab.dataset.tab)
        tab.href = url
        tab.onclick = event => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
            event.preventDefault()
            if (location.href !== tab.href) history.pushState(null, '', tab.href)
            select()
        }
    })
    select()
    window.addEventListener('popstate', select)
    // 大图直接缩到封面尺寸时，部分浏览器会丢失细线。按实际像素重采样，保留原图兜底。
    function drawCover(image) {
        const art = image.parentElement
        const width = Math.round(art.clientWidth * window.devicePixelRatio)
        const height = Math.round(art.clientHeight * window.devicePixelRatio)
        const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight)
        const old = art.querySelector('canvas')
        if (!width || !height || scale > .5) {
            old?.remove()
            return
        }
        if (old && old.width === width && old.height === height) return
        const canvas = old || document.createElement('canvas')
        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext('2d')
        if (!ctx) return
        ctx.imageSmoothingQuality = 'high'
        const w = image.naturalWidth * scale
        const h = image.naturalHeight * scale
        ctx.drawImage(image, (width - w) / 2, (height - h) / 2, w, h)
        if (!old) art.append(canvas)
    }
    const resize = window.ResizeObserver && new ResizeObserver(entries => {
        entries.forEach(entry => drawCover(entry.target))
    })
    shelf.querySelectorAll('.shelf-art img').forEach(image => {
        image.onerror = () => image.hidden = true
        image.onload = () => resize?.observe(image)
        if (image.complete) {
            if (image.naturalWidth) image.onload()
            else image.onerror()
        }
    })
})()
