(() => {
  const names = {note:'说明',tip:'技巧',important:'重要',warning:'注意',caution:'警告'}
  const icons = {note:'info-circle',tip:'lightbulb',important:'bookmark',warning:'exclamation-triangle',caution:'exclamation-octagon'}
  const marker = /^\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*/i
  // The admin HyperDown converter inserts empty span.line nodes for scroll sync.
  function contentStart(element) {
    return [...element.childNodes].find(n => n.nodeType===3 ? n.textContent.trim() : n.nodeType===1 && !n.matches('span.line'))
  }
  function label(quote) {
    // HyperDown may emit plain text, a paragraph, or several adjacent alerts in one quote.
    const first = contentStart(quote)
    const p = first?.nodeName==='P' ? first : quote
    const text = p===quote ? first : contentStart(p)
    const match = text?.nodeValue?.match(marker)
    if (!match) return
    const key = match[1].toLowerCase()
    text.nodeValue = text.nodeValue.slice(match[0].length)
    const br = text.nextSibling
    if (!text.nodeValue) {
      text.remove()
      if (br?.nodeName==='BR') br.remove()
    }
    if (p!==quote && !p.textContent.trim() && !p.querySelector('img')) p.remove()
    const heading=document.createElement('strong')
    const icon=document.createElement('i')
    icon.className='bi bi-'+icons[key]
    icon.setAttribute('aria-hidden','true')
    heading.append(icon,' '+names[key])
    quote.dataset.note=key
    quote.prepend(heading)
  }

  function render(scope) {
    for (const item of scope.querySelectorAll('li')) {
      const text = contentStart(item.querySelector(':scope > p:first-child') || item)
      const task = text?.nodeValue?.match(/^\[([ xX])\]\s+/)
      if (!task) continue
      const checkbox = document.createElement('input')
      checkbox.type = 'checkbox'
      checkbox.disabled = true
      checkbox.checked = task[1] !== ' '
      text.nodeValue = text.nodeValue.slice(task[0].length)
      checkbox.setAttribute('aria-label', item.textContent.trim())
      text.before(checkbox, ' ')
      item.style.listStyle = 'none'
    }
    for (const quote of scope.querySelectorAll('blockquote:not([data-note]):not(.block-extra)')) {
      let current=quote
      for (const p of [...quote.children]) {
        if (p!==contentStart(quote) && p.tagName==='P' && marker.test(contentStart(p)?.nodeValue)) {
          const following=document.createElement('blockquote')
          current.after(following)
          current=following
        }
        if (current!==quote) current.append(p)
      }
      for (let part=quote;part;part=part.nextElementSibling) {
        label(part)
        if (part===current) break
      }
    }
  }
  const article=document.querySelector('.mea-article')
  if(article)render(article)
  else window.jQuery?.(()=>{
    const preview=document.getElementById('wmd-preview')
    if(!preview)return
    render(preview)
    new MutationObserver(()=>render(preview)).observe(preview,{childList:true,subtree:true})
  })
})()
