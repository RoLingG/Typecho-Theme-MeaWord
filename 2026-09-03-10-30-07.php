<?php
/**
 * 命苦TV语录
 *
 * @package custom
 */
if (!defined('__TYPECHO_ROOT_DIR__')) exit;
$this->need('common/header.php');
?>
<section class="post-loop">
    <div class="container">
        <div class="post-box">
            <div class="post_list post_head_title">
                <div class="post_beici"><?php echo getFirstCharacter($this->title);?></div>
                <h1><?php $this->title() ?></h1>
                <?php if ($this->content()): ?>
                <div class="post_loop_info" style="justify-content:center">
                    <span><?php $this->content(); ?></span>
                </div>
                <?php endif; ?>
            </div>
            <!-- 命苦TV随机语录卡片，深浅色跟随 html.dark 自动切换 -->
            <div id="mingku-quote" style="margin: 2.5rem auto 1rem;"></div>
        </div>
    </div>
</section>
<link rel='stylesheet' id='mingku-quote-theme' href='<?php $this->options->themeUrl('assets/mingku-quotes/style.css?ver=1.0.0'); ?>' type='text/css' media='all' />
<script type="text/javascript" src="<?php $this->options->themeUrl('assets/mingku-quotes/quotes-data.js'); ?>"></script>
<script type="text/javascript" src="<?php $this->options->themeUrl('assets/mingku-quotes/script.js?ver=1.0.0'); ?>"></script>
<style>
/* 语录卡在独立页的排版微调 */
#mingku-quote .mkq-card { box-shadow: var(--mkq-shadow); background: #ffffff}

html.dark #mingku-quote .mkq-card { box-shadow: var(--mkq-shadow); background: #212121}

html.dark #mingku-quote .mkq-quote-mark { color: #eed215 }

html.dark #mingku-quote .mkq-refresh { background: #eed215 }

#mingku-quote .mkq-card { margin: 120px auto 0 auto; }

/* 主题联动，默认浅色，米色博客底配暖白卡片 */
#mingku-quote {
  --mkq-card-bg: linear-gradient(160deg, #ffffff, #faf6f0);
  --mkq-card-border: #eceef1;
  --mkq-shadow: 0 18px 44px rgba(31, 38, 60, 0.12), 0 0 0 1px rgba(0, 0, 0, 0.02);
  --mkq-text-color: #30333b;
  --mkq-role-14: #b45309;
  --mkq-role-gudaba: #db2777;
  --mkq-role-other: #2563eb;
  --mkq-author-color: #9aa1ac;
  --mkq-quote-mark: #A4D4AE;
  --mkq-accent: #A4D4AE;
  --mkq-accent-text: #2f5c38;
  --mkq-accent-shadow: 0 8px 22px rgba(164, 212, 174, 0.35);
  --mkq-bubble-other-bg: #f1f2f6;
  --mkq-bubble-other-border: #e5e7eb;
  --mkq-bubble-other-color: #30333b;
}
/* 博客切到深色时回到暖金深色玻璃 */
html.dark #mingku-quote {
  --mkq-card-bg: #212121;
  --mkq-card-border: rgba(255, 255, 255, 0.12);
  --mkq-shadow: 0 24px 60px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(0, 0, 0, 0.25);
  --mkq-text-color: #f3f4f8;
  --mkq-role-14: #fbbf24;
  --mkq-role-gudaba: #f472b6;
  --mkq-role-other: #93c5fd;
  --mkq-author-color: rgba(243, 244, 248, 0.55);
  --mkq-quote-mark: rgba(251, 191, 36);
  --mkq-accent: linear-gradient(135deg, #fbbf24, #f59e0b);
  --mkq-accent-text: #3b2c05;
  --mkq-accent-shadow: 0 8px 24px rgba(245, 158, 11, 0.35);
  --mkq-bubble-other-bg: rgba(255, 255, 255, 0.08);
  --mkq-bubble-other-border: rgba(255, 255, 255, 0.12);
  --mkq-bubble-other-color: #f3f4f8;
}
</style>
<?php $this->need('common/footer.php');?>
