<?php
// Endpoint público de solo lectura para monitoreo (Xlerion Admin Monitor).
// No expone secretos ni datos sensibles.

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');

$origin = isset($_SERVER['HTTP_ORIGIN']) ? $_SERVER['HTTP_ORIGIN'] : '';
$allowed = 'https://xlerion.com.co';
if ($origin === $allowed) {
    header('Access-Control-Allow-Origin: ' . $allowed);
    header('Vary: Origin');
} else {
    // CORS permisivo de solo lectura (GET). Ajustar si se requiere restricción estricta.
    header('Access-Control-Allow-Origin: *');
}
header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    http_response_code(405);
    echo json_encode([
        'ok' => false,
        'error' => 'Method Not Allowed'
    ], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

$payload = [
    'ok' => true,
    'service' => 'Tropical Biohostel',
    'id' => 'XLR-ID-01',
    'env' => 'production',
    'version' => gmdate('Y-m-d'),
    'time' => gmdate('c'),
    'checks' => [
        'site' => 'up',
        'api' => 'up'
    ],
    'message' => 'OK'
];

echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
