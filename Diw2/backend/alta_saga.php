<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

include_once("config.php");
$conexion = obtenerConexion();

header('Content-Type: application/json; charset=utf-8');

$nombre = $_POST['nombre'] ?? '';
$genero = $_POST['genero'] ?? '';
$descripcion = $_POST['descripcion'] ?? '';

if (empty($nombre) || empty($genero)) {
    echo json_encode([
        'ok' => false,
        'mensaje' => 'Faltan datos obligatorios (nombre y género).'
    ]);
    exit;
}

$sql = "INSERT INTO sagas (nombre, genero, descripcion) VALUES (?, ?, ?)";
$stmt = $conexion->prepare($sql);

if (!$stmt) {
    echo json_encode([
        'ok' => false,
        'mensaje' => 'Error al preparar la consulta: ' . $conexion->error
    ]);
    exit;
}

$stmt->bind_param("sss", $nombre, $genero, $descripcion);

if ($stmt->execute()) {
    echo json_encode([
        'ok' => true,
        'mensaje' => 'Saga registrada correctamente.'
    ]);
} else {
    echo json_encode([
        'ok' => false,
        'mensaje' => 'Error al registrar saga: ' . $conexion->error
    ]);
}

$stmt->close();
$conexion->close();
?>
