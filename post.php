<?php
if (!defined('__TYPECHO_ROOT_DIR__')) exit;
if (($_SERVER['HTTP_X_MEA_COMMENTS'] ?? '') === '1') {
    $this->need('common/comments.php');
    return;
}
$this->need('common/header.php');

$tree = $this->widget('Widget_Metas_Category_List');
$path = [];
foreach ($this->categories as $category) {
    $parents = $tree->getAllParents($category['mid']);
    if (count($parents) >= count($path)) {
        $path = array_merge($parents, [$category]);
    }
}
$modified = new Typecho_Date($this->modified);
?>
<section class="post-loop">
    <div class="container">
        <div class="post-box">
            <div class="post_list post_head_title">
                <div class="post_beici" aria-hidden="true"><?php echo getFirstCharacter($this->title); ?></div>
                <h1><?php $this->title(); ?></h1>
                <div class="post_loop_info">
                    <span><?php $this->author(); ?></span>
                    <?php if ($path): ?>
                    <span>
                        <?php foreach ($path as $i => $item): ?>
                            <?php if ($i) echo ' / '; ?>
                            <a href="<?php echo htmlspecialchars($item['permalink'], ENT_QUOTES); ?>" rel="category tag"><?php echo htmlspecialchars($item['name'], ENT_QUOTES); ?></a>
                        <?php endforeach; ?>
                    </span>
                    <?php endif; ?>
                    <span><?php $this->date(); ?></span>
                </div>
                <?php if ($this->modified > $this->created && $modified->format('Y-m-d') !== $this->date->format('Y-m-d')): ?>
                    <small class="updated">最后更新于 <?php echo $modified->format('Y-m-d'); ?></small>
                <?php endif; ?>
            </div>
            <article class="meapost mea-article">
                <?php $this->content(); ?>
            </article>
            <nav class="reader-toc" aria-label="文章目录" hidden></nav>
            <?php if ($this->tags): ?>
            <div class="post_tag">
                <div class="mt-4"><i class="iconfont icon-tags"></i><?php $this->tags('', true); ?></div>
            </div>
            <?php endif; ?>
            <div class="post-next-prev row">
                <?php theNextPrev($this); ?>
            </div>
            <?php $this->need('common/comments.php'); ?>
        </div>
    </div>
</section>
<?php $this->need('common/footer.php'); ?>
