(() => {
    const {endpoint, token} = document.currentScript.dataset
    const template = document.querySelector('#template')
    const text = document.querySelector('#text')
    if (!template || !text?.form || !text.closest('p')) return
    const panel = document.createElement('div')
    panel.id = 'mea-editor'
    panel.innerHTML = `
        <style>
        /* 长短分类切换时保持后台内容区宽度不变。 */
        html.mea-collection-editor {scrollbar-gutter:stable}
        @supports not (scrollbar-gutter:stable) {
            html.mea-collection-editor {overflow-y:scroll}
        }
        #mea-editor {--ink:#263b47;--blue:#346f8e;--line:#e2e8e9;container-type:inline-size;margin:22px 0 16px;padding:20px clamp(12px,2vw,24px) 10px;background:white;border:1px solid #dae1e3;border-radius:10px;color:var(--ink);line-height:1.5}
        #mea-editor [hidden] {display:none!important}
        /* Typecho 1.3 的 .field 使用 flex，会覆盖浏览器默认的 hidden 样式。 */
        #custom-field .mea-managed-field {display:none!important}
        #mea-editor * {box-sizing:border-box}
        #mea-editor :is(.mea-head,.mea-tabs,.mea-row,.mea-actions,.mea-link,.mea-foot) {display:flex;align-items:center;gap:8px}
        #mea-editor .mea-head,#mea-editor .mea-foot {justify-content:space-between}
        #mea-editor strong {font-size:17px}
        #mea-editor button {cursor:pointer;border:0;border-radius:5px;padding:0 10px;height:32px;font-size:13px;white-space:nowrap;background:transparent;color:#506675;transition:background .16s,color .16s}
        #mea-editor button:hover {background:#e6eff3;color:#235677}
        #mea-editor button:disabled {opacity:.48;cursor:default}
        #mea-editor button:focus-visible {outline:2px solid var(--blue);outline-offset:2px}
        #mea-editor .primary {background:var(--blue);color:white;padding:0 14px;height:35px}
        #mea-editor .primary:hover {background:#255773;color:white}
        #mea-editor .mea-tabs {gap:24px;border-bottom:1px solid var(--line);margin-top:12px}
        #mea-editor .mea-tabs button {height:42px;padding:0 1px;border-radius:0;border-bottom:2px solid transparent;margin-bottom:-1px;background:none}
        #mea-editor .mea-tabs button {position:relative}
        #mea-editor .mea-tabs button[aria-pressed=true] {color:var(--blue);font-weight:600}
        #mea-editor .mea-indicator {position:absolute;bottom:-2px;left:0;width:100%;height:2px;background:currentColor;transform-origin:left;pointer-events:none}
        #mea-editor .mea-tabs small {margin-left:6px;font:12px monospace;color:#70828b}
        #mea-editor .mea-list {
            counter-reset:work;max-height:clamp(190px,45vh,512px);
            overflow:auto;overflow-x:hidden;scrollbar-gutter:stable;scrollbar-width:thin;
            scrollbar-color:#b3c3cb transparent;overflow-anchor:none
        }
        #mea-editor .mea-empty {text-align:center;padding:24px 0;color:#617783}
        #mea-editor .mea-form:not([hidden]) ~ .mea-empty {display:none}
        #mea-editor .mea-empty button,#mea-editor .undo {color:var(--blue);text-decoration:underline}
        #mea-editor .mea-status {margin-right:auto;color:#946013;font-size:12px}
        #mea-editor .mea-status:not(:empty)::before {content:"● ";color:#d7982b}
        #mea-editor .mea-grip {cursor:grab;touch-action:none;user-select:none;font-size:19px;color:#758994;padding:0 7px;margin-right:6px}
        #mea-editor .sorting {user-select:none}
        #mea-editor .sorting .mea-row {transition:transform .18s ease}
        #mea-editor .sorting .moving {position:relative;z-index:2;background:white;box-shadow:0 4px 18px #263b4728;transition:none}
        #mea-editor .moving .mea-grip {cursor:grabbing}
        #mea-editor .mea-toast {position:fixed;bottom:72px;left:50%;transform:translateX(-50%);z-index:2000;background:#263b47;color:white;display:flex;align-items:center;gap:10px;padding:6px 14px;border-radius:6px;max-width:90vw;box-shadow:0 4px 14px #0002}
        #mea-editor .mea-toast span {overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
        #mea-editor .mea-toast button {color:#b9f2d4}
        #mea-editor .mea-toast button:hover {background:#ffffff1f}
        #mea-editor .mea-preview {display:flex;align-items:center;gap:12px;font-size:12px;color:#5c717b}
        #mea-editor .mea-preview img {max-width:100%;max-height:144px;border-radius:4px}
        #mea-editor .mea-provider {margin-left:8px;color:#367359;font-size:12px}
        #mea-editor .mea-duplicate {color:#964a20;font-size:13px;overflow-wrap:anywhere}
        #mea-editor .mea-form[aria-busy=true] .mea-fields :is(input,select) {background:linear-gradient(100deg,#dde6ea 25%,#f6fafb 45%,#dde6ea 65%) 0 0/260% 100%;color:transparent;pointer-events:none}
        @media (prefers-reduced-motion:no-preference) {
            #mea-editor .mea-form[aria-busy=true] .mea-fields :is(input,select) {animation:mea-load 1.2s linear infinite}
            @keyframes mea-load {to {background-position:-180% 0}}
        }
        @media (prefers-reduced-motion:reduce) {
            #mea-editor .sorting .mea-row {transition:none}
        }
        #mea-editor .mea-row {counter-increment:work;min-height:64px;padding:10px 0;border-bottom:1px solid var(--line);gap:2px}
        #mea-editor .mea-row:before {content:counter(work,decimal-leading-zero);font:12px monospace;color:#82939d;width:34px}
        #mea-editor .mea-row span {flex:1;overflow-wrap:anywhere;font-size:14px;font-weight:500}
        #mea-editor .mea-row span small {display:block;color:#687c87;font-size:12px;font-weight:400;margin-top:2px}
        #mea-editor .mea-row:hover span,#mea-editor .mea-row span + button {color:var(--blue)}
        #mea-editor .mea-row button:last-child:hover {background:#fcecea;color:#a63d34}
        #mea-editor .mea-row button:disabled:not(.mea-grip) {visibility:hidden}
        #mea-editor .mea-grip:disabled {cursor:default;touch-action:auto}
        #mea-editor .mea-foot {font-size:12px;color:#637781;padding-top:8px}
        #mea-editor .source {font:12px monospace}
        #mea-editor .mea-json textarea {font:13px/1.6 monospace;min-height:230px;resize:vertical}
        #mea-editor .mea-form {margin-top:16px;background:#f5f8f9;padding:16px;border-radius:7px;display:grid;gap:14px}
        #mea-editor .mea-fields {display:grid;gap:12px;grid-template-columns:1fr 1fr}
        #mea-editor label {display:block;font-size:13px;color:#425968;min-width:0}
        #mea-editor :is(input,select,textarea) {display:block;width:100%;min-width:0;min-height:36px;background:white;color:var(--ink);border:1px solid #ccd7db;border-radius:5px;padding:7px 10px;margin:5px 0 0;font-family:inherit;font-size:14px;line-height:1.5;scroll-margin:80px}
        #mea-editor :is(input,select,textarea):focus {border-color:var(--blue);box-shadow:0 0 0 3px #346f8e16;outline:none}
        #mea-editor .mea-link {align-items:end}
        #mea-editor .mea-link label {flex:1}
        #mea-editor .fetch {background:#e2eef3;color:#235677;height:36px}
        #mea-editor .mea-actions {justify-content:flex-end}
        #mea-editor output:not(:empty) {display:block;margin:10px 0;color:#336450;background:#edf7f1;border-radius:5px;padding:9px 12px}
        @container (max-width:510px) {
            #mea-editor .mea-fields {grid-template-columns:1fr}
            #mea-editor .mea-tabs {justify-content:space-between;gap:2px}
            #mea-editor .mea-row button {padding:0 5px}
            #mea-editor .mea-row:before {display:none}
            #mea-editor .mea-form {padding:10px}
        }
        @media (prefers-reduced-motion:no-preference) {
            #mea-editor .mea-form:not([hidden]) {animation:mea-open .18s ease-out}
            @keyframes mea-open {from {opacity:0;transform:translateY(-4px)}}
        }
        .mea-collapse-json :is(#wmd-button-bar,#wmd-preview,.mea-source) {display:none!important}
        </style>
        <div class="mea-head"><strong>收藏作品</strong><span class="mea-status" role="status"></span>
        <button type="button" class="primary add" aria-controls="mea-work" aria-expanded="false">＋ 添加作品</button></div>
        <div class="mea-tabs" role="group" aria-label="作品分类"></div>
        <output aria-live="polite"></output>
        <div class="mea-form" id="mea-work" hidden>
        <b class="mea-mode"></b>
        <div class="mea-link">
        <label>作品链接<span class="mea-provider"></span><input data-key="url" placeholder="Bangumi 或 Steam 链接，可选"></label>
        <button type="button" class="fetch">获取资料</button></div>
        <div class="mea-duplicate" role="status" hidden></div>
        <div class="mea-fields">
        <label>分类<select data-key="type"><option value="anime">番剧</option><option value="movie">电影</option><option value="comic">漫画</option><option value="game">游戏</option></select></label>
        <label>名称<input data-key="title"></label>
        <label>原名<input data-key="subtitle"></label>
        <label>年份、集数或开发商<input data-key="meta"></label>
        </div>
        <label>图片链接<input data-key="cover" placeholder="可替换为上传后的图片地址"></label>
        <div class="mea-preview" aria-live="polite" hidden></div>
        <label>个人短评<textarea rows="2" data-key="note"></textarea></label>
        <div class="mea-actions"><button type="button" class="clear">取消</button>
        <button type="button" class="primary apply">添加到收藏</button></div>
        </div>
        <div class="mea-list" role="region" aria-label="当前分类的作品" tabindex="0"></div>
        <div class="mea-empty" hidden>暂无作品<button type="button"></button></div>
        <div class="mea-toast" role="status" hidden><span></span><button type="button" class="undo">撤销</button></div>
        <div class="mea-foot">修改后请保存或发布独立页
        <button type="button" class="source" aria-expanded="false">展开 JSON</button></div>
        <div class="mea-json" hidden></div>
    `
    text.closest('p').before(panel)
    text.closest('p').classList.add('mea-source')
    const get = selector => panel.querySelector(selector)
    const fields = [...panel.querySelectorAll('[data-key]')]
    const message = get('output')
    const apply = get('.apply')
    const source = get('.source')
    const categories = new Map([...get('select').options].map(option => [option.value, option.text]))
    const sources = new Map()
    const submitted = new Map()
    const rawFields = get('.mea-json')
    const draftFields = JSON.parse(document.querySelector('#mea-draft')?.textContent || '{}')
    let ready = false, baseline = ''
    function version() {
        return JSON.stringify([...sources.values()].map(field => field.value))
    }
    function initialize() {
        // Typecho 1.2 使用 tr，1.3 使用 li.field。按表单里的字段顺序配对，
        // 容器只用于隐藏原生行，不用它决定是否已有收藏。
        const existing = new Map()
        const controls = key => text.form.querySelectorAll('[name="' + key + '[]"]')
        const names = controls('fieldNames')
        const types = controls('fieldTypes')
        const values = controls('fieldValues')
        for (const [i,name] of names.entries()) {
            const key = name.value.trim()
            if (!key.startsWith('mea_') || !categories.has(key.slice(4))) continue
            if (existing.has(key) || names.length !== types.length || names.length !== values.length) {
                message.textContent = '收藏字段重复或不完整，请先备份并检查自定义字段 ' + key + '。'
                return false
            }
            existing.set(key, {name, type:types[i], control:values[i]})
        }
        for (const type of categories.keys()) {
            const key = 'mea_' + type
            const named = text.form.querySelectorAll('[name="fields[' + key + ']"]')
            if (!named.length) continue
            if (existing.has(key) || named.length > 1) {
                message.textContent = '存在多份 ' + key + '，请先备份并检查自定义字段。'
                return false
            }
            existing.set(key, {control:named[0]})
        }
        const legacy = !existing.size && !Object.keys(draftFields).length && text.value.trim()
        let records = []
        if (legacy) {
            try {
                records = JSON.parse(text.value)
                if (!Array.isArray(records) || !records.every(item => item && categories.has(item.type) && typeof item.title === 'string')) return false
            } catch { return false }
        }
        for (const [type,label] of categories) {
            const key = 'mea_' + type
            const native = existing.get(key)
            const field = document.createElement('textarea')
            field.dataset.category = type
            field.spellcheck = false
            field.value = draftFields[key] ?? native?.control.value ??
                JSON.stringify(records.filter(item => item.type === type).map(({type,...rest}) => rest), null, 2)
            // getFields() 支持按名称提交字符串。复用原值控件，只提交一份，
            // 不让后面的原生空数组覆盖新值，也不打乱其他字段的三组索引。
            const stored = native?.control ?? document.createElement('input')
            if (native) {
                if (native.name) {
                    native.name.disabled = true
                    native.type.disabled = true
                }
                const row = stored.closest('#custom-field tr, #custom-field li.field')
                if (row) row.classList.add('mea-managed-field')
            } else {
                stored.type = 'hidden'
                rawFields.append(stored)
            }
            stored.name = 'fields[' + key + ']'
            const wrapper = document.createElement('label')
            wrapper.append(label + ' JSON · ' + key,field)
            rawFields.append(wrapper)
            field.oninput = () => {
                render()
                if (!apply.disabled) text.dispatchEvent(new Event('input',{bubbles:true}))
            }
            sources.set(type,field)
            submitted.set(type,stored)
            stored.value = field.value
        }
        if (legacy) text.value = ''
        ready = true
        baseline = legacy ? '' : version()
        return true
    }
    function showSource(visible) {
        text.form.classList.toggle('mea-collapse-json', ready && !panel.hidden)
        rawFields.hidden = !visible
        for (const [type,field] of sources) field.parentElement.hidden = active !== type
        source.setAttribute('aria-expanded', String(visible))
        source.textContent = visible ? '收起 JSON' : '展开 JSON'
    }
    source.onclick = () => showSource(source.getAttribute('aria-expanded') !== 'true')
    const snapshot = () => JSON.stringify(fields.map(field => field.value))
    let initial = snapshot()
    function discard() {
        return initial === snapshot() || confirm('这条作品还没有写入分类，放弃表单中的修改？')
    }
    function guard(event) {
        if (panel.hidden || (initial === snapshot() && !apply.disabled)) return
        event.preventDefault()
        event.stopImmediatePropagation()
        if (!apply.disabled) {
            message.textContent = '请先点击「' + apply.textContent + '」或「取消」，再保存独立页。'
        }
        message.scrollIntoView({block:'center'})
    }
    text.form.addEventListener('submit', guard, true)
    text.form.querySelectorAll('#btn-submit,#btn-save').forEach(btn => btn.addEventListener('click', guard, true))
    panel.addEventListener('keydown', event => {
        if (event.key !== 'Enter' || event.isComposing || event.target.tagName !== 'INPUT') return
        event.preventDefault()
        if (event.target.dataset.key === 'url') get('.fetch').click()
    })
    let editing = -1, original = ''
    let active = ''
    const work = get('.mea-form')
    const urlField = get('[data-key=url]')
    const cover = get('[data-key=cover]')
    const preview = get('.mea-preview')
    const toast = get('.mea-toast')
    let previewTimer, request
    function status() {
        const draft = text.form.querySelector('input[name=draft]')
        get('.mea-status').textContent = snapshot() !== initial ? '表单待确认'
            : version() !== baseline || draft ? '有未发布修改' : ''
    }
    function parseLink(value) {
        try {
            const url = new URL(value)
            if (/^https?:$/.test(url.protocol)) return url
        } catch {}
    }
    function identity(value) {
        const url = parseLink(value)
        if (!url) return ''
        const match = url.pathname.match(/^\/(subject|app)\/([1-9]\d{0,9})(?:\/|$)/)
        if (match && match[1] === 'subject' && ['bgm.tv','bangumi.tv','chii.in'].includes(url.host)) return 'Bangumi · ' + match[2]
        if (match && match[1] === 'app' && url.host === 'store.steampowered.com') return 'Steam · ' + match[2]
        return url.href
    }
    function duplicate(items, item, skip = -1) {
        const id = identity(item.url)
        const normalize = value => value.trim().toLowerCase().replace(/\s+/g,' ')
        return items.find((other,i) => {
            if (i === skip) return false
            if (id && identity(other.url)) return id === identity(other.url)
            return item.title && item.type === other.type && normalize(item.title) === normalize(other.title)
        })
    }
    function currentItem() {
        return Object.fromEntries(fields.map(field => [field.dataset.key, field.value.trim()]))
    }
    function identify() {
        const id = identity(urlField.value)
        get('.mea-provider').textContent = id.startsWith('http') ? '手动录入' : id
        const warning = get('.mea-duplicate')
        let found
        try {
            for (const type of categories.keys()) {
                found = duplicate(read(type), currentItem(), type === active ? editing : -1)
                if (found) break
            }
        } catch {}
        warning.hidden = !found
        warning.textContent = found ? categories.get(found.type) + '中已有《' + found.title + '》。' : ''
        return found
    }
    function showCover() {
        clearTimeout(previewTimer)
        preview.replaceChildren()
        const url = parseLink(cover.value)
        preview.hidden = !url || work.hidden
        if (preview.hidden) return
        preview.textContent = '正在预览…'
        previewTimer = setTimeout(() => {
            const img = new Image()
            img.referrerPolicy = 'no-referrer'
            img.alt = '封面预览'
            const current = () => !work.hidden && parseLink(cover.value)?.href === url.href
            img.onload = () => {
                if (current()) preview.replaceChildren(img, img.naturalWidth + ' × ' + img.naturalHeight)
            }
            img.onerror = () => {
                if (current()) preview.textContent = '无法加载图片，请检查链接。'
            }
            img.src = url.href
        }, 300)
    }
    function loading(busy) {
        work.setAttribute('aria-busy', String(busy))
        get('.fetch').disabled = busy
        get('.fetch').textContent = busy ? '获取中…' : '获取资料'
        get('.mea-fields').inert = busy
    }
    function cancelLookup() {
        request?.abort()
        request = null
        loading(false)
    }
    work.addEventListener('input', event => {
        status()
        if (event.target === cover) showCover()
        if (event.target === urlField && request) {
            cancelLookup()
            message.textContent = ''
        }
        if (['type','title','url'].includes(event.target.dataset.key)) identify()
    })
    // 每次撤销仅插回被移除的记录，保留期间其他修改。
    const removed = []
    function showUndo() {
        toast.hidden = !removed.length
        if (removed.length) get('.mea-toast span').textContent = '已移除《' + removed[removed.length - 1].item.title + '》'
    }
    function removeItem(items, i) {
        const entry = {item: items[i], index:i, previous:sources.get(active).value}
        removed.push(entry)
        items.splice(i,1)
        save(items)
        entry.after = sources.get(active).value
        showUndo()
        setTimeout(() => {
            const index = removed.indexOf(entry)
            if (index >= 0) removed.splice(index,1)
            showUndo()
        }, 10000)
    }
    get('.undo').onclick = () => {
        if (!removed.length || apply.disabled || !discard()) return
        const {item,index,previous,after} = removed[removed.length - 1]
        const items = read(item.type)
        const unchanged = sources.get(item.type).value === after
        if (!unchanged && duplicate(items,item) && !confirm('已有相似作品，仍要恢复这条记录吗？')) return
        removed.pop()
        showUndo()
        items.splice(index,0,item)
        active = item.type
        save(items, unchanged ? previous : undefined)
    }
    const tabs = new Map()
    const indicator = document.createElement('span')
    indicator.className = 'mea-indicator'
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let transitions = []
    function showCategory() {
        const tab = tabs.get(active)
        const previous = indicator.parentElement
        if (previous === tab) return
        // 快速连点时从下划线当前的位置继续，不排队播放。
        const start = indicator.getBoundingClientRect()
        transitions.forEach(animation => animation.cancel())
        transitions = []
        tab.append(indicator)
        if (!previous || !start.width || reduceMotion.matches || !indicator.animate) return
        const end = indicator.getBoundingClientRect()
        if (!end.width) return
        const timing = {duration:190, easing:'cubic-bezier(.2,.7,.3,1)'}
        const distance = start.left - end.left
        transitions.push(indicator.animate([
            {transform:'translateX(' + distance + 'px) scaleX(' + start.width / end.width + ')'},
            {transform:'none'}
        ], timing))
        const offset = tab.offsetLeft > previous.offsetLeft ? 12 : -12
        for (const element of [get('.mea-list'), get('.mea-empty'), rawFields]) {
            if (element.hidden || !element.offsetHeight) continue
            transitions.push(element.animate([
                {opacity:0.4, transform:'translateX(' + offset + 'px)'},
                {opacity:1, transform:'none'}
            ], timing))
        }
    }
    for (const [type, label] of categories) {
        const tab = document.createElement('button')
        tab.type = 'button'
        tab.append(label, document.createElement('small'))
        tab.onclick = () => {
            if (apply.disabled || active === type || !discard()) return
            active = type
            fill()
            render()
        }
        get('.mea-tabs').append(tab)
        tabs.set(type, tab)
    }
    function read(type = active) {
        const items = JSON.parse(sources.get(type).value)
        if (!Array.isArray(items) || !items.every(item => typeof item?.title === 'string' && item.title.trim() && (!item.type || item.type === type))) throw Error()
        return items.map(item => ({...item,type}))
    }
    function write(type, items) {
        sources.get(type).value = JSON.stringify(items.map(({type,...rest}) => rest),null,2)
    }
    const add = get('.add')
    function openForm(item, index) {
        fill(item, index)
        get('.mea-form').hidden = false
        showCover()
        add.setAttribute('aria-expanded','true')
        get('.mea-mode').textContent = editing < 0 ? '添加作品' : '编辑作品'
        get(editing < 0 ? '[data-key=url]' : '[data-key=title]').focus()
    }
    add.onclick = () => { if (discard()) openForm() }
    get('.mea-empty button').onclick = () => add.click()
    function fill(item = {}, i = -1) {
        cancelLookup()
        get('.mea-form').hidden = true
        add.setAttribute('aria-expanded','false')
        editing = i
        original = version()
        fields.forEach(field => field.value = item[field.dataset.key] || (field.tagName === 'SELECT' ? active : ''))
        initial = snapshot()
        status()
        identify()
        showCover()
        apply.textContent = i < 0 ? '添加到收藏' : '更新作品'
        message.textContent = ''
    }
    function save(items, restoredText) {
        if (restoredText !== undefined) sources.get(active).value = restoredText
        else write(active, items)
        fill()
        render()
        text.dispatchEvent(new Event('input', {bubbles:true}))
        text.dispatchEvent(new Event('change', {bubbles:true}))
        message.textContent = '已更新分类，请保存或发布独立页。'
    }
    function keepVisible(row) {
        const list = row.parentElement
        const bounds = list.getBoundingClientRect()
        const box = row.getBoundingClientRect()
        if (box.top < bounds.top) list.scrollTop += box.top - bounds.top
        else if (box.bottom > bounds.bottom) list.scrollTop += box.bottom - bounds.bottom
    }
    function enableDrag(row, items, start) {
        const handle = document.createElement('button')
        handle.type = 'button'
        handle.className = 'mea-grip'
        handle.textContent = '⠿'
        handle.title = '拖动排序，也可按上下方向键'
        handle.setAttribute('aria-label', '调整《' + items[start].title + '》顺序')
        handle.disabled = items.length < 2
        row.prepend(handle)
        if (handle.disabled) {
            handle.title = '至少两部作品才能排序'
            return
        }
        function reorder(end) {
            if (end === start) return
            items.splice(end, 0, ...items.splice(start,1))
            save(items)
            const moved = panel.querySelectorAll('.mea-grip')[end]
            moved.focus({preventScroll:true})
            keepVisible(moved.parentElement)
        }
        handle.onkeydown = event => {
            if (!['ArrowUp','ArrowDown'].includes(event.key)) return
            event.preventDefault()
            const end = start + (event.key === 'ArrowUp' ? -1 : 1)
            if (end >= 0 && end < items.length && discard()) reorder(end)
        }
        handle.onpointerdown = event => {
            if (event.button !== 0 || !event.isPrimary) return
            if (initial !== snapshot()) {
                message.textContent = '请先确认或取消表单修改，再拖动排序。'
                return
            }
            const list = row.parentElement
            const rows = [...list.children]
            const rects = rows.map(el => el.getBoundingClientRect())
            const {height} = rects[start]
            const origin = event.clientY + list.scrollTop
            const maxScroll = list.scrollHeight - list.clientHeight
            let pointer = event.clientY, frame = 0
            let end = start
            handle.setPointerCapture(event.pointerId)
            list.classList.add('sorting')
            row.classList.add('moving')
            function update() {
                frame = 0
                if (!row.isConnected) return
                const bounds = list.getBoundingClientRect()
                const edge = Math.min(bounds.bottom,innerHeight) - 36
                const top = Math.max(bounds.top,0) + 36
                const speed = Math.max(-12,Math.min(12, pointer > edge ? (pointer-edge)/3 : pointer < top ? (pointer-top)/3 : 0))
                const last = list.scrollTop
                if (speed) list.scrollTop = Math.max(0, Math.min(maxScroll,last+speed))
                if (list.scrollTop !== last) frame = requestAnimationFrame(update)
                const dy = Math.min(rects.at(-1).bottom - rects[start].bottom,
                    Math.max(rects[0].top - rects[start].top, pointer + list.scrollTop - origin))
                end = start
                while (end > 0 && rects[start].top + dy < rects[end-1].top + rects[end-1].height/2) end--
                while (end < rows.length-1 && rects[start].bottom + dy > rects[end+1].top + rects[end+1].height/2) end++
                rows.forEach((el,i) => {
                    const shift = i === start ? dy : i >= end && i < start ? height : i > start && i <= end ? -height : 0
                    el.style.transform = 'translateY(' + shift + 'px)'
                })
            }
            handle.onpointermove = move => {
                pointer = move.clientY
                if (!frame) frame = requestAnimationFrame(update)
            }
            function finish(up) {
                cancelAnimationFrame(frame)
                if (up.type === 'pointerup') {
                    pointer = up.clientY
                    update()
                    cancelAnimationFrame(frame)
                }
                handle.onpointermove = handle.onpointerup = handle.onlostpointercapture = null
                list.classList.remove('sorting')
                row.classList.remove('moving')
                rows.forEach(el => el.style.removeProperty('transform'))
                if (up.type === 'pointerup') reorder(end)
            }
            handle.onpointerup = handle.onlostpointercapture = finish
        }
    }
    const scrollPositions = new Map()
    function render() {
        panel.hidden = template.value !== 'page-collection.php'
        document.documentElement.classList.toggle('mea-collection-editor', !panel.hidden)
        showSource(source.getAttribute('aria-expanded') === 'true')
        if (panel.hidden) return
        if (!ready && !initialize()) {
            apply.disabled = add.disabled = true
            if (!message.textContent) message.textContent = '请先备份现有正文，使用空白页面或有效的旧版收藏数组。'
            return
        }
        status()
        get('.mea-empty').hidden = true
        const list = get('.mea-list')
        if (list.dataset.category && list.childElementCount) scrollPositions.set(list.dataset.category,list.scrollTop)
        list.replaceChildren()
        const groups = new Map()
        for (const [type,label] of categories) {
            try { groups.set(type,read(type)) } catch {
                active = type
                apply.disabled = add.disabled = true
                showSource(true)
                message.textContent = label + ' JSON 格式有误。请检查数组、名称和分类，空分类请填 []。'
                return
            }
        }
        apply.disabled = false
        add.disabled = false
        for (const [type,field] of sources) submitted.get(type).value = field.value
        message.textContent = ''
        get('.mea-tabs').hidden = false
        if (!active) {
            active = [...groups.keys()].find(type => groups.get(type).length) || 'anime'
            fill()
        }
        for (const [type, tab] of tabs) {
            tab.setAttribute('aria-pressed', String(type === active))
            tab.querySelector('small').textContent = groups.get(type).length
        }
        showSource(source.getAttribute('aria-expanded') === 'true')
        const items = groups.get(active)
        get('.mea-empty').hidden = !!items.length
        get('.mea-empty button').textContent = '＋ 添加第一部' + categories.get(active)
        items.forEach((item, i) => {
            const row = document.createElement('div')
            row.className = 'mea-row'
            const title = document.createElement('span')
            title.textContent = item.title
            if (item.meta) {
                const meta = document.createElement('small')
                meta.textContent = item.meta
                title.append(meta)
            }
            row.append(title)
            enableDrag(row,items,i)
            function button(name, action) {
                const btn = document.createElement('button')
                btn.type = 'button'
                btn.textContent = name
                btn.onclick = () => { if (discard()) action() }
                row.append(btn)
            }
            button('编辑', () => openForm(item, i))
            button('上移', () => {
                items[i] = items[i-1]
                items[i-1] = item
                save(items)
                keepVisible(list.children[i-1])
            })
            row.lastElementChild.disabled = i === 0
            button('移除', () => removeItem(items, i))
            list.append(row)
        })
        list.dataset.category = active
        list.scrollTop = scrollPositions.get(active) || 0
        list.tabIndex = list.scrollHeight > list.clientHeight ? 0 : -1
        showCategory()
    }
    get('.fetch').onclick = async () => {
        const input = get('[data-key=url]')
        const link = input.value.trim()
        if (!link) { input.focus(); return }
        const before = snapshot()
        const index = editing
        const body = version()
        const controller = request = new AbortController()
        loading(true)
        message.textContent = '正在获取…'
        try {
            const response = await fetch(endpoint, {method:'POST', signal:controller.signal, body:new URLSearchParams({mea_collection_lookup:link,token})})
            const result = await response.json()
            if (controller !== request) return
            if (before !== snapshot() || index !== editing || body !== version()) {
                message.textContent = '表单有变动，已保留当前内容。'
                return
            }
            if (result.error) { message.textContent = result.error; return }
            const note = get('[data-key=note]').value
            for (const field of fields) field.value = result[field.dataset.key] || ''
            get('[data-key=note]').value = note
            identify()
            showCover()
            status()
            message.textContent = '已获取，请核对并保存作品。'
        } catch { if (!controller.signal.aborted) message.textContent = '获取失败，请检查登录状态或手动填写。' }
        finally { if (request === controller) cancelLookup() }
    }
    apply.onclick = () => {
        if (editing >= 0 && original !== version()) { message.textContent = '分类数据已改变，请重新选择作品。'; return }
        if (request) return
        const item = currentItem()
        if (!item.title) { message.textContent = '请填写作品名称。'; return }
        if ([item.url, item.cover].some(value => value && !parseLink(value))) {
            message.textContent = '请填写完整的 HTTP 或 HTTPS 地址。'; return
        }
        const items = read(item.type)
        if (identify() && !confirm('发现重复作品，仍要保存这条记录吗？')) return
        if (editing < 0) items.unshift(item)
        else if (active === item.type) items[editing] = {...items[editing],...item}
        else {
            const from = read()
            const [moved] = from.splice(editing,1)
            write(active,from)
            items.unshift({...moved,...item})
        }
        const target = active === item.type ? editing : -1
        active = item.type
        save(items)
        const list = get('.mea-list')
        if (target < 0) list.scrollTop = 0
        else keepVisible(list.children[target])
    }
    get('.clear').onclick = () => { if (discard()) { fill(); add.focus() } }
    template.addEventListener('change', render)
    text.addEventListener('input', () => { if (!ready) render() })
    render()
})()
