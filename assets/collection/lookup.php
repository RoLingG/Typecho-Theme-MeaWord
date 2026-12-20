<?php
if (!defined('__TYPECHO_ROOT_DIR__')) exit;

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
$fail = static function ($message, $status = 400) {
    http_response_code($status);
    echo json_encode(['error' => $message], JSON_UNESCAPED_UNICODE);
    exit;
};
if (!Typecho_Widget::widget('Widget_User')->pass('editor', true)
    || !is_string($_POST['token'] ?? null)
    || !hash_equals(Typecho_Widget::widget('Widget_Security')->getToken('mea-collection'), $_POST['token'])) {
    $fail('请重新登录后台后再获取。', 403);
}

$link = is_string($_POST['mea_collection_lookup']) ? trim($_POST['mea_collection_lookup']) : '';
// 只提取数字编号，绝不直接访问传入链接或跟随重定向。
if (preg_match('~^https?://store\.steampowered\.com/app/([1-9][0-9]{0,9})(?:[/?#]|$)~i', $link, $match)) {
    $id = $match[1];
    $endpoint = "https://store.steampowered.com/api/appdetails?appids=$id&l=schinese";
    $steam = true;
} elseif (preg_match('~^https?://(?:bgm\.tv|bangumi\.tv|chii\.in)/subject/([1-9][0-9]{0,9})(?:[/?#]|$)~i', $link, $match)) {
    $id = $match[1];
    $endpoint = "https://api.bgm.tv/v0/subjects/$id";
    $steam = false;
} else {
    $fail('请粘贴 Bangumi 条目或 Steam 商店的作品链接。');
}
if (!function_exists('curl_init')) $fail('服务器未启用 PHP cURL，可手动录入。', 503);
$client = curl_init($endpoint);
curl_setopt_array($client, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_CONNECTTIMEOUT => 4,
    CURLOPT_TIMEOUT => 10,
    CURLOPT_USERAGENT => 'MeaWord/1.0 (Typecho collection; ' . Helper::options()->siteUrl . ')',
    CURLOPT_ENCODING => '',
]);
if (PHP_OS_FAMILY === 'Windows' && defined('CURLSSLOPT_NATIVE_CA')) {
    curl_setopt($client, CURLOPT_SSL_OPTIONS, CURLSSLOPT_NATIVE_CA);
}
$body = curl_exec($client);
if (!$body || curl_getinfo($client, CURLINFO_HTTP_CODE) !== 200) {
    $fail('平台暂时无法访问或条目不存在，可手动录入。', 502);
}
$data = json_decode($body, true);
if ($steam) {
    $game = $data[$id]['data'] ?? [];
    if (empty($game['name'])) $fail('无法读取该游戏，请确认商店链接。');
    $item = [
        'type' => 'game', 'title' => $game['name'], 'url' => "https://store.steampowered.com/app/$id/",
        'cover' => $game['header_image'] ?? '', 'meta' => implode(' · ', $game['developers'] ?? []),
    ];
} else {
    $type = [2 => 'anime', 1 => 'comic', 6 => 'movie', 4 => 'game'][$data['type'] ?? 0] ?? '';
    // Bangumi 的动画电影也属于动画条目。
    $platform = $data['platform'] ?? '';
    if ($type === 'anime' && in_array($platform, ['剧场版', '劇場版', '电影', 'Movie'], true)) {
        $type = 'movie';
    }
    if (!$type || empty($data['name'])) $fail('没有可用的作品资料。');
    $meta = [substr($data['date'] ?? '', 0, 4)];
    if ($type === 'movie' && $platform) $meta[] = $platform;
    if ($type === 'anime' && !empty($data['eps'])) $meta[] = '全 ' . $data['eps'] . ' 话';
    $item = [
        'type' => $type, 'title' => ($data['name_cn'] ?? '') ?: $data['name'],
        'subtitle' => $data['name'], 'url' => "https://bgm.tv/subject/$id",
        'cover' => ($data['images']['large'] ?? '') ?: ($data['images']['common'] ?? ''),
        'meta' => implode(' · ', array_filter($meta)),
    ];
}
echo json_encode($item, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
exit;
