(() => {
 const article = document.querySelector('.mea-article')
 if (!article) return

  function track(panel, title, bar) {
    const view = panel.querySelector('.table-view')
    const table = view.querySelector('table')
    view.role = 'region'
    view.setAttribute('aria-label',title)
    function edges() {
      panel.classList.toggle('left-edge',view.scrollLeft > 1)
      panel.classList.toggle('right-edge',view.scrollWidth - view.clientWidth - view.scrollLeft > 1)
    }
    function measure() {
      const wide = view.scrollWidth > view.clientWidth + 1
      const tall = view.scrollHeight > view.clientHeight + 1
      const first = table.rows[0]?.cells[0]
      const width = first?.offsetWidth || 0
      const pin = wide && width > 0 && width <= view.clientWidth * .35
      panel.classList.toggle('pinned',pin)
      panel.style.setProperty('--pin',pin ? width+'px' : '0px')
      if (bar) {
        bar.hidden = !(wide || tall)
        bar.firstElementChild.textContent = wide ? '左右滑动查看' : '上下滚动查看'
      }
      if (wide || tall) view.tabIndex = 0
      else view.removeAttribute('tabindex')
      edges()
    }
    view.addEventListener('scroll',edges,{passive:true})
    const observer = new ResizeObserver(measure)
    observer.observe(view)
    observer.observe(table)
    measure()
    return observer
  }

  function expand(panel,title,button) {
    const dialog = document.createElement('dialog')
    dialog.className = 'table-reader'
    dialog.setAttribute('aria-labelledby','reader-title')
    dialog.innerHTML = '<div class="reader-head"><strong id="reader-title"></strong><button type="button" autofocus><i class="bi bi-x-lg" aria-hidden="true"></i> 关闭</button></div>'
    dialog.querySelector('strong').textContent = title
    const full = panel.cloneNode(true)
    full.querySelectorAll('[id]').forEach(node=>node.removeAttribute('id'))
    dialog.append(full)
    document.body.append(dialog)
    const original = panel.firstElementChild
    const view = full.firstElementChild
    dialog.showModal()
    const observer = track(full,title)
    view.scrollLeft = original.scrollLeft
    view.scrollTop = original.scrollTop
    const source = panel.getBoundingClientRect()
    const dest = full.getBoundingClientRect()
    const dx = (source.left + source.right - dest.left - dest.right) / 2
    const dy = (source.top + source.bottom - dest.top - dest.bottom) / 2
    const scale = Math.max(.78, Math.min(.94, source.width / dest.width))
    dialog.style.setProperty('--fold','translate('+dx+'px,'+dy+'px) scale('+scale+')')
    // Establish the folded position before transitioning to the open state.
    dialog.getBoundingClientRect()
    dialog.classList.add('expanded')
    function dismiss() {
      if (!dialog.classList.replace('expanded','closing')) return
      // The final CSS state stays invisible until the native dialog is removed.
      const pending = dialog.getAnimations().map(animation => animation.finished)
      Promise.allSettled(pending).then(() => dialog.close())
    }
    dialog.querySelector('button').onclick = dismiss
    dialog.oncancel = event => { event.preventDefault(); dismiss() }
    dialog.onclick = event => {
      if (event.target !== dialog) return
      const r = dialog.getBoundingClientRect()
      if (event.clientX < r.left || event.clientX > r.right ||
          event.clientY < r.top || event.clientY > r.bottom) dismiss()
    }
    dialog.onclose = () => {
      observer.disconnect()
      dialog.remove()
      button.focus({preventScroll:true})
    }
  }

  let title = '文章表格'
  for (const element of article.querySelectorAll('h1,h2,h3,h4,table')) {
    if (element.tagName !== 'TABLE') {
      title = element.textContent
      continue
    }
    if (element.closest('pre, .table-panel') || !element.rows.length) continue
    const name = element.caption?.textContent || title
    // Keep short labels intact and let longer explanations wrap in any column.
    for (const cell of element.querySelectorAll('td')) {
      const prose = [...cell.childNodes].filter(node => node.nodeName !== 'CODE')
        .map(node => node.textContent).join('').trim()
      if (prose.length >= 18) cell.classList.add('prose-cell')
    }
    const frame = document.createElement('div')
    frame.className = 'reading-table'
    frame.innerHTML = '<div class="table-bar" hidden><span></span><button type="button" aria-haspopup="dialog"><i class="bi bi-arrows-fullscreen" aria-hidden="true"></i> 展开表格</button></div><div class="table-panel"><div class="table-view"></div></div>'
    const [bar,panel] = frame.children
    element.before(frame)
    panel.firstElementChild.append(element)
    const button = bar.querySelector('button')
    button.setAttribute('aria-label','展开表格 · '+name)
    button.onclick = () => expand(panel,name,button)
    track(panel,name,bar)
  }
})()

