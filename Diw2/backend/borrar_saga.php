<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

include_once("config.php");
$conexion = obtenerConexion();

header('Content-Type: application/json; charset=utf-8');

$id = $_POST['id'] ?? '';

if (empty($id)) {
    echo json_encode(['ok' => false, 'mensaje' => 'ID de saga no especificado.']);
    exit;
}

$sql = "DELETE FROM sagas WHERE id = ?";
$stmt = $conexion->prepare($sql);
$stmt->bind_param("i", $id);

if ($stmt->execute()) {
    echo json_encode(['ok' => true, 'mensaje' => 'Saga eliminada correctamente.']);
} else {
    echo json_encode(['ok' => false, 'mensaje' => 'Error al eliminar saga: ' . $conexion->error]);
}
?>
