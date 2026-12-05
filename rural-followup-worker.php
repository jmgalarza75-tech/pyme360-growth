<?php
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function finish(int $status, array $result): void {
    http_response_code($status);
    echo json_encode($result, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST' || !is_readable(__DIR__ . '/config.php')) {
    finish(404, ['ok' => false]);
}
require __DIR__ . '/config.php';

// Optional production settings live outside the document root and Git.
$rural_private_settings = dirname(__DIR__) . '/pyme360-rural-followup-private.php';
if (is_readable($rural_private_settings)) {
    require_once $rural_private_settings;
}
if (!defined('PYME360_RURAL_WORKER_KEY') || !is_string(PYME360_RURAL_WORKER_KEY)
    || strlen(PYME360_RURAL_WORKER_KEY) < 32
    || !hash_equals(PYME360_RURAL_WORKER_KEY, $_SERVER['HTTP_X_PYME360_WORKER_KEY'] ?? '')) {
    finish(404, ['ok' => false]);
}
if (!defined('PYME360_RURAL_FOLLOWUP_ENABLED') || !PYME360_RURAL_FOLLOWUP_ENABLED
    || !defined('PYME360_RURAL_NOTION_SOURCE') || !defined('PYME360_RURAL_NOTION_TOKEN')
    || !defined('PYME360_RURAL_OWNER') || !is_string(PYME360_RURAL_OWNER) || trim(PYME360_RURAL_OWNER) === ''
    || !preg_match('/\A[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}\z/', PYME360_RURAL_NOTION_SOURCE)
    || !is_string(PYME360_RURAL_NOTION_TOKEN) || preg_match('/[\r\n]/', PYME360_RURAL_NOTION_TOKEN)
    || PYME360_RURAL_NOTION_TOKEN === '' || !function_exists('curl_init')) {
    finish(503, ['ok' => false]);
}

function requestNotion(string $path, array $body): array {
    $handle = curl_init('https://api.notion.com/v1/' . $path);
    curl_setopt_array($handle, [
        CURLOPT_POST => true,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CONNECTTIMEOUT => 3,
        CURLOPT_TIMEOUT => 8,
        CURLOPT_FOLLOWLOCATION => false,
        CURLOPT_HTTPHEADER => [
            'Authorization: Bearer ' . PYME360_RURAL_NOTION_TOKEN,
            'Notion-Version: 2025-09-03',
            'Content-Type: application/json'
        ],
        CURLOPT_POSTFIELDS => json_encode($body, JSON_THROW_ON_ERROR),
    ]);
    $raw = curl_exec($handle);
    $status = curl_getinfo($handle, CURLINFO_HTTP_CODE);
    curl_close($handle);
    if (!is_string($raw) || $status < 200 || $status >= 300) {
        throw new RuntimeException('Notion request not confirmed');
    }
    $result = json_decode($raw, true, 512, JSON_THROW_ON_ERROR);
    if (!is_array($result)) {
        throw new RuntimeException('Invalid Notion response');
    }
    return $result;
}

function notionText(string $value): array {
    return [['text' => ['content' => $value]]];
}

try {
    $db = new PDO('mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=utf8mb4', DB_USER, DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]);
    $db->exec("SET time_zone = '+00:00'");
    $lockName = 'rural:' . substr(hash('sha256', DB_NAME), 0, 48);
    $lock = $db->prepare('SELECT GET_LOCK(?, 0)');
    $lock->execute([$lockName]);
    if ((int)$lock->fetchColumn() !== 1) {
        finish(200, ['ok' => true, 'busy' => true]);
    }
    $counts = ['processed' => 0, 'delivered' => 0];
    try {
        // One new request and one recovery check per run. Prioritize a recent intake independently of recovery.
        foreach (['pending', 'uncertain'] as $state) {
            $stmt = $db->prepare('SELECT q.request_id,q.score,q.received_at,l.business_name,l.email
                FROM pyme360_rural_followup q JOIN leads l ON l.id=q.lead_id
                WHERE q.delivery_state=? AND (q.next_check_at IS NULL OR q.next_check_at<=UTC_TIMESTAMP())
                AND q.lead_id IS NOT NULL ORDER BY q.received_at,q.request_id LIMIT 1');
            $stmt->execute([$state]);
            $lead = $stmt->fetch();
            if (!$lead) { continue; }
            $id = $lead['request_id'];
            $externalId = 'rural-7p:' . $id;
            $mark = $db->prepare('UPDATE pyme360_rural_followup
                SET delivery_state=?,notion_page=?,next_check_at=DATE_ADD(UTC_TIMESTAMP(),INTERVAL 15 MINUTE)
                WHERE request_id=?');
            try {
                $lookup = requestNotion('data_sources/' . PYME360_RURAL_NOTION_SOURCE . '/query', [
                    'page_size' => 2,
                    'filter' => ['property' => 'ID solicitud', 'rich_text' => ['equals' => $externalId]],
                ]);
                if (!isset($lookup['results']) || !is_array($lookup['results'])) {
                    throw new RuntimeException('Invalid Notion lookup');
                }
                if (count($lookup['results']) > 1 || !empty($lookup['has_more'])) {
                    $mark->execute(['conflict', null, $id]);
                    ++$counts['processed'];
                    continue;
                }
                $page = $lookup['results'][0] ?? null;
                if ($page === null && $state === 'pending') {
                    $due = (new DateTimeImmutable($lead['received_at'], new DateTimeZone('UTC')))
                        ->setTimezone(new DateTimeZone('Atlantic/Canary'))->modify('next weekday')->format('Y-m-d');
                    // Set this before the external call. If its result is unknown, never blindly create again.
                    $mark->execute(['uncertain', null, $id]);
                    $state = 'uncertain';
                    $page = requestNotion('pages', [
                        'parent' => ['type' => 'data_source_id', 'data_source_id' => PYME360_RURAL_NOTION_SOURCE],
                        'properties' => [
                            'Alojamiento' => ['title' => notionText(html_entity_decode($lead['business_name'], ENT_QUOTES, 'UTF-8'))],
                            'ID solicitud' => ['rich_text' => notionText($externalId)],
                            'Email' => ['email' => $lead['email']],
                            'Puntuación' => ['number' => (int)$lead['score']],
                            'Responsable' => ['rich_text' => notionText(PYME360_RURAL_OWNER)],
                            'Seguimiento' => ['date' => ['start' => $due]],
                            'Estado' => ['select' => ['name' => 'Pendiente']],
                        ],
                    ]);
                }
                if (is_array($page) && isset($page['id']) && is_string($page['id'])
                    && preg_match('/\A[0-9a-f-]{36}\z/', $page['id'])) {
                    $mark->execute(['delivered', $page['id'], $id]);
                    ++$counts['delivered'];
                } elseif ($state === 'uncertain') {
                    $mark->execute(['uncertain', null, $id]);
                }
            } catch (Throwable $e) {
                // Do not log request/response bodies or owner/contact data.
                $mark->execute([$state, null, $id]);
            }
            ++$counts['processed'];
        }
        foreach ($db->query('SELECT delivery_state,COUNT(*) AS total FROM pyme360_rural_followup GROUP BY delivery_state') as $row) {
            $counts['queue'][$row['delivery_state']] = (int)$row['total'];
        }
    } finally {
        $unlock = $db->prepare('SELECT RELEASE_LOCK(?)');
        $unlock->execute([$lockName]);
    }
    finish(200, ['ok' => true] + $counts);
} catch (Throwable $e) {
    error_log('[Pyme360] Rural follow-up worker could not complete its run.');
    finish(503, ['ok' => false]);
}
