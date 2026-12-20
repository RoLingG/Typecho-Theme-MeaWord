<?php
if (!defined('__TYPECHO_ROOT_DIR__')) exit;

if (!function_exists('threadedComments')) {
    function threadedComments($comment, $options) {
        $owner = $comment->authorId && $comment->authorId == $comment->ownerId;
        $parent = $options->names[$comment->parent] ?? '';
        $names = $options->names;
        $names[$comment->coid] = $comment->author;
        $options->names = $names;
        ?>
        <div class="<?= $comment->levels ? 'child' : 'thread' ?>">
            <article class="message<?= $owner ? ' author' : '' ?>" id="<?php $comment->theId(); ?>" data-coid="<?= (int)$comment->coid ?>">
                <div class="portrait" aria-hidden="true">
                    <span><?= htmlspecialchars(mb_substr($comment->author, 0, 1), ENT_QUOTES, 'UTF-8') ?></span>
                    <?php if ($owner && $options->ownerLogo): ?>
                        <img src="<?= htmlspecialchars($options->ownerLogo, ENT_QUOTES, 'UTF-8') ?>" alt="">
                    <?php else: ?>
                        <?php $comment->gravatar(84); ?>
                    <?php endif; ?>
                </div>
                <div class="byline">
                    <strong><?php $comment->author(); ?></strong>
                    <?php if ($owner): ?><span class="owner">博主</span><?php endif; ?>
                    <time><a href="<?php $comment->permalink(); ?>"><?php $comment->date('Y-m-d H:i'); ?></a></time>
                    <?php if ($comment->status === 'waiting'): ?><small>等待审核</small><?php endif; ?>
                </div>
                <div class="comment-text">
                    <?php if ($parent !== ''): ?><span class="mention">@<?= htmlspecialchars($parent, ENT_QUOTES, 'UTF-8') ?></span><?php endif; ?>
                    <?php $comment->content(); ?>
                </div>
                <div class="answer"><?php $comment->reply('<i class="bi bi-reply" aria-hidden="true"></i> 回复'); ?></div>
            </article>
            <?php $comment->threadedComments(); ?>
        </div>
        <?php
    }
}
$this->comments()->to($comments);
$allowed = $this->allow('comment');
$renderThreads = function () use ($comments, $allowed) {
    if ($comments->have()) {
        $comments->listComments(['before'=>'<div class="replies">', 'after'=>'</div>', 'names'=>[], 'ownerLogo'=>$this->options->logoUrl]);
        $comments->pageNav('上一页', '下一页', 3, '…');
    } elseif ($allowed) {
        echo '<p>还没有评论。</p>';
    }
};
if (($_SERVER['HTTP_X_MEA_COMMENTS'] ?? '') === '1') {
    header('Content-Type: application/json; charset=UTF-8');
    header('Cache-Control: private, no-store');
    header('Vary: X-Mea-Comments', false);
    ob_start();
    $renderThreads();
    $html = ob_get_clean();
    echo json_encode([
        'cid' => (int) $this->cid,
        'html' => $html,
    ], JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE);
    return;
}
$requireUrl = $this->options->commentsRequireURL || $this->options->commentsRequireUrl;
?>
<section id="comments" class="post-comment" data-cid="<?= (int)$this->cid ?>" aria-labelledby="discussion-title">
  <div class="talk-head">
    <h2 id="discussion-title">评论 <small><?php $this->commentsNum(); ?></small></h2>
    <?php if ($allowed): ?>
      <button id="write" type="button" aria-controls="<?php $this->respondId(); ?>" aria-expanded="false" hidden></button>
    <?php endif; ?>
  </div>
  <?php if ($allowed): ?>
  <div id="compose-slot">
    <div id="<?php $this->respondId(); ?>" class="respond editor"><div class="clip">
    <form id="comment-form" method="post" action="<?php $this->commentUrl(); ?>">
      <div class="composer-head" hidden><strong></strong><button type="button" id="cancel">取消回复</button></div>
      <div class="paper">
        <textarea id="textarea" name="text" aria-label="评论内容" rows="3" placeholder="写下你的想法…" required></textarea>
        <div class="actions">
          <button type="button" id="smile" aria-label="选择表情" aria-expanded="false" aria-controls="faces" title="选择表情"><i class="bi bi-emoji-smile" aria-hidden="true"></i></button>
          <span class="hint">输入 : 补全表情</span>
          <span id="length"></span>
          <button type="submit" title="Ctrl 或 ⌘ + Enter 发布评论"><i class="bi bi-send" aria-hidden="true"></i> 发布评论</button>
        </div>
        <div id="faces" inert><div class="face-content">
          <div class="groups"></div>
          <div class="choices" role="group" aria-label="表情候选"></div>
          <span id="suggestion" class="visually-hidden" role="status"></span>
        </div></div>
      </div>
      <?php if ($this->user->hasLogin()): ?>
        <p class="member">以 <a href="<?php $this->options->profileUrl(); ?>"><?php $this->user->screenName(); ?></a> 的身份评论 · <a href="<?php $this->options->logoutUrl(); ?>">退出</a></p>
      <?php else: ?>
        <div class="identity">
          <label><i class="bi bi-person"></i><input id="author" name="author" aria-label="昵称" type="text" required placeholder="昵称" autocomplete="nickname" pattern=".*\S.*" value="<?php $this->remember('author'); ?>"></label>
          <label><i class="bi bi-envelope"></i><input id="mail" name="mail" aria-label="邮箱，不公开" type="email" <?= $this->options->commentsRequireMail ? 'required' : '' ?> placeholder="邮箱 · 不公开" autocomplete="email" value="<?php $this->remember('mail'); ?>"></label>
          <label><i class="bi bi-link-45deg"></i><input id="url" name="url" aria-label="网站" type="url" <?= $requireUrl ? 'required' : '' ?> placeholder="网站 · <?= $requireUrl ? '必填' : '选填' ?>" autocomplete="url" value="<?php $this->remember('url'); ?>"></label>
        </div>
      <?php endif; ?>
    </form>
    </div></div>
  </div>
  <?php else: ?>
    <p>本文已关闭评论。</p>
  <?php endif; ?>
  <div class="thread-window"><div id="threads" tabindex="-1"><?php $renderThreads(); ?></div></div>
  <div class="page-feedback" role="status"></div>
</section>
<script defer src="<?php $this->options->themeUrl('assets/js/comments.js?v=7'); ?>"></script>
<script defer src="<?php $this->options->themeUrl('assets/js/comment-pages.js?v=8'); ?>"></script>
