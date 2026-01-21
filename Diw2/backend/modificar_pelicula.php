<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
include_once("config.php");
$conexion = obtenerConexion();

header('Content-Type: application/json; charset=utf-8');

$id = $_POST['id'] ?? '';
$nombre = $_POST['nombre'] ?? '';
$descripcion = $_POST['descripcion'] ?? '';
$saga_id = $_POST['saga_id'] ?? null;

if (empty($id) || empty($nombre)) {
    echo json_encode([
        'ok' => false,
        'mensaje' => 'Faltan datos obligatorios.'
    ]);
    exit;
}

$sql = "UPDATE peliculas SET nombre = ?, descripcion = ?, saga_id = ? WHERE id = ?";
$stmt = $conexion->prepare($sql);
$stmt->bind_param("ssii", $nombre, $descripcion, $saga_id, $id);

if ($stmt->execute()) {
    echo json_encode([
        'ok' => true,
        'mensaje' => 'Película modificada correctamente.'
    ]);
} else {
    echo json_encode([
        'ok' => false,
        'mensaje' => 'Error al modificar película: ' . $conexion->error
    ]);
}
?>
