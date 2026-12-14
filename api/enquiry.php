<?php
declare(strict_types=1);
ini_set('display_errors', '0');

// Public Apps Script deployment. No bot credentials are stored on the website.
const INTAKE_URL = 'https://script.google.com/macros/s/AKfycbwk4CnCcVR4yuMd34-povF56V1982TKa8wgOnWfGwj1XF-yTBVK_kRxCZtHUEuNDwEX9g/exec';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function reply(int $status, array $body): never {
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    reply(405, ['ok' => false, 'code' => 'METHOD_NOT_ALLOWED']);
}

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && !in_array($origin, ['https://prestige-code.ru', 'https://www.prestige-code.ru'], true)) {
    reply(403, ['ok' => false, 'code' => 'ORIGIN_NOT_ALLOWED']);
}
if ((int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > 6000) {
    reply(413, ['ok' => false, 'code' => 'TOO_LARGE']);
}
$raw = file_get_contents('php://input', false, null, 0, 6001);
if ($raw === false || strlen($raw) > 6000) reply(413, ['ok' => false, 'code' => 'TOO_LARGE']);
parse_str($raw, $input);
$keys = ['name', 'email', 'method', 'contact', 'course', 'format', 'page', 'requestId', 'receipt', 'consent', 'website'];
$data = [];
foreach ($keys as $key) {
    if (!isset($input[$key]) || !is_string($input[$key])) reply(400, ['ok' => false, 'code' => 'INVALID']);
    $data[$key] = $input[$key];
}
if (!preg_match('/\A[a-f0-9]{32}\z/', $data['requestId']) || !preg_match('/\A[a-f0-9]{32}\z/', $data['receipt'])) {
    reply(400, ['ok' => false, 'code' => 'INVALID']);
}
if ($data['website'] !== '' || $data['consent'] !== 'yes') reply(400, ['ok' => false, 'code' => 'INVALID']);
foreach (['source', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'landing_page', 'referrer_host'] as $key) {
    $value = $input[$key] ?? '';
    if (!is_string($value) || strlen($value) > 960 || preg_match('/[\x00-\x1f\x7f]/', $value)) reply(400, ['ok' => false, 'code' => 'INVALID']);
    $data[$key] = $value;
}
if (!function_exists('curl_init')) reply(503, ['ok' => false, 'code' => 'NOT_CONFIGURED']);

$body = '';
try {
$curl = curl_init(INTAKE_URL);
if ($curl === false) reply(503, ['ok' => false, 'code' => 'TEMPORARY_ERROR']);
$options = [
    CURLOPT_POST => true,
    CURLOPT_POSTFIELDS => http_build_query($data, '', '&', PHP_QUERY_RFC3986),
    CURLOPT_HTTPHEADER => ['Content-Type: application/x-www-form-urlencoded', 'Accept: application/json'],
    CURLOPT_FOLLOWLOCATION => true,
    CURLOPT_MAXREDIRS => 4,
    CURLOPT_SSL_VERIFYPEER => true,
    CURLOPT_SSL_VERIFYHOST => 2,
    CURLOPT_CONNECTTIMEOUT => 8,
    CURLOPT_TIMEOUT => 25,
    CURLOPT_HEADERFUNCTION => static function ($handle, string $line) use (&$body): int {
        if (str_starts_with($line, 'HTTP/')) $body = '';
        return strlen($line);
    },
    CURLOPT_WRITEFUNCTION => static function ($handle, string $chunk) use (&$body): int {
        if (strlen($body) + strlen($chunk) > 16384) return 0;
        $body .= $chunk;
        return strlen($chunk);
    },
];
if (defined('CURLOPT_PROTOCOLS_STR') && defined('CURLOPT_REDIR_PROTOCOLS_STR')) {
    $options[CURLOPT_PROTOCOLS_STR] = 'https';
    $options[CURLOPT_REDIR_PROTOCOLS_STR] = 'https';
} else {
    $options[CURLOPT_PROTOCOLS] = CURLPROTO_HTTPS;
    $options[CURLOPT_REDIR_PROTOCOLS] = CURLPROTO_HTTPS;
}
if (!curl_setopt_array($curl, $options)) reply(503, ['ok' => false, 'code' => 'TEMPORARY_ERROR']);
$sent = curl_exec($curl);
$status = curl_getinfo($curl, CURLINFO_RESPONSE_CODE);
curl_close($curl);
} catch (Throwable $error) {
    reply(503, ['ok' => false, 'code' => 'TEMPORARY_ERROR']);
}
$result = json_decode($body, true);
if ($sent === false || $status !== 200 || !is_array($result)) reply(503, ['ok' => false, 'code' => 'TEMPORARY_ERROR']);
if (($result['ok'] ?? false) === true && ($result['accepted'] ?? false) === true && ($result['id'] ?? '') === $data['requestId']) {
    reply(200, ['ok' => true, 'accepted' => true, 'id' => $data['requestId']]);
}
$code = $result['code'] ?? '';
if ($code === 'RATE_LIMIT') reply(429, ['ok' => false, 'code' => 'RATE_LIMIT']);
if ($code === 'INVALID') reply(400, ['ok' => false, 'code' => 'INVALID']);
reply(503, ['ok' => false, 'code' => 'TEMPORARY_ERROR']);
