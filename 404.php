<?php
if (!defined('__TYPECHO_ROOT_DIR__')) exit;

// 只在这个模板中启用营地横幅和专用样式。
$mea404 = true;
require __DIR__ . '/common/header.php';

// 从公开文章中等概率取一篇，由 Typecho 按站点的永久链接规则生成地址。
$db = Typecho_Db::get();
$posts = $db->select()->from('table.contents')
    ->where('type = ?', 'post')
    ->where('status = ?', 'publish')
    ->where('created < ?', $this->options->time)
    ->where('password IS NULL OR password = ?', '');
$count = (int) $db->fetchObject((clone $posts)->select(['COUNT(*)' => 'total']))->total;
$randomUrl = null;
if ($count > 0) {
    $row = $db->fetchRow($posts->order('cid')->limit(1)->offset(random_int(0, $count - 1)));
    if ($row) {
        $post = $this->filter($row);
        $randomUrl = $post['permalink'];
    }
}
?>
<main class="post-loop missing-page">
    <article class="error-sheet type" aria-labelledby="heading">
        <?php require __DIR__ . '/assets/404/digits.html'; ?>
        <h1 id="heading">你访问的页面不存在</h1>
        <div class="actions">
            <a class="primary" href="<?php $this->options->siteUrl(); ?>">←　返回首页</a>
            <?php if ($randomUrl): ?>
                <a class="secondary" href="<?php echo htmlspecialchars($randomUrl, ENT_QUOTES, 'UTF-8'); ?>">随便翻翻　↗</a>
            <?php endif; ?>
        </div>
    </article>
</main>
<?php require __DIR__ . '/common/footer.php'; ?>
