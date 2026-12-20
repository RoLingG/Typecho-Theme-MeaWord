# MeaWord · 404 与收藏页更新

本次新增互动 404、收藏独立页和 Typecho 作品录入工具。已在 Typecho 1.2.1、PHP 8.5、SQLite 本地环境测试，无需建表或安装插件。

## 更新主题

1. 备份线上主题和数据库。如有独立修改，先比对公共模板及 `functions.php`。
2. 将增量包内容按原有结构覆盖到当前主题根目录，与 `index.php` 同级。包含 `404.php`、`page-collection.php`、`functions.php`、`common/header.php`、`common/footer.php`、`assets/404/` 和 `assets/collection/`。
3. 清理站点和静态资源缓存，刷新后台编辑页。检查首页、文章和独立页，访问不存在的文章，确认服务器将请求交给 Typecho 并返回 HTTP 404。
4. 回退前先保存更新后新增的记录。若新建了收藏页，先转为草稿，再恢复主题备份。若已将旧收藏页迁移到分类字段，按下文「分类存储与迁移」恢复该页数据，避免覆盖同期更新的其他文章。

## 404 页面

点击数字切换打乱和复原，点击横幅让角色翻书。灯泡沿用主题的深浅色设置。「随便翻翻」仅选择已到发布时间、无密码的公开文章，排除独立页、草稿和私密文章。没有符合条件的文章时只显示返回首页。

## 收藏管理

拖动作品左侧的六点手柄排序，或聚焦手柄后按上下方向键。只有一部作品时手柄置灰。长列表可在列表内滚动，拖到上下边缘会自动滚动。切换分类时保留各自的滚动位置。

移除作品后可在 10 秒内点「撤销」，请在保存、发布或离开页面前完成撤销。标题旁的「表单待确认」表示当前编辑尚未写入分类字段，「有未发布修改」表示还需发布独立页。

粘贴链接后自动识别来源，点击「获取资料」才会查询平台。重复提醒优先比较平台编号，缺少链接时比较分类和名称。编辑时浏览器会直接请求图片链接进行预览，列表不加载封面。

已有收藏页可从后台 **管理 → 独立页面 → 点击「收藏」标题** 进入。选择分类查看作品和数量，「上移」仅调整当前分类的顺序。后台保留空分类以便添加首部作品，前台自动隐藏空分类。

1. 后台新建空白独立页，标题可填「收藏」，缩略名可填 `collection`。自定义模板选择「收藏 · 番剧与游戏」。
2. 选择分类，点击「＋ 添加作品」。粘贴 Bangumi 条目链接或 Steam 商店链接，点「获取资料」。例如 `https://bgm.tv/subject/160209` 或 `https://store.steampowered.com/app/413150/`。也可手动录入作品名称、图片和短评。
3. 核对分类。支持番剧、电影、漫画和游戏，空分类自动隐藏。Bangumi 剧场版默认归入电影，书籍和三次元条目分别默认归入漫画和电影，可手动调整。
4. 点击「添加到收藏」或「更新作品」写入对应分类。用「上移」排序、「移除」删除作品。**最后点击 Typecho 的发布按钮**，前台才会显示改动。

自动获取需要编辑者或管理员权限、PHP cURL、有效的 HTTPS 证书和服务器能访问对应平台。只在后台主动获取时请求资料接口，失败时可手动填写。

### 分类存储与迁移

每份 JSON 数组由 Typecho 独立页的一个自定义字段保存。番剧、电影、漫画、游戏分别对应 `mea_anime`、`mea_movie`、`mea_comic`、`mea_game`。每条记录由所在字段确定分类，数组顺序就是显示顺序。空分类写作 `[]`。

选择分类后点「展开 JSON」，只会显示这一类的数组。按分类复制、恢复或替换时请核对字段名。整站备份请包含 Typecho 的 contents 和 fields 表。保存草稿或发布仍以整张独立页为单位。

旧版混合正文在没有分类字段时仍可显示。先备份数据库，再打开收藏编辑页，编辑器会自动拆分有效的旧数组。逐类核对后发布，原正文会清空，数据改存四个字段。升级后请刷新后台并关闭旧版编辑标签页。回退到旧版请同时恢复数据备份。

封面默认保留来源地址，访客浏览时会请求该图片。为长期保留封面，可将有权使用的图片上传到站点，将图片链接改为完整的 HTTPS 地址，并备份上传目录。图片失效时前台显示序号。增量包不含本地测试记录、图片或账号。

---

# 命苦TV随机语录 · 前端 Card 组件

可直接嵌入任意页面的**随机语录卡片**（单句 + IM 式对话气泡），HTML5 + CSS + 原生 JS，无任何第三方依赖。

## 特性

- **开箱即用**——引一个 `<script>` 即可用，找不到挂载点会自动创建
- **固定尺寸**——卡片宽高锁死，单句/对话/长短句切换绝不形变
- **CSS 变量定制**——所有外观通过 `--mkq-*` 变量控制，无需改源码
- **双数据源**——本地语料随机，或切换为后端 API
- **全局 API**——`window.MINGKU_QUOTE` 供页面随时控制

## 一、快速接入

```html
<!-- 1.（可选）引主题文件；不引则 script.js 自动注入内建默认样式 -->
<link rel="stylesheet" href="css/style.css" id="mingku-quote-theme">

<!-- 2.（可选）挂载点；不放则自动创建到页面末尾 -->
<div id="mingku-quote"></div>

<!-- 3. 页面底部引入脚本：数据在前，组件在后 -->
<script src="quotes/quotes-data.js"></script>
<script src="js/script.js"></script>
```

> 注意 `id="mingku-quote-theme"`：只有带这个 id 的 `<link>` 才会被识别为"已引入主题"，从而跳过内建样式注入。

浅色主题：给挂载点外层（如 `body`）加 `class="mkq-theme-light"`。

## 二、定制主题

在你的 CSS 里覆盖 `--mkq-*` 变量即可，优先级最高：

```css
#mingku-quote {
  --mkq-card-bg: linear-gradient(165deg, rgba(38, 46, 64, 0.72), rgba(25, 31, 45, 0.82)); /* 卡片背景 */
  --mkq-card-border: rgba(255, 255, 255, 0.12);             /* 发丝边框 */
  --mkq-shadow: 0 24px 60px rgba(0, 0, 0, 0.5);             /* 投影 */
  --mkq-radius: 22px;                                       /* 圆角 */
  --mkq-padding: 44px 40px 30px;                            /* 内边距 */
  --mkq-width: 520px;                                       /* 卡片固定宽 */
  --mkq-height: 330px;                                      /* 卡片固定高 */
  --mkq-font: system-ui, "PingFang SC", "Microsoft YaHei", sans-serif;
  --mkq-text-color: #f3f4f8;                                /* 正文文字色 */
  --mkq-text-size: 20px;                                    /* 单句字号 */
  --mkq-volume: 1.75;                                       /* 单句行高 */
  --mkq-max-lines: 4;                                       /* 单句最大行数 */
  --mkq-dialogue-size: 16px;                                /* 对话气泡字号 */
  --mkq-role-14: #fbbf24;                                   /* 14酱 角色色 */
  --mkq-role-gudaba: #f472b6;                               /* 咕哒白 角色色 */
  --mkq-role-other: #93c5fd;                                /* 他人 角色色 */
  --mkq-author-color: rgba(243, 244, 248, 0.55);            /* 元信息文字色 */
  --mkq-quote-mark: rgba(251, 191, 36, 0.6);                /* 引号装饰色 */
  --mkq-accent: linear-gradient(135deg, #fbbf24, #f59e0b);  /* 按钮背景 */
  --mkq-accent-text: #3b2c05;                               /* 按钮文字色 */
  --mkq-bubble-other-bg: rgba(255, 255, 255, 0.08);         /* 对话"对面"气泡底色 */
}
```

也可通过 JS 传自定义样式（必须在引 `script.js` 之前定义）：

```html
<script>
  window.MINGKU_QUOTE_CONFIG = {
    css: "#mingku-quote{--mkq-accent:#f59e0b;--mkq-accent-text:#3b2c05;}",
  };
</script>
```

## 三、全局 API

```js
MINGKU_QUOTE.next();   // 随机换一句（带动画）
MINGKU_QUOTE.render({  // 手动渲染一条
  source: "出处",
  type: "single",      // 或 "dialogue"
  turns: [{ role: "14酱", text: "…", expression: "" }],
});
MINGKU_QUOTE.setConfig({ useApi: true, apiUrl: "https://…/random-quote" }); // 切换为后端 API
```

## 四、目录结构

```
mingku-quotes/
├── index.html              # 演示页（含深浅皮肤切换示例）
├── README.md               # 本文件
├── video-order.json        # B站合集顺序清单（日期/标题/BV号，见“语录生成工具”）
├── css/
│   └── style.css           # 可选主题文件（CSS 变量，深/浅两套主题）
├── js/
│   └── script.js           # 组件核心（自动注入样式 + 自动挂载 + 全局 API）
├── note/                   # 语录源文本（每文件 = 一个视频/出处）
├── quotes/
│   ├── quotes-data.js      # 组件实际加载的数据（自动生成，勿手改）
│   ├── quotes.json         # 同内容 JSON 格式（自动生成，勿手改）
│   └── <视频标题>.json     # 每个视频一份（自动生成，勿手改）
└── tools/
    └── generate-quotes.js  # 语录生成工具：note/*.txt → quotes/
```

> 旧的 `js/quotes.js` 是早期占位数据（8 条假语录），已被 `quotes/quotes-data.js`
> 取代，不要再引用它：两者都定义 `window.MINGKU_QUOTES`，加载顺序靠后的会覆盖
> 先前的，`quotes.js` 排在后面会把真实语录盖掉。

## 五、语录生成工具（tools/generate-quotes.js）

把 `note/` 里的语录源文本解析成结构化数据，供组件和后端使用。无第三方依赖，
只需 Node.js。

### 运行

在项目根目录执行：

```bash
node tools/generate-quotes.js
```

产物全部写进 `quotes/`（幂等重跑，以 `note/` 为唯一数据源）：

| 产物 | 用途 |
|---|---|
| `quotes/quotes-data.js` | `window.MINGKU_QUOTES = [...]`，页面用 `<script>` 直接引入，`file://` 双击打开也能加载 |
| `quotes/quotes.json` | 同内容纯 JSON 数组，供后端接口或 `fetch` 加载 |
| `quotes/<视频标题>.json` | 单个视频的语录，结构为 `{ source, quotes }` |

合并文件里每条语录的结构：

```json
{
  "source": "视频标题",
  "type": "single",
  "turns": [{ "role": "14酱", "text": "语录内容", "expression": "自嘲" }]
}
```

`type` 为 `single`（单句）或 `dialogue`（多轮对话）；`expression` 是按角色与
关键词粗略猜测的神情 tag（14酱：丧/迷糊/自嘲；咕哒白：凶狠/得意/嘲讽；
他人：说教/打趣），只是占位，后续可做表情映射细化。

### note/ 源文本格式

一个 txt 对应一个视频，**文件名（不含 `.txt`）即视频标题**，作为语录出处
`source`。一行一条语录，可以是单句，也可以是一段对话：

```text
上班让我意识到时间是可以被浪费的。
与其埋怨别人，不如埋了他们。（咕哒白）
突然猝死可能是身体在向你求救。（他人）那它为什么不早点给我发消息。
```

标注规则：

- 全角括号 `（角色）` 标记**它前面那句话**的说话人；
- 没标注的句子默认是 **14酱**；
- 第二主角标 `（咕哒白）`，其他角色一律标 `（他人）`；
- 对话写在同一行，每轮后面跟各自的标注；
- 旧笔名会被自动归并：`嘴臭酱 → 咕哒白`，`空调 → 他人`；
  标注了不认识的角色名会按默认角色 14酱 处理，所以配角不要写本名，统一写 `（他人）`；
- 相邻同角色的轮次会自动合并为一轮（文本以换行拼接）。

收录口径（2026-12-16 定）：广告整段不收；NPC 不是和两位主角聊天的台词
（商店、服务员、新闻主播、两个 NPC 互聊、游戏旁白框、场景喊声）不收；
NPC 与主角对话、配角单独一句金句、主角梦话保留。

### 合并顺序（重要）

合并产物按 **B站合集《苦命TV》的列表顺序**排列，不是文件名顺序，也不是
纯日期顺序——合集前 4 条本身就是 2026-07-13、07-11、07-08、07-06，
UP 主手动调整过。截至 2026-12-16，合集共 58 条视频、657 条语录，
第一条是《和我聊聊 在东方明珠喝蜜雪冰城 怎么样》，最后一条是
《钱怎么来的我一清二楚，怎样没的我糊里糊涂》。

顺序来源有两层：

1. **优先**读项目根目录的 `video-order.json`（和 `note/` 同级），
   每项含 `date`、`title`、`bv`，按数组顺序合并；
2. 清单不在或损坏时，用脚本内嵌的 `EMBEDDED_ORDER`（同样的 58 条）兜底，
   不会退回文件名排序。

标题匹配忽略末尾标点，B站标题带 `！`/`？`、txt 文件名不带也能对上。
不在顺序清单里的 txt 会被排到最后，并在运行时逐个警告，看到警告说明
忘了登记，先补清单再重跑。

### 新增一个视频

1. 把语录 txt 放进 `note/`，文件名用视频标题；
2. 在 `video-order.json` 末尾追加一项 `{ "date": "…", "title": "…", "bv": "…" }`；
3. 重跑 `node tools/generate-quotes.js`，确认没有“不在顺序清单里”的警告，
   且输出条数符合预期。

不要手改 `quotes/` 下的生成产物，改语录只改 `note/` 里的 txt 后重跑。

## 六、切换为后端 API

```html
<script>
  window.MINGKU_QUOTE_CONFIG = { useApi: true, apiUrl: "https://你的域名/random-quote" };
</script>
<script src="js/script.js"></script>
```

接口返回 JSON：

```json
{ "source": "出处", "type": "single", "turns": [{ "role": "14酱", "text": "…", "expression": "" }] }
```

旧格式 `{ "text": "…", "author": "…" }` 也会被兼容渲染。
