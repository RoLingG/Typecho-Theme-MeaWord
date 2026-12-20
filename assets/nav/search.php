<?php
if (!defined('__TYPECHO_ROOT_DIR__')) exit;

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: private, no-store');
$word = is_string($_GET['mea_search']) ? trim($_GET['mea_search']) : '';
$word = mb_substr($word, 0, 80, 'UTF-8');
$page = max(1, (int) ($_GET['mea_page'] ?? 1));
$limit = 8;
$db = Typecho_Db::get();
$query = $archive->select()
    ->where('table.contents.type = ?', 'post')
    ->where('table.contents.status = ?', 'publish')
    ->where('table.contents.created < ?', Helper::options()->time)
    ->where("table.contents.password IS NULL OR table.contents.password = ''");

if ($word !== '') {
    // Match literal punctuation in code identifiers, including underscores.
    $pos = $db->getAdapter()->getDriver() === 'pgsql' ? 'STRPOS' : 'INSTR';
    $query->join('table.relationships', 'table.contents.cid = table.relationships.cid', Typecho_Db::LEFT_JOIN)
        ->join('table.metas', 'table.metas.mid = table.relationships.mid', Typecho_Db::LEFT_JOIN)
        ->where("$pos(LOWER(table.contents.title), LOWER(?)) > 0 OR $pos(LOWER(table.contents.text), LOWER(?)) > 0 OR (table.metas.type = ? AND $pos(LOWER(table.metas.name), LOWER(?)) > 0)",
            $word, $word, 'category', $word)
        ->group('table.contents.cid');
}
$rows = $db->fetchAll($query->order('table.contents.created', Typecho_Db::SORT_DESC)
    ->order('table.contents.cid', Typecho_Db::SORT_DESC)
    ->offset(($page - 1) * $limit)->limit($limit + 1));
$items = [];
foreach (array_slice($rows, 0, $limit) as $row) {
    $post = $archive->filter($row);
    if (!empty($post['hidden'])) continue;
    $text = preg_replace('/\s+/u', ' ', strip_tags($post['text'] ?? ''));
    $position = $word === '' ? 0 : mb_stripos($text, $word, 0, 'UTF-8');
    $start = max(0, (int) $position - 18);
    $items[] = [
        'title' => html_entity_decode($post['title'], ENT_QUOTES, 'UTF-8'),
        'url' => $post['permalink'],
        'category' => implode(' / ', array_column($post['categories'], 'name')),
        'summary' => ($start ? '…' : '') . mb_substr($text, $start, 110, 'UTF-8'),
    ];
}
echo json_encode(['items'=>$items, 'more'=>count($rows)>$limit], JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE);
