(() => {
 const article = document.querySelector('.mea-article')
 if (!article) return
  const labels = {go:'Go', bash:'Bash', javascript:'JavaScript', json:'JSON'}
  // Tokenize the whole snippet first so multiline strings and comments retain their colors.
  function render(code,source,language) {
    const grammar = Object.prototype.hasOwnProperty.call(labels,language) && window.Prism?.languages[language]
    const temp = document.createElement('code')
    if (grammar) temp.innerHTML = Prism.highlight(source,grammar,language)
    else temp.textContent = source
    const range = document.createRange()
    range.selectNodeContents(temp)
    const walker = document.createTreeWalker(temp,NodeFilter.SHOW_TEXT)
    let lineNo = 0
    function appendLine() {
      const line = document.createElement('span')
      line.className = 'source-line'
      line.dataset.number = ++lineNo
      line.append(range.cloneContents())
      code.append(line)
    }
    while (walker.nextNode()) {
      const node = walker.currentNode
      for (const match of node.data.matchAll(/\n/g)) {
        range.setEnd(node,match.index)
        appendLine()
        range.setStart(node,match.index+1)
      }
    }
    range.setEnd(temp,temp.childNodes.length)
    if (!source.endsWith('\n')) appendLine()
    code.classList.toggle('numbered',lineNo>1)
  }

  for (const original of article.querySelectorAll('pre > code')) {
    const pre = original.parentElement
    const source = original.textContent
    const tag = original.className.match(/(?:^|\s)lang(?:uage)?-([\w-]+)/i)?.[1].toLowerCase()
    const language = ({js:'javascript',sh:'bash',shell:'bash',golang:'go'})[tag] || tag
    const box = document.createElement('div')
    box.className = 'snippet'
    box.innerHTML = '<div class="snippet-head"><i aria-hidden="true"></i><strong></strong><button type="button" aria-pressed="false"><span class="bi bi-text-wrap" aria-hidden="true"></span> 换行</button><button type="button"><span class="bi bi-clipboard" aria-hidden="true"></span> <span role="status">复制</span></button></div><pre tabindex="0"><code></code></pre>'
    const label = Object.hasOwn(labels,language) ? labels[language] : tag || '文本'
    box.querySelector('strong').textContent = label
    const view = box.querySelector('pre')
    view.setAttribute('aria-label',label+' 代码')
    render(view.firstChild,source,language)
    const [wrap,copy] = box.querySelectorAll('button')
    const status = copy.querySelector('[role=status]')
    wrap.hidden = true
    function updateWrapButton() {
      if (!view.clientWidth) return
      // Measure the original lines even while the reader has wrapping enabled.
      const active = box.classList.contains('wrapped')
      if (active) box.classList.remove('wrapped')
      wrap.hidden = view.scrollWidth <= view.clientWidth
      if (active) box.classList.add('wrapped')
    }
    wrap.onclick = () => {
      const active = box.classList.toggle('wrapped')
      wrap.setAttribute('aria-pressed',active)
      view.scrollLeft = 0
    }
    let timer
    copy.onclick = async () => {
      clearTimeout(timer)
      try {
        await navigator.clipboard.writeText(source)
        status.textContent = '已复制'
      } catch {
        const range = document.createRange()
        range.selectNodeContents(view.firstChild)
        const selection = window.getSelection()
        selection.removeAllRanges()
        selection.addRange(range)
        status.textContent = '请手动复制'
      }
      timer = setTimeout(()=>status.textContent='复制',2000)
    }
    pre.replaceWith(box)
    if (window.ResizeObserver) new ResizeObserver(updateWrapButton).observe(view)
    else window.addEventListener('resize',updateWrapButton)
    updateWrapButton()
    document.fonts.ready.then(updateWrapButton)
  }
})()

