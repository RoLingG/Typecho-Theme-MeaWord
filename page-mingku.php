<?php
/**
 * 命苦TV语录
 *
 * @package custom
 */
if (!defined('__TYPECHO_ROOT_DIR__')) exit;
$this->need('common/header.php');
?>

<div class="mk-fullscreen-wrap">
    <img class="mk-char mk-char-left" src="<?php $this->options->themeUrl('assets/mingku-quotes/14jiang.png'); ?>" alt="" aria-hidden="true">
    <img class="mk-char mk-char-right" src="<?php $this->options->themeUrl('assets/mingku-quotes/gudaba.png'); ?>" alt="" aria-hidden="true">

    <div class="mk-stage">
        <div class="mk-hero">
            <h2 class="mk-hero-title">命苦TV语录</h2>
            <p class="mk-hero-sub">14酱 与 咕哒白 的日常</p>
        </div>
        <div id="mingku-quote"></div>

        <div class="mk-source-tag">
            语录和人森形象来源：<a href="https://space.bilibili.com/3546683898071320" target="_blank" rel="noopener noreferrer">@Kyui丶 (Bilibili)</a>
        </div>
    </div>
</div>

<link rel='stylesheet' id='mingku-quote-theme' href='<?php $this->options->themeUrl('assets/mingku-quotes/style.css?ver=4.1.0'); ?>' type='text/css' media='all' />
<script type="text/javascript" src="<?php $this->options->themeUrl('assets/mingku-quotes/quotes-data.js'); ?>"></script>
<script type="text/javascript" src="<?php $this->options->themeUrl('assets/mingku-quotes/script.js?ver=4.1.0'); ?>"></script>

<style>
/* 确保 nei_top 具备相对定位和裁剪，且不干扰内部原有内容 */
.nei_top {
  position: relative !important;
  overflow: hidden !important;
}

/* 动态挂载到 nei_top 内的画布容器 */
.nei-kaomoji-field {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  pointer-events: none;
}

/* 颜文字样式（配色匹配你的浅色与主题暗色） */
.km-nei-item {
  position: absolute;
  color: rgba(255, 255, 255, 0.65); /* 在 nei_top 的色块背景上使用白色半透明非常清新 */
  font-family: monospace, sans-serif;
  white-space: nowrap;
  user-select: none;
  will-change: transform;
  transition: color 0.15s ease;
  pointer-events: none;
}

/* 被鼠标击飞瞬间的视觉亮化 */
.km-nei-item.hit {
  color: #ffffff;
  text-shadow: 0 0 10px rgba(255, 255, 255, 0.8);
}

.mk-char {
  position: fixed;
  bottom: 0;
  z-index: 0;
  height: min(72vh, 760px);
  width: auto;
  opacity: 0.16;
  pointer-events: none;
  user-select: none;
}
.mk-char-left { left: 4vw; }
.mk-char-right { right: 3vw; }
html.dark .mk-char { opacity: 0.1; }

.mk-stage {
  position: relative;
  z-index: 1;
  display: flex !important;
  flex-direction: column !important;
  align-items: center !important;
  width: 100%;
}

.mk-hero {
  width: 100%;
  text-align: center;
  margin-bottom: 2.5rem;
}
.mk-hero-title {
  margin: 0;
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 700;
  letter-spacing: 0.35em;
  text-indent: 0.35em;
  color: #1e293b;
}
.mk-hero-title::after {
  content: "";
  display: block;
  width: 350px;
  height: 4px;
  margin: 0.9rem auto 0;
  border-radius: 999px;
  background: #52a468;
}
.mk-hero-sub {
  margin: 0.8rem 0 0;
  font-size: 0.95rem;
  letter-spacing: 0.12em;
  color: #64748b;
}
html.dark .mk-hero-title { color: #f1f5f9; }
html.dark .mk-hero-sub { color: #94a3b8; }

@media (max-width: 992px) {
  .mk-char { display: none; }
  .mk-hero { margin-bottom: 1.5rem; }
}

.mk-source-tag {
  margin-top: 1rem;
  font-size: 0.85rem;
  color: #94a3b8;
  text-align: right;
  width: 100%;
  max-width: 680px;
  padding-right: 0.5rem;
}

.mk-source-tag a {
  color: #52a468;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s ease;
}

.mk-source-tag a:hover {
  color: #00aeec;
  text-decoration: underline;
}

html.dark .mk-source-tag { color: #64748b; }
</style>

<script>
document.addEventListener('keydown', function(e) {
  if (e.code !== 'Space' || e.target !== document.body || e.defaultPrevented ||
      e.isComposing || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;

  const refresh = document.querySelector('#mingku-quote .mkq-refresh');
  if (!refresh) return;
  e.preventDefault();
  if (!e.repeat) refresh.click();
});

document.addEventListener('DOMContentLoaded', function() {
  // 核心破框注入：向上查找并捕获 header/页面的 .nei_top 容器
  const neiTop = document.querySelector('.nei_top');
  if (!neiTop) return;

  // 挂载专属画布到 nei_top 内部
  const field = document.createElement('div');
  field.className = 'nei-kaomoji-field';
  neiTop.appendChild(field);

  // 颜文字字库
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
  // nei_top 区域高度 150px，维持 16-20 个可以在全屏宽度的条带里漂浮得非常精致
  const count = 18; 
  let mouse = { x: -9999, y: -9999, vx: 0, vy: 0, lastX: -9999, lastY: -9999 };
  const hitRadius = 26;

  // 1. 初始化颜文字节点
  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.className = 'km-nei-item';
    el.textContent = kaomojis[Math.floor(Math.random() * kaomojis.length)];
    field.appendChild(el);

    const size = Math.random() * 3 + 12; // 12px ~ 15px
    el.style.fontSize = size + 'px';

    items.push({
      el: el,
      x: Math.random() * (neiTop.clientWidth - 80) + 20,
      y: Math.random() * (neiTop.clientHeight - 20) + 10,
      baseVy: - (Math.random() * 0.3 + 0.15),
      baseVx: (Math.random() - 0.5) * 0.2,
      vx: 0,
      vy: 0,
      rot: 0,
      vRot: 0
    });
  }

  // 2. 捕获鼠标在 nei_top 区域内的位置与划过速度
  neiTop.addEventListener('mousemove', (e) => {
    const rect = neiTop.getBoundingClientRect();
    const currentX = e.clientX - rect.left;
    const currentY = e.clientY - rect.top;

    if (mouse.lastX !== -9999) {
      mouse.vx = currentX - mouse.lastX;
      mouse.vy = currentY - mouse.lastY;
    }

    mouse.x = currentX;
    mouse.y = currentY;
    mouse.lastX = currentX;
    mouse.lastY = currentY;
  });

  neiTop.addEventListener('mouseleave', () => {
    mouse.x = -9999;
    mouse.y = -9999;
    mouse.lastX = -9999;
    mouse.lastY = -9999;
    mouse.vx = 0;
    mouse.vy = 0;
  });

  // 3. 渲染物理运动与碰撞
  function render() {
    const width = neiTop.clientWidth;
    const height = neiTop.clientHeight;
    const mouseSpeed = Math.hypot(mouse.vx, mouse.vy);

    items.forEach(item => {
      const centerX = item.x + 22;
      const centerY = item.y + 8;
      
      const dx = centerX - mouse.x;
      const dy = centerY - mouse.y;
      const dist = Math.hypot(dx, dy);

      // 击飞判断：挥动速度 > 1.2 且 贴近字形
      if (dist < hitRadius && mouseSpeed > 1.2) {
        item.el.classList.add('hit');

        const mouseAngle = Math.atan2(mouse.vy, mouse.vx);
        const hitAngle = Math.atan2(dy, dx);
        const impulse = Math.min(mouseSpeed * 0.65, 20); 

        item.vx = Math.cos(mouseAngle) * impulse * 0.7 + Math.cos(hitAngle) * impulse * 0.3;
        item.vy = Math.sin(mouseAngle) * impulse * 0.7 + Math.sin(hitAngle) * impulse * 0.3;
        item.vRot = (Math.random() - 0.5) * impulse * 2.2;
      } else {
        item.el.classList.remove('hit');
      }

      item.x += item.baseVx + item.vx;
      item.y += item.baseVy + item.vy;
      item.rot += item.vRot;

      // 惯性与自转阻尼
      item.vx *= 0.91;
      item.vy *= 0.91;
      item.vRot *= 0.88;

      // 边界越界判定（只在 150px 高度的 nei_top 范围里飘飞和循环）
      if (item.y < -30 || item.x < -80 || item.x > width + 80) {
        item.y = height + 10;
        item.x = Math.random() * (width - 80) + 20;
        item.vx = 0;
        item.vy = 0;
        item.rot = 0;
        item.vRot = 0;
        item.el.textContent = kaomojis[Math.floor(Math.random() * kaomojis.length)];
      }

      item.el.style.transform = `translate3d(${item.x}px, ${item.y}px, 0) rotate(${item.rot}deg)`;
    });

    mouse.vx *= 0.5;
    mouse.vy *= 0.5;

    requestAnimationFrame(render);
  }

  requestAnimationFrame(render);
});
</script>

<?php $this->need('common/footer.php');?>