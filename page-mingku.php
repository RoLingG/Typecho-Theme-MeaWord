<?php
/**
 * 命苦TV语录
 *
 * @package custom
 */
if (!defined('__TYPECHO_ROOT_DIR__')) exit;
$meaMingku = true;
require __DIR__ . '/common/header.php';
?>

<main class="mk-fullscreen-wrap">
    <div class="mk-stage">
        <div class="mk-hero">
            <h2 class="mk-hero-title">命苦TV语录</h2>
            <p class="mk-hero-sub">14酱 与 咕哒白 的日常</p>
        </div>
        <div id="mingku-quote">
            <div class="mkq-card">
                <div class="mkq-quote-mark" aria-hidden="true">“</div>
                <div class="mkq-text-area"></div>
                <div class="mkq-bottom">
                    <span class="mkq-author"></span>
                    <button type="button" class="mkq-refresh" title="换一句">
                        <span class="mkq-refresh-icon" aria-hidden="true">↻</span>
                        换一句
                    </button>
                </div>
            </div>
        </div>

        <div class="mk-source-tag">
            语录和人森形象来源：<a href="https://space.bilibili.com/3546683898071320" target="_blank" rel="noopener noreferrer">@Kyui丶 (Bilibili)</a>
        </div>

        <div class="mk-char-actor mk-char-actor-left" id="mk-actor-left" aria-hidden="true">
            <div class="mk-char-shadow"></div>
            <svg class="mk-gloom-lines" viewBox="0 0 120 60">
                <g stroke="#64748b" stroke-width="2.6" stroke-linecap="round" opacity=".75">
                    <line x1="22" y1="6" x2="22" y2="38"/><line x1="38" y1="12" x2="38" y2="52"/>
                    <line x1="56" y1="4" x2="56" y2="44"/><line x1="76" y1="10" x2="76" y2="48"/>
                    <line x1="94" y1="6" x2="94" y2="36"/>
                </g>
            </svg>
            <svg class="mk-char-bubble" viewBox="0 0 72 64"></svg>
            <div class="mk-char-breathe">
                <div class="mk-char-puppet">
                    <picture class="mk-char-wrap">
                        <source media="(min-width: 993px)" type="image/webp" srcset="<?php $this->options->themeUrl('assets/mingku-quotes/14jiang.webp'); ?>">
                        <source media="(min-width: 993px)" srcset="<?php $this->options->themeUrl('assets/mingku-quotes/14jiang.png'); ?>">
                        <img class="mk-char" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" width="720" height="720" alt="" decoding="async" fetchpriority="low">
                    </picture>
                </div>
            </div>
        </div>

        <div class="mk-char-actor mk-char-actor-right" id="mk-actor-right" aria-hidden="true">
            <div class="mk-char-shadow"></div>
            <svg class="mk-gloom-lines" viewBox="0 0 120 60">
                <g stroke="#64748b" stroke-width="2.6" stroke-linecap="round" opacity=".75">
                    <line x1="22" y1="6" x2="22" y2="38"/><line x1="38" y1="12" x2="38" y2="52"/>
                    <line x1="56" y1="4" x2="56" y2="44"/><line x1="76" y1="10" x2="76" y2="48"/>
                    <line x1="94" y1="6" x2="94" y2="36"/>
                </g>
            </svg>
            <svg class="mk-char-bubble" viewBox="0 0 72 64"></svg>
            <div class="mk-char-breathe">
                <div class="mk-char-puppet">
                    <picture class="mk-char-wrap">
                        <source media="(min-width: 993px)" type="image/webp" srcset="<?php $this->options->themeUrl('assets/mingku-quotes/gudaba.webp'); ?>">
                        <source media="(min-width: 993px)" srcset="<?php $this->options->themeUrl('assets/mingku-quotes/gudaba.png'); ?>">
                        <img class="mk-char" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" width="720" height="720" alt="" decoding="async" fetchpriority="low">
                    </picture>
                </div>
            </div>
        </div>
    </div>
    <noscript><style>.mk-char-actor{opacity:1}</style></noscript>
</main>

<script>
(() => {
  // 8 种情绪对应的角色头顶小气泡 SVG（右侧自动镜像外壳让尾巴指向角色，图标保持正向）
  const SHELL_D = 'M36 10c14 0 25 9.6 25 21.5S50 53 36 53c-4 0-7.7-.8-11-2.2L14 57l3.8-10.3C13.5 42.8 11 37.4 11 31.5 11 19.6 22 10 36 10Z';
  const BUBBLES = {
    '自嘲': { fill: '#fff4e5', stroke: '#f59e0b', icon: '<path d="M36 31c0-2.2 2.2-3.6 4.1-2.6 2.3 1.2 2.6 4.6.8 6.6-2.5 2.7-7.1 2.5-9.5-.4-2.8-3.4-2.2-8.7 1.5-11.5 4.2-3.2 10.6-2.3 13.6 2.2" fill="none" stroke="#ea580c" stroke-width="2.8" stroke-linecap="round"/>' },
    '丧':   { raw: '<path d="M22 45h29a9.5 9.5 0 0 0 1.3-18.9A13.5 13.5 0 0 0 26.8 21.5 10.8 10.8 0 0 0 22 45Z" fill="#e2e8f0" stroke="#64748b" stroke-width="3" stroke-linejoin="round"/><path d="M27 51v6M36 52v7M45 51v6" stroke="#64748b" stroke-width="2.8" stroke-linecap="round"/>' },
    '迷糊': { fill: '#e8f6ff', stroke: '#38bdf8', icon: '<path d="M30.5 26.5c0-3.3 2.5-5.5 5.8-5.5 3.1 0 5.5 2 5.5 4.8 0 2.3-1.5 3.6-3.4 4.7-1.5.9-2.2 1.8-2.2 3.5" fill="none" stroke="#0284c7" stroke-width="3.2" stroke-linecap="round"/><circle cx="36.2" cy="41.5" r="2.3" fill="#0284c7"/>' },
    '打趣': { fill: '#e7faee', stroke: '#4ade80', icon: '<path d="M27 30c1.4-2.2 4.2-2.2 5.6 0M39.4 30c1.4-2.2 4.2-2.2 5.6 0M28.5 37c2.2 3.6 12.8 3.6 15 0" fill="none" stroke="#16a34a" stroke-width="2.8" stroke-linecap="round"/>' },
    '嘲讽': { fill: '#fefbe2', stroke: '#eab308', icon: '<path d="m36 19 3.4 8.2 8.6 3.3-8.6 3.3L36 42l-3.4-8.2-8.6-3.3 8.6-3.3Z" fill="#facc15" stroke="#ca8a04" stroke-width="2" stroke-linejoin="round"/>' },
    '说教': { fill: '#fff1db', stroke: '#f59e0b', icon: '<path d="M36 20v13.5" stroke="#d97706" stroke-width="4" stroke-linecap="round"/><circle cx="36" cy="41.2" r="2.5" fill="#d97706"/>' },
    '凶狠': { fill: '#ffe9ea', stroke: '#fb7185', icon: '<path d="M27 24c3 1 5 3 6 6M45 24c-3 1-5 3-6 6M27 40c3-1 5-3 6-6M45 40c-3-1-5-3-6-6" fill="none" stroke="#e11d48" stroke-width="3.2" stroke-linecap="round"/>' },
    '得意': { fill: '#fdebf6', stroke: '#f472b6', icon: '<path d="M30 39.5a3.2 3.2 0 1 1-2.5-3.1V24.5l14-2.5v13.5a3.2 3.2 0 1 1-2.5-3.1v-6.6l-9 1.6" fill="none" stroke="#db2777" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>' },
  };

  function renderBubble(expr, side) {
    const b = BUBBLES[expr] || BUBBLES['自嘲'];
    if (b.raw) return b.raw;
    const shell = `<path d="${SHELL_D}" fill="${b.fill}" stroke="${b.stroke}" stroke-width="3" stroke-linejoin="round"/>`;
    return (side === 'right' ? `<g transform="translate(72 0) scale(-1 1)">${shell}</g>` : shell) + b.icon;
  }

  const actorLeft = document.getElementById('mk-actor-left');
  const actorRight = document.getElementById('mk-actor-right');
  const bubbleLeft = actorLeft?.querySelector('.mk-char-bubble');
  const bubbleRight = actorRight?.querySelector('.mk-char-bubble');
  const cardEl = document.querySelector('#mingku-quote .mkq-card');
  const textArea = document.querySelector('#mingku-quote .mkq-text-area');
  const refreshBtn = document.querySelector('#mingku-quote .mkq-refresh');
  const DEFAULT_BTN_HTML = '<span class="mkq-refresh-icon" aria-hidden="true">↻</span> 换一句';
  const STEP_THRESHOLD = 4;

  let stepEntry = null;
  let stepIndex = 0;

  function triggerAnim(actor, expr) {
    const old = [...actor.classList].filter(c => c.startsWith('anim-'));
    if (old.length) actor.classList.remove(...old);
    void actor.offsetWidth;
    actor.classList.add(`anim-${expr}`);
  }

  function syncActors(entry) {
    if (!entry || !actorLeft || !actorRight) return;
    const turns = entry.turns || [];
    const roles = [...new Set(turns.map(t => t.role))];
    const roleExprs = {};
    turns.forEach(t => { if (t.expression) roleExprs[t.role] = t.expression; });
    const fallback = turns[0]?.expression && BUBBLES[turns[0].expression] ? turns[0].expression : '自嘲';

    const has14 = roles.includes('14酱');
    const hasGuda = roles.includes('咕哒白');

    actorLeft.classList.toggle('is-speaking', has14);
    actorRight.classList.toggle('is-speaking', hasGuda);

    if (has14) {
      const expr = BUBBLES[roleExprs['14酱']] ? roleExprs['14酱'] : fallback;
      actorLeft.dataset.expr = expr;
      bubbleLeft.innerHTML = renderBubble(expr, 'left');
      triggerAnim(actorLeft, expr);
    } else {
      delete actorLeft.dataset.expr;
    }

    if (hasGuda) {
      const expr = BUBBLES[roleExprs['咕哒白']] ? roleExprs['咕哒白'] : fallback;
      actorRight.dataset.expr = expr;
      bubbleRight.innerHTML = renderBubble(expr, 'right');
      triggerAnim(actorRight, expr);
    } else {
      delete actorRight.dataset.expr;
    }
  }

  function syncSingleTurnActor(turn) {
    if (!turn || !actorLeft || !actorRight) return;
    const expr = BUBBLES[turn.expression] ? turn.expression : '自嘲';
    const is14 = turn.role === '14酱';
    const isGuda = turn.role === '咕哒白';
    actorLeft.classList.toggle('is-speaking', is14);
    actorRight.classList.toggle('is-speaking', isGuda);
    if (is14) {
      actorLeft.dataset.expr = expr;
      bubbleLeft.innerHTML = renderBubble(expr, 'left');
      triggerAnim(actorLeft, expr);
    } else {
      delete actorLeft.dataset.expr;
    }
    if (isGuda) {
      actorRight.dataset.expr = expr;
      bubbleRight.innerHTML = renderBubble(expr, 'right');
      triggerAnim(actorRight, expr);
    } else {
      delete actorRight.dataset.expr;
    }
  }

  function updateScrollFade() {
    if (!textArea) return;
    const maxScroll = textArea.scrollHeight - textArea.clientHeight;
    if (maxScroll <= 4) {
      delete textArea.dataset.scrollFade;
      return;
    }
    const atTop = textArea.scrollTop <= 4;
    const atBottom = textArea.scrollTop >= maxScroll - 4;
    if (atTop) textArea.dataset.scrollFade = 'bottom';
    else if (atBottom) textArea.dataset.scrollFade = 'top';
    else textArea.dataset.scrollFade = 'both';
  }
  textArea?.addEventListener('scroll', updateScrollFade, { passive: true });
  window.addEventListener('resize', updateScrollFade, { passive: true });

  function syncStepButton() {
    if (!refreshBtn || !cardEl) return;
    const active = !!(stepEntry && stepIndex < stepEntry.turns.length);
    cardEl.classList.toggle('is-stepping', active);
    refreshBtn.classList.toggle('is-stepping', active);
    if (active) {
      refreshBtn.title = '点击或按空格继续下一句';
      refreshBtn.innerHTML = `<span class="mkq-step-caret" aria-hidden="true">▾</span> 继续 <span class="mkq-step-count">${stepIndex}/${stepEntry.turns.length}</span>`;
    } else {
      refreshBtn.title = '换一句';
      refreshBtn.innerHTML = DEFAULT_BTN_HTML;
    }
  }

  function advanceDialogueStep() {
    if (!stepEntry || !textArea || stepIndex >= stepEntry.turns.length) return false;
    const turnEls = textArea.querySelectorAll('.mkq-turn');
    const nextEl = turnEls[stepIndex];
    const nextTurn = stepEntry.turns[stepIndex];
    if (!nextEl) return false;

    nextEl.classList.remove('mkq-turn-hidden');
    nextEl.classList.add('mkq-turn-pop');
    stepIndex++;
    syncSingleTurnActor(nextTurn);
    syncStepButton();

    requestAnimationFrame(() => {
      textArea.scrollTo({ top: textArea.scrollHeight, behavior: 'smooth' });
      setTimeout(updateScrollFade, 260);
    });
    return true;
  }

  refreshBtn?.addEventListener('click', e => {
    if (stepEntry && stepIndex < stepEntry.turns.length) {
      e.preventDefault();
      e.stopImmediatePropagation();
      advanceDialogueStep();
    }
  }, true);

  textArea?.addEventListener('click', () => {
    if (stepEntry && stepIndex < stepEntry.turns.length) {
      advanceDialogueStep();
    }
  });

  // 监听 script.js 的语录渲染事件（inline 脚本早于 defer 脚本执行，确保首条语录即被捕获）
  document.addEventListener('mingku:quote', e => {
    const entry = e.detail;
    const turns = entry?.turns || [];
    if (entry?.type === 'dialogue' && turns.length >= STEP_THRESHOLD && textArea) {
      stepEntry = entry;
      stepIndex = 1;
      const turnEls = textArea.querySelectorAll('.mkq-turn');
      turnEls.forEach((el, idx) => {
        el.classList.remove('mkq-turn-pop');
        el.classList.toggle('mkq-turn-hidden', idx >= 1);
      });
      if (turnEls[0]) turnEls[0].classList.add('mkq-turn-pop');
      textArea.scrollTop = 0;
      syncSingleTurnActor(turns[0]);
      syncStepButton();
      requestAnimationFrame(updateScrollFade);
    } else {
      stepEntry = null;
      stepIndex = 0;
      syncStepButton();
      syncActors(entry);
      if (textArea) {
        textArea.scrollTop = 0;
        requestAnimationFrame(updateScrollFade);
      }
    }
  });

  document.addEventListener('keydown', e => {
    if (e.code !== 'Space' || e.target !== document.body || e.defaultPrevented ||
        e.isComposing || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (!refreshBtn) return;
    e.preventDefault();
    if (!e.repeat) refreshBtn.click();
  });

  document.addEventListener('DOMContentLoaded', () => {
    // 待主体内容渲染完毕且立绘解码完成后再柔和显影，避免大图先于正文闪现
    document.querySelectorAll('.mk-char-actor').forEach(actor => {
      const img = actor.querySelector('img');
      if (!img) return;
      const reveal = () => {
        if (img.naturalWidth <= 1) return;
        const done = () => requestAnimationFrame(() => actor.classList.add('is-ready'));
        if (typeof img.decode === 'function') img.decode().then(done, done);
        else done();
      };
      if (img.complete && img.naturalWidth > 1) reveal();
      img.addEventListener('load', reveal);
    });

    // 顶部 nei_top 颜文字物理击飞（保留原互动 + 减少动态/后台暂停）
    const neiTop = document.querySelector('.nei_top');
    if (!neiTop) return;

    const field = document.createElement('div');
    field.className = 'nei-kaomoji-field';
    neiTop.appendChild(field);

    const kaomojis = [
      '(´-ι_-｀)', '( ;´-ω-)', '……', '( T_T )', '╮(╯_╰)╭',
      '(;´д｀)', '_(:3」∠)_', '(・_・;)', '(´;ω;`)', '(x_x)',
      '(´･_･`)', '(;￢_￢)', '(¬_¬")', '┐(´—`)┌', '(•́⍛•̀)',
      '(°_°)', '(⊙_⊙)', '( ˙-˙ )', '(='+'_'+'=)', '(='+'='+'=;)',
      '( ºΔº )', '( ;￣3￣)', '(￣ω￣;)', '(°ㅂ°)', '(;¬_¬)',
      '(°ロ°)', '(;*△*)', '(>_<)', '(つд⊂)', '(¡¡¡ºДº)',
      '(ﾟДﾟ;)', '(ノдヽ)', '(;ﾟДﾟ)', '(|||_|_)', '(>人<)',
      'm(_ _)m', 'orz', '_(┐«ε:)_', '(>_<)ゞ', '(-_-)zzZ',
      '( ;∀;)', '(つ∀-) ', '┐(´∀`)┌', '(￣^￣)', '(;´∀`)',
      '(•̀ᴗ•́)و', '( ಠ_ಠ )', '(;´_ゝ`)', '(¬‿¬)', '( ˘ω˘ )'
    ];

    const items = [];
    const count = 18;
    const mouse = { x: -9999, y: -9999, vx: 0, vy: 0, lastX: -9999, lastY: -9999 };
    const hitRadius = 26;
    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let fieldW = neiTop.clientWidth || 800;
    let fieldH = neiTop.clientHeight || 150;
    const syncFieldSize = () => {
      fieldW = neiTop.clientWidth || fieldW;
      fieldH = neiTop.clientHeight || fieldH;
    };
    if (window.ResizeObserver) new ResizeObserver(syncFieldSize).observe(neiTop);
    else window.addEventListener('resize', syncFieldSize, { passive: true });

    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      el.className = 'km-nei-item';
      el.textContent = kaomojis[Math.floor(Math.random() * kaomojis.length)];
      field.appendChild(el);
      el.style.fontSize = (Math.random() * 3 + 12) + 'px';

      const x = Math.random() * Math.max(80, fieldW - 80) + 20;
      const y = Math.random() * Math.max(30, fieldH - 20) + 10;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;

      items.push({
        el: el, x: x, y: y, hit: false,
        baseVy: -(Math.random() * 0.3 + 0.15),
        baseVx: (Math.random() - 0.5) * 0.2,
        vx: 0, vy: 0, rot: 0, vRot: 0
      });
    }

    if (reducedMotion) return;

    neiTop.addEventListener('mousemove', e => {
      const rect = neiTop.getBoundingClientRect();
      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;
      if (mouse.lastX !== -9999) {
        mouse.vx = cx - mouse.lastX;
        mouse.vy = cy - mouse.lastY;
      }
      mouse.x = cx; mouse.y = cy;
      mouse.lastX = cx; mouse.lastY = cy;
    });

    neiTop.addEventListener('mouseleave', () => {
      mouse.x = mouse.y = mouse.lastX = mouse.lastY = -9999;
      mouse.vx = mouse.vy = 0;
    });

    let rafId = 0;
    let inView = true;
    function startRaf() {
      if (!rafId && !document.hidden && inView) rafId = requestAnimationFrame(render);
    }
    function render() {
      if (document.hidden || !inView) {
        rafId = 0;
        return;
      }
      const width = fieldW;
      const height = fieldH;
      const mouseSpeed = Math.hypot(mouse.vx, mouse.vy);

      items.forEach(item => {
        const dx = (item.x + 22) - mouse.x;
        const dy = (item.y + 8) - mouse.y;
        const dist = Math.hypot(dx, dy);

        if (dist < hitRadius && mouseSpeed > 1.2) {
          if (!item.hit) { item.hit = true; item.el.classList.add('hit'); }
          const mouseAngle = Math.atan2(mouse.vy, mouse.vx);
          const hitAngle = Math.atan2(dy, dx);
          const impulse = Math.min(mouseSpeed * 0.65, 20);
          item.vx = Math.cos(mouseAngle) * impulse * 0.7 + Math.cos(hitAngle) * impulse * 0.3;
          item.vy = Math.sin(mouseAngle) * impulse * 0.7 + Math.sin(hitAngle) * impulse * 0.3;
          item.vRot = (Math.random() - 0.5) * impulse * 2.2;
        } else if (item.hit) {
          item.hit = false;
          item.el.classList.remove('hit');
        }

        item.x += item.baseVx + item.vx;
        item.y += item.baseVy + item.vy;
        item.rot += item.vRot;
        item.vx *= 0.91;
        item.vy *= 0.91;
        item.vRot *= 0.88;

        if (item.y < -30 || item.x < -80 || item.x > width + 80) {
          item.y = height + 10;
          item.x = Math.random() * Math.max(80, width - 80) + 20;
          item.vx = item.vy = item.rot = item.vRot = 0;
          item.el.textContent = kaomojis[Math.floor(Math.random() * kaomojis.length)];
        }

        item.el.style.transform = `translate3d(${item.x}px, ${item.y}px, 0) rotate(${item.rot}deg)`;
      });

      mouse.vx *= 0.5;
      mouse.vy *= 0.5;
      rafId = requestAnimationFrame(render);
    }

    if (window.IntersectionObserver) {
      new IntersectionObserver(entries => {
        inView = entries[0]?.isIntersecting ?? true;
        if (inView) startRaf();
      }).observe(neiTop);
    }
    document.addEventListener('visibilitychange', startRaf);

    startRaf();
  });
})();
</script>

<script defer src="<?php $this->options->themeUrl('assets/mingku-quotes/quotes-data.js?ver=4.3.1'); ?>"></script>
<script defer src="<?php $this->options->themeUrl('assets/mingku-quotes/script.js?ver=4.3.0'); ?>"></script>

<?php require __DIR__ . '/common/footer.php'; ?>
