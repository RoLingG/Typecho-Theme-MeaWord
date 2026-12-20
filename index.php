<?php
/**
 * 这是一套文字美学模板
 * 
 * @package Typecho MeaWord Theme 
 * @author Meayair
 * @version 2.0.1
 * @link https://www.bawge.com
 */

if (!defined('__TYPECHO_ROOT_DIR__')) exit;
$this->need('common/header.php');
$categoryTree = $this->widget('Widget_Metas_Category_List');
?>

<section class="post-loop">
    <div class="container">
        <div class="post-box">
            <div class="post-box-txt">
                <h3 class="latest_post">最新文章</h3>
            </div>
            <div class="post_loop">
                <?php while($this->next()): ?>

                <?php
            		$categories = $this->categories;
                    $isShuoshuo = 0;
                    $cats = '';
                    $stampName = '';
                    $stampDepth = -1;
            		foreach($categories as $cate) {
                    // Typecho 已按后台顺序排列分类，同级保留第一项。
                    $depth = count($categoryTree->getAllParents($cate['mid']));
                    if ($depth > $stampDepth) {
                        $stampName = $cate['name'];
                        $stampDepth = $depth;
                    }
            		    if($cate['parent']=='0'){
            		        $cats .= '<span><a href="'.$cate['permalink'].'" rel="category tag">'.$cate['name'].'</a></span>';
                            if($cate['mid'] == $this->options->shuoshuo){
                                $isShuoshuo = 1;
                            }
            		    }
            		}
            	?>
                
                <?php if($isShuoshuo):?>
                <div class="post_list">
                    <?php if($this->fields->cover):?>
				    <a class="post_cover" style="background-image:url('<?=$this->fields->cover?>');"></a>
				    <?php else:?>
                    <div class="post_beici">
                        <i class="bi bi-chat-text"></i>
                    </div>
                    <?php endif?>
                    <p style="position:relative;padding: 2rem 0;-webkit-line-clamp: unset;"><?php $this->excerpt(9999,'')?></p>
                    <div class="post_loop_info">
                        <span><?php $this->date('F jS , Y \\a\t h:i a'); ?></span>
                    </div>
                </div>

                <?php else: ?>

                <div class="post_list home-entry">
                    <?php if($this->fields->cover):?>
				    <a class="post_cover" style="background-image:url('<?=$this->fields->cover?>');"></a>
				    <?php else:?>
                    <div class="post-background" aria-hidden="true">
                        <div class="post_beici"><?php echo getFirstCharacter($this->title); ?></div>
                        <?php if ($stampName !== ''): ?>
                        <div class="label-art"><div class="face">
                            <svg class="stamp" viewBox="0 0 180 132" fill="none" stroke="currentColor">
                            <defs><path id="home-arc-<?= (int) $this->cid ?>" d="M33 66a57 35 0 1 1 114 0"/></defs>
                            <ellipse cx="90" cy="66" rx="77" ry="54" stroke-width="2.4"/>
                            <ellipse cx="90" cy="66" rx="72" ry="49" stroke-width=".9"/>
                            <text fill="currentColor" stroke="none" font-family="Georgia" font-size="11" letter-spacing="3"><textPath href="#home-arc-<?= (int) $this->cid ?>" startOffset="50%" text-anchor="middle">ROLINGG</textPath></text>
                            <path d="M66 97h14m20 0h14M90 92l3 5-3 5-3-5Z" stroke-width="1.5"/>
                            <path d="M24 66h5m122 0h5" stroke-width="2"/>
                            </svg>
                            <span class="word"><?= htmlspecialchars($stampName, ENT_QUOTES, 'UTF-8') ?></span>
                        </div></div>
                        <?php endif; ?>
                    </div>
                    <?php endif?>
                    <h2><a href="<?php $this->permalink() ?>" title="<?php $this->title() ?>"><?php $this->title() ?></a></h2>
                    <p style="position:relative"><?php $this->excerpt(100)?></p>
                    <div class="post_loop_info">
                        <span><?php $this->author(); ?></span>
                        <?php echo $cats;?>
                        <span><?php $this->date(); ?></span>
                    </div>
                </div>
                <?php endif;?>
                <?php endwhile; ?>                     
            </div>
            <?php if($this->options->needAjaxScroll):?>
            <?php require __DIR__ . '/common/list-end.php'; ?>
            <div id="spinner1" class="spinner">
                <div class="spinner-grow" role="status">
                    <span class="visually-hidden"></span>
                </div>
            </div>
            <?php endif;?>
            <?php $this->pageNav('<', '>'); ?>
        </div>
    </div>
</section>
<?php $this->need('common/footer.php');?>
