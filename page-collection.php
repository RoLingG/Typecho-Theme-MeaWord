<?php
/**
 * 收藏 · 番剧与游戏
 *
 * @package custom
 */
if (!defined('__TYPECHO_ROOT_DIR__')) exit;
$this->need('common/header.php');
$labels = ['anime'=>'番剧', 'movie'=>'电影', 'comic'=>'漫画', 'game'=>'游戏'];
$groups = [];
$records = [];
$fields = $this->fields;
$split = false;
foreach ($labels as $key => $label) {
    $raw = $fields->{'mea_' . $key} ?? null;
    if ($raw === null) continue;
    $split = true;
    $records[$key] = is_string($raw) ? json_decode($raw, true) : $raw;
}
// 全部分类均为空时也不回读旧正文，避免已删除的条目重新出现。
if (!$split) {
    $legacy = json_decode($this->text ?? '', true);
    foreach (is_array($legacy) ? $legacy : [] as $item) {
        if (is_string($item['type'] ?? null) && isset($labels[$item['type']])) {
            $records[$item['type']][] = $item;
        }
    }
}
foreach ($records as $key => $items) {
    foreach (is_array($items) ? $items : [] as $item) {
        if (!is_array($item)) continue;
        $item = array_filter($item, 'is_string') + array_fill_keys(['title','url','cover','note','meta','subtitle'], '');
        if (trim($item['title']) !== '') $groups[$key][] = $item;
    }
}
$tabs = array_intersect_key($labels, $groups);
$escape = static function ($text) { return htmlspecialchars($text, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'); };
$valid = static function ($url) { return preg_match('~^https?://~i', $url) && filter_var($url, FILTER_VALIDATE_URL); };
?>
<link rel="stylesheet" href="<?php $this->options->themeUrl('assets/collection/style.css?v=8'); ?>">
<main class="post-loop" id="mea-shelf">
<div class="container"><div class="post-box">
    <header class="post-box-txt">
        <h1 class="latest_post"><?php $this->title(); ?></h1>
        <?php if (count($tabs) > 1): ?>
        <nav aria-label="收藏分类">
            <?php foreach ($tabs as $key => $label): ?>
            <a href="?shelf=<?= $key ?>" data-tab="<?= $key ?>" aria-controls="shelf-<?= $key ?>"><?= $label ?></a>
            <?php endforeach; ?>
        </nav>
        <?php endif; ?>
    </header>
    <?php if (!$tabs): ?><p class="shelf-empty">暂无收藏</p><?php endif; ?>
    <?php foreach ($tabs as $key => $label): ?>
    <section id="shelf-<?= $key ?>" data-group="<?= $key ?>" aria-label="<?= $label ?>">
        <?php foreach ($groups[$key] as $i => $item): ?>
        <article>
            <?php $linked = $valid($item['url']); ?>
            <div class="shelf-art" aria-hidden="true">
                <span><?= sprintf('%02d', $i + 1) ?></span>
                <?php if ($valid($item['cover'])): ?>
                <img loading="lazy" referrerpolicy="no-referrer" alt="" src="<?= $escape($item['cover']) ?>">
                <?php endif; ?>
            </div>
            <div class="shelf-copy">
                <?php if ($item['meta']): ?><small><?= $escape($item['meta']) ?></small><?php endif; ?>
                <h2><?php if ($linked): ?><a href="<?= $escape($item['url']) ?>" target="_blank" rel="noopener noreferrer"><?php endif; ?><?= $escape($item['title']) ?><?php if ($linked): ?></a><?php endif; ?></h2>
                <?php if ($item['subtitle'] && $item['subtitle'] !== $item['title']): ?><div lang="ja"><?= $escape($item['subtitle']) ?></div><?php endif; ?>
                <?php if ($item['note']): ?><p><?= $escape($item['note']) ?></p><?php endif; ?>
            </div>
        </article>
        <?php endforeach; ?>
    </section>
    <?php endforeach; ?>
</div></div>
</main>
<?php require __DIR__ . '/assets/collection/scene.html'; ?>
<script src="<?php $this->options->themeUrl('assets/collection/shelf.js?v=2'); ?>"></script>
<?php $this->need('common/footer.php'); ?>
