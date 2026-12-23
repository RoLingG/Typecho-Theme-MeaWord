(function (global) {
  "use strict";

  var CONFIG = {
    containerId: "mingku-quote", // 挂载点 id，不存在则自动创建
    useApi: false,               // true 时从 apiUrl 拉取语录
    apiUrl: "",                  // 接口需返回 { source, type, turns }
  };

  // 引脚本前定义 window.MINGKU_QUOTE_CONFIG 可覆盖以上配置
  var USER_CONFIG = global.MINGKU_QUOTE_CONFIG || {};
  var customCss = USER_CONFIG.css || "";
  ["useApi", "apiUrl", "containerId"].forEach(function (k) {
    if (USER_CONFIG[k] !== undefined) CONFIG[k] = USER_CONFIG[k];
  });

  // 动画时长（毫秒），需与 keyframes 时长一致
  var EXIT_MS = 260;
  var ENTER_MS = 400;

  // 页面已主动 link 主题时跳过内建样式注入，避免重复覆盖
  if (!global.document.getElementById("mingku-quote-theme")) {
    injectStyles(buildDefaultCss());
  }
  // 自定义样式追加在后，优先级最高
  if (customCss) injectStyles(customCss);

  var container = null;
  var lastIndex = -1;
  var allowRepeat = false;
  // 动画定时器句柄，连点时取消上一段再重启，不吞点击
  var exitTimer = null;
  var enterTimer = null;
  var spinTimer = null;

  init();

  function init() {
    container = document.getElementById(CONFIG.containerId);
    if (!container) {
      container = document.createElement("div");
      container.id = CONFIG.containerId;
      document.body.appendChild(container);
    }

    // 固定骨架：若页面已预渲染骨架则直接复用，避免首屏重复重建引起闪动
    if (!container.querySelector(".mkq-card")) {
      container.innerHTML =
        '<div class="mkq-card">' +
        '  <div class="mkq-quote-mark" aria-hidden="true">“</div>' +
        '  <div class="mkq-text-area"></div>' +
        '  <div class="mkq-bottom">' +
        '    <span class="mkq-author"></span>' +
        '    <button type="button" class="mkq-refresh" title="换一句">' +
        '      <span class="mkq-refresh-icon" aria-hidden="true">↻</span>' +
        "      换一句" +
        "    </button>" +
        "  </div>" +
        "</div>";
    }

    var btn = container.querySelector(".mkq-refresh");
    if (btn) {
      btn.addEventListener("click", function () {
        clearTimeout(spinTimer); // 连点时重启旋转动画
        btn.classList.add("mkq-spinning");
        spinTimer = setTimeout(function () {
          btn.classList.remove("mkq-spinning");
        }, ENTER_MS + 120);
        next(true);
      });
    }

    next(false); // 首次加载直接落位，不播动画
  }

  // 切换一条，animate 控制是否播两拍动效
  function next(animate) {
    if (CONFIG.useApi) {
      fetchFromAPI(animate);
    } else {
      render(randomFromLocal(), animate);
    }
  }

  // 本地随机，避开上一条
  function randomFromLocal() {
    var list = global.MINGKU_QUOTES || [];
    if (list.length === 0) {
      lastIndex = -1;
      return emptyEntry("语录为空，请先运行 tools/generate-quotes.js 生成 quotes-data.js。");
    }
    allowRepeat = list.length < 2;
    var i;
    if (!allowRepeat && list.length > 1) {
      do { i = Math.floor(Math.random() * list.length); } while (i === lastIndex);
    } else {
      i = Math.floor(Math.random() * list.length);
    }
    lastIndex = i;
    return list[i];
  }

  // 后端接口需返回 {source,type,turns}，旧格式 {text,author} 由 normalizeEntry 兜底
  function fetchFromAPI(animate) {
    fetch(CONFIG.apiUrl)
      .then(function (res) { return res.json(); })
      .then(function (d) { render(d, animate); })
      .catch(function () {
        render(emptyEntry("网络开小差了，稍后再试 ~"), animate);
      });
  }

  // 空态与错误态兜底
  function emptyEntry(text) {
    return {
      source: "命苦TV",
      type: "single",
      turns: [{ role: "14酱", text: text, expression: "" }],
    };
  }

  // 统一数据模型，兼容使用者自写的旧格式 {text,author}
  function normalizeEntry(entry) {
    if (entry && entry.turns && entry.turns.length) return entry;
    if (entry && entry.text) {
      return {
        source: "命苦TV",
        type: "single",
        turns: [{ role: entry.author || "14酱", text: entry.text, expression: "" }],
      };
    }
    return emptyEntry("数据格式不正确，请检查 quotes-data.js。");
  }

  // 语录文本来自数据文件，注入 innerHTML 前必须转义
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function render(entry, animate) {
    if (!container) return;
    entry = normalizeEntry(entry);

    var area = container.querySelector(".mkq-text-area");
    var authorEl = container.querySelector(".mkq-author");
    var cardEl = container.querySelector(".mkq-card");

    // type 为 dialogue 且有多个说话人时按对话渲染
    var isDialogue = entry.type === "dialogue" && entry.turns.length > 1;
    if (cardEl) cardEl.classList.toggle("mkq-dialogue", isDialogue);

    var areaHtml;
    var metaHtml;

    if (isDialogue) {
      // 14酱 固定在右侧，没有 14酱 的对白按角色出现顺序交替分侧
      var sides = {};
      var otherCount = 0;
      entry.turns.forEach(function (t) {
        if (sides[t.role] !== undefined) return;
        if (t.role === "14酱") {
          sides[t.role] = "own";
        } else {
          sides[t.role] = otherCount % 2 === 0 ? "other" : "own";
          otherCount++;
        }
      });
      areaHtml = entry.turns
        .map(function (t) {
          return (
            '<div class="mkq-turn ' + (sides[t.role] === "own" ? "mkq-turn-own" : "mkq-turn-other") + '">' +
            '<div class="mkq-bubble">' +
            '<span class="mkq-role" data-role="' + esc(t.role) + '">' + esc(t.role) + "</span>" +
            '<span class="mkq-msg">' + esc(t.text) + "</span>" +
            "</div>" +
            "</div>"
          );
        })
        .join("");
      metaHtml = '<span class="mkq-source">出自于——「' + esc(entry.source || "命苦TV") + "」</span>";
    } else {
      var t0 = entry.turns[0];
      areaHtml = '<p class="mkq-text">' + esc(t0.text) + "</p>";
      metaHtml =
        '<span class="mkq-role" data-role="' + esc(t0.role) + '">' + esc(t0.role) + "</span>" +
        '<span class="mkq-meta-sep">·</span>' +
        '<span class="mkq-source">出自于——「' + esc(entry.source || "命苦TV") + "」</span>";
    }

    function notifyRendered() {
      try {
        document.dispatchEvent(new CustomEvent("mingku:quote", { detail: entry }));
      } catch (e) {}
    }

    // 正文与底部元信息同步切换，连点时取消上一段动画再重启，不吞点击
    var els = [area, authorEl];
    if (animate) {
      clearTimeout(exitTimer);
      clearTimeout(enterTimer);
      els.forEach(function (el) { el.classList.remove("mkq-exit", "mkq-enter"); });
      void area.offsetWidth; // 强制重排，保证动画可重新触发
      els.forEach(function (el) { el.classList.add("mkq-exit"); });
      exitTimer = setTimeout(function () {
        area.innerHTML = areaHtml;
        authorEl.innerHTML = metaHtml;
        notifyRendered();
        els.forEach(function (el) { el.classList.remove("mkq-exit"); });
        els.forEach(function (el) { el.classList.add("mkq-enter"); });
        enterTimer = setTimeout(function () {
          els.forEach(function (el) { el.classList.remove("mkq-enter"); });
        }, ENTER_MS);
      }, EXIT_MS);
    } else {
      area.innerHTML = areaHtml;
      authorEl.innerHTML = metaHtml;
      notifyRendered();
    }
  }

  // 动态改写配置后调用，重新拉取一条
  function setConfig(newConfig) {
    if (newConfig.useApi !== undefined) CONFIG.useApi = newConfig.useApi;
    if (newConfig.apiUrl !== undefined) CONFIG.apiUrl = newConfig.apiUrl;
    next(true);
  }

  // 幂等注入 style 标签，带 id 防重复
  function injectStyles(cssText) {
    var styleId = "mingku_quote_style";
    var style = document.getElementById(styleId);
    if (!style) {
      style = document.createElement("style");
      style.id = styleId;
      document.head.appendChild(style);
    }
    style.textContent += cssText;
  }

  // 内建默认样式，与 css/style.css 默认的暖金深色主题保持一致
  function buildDefaultCss() {
    var cid = "#" + CONFIG.containerId;
    return (
      cid + "{" +
      "--mkq-card-bg:linear-gradient(165deg,rgba(38,46,64,.72),rgba(25,31,45,.82));" +
      "--mkq-card-border:rgba(255,255,255,.12);" +
      "--mkq-shadow:0 24px 60px rgba(0,0,0,.5),0 0 0 1px rgba(0,0,0,.25);" +
      "--mkq-radius:22px;--mkq-padding:44px 40px 30px;--mkq-width:520px;--mkq-height:330px;" +
      "--mkq-font:system-ui,'PingFang SC','Microsoft YaHei',sans-serif;" +
      "--mkq-text-color:#f3f4f8;--mkq-text-size:20px;--mkq-volume:1.75;" +
      "--mkq-max-lines:4;--mkq-dialogue-size:16px;" +
      // 角色名配色
      "--mkq-role-14:#fbbf24;--mkq-role-gudaba:#f472b6;--mkq-role-other:#93c5fd;" +
      "--mkq-author-color:rgba(243,244,248,.55);--mkq-author-size:14px;" +
      "--mkq-quote-mark:rgba(251,191,36,.6);" +
      "--mkq-bubble-other-bg:rgba(255,255,255,.08);" +
      "--mkq-bubble-other-border:rgba(255,255,255,.12);--mkq-bubble-other-color:#f3f4f8;" +
      "--mkq-accent:linear-gradient(135deg,#fbbf24,#f59e0b);--mkq-accent-text:#3b2c05;" +
      "--mkq-accent-shadow:0 8px 24px rgba(245,158,11,.35);" +
      "}" +
      cid + " .mkq-card{margin:0 auto;width:var(--mkq-width,520px);height:var(--mkq-height,330px);" +
      "max-width:100%;padding:var(--mkq-padding);border-radius:var(--mkq-radius);" +
      "background:var(--mkq-card-bg);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);" +
      "border:1px solid var(--mkq-card-border);box-shadow:var(--mkq-shadow),inset 0 1px 0 rgba(255,255,255,.09);" +
      "color:var(--mkq-text-color);text-align:center;position:relative;overflow:hidden;" +
      "font-family:var(--mkq-font);box-sizing:border-box;display:flex;flex-direction:column;}" +
      cid + " .mkq-card *," + cid + " .mkq-card *::before," + cid + " .mkq-card *::after{box-sizing:border-box;}" +
      cid + " .mkq-quote-mark{flex:0 0 auto;font-size:76px;line-height:.5;color:var(--mkq-quote-mark);" +
      "font-family:Georgia,serif;margin:0 0 6px;user-select:none;}" +
      // 对话模式不加高卡片，与单句共用 --mkq-height 保持不变形，靠小字号和溢出裁剪适配
      cid + " .mkq-text-area{flex:1 1 auto;min-width:0;min-height:0;flex-direction:column;" +
      "display:flex;align-items:center;justify-content:center;overflow:hidden;margin:0 0 26px;}" +
      cid + " .mkq-text{width:100%;min-width:0;font-size:var(--mkq-text-size);line-height:var(--mkq-volume);" +
      "letter-spacing:1px;margin:0;display:-webkit-box;-webkit-box-orient:vertical;" +
      "-webkit-line-clamp:var(--mkq-max-lines);overflow:hidden;}" +
      // 对话气泡用 IM 式左右布局
      cid + " .mkq-turn{width:100%;min-width:0;margin:0;text-align:left;display:flex;}" +
      cid + " .mkq-turn-own{justify-content:flex-end;}" +
      cid + " .mkq-turn-other{justify-content:flex-start;}" +
      cid + " .mkq-bubble{max-width:82%;min-width:0;padding:8px 12px;border-radius:12px;" +
      "font-size:var(--mkq-dialogue-size,var(--mkq-text-size));line-height:1.55;" +
      "letter-spacing:.5px;word-break:break-word;}" +
      cid + " .mkq-turn-own .mkq-bubble{background:linear-gradient(135deg,#fbbf24,#f59e0b);" +
      "color:#3b2c05;border-bottom-right-radius:4px;}" +
      cid + " .mkq-turn-other .mkq-bubble{background:var(--mkq-bubble-other-bg);" +
      "border:1px solid var(--mkq-bubble-other-border);color:var(--mkq-bubble-other-color);" +
      "border-bottom-left-radius:4px;}" +
      cid + " .mkq-turn + .mkq-turn{margin-top:10px;}" +
      cid + " .mkq-bubble .mkq-role{font-size:.9em;}" +
      cid + " .mkq-bubble .mkq-role::after{content:'：';margin:0 4px 0 2px;}" +
      cid + " .mkq-turn-own .mkq-bubble .mkq-role{color:#3b2c05;}" +
      // 角色名按 data-role 属性映射主题变量
      cid + " .mkq-role{font-weight:600;}" +
      cid + ' .mkq-role[data-role="14酱"]{color:var(--mkq-role-14);}' +
      cid + ' .mkq-role[data-role="咕哒白"]{color:var(--mkq-role-gudaba);}' +
      cid + ' .mkq-role[data-role="他人"]{color:var(--mkq-role-other);}' +
      cid + " .mkq-bottom{flex:0 0 auto;display:flex;align-items:center;justify-content:flex-start;" +
      "border-top:1px solid var(--mkq-card-border);padding-top:16px;}" +
      cid + " .mkq-author{flex:1 1 auto;min-width:0;font-size:var(--mkq-author-size);" +
      "color:var(--mkq-author-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}" +
      cid + " .mkq-author .mkq-role{font-size:var(--mkq-author-size);}" +
      cid + " .mkq-meta-sep{margin:0 6px;}" +
      cid + " .mkq-source{color:var(--mkq-author-color);}" +
      // 换一句按钮悬浮右上角，不与底部出处争行
      cid + " .mkq-refresh{position:absolute;top:16px;right:16px;display:inline-flex;" +
      "align-items:center;gap:6px;padding:9px 18px;" +
      "font-size:14px;color:var(--mkq-accent-text);background:var(--mkq-accent);border:none;" +
      "border-radius:999px;cursor:pointer;font-weight:600;line-height:1;" +
      "transition:transform .15s ease,background-color .2s ease,box-shadow .2s ease;}" +
      cid + " .mkq-refresh:hover{transform:translateY(-1px);" +
      "box-shadow:var(--mkq-accent-shadow),0 0 0 1px rgba(255,255,255,.12);}" +
      cid + " .mkq-refresh:active{transform:translateY(0);}" +
      cid + " .mkq-refresh-icon{display:inline-block;line-height:1;font-size:16px;}" +
      cid + " .mkq-refresh.mkq-spinning .mkq-refresh-icon{animation:mkq_spin .5s ease;}" +
      // 两拍动效从两边收拢再从中间展开，正文与底部元信息同步
      cid + " .mkq-text-area.mkq-exit," + cid + " .mkq-author.mkq-exit{" +
      "animation:mkq_exit " + (EXIT_MS / 1000) + "s ease forwards;transform-origin:center;}" +
      cid + " .mkq-text-area.mkq-enter," + cid + " .mkq-author.mkq-enter{" +
      "animation:mkq_enter " + (ENTER_MS / 1000) + "s ease;transform-origin:center;}" +
      "@keyframes mkq_exit{from{opacity:1;transform:scaleX(1);}" +
      "to{opacity:0;transform:scaleX(0);}}" +
      "@keyframes mkq_enter{from{opacity:0;transform:scaleX(0);}" +
      "to{opacity:1;transform:scaleX(1);}}" +
      "@keyframes mkq_spin{from{transform:rotate(0deg);}to{transform:rotate(360deg);}}"
    );
  }

  global.MINGKU_QUOTE = {
    next: next,           // 随机换一句
    render: render,       // 手动渲染 {source,type,turns} 或旧格式 {text,author}
    setConfig: setConfig, // 改配置后刷新
  };
})(window);
