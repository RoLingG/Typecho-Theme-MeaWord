<?php
/**
 * 命苦TV语录
 *
 * @package custom
 */
if (!defined('__TYPECHO_ROOT_DIR__')) exit;
$this->need('common/header.php');
?>
<section class="post-loop mingku-page-container">
    <div class="container">
        <!-- 顶部标题区轻量化 -->
        <div class="mingku-header">
            <h1 class="mingku-title">命苦<span>TV</span></h1>
            <p class="mingku-subtitle">生活击倒了我，顺便在地上睡了一觉</p>
        </div>

        <!-- 语录核心卡片挂载点 -->
        <div id="mingku-quote"></div>

        <!-- 底部快捷操作提示 -->
        <div class="mingku-shortcuts">
            <span>💡 提示：也可以按下 <kbd>Space 空格键</kbd> 换一句</span>
        </div>
    </div>
</section>

<link rel='stylesheet' id='mingku-quote-theme' href='<?php $this->options->themeUrl('assets/mingku-quotes/style.css?ver=2.0.0'); ?>' type='text/css' media='all' />
<script type="text/javascript" src="<?php $this->options->themeUrl('assets/mingku-quotes/quotes-data.js'); ?>"></script>
<script type="text/javascript" src="<?php $this->options->themeUrl('assets/mingku-quotes/script.js?ver=2.0.0'); ?>"></script>

<script>
// 支持按空格键快速切换
document.addEventListener('keydown', function(e) {
    if (e.code === 'Space' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
        e.preventDefault();
        var btn = document.querySelector('.mkq-refresh');
        if (btn) btn.click();
    }
});
</script>

<?php $this->need('common/footer.php');?>