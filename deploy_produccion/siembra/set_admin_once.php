<?php
declare(strict_types=1);
date_default_timezone_set('America/Bogota');
require_once __DIR__ . '/_config.php';

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');

$token = isset($_GET['token']) ? (string) $_GET['token'] : '';
if ($token !== 'TROPICAL_SETUP_2026') {
  http_response_code(403);
  echo json_encode(['success' => false, 'error' => 'Token inválido']);
  exit;
}

$usuario = isset($_GET['usuario']) && $_GET['usuario'] !== '' ? trim((string) $_GET['usuario']) : 'finca';
$email = isset($_GET['email']) && $_GET['email'] !== '' ? trim((string) $_GET['email']) : '';
$clave = isset($_GET['clave']) && $_GET['clave'] !== '' ? (string) $_GET['clave'] : 'Tropical2026*';
$hash = password_hash($clave, PASSWORD_BCRYPT);
$data = ['usuario' => $usuario, 'hash' => $hash];
if ($email !== '') $data['email'] = $email;
$valor = json_encode($data, JSON_UNESCAPED_UNICODE);

try {
  $pdo = new PDO(
    'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=utf8mb4',
    DB_USER,
    DB_PASS,
    [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]
  );

  $stmt = $pdo->prepare('SELECT id FROM site_config WHERE `key` = ? LIMIT 1');
  $stmt->execute(['adminSiembra']);
  $id = $stmt->fetchColumn();

  if ($id) {
    $upd = $pdo->prepare('UPDATE site_config SET `value` = ?, `updatedAt` = NOW() WHERE `key` = ?');
    $upd->execute([$valor, 'adminSiembra']);
  } else {
    $nuevoId = 'cfg-admin-siembra';
    $ins = $pdo->prepare('INSERT INTO site_config (id, `key`, `value`, `updatedAt`) VALUES (?, ?, ?, NOW())');
    $ins->execute([$nuevoId, 'adminSiembra', $valor]);
  }

  $chk = $pdo->prepare('SELECT `value` FROM site_config WHERE `key` = ? LIMIT 1');
  $chk->execute(['adminSiembra']);
  $guardado = $chk->fetchColumn();
  $guardadoArr = is_string($guardado) && $guardado !== '' ? json_decode($guardado, true) : null;

  echo json_encode([
    'success' => true,
    'usuario' => $usuario,
    'email' => $email,
    'guardado' => $guardadoArr,
    'mensaje' => 'Credenciales actualizadas. ELIMINA este archivo del servidor.',
  ], JSON_UNESCAPED_UNICODE);
} catch (Throwable $e) {
  http_response_code(500);
  echo json_encode(['success' => false, 'error' => $e->getMessage()], JSON_UNESCAPED_UNICODE);
}
