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
    <div class="mk-stage">
        <!-- 语录核心看板 -->
        <div id="mingku-quote"></div>
    </div>
</div>

<link rel='stylesheet' id='mingku-quote-theme' href='<?php $this->options->themeUrl('assets/mingku-quotes/style.css?ver=4.0.0'); ?>' type='text/css' media='all' />
<script type="text/javascript" src="<?php $this->options->themeUrl('assets/mingku-quotes/quotes-data.js'); ?>"></script>
<script type="text/javascript" src="<?php $this->options->themeUrl('assets/mingku-quotes/script.js?ver=4.0.0'); ?>"></script>

<?php $this->need('common/footer.php');?>