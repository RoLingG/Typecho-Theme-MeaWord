<?php if (!defined('__TYPECHO_ROOT_DIR__')) exit; ?>
<dialog id="mea-finder" class="nav-sheet" aria-label="搜索文章">
    <form class="query" role="search" method="get" action="<?= htmlspecialchars($meaNavIndex, ENT_QUOTES, 'UTF-8') ?>">
        <i class="bi bi-search" aria-hidden="true"></i>
        <input id="mea-keyword" name="s" placeholder="搜索标题、分类或正文" maxlength="80" aria-label="搜索文章" autocomplete="off" autofocus enterkeyhint="search">
        <button type="button" id="mea-erase" aria-label="清空关键词" hidden><i class="bi bi-x-circle"></i></button>
        <button type="button" class="dismiss" aria-label="关闭搜索"><i class="bi bi-x-lg"></i></button>
    </form>
    <div class="results">
        <div class="caption"><span role="status"></span><span class="keys">↑ ↓ 选择　↵ 打开</span></div>
        <div id="mea-hits"></div>
        <button type="button" class="more" hidden>加载更多</button>
    </div>
</dialog>
<dialog id="mea-drawer" class="nav-sheet" aria-label="站点导航">
    <div class="drawer-title">站点导航<button type="button" class="dismiss" aria-label="关闭菜单"><i class="bi bi-x-lg"></i></button></div>
    <nav aria-label="快捷导航"></nav>
    <button type="button" class="theme-switch" onclick="switchDarkMode()"><i class="bi bi-lightbulb"></i> 切换昼夜</button>
</dialog>
